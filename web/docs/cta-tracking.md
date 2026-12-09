# CTA tracking: how to read App Store click data

Release: `15ef1dc9`, live **2026-10-06 13:16:11 UTC**, Worker version `a13c8ee5-e9eb-4dc6-a29e-72f9b83ea518`. See [execution receipt](../../seo-tools/content-audits/2026-10-06-execution.md).

## December 2, 2026: Body Visualizer inline-result test (`visualizer_inline_result_v1`)

Owner approval: `F3 visualizer test`, 2026-12-02. Release timestamp recorded in the
[execution receipt](../../seo-tools/content-audits/2026-12-02-execution.md).

**Question.** On the photo estimator, moving the ask into the result card and opening with the
visitor's own number beat a separate bridge card below the result, 40.00% against 12.87% on
assigned iOS visitors, and 40.18% against 17.69% among visitors recorded seeing a bridge at
all. The Body Visualizer carries roughly ten times the estimator's search traffic (44,830
clicks in the 28 days to November 29 against 4,213). Does the same placement change work there?

**What this is not.** The closed `app_screens_v3` four-way tested four different **offers**
(Deep Dive screenshot, front-and-side estimate, Future You preview) and every one lost to the
existing card. This test holds the offer constant and changes **placement and framing only**.
Do not read it as a retry of that test, and never pool the two phases.

**Arms** (phase `inline_v1_stable_assignment`, 50/50, saved in `localStorage` at first
assignment, the September 11 stable-assignment pattern):

| Arm | What the visitor sees | `cta_angle` / `cta_style` |
| --- | --- | --- |
| `control` | Today's conversion card below the figure, unchanged | analysis / bridge_card |
| `inline` | The ask inside the result panel: "Your BMI is 24.3. See what it leaves out." → **Analyze my photo**. The card steps aside | analysis / inline_result |

**Eligibility.** iOS and desktop, at the point the ask renders, which is
`mode === "height_weight"` with a computed BMI. Android keeps its email capture and is never
assigned. A forced `?visualizer_result_example=` screen preview opts out of this test entirely,
so the retired four-way's previews stay clean.

**Same destination in both arms.** Both send the visitor to `ANALYSIS_APP_STORE_PAGE` under
campaign `web-body-visualizer`. Only the `experiment_*` properties differ from before: the
card now reports `visualizer_inline_result_v1` in place of the deterministic
`analysis_rollout_v2` tag. The outbound placement (`atlas_v6_analysis_rollout_v2_analysis`)
and campaign attribution are set separately and are **unchanged**, so download attribution and
the custom product page are unaffected.

**Events.**

| Event | When |
| --- | --- |
| `visualizer_inline_cta_assigned` | Once per page, where the ask is about to render, before any exposure |
| `visualizer_inline_cta_viewed` | 40% of the ask visible, measured identically in both arms, once per page view |
| `web_download_clicked`, `outbound_app_store_click` | Carry the assignment: in `control` through the card's own `assignedExperiment`, in `inline` through the `data-experiment-*` wrapper |

`?vis_inline=control` and `?vis_inline=inline` force an arm on iOS or desktop. Both are
`experiment_forced=true`, never replace a saved assignment, and must be excluded from every
read.

**Assignment was not deduped at release (fixed 2026-12-02).** `BodyVisualizerCta` renders
behind `mode === "height_weight" && bmi !== null`, so leaving height/weight mode or clearing
an input unmounts it and resets the `inlineEnrolled` ref that was the only guard on the
assignment event. In the first seven hours the page took 403 page views and sent 974
`visualizer_inline_cta_assigned`, against 200 `visualizer_inline_cta_viewed` — about 4.9
assignments per eligible page view. This is the same remount defect the November 17 release
fixed for `tool_cta_assigned`, which it recorded at "about 4.5 per page view on
`/tools/body-visualizer/`"; a once-per-mount ref does not survive a component that unmounts.
The assignment event now takes a `claimOncePerPageView` claim, as the exposure event already
did. Verified in the browser: three clear-and-refill cycles inside one page view sent zero
assignments, and a new page-view id sent exactly one.

**Nothing in the decision data needs restating.** The arm comes from storage, so no visitor
changed sides, and the pre-registered read counts unique assigned visitors, not events. The
first-day split was `control` 93 and `inline` 96 people. Only raw event counts are inflated
before the fix, so never read `visualizer_inline_cta_assigned` as a count across
2026-12-02.

**Privacy.** No event carries BMI, height or weight. `visualizer_inline_cta_assigned` and
`visualizer_inline_cta_viewed` send only the assignment properties, `tool` and `platform`,
matching the August 29 rule that the visualizer's instrumentation excludes health-sensitive
inputs. The BMI appears only in on-screen copy, where the visitor supplied it.

**Pre-registered read.** Primary outcome: share of assigned, non-forced visitors with a
`visualizer_inline_result_v1` `web_download_clicked` after assignment. Read only after at
least 14 days and 1,600 assigned visitors per arm, the same bar the September 15 visualizer
test used. Compare `inline` with `control` at p < .05 and at least a 20% relative lift. Report
exposure per assigned visitor as a diagnostic and native arrivals separately: **a click lift is
not an install or revenue lift.** Split iOS and desktop before drawing a device conclusion,
since placement sensitivity may differ; the pooled read is primary.

At roughly 375 eligible visitors a day the 1,600-per-arm bar needs about nine days, so the
14-day gate is expected to bind first.

## December 8, 2026: desktop blog CTA tool handoff (v4)

Desktop visitors on the fixed 79-post cohort are now randomized 50/50 between
`sticky_control` and `tool_handoff_inline`, phase
`desktop_tool_handoff_v4_stable_assignment`. iOS and Android are unchanged and
keep the v3 phase label. Read desktop blog CTA events by `experiment_phase`;
do not pool them with v3. The challenger links to a web tool, so its
`blog_cta_experiment_clicked` is a tool click, not an App Store click. Tool
funnel events reached from it carry `assisted_placement=blog_cta` and
`assisted_rollout=blog_cta_tool_v1`. The primary metric is tool-result reached
per assigned visitor; the full contract is in
[`blog-cta-experiment.md`](./blog-cta-experiment.md).

## December 2, 2026: the blog CTA gap is PostHog-side, not a website defect

Diagnosis closed. **The website is sending all five blog CTA events correctly. PostHog
stopped recording three of them.** No code change was needed and none was made.

GA4 and PostHog receive every event from the same `track()` call, which has no per-event
routing, sampling or allowlist: it calls `window.gtag` and `window.posthog.capture`
unconditionally. GA4 therefore settles the question.

GA4 `eventCount`, website events, November 18 to December 1:

