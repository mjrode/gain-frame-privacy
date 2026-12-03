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
  BODY_CHANGE_FUNCTION_URL,
  getOrCreateClientId,
  preprocessImage,
  readBodyChangeError,
  type BodyChangeAnalysis,
  type BodyChangeError,
  type BodyChangeFat,
  type BodyChangeMuscle,
} from "@/lib/body-change-client";
import { trackToolFunnelStep } from "@/lib/tool-funnel";
import { gapLabel, monthLabel, monthsBetween, renderYearInFrames } from "@/lib/year-in-frames";

const CTA_TOOL = "then_vs_now";
const CTA_CAMPAIGN = "web-then-vs-now";
const MAX_PHOTOS = 12;

type Goal = "lose_fat" | "build_muscle" | "recomp";
type Units = "lb" | "kg";
type Photo = { id: string; file: File; url: string; month: string };

type AiState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "done"; analysis: BodyChangeAnalysis }
  | BodyChangeError;

const FAT_LABEL: Record<BodyChangeFat, string> = {
  clear_loss: "Clearly leaner",
  some_loss: "Somewhat leaner",
  no_clear_change: "No clear fat change",
  gain: "More fat than before",
};
const MUSCLE_LABEL: Record<BodyChangeMuscle, string> = {
  likely_kept: "Muscle held or grew",
  mixed: "Mixed by area",
  possible_loss: "Possible muscle loss",
  unclear: "Too hard to tell",
};

