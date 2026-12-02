"use client";

import PlatformDownloadLink from "@/components/PlatformDownloadLink";
import { ANALYSIS_APP_STORE_PAGE } from "@/lib/site";
import styles from "./VisualizerWorkspace.module.css";

/** Distinct from every bridge element, so these clicks are separable. */
export const VISUALIZER_INLINE_CTA_CONTENT = "body_visualizer_inline_result_v1";

/**
 * The `inline` arm: the ask sits inside the result panel and opens with the
 * visitor's own BMI. The destination, campaign and custom product page match
 * the control card exactly, so the test compares placement and framing rather
 * than the offer.
 */
export default function VisualizerInlineCta({ bmi }: { bmi: number }) {
  return (
    <div
      className={styles.inlineAsk}
      data-cta-card-label="visualizer_inline_result_v1_inline"
    >
      <h3 className={styles.inlineAskHeadline}>
        Your BMI is {bmi.toFixed(1)}. See what it leaves out.
      </h3>
      <p className={styles.inlineAskBody}>
        BMI uses height and weight only. GainFrame reads a photo for body fat
        and muscle, area by area.
      </p>
      <PlatformDownloadLink
        className={styles.inlineAskButton}
        source="body_visualizer"
        campaign="web-body-visualizer"
        customProductPageId={ANALYSIS_APP_STORE_PAGE.id}
        content={VISUALIZER_INLINE_CTA_CONTENT}
        androidLabel="Email me the iPhone link"
      >
        Analyze my photo <span aria-hidden="true">→</span>
      </PlatformDownloadLink>
      <p className={styles.inlineAskNote}>Free on iPhone · Full analysis with Pro</p>
    </div>
  );
}
