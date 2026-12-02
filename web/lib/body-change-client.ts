/**
 * Browser-side client for the body-change-check edge function (the
 * "two-photo engine"), shared by /tools/glp-1-before-and-after/ and
 * /tools/then-vs-now/.
 */

export const BODY_CHANGE_FUNCTION_URL =
  "https://qpctmhhnomeeyajbivne.supabase.co/functions/v1/body-change-check";

export type BodyChangeConfidence = "low" | "medium" | "high";
export type BodyChangeFat = "clear_loss" | "some_loss" | "no_clear_change" | "gain";
export type BodyChangeMuscle = "likely_kept" | "mixed" | "possible_loss" | "unclear";

export type BodyChangeAnalysis = {
  comparability: string;
  fat_change: BodyChangeFat;
  muscle_signal: BodyChangeMuscle;
  visible_changes: string[];
  muscle_note: string;
  headline: string;
  actions: string[];
  confidence: BodyChangeConfidence;
  remaining_lifetime: number;
};

export function getOrCreateClientId(): string {
  // Shared by all photo tools on purpose; the function salts quotas per tool.
  const KEY = "gf_tid";
  try {
    const existing = localStorage.getItem(KEY);
    if (existing && /^[0-9a-f-]{36}$/i.test(existing)) return existing;
  } catch {
    /* localStorage may be blocked */
  }
  const id = crypto.randomUUID();
  try {
    localStorage.setItem(KEY, id);
  } catch {
    /* ignore */
  }
  return id;
}

export async function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("Couldn't read that image."));
    el.src = src;
  });
}

/** Downscale to `maxDim` JPEG base64. Redrawing on a canvas also drops EXIF
 * metadata (GPS, camera) before anything leaves the browser. */
export async function preprocessImage(file: File, maxDim = 1024): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * ratio);
    canvas.height = Math.round(img.height * ratio);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas not supported in this browser.");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.85).split(",")[1] ?? "";
  } finally {
    URL.revokeObjectURL(url);
  }
}

export type BodyChangeError =
  | { kind: "unusable"; message: string }
  | { kind: "rate_limited"; message: string; lifetime: boolean }
  | { kind: "error"; message: string };

/** Maps a non-OK engine response to a user-facing state. */
export async function readBodyChangeError(res: Response): Promise<BodyChangeError> {
  const err = (await res.json().catch(() => ({}))) as { error?: string; message?: string };
  if (res.status === 422) {
    return { kind: "unusable", message: err.message ?? "We couldn't compare those photos." };
  }
  if (res.status === 429) {
    return {
      kind: "rate_limited",
      message: err.message ?? "You've used your free check.",
      lifetime: err.error === "lifetime_limited",
    };
  }
  if (res.status === 413) {
    return { kind: "error", message: "Those photos are too large. Try smaller ones." };
  }
  return { kind: "error", message: "The check is having a moment. Try again in a minute." };
}
