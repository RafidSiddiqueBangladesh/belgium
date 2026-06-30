import { i as TSS_SERVER_FUNCTION, l as createServerFn } from "./esm-TvEv1dBj.mjs";
import { Dt as objectType, Et as numberType, Ot as stringType, Tt as arrayType } from "../_libs/@ai-sdk/gateway+[...].mjs";
import { t as generateText } from "../_libs/ai.mjs";
import { t as createOpenAICompatible } from "../_libs/ai-sdk__openai-compatible.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ai.functions-D4SXmYPb.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function createAiGatewayProvider(apiKey) {
	return createOpenAICompatible({
		name: "ai-gateway",
		baseURL: "https://ai.gateway.example.com/v1",
		headers: { "X-API-Key": apiKey }
	});
}
var InsightInput = objectType({
	name: stringType(),
	refnis: stringType(),
	population: numberType().nullable().optional(),
	density: numberType().nullable().optional(),
	medianPrice: numberType().nullable().optional(),
	priceTrend: arrayType(objectType({
		year: numberType(),
		median: numberType().nullable()
	})).default([]),
	popTrend: arrayType(objectType({
		year: numberType(),
		population: numberType().nullable()
	})).default([])
});
var generateMarketInsight_createServerFn_handler = createServerRpc({
	id: "948d58a503d69b74208d918c412137c694d840fcf715b08312261ff59e22c8c1",
	name: "generateMarketInsight",
	filename: "src/lib/ai.functions.ts"
}, (opts) => generateMarketInsight.__executeServer(opts));
var generateMarketInsight = createServerFn({ method: "POST" }).inputValidator((input) => InsightInput.parse(input)).handler(generateMarketInsight_createServerFn_handler, async ({ data }) => {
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
		prompt
	});
	return { text };
});
var ChatInput = objectType({
	question: stringType().min(1),
	context: stringType().optional()
});
var askAssistant_createServerFn_handler = createServerRpc({
	id: "c291f2b264a8df20193c647ec8f8f26a302b159ba64d3c2e10c7ecf9b6a99e5a",
	name: "askAssistant",
	filename: "src/lib/ai.functions.ts"
}, (opts) => askAssistant.__executeServer(opts));
var askAssistant = createServerFn({ method: "POST" }).inputValidator((input) => ChatInput.parse(input)).handler(askAssistant_createServerFn_handler, async ({ data }) => {
	const key = process.env.AI_GATEWAY_API_KEY;
	if (!key) throw new Error("Missing AI_GATEWAY_API_KEY");
	const { text } = await generateText({
		model: createAiGatewayProvider(key)("google/gemini-3-flash-preview"),
		system: "You are Aurora, an AI real-estate intelligence assistant for the Belgian housing market. Answer crisply with concrete numbers when possible. Use markdown.",
		prompt: `${data.context ? `Context:\n${data.context}\n\n` : ""}Question: ${data.question}`
	});
	return { text };
});
//#endregion
export { askAssistant_createServerFn_handler, generateMarketInsight_createServerFn_handler };
