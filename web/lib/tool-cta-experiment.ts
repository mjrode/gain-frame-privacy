
import type { ToolFunnelId } from "./tool-funnel.ts";

export const TOOL_CTA_EXPERIMENT_ID = "tool_result_cta_v1";
export const TOOL_CTA_EXPERIMENT_PHASE = "improve_vs_future_v4_stable_assignment";
export const TOOL_CTA_EXPERIMENT_STORAGE_KEY =
  `gainframe:experiment:tool_result_cta_v1:${TOOL_CTA_EXPERIMENT_PHASE}`;

export const TOOL_CTA_VARIANTS = ["improve", "future"] as const;
export type ToolCtaVariant = (typeof TOOL_CTA_VARIANTS)[number];

/**
 * The settled message angle for every tool. `tool_result_cta_v1` is closed.
 *
 * Read over the **current phase only**, trailing 90 days to Dec 2, 2026,
 * iOS + desktop, QA overrides excluded, 16,225 people. An earlier pass used a
 * 30-day window and got two things wrong, so prefer this table:
 *
 *   tool                     improve          future         leader     p
 *   bf_from_photo            85/1674  5.1%    23/1632  1.4%  improve  0.0000
 *   body_shape_compare       31/522   5.9%    74/576  12.8%  future   0.0001
 *   body_fat_visualizer      31/2645  1.2%    51/2619  1.9%  future   0.0231
 *   ab_analyzer              18/201   9.0%    36/221  16.3%  future   0.0243
 *   ai_body_transformation   30/839   3.6%    15/765   2.0%  improve  0.0504
 *   physique_rater           249/2733 9.1%   228/2729  8.4%  improve  0.3223
 *   six_pack_timeline        6/31    19.4%     7/50   14.0%  improve  0.5234
 *   body_measurements        1/27     3.7%      0/21   0.0%  improve  0.3728
 *   progress_photo_compare   1/13     7.7%      0/17   0.0%  improve  0.2448
 *   recomp_reality_checker   0/2      0.0%      1/6   16.7%  future   0.5371
 *
 * Five tools are decided (p<0.05, or 0.0504 for ai_body_transformation) and
 * they disagree about the winner, which is why one fixed sitewide angle read
 * as a tie. The rest are directional picks with no statistical support: the
 * test cannot resolve them at their volumes — body_fat_visualizer, the largest
 * of the remainder, would need ~7,000 viewers per arm against ~228 per week,
 * so ~31 weeks, and body_measurements ~2.5 years. Closing beats waiting.
 *
 * physique_rater is a directional pick, NOT a proven winner. Its 30-day read
 * was +2.63pp at p=0.0375; over 90 days in the same phase the gap falls to
 * +0.7pp at p=0.3223. The larger sample is the trustworthy one.
 *
 * body_visualizer is absent on purpose: it renders `assignedExperiment`
 * (visualizer_inline_result_v1) and ToolConversionCard only applies this map
 * when there is no assignedExperiment, so an entry here would be dead config.
 *
 * A settled tool stops emitting `experiment_id`/`experiment_phase`/
 * `experiment_variant`, because pinning it to one arm would feed 100% of its
 * traffic to that arm and corrupt the comparison for anything still running.
 * It emits `cta_angle` with `cta_angle_resolved: true` instead, so the copy
 * stays attributable without entering an A/B. It also leaves the shared
 * storage key untouched, so it cannot decide a visitor's arm for a tool that
 * is reopened later.
 *
 * To reopen a test, delete that tool's line. The phase string is deliberately
 * unchanged so a reopened tool keeps its history.
 *
 * See seo-tools/content-audits/2026-12-02-tool-cta-experiment-readout.md.
 */
export const RESOLVED_TOOL_CTA_ANGLES: Partial<
  Record<ToolFunnelId, ToolCtaVariant>
> = {
  // Decided by the data.
  bf_from_photo: "improve",
  body_shape_compare: "future",
  body_fat_visualizer: "future",
  ab_analyzer: "future",
  ai_body_transformation: "improve",
  // Directional only — no statistical support, and none reachable.
  physique_rater: "improve",
  six_pack_timeline: "improve",
  body_measurements: "improve",
  progress_photo_compare: "improve",
  recomp_reality_checker: "future",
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
