import type { AssignedCtaExperiment } from "./assigned-cta-experiment.ts";

export const VISUALIZER_INLINE_EXPERIMENT_ID = "visualizer_inline_result_v1";
export const VISUALIZER_INLINE_PHASE = "inline_v1_stable_assignment";
export const VISUALIZER_INLINE_QUERY = "vis_inline";
export const VISUALIZER_INLINE_STORAGE_KEY =
  `gainframe:experiment:${VISUALIZER_INLINE_EXPERIMENT_ID}:${VISUALIZER_INLINE_PHASE}`;

/**
 * control — today's conversion card below the figure, unchanged.
 * inline  — the ask moves into the result panel, led by the visitor's own BMI.
 *
 * This tests *placement and framing*, not the offer. The closed
 * `app_screens_v3` four-way tested four different offers and every one lost to
 * the existing card, so the offer is held constant here: both arms send the
 * visitor to the same analysis App Store page with the same campaign and
 * placement, exactly as the photo estimator's `analysis` arm did when it beat
 * its control 40.00% to 12.87%.
 */
export const VISUALIZER_INLINE_VARIANTS = ["control", "inline"] as const;
export type VisualizerInlineVariant = (typeof VISUALIZER_INLINE_VARIANTS)[number];
export type VisualizerInlineAssignment = {
  variant: VisualizerInlineVariant;
  forced: boolean;
};

const STYLE: Record<VisualizerInlineVariant, string> = {
  control: "bridge_card",
  inline: "inline_result",
};

export function isVisualizerInlineVariant(
  value: unknown,
): value is VisualizerInlineVariant {
  return typeof value === "string" &&
    VISUALIZER_INLINE_VARIANTS.includes(value as VisualizerInlineVariant);
}

export function visualizerInlineVariantForRandom(
  value: number,
): VisualizerInlineVariant {
  const bounded = Number.isFinite(value) ? Math.min(Math.max(value, 0), 0.999999) : 0;
  return VISUALIZER_INLINE_VARIANTS[
    Math.floor(bounded * VISUALIZER_INLINE_VARIANTS.length)
  ];
}

let inMemoryVariant: VisualizerInlineVariant | null = null;

/** Clears page-lifetime state for isolated tests. */
export function clearVisualizerInlineAssignmentMemory(): void {
  inMemoryVariant = null;
}

/**
 * Restores this phase's saved arm before drawing a new one and persists it at
 * once, so a returning visitor cannot cross arms. An explicit `?vis_inline=`
 * arm stays `forced` and never replaces the saved visitor arm, so QA previews
 * are excluded from every read. Only iOS and desktop call this; Android keeps
 * its email capture and is never assigned.
 */
export function getVisualizerInlineAssignment(
  storage: Pick<Storage, "getItem" | "setItem"> | null | undefined = undefined,
  search = typeof window === "undefined" ? "" : window.location.search,
  random = Math.random,
): VisualizerInlineAssignment {
  try {
    const forced = new URLSearchParams(search).get(VISUALIZER_INLINE_QUERY);
    if (isVisualizerInlineVariant(forced)) return { variant: forced, forced: true };
  } catch {
    // A malformed query string must never block the CTA.
  }

  let resolved = storage ?? null;
  if (storage === undefined && typeof window !== "undefined") {
    try {
      resolved = window.localStorage;
    } catch {
      // Storage may be blocked; keep the page-lifetime fallback.
    }
  }
  try {
    const stored = resolved?.getItem(VISUALIZER_INLINE_STORAGE_KEY);
    if (isVisualizerInlineVariant(stored)) inMemoryVariant = stored;
  } catch {
    // A storage error must never block the CTA.
  }
  if (!inMemoryVariant) inMemoryVariant = visualizerInlineVariantForRandom(random());
  try {
    resolved?.setItem(VISUALIZER_INLINE_STORAGE_KEY, inMemoryVariant);
  } catch {
    // Keep the same page choice when persistence is unavailable.
  }
  return { variant: inMemoryVariant, forced: false };
}

/** Both arms carry this experiment, so a Store click is comparable between
 * them. It replaces the deterministic `analysis_rollout_v2` tag on the card's
 * `experiment_*` properties; the outbound campaign and placement are set
 * separately and are unchanged. */
export function visualizerInlineExperiment(
  assignment: VisualizerInlineAssignment,
): AssignedCtaExperiment {
  return {
    id: VISUALIZER_INLINE_EXPERIMENT_ID,
    phase: VISUALIZER_INLINE_PHASE,
    variant: assignment.variant,
    forced: assignment.forced,
    angle: "analysis",
    style: STYLE[assignment.variant],
  };
}
