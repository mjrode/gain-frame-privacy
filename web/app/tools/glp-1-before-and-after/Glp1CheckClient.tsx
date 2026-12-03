"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ToolConversionCard from "@/components/ToolConversionCard";
import {
  getPosthogDistinctId,
  getWebAnalyticsContext,
  isProductionAnalyticsHost,
  track,
} from "@/lib/analytics";
import {
  DURATION_BUCKETS,
  GLP1_MEDICATIONS,
  GLP1_TRIALS,
  bmi,
  comparePace,
  needsPrescriberCheck,
  proteinRangeGrams,
  trialPctAtWeek,
  trialsForMedication,
  type DurationBucketId,
  type Glp1MedicationId,
  type Glp1Molecule,
  type Glp1Trial,
  type PaceComparison,
} from "@/lib/glp1-trials";
import { trackToolFunnelStep } from "@/lib/tool-funnel";
import {
  BODY_CHANGE_FUNCTION_URL,
  getOrCreateClientId,
  preprocessImage,
} from "@/lib/body-change-client";

const CTA_TOOL = "glp1_body_check";
const CTA_CAMPAIGN = "web-glp1";
const LB_PER_KG = 2.20462;

type Sex = "male" | "female" | "skip";
type Lifting = "none" | "some" | "regular";
type Protein = "untracked" | "some" | "target";
type Units = "lb" | "kg";
type Confidence = "low" | "medium" | "high";
type FatChange = "clear_loss" | "some_loss" | "no_clear_change" | "gain";
type MuscleSignal = "likely_kept" | "mixed" | "possible_loss" | "unclear";

type Analysis = {
  comparability: string;
  fat_change: FatChange;
  muscle_signal: MuscleSignal;
  visible_changes: string[];
  muscle_note: string;
  headline: string;
  actions: string[];
  confidence: Confidence;
  remaining_lifetime: number;
};

type Photo = { file: File; url: string };

type Stage =
  | { kind: "form" }
  | { kind: "processing" }
  | { kind: "result"; analysis: Analysis }
  | { kind: "unusable"; message: string }
  | { kind: "rate_limited"; message: string; lifetime: boolean }
  | { kind: "error"; message: string };

const PROCESSING_MESSAGES = [
  "Lining up both photos",
  "Reading the waist and midsection",
  "Checking shoulders and arms",
  "Writing your next steps",
];

const FAT_CHANGE_LABEL: Record<FatChange, string> = {
  clear_loss: "Clear fat loss",
  some_loss: "Some fat loss",
  no_clear_change: "No clear change yet",
  gain: "More fat than before",
};

const MUSCLE_LABEL: Record<MuscleSignal, string> = {
  likely_kept: "Muscle likely kept",
  mixed: "Mixed by area",
  possible_loss: "Possible muscle loss",
  unclear: "Too hard to tell",
};

const PACE_LABEL: Record<PaceComparison["verdict"], string> = {
  ahead: "Ahead of the trial average",
  in_line: "In line with the trial average",
  behind: "Behind the trial average",
};

function parseNum(v: string): number | null {
  const n = Number(v.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : null;
}

function PhotoSlot({
  label,
  hint,
  photo,
  onPick,
}: {
  label: string;
  hint: string;
  photo: Photo | null;
  onPick: (file: File) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  return (
    <button
      type="button"
      className={`g1-slot${photo ? " has-photo" : ""}${over ? " is-over" : ""}`}
      onClick={() => ref.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        const f = e.dataTransfer.files?.[0];
        if (f) onPick(f);
      }}
    >
      <input
        ref={ref}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onPick(f);
          e.target.value = "";
        }}
      />
      {photo ? (
        <img key={photo.url} className="g1-slot-img" src={photo.url} alt={`${label} photo`} />
      ) : (
        <span className="g1-slot-empty" aria-hidden>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      )}
      <span className="g1-slot-label">{label}</span>
      <span className="g1-slot-hint">{photo ? "Tap to change" : over ? "Drop it here" : hint}</span>
    </button>
  );
}

