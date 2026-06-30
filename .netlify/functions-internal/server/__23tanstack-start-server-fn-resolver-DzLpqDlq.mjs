//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-DzLpqDlq.js
var manifest = {
	"948d58a503d69b74208d918c412137c694d840fcf715b08312261ff59e22c8c1": {
		functionName: "generateMarketInsight_createServerFn_handler",
		importer: () => import("./_ssr/ai.functions-D4SXmYPb.mjs")
	},
	"c291f2b264a8df20193c647ec8f8f26a302b159ba64d3c2e10c7ecf9b6a99e5a": {
		functionName: "askAssistant_createServerFn_handler",
		importer: () => import("./_ssr/ai.functions-D4SXmYPb.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ?? await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
