//#region \0%23tanstack-start-server-fn-resolver
var manifest = { "3347f99c2a4d7d29768d414ad8e1f3e5ae3b38ee7d9edba7a1f8735e20be1c68": {
	functionName: "uploadToImgBB_createServerFn_handler",
	importer: () => import("./imgbb.functions-zDMhTKFg.js")
} };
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
