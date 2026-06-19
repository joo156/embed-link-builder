import { i as createServerFn, p as TSS_SERVER_FUNCTION } from "./esm-Dova13aH.js";
//#region node_modules/@tanstack/start-server-core/dist/esm/createServerRpc.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
//#endregion
//#region src/lib/imgbb.functions.ts?tss-serverfn-split
var uploadToImgBB_createServerFn_handler = createServerRpc({
	id: "3347f99c2a4d7d29768d414ad8e1f3e5ae3b38ee7d9edba7a1f8735e20be1c68",
	name: "uploadToImgBB",
	filename: "src/lib/imgbb.functions.ts"
}, (opts) => uploadToImgBB.__executeServer(opts));
var uploadToImgBB = createServerFn({ method: "POST" }).inputValidator((input) => {
	if (!input || typeof input.imageBase64 !== "string" || input.imageBase64.length === 0) throw new Error("imageBase64 is required");
	if (input.imageBase64.length > 32 * 1024 * 1024) throw new Error("Image is too large (max ~24MB)");
	return {
		imageBase64: input.imageBase64,
		name: input.name?.slice(0, 120)
	};
}).handler(uploadToImgBB_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.IMGBB_API_KEY;
	if (!apiKey) throw new Error("IMGBB_API_KEY missing");
	const body = new URLSearchParams();
	body.set("image", data.imageBase64);
	if (data.name) body.set("name", data.name);
	const res = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`, {
		method: "POST",
		headers: { "Content-Type": "application/x-www-form-urlencoded" },
		body: body.toString()
	});
	const json = await res.json();
	if (!res.ok || !json.success || !json.data) throw new Error(json.error?.message || `ImgBB upload failed (${res.status})`);
	const d = json.data;
	return {
		url: d.url,
		displayUrl: d.display_url,
		deleteUrl: d.delete_url ?? null,
		thumbUrl: d.thumb?.url ?? d.display_url,
		title: d.title ?? null,
		width: d.width ?? null,
		height: d.height ?? null,
		size: d.size ?? null
	};
});
//#endregion
export { uploadToImgBB_createServerFn_handler };
