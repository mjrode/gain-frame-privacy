/**
 * Website landing-page test (`web_landing_page_v1`).
 *
 * Question: which App Store product page should website download links open?
 * Today every surface that passes `ANALYSIS_APP_STORE_PAGE` (homepage hero,
 * body-fat tool, body-fat articles, Body Visualizer) opens the "AI Body Fat"
 * custom product page. In November it took 32% of all downloads and made $0.67
 * per download in 7 days vs $1.04 on the default page (ASC cohorts, not mature).
 *
 * Each visitor gets one arm, kept in localStorage, and every link that would
 * have opened the AI Body Fat page opens that arm's page instead. Links that
 * pass no custom page, or another page, are untouched. Body Visualizer links are
 * excluded (see `isExcludedFromLandingTest`). Arms are custom product
 * pages so App Store Connect reports each one separately (the real default page
 * also gets App Store search traffic, so arm B is a copy of it, not the page).
 *
 * Measure in App Store Connect (product page dimension): page views, downloads,
 * conversion, d7 paid, d7 proceeds per download. Plan and decision rule:
 * gain-frame repo, docs/roadmap/2026-12/07-aso-landing-test.md.
 *
 * QA: `?gf_landing_arm=a|b|c` forces an arm for that browser and marks it forced.
 */
import { ANALYSIS_APP_STORE_PAGE } from "./site.ts";

export const LANDING_TEST_ID = "web_landing_page_v1";

/**
 * Off until every listed arm's page is APPROVED by App Review and opens
 * publicly. Changing the arm list needs a new phase string, so visitors are
 * re-assigned cleanly instead of keeping an arm that no longer exists.
 */
export const LANDING_TEST_ENABLED = true;
export const LANDING_TEST_PHASE = "ab_hero_vs_default_copy";

export type LandingArm = {
  arm: "a" | "b" | "c";
  name: string;
  pageId: string;
};

export const LANDING_TEST_ARMS: readonly LandingArm[] = [
  { arm: "a", name: "ai_body_fat_cpp", pageId: ANALYSIS_APP_STORE_PAGE.id },
  // "Website — Default copy — 2026-12", approved 2026-12-02. Test started 2026-12-03.
  { arm: "b", name: "default_copy_cpp", pageId: "8b685296-6a8c-41fa-8717-35af445bb97c" },
  // Arm c ("body recomposition + health data" page) joins in a later phase.
];

const STORAGE_KEY = `gainframe:experiment:${LANDING_TEST_ID}:${LANDING_TEST_PHASE}`;
const QA_PARAM = "gf_landing_arm";

export type LandingAssignment = {
  landing_test_id: string;
  landing_test_phase: string;
  landing_arm: LandingArm["arm"];
  landing_arm_name: string;
  landing_page_id: string;
  landing_forced: boolean;
};

let memoryArm: { arm: LandingArm["arm"]; forced: boolean } | null = null;

function armById(value: string | null | undefined): LandingArm | undefined {
  return LANDING_TEST_ARMS.find((a) => a.arm === value);
}

function readQaOverride(search: string): LandingArm | undefined {
  try {
    return armById(new URLSearchParams(search).get(QA_PARAM)?.toLowerCase());
  } catch {
    return undefined;
  }
}

/**
 * The visitor's arm, or null when the test is off or we are not in a browser.
 * Assignment is uniform and stable per browser; a QA override replaces it.
 */
export function landingAssignment(
  runtime: {
    search?: string;
    random?: () => number;
    storage?: Pick<Storage, "getItem" | "setItem"> | null;
    enabled?: boolean;
  } = {},
): LandingAssignment | null {
  if (!(runtime.enabled ?? LANDING_TEST_ENABLED) || LANDING_TEST_ARMS.length < 2) return null;
  if (typeof window === "undefined" && runtime.storage === undefined) return null;

  const storage = runtime.storage !== undefined
    ? runtime.storage
    : (() => {
        try {
          return window.localStorage;
        } catch {
          return null;
        }
      })();
  const search = runtime.search ??
    (typeof window !== "undefined" ? window.location.search : "");

  let chosen: { arm: LandingArm["arm"]; forced: boolean } | null = null;
  const forced = readQaOverride(search);
  if (forced) chosen = { arm: forced.arm, forced: true };

  if (!chosen) {
    try {
      const raw = storage?.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) as { arm?: string; forced?: boolean } : null;
      const known = armById(parsed?.arm);
      if (known) chosen = { arm: known.arm, forced: parsed?.forced === true };
    } catch {
      // Malformed or blocked storage: fall through to a fresh assignment.
    }
  }

  if (!chosen && memoryArm) chosen = memoryArm;

  if (!chosen) {
    const r = (runtime.random ?? Math.random)();
    const index = Math.min(LANDING_TEST_ARMS.length - 1, Math.floor(r * LANDING_TEST_ARMS.length));
    chosen = { arm: LANDING_TEST_ARMS[index].arm, forced: false };
  }

  memoryArm = chosen;
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(chosen));
  } catch {
    // Storage is a convenience; the in-memory arm keeps this page view stable.
  }

  const arm = armById(chosen.arm)!;
  return {
    landing_test_id: LANDING_TEST_ID,
    landing_test_phase: LANDING_TEST_PHASE,
    landing_arm: arm.arm,
    landing_arm_name: arm.name,
    landing_page_id: arm.pageId,
    landing_forced: chosen.forced,
  };
}

/**
 * Body Visualizer links stay out of this test (owner, 2026-12-02). Its visitors
 * entered height and weight, a very different intent from the homepage hero, and
 * the visualizer gets its own product-page test after `visualizer_inline_result_v1`
 * is read (gain-frame repo, docs/roadmap/2026-12/13-visualizer-cpp.md). Excluded
 * links keep the page they asked for and never assign a landing arm.
 */
export const LANDING_TEST_EXCLUDED_CAMPAIGNS: readonly string[] = [
  "web-body-visualizer",
  "web-body-shape-compare",
];
export const LANDING_TEST_EXCLUDED_PATHS: readonly string[] = ["/tools/body-visualizer"];

export function isExcludedFromLandingTest(
  context: { campaign?: string; pathname?: string } = {},
): boolean {
  const campaign = context.campaign ?? "";
  if (LANDING_TEST_EXCLUDED_CAMPAIGNS.some((c) => campaign === c || campaign.startsWith(`${c}-`))) {
    return true;
  }
  const pathname = context.pathname ??
    (typeof window !== "undefined" ? window.location.pathname : "");
  return LANDING_TEST_EXCLUDED_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

/**
 * The product page a link should open. Only links that ask for the AI Body Fat
 * page take part, and not from excluded surfaces; all others keep what they
 * asked for. The arm is drawn only for links that take part.
 */
export function resolveLandingPage(
  requestedPageId: string | undefined,
  assignment?: LandingAssignment | null,
  context: { campaign?: string; pathname?: string } = {},
): { pageId: string | undefined; assignment: LandingAssignment | null } {
  if (!requestedPageId || requestedPageId !== ANALYSIS_APP_STORE_PAGE.id || isExcludedFromLandingTest(context)) {
    return { pageId: requestedPageId, assignment: null };
  }
  const resolved = assignment === undefined ? landingAssignment() : assignment;
  if (!resolved) return { pageId: requestedPageId, assignment: null };
  return { pageId: resolved.landing_page_id, assignment: resolved };
}

/** Test-only: forget the in-memory arm. */
export function resetLandingAssignmentForTests(): void {
  memoryArm = null;
}
