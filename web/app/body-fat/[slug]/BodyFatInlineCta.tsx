"use client";

import PlatformDownloadLink from "@/components/PlatformDownloadLink";
import { useDownloadPlatform } from "@/components/useDownloadPlatform";
import { ANALYSIS_APP_STORE_PAGE } from "@/lib/site";

/** Distinct from the shared BlogNav button, so these clicks are separable. */
export const BODY_FAT_INLINE_CTA_CONTENT = "bodyfat_inline_v1";

/**
 * In-body ask for the `/body-fat/*` reference pages, which carried no App
 * Store link of their own — only the shared nav button, which converted 0 of
 * 3,584 visitors over the 28 days to Nov 29, 2026.
 *
 * The frame copies the `/tools/body-visualizer` inline card (7.18%): name the
 * number the visitor is already looking at, then say what it cannot tell them.
 * Destination, campaign and custom product page follow that card so the two
 * surfaces stay comparable.
 *
 * See seo-tools/content-audits/2026-12-02-body-fat-cta-spec.md.
 */
export default function BodyFatInlineCta({ percent }: { percent: number }) {
  // Android falls back to the web tool, so the iPhone note would contradict
  // the button. Everything else — including the pre-hydration render — gets
  // the App Store anchor, so it keeps the iPhone note.
  const platform = useDownloadPlatform();
  const note =
    platform === "android"
      ? "Free in your browser · Full analysis in the app"
      : "Free on iPhone · Full analysis with Pro";

  return (
    <aside className="bf-inline-ask" data-cta-card-label="bodyfat_inline_v1">
      <p className="bf-inline-ask-eyebrow">Where do you actually sit?</p>
      <h3 className="bf-inline-ask-headline">
        {percent}% looks different on different bodies.
      </h3>
      <p className="bf-inline-ask-body">
        Lighting, pump and frame all change what a percentage looks like in a
        photo. GainFrame reads your own photo for body fat and muscle, area by
        area.
      </p>
      <PlatformDownloadLink
        className="bf-inline-ask-button"
        source="body_fat_page"
        campaign="web-bodyfat-inline"
        customProductPageId={ANALYSIS_APP_STORE_PAGE.id}
        content={BODY_FAT_INLINE_CTA_CONTENT}
        androidLabel="Try the free web tool"
      >
        Analyze my photo <span aria-hidden="true">→</span>
      </PlatformDownloadLink>
      <p className="bf-inline-ask-note">{note}</p>
    </aside>
  );
}
