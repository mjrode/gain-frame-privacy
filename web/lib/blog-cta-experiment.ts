import type { BlogCtaIntent } from "./blog-cta.ts";

export const BLOG_CTA_EXPERIMENT_ID = "blog_contextual_cta_v1";
export const BLOG_CTA_EXPERIMENT_PHASE = "ios_inline_desktop_sticky_v3_rollout";
// Android keeps its existing allocation; the new phase is a device rollout, not an A/B test.
/** Desktop-only randomized phase approved 2026-12-08: sticky control vs a tool handoff card. */
export const BLOG_CTA_DESKTOP_PHASE = "desktop_tool_handoff_v4_stable_assignment";
export const BLOG_CTA_DESKTOP_STORAGE_KEY =
  "gainframe:experiment:blog_contextual_cta_v1:desktop_tool_handoff_v4_stable_assignment";
export const BLOG_CTA_EXPERIMENT_STORAGE_KEY =
  "gainframe:experiment:blog_contextual_cta_v1:sticky_vs_editorial_inline_v2_stable_assignment";

export const BLOG_CTA_VARIANTS = [
  "sticky_control",
  "editorial_inline",
] as const;

export const BLOG_CTA_DESKTOP_VARIANTS = [
  "sticky_control",
  "tool_handoff_inline",
] as const;

export type BlogCtaVariant =
  | (typeof BLOG_CTA_VARIANTS)[number]
  | (typeof BLOG_CTA_DESKTOP_VARIANTS)[number];

type BlogCtaPlatform = "ios" | "android" | "desktop" | "unknown";

/** Desktop events belong to the v4 randomized phase; every other device keeps v3. */
export function blogCtaExperimentPhase(platform: string): string {
  return platform === "desktop" ? BLOG_CTA_DESKTOP_PHASE : BLOG_CTA_EXPERIMENT_PHASE;
}

export type BlogCtaAssignment = {
  forced: boolean;
  variant: BlogCtaVariant;
};

let inMemoryBlogCtaVariant: BlogCtaVariant | null = null;
let inMemoryDesktopVariant: BlogCtaVariant | null = null;

/** Clears page-lifetime state for isolated tests. */
export function clearBlogCtaAssignmentMemory(): void {
  inMemoryBlogCtaVariant = null;
  inMemoryDesktopVariant = null;
}

export function isBlogCtaVariant(value: unknown): value is BlogCtaVariant {
  return (
    typeof value === "string" &&
    ([...BLOG_CTA_VARIANTS, ...BLOG_CTA_DESKTOP_VARIANTS] as string[]).includes(value)
  );
}

function isDesktopVariant(value: unknown): value is BlogCtaVariant {
  return (
    typeof value === "string" &&
    (BLOG_CTA_DESKTOP_VARIANTS as readonly string[]).includes(value)
  );
}

export function blogCtaDesktopVariantForRandom(value: number): BlogCtaVariant {
  const bounded = Number.isFinite(value)
    ? Math.min(Math.max(value, 0), 0.999999)
    : 0;
  return bounded < 0.5 ? "sticky_control" : "tool_handoff_inline";
}

export function blogCtaVariantForRandom(value: number): BlogCtaVariant {
  const bounded = Number.isFinite(value)
    ? Math.min(Math.max(value, 0), 0.999999)
    : 0;
  return bounded < 0.5 ? "sticky_control" : "editorial_inline";
}

/** Restore the current phase's saved assignment before choosing a new variant.
 * QA overrides are marked forced and never replace the saved visitor choice. */
export function getBlogCtaAssignment(
  storage: Pick<Storage, "getItem" | "setItem"> | null | undefined = undefined,
  search = typeof window === "undefined" ? "" : window.location.search,
  random = Math.random,
  platform: BlogCtaPlatform = "unknown",
): BlogCtaAssignment {
  try {
    const forced = new URLSearchParams(search).get("gf_blog_cta_variant");
    if (isBlogCtaVariant(forced)) {
      return { variant: forced, forced: true };
    }
  } catch {
    // A malformed query string should never block article content.
  }

  // iOS keeps the approved v3 rollout and ignores historical random choices.
  if (platform === "ios") return { variant: "editorial_inline", forced: false };

  let resolvedStorage = storage ?? null;
  if (storage === undefined && typeof window !== "undefined") {
    try {
      resolvedStorage = window.localStorage;
    } catch {
      // Storage may be blocked; retain the page-lifetime fallback.
    }
  }

  // Desktop is randomized in its own v4 phase, under its own key, so the
  // Android v2 assignment is never read or overwritten here.
  if (platform === "desktop") {
    try {
      const stored = resolvedStorage?.getItem(BLOG_CTA_DESKTOP_STORAGE_KEY);
      if (isDesktopVariant(stored)) inMemoryDesktopVariant = stored;
    } catch {
      // A temporary storage error must never block the CTA.
    }
    if (!inMemoryDesktopVariant) {
      inMemoryDesktopVariant = blogCtaDesktopVariantForRandom(random());
    }
    try {
      resolvedStorage?.setItem(BLOG_CTA_DESKTOP_STORAGE_KEY, inMemoryDesktopVariant);
    } catch {
      // Keep the same page choice when persistence is unavailable.
    }
    return { variant: inMemoryDesktopVariant, forced: false };
  }
  try {
    const stored = resolvedStorage?.getItem(BLOG_CTA_EXPERIMENT_STORAGE_KEY);
    if (isBlogCtaVariant(stored)) inMemoryBlogCtaVariant = stored;
  } catch {
    // A temporary storage error must never block the CTA.
  }
  if (!inMemoryBlogCtaVariant) {
    inMemoryBlogCtaVariant = blogCtaVariantForRandom(random());
  }
  try {
    resolvedStorage?.setItem(BLOG_CTA_EXPERIMENT_STORAGE_KEY, inMemoryBlogCtaVariant);
  } catch {
    // Keep the same page choice when persistence is unavailable.
  }
  return { variant: inMemoryBlogCtaVariant, forced: false };
}

export function getBlogCtaAttribution(
  intent: BlogCtaIntent,
  variant: BlogCtaVariant,
): { campaign: string; content: string } {
  return {
    campaign: `web-blog-${variant.replaceAll("_", "-")}`,
    content: `blog_cta_${variant}_${intent}`,
  };
}
