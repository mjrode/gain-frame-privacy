
import type { ToolFunnelId } from "./tool-funnel.ts";

export const TOOL_CTA_EXPERIMENT_ID = "tool_result_cta_v1";
export const TOOL_CTA_EXPERIMENT_PHASE = "improve_vs_future_v4_stable_assignment";
export const TOOL_CTA_EXPERIMENT_STORAGE_KEY =
  `gainframe:experiment:tool_result_cta_v1:${TOOL_CTA_EXPERIMENT_PHASE}`;

export const TOOL_CTA_VARIANTS = ["improve", "future"] as const;
export type ToolCtaVariant = (typeof TOOL_CTA_VARIANTS)[number];

/**
 * Tools whose winning message angle is settled. They render that angle to
 * everyone and leave the experiment.
 *
 * The sitewide Improve-vs-Future split reads as a tie — 108/1,875 = 5.76% vs
 * 108/1,921 = 5.62% on iOS over the 30 days to Dec 2, 2026, p=0.85 — because
 * one fixed angle was held across 11 tools whose visitors want different
 * things. Three of them crossed p<0.05 and disagreed about the winner:
 *
 *   physique_rater      Improve 84/906 = 9.27%  vs Future 61/919 = 6.64%   p=0.0375
 *   body_shape_compare  Future 24/204 = 11.76%  vs Improve 9/169 = 5.33%   p=0.0293
 *   ab_analyzer         Future 13/63 = 20.63%   vs Improve 4/64 = 6.25%    p=0.0173
 *
 * A resolved tool must stop emitting `experiment_id`/`experiment_phase`/
 * `experiment_variant`, because pinning it to one arm would feed 100% of its
 * traffic to that arm and corrupt the comparison for the tools still running.
 * It emits `cta_angle` with `cta_angle_resolved: true` instead, so the copy
 * stays attributable without entering the A/B.
 *
 * The phase string is deliberately NOT bumped. Every remaining tool needs more
 * data, not an assignment reset, and removing these three leaves each other
 * tool's own history intact.
 *
 * See seo-tools/content-audits/2026-12-02-tool-cta-experiment-readout.md.
 */
export const RESOLVED_TOOL_CTA_ANGLES: Partial<
  Record<ToolFunnelId, ToolCtaVariant>
> = {
  physique_rater: "improve",
  body_shape_compare: "future",
  ab_analyzer: "future",
};

export function resolvedToolCtaAngle(
  tool: ToolFunnelId,
): ToolCtaVariant | null {
  return RESOLVED_TOOL_CTA_ANGLES[tool] ?? null;
}

export type ToolConversionExperimentCopy = {
  eyebrow: string;
  headline: string;
  body: string;
  desktopBody?: string;
  iosLabel: string;
  proof?: string;
};

export type ToolConversionExperiment = {
  id: string;
  variants: Record<ToolCtaVariant, ToolConversionExperimentCopy>;
};

export type ToolResultCtaContext =
  | { tool: "physique_rater"; score: number; opportunity: string }
  | { tool: "bf_from_photo"; estimate: string }
  | {
      tool: "ab_analyzer";
      score: number;
      biggestLever: string;
      timeline: string;
    }
  | { tool: "six_pack_timeline"; timeline: string }
  | { tool: "body_visualizer"; bmi: string }
  | { tool: "body_fat_visualizer" }
  | { tool: "ai_body_transformation" }
  | { tool: "body_measurements" }
  | { tool: "progress_photo_compare" }
  | { tool: "recomp_reality_checker" }
  | { tool: "body_shape_compare" };

const PRIVATE_PROOF = "Free to start · iPhone app · Photos stay private";
const FUTURE_PROOF =
  "AI projection, not a promise · Free to start · iPhone app";

function resultExperiment(
  variants: ToolConversionExperiment["variants"],
): ToolConversionExperiment {
  return { id: TOOL_CTA_EXPERIMENT_ID, variants };
}

/**
 * Contextual copy for one site-wide message-angle experiment. Assignment,
 * layout, artwork, placement, destination, and button styling stay fixed;
 * only the message angle changes between Improve and Future.
 */
