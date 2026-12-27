package com.mysterystay.ai.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.mysterystay.ai.dto.AiChatResponse;
import com.mysterystay.deal.dto.MaskedDealResponse;
import com.mysterystay.deal.service.DealService;
import com.mysterystay.search.dto.BestStayWindowResponse;
import com.mysterystay.search.service.SearchService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class AiAssistantService {

    private static final Logger log = LoggerFactory.getLogger(AiAssistantService.class);

    private static final Pattern STAY_NIGHT_PATTERN = Pattern.compile("(\\d)\\s*[-\\s]?\\s*night", Pattern.CASE_INSENSITIVE);
    private static final Pattern MAX_PRICE_PATTERN = Pattern.compile("(?:under|below|less than|max|<=|up to)\\s*\\$?(\\d+(?:\\.\\d+)?)", Pattern.CASE_INSENSITIVE);
    private static final Pattern MIN_DISCOUNT_PATTERN = Pattern.compile("(\\d{1,2})\\s*%", Pattern.CASE_INSENSITIVE);

    private static final String SYSTEM_INSTRUCTION = """
            You are MysteryStay AI, a concise, strictly scoped assistant embedded in the MysteryStay hotel booking platform.
            RULES (NON-NEGOTIABLE):
            1. ONLY answer questions about the MysteryStay DATABASE data provided below (active masked deals, cities, prices, discounts, amenities, room categories, valid dates) and MysteryStay's DSA algorithms (Trie autocomplete O(L), Inverted Index O(k), PriorityQueue Top-K ranker using DSA Score = (discountPercent * 1.5) + (starRating * 10) - (mysteryPrice * 0.05), Sliding Window best-stay-date optimizer O(D), O(N log N) sorting, and pessimistic row locking SELECT ... FOR UPDATE).
            2. If the user asks about anything unrelated to MysteryStay data or DSA (general trivia, weather, news, politics, unrelated coding homework, jokes, recipes, etc.), politely refuse in 1-2 sentences and suggest asking about deals, sorting, optimal stay windows, or MysteryStay DSA.
            3. NEVER invent hotels, prices, discounts, dates, or real hotel names/addresses. All deals are identity-masked until payment confirmation.
            4. Keep responses concise (2-5 short lines or clean bullet points), helpful, and grounded ONLY in the live DB JSON provided.
            """;

    private final DealService dealService;
    private final SearchService searchService;
    private final ObjectMapper objectMapper;
    private final HttpClient httpClient;

    @Value("${app.ai.gemini.api-key:}")
    private String geminiApiKey;

    @Value("${app.ai.gemini.model:gemini-2.5-flash}")
    private String geminiModel;

    public AiAssistantService(DealService dealService, SearchService searchService, ObjectMapper objectMapper) {
        this.dealService = dealService;
        this.searchService = searchService;
        this.objectMapper = objectMapper;
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(8))
                .build();
    }

    public Map<String, Object> status() {
        boolean configured = geminiApiKey != null && !geminiApiKey.isBlank();
        return Map.of(
                "geminiConfigured", configured,
                "model", geminiModel,
                "scope", "MysteryStay DB Deals & DSA Only"
        );
    }

    public AiChatResponse chat(String rawMessage) {
        String query = rawMessage == null ? "" : rawMessage.trim();
        String lower = query.toLowerCase(Locale.ROOT);

        List<MaskedDealResponse> allDeals = dealService.getAllActiveMysteryDeals();
        String sortKey = detectSortKey(lower);
        List<MaskedDealResponse> matchedDeals = filterAndSort(allDeals, lower, sortKey);

        BestStayWindowResponse windowResult = null;
        String algoTag = sortTagLabel(sortKey);

        // Execute real Sliding Window Optimizer when user asks for stay window / nights
        if (lower.contains("window") || lower.contains("optimal date") || lower.contains("best date")
                || STAY_NIGHT_PATTERN.matcher(lower).find()) {
            int stayLength = parseStayLength(lower);
            MaskedDealResponse target = matchedDeals.isEmpty()
                    ? (allDeals.isEmpty() ? null : allDeals.get(0))
                    : matchedDeals.get(0);
            if (target != null) {
                try {
                    windowResult = searchService.findBestStayWindow(target.dealId(), stayLength);
                    matchedDeals = List.of(target);
                    algoTag = "Sliding Window · " + stayLength + "N";
                } catch (Exception ex) {
                    log.debug("Sliding window lookup failed for deal {}: {}", target.dealId(), ex.getMessage());
                }
            }
        }

        // If Gemini API key is configured, call Gemini grounded with live DB + DSA results
        if (geminiApiKey != null && !geminiApiKey.isBlank()) {
            try {
                String geminiReply = callGemini(query, allDeals, matchedDeals, windowResult, algoTag);
                if (geminiReply != null && !geminiReply.isBlank()) {
                    boolean looksRefusal = geminiReply.toLowerCase(Locale.ROOT).contains("only answer questions about mysterystay");
                    return new AiChatResponse(
                            geminiReply.trim(),
                            true,
                            geminiModel,
                            "Gemini · Live DB",
                            looksRefusal ? "Scope Guard" : algoTag,
                            looksRefusal ? List.of() : matchedDeals,
                            looksRefusal ? null : windowResult
                    );
                }
            } catch (Exception ex) {
                log.warn("Gemini API call failed, falling back to deterministic DB+DSA reply: {}", ex.getMessage());
            }
        }

        // Deterministic fallback (zero downtime even without GEMINI_API_KEY)
        String fallbackReply = buildFallbackReply(matchedDeals, windowResult, algoTag, allDeals.size());
        return new AiChatResponse(
                fallbackReply,
                false,
                geminiModel,
                "Live DB",
                algoTag,
                matchedDeals,
                windowResult
        );
    }

    private String callGemini(
            String userQuery,
            List<MaskedDealResponse> allDeals,
            List<MaskedDealResponse> matchedDeals,
            BestStayWindowResponse windowResult,
            String algoTag
    ) throws Exception {
        List<Map<String, Object>> dealContext = allDeals.stream()
                .map(d -> {
                    Map<String, Object> m = new LinkedHashMap<>();
                    m.put("dealId", d.dealId());
                    m.put("mysteryTitle", d.mysteryTitle());
                    m.put("city", d.city());
                    m.put("zoneArea", d.zoneArea());
                    m.put("starRating", d.starRating());
                    m.put("roomCategory", d.roomCategory());
                    m.put("originalPrice", d.originalPrice());
                    m.put("mysteryPrice", d.mysteryPrice());
                    m.put("discountPercent", d.discountPercent());
                    m.put("dsaScore", computeDsaScore(d));
                    m.put("amenityClues", d.amenityClues());
                    m.put("validFrom", d.validFrom() != null ? d.validFrom().toString() : null);
                    m.put("validTo", d.validTo() != null ? d.validTo().toString() : null);
                    return m;
                })
                .toList();

        Map<String, Object> grounding = new LinkedHashMap<>();
        grounding.put("totalActiveDeals", allDeals.size());
        grounding.put("appliedAlgorithm", algoTag);
        grounding.put("allMaskedDealsFromDb", dealContext);
        grounding.put("matchedDealIds", matchedDeals.stream().map(MaskedDealResponse::dealId).toList());
        if (windowResult != null) {
            grounding.put("bestStayWindow", windowResult);
        }

        String prompt = "LIVE DB CONTEXT (JSON):\n"
                + objectMapper.writeValueAsString(grounding)
                + "\n\nUSER QUESTION:\n"
                + userQuery;

        Map<String, Object> payload = Map.of(
                "system_instruction", Map.of("parts", List.of(Map.of("text", SYSTEM_INSTRUCTION))),
                "contents", List.of(Map.of("role", "user", "parts", List.of(Map.of("text", prompt)))),
                "generationConfig", Map.of("temperature", 0.2, "maxOutputTokens", 450)
        );

        String url = "https://generativelanguage.googleapis.com/v1beta/models/" + geminiModel + ":generateContent?key=" + geminiApiKey.trim();

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(url))
                .timeout(Duration.ofSeconds(15))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(objectMapper.writeValueAsString(payload)))
                .build();

        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() < 200 || response.statusCode() >= 300) {
            log.warn("Gemini HTTP {} returned", response.statusCode());
            return null;
        }

        JsonNode root = objectMapper.readTree(response.body());
        JsonNode textNode = root.path("candidates").path(0).path("content").path("parts").path(0).path("text");
        return textNode.isMissingNode() ? null : textNode.asText();
    }

    private List<MaskedDealResponse> filterAndSort(List<MaskedDealResponse> allDeals, String lower, String sortKey) {
        String matchedCity = allDeals.stream()
                .map(MaskedDealResponse::city)
                .filter(Objects::nonNull)
                .distinct()
                .filter(c -> lower.contains(c.toLowerCase(Locale.ROOT)))
                .findFirst()
                .orElse(null);

        Double maxPrice = null;
        Matcher mp = MAX_PRICE_PATTERN.matcher(lower);
        if (mp.find()) {
            maxPrice = Double.parseDouble(mp.group(1));
        }

        Integer minDiscount = null;
        Matcher md = MIN_DISCOUNT_PATTERN.matcher(lower);
        if (md.find()) {
            minDiscount = Integer.parseInt(md.group(1));
        }

        final String cityFilter = matchedCity;
        final Double maxPriceFilter = maxPrice;
        final Integer minDiscountFilter = minDiscount;

        List<MaskedDealResponse> filtered = new ArrayList<>(allDeals.stream()
                .filter(d -> cityFilter == null || (d.city() != null && d.city().equalsIgnoreCase(cityFilter)))
                .filter(d -> maxPriceFilter == null || (d.mysteryPrice() != null && d.mysteryPrice().doubleValue() <= maxPriceFilter))
                .filter(d -> minDiscountFilter == null || d.discountPercent() >= minDiscountFilter)
                .toList());

        switch (sortKey) {
            case "PRICE_ASC" -> filtered.sort(Comparator.comparing(MaskedDealResponse::mysteryPrice));
            case "PRICE_DESC" -> filtered.sort(Comparator.comparing(MaskedDealResponse::mysteryPrice).reversed());
            case "DISCOUNT_DESC" -> filtered.sort(Comparator.comparingInt(MaskedDealResponse::discountPercent).reversed()
                    .thenComparing(Comparator.comparingDouble(this::computeDsaScore).reversed()));
            case "RATING_DESC" -> filtered.sort(Comparator.comparingInt(MaskedDealResponse::starRating).reversed()
                    .thenComparing(Comparator.comparingDouble(this::computeDsaScore).reversed()));
            default -> filtered.sort(Comparator.comparingDouble(this::computeDsaScore).reversed());
        }

        return filtered;
    }

    private String detectSortKey(String lower) {
        if (lower.contains("highest discount") || lower.contains("best discount") || lower.contains("max discount") || lower.contains("most off")) {
            return "DISCOUNT_DESC";
        }
        if (lower.contains("lowest price") || lower.contains("cheapest") || lower.contains("budget")) {
            return "PRICE_ASC";
        }
        if (lower.contains("highest price") || lower.contains("most expensive") || lower.contains("priciest")) {
            return "PRICE_DESC";
        }
        if (lower.contains("star") && (lower.contains("sort") || lower.contains("highest") || lower.contains("best"))) {
            return "RATING_DESC";
        }
        return "DSA_SCORE";
    }

    private String sortTagLabel(String sortKey) {
        return switch (sortKey) {
            case "PRICE_ASC" -> "Sort: Lowest Price";
            case "PRICE_DESC" -> "Sort: Highest Price";
            case "DISCOUNT_DESC" -> "Sort: Highest Discount";
            case "RATING_DESC" -> "Sort: Star Rating";
            default -> "DSA Value Score";
        };
    }

    private int parseStayLength(String lower) {
        Matcher m = STAY_NIGHT_PATTERN.matcher(lower);
        if (m.find()) {
            return Math.min(Math.max(Integer.parseInt(m.group(1)), 1), 10);
        }
        return 3;
    }

    private double computeDsaScore(MaskedDealResponse deal) {
        double price = deal.mysteryPrice() != null ? deal.mysteryPrice().doubleValue() : 0.0;
        double score = (deal.discountPercent() * 1.5) + (deal.starRating() * 10.0) - (price * 0.05);
        return Math.round(score * 100.0) / 100.0;
    }

    private String buildFallbackReply(
            List<MaskedDealResponse> matchedDeals,
            BestStayWindowResponse windowResult,
            String algoTag,
            int totalDeals
    ) {
        if (windowResult != null) {
            return String.format(
                    "**%s** found optimal dates **%s → %s** at **$%s/night** (Total: **$%s**).",
                    algoTag,
                    windowResult.bestCheckInDate(),
                    windowResult.bestCheckOutDate(),
                    windowResult.averageNightlyRate(),
                    windowResult.totalCost()
            );
        }
        if (matchedDeals.isEmpty()) {
            return "No active deals in the database matched those filters (total active deals: **" + totalDeals + "**). Try relaxing your constraints.";
        }
        return String.format("Found **%d** live DB deal(s) ranked by **%s**.", matchedDeals.size(), algoTag);
    }
}
