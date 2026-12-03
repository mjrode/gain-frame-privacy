import {
  GLP1_TRIALS,
  comparePace,
  proteinRangeGrams,
  trialPctAtWeek,
} from "@/lib/glp1-trials";

/* An example of the result, shown next to the tool so people can see what
 * they get before adding photos. Every number is computed with the same
 * functions the real result uses; only the inputs are made up, and the card
 * says so. No photos here on purpose: the site never shows staged
 * before-and-after pictures. */

const LB_PER_KG = 2.20462;
const EXAMPLE_WEEKS = 26;
const EXAMPLE_HEIGHT_CM = 170;
const EXAMPLE_START_LB = 230;

const EXAMPLES = {
  semaglutide: { label: "Wegovy", lostPct: 12.4 },
  tirzepatide: { label: "Zepbound", lostPct: 16.8 },
} as const;

const PACE_TEXT = {
  ahead: "Ahead of the trial average",
  in_line: "In line with the trial average",
  behind: "Behind the trial average",
} as const;

export default function Glp1SamplePreview({
  molecule = "semaglutide",
  label,
}: {
  molecule?: keyof typeof EXAMPLES;
  /** Brand name to show; defaults to the molecule's weight-loss brand. */
  label?: string;
}) {
  const example = EXAMPLES[molecule];
  const trial = GLP1_TRIALS[molecule];
  const startKg = EXAMPLE_START_LB / LB_PER_KG;
  const currentKg = startKg * (1 - example.lostPct / 100);
  const pace = comparePace(trial, EXAMPLE_WEEKS, startKg, currentKg);
  const protein = proteinRangeGrams(currentKg, EXAMPLE_HEIGHT_CM);
  const lostLb = Math.round(EXAMPLE_START_LB * (example.lostPct / 100));

  const W = 320;
  const H = 126;
  const pad = { l: 34, r: 14, t: 10, b: 24 };
  const maxWeeks = 72;
  const maxPct = 24;
  const x = (w: number) => pad.l + (Math.min(w, maxWeeks) / maxWeeks) * (W - pad.l - pad.r);
  const y = (p: number) => pad.t + (Math.min(p, maxPct) / maxPct) * (H - pad.t - pad.b);
  const pts: string[] = [];
  for (let w = 0; w <= trial.endpointWeeks; w += 2) pts.push(`${x(w)},${y(trialPctAtWeek(trial, w))}`);
  const ux = x(EXAMPLE_WEEKS);
  const uy = y(example.lostPct);

  return (
    <div className="g1-sample">
      <div className="g1-sample-head">
        <span className="g1-sample-tag">Example result</span>
        <span className="g1-sample-meta">
          {label ?? example.label} · 6 months · {EXAMPLE_START_LB} → {EXAMPLE_START_LB - lostLb} lb
        </span>
      </div>

      <p className="g1-sample-title">
        Down {example.lostPct}% ({lostLb} lb). {PACE_TEXT[pace.verdict]}.
      </p>

      <svg
        className="g1-chart g1-sample-chart"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Example: ${example.lostPct}% lost at 6 months against the ${trial.name} trial average of about ${pace.expectedPct.toFixed(1)}%`}
      >
        {[0, 8, 16, 24].map((p) => (
          <g key={p}>
            <line className="g1-chart-grid" x1={pad.l} x2={W - pad.r} y1={y(p)} y2={y(p)} />
            <text className="g1-chart-axis" x={pad.l - 6} y={y(p) + 3} textAnchor="end">
              {p === 0 ? "0%" : `−${p}%`}
            </text>
          </g>
        ))}
        {[0, 24, 48, 72].map((w) => (
          <text key={w} className="g1-chart-axis" x={x(w)} y={H - 6} textAnchor={w === 72 ? "end" : "middle"}>
            {w === 0 ? "start" : `${w} wk`}
          </text>
        ))}
        <polyline className="g1-chart-line g1-chart-line--0 g1-draw" pathLength={1} points={pts.join(" ")} />
        <text className="g1-chart-label g1-chart-label--0 g1-fade g1-fade--late" x={x(trial.endpointWeeks) - 2}
          y={y(trial.endpointPct) - 12} textAnchor="end">
          {trial.name} average
        </text>
        <g className="g1-you">
          <circle className="g1-chart-you-ring" cx={ux} cy={uy} r={5.5} />
          <circle className="g1-chart-you" cx={ux} cy={uy} r={5.5} />
          <text className="g1-chart-you-label" x={ux + 10} y={uy + 15}>
            You
          </text>
        </g>
      </svg>

      <dl className="g1-sample-rows">
        <div>
          <dt>Pace</dt>
          <dd>
            <strong>{PACE_TEXT[pace.verdict]}</strong>
            <span>
              {trial.name} averaged about {pace.expectedPct.toFixed(1)}% by this point.
            </span>
          </dd>
        </div>
        <div>
          <dt>Muscle</dt>
          <dd>
            <strong>Likely kept</strong>
            <span>Shoulders and arms held their shape while the waist came in.</span>
          </dd>
        </div>
        <div>
          <dt>Next steps</dt>
          <dd>
            <strong>
              {protein.low}–{protein.high} g of protein a day
            </strong>
            <span>Plus two more steps that fit how you train.</span>
          </dd>
        </div>
      </dl>

      <p className="g1-sample-foot">Made-up inputs, real math. Yours comes from your photos and weight.</p>
    </div>
  );
}
