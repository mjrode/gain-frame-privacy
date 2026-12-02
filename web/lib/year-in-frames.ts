/**
 * Renders the "Year in Frames" recap card for /tools/then-vs-now/ on a
 * canvas, entirely in the browser. 1080x1350 (4:5) so it posts cleanly to
 * Instagram and stories crop it without losing the grid.
 */

import { loadImage } from "@/lib/body-change-client";

export type FramePhoto = { url: string; month: string /* YYYY-MM */ };

const W = 1080;
const H = 1350;
const PAD = 48;
const GAP = 12;
const HEADER = 190;
const FOOTER = 96;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function monthLabel(month: string): string {
  const [y, m] = month.split("-").map(Number);
  if (!y || !m) return "";
  return `${MONTHS[m - 1]} ${y}`;
}

/** Whole months between two YYYY-MM values (b after a). */
export function monthsBetween(a: string, b: string): number {
  const [ya, ma] = a.split("-").map(Number);
  const [yb, mb] = b.split("-").map(Number);
  return (yb - ya) * 12 + (mb - ma);
}

export function gapLabel(months: number): string {
  if (months <= 0) return "under a month";
  if (months < 12) return `${months} month${months === 1 ? "" : "s"}`;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return rest === 0
    ? `${years} year${years === 1 ? "" : "s"}`
    : `${years} year${years === 1 ? "" : "s"}, ${rest} month${rest === 1 ? "" : "s"}`;
}

function cardTitle(photos: FramePhoto[]): string {
  const first = photos[0].month.slice(0, 4);
  const last = photos[photos.length - 1].month.slice(0, 4);
  return first === last ? `My ${last} in frames` : `${first} → ${last} in frames`;
}

function gridShape(n: number): { cols: number; rows: number } {
  if (n <= 2) return { cols: 2, rows: 1 };
  if (n <= 4) return { cols: 2, rows: 2 };
  if (n <= 6) return { cols: 3, rows: 2 };
  if (n <= 9) return { cols: 3, rows: 3 };
  return { cols: 4, rows: 3 };
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const scale = Math.max(w / img.width, h / img.height);
  const sw = w / scale;
  const sh = h / scale;
  // Bias the crop slightly upward: progress photos put the torso above center.
  const sx = (img.width - sw) / 2;
  const sy = Math.max(0, (img.height - sh) * 0.35);
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function renderYearInFrames(
  photos: FramePhoto[],
  options: { stat?: string | null } = {},
): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported in this browser.");
  const sans = '"Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

  ctx.fillStyle = "#111111";
  ctx.fillRect(0, 0, W, H);

  // Header
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 64px ${sans}`;
  ctx.textBaseline = "alphabetic";
  ctx.fillText(cardTitle(photos), PAD, PAD + 70);
  const span = monthsBetween(photos[0].month, photos[photos.length - 1].month);
  const sub = [
    `${photos.length} photos`,
    `${gapLabel(span)}`,
    options.stat ?? null,
  ].filter(Boolean).join("  ·  ");
  ctx.fillStyle = "#a6a6a2";
  ctx.font = `500 32px ${sans}`;
  ctx.fillText(sub, PAD, PAD + 122);

  // Grid
  const { cols, rows } = gridShape(photos.length);
  const gridTop = HEADER;
  const gridH = H - HEADER - FOOTER;
  const cellW = (W - PAD * 2 - GAP * (cols - 1)) / cols;
  const cellH = (gridH - GAP * (rows - 1)) / rows;
  const images = await Promise.all(photos.map((p) => loadImage(p.url)));

  images.forEach((img, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = PAD + col * (cellW + GAP);
    const y = gridTop + row * (cellH + GAP);
    ctx.save();
    roundRect(ctx, x, y, cellW, cellH, 18);
    ctx.clip();
    drawCover(ctx, img, x, y, cellW, cellH);
    // Label scrim
    const grad = ctx.createLinearGradient(0, y + cellH - 80, 0, y + cellH);
    grad.addColorStop(0, "rgba(0,0,0,0)");
    grad.addColorStop(1, "rgba(0,0,0,0.65)");
    ctx.fillStyle = grad;
    ctx.fillRect(x, y + cellH - 80, cellW, 80);
    ctx.restore();
    ctx.fillStyle = "#ffffff";
    ctx.font = `700 ${cols >= 4 ? 24 : 28}px ${sans}`;
    ctx.fillText(monthLabel(photos[i].month), x + 16, y + cellH - 18);
  });

  // Footer
  ctx.fillStyle = "#e84c3d";
  ctx.beginPath();
  ctx.arc(PAD + 10, H - FOOTER / 2 - 4, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = `600 28px ${sans}`;
  ctx.fillText("gainframe.app", PAD + 32, H - FOOTER / 2 + 6);
  ctx.fillStyle = "#777774";
  ctx.font = `500 24px ${sans}`;
  ctx.textAlign = "right";
  ctx.fillText("Then vs now", W - PAD, H - FOOTER / 2 + 6);
  ctx.textAlign = "left";

  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Couldn't build the image."))), "image/png"),
  );
}