function Chips<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T | null;
  options: ReadonlyArray<{ id: T; label: string }>;
  onChange: (v: T) => void;
}) {
  return (
    <div className="g1-field">
      <span className="g1-field-label">{label}</span>
      <div className="g1-chips" role="group" aria-label={label}>
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            className={`g1-chip${value === o.id ? " is-active" : ""}`}
            aria-pressed={value === o.id}
            onClick={() => onChange(o.id)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function PaceChart({ trials, pace }: { trials: Glp1Trial[]; pace: PaceComparison[] }) {
  const W = 320;
  const H = 170;
  const pad = { l: 34, r: 22, t: 12, b: 26 };
  const maxWeeks = 72;
  const maxPct = 24;
  const x = (w: number) => pad.l + (Math.min(w, maxWeeks) / maxWeeks) * (W - pad.l - pad.r);
  const y = (p: number) => pad.t + (Math.min(Math.max(p, 0), maxPct) / maxPct) * (H - pad.t - pad.b);
  const user = pace[0];
  return (
    <svg className="g1-chart" viewBox={`0 0 ${W} ${H}`} role="img"
      aria-label={`Your ${user.userPct.toFixed(1)}% loss at about ${user.weeks} weeks against approximate trial averages`}>
      {[0, 8, 16, 24].map((p) => (
        <g key={p}>
          <line className="g1-chart-grid" x1={pad.l} x2={W - pad.r} y1={y(p)} y2={y(p)} />
          <text className="g1-chart-axis" x={pad.l - 6} y={y(p) + 4} textAnchor="end">
            {p === 0 ? "0%" : `−${p}%`}
          </text>
        </g>
      ))}
      {[0, 24, 48, 72].map((w) => (
        <text key={w} className="g1-chart-axis" x={x(w)} y={H - 8} textAnchor="middle">
          {w === 0 ? "start" : `${w} wk`}
        </text>
      ))}
      {trials.map((t, i) => {
        const pts: string[] = [];
        for (let w = 0; w <= t.endpointWeeks; w += 2) pts.push(`${x(w)},${y(trialPctAtWeek(t, w))}`);
        return (
          <g key={t.name}>
            <polyline
              className={`g1-chart-line g1-chart-line--${i}${i === 0 ? " g1-draw" : " g1-fade"}`}
              pathLength={i === 0 ? 1 : undefined}
              points={pts.join(" ")}
            />
            <text className={`g1-chart-label g1-chart-label--${i} g1-fade g1-fade--late`} x={x(t.endpointWeeks) - 2}
              y={y(t.endpointPct) + (i === 0 ? -6 : 14)} textAnchor="end">
              {t.name}
            </text>
          </g>
        );
      })}
      {user.userPct > -24 && (
        <g className="g1-you">
          <circle className="g1-chart-you-ring" cx={x(user.weeks)} cy={y(user.userPct)} r={5.5} />
          <circle className="g1-chart-you" cx={x(user.weeks)} cy={y(user.userPct)} r={5.5} />
          <text className="g1-chart-you-label" x={x(user.weeks) + 8} y={y(user.userPct) + 4}>
            You
          </text>
        </g>
      )}
    </svg>
  );
}

export default function Glp1CheckClient({
  initialMedication = null,
  moleculeFilter = null,
}: {
  /** Brand drug pages preselect their tile. */
  initialMedication?: Glp1MedicationId | null;
  /** Generic-name pages show only that drug's tiles plus "Not sure". */
  moleculeFilter?: Glp1Molecule | null;
} = {}) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [before, setBefore] = useState<Photo | null>(null);
  const [after, setAfter] = useState<Photo | null>(null);
  const [medication, setMedication] = useState<Glp1MedicationId | null>(initialMedication);
  const medOptions = moleculeFilter
    ? GLP1_MEDICATIONS.filter((m) => m.molecule === moleculeFilter || m.molecule === null)
    : GLP1_MEDICATIONS;
  const [duration, setDuration] = useState<DurationBucketId | null>(null);
  const [units, setUnits] = useState<Units>("lb");
  const [startWeight, setStartWeight] = useState("");
  const [currentWeight, setCurrentWeight] = useState("");
  const [heightA, setHeightA] = useState(""); // ft or cm
  const [heightB, setHeightB] = useState(""); // in
  const [sex, setSex] = useState<Sex | null>(null);
  const [adult, setAdult] = useState<boolean | null>(null);
  const [lifting, setLifting] = useState<Lifting | null>(null);
  const [protein, setProtein] = useState<Protein | null>(null);
  const [stage, setStage] = useState<Stage>({ kind: "form" });
  const [msgIdx, setMsgIdx] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (stage.kind !== "processing") return;
    const t = setInterval(() => setMsgIdx((i) => Math.min(i + 1, PROCESSING_MESSAGES.length - 1)), 1500);
    return () => clearInterval(t);
  }, [stage.kind]);

  useEffect(() => {
    return () => {
      if (before) URL.revokeObjectURL(before.url);
    };
  }, [before]);
  useEffect(() => {
    return () => {
      if (after) URL.revokeObjectURL(after.url);
    };
  }, [after]);

  function markStarted(trigger: "medication_selected" | "photo_selected") {
    if (started.current) return;
    started.current = true;
    trackToolFunnelStep(CTA_TOOL, "started", { input_mode: "photo", start_trigger: trigger });
  }

  function pick(which: "before" | "after", file: File) {
    if (!file.type.startsWith("image/")) return;
    markStarted("photo_selected");
    const photo = { file, url: URL.createObjectURL(file) };
    if (which === "before") setBefore(photo);
    else setAfter(photo);
  }

  const toKg = (v: number) => (units === "kg" ? v : v / LB_PER_KG);
  const startKg = parseNum(startWeight) !== null ? toKg(parseNum(startWeight)!) : null;
  const currentKg = parseNum(currentWeight) !== null ? toKg(parseNum(currentWeight)!) : null;
  const heightCm = useMemo(() => {
    if (units === "kg") return parseNum(heightA);
    const ft = parseNum(heightA);
    if (ft === null) return null;
    return (ft * 12 + (parseNum(heightB) ?? 0)) * 2.54;
  }, [units, heightA, heightB]);

  const weightsValid =
    startKg !== null && currentKg !== null && startKg >= 35 && startKg <= 320 &&
    currentKg >= 30 && currentKg <= 320;

  const durationWeeks = DURATION_BUCKETS.find((d) => d.id === duration)?.weeks ?? 0;
  const medInfo = GLP1_MEDICATIONS.find((m) => m.id === medication) ?? null;

  const pace = useMemo(() => {
    if (!medication || !weightsValid || !duration) return [];
    return trialsForMedication(medication).map((t) => comparePace(t, durationWeeks, startKg!, currentKg!));
  }, [medication, weightsValid, duration, durationWeeks, startKg, currentKg]);

  async function submit() {
    if (!before || !after || !medication || !duration || !weightsValid) return;
    setMsgIdx(0);
    setStage({ kind: "processing" });
    const userPct = ((startKg! - currentKg!) / startKg!) * 100;
    track("glp1_check_requested", { medication, duration, lifting: lifting ?? "skip", protein: protein ?? "skip" });
    try {
      const [beforeB64, afterB64] = await Promise.all([
        preprocessImage(before.file),
        preprocessImage(after.file),
      ]);
      const res = await fetch(BODY_CHANGE_FUNCTION_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          client_id: getOrCreateClientId(),
          context: "glp1",
          before_base64: beforeB64,
          after_base64: afterB64,
          before_mime: "image/jpeg",
          after_mime: "image/jpeg",
          sex: sex === "skip" ? null : sex,
          medication: medInfo?.label ?? null,
          duration: DURATION_BUCKETS.find((d) => d.id === duration)?.label ?? null,
          weight_change_pct: Math.round(userPct * 10) / 10,
          lifting,
          protein,
          analytics_consent: isProductionAnalyticsHost(window.location.hostname),
          posthog_distinct_id: getPosthogDistinctId(),
          analytics_context: getWebAnalyticsContext(),
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as Analysis;
        track("glp1_check_completed", {
          medication,
          duration,
          fat_change: data.fat_change,
          muscle_signal: data.muscle_signal,
          pace: pace[0]?.verdict ?? "unknown",
        });
        trackToolFunnelStep(CTA_TOOL, "result_shown", { input_mode: "photo", result_type: "body_change" });
        setStage({ kind: "result", analysis: data });
        return;
      }
      const err = (await res.json().catch(() => ({}))) as { error?: string; message?: string };
      if (res.status === 422) {
        setStage({ kind: "unusable", message: err.message ?? "We couldn't compare those photos." });
      } else if (res.status === 429) {
        const lifetime = err.error === "lifetime_limited";
        track("glp1_check_rate_limited", { limit_type: lifetime ? "lifetime" : "daily" });
        setStage({ kind: "rate_limited", message: err.message ?? "You've used your free check.", lifetime });
      } else if (res.status === 413) {
        setStage({ kind: "error", message: "Those photos are too large. Try smaller ones." });
      } else {
        setStage({ kind: "error", message: "The check is having a moment. Try again in a minute." });
      }
    } catch {
      setStage({ kind: "error", message: "Something went wrong reading those photos. Try again." });
    }
  }

  function restart() {
    setStage({ kind: "form" });
    setStep(1);
  }

  if (stage.kind === "processing") {
    return (
      <div className="pr-card g1-card">
        <div className="g1-processing">
          <div className="g1-processing-pair">
            {before && <span><img src={before.url} alt="" /></span>}
            {after && <span><img src={after.url} alt="" /></span>}
          </div>
          <ol className="g1-processing-steps" aria-hidden>
            {PROCESSING_MESSAGES.map((m, i) => (
              <li key={m} className={i < msgIdx ? "is-done" : i === msgIdx ? "is-current" : ""} />
            ))}
          </ol>
          <p key={msgIdx} className="pr-processing-msg g1-processing-msg" role="status">
            {PROCESSING_MESSAGES[msgIdx]}…
          </p>
        </div>
      </div>
    );
  }

  if (stage.kind === "result") {
    return (
      <Result
        analysis={stage.analysis}
        before={before}
        after={after}
        pace={pace}
        startKg={startKg!}
        currentKg={currentKg!}
        heightCm={heightCm}
        units={units}
        medicationLabel={medInfo?.label ?? "GLP-1"}
        onRestart={restart}
      />
    );
  }

  if (stage.kind !== "form") {
    return (
      <div className="pr-card g1-card">
        <div className="pr-state">
          <h3>
            {stage.kind === "unusable"
              ? "Couldn't compare those"
              : stage.kind === "rate_limited"
                ? stage.lifetime
                  ? "That's all 3 free checks"
                  : "That's today's free check"
                : "Something broke"}
          </h3>
          <p>{stage.message}</p>
          {stage.kind === "rate_limited" ? (
            <ToolConversionCard
              tool={CTA_TOOL}
              campaign={CTA_CAMPAIGN}
              placement={stage.lifetime ? "lifetime_limit" : "daily_limit"}
              eyebrow="Keep checking"
              headline="Compare every check-in in GainFrame."
              body="Weekly photos, fat vs muscle read over time, and your weight from Apple Health. Free to start."
              desktopBody="Scan with your iPhone: weekly photos, fat vs muscle read over time, and your weight from Apple Health. Free to start."
              onCtaClick={(platform) =>
                track("glp1_check_cta_click", { placement: stage.lifetime ? "lifetime_limit" : "daily_limit", platform })
              }
            />
          ) : (
            <button type="button" className="pr-cta-secondary" onClick={restart}>
              Try different photos
            </button>
          )}
        </div>
      </div>
    );
  }

  const photosReady = before !== null && after !== null;
  const medReady = medication !== null && duration !== null;
  const step3Ready = weightsValid && adult === true;

  return (
    <div className="pr-card g1-card">
      <ol className="g1-steps" aria-label="Steps">
        {["Medication", "Photos", "You"].map((label, i) => (
          <li key={label} className={step === i + 1 ? "is-current" : step > i + 1 ? "is-done" : ""}
            aria-current={step === i + 1 ? "step" : undefined}>
            {step > i + 1 ? (
              <button type="button" onClick={() => setStep((i + 1) as 1 | 2 | 3)} aria-label={`Back to ${label}`}>
                <span>
                  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2"
                    strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M3.5 8.5l3 3 6-7" />
                  </svg>
                </span>
                {label}
              </button>
            ) : (
              <>
                <span>{i + 1}</span>
                {label}
              </>
            )}
          </li>
        ))}
      </ol>

      {step === 2 && (
        <div className="g1-panel">
          <h2 className="g1-panel-title">Add a before photo and a now photo</h2>
          <div className="g1-slots">
            <PhotoSlot label="Before" hint="Before you started" photo={before} onPick={(f) => pick("before", f)} />
            <PhotoSlot label="Now" hint="Taken recently" photo={after} onPick={(f) => pick("after", f)} />
          </div>
          <p className="g1-tip">
            Same pose in both if you can: front-facing, good light, gym clothes. Photos are resized in
            your browser, sent for the analysis and never stored.
          </p>
          <div className="g1-nav">
            <button type="button" className="g1-back" onClick={() => setStep(1)}>
              Back
            </button>
            <button type="button" className="g1-next" disabled={!photosReady} onClick={() => setStep(3)}>
              Next: about you
            </button>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="g1-panel">
          <h2 className="g1-panel-title">Which medication are you on?</h2>
          <div className="g1-meds" role="group" aria-label="Medication">
            {medOptions.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`g1-med${medication === m.id ? " is-active" : ""}`}
                aria-pressed={medication === m.id}
                onClick={() => {
                  markStarted("medication_selected");
                  setMedication(m.id);
                }}
              >
                <strong>{m.label}</strong>
                <span>{m.subtitle}</span>
              </button>
            ))}
          </div>
          <Chips label="How long have you been on it?" value={duration} options={DURATION_BUCKETS} onChange={setDuration} />
          <button type="button" className="g1-next" disabled={!medReady} onClick={() => setStep(2)}>
            Next: your photos
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="g1-panel">
          <h2 className="g1-panel-title">Your weight and a few quick questions</h2>
          <div className="g1-units" role="group" aria-label="Units">
            {(["lb", "kg"] as Units[]).map((u) => (
              <button key={u} type="button" className={`g1-chip${units === u ? " is-active" : ""}`}
                aria-pressed={units === u} onClick={() => setUnits(u)}>
                {u === "lb" ? "lb / ft" : "kg / cm"}
              </button>
            ))}
          </div>
          <div className="g1-inputs">
            <label className="g1-input">
              <span>Starting weight</span>
              <input inputMode="decimal" value={startWeight} placeholder={units === "lb" ? "e.g. 230" : "e.g. 104"}
                onChange={(e) => setStartWeight(e.target.value)} />
              <em>{units}</em>
            </label>
            <label className="g1-input">
              <span>Weight now</span>
              <input inputMode="decimal" value={currentWeight} placeholder={units === "lb" ? "e.g. 205" : "e.g. 93"}
                onChange={(e) => setCurrentWeight(e.target.value)} />
              <em>{units}</em>
            </label>
            {units === "lb" ? (
              <div className="g1-input g1-input--height">
                <span>Height (optional)</span>
                <div>
                  <input inputMode="numeric" aria-label="Feet" value={heightA} placeholder="5"
                    onChange={(e) => setHeightA(e.target.value)} />
                  <em>ft</em>
                  <input inputMode="numeric" aria-label="Inches" value={heightB} placeholder="10"
                    onChange={(e) => setHeightB(e.target.value)} />
                  <em>in</em>
                </div>
              </div>
            ) : (
              <label className="g1-input">
                <span>Height (optional)</span>
                <input inputMode="numeric" value={heightA} placeholder="e.g. 178" onChange={(e) => setHeightA(e.target.value)} />
                <em>cm</em>
              </label>
            )}
          </div>
          <Chips label="You are" value={sex}
            options={[{ id: "female", label: "Female" }, { id: "male", label: "Male" }, { id: "skip", label: "Rather not say" }]}
            onChange={setSex} />
          <Chips label="Are you 18 or older?" value={adult === null ? null : adult ? "yes" : "no"}
            options={[{ id: "yes", label: "Yes" }, { id: "no", label: "No" }]}
            onChange={(v) => setAdult(v === "yes")} />
          {adult === false && (
            <p className="g1-warn">This tool is for adults only. Talk with your doctor about tracking your progress.</p>
          )}
          <Chips label="Do you lift weights? (optional)" value={lifting}
            options={[{ id: "none", label: "No" }, { id: "some", label: "1–2× a week" }, { id: "regular", label: "3+× a week" }]}
            onChange={setLifting} />
          <Chips label="Protein most days? (optional)" value={protein}
            options={[{ id: "untracked", label: "Don't track" }, { id: "some", label: "Some" }, { id: "target", label: "I hit a target" }]}
            onChange={setProtein} />
          <div className="g1-nav">
            <button type="button" className="g1-back" onClick={() => setStep(2)}>
              Back
            </button>
            <button type="button" className="g1-next" disabled={!step3Ready} onClick={() => void submit()}>
              Check my change
            </button>
          </div>
          <p className="g1-fine">Free · No signup · 3 checks per browser · Estimates, not medical advice</p>
        </div>
      )}
    </div>
  );
}

