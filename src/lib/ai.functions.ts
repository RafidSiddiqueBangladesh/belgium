import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";
import { createAiGatewayProvider } from "./ai-gateway.server";

const InsightInput = z.object({
  name: z.string(),
  refnis: z.string(),
  population: z.number().nullable().optional(),
  density: z.number().nullable().optional(),
  medianPrice: z.number().nullable().optional(),
  priceTrend: z.array(z.object({ year: z.number(), median: z.number().nullable() })).default([]),
  popTrend: z.array(z.object({ year: z.number(), population: z.number().nullable() })).default([]),
});

export const generateMarketInsight = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => InsightInput.parse(input))
  .handler(async ({ data }) => {
    const key = process.env.AI_GATEWAY_API_KEY;
    if (!key) throw new Error("Missing AI_GATEWAY_API_KEY");
    const gw = createAiGatewayProvider(key);
    const prompt = `You are a senior real-estate market analyst covering Belgium.
Municipality: ${data.name} (REFNIS ${data.refnis})
Latest population: ${data.population ?? "n/a"} (density ${data.density ?? "n/a"} /km²)
Latest median house price (all houses): €${data.medianPrice ?? "n/a"}
Median house price by year: ${JSON.stringify(data.priceTrend)}
Population by year: ${JSON.stringify(data.popTrend)}

Write a concise, premium investor-grade market brief in markdown with these sections:
## Snapshot
## Price Dynamics
## Demand & Demographics
## Investment Outlook (12–36 months)
## Risks
Keep it sharp, quantitative, and reference the numbers. ~220 words.`;
    const { text } = await generateText({
      model: gw("google/gemini-3-flash-preview"),
      prompt,
    });
    return { text };
  });

const ChatInput = z.object({
  question: z.string().min(1),
  context: z.string().optional(),
});

export const askAssistant = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => ChatInput.parse(input))
  .handler(async ({ data }) => {
    const key = process.env.AI_GATEWAY_API_KEY;
    if (!key) throw new Error("Missing AI_GATEWAY_API_KEY");
    const gw = createAiGatewayProvider(key);
    const { text } = await generateText({
      model: gw("google/gemini-3-flash-preview"),
      system:
        "You are Aurora, an AI real-estate intelligence assistant for the Belgian housing market. Answer crisply with concrete numbers when possible. Use markdown.",
      prompt: `${data.context ? `Context:\n${data.context}\n\n` : ""}Question: ${data.question}`,
    });
    return { text };
  });