| Date | assigned | continued_reading | dismissed | viewed | clicked |
| --- | ---: | ---: | ---: | ---: | ---: |
| Nov 22 | 668 | 280 | 73 | 370 | 11 |
| Nov 23 | 644 | 277 | 58 | 373 | 13 |
| Nov 24 | 679 | 286 | 92 | 397 | 8 |
| Nov 25 | 633 | 250 | 75 | 347 | 10 |
| Nov 29 | 717 | 293 | 68 | 387 | 9 |
| Nov 30 | 721 | 268 | 69 | 390 | 14 |
| Dec 1 | 515 | 205 | 58 | 286 | 9 |

Unbroken across the November 25 boundary. PostHog's own `event_definitions` for the same
project report `last_seen_at` of **2026-11-25T02:39:12Z** for
`blog_cta_experiment_assigned`, 01:58:11Z for `_continued_reading` and 00:28:28Z for
`_dismissed`, while `_viewed` and `_clicked` are current.

Ruled out on the website side: `components/BlogArticleCta.tsx` and `lib/blog-cta.ts` clean and
unchanged since 2026-10-27; `app/blog/[slug]/page.tsx` clean since 2026-10-29; all five event
strings, all cohort slugs and every rollout marker present in the live bundle; clean console;
no per-event gating in `lib/analytics.ts`. `blog_cta_experiment_viewed` is emitted only by
`markMateriallyViewed`, which itself requires non-null `assignment` and `rollout`, so those
gates are demonstrably satisfied in production whenever `viewed` arrives.

**Cause found 2026-12-02: a transformation in this project drops them on purpose.**
`GainFrame volume policy (drop routine iOS diagnostics)`, hog function
`01a1ecd3-5b58-0000-566f-2c23441adbe6`, created 2026-11-18 and last updated
**2026-11-25T02:52:45Z**, is enabled and drops 20 event names. Five are blog CTA events:

- `blog_cta_experiment_assigned`
- `blog_cta_experiment_continued_reading`
- `blog_cta_experiment_dismissed`
- `blog_sticky_cta_viewed`
- `blog_sticky_cta_dismissed`

