import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useCallback, useRef, useState } from "react";
import { uploadToImgBB } from "@/lib/imgbb.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ImgBridge - Upload once. Share anywhere." },
      {
        name: "description",
        content:
          "ImgBridge is a fast, minimal image uploader. Drop an image and get instant direct links, embed code, and a preview.",
      },
      { property: "og:title", content: "ImgBridge - Upload once. Share anywhere." },
      {
        property: "og:description",
        content: "Drop an image and get instant direct links, embed code, and a preview.",
      },
    ],
  }),
  component: Index,
});

type UploadResult = {
  url: string;
  displayUrl: string;
  deleteUrl: string | null;
  thumbUrl: string;
  width: number | null;
  height: number | null;
  size: number | null;
};

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const comma = result.indexOf(",");
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function formatBytes(n: number | null) {
  if (n === null || n === undefined) return "";
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(2)} MB`;
}

function Index() {
  const upload = useServerFn(uploadToImgBB);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<UploadResult | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [autoCopied, setAutoCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    async (file: File) => {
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
        const imageBase64 = await fileToBase64(file);
        const res = (await upload({ data: { imageBase64, name: file.name } })) as UploadResult;
        setResult(res);
        try {
          await navigator.clipboard.writeText(res.displayUrl);
          setAutoCopied(true);
          setTimeout(() => setAutoCopied(false), 2500);
        } catch {
          /* clipboard unavailable */
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : "Upload failed");
      } finally {
        setBusy(false);
      }
    },
    [upload],
  );

  const reset = () => {
    setResult(null);
    setPreviewUrl(null);
    setError(null);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  };

  return (
    <main className="relative min-h-screen px-4 py-10 sm:py-16">
      <div className="pointer-events-none absolute inset-0 ring-grid opacity-60" aria-hidden />
      <div className="relative mx-auto w-full max-w-2xl">
        <header className="mb-8 text-center sm:mb-12">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success/70 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            Live - Powered by ImgBB
          </div>
          <h1 className="text-gradient text-5xl font-extrabold tracking-tight sm:text-6xl">
            ImgBridge
          </h1>
          <p className="mx-auto mt-4 max-w-md text-balance text-sm text-muted-foreground sm:text-base">
            Drop an image. Get a clean link, embed code, and markdown in a blink.
          </p>
        </header>

        <section
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          className={`group relative overflow-hidden rounded-2xl border bg-card/50 p-6 transition surface-card sm:p-10 ${
            dragOver
              ? "border-primary/70 animate-drop-pulse"
              : "border-dashed border-border hover:border-primary/50"
          }`}
        >
          <div className="flex flex-col items-center text-center">
            <div className="mb-5 grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-primary/15 text-primary ring-1 ring-primary/30">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 16V4" />
                <path d="m6 10 6-6 6 6" />
                <path d="M20 16v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2" />
              </svg>
            </div>
            <h2 className="text-lg font-semibold sm:text-xl">
              {dragOver ? "Release to upload" : "Drop an image here"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              PNG, JPG, GIF, WEBP - up to 20MB
            </p>

            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
            />

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => inputRef.current?.click()}
                className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                {busy ? (
                  <>
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="18" height="18" x="3" y="3" rx="2" />
                      <circle cx="9" cy="9" r="2" />
                      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                    </svg>
                    Choose image
                  </>
                )}
              </button>
              {(result || previewUrl) && !busy && (
                <button
                  type="button"
                  onClick={reset}
                  className="rounded-xl border border-border bg-card/60 px-4 py-2.5 text-sm font-medium text-muted-foreground transition hover:text-foreground"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {(previewUrl || result) && (
            <div className="mt-6 overflow-hidden rounded-xl border border-border bg-background/40">
              <img
                src={result?.displayUrl || previewUrl || ""}
                alt="Uploaded preview"
                className="max-h-80 w-full object-contain"
              />
            </div>
          )}

          {error && (
            <p className="mt-4 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-center text-sm text-destructive-foreground">
              {error}
            </p>
          )}
        </section>

        {result && (
          <section className="mt-6 space-y-3">
            <LinkRow label="Direct link" value={result.displayUrl} autoCopied={autoCopied} />
            <LinkRow label="Embed (HTML)" value={`<img src="${result.displayUrl}" alt="" />`} />
            <LinkRow label="Markdown" value={`![image](${result.displayUrl})`} />
            <LinkRow label="Viewer page" value={result.url} />
            {result.deleteUrl && <LinkRow label="Delete link" value={result.deleteUrl} />}
            <p className="pt-1 text-center text-xs text-muted-foreground">
              {result.width && result.height ? `${result.width}x${result.height} - ` : ""}
              {formatBytes(result.size)}
            </p>
          </section>
        )}

        <footer className="mt-14 text-center text-xs text-muted-foreground">
          Built with ImgBridge - Hosted images served by ImgBB
        </footer>
      </div>
    </main>
  );
}

function LinkRow({ label, value, autoCopied }: { label: string; value: string; autoCopied?: boolean }) {
  const [copied, setCopied] = useState(false);
  const showCopied = copied || autoCopied;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  };
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-xl border border-border p-2 pl-3 surface-card sm:gap-3">
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {label}
        </p>
        <p className="truncate font-mono text-xs text-foreground sm:text-sm">{value}</p>
      </div>
      <button
        onClick={copy}
        aria-label={showCopied ? "Copied" : `Copy ${label}`}
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
          showCopied
            ? "bg-success text-success-foreground"
            : "btn-primary"
        }`}
      >
        {showCopied ? (
          <>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
            Copied
          </>
        ) : (
          <>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="14" height="14" x="8" y="8" rx="2" />
              <path d="M4 16V6a2 2 0 0 1 2-2h10" />
            </svg>
            Copy
          </>
        )}
      </button>
    </div>
  );
}