function toMonth(ms: number): string {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function currentMonth(): string {
  return toMonth(Date.now());
}

function parseNum(v: string): number | null {
  const n = Number(v.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : null;
}

export default function ThenVsNowClient() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [goal, setGoal] = useState<Goal | null>(null);
  const [units, setUnits] = useState<Units>("lb");
  const [thenWeight, setThenWeight] = useState("");
  const [nowWeight, setNowWeight] = useState("");
  const [stage, setStage] = useState<"form" | "result">("form");
  const [cardUrl, setCardUrl] = useState<string | null>(null);
  const [cardBlob, setCardBlob] = useState<Blob | null>(null);
  const [ai, setAi] = useState<AiState>({ kind: "idle" });
  const [notice, setNotice] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const started = useRef(false);
  const photosRef = useRef<Photo[]>([]);
  photosRef.current = photos;

  useEffect(() => () => photosRef.current.forEach((p) => URL.revokeObjectURL(p.url)), []);
  useEffect(() => () => {
    if (cardUrl) URL.revokeObjectURL(cardUrl);
  }, [cardUrl]);

  const sorted = useMemo(() => [...photos].sort((a, b) => a.month.localeCompare(b.month)), [photos]);
  const first = sorted[0];
  const last = sorted[sorted.length - 1];
  const span = first && last ? monthsBetween(first.month, last.month) : 0;

  const weightStat = useMemo(() => {
    const a = parseNum(thenWeight);
    const b = parseNum(nowWeight);
    if (a === null || b === null) return null;
    const diff = b - a;
    if (Math.abs(diff) < 0.5) return { pct: 0, text: "same weight" };
    const pct = (-diff / a) * 100;
    return {
      pct,
      text: `${diff < 0 ? "−" : "+"}${Math.abs(diff).toFixed(units === "kg" ? 1 : 0)} ${units}`,
    };
  }, [thenWeight, nowWeight, units]);

  function addFiles(list: FileList | null) {
    if (!list) return;
    const room = MAX_PHOTOS - photos.length;
    const files = Array.from(list).filter((f) => f.type.startsWith("image/"));
    if (files.length > room) setNotice(`Up to ${MAX_PHOTOS} photos. Added the first ${room}.`);
    else setNotice(null);
    const added = files.slice(0, room).map((file) => ({
      id: crypto.randomUUID(),
      file,
      url: URL.createObjectURL(file),
      // File dates are a starting guess; people correct them below.
      month: toMonth(file.lastModified || Date.now()),
    }));
    if (added.length && !started.current) {
      started.current = true;
      trackToolFunnelStep(CTA_TOOL, "started", { input_mode: "photo", start_trigger: "photo_selected" });
    }
    setPhotos((prev) => [...prev, ...added]);
  }

  function removePhoto(id: string) {
    setPhotos((prev) => {
      const p = prev.find((x) => x.id === id);
      if (p) URL.revokeObjectURL(p.url);
      return prev.filter((x) => x.id !== id);
    });
  }

  function setMonth(id: string, month: string) {
    setPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, month } : p)));
  }

  async function makeRecap() {
    if (sorted.length < 2) return;
    setStage("result");
    setAi({ kind: "loading" });
    track("then_vs_now_requested", { photo_count: sorted.length, span_months: span, goal: goal ?? "skip" });
    try {
      const blob = await renderYearInFrames(
        sorted.map((p) => ({ url: p.url, month: p.month })),
        { stat: weightStat && weightStat.pct !== 0 ? weightStat.text : null },
      );
      setCardBlob(blob);
      setCardUrl(URL.createObjectURL(blob));
    } catch {
      setNotice("Couldn't build the recap image in this browser.");
    }
    void runAi();
  }

  async function runAi() {
    if (!first || !last) return;
    try {
      const [beforeB64, afterB64] = await Promise.all([preprocessImage(first.file), preprocessImage(last.file)]);
      const res = await fetch(BODY_CHANGE_FUNCTION_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          client_id: getOrCreateClientId(),
          context: "then_vs_now",
          before_base64: beforeB64,
          after_base64: afterB64,
          before_mime: "image/jpeg",
          after_mime: "image/jpeg",
          duration: gapLabel(span),
          goal,
          weight_change_pct: weightStat ? Math.round(weightStat.pct * 10) / 10 : null,
          analytics_consent: isProductionAnalyticsHost(window.location.hostname),
          posthog_distinct_id: getPosthogDistinctId(),
          analytics_context: getWebAnalyticsContext(),
        }),
      });
      if (res.ok) {
        const analysis = (await res.json()) as BodyChangeAnalysis;
        track("then_vs_now_completed", {
          photo_count: sorted.length,
          span_months: span,
          fat_change: analysis.fat_change,
          muscle_signal: analysis.muscle_signal,
        });
        trackToolFunnelStep(CTA_TOOL, "result_shown", { input_mode: "photo", result_type: "body_change" });
        setAi({ kind: "done", analysis });
        return;
      }
      const err = await readBodyChangeError(res);
      if (err.kind === "rate_limited") {
        track("then_vs_now_rate_limited", { limit_type: err.lifetime ? "lifetime" : "daily" });
      }
      // The recap card already rendered, so the result still counts as shown.
      trackToolFunnelStep(CTA_TOOL, "result_shown", { input_mode: "photo", result_type: "card_only" });
      setAi(err);
    } catch {
      setAi({ kind: "error", message: "Something went wrong reading those photos." });
    }
  }

  async function shareCard() {
    if (!cardBlob) return;
    const file = new File([cardBlob], "my-year-in-frames.png", { type: "image/png" });
    track("then_vs_now_card_shared", { method: "share" });
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: "My year in frames" });
        return;
      }
    } catch {
      return; // user cancelled the share sheet
    }
    downloadCard();
  }

  function downloadCard() {
    if (!cardUrl) return;
    track("then_vs_now_card_shared", { method: "download" });
    const a = document.createElement("a");
    a.href = cardUrl;
    a.download = "my-year-in-frames.png";
    a.click();
  }

  function editAgain() {
    setStage("form");
    setAi({ kind: "idle" });
  }

  if (stage === "result") {
    return (
      <div className="pr-card g1-card tv-card g1-result">
        {cardUrl ? (
          <figure className="tv-card-figure">
            <img src={cardUrl} alt="Your Year in Frames recap card" />
          </figure>
        ) : (
          <div className="g1-processing"><span className="pr-spinner" aria-hidden /></div>
        )}
        <div className="tv-share">
          <button type="button" className="g1-next" onClick={() => void shareCard()} disabled={!cardBlob}>
            Share or save
          </button>
          <button type="button" className="g1-back" onClick={downloadCard} disabled={!cardUrl}>
            Download PNG
          </button>
        </div>

        <section className="g1-block" aria-labelledby="tv-read">
          <p className="g1-block-eyebrow">
            AI read · {first && monthLabel(first.month)} vs {last && monthLabel(last.month)}
          </p>
          {ai.kind === "loading" && (
            <div className="tv-ai-loading">
              <span className="pr-spinner" aria-hidden />
              <p className="g1-small">Comparing your oldest and newest photo…</p>
            </div>
          )}
          {ai.kind === "done" && (
            <>
              <h3 id="tv-read">{ai.analysis.headline}</h3>
              <div className="g1-badges">
                <span className="g1-badge">{FAT_LABEL[ai.analysis.fat_change]}</span>
                <span className={`g1-badge g1-badge--${ai.analysis.muscle_signal}`}>
                  {MUSCLE_LABEL[ai.analysis.muscle_signal]}
                </span>
                <span className="g1-badge g1-badge--muted">{ai.analysis.confidence} confidence</span>
              </div>
              <ul className="g1-list">
                {ai.analysis.visible_changes.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p>{ai.analysis.muscle_note}</p>
              <p className="g1-small">{ai.analysis.comparability}</p>
            </>
          )}
          {(ai.kind === "unusable" || ai.kind === "error") && (
            <>
              <h3 id="tv-read">{ai.kind === "unusable" ? "Couldn't compare those two" : "The AI read didn't load"}</h3>
              <p>{ai.message} Your recap card above still works.</p>
              {ai.kind === "error" && (
                <button type="button" className="pr-cta-secondary" onClick={() => { setAi({ kind: "loading" }); void runAi(); }}>
                  Try the read again
                </button>
              )}
            </>
          )}
          {ai.kind === "rate_limited" && (
            <>
              <h3 id="tv-read">{ai.lifetime ? "That's all 3 free AI reads" : "That's today's free AI read"}</h3>
              <p>Your recap card above still works. The app compares every check-in with no cap.</p>
            </>
          )}
        </section>

        <ToolConversionCard
          tool={CTA_TOOL}
          campaign={CTA_CAMPAIGN}
          placement={ai.kind === "rate_limited" ? (ai.lifetime ? "lifetime_limit" : "daily_limit") : "result"}
          sticky
          headline={span >= 12 ? `${gapLabel(span)} of progress. Keep the next year in one place.` : "Keep every check-in in one place."}
          body="GainFrame keeps your progress photos in order, compares then vs now, and reads fat vs muscle over time. Free to start."
          desktopBody="Scan with your iPhone. GainFrame keeps your progress photos in order, compares then vs now, and reads fat vs muscle over time. Free to start."
          onCtaClick={(platform) => track("then_vs_now_cta_click", { placement: "result", platform })}
        />

        {ai.kind === "done" && (
          <section className="g1-block" aria-labelledby="tv-next">
            <p className="g1-block-eyebrow">Next</p>
            <h3 id="tv-next">Three things for the next stretch</h3>
            <ol className="g1-actions">
              {ai.analysis.actions.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ol>
            <p className="g1-small">Estimates from two photos, not a body scan or medical advice.</p>
          </section>
        )}

        <div className="g1-result-foot">
          <button type="button" className="pr-cta-secondary" onClick={editAgain}>
            Edit photos or dates
          </button>
          {ai.kind === "done" && (
            <span className="g1-small">
              {ai.analysis.remaining_lifetime} free AI {ai.analysis.remaining_lifetime === 1 ? "read" : "reads"} left
            </span>
          )}
        </div>
      </div>
    );
  }

  const ready = sorted.length >= 2;

  return (
    <div className="pr-card g1-card tv-card">
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => {
          addFiles(e.target.files);
          e.target.value = "";
        }}
      />
      <div className="g1-panel">
        <h2 className="g1-panel-title">Add 2 to 12 progress photos</h2>
        {photos.length === 0 ? (
          <button
            type="button"
            className="pr-drop"
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              addFiles(e.dataTransfer.files);
            }}
          >
            <strong>Choose photos from your camera roll</strong>
            <span>Your oldest and newest photo get the AI read. Every photo goes on your recap card.</span>
            <span className="pr-drop-cta">Choose photos</span>
            <span className="pr-drop-fine">Free · No signup · Photos never stored</span>
          </button>
        ) : (
          <>
            <ul className="tv-photos">
              {sorted.map((p, i) => (
                <li key={p.id} className="tv-photo">
                  <img src={p.url} alt={`Photo from ${monthLabel(p.month)}`} />
                  {(i === 0 || i === sorted.length - 1) && sorted.length > 1 && (
                    <span className="tv-photo-tag">{i === 0 ? "Then" : "Now"}</span>
                  )}
                  <button type="button" className="tv-photo-remove" aria-label="Remove photo" onClick={() => removePhoto(p.id)}>
                    ×
                  </button>
                  <label className="tv-photo-date">
                    <span className="sr-only">Month taken</span>
                    <input
                      type="month"
                      value={p.month}
                      max={currentMonth()}
                      onChange={(e) => e.target.value && setMonth(p.id, e.target.value)}
                    />
                  </label>
                </li>
              ))}
              {photos.length < MAX_PHOTOS && (
                <li>
                  <button type="button" className="tv-add" onClick={() => fileRef.current?.click()}>
                    <span aria-hidden>
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                    Add more
                  </button>
                </li>
              )}
            </ul>
            <p className="g1-tip">
              Check each month. Phones don&apos;t always pass the real photo date to the browser.
            </p>
          </>
        )}
        {notice && <p className="g1-warn">{notice}</p>}

        <div className="g1-field">
          <span className="g1-field-label">Your goal (optional)</span>
          <div className="g1-chips" role="group" aria-label="Goal">
            {([
              ["lose_fat", "Lose fat"],
              ["build_muscle", "Build muscle"],
              ["recomp", "Both"],
            ] as Array<[Goal, string]>).map(([id, label]) => (
              <button key={id} type="button" className={`g1-chip${goal === id ? " is-active" : ""}`}
                aria-pressed={goal === id} onClick={() => setGoal(goal === id ? null : id)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="g1-field">
          <span className="g1-field-label">Weight then and now (optional)</span>
          <div className="g1-units" role="group" aria-label="Units">
            {(["lb", "kg"] as Units[]).map((u) => (
              <button key={u} type="button" className={`g1-chip${units === u ? " is-active" : ""}`}
                aria-pressed={units === u} onClick={() => setUnits(u)}>
                {u}
              </button>
            ))}
          </div>
          <div className="g1-inputs">
            <label className="g1-input">
              <span>Then</span>
              <input inputMode="decimal" value={thenWeight} placeholder={units === "lb" ? "e.g. 190" : "e.g. 86"}
                onChange={(e) => setThenWeight(e.target.value)} />
              <em>{units}</em>
            </label>
            <label className="g1-input">
              <span>Now</span>
              <input inputMode="decimal" value={nowWeight} placeholder={units === "lb" ? "e.g. 178" : "e.g. 81"}
                onChange={(e) => setNowWeight(e.target.value)} />
              <em>{units}</em>
            </label>
          </div>
        </div>

        <button type="button" className="g1-next" disabled={!ready} onClick={() => void makeRecap()}>
          {ready
            ? `Make my recap · ${gapLabel(span)}`
            : photos.length === 1
              ? "Add one more photo"
              : "Add at least 2 photos"}
        </button>
        <p className="g1-fine">
          The recap card is made in your browser. Your oldest and newest photo are sent for the AI read and never
          stored.
        </p>
      </div>
    </div>
  );
}