function Result({
  analysis,
  before,
  after,
  pace,
  startKg,
  currentKg,
  heightCm,
  units,
  medicationLabel,
  onRestart,
}: {
  analysis: Analysis;
  before: Photo | null;
  after: Photo | null;
  pace: PaceComparison[];
  startKg: number;
  currentKg: number;
  heightCm: number | null;
  units: Units;
  medicationLabel: string;
  onRestart: () => void;
}) {
  const fmt = (kg: number) => (units === "kg" ? `${kg.toFixed(1)} kg` : `${Math.round(kg * LB_PER_KG)} lb`);
  const lostKg = startKg - currentKg;
  const userPct = (lostKg / startKg) * 100;
  const weeks = pace[0]?.weeks ?? 0;
  const prescriberCheck = needsPrescriberCheck(userPct, weeks, bmi(currentKg, heightCm));
  // Range across the two DXA substudies (SURMOUNT-1 ~25%, STEP 1 ~39%).
  const leanLow = GLP1_TRIALS.tirzepatide.leanShareOfLoss ?? 0.25;
  const leanHigh = GLP1_TRIALS.semaglutide.leanShareOfLoss ?? 0.39;
  const protein = proteinRangeGrams(currentKg, heightCm);

  return (
    <div className="pr-card g1-card g1-result">
      <div className="g1-result-photos">
        {before && <figure><img src={before.url} alt="Your before photo" /><figcaption>Before</figcaption></figure>}
        {after && <figure><img src={after.url} alt="Your now photo" /><figcaption>Now</figcaption></figure>}
      </div>
      <p className="g1-headline">{analysis.headline}</p>
      <div className="g1-badges">
        <span className="g1-badge">{FAT_CHANGE_LABEL[analysis.fat_change]}</span>
        <span className={`g1-badge g1-badge--${analysis.muscle_signal}`}>{MUSCLE_LABEL[analysis.muscle_signal]}</span>
        <span className="g1-badge g1-badge--muted">{analysis.confidence} confidence</span>
      </div>

      <section className="g1-block" aria-labelledby="g1-pace">
        <p className="g1-block-eyebrow">1 · Your pace vs. the trials</p>
        <h3 id="g1-pace">
          {lostKg > 0 ? `You've lost ${userPct.toFixed(1)}% (${fmt(lostKg)}).` : "Your weight hasn't dropped yet."}{" "}
          {pace[0] && lostKg > 0 && PACE_LABEL[pace[0].verdict]}.
        </h3>
        {pace.length > 0 && <PaceChart trials={pace.map((p) => p.trial)} pace={pace} />}
        <ul className="g1-list">
          {pace.map((p) => (
            <li key={p.trial.name}>
              In {p.trial.name} ({p.trial.arm}), people had lost about {p.expectedPct.toFixed(1)}% on average by week{" "}
              {Math.min(p.weeks, p.trial.endpointWeeks)}
              {p.pastTrialWindow ? `, the end of the ${p.trial.endpointWeeks}-week trial` : ""}.
            </li>
          ))}
        </ul>
        <p className="g1-small">
          Trial averages hide a wide spread: plenty of people lose much more or much less. Doses ramp up over the
          first few months, so early numbers run low. Curves between published endpoints are approximate.
          {medicationLabel.startsWith("Compounded") ? " Compounded versions are compared with the trials of the same drug." : ""}
        </p>
      </section>

      <section className="g1-block" aria-labelledby="g1-muscle">
        <p className="g1-block-eyebrow">2 · Muscle check</p>
        <h3 id="g1-muscle">{MUSCLE_LABEL[analysis.muscle_signal]}</h3>
        <p>{analysis.muscle_note}</p>
        {lostKg > 0 && (
          <p className="g1-callout">
            In trial body scans, about {Math.round(leanLow * 100)}–{Math.round(leanHigh * 100)}% of the weight
            people lost was lean mass (muscle, water and other non-fat tissue). If you&apos;re typical, that&apos;s
            roughly {fmt(lostKg * leanLow)}–{fmt(lostKg * leanHigh)} of your {fmt(lostKg)}. Strength training and
            enough protein are the standard advice for keeping more of it.
          </p>
        )}
        <ul className="g1-list">
          {analysis.visible_changes.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <p className="g1-small">{analysis.comparability}</p>
      </section>

      <ToolConversionCard
        tool={CTA_TOOL}
        campaign={CTA_CAMPAIGN}
        placement="result"
        sticky
        headline="Know if you're losing fat or muscle, every month."
        body="Take a weekly photo in GainFrame. It reads fat vs muscle over time and pulls your weight from Apple Health. Free to start."
        desktopBody="Scan with your iPhone. GainFrame reads fat vs muscle from a weekly photo and pulls your weight from Apple Health. Free to start."
        onCtaClick={(platform) => track("glp1_check_cta_click", { placement: "result", platform })}
      />

      <section className="g1-block" aria-labelledby="g1-next">
        <p className="g1-block-eyebrow">3 · What to do next</p>
        {prescriberCheck ? (
          <>
            <h3 id="g1-next">Check in with your prescriber</h3>
            <p>
              Your numbers suggest a very fast loss or a low body weight. That&apos;s worth a conversation with the
              person who prescribes your medication before changing anything about food or training.
            </p>
          </>
        ) : (
          <>
            <h3 id="g1-next">Three things that protect muscle</h3>
            <ol className="g1-actions">
              {analysis.actions.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ol>
            <p className="g1-callout">
              Protein: a common target for adults on GLP-1 medication is 1.2–1.6 g per kg a day. For you that&apos;s
              about <strong>{protein.low}–{protein.high} g a day</strong>
              {protein.referenceKg < currentKg - 0.5 ? ", based on a reference weight for your height" : ""}.
            </p>
          </>
        )}
        <p className="g1-small">
          Estimates from two photos, not a body scan or medical advice. Medication questions belong with your
          prescriber.
        </p>
      </section>

      <div className="g1-result-foot">
        <button type="button" className="pr-cta-secondary" onClick={onRestart}>
          Check different photos
        </button>
        <span className="g1-small">
          {analysis.remaining_lifetime} free {analysis.remaining_lifetime === 1 ? "check" : "checks"} left
        </span>
      </div>
    </div>
  );
}
