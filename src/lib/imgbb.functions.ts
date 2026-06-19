import { createServerFn } from "@tanstack/react-start";

export const uploadToImgBB = createServerFn({ method: "POST" })
  .inputValidator((input: { imageBase64: string; name?: string }) => {
    if (!input || typeof input.imageBase64 !== "string" || input.imageBase64.length === 0) {
      throw new Error("imageBase64 is required");
    }
    if (input.imageBase64.length > 32 * 1024 * 1024) {
      throw new Error("Image is too large (max ~24MB)");
    }
    return { imageBase64: input.imageBase64, name: input.name?.slice(0, 120) };
  })
  .handler(async ({ data }) => {
    const apiKey = process.env.IMGBB_API_KEY;
    if (!apiKey) throw new Error("IMGBB_API_KEY missing");

    const body = new URLSearchParams();
    body.set("image", data.imageBase64);
    if (data.name) body.set("name", data.name);

    const res = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });

    const json = (await res.json()) as {
      success?: boolean;
      data?: {
        url: string;
        display_url: string;
        delete_url?: string;
        thumb?: { url: string };
        medium?: { url: string };
        image?: { url: string };
        title?: string;
        size?: number;
        width?: number;
        height?: number;
      };
      error?: { message?: string };
    };

    if (!res.ok || !json.success || !json.data) {
      throw new Error(json.error?.message || `ImgBB upload failed (${res.status})`);
    }

    const d = json.data;
    return {
      url: d.url,
      displayUrl: d.display_url,
      deleteUrl: d.delete_url ?? null,
      thumbUrl: d.thumb?.url ?? d.display_url,
      title: d.title ?? null,
      width: d.width ?? null,
      height: d.height ?? null,
      size: d.size ?? null,
    };
  });
