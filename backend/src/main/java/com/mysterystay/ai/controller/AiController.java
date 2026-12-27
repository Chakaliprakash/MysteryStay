package com.mysterystay.ai.controller;

import com.mysterystay.ai.dto.AiChatRequest;
import com.mysterystay.ai.dto.AiChatResponse;
import com.mysterystay.ai.service.AiAssistantService;
import com.mysterystay.common.response.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/ai")
public class AiController {

    private final AiAssistantService aiAssistantService;

    public AiController(AiAssistantService aiAssistantService) {
        this.aiAssistantService = aiAssistantService;
    }

    /**
     * Public endpoint: Gemini-powered, DB-grounded assistant strictly scoped to
     * MysteryStay masked deals and project DSA algorithms.
     */
    @PostMapping("/chat")
    public ResponseEntity<ApiResponse<AiChatResponse>> chat(@Valid @RequestBody AiChatRequest request) {
        AiChatResponse response = aiAssistantService.chat(request.message());
        return ResponseEntity.ok(ApiResponse.success(response, "AI response generated successfully"));
    }

    /**
     * Public status endpoint: Reports whether GEMINI_API_KEY is configured without exposing secrets.
     */
    @GetMapping("/status")
    public ResponseEntity<ApiResponse<Map<String, Object>>> status() {
        return ResponseEntity.ok(ApiResponse.success(aiAssistantService.status(), "AI status retrieved"));
    }
}