export function buildToolResultCtaExperiment(
  context: ToolResultCtaContext,
): ToolConversionExperiment {
  switch (context.tool) {
    case "physique_rater":
      return resultExperiment({
        improve: {
          eyebrow: "Your next move",
          headline: "See exactly what to improve next.",
          body: `GainFrame expands “${context.opportunity}” into a 12-muscle breakdown and tracks whether weak points are catching up.`,
          desktopBody: `Scan with your iPhone to expand “${context.opportunity}” into a 12-muscle breakdown and track it over time.`,
          iosLabel: "Show my 12-muscle breakdown",
          proof: PRIVATE_PROOF,
        },
        future: {
          eyebrow: "Turn the result into a target",
          headline: "See what 12 consistent weeks could build.",
          body:
            "Choose a timeline, preview a future physique, then compare it with the real photos you take along the way.",
          desktopBody:
            "Scan with your iPhone to preview a future physique and compare the projection with your real check-ins.",
          iosLabel: "Preview my future physique",
          proof: FUTURE_PROOF,
        },
      });

    case "bf_from_photo":
      return resultExperiment({
        improve: {
          eyebrow: "Your next move",
          headline: "See exactly what to improve next.",
          body: `Turn your ${context.estimate}% estimate into a 12-muscle breakdown with clear strengths and focus areas.`,
          desktopBody: `Scan with your iPhone to turn ${context.estimate}% into a 12-muscle breakdown and next-step focus.`,
          iosLabel: "Show my muscle breakdown",
          proof: PRIVATE_PROOF,
        },
        future: {
          eyebrow: "Turn the result into a target",
          headline: "See what consistent training could build.",
          body:
            "Preview a future physique, then compare that target with the real photos you take along the way.",
          desktopBody:
            "Scan with your iPhone to preview a future physique and compare it with your real check-ins.",
          iosLabel: "Preview my future physique",
          proof: FUTURE_PROOF,
        },
      });

    case "ab_analyzer":
      return resultExperiment({
        improve: {
          eyebrow: "Your biggest lever",
          headline: "Turn the weak point into a plan.",
          body: `Start with “${context.biggestLever},” then use the 12-muscle breakdown to see what else needs work.`,
          desktopBody: `Scan with your iPhone to turn “${context.biggestLever}” into a full muscle-by-muscle plan.`,
          iosLabel: "Show my full breakdown",
          proof: PRIVATE_PROOF,
        },
        future: {
          eyebrow: "Turn the timeline into a target",
          headline: context.timeline === "Timeline unavailable"
            ? "Preview the physique you are working toward."
            : `Picture the end of your ${context.timeline} range.`,
          body:
            "Preview a leaner physique, then compare the projection with your real progress photos along the way.",
          desktopBody:
            "Scan with your iPhone to preview the target and compare it with your real check-ins.",
          iosLabel: "Preview my future physique",
          proof: FUTURE_PROOF,
        },
      });

    case "six_pack_timeline":
      return resultExperiment({
        improve: {
          eyebrow: "Train the full picture",
          headline: "See what to improve while you cut.",
          body:
            "Get a 12-muscle breakdown so the route to visible abs does not ignore the physique around them.",
          desktopBody:
            "Scan with your iPhone for a 12-muscle breakdown and clear focus areas while you cut.",
          iosLabel: "Show my muscle breakdown",
          proof: PRIVATE_PROOF,
        },
        future: {
          eyebrow: "See the target",
          headline: "Preview the physique at the end of the range.",
          body:
            "Create a motivational leaner projection, then compare it with the real photos you take along the way.",
          desktopBody:
            "Scan with your iPhone to preview the target and compare it with your real check-ins.",
          iosLabel: "Preview my future physique",
          proof: FUTURE_PROOF,
        },
      });

    case "body_visualizer":
      return resultExperiment({
        improve: {
          eyebrow: "Go beyond BMI",
          headline: `BMI ${context.bmi} cannot show weak points. GainFrame can.`,
          body:
            "Use one progress photo for body-fat context, proportions, and a 12-muscle breakdown.",
          desktopBody:
            "Scan with your iPhone for body-fat context, proportions, and a 12-muscle breakdown.",
          iosLabel: "Show my muscle breakdown",
          proof: PRIVATE_PROOF,
        },
        future: {
          eyebrow: "Turn the result into a target",
          headline: "See what consistent training could build.",
          body:
            "Preview a future physique, then compare that target with the real photos you take along the way.",
          desktopBody:
            "Scan with your iPhone to preview a future physique and compare it with your real check-ins.",
          iosLabel: "Preview my future physique",
          proof: FUTURE_PROOF,
        },
      });

    case "body_fat_visualizer":
      return resultExperiment({
        improve: {
          eyebrow: "Go beyond the reference",
          headline: "Found your level? See what to improve next.",
          body:
            "Use your own photo for body-fat context, proportions, and a 12-muscle breakdown.",
          desktopBody:
            "Scan with your iPhone for body-fat context, proportions, and a 12-muscle breakdown.",
          iosLabel: "Show my muscle breakdown",
          proof: PRIVATE_PROOF,
        },
        future: {
          eyebrow: "Turn the reference into a target",
          headline: "Preview the physique you are working toward.",
          body:
            "Create a motivational projection, then compare it with the real photos you take along the way.",
          desktopBody:
            "Scan with your iPhone to preview a future physique and compare it with your real check-ins.",
          iosLabel: "Preview my future physique",
          proof: FUTURE_PROOF,
        },
      });

    case "ai_body_transformation":
      return resultExperiment({
        improve: {
          eyebrow: "Build the route",
          headline: "The preview shows the destination. Find the weak points.",
          body:
            "Use a 12-muscle breakdown to decide what deserves more work before your next check-in.",
          desktopBody:
            "Scan with your iPhone for a 12-muscle breakdown and clear focus areas behind the projection.",
          iosLabel: "Show my muscle breakdown",
          proof: PRIVATE_PROOF,
        },
        future: {
          eyebrow: "Keep the target visible",
          headline: "Save this projection as your future-physique target.",
          body:
            "Re-render at different intensities, then compare each projection with the real photos you take.",
          desktopBody:
            "Scan with your iPhone to keep exploring the target and compare it with real check-ins.",
          iosLabel: "Explore my future physique",
          proof: FUTURE_PROOF,
        },
      });

    case "body_measurements":
      return resultExperiment({
        improve: {
          eyebrow: "Turn targets into a plan",
          headline: "See which muscle groups need the work.",
          body:
            "Pair your measurement targets with a 12-muscle breakdown and clear focus areas.",
          desktopBody:
            "Scan with your iPhone to pair measurement targets with a full muscle-by-muscle breakdown.",
          iosLabel: "Show my muscle breakdown",
          proof: PRIVATE_PROOF,
        },
        future: {
          eyebrow: "Keep shaping the target",
          headline: "Preview each target before you chase it.",
          body:
            "Adjust different muscle groups, re-render the projection, and compare it with your real progress.",
          desktopBody:
            "Scan with your iPhone to explore more targets and compare them with your real check-ins.",
          iosLabel: "Explore my future physique",
          proof: FUTURE_PROOF,
        },
      });

    case "progress_photo_compare":
      return resultExperiment({
        improve: {
          eyebrow: "Turn the change into a plan",
          headline: "See what deserves your attention next.",
          body:
            "Bring one check-in into GainFrame for body-fat context, proportions, and a 12-muscle breakdown.",
          desktopBody:
            "Scan with your iPhone to turn the visible change into a 12-muscle breakdown and clear focus areas.",
          iosLabel: "Show my muscle breakdown",
          proof: PRIVATE_PROOF,
        },
        future: {
          eyebrow: "Give the change a target",
          headline: "Compare today with the physique you are building toward.",
          body:
            "Create a motivational future-physique projection, then compare it with the real photos you take along the way.",
          desktopBody:
            "Scan with your iPhone to preview a future physique and compare the projection with your real check-ins.",
          iosLabel: "Preview my future physique",
          proof: FUTURE_PROOF,
        },
      });

    case "recomp_reality_checker":
      return resultExperiment({
        improve: {
          eyebrow: "Turn the signals into a plan",
          headline: "See where your training needs the next push.",
          body:
            "Add a progress photo for body-fat context, proportions, and a 12-muscle breakdown behind the scale and tape.",
          desktopBody:
            "Scan with your iPhone to add a muscle-by-muscle view to the signals you just checked.",
          iosLabel: "Show my muscle breakdown",
          proof: PRIVATE_PROOF,
        },
        future: {
          eyebrow: "Give the next block a target",
          headline: "Picture what another consistent 12 weeks could build.",
          body:
            "Preview a future physique, then compare the projection with your real progress instead of treating it as a promise.",
          desktopBody:
            "Scan with your iPhone to preview a target and compare it with real check-ins over the next training block.",
          iosLabel: "Preview my future physique",
          proof: FUTURE_PROOF,
        },
      });

    case "body_shape_compare":
      return resultExperiment({
        improve: {
          eyebrow: "Go beyond the outline",
          headline: "Ratios show where. A scan shows what to work on.",
          body:
            "Pair the illustrative shape comparison with body-fat context and a 12-muscle breakdown.",
          desktopBody:
            "Scan with your iPhone to turn the ratio comparison into a muscle-by-muscle view and clear focus areas.",
          iosLabel: "Show my muscle breakdown",
          proof: PRIVATE_PROOF,
        },
        future: {
          eyebrow: "Keep the target visual",
          headline: "Turn the illustrative comparison into a future target.",
          body:
            "Preview a motivational future physique, then compare the projection with your real check-ins along the way.",
          desktopBody:
            "Scan with your iPhone to explore a future physique and compare it with your real progress.",
          iosLabel: "Preview my future physique",
          proof: FUTURE_PROOF,
        },
      });
  }
}

