# Execution receipt — 2026-12-02 (F3, Body Visualizer inline-result test)

**Status:** Shipped
**Approved scope:** `F3 visualizer test`, owner, 2026-12-02. F4, F5 and F6 were **not**
approved and were not touched. F1 and F2 were withdrawn earlier the same day.
**Review:** [2026-12-01.md](2026-12-01.md) · **Contract:** [cta-tracking.md](../../web/docs/cta-tracking.md)
**Commit:** `6fea8d03` "Test the Body Visualizer ask inside the result, led by the visitor's BMI"
**Live:** **2026-12-02 04:30:30 UTC** (Workers `deploy` check-run; Cloudflare Pages, Workers Builds, deploy,
build and report-build-status all `success`)

## What shipped

A 50/50 placement test on `/tools/body-visualizer/` under the new experiment
**`visualizer_inline_result_v1`**, phase **`inline_v1_stable_assignment`**.

| Arm | What the visitor sees |
| --- | --- |
| `control` | Today's conversion card below the figure, copy unchanged |
| `inline` | The ask inside the result panel, opening with the visitor's own BMI, and the card steps aside |

The rationale is the estimator result: moving the ask into the result card and leading with
the visitor's own number took it from 12.87% to 40.00% on assigned iOS visitors, and the
rollout has since reproduced that at 43.11%. The visualizer carried 44,830 search clicks in
the 28 days to November 29 against the estimator's 4,213.

**This is a placement test, not a second attempt at the offer.** The closed `app_screens_v3`
four-way changed the offer four different ways and lost on every arm. Here the offer is held
constant: both arms reach `ANALYSIS_APP_STORE_PAGE` under campaign `web-body-visualizer` with
the unchanged outbound placement `atlas_v6_analysis_rollout_v2_analysis`.

### Files

| File | Change |
| --- | --- |
| `web/lib/visualizer-inline-cta-experiment.ts` | New. Arms, 50/50 draw, localStorage stable assignment, `?vis_inline=` forcing, experiment mapping |
| `web/app/tools/body-visualizer/VisualizerInlineCta.tsx` | New. The inline ask, headline led by the live BMI |
| `web/app/tools/body-visualizer/BodyVisualizerCta.tsx` | Assigns once where the ask renders; emits assignment and exposure; routes the two arms; both carry the new tag |
| `web/app/tools/body-visualizer/BodyVisualizerClient.tsx` | Passes `bmi` to the CTA |
| `web/app/tools/body-visualizer/VisualizerWorkspace.module.css` | Inline-ask styles, matching the existing compact card conventions |
| `web/lib/analytics.ts` | Registers the two new event names |
| `web/lib/body-visualizer-cta-experiment.test.mjs` | One test covering the draw, stable assignment, forced previews and phase separation |
| `web/docs/cta-tracking.md` | Full contract |

### Comparability, deliberately handled

`AppStoreClickTracker` reads experiment properties from the **nearest** `[data-experiment-id]`
ancestor. Tagging only the new arm would have left `control` reporting
`analysis_rollout_v2`, making the two arms incomparable on `web_download_clicked`. Both arms
therefore carry `visualizer_inline_result_v1`: `control` through the card's
`assignedExperiment`, `inline` through its wrapper's `data-experiment-*` attributes.

The cost is that the visualizer card no longer reports the deterministic
`analysis_rollout_v2` tag in its `experiment_*` properties. That rollout is settled and is not
an A/B, and campaign, placement and custom product page are set separately and unchanged, so
download attribution is unaffected.

### Privacy

No event carries BMI, height or weight. `visualizer_inline_cta_assigned` and
`visualizer_inline_cta_viewed` send only assignment properties, `tool` and `platform`, which
holds the August 29 rule that this tool's instrumentation excludes health-sensitive inputs.
The BMI appears only in on-screen copy, where the visitor supplied the inputs.

## Verification

Against the built static export (`web/out`, the artifact that ships), served locally.

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | clean |
| `npm run test:tools` | **232 passed, 0 failed** |
| `npm run build` | passed |
| `content-inventory --check` | PASS, 296 posts |
| `?vis_inline=inline` | wrapper `data-experiment-id=visualizer_inline_result_v1`, `variant=inline`, `forced=true`; inline card renders; control card absent |
| Inline headline | "Your BMI is 23.5. See what it leaves out." |
| Live reactivity | Moving the weight slider changed the headline 23.5 to 39.2, matching the page's own BMI readout |
| Destination | `go.gainframe.app` with `ct=web-body-visualizer`; control retains `af_ios_store_cpp` |
| `?vis_inline=control` | control card unchanged ("See your body breakdown."), tagged `visualizer_inline_result_v1` / `inline_v1_stable_assignment` / `control` |
| Natural load | Drew `control`, persisted it, rendered it, not forced |
| Forced preview after a saved arm | Rendered `inline` with `forced=true`, saved arm still `control` |
| Android (375px, Android UA) | No assignment; the email capture renders, as designed |
| Layout at 768px | Card 316px, button 162x48, no overflow |

**Not verified:** the inline card's layout below 640px with an iOS user agent. The browser
pane forces an Android user agent under 768px, and Android is excluded from the test by
design, so that path could not be exercised here. The only sub-640px rule is a
`width: 100%` button, and the card inherits the same `grid-area` and `min-width: 0` as the
existing card that already renders on iOS. **Worth a real iPhone check before trusting the
first days of mobile data.**

One test artifact worth recording: setting `input.value` directly and dispatching `input` does
not drive a React controlled input, which made the BMI look unreactive. Use the native value
setter (`Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set`) before
dispatching.

## Live confirmation

Checked against production after the deploy.

| Check | Result |
| --- | --- |
| New strings in the live bundle | `visualizer_inline_result_v1`, `inline_v1_stable_assignment`, both event names, the CTA content constant and `vis_inline` all present; `analysis_rollout_v2` still present for the unchanged placement |
| `?vis_inline=inline` on production | wrapper `variant=inline`, `forced=true`, headline "Your BMI is 23.5. See what it leaves out.", control card absent |
| `?vis_inline=control` on production | control card unchanged, tagged `visualizer_inline_result_v1` / `inline_v1_stable_assignment` / `control`, inline card absent |
| `/tools/body-visualizer/` | HTTP 200 |
| PostHog, first minutes | `visualizer_inline_cta_assigned` and `visualizer_inline_cta_viewed` arriving for both arms with correct `experiment_variant` and `experiment_forced` |

The first PostHog rows are mostly this QA pass, so they confirm the pipeline rather than
enrollment. Real per-arm volume needs a full day before it means anything.

## Read rules

- Require **14 days and 1,600 assigned visitors per arm**, the bar the September 15 visualizer
  test used. At roughly 375 eligible visitors a day the date gate is expected to bind first.
- Compare `inline` with `control` at p < .05 and at least 20% relative lift.
- Exclude `experiment_forced=true` rows and cross-arm identities.
- **Never pool `inline_v1_stable_assignment` with `app_screens_v3`.** They test different
  things and the earlier phase is closed.
- Report exposure per assigned visitor as a diagnostic and native arrivals separately. A click
  lift is not an install or revenue lift.
- Split iOS and desktop before any device conclusion; the pooled read is primary.

## Not done

- F4 (`dexa-scan-cost` retarget), F5 (AI-body-editor recovery) and F6 (scanning roundup) remain
  proposed and unapproved. Each needs a live SERP brief first.
- No content, metadata, `TODO_SEO.md` or indexing change. No new post.
- No other experiment allocation was touched. Improve vs Future keeps its December 4
  checkpoint, and the estimator and visualizer rollouts keep their December 9 reads.
