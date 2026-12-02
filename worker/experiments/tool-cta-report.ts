import { hogql, type AdminEnv, num, str } from "../api/admin.ts";

export const TOOL_CTA_EXPERIMENT_ID = "tool_result_cta_v1";
export const TOOL_CTA_EXPERIMENT_PHASE = "improve_vs_future_v4_stable_assignment";

/**
 * Tools that have left the experiment with a settled angle. Kept in sync with
 * RESOLVED_TOOL_CTA_ANGLES in web/lib/tool-cta-experiment.ts, which a test
 * asserts. They stop emitting `experiment_phase`, so the queries below exclude
 * them on their own; this list only labels them in the message.
 */
export const SETTLED_TOOL_ANGLES: Record<string, "improve" | "future"> = {
  bf_from_photo: "improve",
  body_shape_compare: "future",
  body_fat_visualizer: "future",
  ab_analyzer: "future",
  ai_body_transformation: "improve",
  physique_rater: "improve",
  six_pack_timeline: "improve",
  body_measurements: "improve",
  progress_photo_compare: "improve",
  recomp_reality_checker: "future",
};

/**
 * A settled tool stops emitting `experiment_phase`, but visitors holding a
 * cached bundle keep emitting it for a while after a deploy. Those events are
 * one-sided by construction, so leaving them in would inflate the pinned arm
 * in the pooled line and re-report the tool as "ready to resolve". Exclude
 * them at the source.
 */
function excludeSettledToolsSql(): string {
  const tools = Object.keys(SETTLED_TOOL_ANGLES);
  if (!tools.length) return "";
  const list = tools.map((tool) => `'${tool}'`).join(", ");
  return `       AND coalesce(properties.tool, '') NOT IN (${list})\n`;
}

export interface ToolCtaReportEnv extends AdminEnv {
  SLACK_REPORT_BOT_TOKEN?: string;
  SLACK_REPORT_CHANNEL_ID?: string;
}

export type ToolCtaVariantSummary = {
  variant: "improve" | "future";
  viewers: number;
  clickers: number;
  ctr: number;
};

const VARIANT_META = {
  improve: { letter: "A", label: "Improve next" },
  future: { letter: "C", label: "Future physique" },
} as const;

export function summarizeToolCtaRows(rows: unknown[][]): ToolCtaVariantSummary[] {
  const values = new Map(
    rows.map((row) => [str(row[0]), { viewers: num(row[1]), clickers: num(row[2]) }]),
  );
  return (Object.keys(VARIANT_META) as ToolCtaVariantSummary["variant"][]).map(
    (variant) => {
      const value = values.get(variant) ?? { viewers: 0, clickers: 0 };
      return {
        variant,
        ...value,
        ctr: value.viewers > 0 ? value.clickers / value.viewers : 0,
      };
    },
  );
}

export type ToolCtaToolSplit = {
  tool: string;
  improve: { viewers: number; clickers: number; ctr: number };
  future: { viewers: number; clickers: number; ctr: number };
  leader: "improve" | "future" | null;
  deltaPp: number;
  p: number;
  viewers: number;
};

function normalCdf(z: number): number {
  // Abramowitz & Stegun 7.1.26 erf approximation; plenty for a Slack readout.
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const erf =
    1 -
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) *
      t +
      0.254829592) *
      t *
      Math.exp(-x * x);
  return 0.5 * (1 + sign * erf);
}

/** Two-proportion z-test p-value. Returns 1 when either arm has no viewers. */
export function twoProportionP(
  c1: number,
  n1: number,
  c2: number,
  n2: number,
): number {
  if (n1 <= 0 || n2 <= 0) return 1;
  const pooled = (c1 + c2) / (n1 + n2);
  if (pooled <= 0 || pooled >= 1) return 1;
  const se = Math.sqrt(pooled * (1 - pooled) * (1 / n1 + 1 / n2));
  if (!(se > 0)) return 1;
  const z = (c1 / n1 - c2 / n2) / se;
  return 2 * (1 - normalCdf(Math.abs(z)));
}

