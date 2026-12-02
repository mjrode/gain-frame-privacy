"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import DownloadQr from "@/components/DownloadQr";
import PlatformDownloadLink from "@/components/PlatformDownloadLink";
import {
  useDownloadPlatform,
  type DownloadPlatform,
} from "@/components/useDownloadPlatform";
import { claimOncePerPageView, track } from "@/lib/analytics";
import {
  getToolCtaAssignment,
  TOOL_CTA_EXPERIMENT_PHASE,
  type ToolCtaAssignment,
  type ToolConversionExperiment,
} from "@/lib/tool-cta-experiment";
import { trackToolFunnelStep, type ToolFunnelId } from "@/lib/tool-funnel";
import {
  TOOL_CTA_MASCOT_SRC,
  TOOL_CTA_PROGRESS_PREVIEW_SRC,
} from "@/lib/tool-cta-assets";
import { WEB_TOOL_COMPLETED_DOM_EVENT } from "@/lib/web-tool-usage";
import {
  assignedCtaProperties,
  isAssignedCtaVisible,
  type AssignedCtaExperiment,
} from "@/lib/assigned-cta-experiment";

/**
 * Shared result-to-app bridge for the free tools. Extracted from the
 * physique rater's conversion card after it out-converted every generic
 * "Download GainFrame" block 2–3×. Pages that render it must load
 * /styles/tool-conversion-card.css alongside their own stylesheet.
 *
 * Platform behavior: iOS gets a single App Store button, desktop pairs a
 * compact QR with the primary App Store action, Android gets an email form posting to
 * /api/android-waitlist (never a link to another free web tool).
 *
 * Events: `tool_cta_assigned` and `tool_cta_viewed` once per page view for
 * each exposure (the card can remount), the latter when the card scrolls into
 * view, `tool_cta_clicked` on any App Store anchor click, and
 * `tool_cta_dismissed` when the current result dock is closed, and
 * `tool_android_email_submitted` on the Android form. Tools keep their
 * historical per-tool click events via `onCtaClick`.
 */

const DEFAULT_ANDROID_BODY =
  "No Android app yet. Leave your email and we'll send you the App Store link for later — and you'll be first to know if Android ships.";

type ToolConversionCardProps = {
  /** Analytics id + data-cta-source, e.g. "physique_rater". */
  tool: ToolFunnelId;
  /** Attribution campaign token (ct=), e.g. "web-rater". */
  campaign: string;
  /** Optional App Store Connect Custom Product Page identifier. */
  customProductPageId?: string;
  /** Where the card sits: "result", "daily_limit", "lifetime_limit", … */
  placement: string;
  /** The hook. Personalize with the user's actual number when there is one. */
  headline: string;
  /** Supporting copy for iOS/unknown platforms. */
  body: string;
  /** Desktop override; falls back to `body`. */
  desktopBody?: string;
  androidBody?: string;
  eyebrow?: string;
  androidEyebrow?: string;
  /** Primary button label on iOS/unknown. */
  iosLabel?: string;
  proof?: string;
  androidProof?: string;
  /** Optional A/B/n copy test. Assignment is stable across tools and visits. */
  experiment?: ToolConversionExperiment;
  /** Page-owned assignment; callers provide the matching copy and placement. */
  assignedExperiment?: AssignedCtaExperiment;
  /** Optional illustration following the primary action in a page-owned layout. */
  afterActions?: ReactNode;
  /** Keep result CTAs visible after completion. Defaults to true for result. */
  sticky?: boolean;
  /** For tools whose CTA exists before interaction, wait for completion. */
  activation?: "immediate" | "tool_completed";
  /** Real GainFrame mascot asset shown on experiment variants. */
  mascotSrc?: string;
  /** The tool renders its own Android capture (e.g. BF email report). */
  hideOnAndroid?: boolean;
  /** Fire the tool's historical click event alongside tool_cta_clicked. */
  onCtaClick?: (platform: DownloadPlatform) => void;
};

function AndroidLinkForm({
  tool,
  placement,
  experimentProperties,
}: {
  tool: ToolFunnelId;
  placement: string;
  experimentProperties: Record<string, unknown>;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!email || status === "sending") return;
    setStatus("sending");
    track("tool_android_email_submitted", {
      tool,
      placement,
      ...experimentProperties,
    });
    trackToolFunnelStep(tool, "cta_clicked", {
      placement,
      platform: "android",
      cta_action: "email_submitted",
    });
    try {
      const res = await fetch("/api/android-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: `${tool}_${placement}` }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p className="tcc-android-sent" role="status">
        Sent — the App Store link is in your inbox.
      </p>
    );
  }

  return (
    <form className="tcc-android-form" onSubmit={submit}>
      <input
        type="email"
        required
        inputMode="email"
        autoComplete="email"
        placeholder="you@email.com"
        aria-label="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Email me the link"}
      </button>
      {status === "error" && (
        <p className="tcc-android-error" role="alert">
          Couldn&apos;t send that. Search &ldquo;GainFrame&rdquo; on the App
          Store from an iPhone instead.
        </p>
      )}
    </form>
  );
}