export type ToolCtaAssignment = {
  variant: ToolCtaVariant;
  forced: boolean;
  /** A settled winner from RESOLVED_TOOL_CTA_ANGLES, not a live arm. */
  resolved: boolean;
};

let inMemoryToolCtaVariant: ToolCtaVariant | null = null;

/** Clears page-lifetime state for isolated tests. */
export function clearToolCtaAssignmentMemory(): void {
  inMemoryToolCtaVariant = null;
}

export function isToolCtaVariant(value: unknown): value is ToolCtaVariant {
  return (
    typeof value === "string" &&
    TOOL_CTA_VARIANTS.includes(value as ToolCtaVariant)
  );
}

export function toolCtaVariantForRandom(value: number): ToolCtaVariant {
  const bounded = Number.isFinite(value) ? Math.min(Math.max(value, 0), 0.999999) : 0;
  return TOOL_CTA_VARIANTS[Math.floor(bounded * TOOL_CTA_VARIANTS.length)];
}

/** Restore the current phase's saved assignment before choosing a new variant.
 * QA overrides are marked forced and never replace the saved visitor choice.
 *
 * A tool listed in RESOLVED_TOOL_CTA_ANGLES short-circuits to its winner and
 * deliberately does not touch storage: a settled tool must not decide the
 * visitor's arm for the tools still running, which would bias their split
 * toward whichever settled tool the visitor happened to land on first. QA
 * overrides still win, so either angle stays previewable. */
