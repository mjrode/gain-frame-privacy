/**
 * Published GLP-1 trial reference points for the GLP-1 before-and-after check.
 *
 * Only the trial ENDPOINTS below are taken from the papers (mean % change in
 * body weight, treatment-regimen estimand). The week-by-week curve between
 * them is a smooth approximation (`trialPctAtWeek`), labelled "approximate" in
 * the UI. Verify any endpoint against the cited paper before changing it.
 *
 * No dose advice lives here: dose only selects which published arm to compare
 * against, and the tool never recommends one.
 */

export type Glp1MedicationId =
  | "ozempic"
  | "wegovy"
  | "mounjaro"
  | "zepbound"
  | "compounded_semaglutide"
  | "compounded_tirzepatide"
  | "saxenda"
  | "not_sure";

export type Glp1Molecule = "semaglutide" | "tirzepatide" | "liraglutide";

export type Glp1Medication = {
  id: Glp1MedicationId;
  label: string;
  subtitle: string;
  molecule: Glp1Molecule | null;
};

export const GLP1_MEDICATIONS: readonly Glp1Medication[] = [
  { id: "ozempic", label: "Ozempic", subtitle: "semaglutide", molecule: "semaglutide" },
  { id: "wegovy", label: "Wegovy", subtitle: "semaglutide", molecule: "semaglutide" },
  { id: "mounjaro", label: "Mounjaro", subtitle: "tirzepatide", molecule: "tirzepatide" },
  { id: "zepbound", label: "Zepbound", subtitle: "tirzepatide", molecule: "tirzepatide" },
  {
    id: "compounded_semaglutide",
    label: "Compounded semaglutide",
    subtitle: "telehealth / pharmacy",
    molecule: "semaglutide",
  },
  {
    id: "compounded_tirzepatide",
    label: "Compounded tirzepatide",
    subtitle: "telehealth / pharmacy",
    molecule: "tirzepatide",
  },
  { id: "saxenda", label: "Saxenda", subtitle: "liraglutide", molecule: "liraglutide" },
  { id: "not_sure", label: "Not sure", subtitle: "we'll show both", molecule: null },
] as const;

export type Glp1Trial = {
  molecule: Glp1Molecule;
  /** Short trial name shown in the UI. */
  name: string;
  arm: string;
  /** Mean % body-weight loss at the endpoint, as a positive number. */
  endpointPct: number;
  endpointWeeks: number;
  /** Share of total weight lost that was lean mass in the trial's DXA substudy. */
  leanShareOfLoss: number | null;
  citation: string;
};

export const GLP1_TRIALS: Record<Glp1Molecule, Glp1Trial> = {
  semaglutide: {
    molecule: "semaglutide",
    name: "STEP 1",
    arm: "semaglutide 2.4 mg weekly",
    endpointPct: 14.9,
    endpointWeeks: 68,
    leanShareOfLoss: 0.39,
    citation: "Wilding et al., N Engl J Med 2021;384:989-1002",
  },
  tirzepatide: {
    molecule: "tirzepatide",
    name: "SURMOUNT-1",
    arm: "tirzepatide 15 mg weekly",
    endpointPct: 20.9,
    endpointWeeks: 72,
    leanShareOfLoss: 0.25,
    citation: "Jastreboff et al., N Engl J Med 2022;387:205-216",
  },
  liraglutide: {
    molecule: "liraglutide",
    name: "SCALE",
    arm: "liraglutide 3.0 mg daily",
    endpointPct: 8.0,
    endpointWeeks: 56,
    leanShareOfLoss: null,
    citation: "Pi-Sunyer et al., N Engl J Med 2015;373:11-22",
  },
};

export type DurationBucketId = "lt1" | "1to3" | "3to6" | "6to12" | "12to18" | "18plus";

