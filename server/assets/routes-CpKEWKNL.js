import { t as getServerFnById } from "./__23tanstack-start-server-fn-resolver-DuWHOEjt.js";
import { i as createServerFn, p as TSS_SERVER_FUNCTION } from "./esm-Dova13aH.js";
import * as React from "react";
import { useCallback, useRef, useState } from "react";
import { isRedirect, useRouter } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region node_modules/@tanstack/react-start/dist/esm/useServerFn.js
function useServerFn(serverFn) {
	const router = useRouter();
	return React.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
//#endregion
//#region node_modules/@tanstack/start-server-core/dist/esm/createSsrRpc.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
//#endregion
//#region src/lib/imgbb.functions.ts
var uploadToImgBB = createServerFn({ method: "POST" }).inputValidator((input) => {
	if (!input || typeof input.imageBase64 !== "string" || input.imageBase64.length === 0) throw new Error("imageBase64 is required");
	if (input.imageBase64.length > 32 * 1024 * 1024) throw new Error("Image is too large (max ~24MB)");
	return {
		imageBase64: input.imageBase64,
		name: input.name?.slice(0, 120)
	};
}).handler(createSsrRpc("3347f99c2a4d7d29768d414ad8e1f3e5ae3b38ee7d9edba7a1f8735e20be1c68"));
//#endregion
//#region src/routes/index.tsx?tsr-split=component
function fileToBase64(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => {
			const result = reader.result;
			const comma = result.indexOf(",");
			resolve(comma >= 0 ? result.slice(comma + 1) : result);
		};
		reader.onerror = () => reject(reader.error);
		reader.readAsDataURL(file);
	});
}
function formatBytes(n) {
	if (n === null || n === void 0) return "";
	if (n < 1024) return `${n} B`;
	if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
	return `${(n / 1024 / 1024).toFixed(2)} MB`;
}
function Index() {
	const upload = useServerFn(uploadToImgBB);
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState(null);
	const [result, setResult] = useState(null);
	const [dragOver, setDragOver] = useState(false);
	const [previewUrl, setPreviewUrl] = useState(null);
	const [autoCopied, setAutoCopied] = useState(false);
	const inputRef = useRef(null);
	const handleFile = useCallback(async (file) => {
		setError(null);
		setResult(null);
		if (!file.type.startsWith("image/")) {
			setError("Please choose an image file.");
			return;
		}
		if (file.size > 20 * 1024 * 1024) {
			setError("Max file size is 20MB.");
			return;
		}
		setPreviewUrl(URL.createObjectURL(file));
		setBusy(true);
		try {
			const res = await upload({ data: {
				imageBase64: await fileToBase64(file),
				name: file.name
			} });
			setResult(res);
			try {
				await navigator.clipboard.writeText(res.displayUrl);
				setAutoCopied(true);
				setTimeout(() => setAutoCopied(false), 2500);
			} catch {}
		} catch (e) {
			setError(e instanceof Error ? e.message : "Upload failed");
		} finally {
			setBusy(false);
		}
	}, [upload]);
	const reset = () => {
		setResult(null);
		setPreviewUrl(null);
		setError(null);
	};
	const onDrop = (e) => {
		e.preventDefault();
		setDragOver(false);
		const f = e.dataTransfer.files?.[0];
		if (f) handleFile(f);
	};
	return /* @__PURE__ */ jsxs("main", {
		className: "relative min-h-screen px-4 py-10 sm:py-16",
		children: [/* @__PURE__ */ jsx("div", {
			className: "pointer-events-none absolute inset-0 ring-grid opacity-60",
			"aria-hidden": true
		}), /* @__PURE__ */ jsxs("div", {
			className: "relative mx-auto w-full max-w-2xl",
			children: [
				/* @__PURE__ */ jsxs("header", {
					className: "mb-8 text-center sm:mb-12",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur",
							children: [/* @__PURE__ */ jsxs("span", {
								className: "relative flex h-2 w-2",
								children: [/* @__PURE__ */ jsx("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-success/70 opacity-75" }), /* @__PURE__ */ jsx("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-success" })]
							}), "Live - Powered by ImgBB"]
						}),
						/* @__PURE__ */ jsx("h1", {
							className: "text-gradient text-5xl font-extrabold tracking-tight sm:text-6xl",
							children: "ImgBridge"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mx-auto mt-4 max-w-md text-balance text-sm text-muted-foreground sm:text-base",
							children: "Drop an image. Get a clean link, embed code, and markdown in a blink."
						})
					]
				}),
				/* @__PURE__ */ jsxs("section", {
					onDragOver: (e) => {
						e.preventDefault();
						setDragOver(true);
					},
					onDragLeave: () => setDragOver(false),
					onDrop,
					className: `group relative overflow-hidden rounded-2xl border bg-card/50 p-6 transition surface-card sm:p-10 ${dragOver ? "border-primary/70 animate-drop-pulse" : "border-dashed border-border hover:border-primary/50"}`,
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-col items-center text-center",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "mb-5 grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-primary/15 text-primary ring-1 ring-primary/30",
									children: /* @__PURE__ */ jsxs("svg", {
										width: "26",
										height: "26",
										viewBox: "0 0 24 24",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2",
										strokeLinecap: "round",
										strokeLinejoin: "round",
										children: [
											/* @__PURE__ */ jsx("path", { d: "M12 16V4" }),
											/* @__PURE__ */ jsx("path", { d: "m6 10 6-6 6 6" }),
											/* @__PURE__ */ jsx("path", { d: "M20 16v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2" })
										]
									})
								}),
								/* @__PURE__ */ jsx("h2", {
									className: "text-lg font-semibold sm:text-xl",
									children: dragOver ? "Release to upload" : "Drop an image here"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: "PNG, JPG, GIF, WEBP - up to 20MB"
								}),
								/* @__PURE__ */ jsx("input", {
									ref: inputRef,
									type: "file",
									accept: "image/*",
									className: "sr-only",
									onChange: (e) => {
										const f = e.target.files?.[0];
										if (f) handleFile(f);
									}
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "mt-6 flex flex-wrap items-center justify-center gap-2",
									children: [/* @__PURE__ */ jsx("button", {
										type: "button",
										disabled: busy,
										onClick: () => inputRef.current?.click(),
										className: "btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold",
										children: busy ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", { className: "h-3.5 w-3.5 animate-spin rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground" }), "Uploading..."] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("svg", {
											width: "16",
											height: "16",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2.2",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											children: [
												/* @__PURE__ */ jsx("rect", {
													width: "18",
													height: "18",
													x: "3",
													y: "3",
													rx: "2"
												}),
												/* @__PURE__ */ jsx("circle", {
													cx: "9",
													cy: "9",
													r: "2"
												}),
												/* @__PURE__ */ jsx("path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" })
											]
										}), "Choose image"] })
									}), (result || previewUrl) && !busy && /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: reset,
										className: "rounded-xl border border-border bg-card/60 px-4 py-2.5 text-sm font-medium text-muted-foreground transition hover:text-foreground",
										children: "Reset"
									})]
								})
							]
						}),
						(previewUrl || result) && /* @__PURE__ */ jsx("div", {
							className: "mt-6 overflow-hidden rounded-xl border border-border bg-background/40",
							children: /* @__PURE__ */ jsx("img", {
								src: result?.displayUrl || previewUrl || "",
								alt: "Uploaded preview",
								className: "max-h-80 w-full object-contain"
							})
						}),
						error && /* @__PURE__ */ jsx("p", {
							className: "mt-4 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-center text-sm text-destructive-foreground",
							children: error
						})
					]
				}),
				result && /* @__PURE__ */ jsxs("section", {
					className: "mt-6 space-y-3",
					children: [
						/* @__PURE__ */ jsx(LinkRow, {
							label: "Direct link",
							value: result.displayUrl,
							autoCopied
						}),
						/* @__PURE__ */ jsx(LinkRow, {
							label: "Embed (HTML)",
							value: `<img src="${result.displayUrl}" alt="" />`
						}),
						/* @__PURE__ */ jsx(LinkRow, {
							label: "Markdown",
							value: `![image](${result.displayUrl})`
						}),
						/* @__PURE__ */ jsx(LinkRow, {
							label: "Viewer page",
							value: result.url
						}),
						result.deleteUrl && /* @__PURE__ */ jsx(LinkRow, {
							label: "Delete link",
							value: result.deleteUrl
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "pt-1 text-center text-xs text-muted-foreground",
							children: [result.width && result.height ? `${result.width}x${result.height} - ` : "", formatBytes(result.size)]
						})
					]
				}),
				/* @__PURE__ */ jsx("footer", {
					className: "mt-14 text-center text-xs text-muted-foreground",
					children: "Built with ImgBridge - Hosted images served by ImgBB"
				})
			]
		})]
	});
}
function LinkRow({ label, value, autoCopied }) {
	const [copied, setCopied] = useState(false);
	const showCopied = copied || autoCopied;
	const copy = async () => {
		try {
			await navigator.clipboard.writeText(value);
			setCopied(true);
			setTimeout(() => setCopied(false), 1500);
		} catch {}
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-xl border border-border p-2 pl-3 surface-card sm:gap-3",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ jsx("p", {
				className: "text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground",
				children: label
			}), /* @__PURE__ */ jsx("p", {
				className: "truncate font-mono text-xs text-foreground sm:text-sm",
				children: value
			})]
		}), /* @__PURE__ */ jsx("button", {
			onClick: copy,
			"aria-label": showCopied ? "Copied" : `Copy ${label}`,
			className: `inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${showCopied ? "bg-success text-success-foreground" : "btn-primary"}`,
			children: showCopied ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("svg", {
				width: "14",
				height: "14",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2.6",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: /* @__PURE__ */ jsx("path", { d: "M20 6 9 17l-5-5" })
			}), "Copied"] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("svg", {
				width: "14",
				height: "14",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2.2",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [/* @__PURE__ */ jsx("rect", {
					width: "14",
					height: "14",
					x: "8",
					y: "8",
					rx: "2"
				}), /* @__PURE__ */ jsx("path", { d: "M4 16V6a2 2 0 0 1 2-2h10" })]
			}), "Copy"] })
		})]
	});
}
//#endregion
export { Index as component };
