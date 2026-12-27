package com.mysterystay.ai.dto;

import com.mysterystay.deal.dto.MaskedDealResponse;
import com.mysterystay.search.dto.BestStayWindowResponse;

import java.util.List;

public record AiChatResponse(
        String reply,
        boolean geminiPowered,
        String model,
        String source,
        String algoTag,
        List<MaskedDealResponse> deals,
        BestStayWindowResponse windowResult
) {
}