export const DURATION_BUCKETS: ReadonlyArray<{ id: DurationBucketId; label: string; weeks: number }> = [
  { id: "lt1", label: "Under 1 month", weeks: 3 },
  { id: "1to3", label: "1–3 months", weeks: 9 },
  { id: "3to6", label: "3–6 months", weeks: 20 },
  { id: "6to12", label: "6–12 months", weeks: 39 },
  { id: "12to18", label: "12–18 months", weeks: 65 },
  { id: "18plus", label: "18+ months", weeks: 85 },
];

/** Time constant (weeks) of the approximate curve. A 20-week constant puts
 * ~47% of the endpoint loss at week 12 and ~78% at week 28, roughly the shape
 * of the published STEP 1 / SURMOUNT-1 weight curves during dose escalation. */
const CURVE_TAU_WEEKS = 20;

/** Approximate mean % lost at `weeks`, scaled so the curve passes through the
 * published endpoint. Past the endpoint it stays flat (trials end there). */
export function trialPctAtWeek(trial: Glp1Trial, weeks: number): number {
  const w = Math.max(0, Math.min(weeks, trial.endpointWeeks));
  const shape = (x: number) => 1 - Math.exp(-x / CURVE_TAU_WEEKS);
  return (trial.endpointPct * shape(w)) / shape(trial.endpointWeeks);
}

export type PaceVerdict = "ahead" | "in_line" | "behind";

export type PaceComparison = {
  trial: Glp1Trial;
  weeks: number;
  userPct: number;
  expectedPct: number;
  verdict: PaceVerdict;
  pastTrialWindow: boolean;
};

/** Percentage points either side of the trial mean that still count as "in
 * line". Individual results in these trials spread widely around the mean. */
const IN_LINE_BAND_PTS = 3;

export function comparePace(
  trial: Glp1Trial,
  weeks: number,
  startWeight: number,
  currentWeight: number,
): PaceComparison {
  const userPct = startWeight > 0 ? ((startWeight - currentWeight) / startWeight) * 100 : 0;
  const expectedPct = trialPctAtWeek(trial, weeks);
  const verdict: PaceVerdict =
    userPct >= expectedPct + IN_LINE_BAND_PTS
      ? "ahead"
      : userPct <= expectedPct - IN_LINE_BAND_PTS
        ? "behind"
        : "in_line";
  return {
    trial,
    weeks,
    userPct,
    expectedPct,
    verdict,
    pastTrialWindow: weeks > trial.endpointWeeks,
  };
}

export function trialsForMedication(id: Glp1MedicationId): Glp1Trial[] {
  const med = GLP1_MEDICATIONS.find((m) => m.id === id);
  if (!med?.molecule) return [GLP1_TRIALS.semaglutide, GLP1_TRIALS.tirzepatide];
  return [GLP1_TRIALS[med.molecule]];
}

/** Daily protein range used in the 2025 joint nutrition advisory for adults on
 * GLP-1 therapy (1.2-1.6 g/kg). For higher BMIs it is applied to the weight at
 * BMI 27 for the user's height, a common adjusted-weight convention, so the
 * target does not scale with fat mass. */
export function proteinRangeGrams(currentKg: number, heightCm: number | null): {
  low: number;
  high: number;
  referenceKg: number;
} {
  let referenceKg = currentKg;
  if (heightCm && heightCm > 100) {
    const m = heightCm / 100;
    referenceKg = Math.min(currentKg, 27 * m * m);
  }
  return {
    low: Math.round((referenceKg * 1.2) / 5) * 5,
    high: Math.round((referenceKg * 1.6) / 5) * 5,
    referenceKg,
  };
}

export function bmi(kg: number, heightCm: number | null): number | null {
  if (!heightCm || heightCm < 100) return null;
  const m = heightCm / 100;
  return kg / (m * m);
}

/** True when the tool should switch coaching off and point to the prescriber:
 * underweight now, or an average loss above 1.5% of body weight a week
 * sustained past the first month. */
export function needsPrescriberCheck(
  userPct: number,
  weeks: number,
  currentBmi: number | null,
): boolean {
  if (currentBmi !== null && currentBmi < 18.5) return true;
  return weeks >= 4 && userPct / weeks > 1.5;
}
