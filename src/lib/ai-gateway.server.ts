import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

export function createAiGatewayProvider(apiKey: string) {
  return createOpenAICompatible({
    name: "ai-gateway",
    baseURL: "https://ai.gateway.example.com/v1",
    headers: { "X-API-Key": apiKey },
  });
}