/** Rows are [tool, variant, viewers, clickers]. */
export function summarizeToolCtaByTool(rows: unknown[][]): ToolCtaToolSplit[] {
  const byTool = new Map<
    string,
    Record<"improve" | "future", { viewers: number; clickers: number }>
  >();
  for (const row of rows) {
    const tool = str(row[0]);
    const variant = str(row[1]);
    if (!tool) continue;
    if (variant !== "improve" && variant !== "future") continue;
    if (tool in SETTLED_TOOL_ANGLES) continue;
    const entry =
      byTool.get(tool) ??
      { improve: { viewers: 0, clickers: 0 }, future: { viewers: 0, clickers: 0 } };
    entry[variant] = { viewers: num(row[2]), clickers: num(row[3]) };
    byTool.set(tool, entry);
  }
  return [...byTool.entries()]
    .map(([tool, arms]) => {
      const ctr = (a: { viewers: number; clickers: number }) =>
        a.viewers > 0 ? a.clickers / a.viewers : 0;
      const improve = { ...arms.improve, ctr: ctr(arms.improve) };
      const future = { ...arms.future, ctr: ctr(arms.future) };
      const both = improve.viewers > 0 && future.viewers > 0;
      const leader = !both
        ? null
        : improve.ctr === future.ctr
          ? null
          : improve.ctr > future.ctr
            ? ("improve" as const)
            : ("future" as const);
      return {
        tool,
        improve,
        future,
        leader,
        deltaPp: Math.abs(improve.ctr - future.ctr) * 100,
        p: twoProportionP(
          improve.clickers,
          improve.viewers,
          future.clickers,
          future.viewers,
        ),
        viewers: improve.viewers + future.viewers,
      };
    })
    .sort((a, b) => b.viewers - a.viewers);
}