export default function ToolConversionCard({
  tool,
  campaign,
  customProductPageId,
  placement,
  headline,
  body,
  desktopBody,
  androidBody = DEFAULT_ANDROID_BODY,
  eyebrow,
  androidEyebrow = "iPhone-only for now",
  iosLabel = "Get GainFrame free",
  proof = "iPhone app · Free to start · Built for progress photos",
  androidProof = "One email, just the link · No spam",
  experiment,
  assignedExperiment,
  afterActions,
  sticky,
  activation = "immediate",
  mascotSrc = TOOL_CTA_MASCOT_SRC,
  hideOnAndroid = false,
  onCtaClick,
}: ToolConversionCardProps) {
  const platform = useDownloadPlatform();
  const [assignment, setAssignment] = useState<ToolCtaAssignment | null>(null);
  const [activated, setActivated] = useState(activation === "immediate");
  const [dismissed, setDismissed] = useState(false);
  const isAndroid = platform === "android";
  const isDesktop = platform === "desktop";
  const isSticky = sticky ?? placement.endsWith("result");
  const cardRef = useRef<HTMLElement>(null);
  const viewedRef = useRef<string | null>(null);
  const assignedRef = useRef<string | null>(null);
  const titleId = `tcc-title-${tool}-${placement}`;
  const experimentEligible = Boolean(
    !assignedExperiment && experiment && !isAndroid && assignment,
  );
  // A settled tool renders its winning angle but leaves the A/B: it must not
  // emit experiment_id/phase/variant, or its one-sided traffic would corrupt
  // the split for the tools still running. See RESOLVED_TOOL_CTA_ANGLES.
  const settledAngle = Boolean(experimentEligible && assignment?.resolved);
  const hidden =
    (hideOnAndroid && isAndroid) || !activated || (isSticky && dismissed);
  const variantCopy =
    experimentEligible && experiment && assignment
      ? experiment.variants[assignment.variant]
      : null;
  const displayedEyebrow = variantCopy?.eyebrow ?? eyebrow;
  const displayedHeadline = variantCopy?.headline ?? headline;
  const displayedBody = variantCopy?.body ?? body;
  const displayedDesktopBody =
    variantCopy?.desktopBody ?? desktopBody ?? displayedBody;
  const displayedIosLabel = variantCopy?.iosLabel ?? iosLabel;
  const displayedProof = variantCopy?.proof ?? proof;
  const activeExperiment =
    !isAndroid && assignedExperiment
      ? assignedExperiment
      : experimentEligible && experiment && assignment
        ? {
            id: experiment.id,
            phase: TOOL_CTA_EXPERIMENT_PHASE,
            ...assignment,
            angle: assignment.variant,
          }
        : null;
  const experimentProperties: Record<string, unknown> =
    !isAndroid && assignedExperiment
      ? assignedCtaProperties(assignedExperiment)
      : experimentEligible && experiment && assignment
        ? settledAngle
          ? { cta_angle: assignment.variant, cta_angle_resolved: true }
          : {
              experiment_id: experiment.id,
              experiment_phase: TOOL_CTA_EXPERIMENT_PHASE,
              experiment_variant: assignment.variant,
              experiment_forced: assignment.forced,
              cta_angle: assignment.variant,
            }
        : {};

  useEffect(() => {
    if (
      assignedExperiment ||
      !experiment ||
      platform === "unknown" ||
      isAndroid
    ) {
      setAssignment(null);
      return;
    }
    setAssignment(getToolCtaAssignment(tool));
  }, [assignedExperiment?.id, experiment?.id, isAndroid, platform, tool]);

  useEffect(() => {
    if (!activated || !activeExperiment || platform === "unknown") return;
    // Nothing is being assigned on a settled tool, so there is no exposure.
    if (settledAngle) return;
    const key = `${tool}:${placement}:${activeExperiment.id}:${activeExperiment.phase}:${activeExperiment.variant}:${activeExperiment.forced}`;
    if (assignedRef.current === key) return;
    assignedRef.current = key;
    // The ref resets when the card remounts; the page-view claim does not.
    if (!claimOncePerPageView(`tool_cta_assigned:${key}`)) return;
    track("tool_cta_assigned", {
      tool,
      placement,
      platform,
      ...experimentProperties,
    });
  }, [
    activated,
    activeExperiment?.id,
    activeExperiment?.phase,
    activeExperiment?.variant,
    activeExperiment?.forced,
    placement,
    platform,
    settledAngle,
    tool,
  ]);

  useEffect(() => {
    const activate = () => {
      setDismissed(false);
      setActivated(true);
    };
    if (activation === "immediate") activate();
    window.addEventListener(WEB_TOOL_COMPLETED_DOM_EVENT, activate);
    return () =>
      window.removeEventListener(WEB_TOOL_COMPLETED_DOM_EVENT, activate);
  }, [activation]);

  useEffect(() => {
    if (!isSticky || hidden) return;
    document.body.classList.add("has-tool-sticky-cta");
    return () => document.body.classList.remove("has-tool-sticky-cta");
  }, [hidden, isSticky]);

  useEffect(() => {
    // Impression tracking waits for a real platform so the event is
    // segmentable; the first paint always reports platform "unknown".
    const exposureKey = `${tool}:${placement}:${platform}:${activeExperiment?.id ?? "none"}:${activeExperiment?.phase ?? "none"}:${activeExperiment?.variant ?? "unassigned"}:${activeExperiment?.forced ?? false}`;
    if (hidden || platform === "unknown" || viewedRef.current === exposureKey)
      return;
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (viewedRef.current === exposureKey) return;
        if (
          entries.some((entry) =>
            assignedExperiment
              ? isAssignedCtaVisible(entry)
              : entry.isIntersecting,
          )
        ) {
          viewedRef.current = exposureKey;
          if (claimOncePerPageView(`tool_cta_viewed:${exposureKey}`)) {
            track("tool_cta_viewed", {
              tool,
              placement,
              platform,
              ...experimentProperties,
            });
          }
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [
    activeExperiment?.forced,
    activeExperiment?.variant,
    activeExperiment?.id,
    activeExperiment?.phase,
    assignedExperiment?.style,
    hidden,
    platform,
    placement,
    tool,
  ]);

  function dismissStickyCta() {
    setDismissed(true);
    track("tool_cta_dismissed", {
      tool,
      placement,
      platform,
      ...experimentProperties,
    });
  }

  if (hidden) return null;

  const defaultEyebrow = placement.endsWith("result")
    ? "From estimate to progress"
    : "Keep going in the app";

  return (
    <aside
      ref={cardRef}
      className={`tcc-card${isSticky ? " tcc-card--sticky" : ""}`}
      data-platform={platform}
      data-experiment-id={settledAngle ? undefined : activeExperiment?.id}
      data-experiment-phase={settledAngle ? undefined : activeExperiment?.phase}
      data-experiment-variant={
        settledAngle ? undefined : activeExperiment?.variant
      }
      data-cta-angle-resolved={settledAngle ? "true" : undefined}
      data-experiment-forced={activeExperiment?.forced ? "true" : undefined}
      data-button-placement-phase={assignedExperiment?.buttonPlacement?.phase}
      data-button-placement={assignedExperiment?.buttonPlacement?.variant}
      data-cta-angle={activeExperiment?.angle}
      data-cta-style={!isAndroid ? assignedExperiment?.style : undefined}
      aria-labelledby={titleId}
      onClick={(event) => {
        const target = event.target instanceof Element ? event.target : null;
        if (!isAndroid && target?.closest("a")) {
          // AppStoreClickTracker owns download/outbound events. These keep
          // the tool-level intent events without double-counting the click.
          track("tool_cta_clicked", {
            tool,
            placement,
            platform,
            ...experimentProperties,
          });
          trackToolFunnelStep(tool, "cta_clicked", {
            placement,
            platform,
            ...experimentProperties,
          });
          onCtaClick?.(platform);
        }
      }}
    >
      {isSticky ? (
        <button
          className="tcc-dismiss"
          type="button"
          aria-label="Dismiss app promotion"
          title="Dismiss app promotion"
          onClick={dismissStickyCta}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      ) : null}

      <div className="tcc-copy">
        <span className="tcc-eyebrow">
          {isAndroid ? androidEyebrow : (displayedEyebrow ?? defaultEyebrow)}
        </span>
        <h3 id={titleId}>{displayedHeadline}</h3>
        <p>
          {isAndroid
            ? androidBody
            : isDesktop
              ? displayedDesktopBody
              : displayedBody}
        </p>
        {!isAndroid && (
          <p className="tcc-progress-steps" aria-label="Scan, compare, improve">
            <span>Scan</span>
            <span aria-hidden>•</span>
            <span>Compare</span>
            <span aria-hidden>•</span>
            <span>Improve</span>
          </p>
        )}
      </div>

      <div className="tcc-preview" aria-hidden>
        <span className="tcc-phone-preview">
          <img
            src={TOOL_CTA_PROGRESS_PREVIEW_SRC}
            alt=""
            width={1290}
            height={2796}
          />
        </span>
        <img
          className="tcc-mascot"
          src={mascotSrc}
          alt=""
          aria-hidden
          width={88}
          height={88}
        />
      </div>

      {isAndroid ? (
        <AndroidLinkForm
          tool={tool}
          placement={placement}
          experimentProperties={experimentProperties}
        />
      ) : (
        <div className="tcc-actions">
          <PlatformDownloadLink
            className="tcc-primary"
            source={tool}
            content={placement}
            campaign={campaign}
            customProductPageId={customProductPageId}
          >
            {displayedIosLabel}
            <span aria-hidden>→</span>
          </PlatformDownloadLink>
          <DownloadQr
            className="tcc-qr"
            source={tool}
            content={placement}
            campaign={campaign}
            customProductPageId={customProductPageId}
            label="Scan with iPhone"
          />
        </div>
      )}

      {afterActions}
      <p className="tcc-proof">{isAndroid ? androidProof : displayedProof}</p>
    </aside>
  );
}