Its own comment records the reasoning: "2026-11-24 unused-event cut: no reader in code,
skills, saved insights or cohorts, or an exact duplicate of another event." That reasoning
does not hold for `blog_cta_experiment_assigned`, which is the registered denominator of the
blog CTA experiment (see `blog-cta-experiment.md`: "unique `blog_cta_experiment_clicked`
visitors divided by unique `blog_cta_experiment_assigned` visitors"). It is read by the
experiment contract rather than by a saved insight, so an insight-and-cohort sweep will not
see it.

This is not quota limiting. Quota limiting drops every event for the product; here two
siblings from the same `track()` call kept arriving at full volume throughout.

**Restored 2026-12-02T04:59:52Z, owner approved.** All five names were removed from the
transformation's drop list and from its `filters.events`, which is now 15 entries. The hog
drop line became `if (name == 'web_tool_completed') {`. The other fifteen rules are unchanged
and verified present: `Application Backgrounded`, `weekly_summary_refreshed`,
`operation_lifecycle`, `artifact_lifecycle`, `ai_media_upload_attempt`,
`gemini_request_attempt`, `survey_gated`, `perf_span`, `web_tool_completed`,
`onboarding_pose_setup_phase`, `day_verdict_shown`, `coach_dashboard_entry_shown`,
`leaderboard_placement_state`, `healthkit_recovery_read` and `$feature_flag_called`. The
`return null` count is unchanged at 10 and the transformation stays enabled. The pre-change
definition is backed up in this session's scratchpad as `transformation_backup_2026-12-02.json`.

**Confirmed arriving.** First restored rows landed about four minutes after the change, at
00:04 to 00:05 Eastern, the quietest hour of the day. Within ten minutes:
`blog_cta_experiment_assigned` 6 events from 6 people, `blog_cta_experiment_continued_reading`
4 from 3, `blog_sticky_cta_viewed` 2 from 2, alongside the never-dropped
`blog_cta_experiment_viewed` at 3.

The denominator is usable, not merely present: the assignment rows carry
`experiment_variant`, `platform` and `rollout`, split across
`editorial_inline`/`ios`/`initial_20`, `sticky_control`/`desktop`/`expansion_59` and
`sticky_control`/`android`/`initial_20`. That is the shape the registered read needs.

`blog_cta_experiment_dismissed` and `blog_sticky_cta_dismissed` had not appeared yet. Both run
about 68 a day, roughly 2.8 an hour, and both need a visitor to actually close the dock, so
nothing should be read into their absence over a ten-minute midnight window. Check them on the
first full day.

**Dismissals confirmed 2026-12-02 (checked 14:01 UTC, about 9 hours after the restore):**
`blog_cta_experiment_dismissed` 29 events from 27 people and `blog_sticky_cta_dismissed` 29
from 27, latest 13:25 UTC; all five restored events are now arriving in PostHog.

**Billing checked before the change, and it is comfortable.** The GainFrame organization has
an active subscription with a usage limit of **2,672,576** events against projected period
usage of **1,112,145** (period 2026-11-26 to 2026-12-26), so 42% of the limit with 1.56M
events of headroom. Measured from GA4, which received all five throughout:

| Event | Per day | Per month |
| --- | ---: | ---: |
| `blog_cta_experiment_assigned` | 646 | 19,367 |
| `blog_cta_experiment_continued_reading` | 251 | 7,517 |
| `blog_sticky_cta_viewed` | 206 | 6,180 |
| `blog_cta_experiment_dismissed` | 68 | 2,053 |
| `blog_sticky_cta_dismissed` | 68 | 2,053 |
| **All five** | **1,239** | **37,170** |

That takes projected usage to 1,149,315, still **43% of the limit**, and the monthly overage
from $5.61 to $7.47: **$1.86 a month**. The headroom is 42 times the restore.

**This is not a 1M hard cliff.** An earlier note in this file framed roughly 1.12M monthly
events as being over a 1M free tier. The free tier is the first pricing tier inside a paid
plan, not a wall; events past it bill at $0.00005 and nothing is dropped until 2,672,576.

**Reading the gap.** November 25 to December 2 has no PostHog rows for these five. Take
assignment, continued-reading and dismissal counts for that window from **GA4**, which has
them in full. PostHog is authoritative again from the restore timestamp above, so do not
compare PostHog counts across 2026-12-02T04:59:52Z.

**Before dropping any event in future, check the experiment contracts in this file and in
`blog-cta-experiment.md`, not only saved insights and cohorts.** An experiment denominator
has no dashboard of its own until someone reads it.

**Reading rule.** For November 25 onward, take blog CTA assignment, continued-reading and
dismissal counts from **GA4**, not PostHog. The denominator is intact for the whole period, so
no blog CTA decision is actually blocked. PostHog remains correct for `viewed` and `clicked`.
Whenever a PostHog event series drops to exactly zero while sibling events from the same
`track()` call continue, check GA4 for the same event name before looking for a website bug.

**The desktop sticky CTA is not broken.** Checked 2026-12-02 on three cohort articles at
1024x768, 1440x900 and 1280x720: each renders `data-blog-cta-placement="sticky"` with
`data-experiment-variant="sticky_control"`. 1280x720 is the aspect ratio of the October 27
width-percentage defect, so that repair is verified in production rather than merely present
in the bundle.

When probing the blog CTA in a browser, query **`[data-blog-cta-slug]`**, which is set whether
or not an assignment exists. `[data-experiment-variant]` is `undefined` when `assignment` is
null, and the card's own class names are CSS-module hashed, so neither is a reliable presence
check. Wait for layout before scrolling and assert the resulting `window.scrollY`: a
`scrollTo` issued too early silently clamps to 0 and looks like a missing card.

**Do not "fix" `body_visualizer_bridge_viewed`.** Its 1.68 events per person is by design: four
distinct surfaces, each already deduplicated to about one per person per tab session
(`main_cta` 1.14, `walkthrough` 1.04, `result_cta` 1.01, `video` 1.02). Collapsing it would
delete the ability to tell which bridge surface was seen, and would not be waste reduction.

## November 24, 2026: two tests closed, the winning estimator arm shipped

Owner approval: `Ship F1-F3`, November 24, after the
[November 24 review](../../seo-tools/content-audits/2026-11-24.md). Release timestamp
recorded in the [execution receipt](../../seo-tools/content-audits/2026-11-24-execution.md).

### Body Visualizer four-offer test: stopped, control restored

`visualizer_result_example / app_screens_v3` is closed. At the 24-hour mature read on
November 24, with roughly 750 assigned visitors per arm, control led every treatment:

| Offer | Store clickers / assigned | Rate | vs control |
| --- | --- | ---: | --- |
| `control` | 88/722 | 12.19% | — |
| `score_example` | 52/788 | 6.60% | p = 1.8e-04 |
| `front_side` | 20/710 | 2.82% | p = 1.9e-11 |
| `future_you` | 14/776 | 1.80% | p = 1.6e-15 |

This stops the test **before** its November 30 date gate. The reason is the cost of
running it, not the arrival of the gate: the treatments held about 75% of eligible slider
traffic at an average 3.74% against control's 12.19%, roughly **24 Store clicks a day**.
A stopping rule exists to prevent acting on noise; three treatments losing by 85% to 576%
relative at that sample are not noise. Record this as an early stop for futility, and do
not describe any treatment as untested at its registered sample.

Eligible iOS and desktop slider traffic returns to the `analysis_rollout_v2` experience
described below. `lib/visualizer-screen-test.ts` no longer enrols anyone, draws a
placement or writes an assignment, and the slider no longer signals adjustment to the CTA
hook. `?visualizer_result_example=<arm>` still previews each offer screen and stays
`experiment_forced=true`.

### Future You button placement: folded into the decision

`future_you_placement_v1` is closed with its parent arm. It compared button positions
inside `future_you`, which converted at 1.80% against control's 12.19%, so no placement
of it could beat control. Its finding stands on its own and is worth carrying elsewhere:

| Placement | Button visible / assigned | Store clickers / mature |
| --- | --- | --- |
| `above_image` | 366/366 (100.0%) | 10/314 (3.18%) |
| `below_image` | 183/368 (49.7%) | 4/308 (1.30%) |

Putting the anchor above the image doubled button reach, from 49.7% to 100% qualified
visibility. The click difference was directional only (p = .11). Treat the **visibility**
result as reliable and the click result as unpowered. `?future_you_button=<position>`
still previews both positions on a forced `future_you` card.

`body_visualizer_button_viewed` now fires only for forced previews, so its production
volume goes to zero. Do not read it as a regression.

### Body Fat From Photo: `analysis` shipped to all eligible iOS

`body_fat_result_cta_v1` moves from the randomized phase
**`fold_v1_stable_assignment`** to the deterministic rollout phase
**`inline_result_rollout_v1`**. Every eligible iOS visitor with a real result now gets the
ask inside the result card.

| Arm | Clickers / assigned | Rate | Exposed-only rate | Keyed clicks → arrivals |
| --- | --- | ---: | ---: | --- |
| `analysis` | 88/220 | **40.00%** | 40.18% | 97 → 9 |
| `goal` | 42/218 | 19.27% | 19.53% | 43 → 9 |
| `sticky` | 33/227 | 14.54% | 14.54% | 36 → 3 |
| `control` | 26/202 | 12.87% | 17.69% | 31 → 3 |

`analysis` against `control` is z = 6.27, p = 3.6e-10, +211% relative, which clears the
registered adjusted threshold of .0167 and the 20% relative-lift floor. It also survives
the sensitivity that matters: conditioning on visitors who were recorded seeing a bridge
at all, it still leads 40.18% to 17.69% (z = 4.56, p = 5e-6). Part of the gap is reach,
because control's ask sits below the fold and was seen by only 147 of 202 assigned
visitors, but reach is not the whole effect.

**This departs from the registered stopping rule, deliberately.** The contract required
14 days *and* 400 assigned visitors per arm. The 14-day gate completed November 25;
enrolment was 202 to 227 per arm, roughly half, and 400 per arm would have arrived about
December 5. The remaining enrolment would have bought precision that a 3.1-fold effect
does not need. Anyone reporting this result must state the enrolment shortfall alongside
it.

**Limits to carry forward.** Native arrivals are directional only: 9/220 assigned for
`analysis` against 3/202 for control, p = .11. Per assigned visitor `goal` matched
`analysis` on arrivals (4.13% against 4.09%) from fewer than half the clicks, so `goal`
drew fewer but better-converting clickers; that question is unresolved and a future test
could revisit it. **No install, subscription or revenue lift is established.** Zero
assigned visitors in any arm triggered an email report send on the tool path.

Nothing is read from or written to storage by the rollout, so the historical four-arm
assignments stay intact and a returning visitor is never mistaken for a new enrolment.
`?bf_cta=<arm>` still forces any of the four arms on non-Android platforms and stays
`experiment_forced=true`.

### How to read the data across this release

Do not pool `fold_v1_stable_assignment` with `inline_result_rollout_v1`, and do not pool
`app_screens_v3` with `analysis_rollout_v2`. The randomized phases answer what to ship;
the rollout phases measure the shipped experience. A before-and-after comparison across
this release is not a randomized result, because traffic mix, season and the November 10
core update all move independently.

## November 18, 2026: Future You button placement (CLOSED 2026-11-24)

Only iOS slider users assigned to Future You in `visualizer_result_example/app_screens_v3`
enter the 50/50 placement test. The parent offer stays saved. A separate draw persists
`below_image` (original) or `above_image` per browser. Both use the same Future You
image, caption, headline, body, button and analysis App Store destination.

`paired_cta_assigned`, `body_visualizer_button_viewed` and the keyed
`web_download_clicked` carry `button_placement_phase=future_you_placement_v1` and
`button_placement`. A button view requires at least 50% of the actual anchor on
screen for one continuous second with the document visible. It fires once per
placement per page view. A fast tap still counts as a click. The historical
`tool_cta_viewed` observes the card and is unsuitable for measuring button reach.

The [placement report](../../analytics/posthog/future-you-placement.sql) counts
unique assigned visitors and button viewers. Its primary outcome is an ordered
Store click within 24 hours per assigned visitor with a full day of follow-up.
Keep the placement arms separate from pre-release Future You traffic. The parent
four-offer report pools the two Future You positions after release.

On the Body Visualizer, `?future_you_button=below_image` and
`?future_you_button=above_image` force the respective preview. Both are tagged
`experiment_forced=true` and leave saved assignments intact.

## November 17, 2026: fewer repeated and duplicate events, LIVE

Shipped in `3f9101dc`, 2026-11-17 22:17 Eastern, and verified live on 2026-11-24: across
the November 18 boundary `tool_funnel_viewed` fell 2,836 to 43 a day,
`body_visualizer_result_shown` 1,462 to 2, `$pageleave` 2,979 to 34, and
`tool_cta_assigned` 5,143 to 1,863, which is the expected deduplication rather than a
traffic loss. The small residuals are stale tabs still running the previous bundle;
exclude the boundary days from any raw-count comparison. The
site sent about 1.33M events a month to PostHog against a 1M free tier. These
changes remove repeats and duplicates. Event names and properties are unchanged
except where an event is removed. `track` feeds GA4 and PostHog, so GA4 sees
the same changes; `$pageleave` is PostHog only.

| Event | Change | How to read it now |
|---|---|---|
| `tool_cta_assigned`, `tool_cta_viewed` | At most once per page view for each exposure (tool, placement, experiment, phase, variant, forced; views also by platform). Before, a card that remounted sent them again: about 4.5 per page view on `/tools/body-visualizer/`. | Unique-visitor reads are unchanged. Raw event counts drop at the release; do not compare counts across it. |
| `$pageleave` | No longer captured. `$pageview` is unchanged. | PostHog session duration, bounce rate and scroll depth lose their page-leave input; do not compare them across the release. |
| `body_visualizer_bridge_viewed` | At most once per browser tab session for each `element` and `bridge_version`. Before, once per page load. | Count unique visitors. A reload or a return visit in the same tab sends no second event. |
| `tool_funnel_viewed` | Removed. | `$pageview` filtered by `properties.$pathname` for the tool path (below). |
| `body_visualizer_result_shown` | Removed. | `tool_funnel_result_shown` with `tool = 'body_visualizer'`. It carries the same `unit` and `reference_sex`. |
| `web_download_qr_shown` | Unchanged. | Each displayed QR encodes its own `web_click_id`, and the app reports that ID back. Dropping an impression would leave a scan with no matching web event. |

Tool page views replace `tool_funnel_viewed`:

```sql
SELECT properties.$pathname AS path, count(DISTINCT person_id) AS viewers
FROM events
WHERE event = '$pageview'
  AND properties.$host IN ('gainframe.app', 'www.gainframe.app')
  AND properties.$pathname = '/tools/body-visualizer/'
  AND timestamp > now() - INTERVAL 7 DAY
GROUP BY path
```

The path is `/tools/<tool id with hyphens>/`, with three exceptions:
`body_fat_calculator` is `/tools/body-fat-estimator/`, `bf_from_photo` is
`/tools/body-fat-from-photo/`, and `body_measurements` is
`/tools/body-measurements-calculator/`.

Three limits of the replacement:

- `body_shape_compare` is the measurements mode of `/tools/body-visualizer/`
  and has no page view of its own. A direct arrival is a `$pageview` on that
  path with `mode=measurements` in `$current_url`. A switch to the mode inside
  the page is no longer recorded; `tool_funnel_started` with
  `tool = 'body_shape_compare'` is its first recorded step.
- `$pageview` does not carry `tool`, `input_mode` or the `assisted_*` article
  fields. For article-assisted arrivals read `article_next_step_clicked` (it
  carries `destination_path`); the later funnel steps still carry `assisted_*`.
- `$pageview` counts every visitor on the path. `tool_funnel_viewed` fired only
  after the tool client mounted, so small differences from older numbers are
  expected. Do not compare view counts across the release.

## Body Fat From Photo result CTA test (`body_fat_result_cta_v1`), CLOSED 2026-11-24

The randomized phase below ran November 11 to November 24 and chose `analysis`. See the
November 24 section above for the result and the rollout phase.

Branch `bf-result-cta-test`. Not live until merged; record the release timestamp
here when it ships.

**Question.** On iOS, the analysis ask sits below the fold after a scan: the
result renders mid-page under the hero, and the result card alone fills a phone
screen. Does moving the ask onto the first screen raise Store click-through?

**Eligibility.** Real results on iOS only. Android keeps the email form; desktop
keeps today's bridge with its QR handoff. The local sample result never draws a
random arm. `?bf_cta=<arm>` forces an arm on any non-Android platform and is
always `experiment_forced=true`; exclude forced rows.

**Arms** (phase `fold_v1_stable_assignment`, 25% each, saved in localStorage at
first assignment, the September 11 stable-assignment pattern):

| Arm | What the visitor sees | `cta_angle` / `cta_style` |
|---|---|---|
| `control` | Today's result card, then the analysis bridge | analysis / bridge_card |
| `analysis` | Compact result card with the ask inside: "~22% today. See what’s behind it." → **Analyze my physique**. Bridge top card hidden | analysis / inline_result |
| `goal` | Compact result card with the visitor's own photo beside a locked, blurred "goal" tile → **Preview my goal physique**. Bridge top card hidden | future / inline_result |
| `sticky` | Today's layout plus a dismissible bottom bar, hidden while the bridge button is on screen | analysis / bridge_card_sticky_bar |

Every arm scrolls the result card to the top of the screen, so the comparison is
between offers, not scroll positions. All arms link to the approved analysis
Store page (`ANALYSIS_APP_STORE_PAGE`), so the destination is constant; note
that the `goal` arm therefore lands on analysis creative.

**Events.** `body_fat_result_cta_assigned` fires once per page at the first real
result. Assignment properties ride on `body_fat_bridge_viewed`,
`body_fat_bridge_cta_clicked` (new elements `inline_cta`, `sticky_cta`) and, via
the `data-experiment-*` wrapper, on `web_download_clicked` and
`outbound_app_store_click`.

**Pre-registered read.** Primary outcome: share of assigned, non-forced iOS
visitors with a `body_fat_result_cta_v1` `web_download_clicked` after
assignment. Read only after at least 14 days and 400 assigned visitors per arm.
Each treatment is compared with `control` at adjusted p < .0167 and at least 20%
relative lift. Report exposure (`body_fat_bridge_viewed`) and email-report sends
per assigned visitor as diagnostics, and native arrivals separately: a click
lift is not an install or revenue lift. At current volume (1,687 iOS people with
a result, Oct 14–Nov 10) the minimum takes about four weeks; small differences
will not be detectable.

## October 6, 2026: Body Visualizer analysis rollout

Owner approval: `All`, October 6. Eligible iOS and desktop visitors now receive
Personal analysis: **See your body breakdown.** / **Body fat + muscle in the app.** /
**Analyze my photo**. The experiment ID remains `body_visualizer_cta_v1`;
`four_treatments_v1` closed and deterministic `analysis_rollout_v2` began at
**2026-10-06T13:16:11.009384Z**. See the [execution receipt](../../seo-tools/content-audits/2026-10-06-execution.md)
for that exact timestamp and revision.

The frozen decision snapshot is [visualizer.json](../../analytics/raw/2026-10-06/seo-cycle/visualizer.json),
collected October 6 at 12:04:08 UTC after 20.69 days. Mature 24-hour clickers:
Analysis 286/2,032 (14.07%), Direct 47/2,196 (2.14%), Progress 128/2,164 (5.91%),
Future 66/2,114 (3.12%). All arms exceeded 1,600 mature viewers and 14 days.
Analysis versus Direct passed the registered adjusted comparison; SRM p=.0806.
Excluding all-event crossovers leaves Analysis 286/2,032 versus Direct 47/2,195.
This establishes a web-click decision. Sparse exact native arrivals do not
establish install or paid-conversion lift.

The rollout ignores old visualizer assignment storage without deleting it.
Android remains outside this experiment with its existing email form and
`atlas_v6_android` placement. Shared Improve/Future assignment is unchanged.
Explicit `bv_cta` overrides remain forced and excluded; local preview defaults
to Analysis and is also forced. Historical four-treatment reports must stay
filtered to v1; use the frozen snapshot for this decision, not a later rerun of
its helper against `now()`. Old open tabs can still emit v1 events after release.

Campaign remains `web-body-visualizer`. Both direct and desktop QR paths use
`atlas_v6_analysis_rollout_v2_analysis`; QR companion-link suffixes and unique
click keys retain their existing meanings. QR visibility is not a scan or click.
Keep current assignment/view/click events and material-exposure rules, segment
by platform, and never pool the deterministic rollout with the randomized test.
Review first complete 7/14 days for exposure, clicks, exceptions, QR visibility
and exact native joins separately. Do not interpret before/after rates causally.

## September 29, 2026: approved device rollout

The owner approved all September 29 proposals. At this release the randomized
`sticky_vs_editorial_inline_v2_stable_assignment` phase ends. The new phase is
`ios_inline_desktop_sticky_v3_rollout`: iOS receives editorial inline; desktop
receives sticky control. Android preserves its saved v2 random assignment and
allocation because it was outside the App Store decision population. Its storage
key remains the v2 key deliberately. QA overrides remain forced and separate
from shared tool overrides. The fixed 79-post cohort, treatment copy, destination
and material-exposure definition remain intact.

The completed-day read through September 28 showed 65/3,656 inline assigned
clickers versus 33/3,631 sticky (1.78% versus 0.91%). The pooled registered gates
passed. The device split was exploratory: iOS 61/2,525 versus 20/2,485; desktop
4/1,131 versus 13/1,146. This rollout is an owner-approved product decision,
not a separately powered device-level causal result or proof of install lift.

Visual QA found the existing desktop dock offset beyond the viewport: a later
reading-style rule removed its translateX centering while leaving left:50%.
The dock now uses left/right insets and automatic margins, so positioning does
not depend on a transform. Annotate this rendering repair alongside the phase
boundary; do not compare post-repair desktop rates causally against old control.

Continue the existing event names with the new phase. Report assignments,
material exposures, App Store link clicks, continued reading, exceptions and
exact native arrivals separately by device. QR visibility is not a scan or click.
Do not pool old and new phases or call the deterministic rollout an A/B test.
Review the first complete 7 and 14 days after the verified deployment. Preserve
Body Visualizer and Improve/Future allocations and clocks.

Release timestamp and exact Git/Workers revision: see
[September 29 execution receipt](../../seo-tools/content-audits/2026-09-29-execution.md).



## September 16, 2026: routing and QR attribution repair

The photo body-fat estimator, physique rater, and measurement transformation
route now omit the unapproved physique custom product page ID. Existing campaign
labels are retained; the destination is the default App Store listing. Apple
reported `PREPARE_FOR_SUBMISSION` in the September 16 audit. A campaign name
containing `cpp` does not establish delivery of approved custom creative.
`directAppStoreUrl` retains `pt`, `ct`, and `mt` even without a CPP ID.

Desktop QR codes keep the ID generated for their encoded URL. A separate
`web_download_qr_shown` event records that payload once at 50% QR-container
visibility, including its nonempty `web_click_id`, CTA and enclosing experiment
context. It records **visibility only**. Do not count it as a click, scan, install,
or an eligible experiment exposure; existing assignment, view and click
metrics retain their definitions. A desktop link click generates its own click
ID in the delegated click tracker. Join QR visibility and direct clicks to
`web_attribution_resolved` separately, using the exact key rather than sums of
unmatched events. Deployment begins this QR evidence series; historical scans
cannot be reconstructed.

The generated direct and QR payloads passed a Swift contract check against the
actual iOS `WebAttributionPayload` parser on September 16: `deep_link_sub3` maps
the CTA and `deep_link_sub6` maps the click key into analytics and RevenueCat
subscriber attributes. Both AppsFlyer UDL and conversion callbacks call the
resolver. The app persists first-touch attribution under
`web_attribution_first_touch_v1` and ignores later touches. Returning users can
therefore produce website clicks without a new app-arrival event.

These checks establish the link/parser contract. They do **not** verify
AppsFlyer delivery through a fresh App Store install. A physical-device fresh
install with a matching production key remains unverified; do not attribute
installs, subscriptions or a winning CTA arm from this repair alone. No iOS
code, pricing, CTA copy, allocation or eligibility change is included.

## Historical September 11 stable-assignment phases (blog superseded September 29)

Tool phase: **`improve_vs_future_v4_stable_assignment`**, Improve/Future 50/50.
Blog phase: **`sticky_vs_editorial_inline_v2_stable_assignment`**, sticky/inline 50/50
on the same fixed 79-post cohort. This section supersedes phase IDs below.
The deployment timestamp, once verified, starts both clean measurement clocks.

Assignments resolve on mount. The saved current-phase choice is authoritative
on subsequent pages, and new choices persist immediately. Storage keys include
the phase, so contaminated-phase choices are not imported. Analytics starts on
page load; early events queue only while providers initialize. Unavailable browser
storage retains a page-lifetime fallback; monitor residual cross-page crossover.

`tool_cta_assigned` records an eligible activated tool-card visitor before visibility.
`blog_cta_experiment_assigned` records an eligible article visitor before material
exposure. Both carry the same phase/variant/forced/platform context as the matching
view and click events. Count unique people per arm, exclude forced and Android
observations, and require assignment → exposure → click ordering when comparing
exposed-reader CTR. Also report clicks per assigned visitor and exposure reach;
placement-dependent material exposure is not randomized assignment.

Preserve the registered minimums: tools 4,600 exposed viewers/arm plus two complete
weeks; blog 1,500 exposed viewers/arm plus 10–14 complete days. Neither old phase can
supply the new phase's sample. These remain conservative minimums for the original
exposed-visitor metric, not a power guarantee for the new assignment-based metric.
No rollout winner may be inferred from exposed CTR alone if assignment/reach or
attribution checks fail. Keep visual treatments fixed while collecting.

The daily scheduled tool report reads only the active phase and production iOS/
desktop observations. Historical experiments below remain descriptive records.


How download CTAs are instrumented, and the two traps that make naive reads wrong.
Written 2026-07-29 after a false alarm (see "Worked example" at the bottom).

## The three events

| Event | Fired when | Where |
|---|---|---|
| `outbound_app_store_click` | Any click on an `apps.apple.com` anchor | `AppStoreClickTracker` — site-wide delegated capture-phase listener |
| `cta_platform_alternative_click` | An **Android** user clicks a download CTA | `PlatformDownloadLink` — routes them to `/tools/body-fat-from-photo/` instead |
| `web_download_clicked` | A GainFrame App Store/OneLink click, with a unique click ID and page-level attribution | `AppStoreClickTracker` — site-wide delegated capture-phase listener |

Every Apple download click also carries `cta_card_name` as a readable placement
description. Rendered contextual cards and older per-article authored cards add
`cta_card_headline`, `cta_card_label`, `cta_button_text`, `cta_action_text`,
`cta_card_image_url`, and available blog placement context. The PostHog Slack
destination uses these fields so an alert identifies the visible card and copy
instead of showing only an internal CTA token.

## Normalized web-tool funnel

The detailed per-tool events remain intact. A second, typed layer makes the
same steps comparable across every major interactive tool. The view step is the
`$pageview` on the tool path; `tool_funnel_viewed` was removed on November 17,
2026 (see the section at the top for the query and its limits).

| Event | Meaning | Required properties |
|---|---|---|
| `$pageview` on the tool path | The tool page was opened | `$pathname` |
| `tool_funnel_started` | First valid upload or calculator interaction | `tool`, `funnel_step=started`, `start_trigger` where available |
| `tool_funnel_result_shown` | A usable result was produced | `tool`, `funnel_step=result_shown`, `result_type` where available |
| `tool_funnel_cta_clicked` | The result CTA was used (App Store link or Android email submit) | `tool`, `funnel_step=cta_clicked`, `placement`, `platform`, `cta_action` for Android, experiment fields when eligible |

Use unique visitors for cross-tool conversion rates. Legacy calculators only
expose a completion event in some paths, so their `started` event may carry
`start_trigger=completion_fallback`; this preserves funnel completeness without
pretending the exact first control is known.

Early lifecycle events are held in a bounded, in-memory queue while GA4 and
PostHog initialize. Each provider receives them once it is ready. The queue is
not persisted in browser storage.

## Historical phase: Improve vs Future (September 9–11, 2026)

`tool_result_cta_v1` assigns each browser one stable result-CTA angle. The
current readout phase is `improve_vs_future_v3`. On September 9, 2026, the owner
retired Track after the descriptive 5/639 (0.78%) review. This is an owner-directed
allocation change, not a statistical winner or a completed test. Do not pool this
phase with `expanded_result_cards_v2` or earlier phases.

| Variant | Angle | Primary action |
|---|---|---|
| `improve` (A) | Diagnose the weakest area | Show my 12-muscle breakdown |
| `future` (C) | Turn the result into a target | Preview my future physique |

Before analytics consent, the assignment stays in memory for the current page
and no experiment storage is read or written. After consent is granted, that
same assignment is stored under `gainframe:experiment:tool_result_cta_v1` so a
returning visitor does not see the message change; it does not identify the
visitor. QA can force a presentation with
`?gf_cta_variant=improve|future`; those events carry
`experiment_forced=true` and are excluded from reporting.

The same assignment now applies to successful result cards for the physique
rater, body-fat-from-photo estimator, ab analyzer, six-pack timeline, BMI body
visualizer, body-fat visualizer, AI transformation, body-measurement preview,
private progress-photo compare, recomp reality checker, and the measurement
body-shape compare mode. Layout, artwork, placement, destination, button style,
and assignment remain fixed. Only the message angle changes. Android is
excluded from the experiment readout because its primary action is email
capture rather than an App Store click.

New assignments split **50/50 between Improve and Future**. Existing valid saved
assignments remain eligible; a saved `track` value is rejected and replaced by
one of the two active variants at the next consented assignment. A retired
`gf_cta_variant=track` override is ignored and cannot render Track. Track copy
is removed from every participating result card, and the scheduled report
reads only this new phase and its two active variants.

The September 9 audit's consent-restoration crossover and attribution defects
remain open. This allocation change does not repair them or make the new phase
clean. Require a verified assignment repair before a causal winner decision;
retain at least 4,600 eligible unique viewers per arm and two complete weeks
as conservative minimums. A repair must establish its own clean phase. No
blog CTA, CPP destination, tool layout, or remaining variant copy changes here.

### Historical pre-registered plan: expanded_result_cards_v2 (retired)

**Observation:** the shared tool dock recorded a 3.33% unique viewer-to-clicker
rate in the settled Aug 18–24 baseline.

**Hypothesis:** because visitors have just received a one-time snapshot and
GainFrame's clearest differentiated value is turning snapshots into trends,
the **Track** angle will increase eligible result-card click-through rate by at
least 40% relative to Improve and Future. It should do so across multiple tools
without reducing tool completion or increasing dismissals.

- **Primary metric:** unique `tool_cta_clicked` visitors divided by unique
  `tool_cta_viewed` visitors, filtered to
  `experiment_phase=expanded_result_cards_v2`, non-forced assignments, and
  iOS/desktop.
- **Secondary metrics:** result-to-CTA conversion from
  `tool_funnel_result_shown`; consented `web_download_clicked`; attributable
  install, trial, and purchase rate; and results split by tool and platform.
- **Guardrails:** `tool_cta_dismissed` rate, tool start-to-result completion,
  client error/rate-limit events, and Android email-submit rate. Investigate
  any statistically credible relative degradation of 10% or more before
  promoting a winner.
- **Sample commitment:** collect at least **4,600 eligible unique viewers per
  variant** and at least **two complete weeks**. This is approximately 80%
  power to detect a 40% relative lift from 3.33% to 4.66%, using a
  Bonferroni-adjusted two-sided alpha of 0.0167 for three pairwise comparisons.
  Do not stop on the daily directional leader. If the threshold is not reached
  after 12 full weeks, record the test as inconclusive and redesign it.
- **Decision rule:** promote an angle only when its adjusted pairwise interval
  clears no difference, the effect is practically meaningful, and no guardrail
  is breached. Otherwise retain the existing per-tool result copy and record
  the angle test as inconclusive.

Use unique `tool_cta_clicked` / unique `tool_cta_viewed` as the primary CTR.
Both events carry `experiment_id`, `experiment_variant`, `cta_angle`, `tool`,
`placement`, and `platform`. Consented `web_download_clicked` and
`outbound_app_store_click` events inherit the experiment fields from the CTA
container, preserving the downstream App Store and install analysis.

Result cards use the compact sticky treatment after a scan or tool interaction.
Static tools set `activation="tool_completed"`, preventing the dock from
appearing before the visitor uses the tool.

GainFrame is an **iOS-only** app. `PlatformDownloadLink` detects Android and swaps the
destination to the web body-fat tool, because an Android user cannot install from an App
Store listing. That anchor is not an `apps.apple.com` URL, so it never reaches
`AppStoreClickTracker`.

## Rule 1 — never read `outbound_app_store_click` alone as CTA health

Android is roughly **a third of homepage CTA volume**. Reading only
`outbound_app_store_click` understates total CTA engagement, and any change to platform
routing looks like a cliff.

Do this instead — sum both events:

```sql
SELECT toDate(timestamp) AS d,
       countIf(event = 'outbound_app_store_click')       AS appstore,
       countIf(event = 'cta_platform_alternative_click') AS android_alt,
       count()                                           AS total_cta
FROM events
WHERE event IN ('outbound_app_store_click', 'cta_platform_alternative_click')
  AND timestamp >= now() - INTERVAL 30 DAY
GROUP BY d ORDER BY d
```

Or split by platform, which also tells you *why* a number moved:

```sql
SELECT toDate(timestamp) AS d, properties.$os AS os, count() AS n
FROM events
WHERE event IN ('outbound_app_store_click', 'cta_platform_alternative_click')
  AND timestamp >= now() - INTERVAL 30 DAY
GROUP BY d, os ORDER BY d, n DESC
```

An iOS-only view is the right denominator for "did the App Store CTA get worse":
filter `properties.$os = 'iOS'`. Mixing platforms hides mix shift.

## Rule 2 — campaign is placement-level, not page-level

Every rendered destination starts as the direct App Store URL. After optional analytics
consent, `AppStoreClickTracker` turns the click into the branded AppsFlyer OneLink and
uses a campaign value in this order:

1. **Component-declared (preferred).** `PlatformDownloadLink` and `DownloadQr` expose a
   `data-cta-campaign` value, so the homepage can distinguish `web-home-hero`,
   `web-home-nav`, `web-home-qr`, and `web-home-closing`; blog CTAs can use
   `web-blog-<intent>`, `web-blog-qr`, `web-blog-nav`, and `web-blog-index`.
2. **Path fallback.** Plain App Store anchors in static blog bodies use
   `campaignForPath(pathname)` — `web-home`, `web-blog`, `web-bftool`, and friends
   (see `web/lib/site.ts`).

The same value is sent in `web_download_clicked` and the OneLink `ct` field, so consented
PostHog and AppsFlyer analysis agree. Pending or denied visitors normally have no campaign
token.

The only exception is an explicitly configured App Store Custom Product Page. Those links
must retain the aggregate Apple routing tuple (`pt`, `ct`, `mt`, and `ppid`) even before
analytics consent so the visitor reaches the intended store creative. This tuple contains
no click ID, session ID, referrer, or other per-person payload. The default listing and all
unrelated CTAs keep their clean App Store URL. A consented Custom Product Page click uses
AppsFlyer's dedicated `af_ios_store_cpp` field and the same `ct`; the delegated tracker
preserves both instead of rebuilding a default-listing link.

> **Historical gap:** before 2026-07-29 the tracker always recomputed
> `campaignForPath(pathname)` and ignored the declared token. Every homepage CTA reported
> `ct = 'web-home'` in PostHog while ASC saw four distinct tokens, and `web-home-hero` and
> its siblings appeared nowhere in PostHog. **Any `ct` analysis spanning dates before
> 2026-07-29 is page-level only** — do not compare pre-fix `web-home` against post-fix
> `web-home-hero` as if they were the same series.
>
> Expect these PostHog series to step at the fix date, with no behaviour change behind it:
> `web-home` → splits into `web-home-{hero,nav,qr,closing}`; `web-blog` → splits into
> `web-blog-{<intent>,index,index-qr,nav,qr}`; `web-nav` shrinks, because blog nav CTAs
> now correctly report the `web-blog-nav` they always sent to ASC. To trend across the
> boundary, group on a prefix (`splitByChar('-', ct)` first three segments) rather than
> the exact token.

## Rule 3 — the dedup is per source + placement, per day

`trackOncePerDay` keys on `` `${source}:${ctaContent}` `` in localStorage. One user clicking
the same CTA twice in a day counts once; the hero and the closing CTA count separately
because their `data-cta-content` differs. Counts are therefore closer to *unique daily
clickers per placement* than raw clicks — fine for trends, wrong for "how many taps".

## Worked example: the 2026-07-25 false alarm

`ct=web-home` fell 34/day → 10/day on 7/25. It read as a broken homepage CTA. It was not.

What actually happened: the 7/21 landing-page rewrite (`aee5c65`) sat undeployed until the
Worker routing fix (`2a77529`) shipped it on **7/25**, and `PlatformDownloadLink` followed on
7/26 (`16b1520`). Once Android traffic moved to `cta_platform_alternative_click`:

| Metric (7/18–24 → 7/26–28) | Pre/day | Post/day | Change |
|---|---|---|---|
| iOS App Store clicks | 16.3 | 10.0 | −38.6% |
| Android CTA clicks | 10.9 | 22.0 | +102.6% |
| **Total CTA clicks** | **32.4** | **34.3** | **+5.9%** |
| Homepage sessions (GA4) | 95.3 | 68.3 | −28.3% |
| **Total CTA CTR** | **34.0%** | **50.2%** | **+47.6% rel** |

Total engagement was **up** on 28% less traffic. The old number was inflated by ~11
Android clicks/day bouncing off a listing they could never install from, and those users
take the web-tool offer at roughly double the rate.

Cost of the mistake: a "highest ROI, fix this first" recommendation in the 2026-07-29 MRR
audit that pointed at a healthy component. Both rules above exist to prevent a repeat.

## Website → install → subscription attribution

After a visitor grants optional analytics consent, GainFrame App Store
destinations are rewritten at click time to the branded AppsFlyer OneLink
template `https://go.gainframe.app/WufP`. Pending or denied visitors keep the
direct App Store destination; the site does not create an AppsFlyer payload,
persist ad click IDs, or emit `web_download_clicked` for those visits.

For a consented click, the OneLink retains the placement campaign as `ct` and
can carry the following deferred-deep-link payload into a same-device iOS
install:

| OneLink field | Meaning |
|---|---|
| `deep_link_value` | Constant `web_attribution` routing marker |
| `deep_link_sub1` | First website page in the session |
| `deep_link_sub2` | Page containing the clicked download CTA |
| `deep_link_sub3` | CTA placement/content |
| `deep_link_sub4` | Original source: UTM source, search engine, referrer, or direct |
| `deep_link_sub5` | UTM campaign or owned-web fallback |
| `deep_link_sub6` | Random `web_click_id` shared by PostHog, AppsFlyer, and the app |
| `deep_link_sub7` | Anonymous PostHog website distinct ID |
| `deep_link_sub8` | PostHog website session ID |
| `deep_link_sub9` | UTM medium |
| `deep_link_sub10` | Click timestamp (ISO 8601) |

The consented URL can also retain supported ad click IDs (`gclid`, `gbraid`,
`wbraid`, `fbclid`, `ttclid`, `twclid`, and `ScCid`). On first app open,
GainFrame stores this first touch, links the anonymous website identity to the
app identity in PostHog, and mirrors bounded attribution fields to RevenueCat
subscriber attributes. RevenueCat subscription webhooks can then associate a
subscription event with the page, CTA, source, campaign, and click time.

Use `web_download_clicked` for consented download attempts and join on
`web_click_id` when checking a specific journey. Keep using the two legacy CTA
events for historical trend continuity. Desktop-to-phone behavior requires a
QR scan carrying the same consented OneLink payload; Apple privacy controls
mean attribution will be actionable rather than complete.

## Top-blog contextual sticky CTA rollout (2026-08-27)

The 79 highest-click blog posts from the settled 2026-07-28 through 2026-08-24
GSC window use a page-specific bottom dock after the reader reaches the first
article section. `lib/blog-cta.ts` preserves the original top 20 and the next
59 as separate fixed cohorts; do not reorder either from a newer GSC pull
mid-test.

Use unique `blog_sticky_cta_clicked` / unique `blog_sticky_cta_viewed` as the
primary CTR. Both carry `slug`, `intent`, `placement=sticky`, and `platform`;
all three events also carry `rollout=initial_20|expansion_59` so the later
launch does not contaminate the original cohort read. `blog_sticky_cta_dismissed`
measures interruption cost. Filter Android out of the app-download CTR because
its button routes to the free web tool.
The site-wide `web_download_clicked` and `outbound_app_store_click` events still
own download attribution, so do not add those again in the blog component.

The rollout baseline is the tool dock that motivated it: Aug 18-24 recorded
53 unique clicks from 1,592 unique viewers (3.33%); Aug 25-26 recorded 19 from
516 (3.68%). That +10.5% relative movement was directional, not significant,
so keep the blog rollout framed as a measured expansion rather than a proven
win until it has at least seven settled days.

### Randomized sticky-vs-editorial phase (2026-09-02)

The same fixed 79-post cohort now runs `blog_contextual_cta_v1`, phase
`sticky_vs_editorial_inline_v1`. Visitor-level assignment is 50/50 between the
existing sticky dock and an inline editorial panel before the second article
section. The tool experiment is unchanged and uses separate assignment state.

Use unique `blog_cta_experiment_clicked` /
`blog_cta_experiment_viewed` as the primary CTR. Exposure requires 50%
visibility for 800ms. `blog_cta_experiment_continued_reading` is the shared
reading guardrail and `blog_cta_experiment_dismissed` measures control-only
interruption. Filter `experiment_forced=false`, this exact phase, and
iOS/desktop. The full hypothesis, sample commitment, decision rule, QA URLs,
and attribution contract are in [`blog-cta-experiment.md`](./blog-cta-experiment.md).

## SEO physique-tools Custom Product Page (`seo-physique-cpp-v1`)

**Current state, September 16:** default-listing routing restored in website
commit `a8f5e420`, deployed at 17:24:07 UTC. The CPP remains
`PREPARE_FOR_SUBMISSION`. Photo-estimator and physique-rater result/limit cards
retain campaign `seo-physique-cpp-v1`; measurements-mode transformation keeps
its existing separate campaign. None passes the CPP ID.

Only the photo estimator and physique rater are eligible for a future approved
CPP launch. Do not restore ID `ba181e7f-4bf8-44f3-8be6-94077b918f89` until the
creative is approved and its public destination is verified. Start its 28-day
read after both approval and a verified website deployment. Historic campaign
traffic is default/preapproval traffic and cannot establish a CPP treatment.

The creative and original measurement plan live in the app repository at
`docs/app-store/SEO_PHYSIQUE_TOOLS_CPP_V1.md`. The current link/parser and QR
limitations are recorded at the top of this file.

### September 21 content annotation

Physique rater gained a static illustrative report and clearer score interpretation. The example has no input/action and emits no funnel start, result, CTA exposure or conversion event of its own. Scoring, upload logic and improve_vs_future_v4_stable_assignment remain unchanged. Progress Photo Setup now uses the valid default App Store listing, with data-cta-source=progress_photo_setup and data-cta-content=setup_footer, and links to the existing comparison tool. No custom product page or experiment allocation was changed. The comparison tool itself is held until September 28; its new inbound links may affect traffic composition before that date.

Release timestamp: September 21, 2026, **13:05:01 UTC**, content commit `ed96f821`, verified at 100% production traffic.

### September 21 F4 acceleration, explicitly authorized

The owner moved the comparison-tool upgrade forward from September 28. Public samples are distinguished from personal images at the slot level. Only two personal images emit a normalized result and mount the existing result CTA; sample or mixed pairs emit `progress_photo_compare_demo_result_shown` and retain a sample marker on export. `progress_photo_compare_demo_exported` stays separate from `progress_photo_compare_exported`. A real personal file selection still counts as a personal start. Date/label contents and filenames are never tracked. Tool views still include demo visitors, so split audience/activation interpretation at the actual deployment time. Existing CTA phase, allocation, copy and eligibility for personal results are unchanged. See [F4 execution](../../seo-tools/content-audits/2026-09-21-f4-execution.md).

F4 deployed September 21, 14:11:07 UTC, content commit `f1e92985`, Worker `82a9c73a-e8a6-437e-948a-0b560b9d66c1`, at 100% production traffic. The scheduled follow-up is now paused.