export function getToolCtaAssignment(
  tool?: ToolFunnelId,
  storage: Pick<Storage, "getItem" | "setItem"> | null | undefined = undefined,
  search = typeof window === "undefined" ? "" : window.location.search,
  random = Math.random,
): ToolCtaAssignment {
  try {
    const forced = new URLSearchParams(search).get("gf_cta_variant");
    if (isToolCtaVariant(forced)) {
      return { variant: forced, forced: true, resolved: false };
    }
  } catch {
    // A malformed query string should never block the result CTA.
  }

  const settled = tool ? resolvedToolCtaAngle(tool) : null;
  if (settled) {
    return { variant: settled, forced: false, resolved: true };
  }

  let resolvedStorage = storage ?? null;
  if (storage === undefined && typeof window !== "undefined") {
    try {
      resolvedStorage = window.localStorage;
    } catch {
      // Storage may be blocked; retain the page-lifetime fallback.
    }
  }
  try {
    const stored = resolvedStorage?.getItem(TOOL_CTA_EXPERIMENT_STORAGE_KEY);
    if (isToolCtaVariant(stored)) inMemoryToolCtaVariant = stored;
  } catch {
    // A temporary storage error must never block the CTA.
  }
  if (!inMemoryToolCtaVariant) {
    inMemoryToolCtaVariant = toolCtaVariantForRandom(random());
  }
  try {
    resolvedStorage?.setItem(TOOL_CTA_EXPERIMENT_STORAGE_KEY, inMemoryToolCtaVariant);
  } catch {
    // Keep the same page choice when persistence is unavailable.
  }
  return { variant: inMemoryToolCtaVariant, forced: false, resolved: false };
}