function percent(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

function variantLine(summary: ToolCtaVariantSummary): string {
  const meta = VARIANT_META[summary.variant];
  return `*${meta.letter} · ${meta.label}*  ${summary.viewers} viewed · ${summary.clickers} clicked · *${percent(summary.ctr)}*`;
}

function toolLabel(tool: string): string {
  return tool.replace(/_/g, " ");
}

function toolSplitLine(split: ToolCtaToolSplit): string {
  if (!split.leader) {
    return `• *${toolLabel(split.tool)}* — no split yet (${split.improve.clickers}/${split.improve.viewers} vs ${split.future.clickers}/${split.future.viewers})`;
  }
  const win = split[split.leader];
  const lose = split[split.leader === "improve" ? "future" : "improve"];
  const mark = split.p < 0.05 ? ":white_check_mark:" : ":hourglass_flowing_sand:";
  const name = split.leader === "improve" ? "Improve" : "Future";
  return `${mark} *${toolLabel(split.tool)}* — ${name} ${percent(win.ctr)} (${win.clickers}/${win.viewers}) vs ${percent(lose.ctr)} (${lose.clickers}/${lose.viewers}) · +${split.deltaPp.toFixed(2)}pp · p=${split.p.toFixed(4)}`;
}

export function formatToolCtaReport(input: {
  generatedAt: Date;
  daily: ToolCtaVariantSummary[];
  weekly: ToolCtaVariantSummary[];
  byTool?: ToolCtaToolSplit[];
}): string {
  const eligible = input.daily.filter((row) => row.viewers > 0);
  const leader = eligible.length
    ? [...eligible].sort((a, b) => b.ctr - a.ctr)[0]
    : null;
  const leaderText = leader
    ? `Directional leader: *${VARIANT_META[leader.variant].letter} · ${VARIANT_META[leader.variant].label}* at ${percent(leader.ctr)}.`
    : "No eligible experiment views in the last 24 hours.";
  const weeklyText = input.weekly
    .map((row) => `${VARIANT_META[row.variant].letter} ${percent(row.ctr)} (${row.clickers}/${row.viewers})`)
    .join(" · ");

  const byTool = input.byTool ?? [];
  const ready = byTool.filter((row) => row.leader && row.p < 0.05);
  const settled = Object.entries(SETTLED_TOOL_ANGLES);

  const perToolBlock = byTool.length
    ? [
        "",
        "*Per tool · trailing 7 days*",
        ...byTool.map(toolSplitLine),
        "",
        ready.length
          ? `*Ready to resolve (p<0.05):* ${ready
              .map((row) => `${toolLabel(row.tool)} → ${row.leader}`)
              .join(" · ")}`
          : "*Ready to resolve (p<0.05):* none yet.",
      ]
    : [];

  const settledBlock = settled.length
    ? [
        `*Already settled:* ${settled
          .map(([tool, angle]) => `${toolLabel(tool)} → ${angle}`)
          .join(" · ")} (pinned, out of the split)`,
      ]
    : [];

  return [
    ":chart_with_upwards_trend: *Tool result CTA Improve vs Future · daily*",
    `Trailing 24 hours · ${input.generatedAt.toISOString().slice(0, 16).replace("T", " ")} UTC`,
    "",
    ...input.daily.map(variantLine),
    "",
    leaderText,
    `*Trailing 7 days, all tools pooled:* ${weeklyText}`,
    "_The pooled line mixes tools that want different angles, so it trends toward a tie even when individual tools have a clear answer. Read the per-tool block, not the pool._",
    ...perToolBlock,
    ...settledBlock,
    "",
    "_Unique consented PostHog visitors. QA-forced assignments excluded. Treat a daily leader as directional; the pre-set sample, duration, and assignment-integrity requirements still apply._",
  ].join("\n");
}

async function queryWindow(
  env: ToolCtaReportEnv,
  hours: number,
): Promise<ToolCtaVariantSummary[]> {
  const rows = await hogql(
    env,
    `SELECT properties.experiment_variant AS variant,
            count(DISTINCT if(event = 'tool_cta_viewed', person_id, NULL)) AS viewers,
            count(DISTINCT if(event = 'tool_cta_clicked', person_id, NULL)) AS clickers
     FROM events
     WHERE event IN ('tool_cta_viewed', 'tool_cta_clicked')
       AND properties.experiment_id = '${TOOL_CTA_EXPERIMENT_ID}'
       AND properties.experiment_phase = '${TOOL_CTA_EXPERIMENT_PHASE}'
       AND coalesce(properties.experiment_forced, false) = false
       AND properties.platform IN ('ios', 'desktop')
       AND properties.$host IN ('gainframe.app', 'www.gainframe.app')
${excludeSettledToolsSql()}       AND timestamp > now() - INTERVAL ${hours} HOUR
     GROUP BY variant`,
  );
  return summarizeToolCtaRows(rows);
}

async function queryByTool(
  env: ToolCtaReportEnv,
  hours: number,
): Promise<ToolCtaToolSplit[]> {
  const rows = await hogql(
    env,
    `SELECT properties.tool AS tool,
            properties.experiment_variant AS variant,
            count(DISTINCT if(event = 'tool_cta_viewed', person_id, NULL)) AS viewers,
            count(DISTINCT if(event = 'tool_cta_clicked', person_id, NULL)) AS clickers
     FROM events
     WHERE event IN ('tool_cta_viewed', 'tool_cta_clicked')
       AND properties.experiment_id = '${TOOL_CTA_EXPERIMENT_ID}'
       AND properties.experiment_phase = '${TOOL_CTA_EXPERIMENT_PHASE}'
       AND coalesce(properties.experiment_forced, false) = false
       AND properties.platform IN ('ios', 'desktop')
       AND properties.$host IN ('gainframe.app', 'www.gainframe.app')
${excludeSettledToolsSql()}       AND timestamp > now() - INTERVAL ${hours} HOUR
     GROUP BY tool, variant`,
  );
  return summarizeToolCtaByTool(rows);
}

export async function sendToolCtaDailyReport(
  env: ToolCtaReportEnv,
  now = new Date(),
): Promise<{ sent: boolean; reason?: string }> {
  if (!env.POSTHOG_PERSONAL_API_KEY) {
    return { sent: false, reason: "POSTHOG_PERSONAL_API_KEY is not configured" };
  }
  if (!env.SLACK_REPORT_BOT_TOKEN) {
    return { sent: false, reason: "SLACK_REPORT_BOT_TOKEN is not configured" };
  }
  if (!env.SLACK_REPORT_CHANNEL_ID) {
    return { sent: false, reason: "SLACK_REPORT_CHANNEL_ID is not configured" };
  }

  const [daily, weekly, byTool] = await Promise.all([
    queryWindow(env, 24),
    queryWindow(env, 24 * 7),
    queryByTool(env, 24 * 7),
  ]);

  // Every tool has a settled angle, so there is nothing left to compare and
  // the queries come back empty. Stay quiet rather than posting an empty
  // experiment every morning. Reopening a tool — by deleting its line in
  // RESOLVED_TOOL_CTA_ANGLES — makes rows appear again and the report resumes
  // on its own, with no change here.
  const anyData =
    byTool.length > 0 ||
    daily.some((row) => row.viewers > 0) ||
    weekly.some((row) => row.viewers > 0);
  if (!anyData) {
    return { sent: false, reason: "every tool has a settled angle" };
  }

  const text = formatToolCtaReport({ generatedAt: now, daily, weekly, byTool });
  const response = await fetch("https://slack.com/api/chat.postMessage", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.SLACK_REPORT_BOT_TOKEN}`,
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify({ channel: env.SLACK_REPORT_CHANNEL_ID, text }),
  });
  if (!response.ok) {
    throw new Error(`Slack API ${response.status}`);
  }
  const result = (await response.json()) as { ok?: boolean };
  if (result.ok !== true) throw new Error("Slack API rejected the report");
  return { sent: true };
}
