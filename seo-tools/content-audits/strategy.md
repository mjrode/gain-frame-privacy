# SEO strategy — rolling state

> Maintained by the `seo-content-cycle` skill. **Read first, update last.**

## December 4, 2026: Improve vs Future ends inconclusive; F5 reads unchanged

**Improve vs Future (`tool_result_cta_v1`, `improve_vs_future_v4_stable_assignment`).**
The twelve-week limit passed at 13:24:54 UTC today. The contract in
`web/docs/cta-tracking.md` says to record the test as inconclusive and redesign it if the
threshold is not met by then. It was not met. Registered measure: assigned, non-forced
iOS/desktop visitors, one arm per `distinct_id` (15 cross-arm visitors excluded), with an
experiment-tagged `web_download_clicked` after first assignment. Phase start through
13:24:54 UTC:

| Read | Improve | Future | Diff | Relative | z | p | 95% CI (pp) |
|---|---|---|---|---|---|---|---|
| All tools | 455/8,100 (5.62%) | 436/8,096 (5.39%) | +0.23 pp | +4.3% | 0.65 | 0.52 | −0.47 to +0.93 |
| Excl. `/tools/body-visualizer/` | 404/7,154 (5.65%) | 356/7,093 (5.02%) | +0.63 pp | +12.5% | 1.67 | 0.095 | −0.11 to +1.37 |

The data was cut at the December 2 per-tool pin as a check and gave the same figures:
only 3 assignments per arm came after it, because settled tools no longer emit the phase.
Re-cut through November 17, the query gives 397/6,974 vs 369/6,921, within about 1% of
the November 18 audit. That confirms the query is consistent. **Verdict: inconclusive,
no sitewide winner.** The non-visualizer gap has stayed near +0.7 pp since October 27
without reaching significance. The redesign the contract asks for already exists: the
December 2 per-tool resolution in `RESOLVED_TOOL_CTA_ANGLES`. This entry adds no allocation
change. The December 2 close came before the twelve-week date and departs from the
registered rule, as recorded in the [readout](2026-12-02-tool-cta-experiment-readout.md).

**F5 page in the blog CTA experiment.** `ai-body-editor-apps-vs-real-analysis`, counting
from the transformation fix at 2026-12-02T04:59:52Z. Directional only: 7 pageviews in
PostHog over about 2.4 days.

| Variant / platform | Assigned | Viewed | Clicked | Continued reading |
|---|---|---|---|---|
| editorial_inline / ios | 3 | 2 | 0 | 2 |
| sticky_control / desktop | 1 | 0 | 0 | 0 |
| sticky_control / android | 4 | 1 | 0 | 0 |

Too small to judge. No rate is computed and the arms are not ranked. The pipeline is
healthy sitewide over the same window: 1,201 assigned, 707 viewed and 18 clicked visitors.

**F5 search re-look.** GSC, page-filtered. The latest available date is Dec 2.

| Window | Clicks | Impressions | Avg position |
|---|---|---|---|
| Nov 5 – Dec 2 | 104 | 6,706 | 9.3 |
| Oct 8 – Nov 4 | 210 | 15,258 | 7.9 |

| Query | Prior (clk / imp / pos) | Trailing (clk / imp / pos) |
|---|---|---|
| ai body editor | 5 / 141 / 16.2 | 14 / 137 / 22.4 |
| best body ai | 16 / 244 / 5.8 | 1 / 60 / 7.2 |
| best ai body editor | 2 / 37 / 2.5 | 0 / 32 / 4.2 |
| best ai for body editing | 2 / 23 / 2.3 | 0 / 12 / 3.2 |
| best app for body editing | 2 / 41 / 6.5 | 0 / 16 / 8.2 |

The trailing 28 days hold at 104 clicks, the same as Nov 2–29. Daily clicks ran 1–7 from
Nov 20 to Dec 2 with no unexpected swing. Daily average position drifted from about 9.5 to
11.8–12.6 over Nov 30–Dec 2. That is worth one more look but is too short to act on. The
loss is still concentrated in the "best …" head terms. The kill decision stands: the
December 2 `ai body editor` SERP was all vendor blogs, directories, Play listings and a
YouTube demo, with no independent editorial result. Two days cannot have changed that.
Both windows also carry two confounds: the Oct 27 rewrite and the Nov 10 core update.

## December 1, 2026: Keep the estimator rollout and verify desktop QR

[Full review](2026-12-01.md). Final Google data through November 29: 76,471 clicks
(+27.3%), disclosed nonbrand +36.7%, tools +37.7%, and blogs −0.9%. Body Visualizer
supplied 14,516 clicks, 88.5% of net growth. The standardized gallery gained 605 clicks.

After six full days, the estimator inline rollout drew 162/374 mature iOS clickers
with zero observed crossover. The prior test stopped at 202–227 per arm against
400 planned. Exact direct native arrivals on the estimator went 13 to 22. Body
Visualizer Store clickers rose 562 to 621, while matched native direct arrivals fell
33 to 26. Apple Web Referrer was 90 to 89 across all websites.

Proposed: **F1** verify desktop physical-iPhone QR on Body Visualizer and the estimator
and fix the first reproducible failure. **F2** refresh the existing scanning roundup's
scan-vs-tape-vs-photo comparison and preserve title and URL. **F3** add the tagged
estimate link to the existing ChatGPT body-fat guide, the sole Store-click source
across 20 recent search posts. Hold DEXA head-term edits given mixed booking and
clinical intent. No new content is proposed. All 54 inspected URLs were indexed.

Watch complete rollout windows through December 1 and 8, the December 4 shared CTA
checkpoint, November 9 content again on December 10, and the January calendar on
December 17. The chart's November measurement handoff merits another read, with 71 tool
result sessions and three exact via-tool native arrivals at landing level.

## December 2, 2026 (final): F5 killed, F6 held. All six December 1 fixes now resolved.

[Briefs in the December 1 audit](2026-12-01.md). **No page was changed.**

**F5 `ai-body-editor-apps-vs-real-analysis`: kill.** The `ai body editor` SERP (1,600 volume,
**−19% yearly**) is entirely tool vendors, AI tool directories and **two Google Play
listings**. The four results that look editorial are vendors' own blogs ranking on the free
tool they host. GainFrame's page argues body editors are not real analysis and GainFrame has
no editor, so the term is structurally unavailable. What the page lost was the roundup tail,
not the head term: `best body ai` (18 clicks @ 5.6), `best ai body editor` (@ 2.3),
`best ai for body editing` (@ 2.4) and `best app for body editing` (@ 6.1), together about 50
searches a month where DataForSEO has data at all. **Caution for any future run:** this page
was rewritten in the October 27 batch, immediately before the decline window, and the
November 10 core update sits there too. Do not change it again without separating those.

**F6 `best-body-scanning-measurement-apps`: hold, no repair.** The opposite picture.
GainFrame is **the only independent editorial result** on the `body scan app` SERP, at organic
position 6, with its cover image in the image pack, on a market **up 22% yearly**. Above it:
a large AI Overview containing its own app roundup, four app-store listings, a PAA block, an
images pack and a perspectives block. The 419 to 234 click decline is SERP-feature
compression, not page quality, and the page still earns 78 clicks across 200 queries and holds
5.3, 5.3, 4.1 and 2.2 on four scanner queries. Changing the page that owns the only editorial
slot in order to chase positions lost to SERP furniture is the wrong trade.

Logged, not proposed: that AI Overview's accuracy section cites Reddit r/loseit while its app
list matches this article's. An extractable accuracy passage is a plausible route to a
citation, but it is an AEO experiment for a run that can measure citations, not a repair.

**Final tally for the December 1 audit: six fixes proposed, zero shipped.** F1 PostHog-side,
F2 not real, F3 superseded by the shipped visualizer test, F4 and F5 killed on their SERPs,
F6 held. The one genuine piece of work this week was F3, which came from a measured experiment
result rather than from a metric anomaly. The skill now requires a live SERP brief at proposal
time and mechanism verification before a page-level defect is asserted.

## December 2, 2026 (later): F4 killed on its live SERP

[Brief in the December 1 audit](2026-12-01.md). **No change was made to
`/blog/dexa-scan-cost/`.** The head term is 12,100 volume, KD 4 and +49% yearly, which is why
it was proposed, but the live US SERP is **six MDsave city pages out of nine organic results**,
plus Sidecar Health's Utah cost page and two providers, with an AI Overview on top, a PAA
block entirely about bone density and insurance, and related searches that are explicitly
geographic. **No editorial result appears in the top 10**, and BodySpec, a national provider,
sits at 30. GainFrame has no local inventory, no per-city prices and no insurance coverage, so
position 31 is the right position for an editorial page here, not a defect.

The fitness-intent long tail does not rescue it: 20 to 320 searches a term, with
`dexa scan body fat cost` down 66% quarterly and `dexa body composition scan cost` down 76%.
`dexa scan near me cost` (320) carries the same geographic intent. The page itself earned
**30 queries and zero clicks** across its settled window at positions 13 to 49, while
`dexa-scan-alternative` holds **position 4.0** and `bodyspec-review` **position 8.0** on dexa
queries. Those two are the site's real dexa assets.

Left alone deliberately. Revisit a possible 301 into `dexa-scan-alternative` at the 90-day
mark (about **2027-01-25**) as its own decision, after confirming shared queries.

**Three of the six December 1 fixes have now dissolved under verification** (F1 PostHog-side,
F2 not real, F4 killed on its SERP). The common cause: that audit inferred page-level defects
from metrics without verifying the mechanism, and deferred F4's mandatory SERP brief to
execution. The skill now requires the brief at proposal time for any fix whose case depends on
one.

## December 2, 2026: F1 and F2 withdrawn, F3 shipped

[Execution receipt](2026-12-02-execution.md) · [contract](../../web/docs/cta-tracking.md).
Owner approved `F1 plus offset`, then `Fix desktop CTA`, then `F3 visualizer test`. Two of
those three turned out to need no code, which is recorded below so neither is re-proposed.

**F1 withdrawn: the blog CTA gap is PostHog-side.** GA4 and PostHog are fed by the same
`track()` call, which has no per-event routing, and GA4 shows all five blog CTA events
unbroken across November 25 (`assigned` 633/616/679/594/717/721/515 through Dec 1). The
website sends everything; PostHog alone stopped recording `assigned`, `continued_reading` and
`dismissed`. **Cause found Dec 2:** the project's own transformation
`GainFrame volume policy (drop routine iOS diagnostics)`
(`01a1ecd3-5b58-0000-566f-2c23441adbe6`, enabled, updated 2026-11-25T02:52:45Z) drops 20 event
names, five of them blog CTA events, under a "no reader in code, skills, saved insights or
cohorts" sweep. That test missed `blog_cta_experiment_assigned`, which is the experiment's
registered denominator and is read by a contract rather than a saved insight. Not quota
limiting, and not the Nov 25 release. Fix is to remove the name from that drop list;
~696 events/day for the denominator alone. **Nothing was lost: GA4 holds the full
denominator for the gap.**

**The offset was withdrawn too.** `body_visualizer_bridge_viewed` at 1.68 events per person is
by design, four surfaces each already deduplicated (`main_cta` 1.14, `walkthrough` 1.04,
`result_cta` 1.01, `video` 1.02). Cutting it would delete signal, not waste. Measured volume
is ~37,248 events/day (~1.12M/month) against a 1M tier; the only genuine waste found is
`$exception` at 262/day from 376 people (4.19 each), whose payload carries no type or message.

**F2 withdrawn: the desktop CTA defect was not real.** The sticky CTA renders on three cohort
articles at 1024x768, 1440x900 and **1280x720**, the last being the October 27 aspect ratio,
so that repair is confirmed working in production. The false reading came from querying
`[data-experiment-variant]` (absent when `assignment` is null) plus a `scrollTo` issued before
layout finished. Probe `[data-blog-cta-slug]` after an explicit wait.

**F3 shipped.** New experiment `visualizer_inline_result_v1`, phase
`inline_v1_stable_assignment`, 50/50 on `/tools/body-visualizer/`: `control` keeps today's
card, `inline` moves the ask into the result panel opening with the visitor's own BMI. The
offer is held constant, both arms reach the same App Store page under the same campaign and
placement, and **both carry the new experiment tag** so a Store click is comparable (the click
tracker reads the nearest `[data-experiment-id]`, so tagging one arm only would have left
control reporting `analysis_rollout_v2`). Android is never assigned; a forced screen preview
opts out; no event carries BMI, height or weight.

Rationale: the estimator's identical change went 12.87% to 40.00% and the rollout has
reproduced it at 43.11%, and the visualizer carries 44,830 search clicks per 28 days against
the estimator's 4,213. **This is a placement test, not a retry of `app_screens_v3`**, which
changed the offer four ways and lost on every arm. Never pool the two phases.

Read rule: 14 days and 1,600 assigned per arm, p < .05 and at least 20% relative lift, forced
rows and cross-arm identities excluded, exposure and native arrivals reported separately,
iOS and desktop split before any device claim. At ~375 eligible visitors a day the date gate
binds first. **Unverified:** the inline card below 640px with an iOS user agent, because the
browser pane forces an Android UA under 768px; worth a real iPhone check early.

Checkpoints: Improve vs Future **December 4**, both Nov 25 rollouts at 14 days **December 9**,
November 9 cohort **December 10**, January calendar **December 17**, F3 at 14 days from **2026-12-02 04:30:30 UTC**, so **December 16**.

## December 1, 2026: the November 25 release delivered; blog CTA telemetry is dead

[Full audit: rollout verification, a live regression, settled October 27 cohort, six
fixes](2026-12-01.md). **Review mode; nothing approved yet.** Data through November 29.

**Both shipped rollouts worked.** The estimator's `inline_result_rollout_v1` converts
197/457 assigned iOS visitors (**43.11%**), above the randomized arm's 38.50% and 3.3× the
old control's 13.00%. Tool-path Store-click rate went 8.49% to **15.41%** (z = 6.95) on flat
traffic, with daily clickers moving from a 12-to-23 range to a 28-to-35 range and no overlap.
Native arrivals rose 1.79 to 2.86 a day, a floor since recent clicks have had less time to
resolve. The Body Visualizer went 5.89% to **7.42%** tool-wide (+1.53 points), and the
randomized effect predicted **+1.53 points** once diluted across the full tool path, which is
strong corroboration though Thanksgiving and a 24% traffic drop sit in the post window. Both
retired phases are dead (one stale-tab stray each).

**A live regression outranks everything else.** `blog_cta_experiment_assigned` has recorded
**zero events since November 25**, down from 671 a day, and `_continued_reading` (~280/day)
and `_dismissed` (~75/day) went to zero with it, while `_viewed` (~400/day) and `_clicked`
continue unchanged. Ruled out: code change (`BlogArticleCta.tsx` and `lib/blog-cta.ts` clean
and unchanged since Oct 27; the blog page clean since Oct 29), build loss (all five event
strings, all cohort slugs and every rollout marker present in the live bundle), JS exception
(clean console), and `eedc5c61` (one JSON file, after the last event). The experiment still
assigns: a 375px viewport renders `data-experiment-variant="sticky_control"`. **The cause is
not isolated.** It coincides with the Nov 25 02:34 UTC release but nothing in that diff touches
the path. The blog experiment has had no denominator for seven days, so the November 18
placement figures cannot be extended past November 24. **Correction (Dec 2):** the reported desktop
no-render defect was **not real**. The sticky CTA renders on three cohort articles at
1024x768, 1440x900 and 1280x720, the last being the original Oct 27 aspect ratio, so that fix
is confirmed working. The false reading came from probing `[data-experiment-variant]` (absent
when `assignment` is null) and from a `scrollTo` issued before layout finished. Probe
`[data-blog-cta-slug]` after an explicit wait.

**Settled: the roundup-batch strategy does not pay.** The October 27 cohort finished its full
28 days (Oct 28 to Nov 24) at **170 clicks / 15,376 impressions, CTR 1.11%**, with three of
twelve posts at zero clicks. With the Nov 24 finding that 20 recent posts produced 3 Store
clicks, that question is answered on settled data. **No posts proposed, second run running.**

**Blog is now negative while everything else compounds.** Clicks 76,471 vs 60,072 (+27.3%),
nonbrand 40,850 vs 29,884, tools +37.5%, gallery +58.0%, **blog −0.8%** on +8.5% impressions.
The Nov 28-29 site position jump (5.9 to 7.0) is tools, not blog: tool position went 6.1 to 9.3
while tool clicks rose, so it is query expansion into lower positions, not a slip. Recheck once.

**Decay separated.** Only two roundup declines are worth repairing:
`ai-body-editor-apps-vs-real-analysis` (lost `best body ai` @ 5.6, `best ai body editor` @ 2.3
and `best ai for body editing` @ 2.4 outright; `ai body editor` 1,600 vol transactional fell
16.3 to 21.8) and `best-body-scanning-measurement-apps` (`body scan app` 720 vol **+22%
yearly**, KD 14, slipped 6.7 to 7.9 with impressions down 29%). The other four are on keywords
DataForSEO **cannot size** (`best body ai`, `best body transformation apps`,
`inbody alternatives`, `best body fat scanner apps` all return no data) or carry 20 to 170
searches. Stats pages remain frozen (−18% to −41% yearly).

**Concentration risk worsening.** The visualizer supplied 88.5% of the net click gain and sits
on a term down 55% yearly, with `body visualizer 3d` down 64% quarterly.

**Proposed, pending selection.** F1 restore blog CTA assignment telemetry plus a regression
check. F2 withdrawn Dec 2, the defect was not real. F3 test the inline-result ask on the Body
Visualizer under a new phase, the one thing the four-way never tested and the estimator's
proven pattern, on 10× the traffic. F4 retarget `/blog/dexa-scan-cost/` (12,100 vol, KD 4,
+49% yearly, settled at position 31.2 with 757 impressions and **zero** clicks). F5 recover the
AI-body-editor page. F6 diagnose the scanning roundup. F4-F6 each need a live SERP brief first.

**Withdrawn:** last run's F6 orphan fix. All seven orphans are founder-lane, so orphan status
costs them nothing.

Checkpoints: Improve vs Future **December 4**, November 9 cohort **December 10**, both Nov 25
rollouts at 14 days **December 9**, January calendar **December 17**.

## November 24, 2026: F1-F3 shipped — two tests closed, estimator winner rolled out

**Latest decision:** the owner approved `Ship F1-F3` after the November 24 review.
[Audit](2026-11-24.md) · [execution receipt](2026-11-24-execution.md) ·
[contracts](../../web/docs/cta-tracking.md). Commit `02fe6212`, live at
**2026-11-25 02:34:07 UTC**.

- **F1.** The Body Visualizer four-offer test `app_screens_v3` is stopped and eligible
  slider traffic returns to the `analysis_rollout_v2` experience. Control led every
  treatment at ~750 per arm: 88/722 (12.19%) against `score_example` 52/788 (6.60%,
  p = 1.8e-04), `front_side` 20/710 (2.82%, p = 1.9e-11), `future_you` 14/776 (1.80%,
  p = 1.6e-15). This is an **early stop for futility** six days before the November 30
  date gate; the treatments were costing about 24 Store clicks a day. Never describe a
  treatment as untested at its registered sample.
- **F2.** The estimator's `analysis` arm, the ask inside the result card, ships to every
  eligible iOS visitor under the new deterministic phase **`inline_result_rollout_v1`**.
  Basis: 88/220 (40.00%) against control 26/202 (12.87%), z = 6.27, p = 3.6e-10, +211%
  relative, and 40.18% against 17.69% among visitors recorded seeing a bridge
  (p = 5e-6). **The registered 400-per-arm gate was about half met** (202 to 227 per arm;
  400 would have arrived about December 5) and the 14-day gate closed November 25. State
  that shortfall whenever the result is reported. Native arrivals remain directional only
  (9/220 against 3/202, p = .11) and **no install or revenue lift is established**; `goal`
  matched `analysis` on arrivals per assigned visitor from half the clicks, which is an
  open question for a later test.
- **F3.** `future_you_placement_v1` closed with its parent arm. Its finding is kept, not
  carried: `above_image` reached 100.0% qualified button visibility (366/366) against
  `below_image`'s 49.7% (183/368), while clicks were 3.18% against 1.30% and unpowered
  (p = .11). The visibility mechanism is reusable on surfaces that survive;
  `body_visualizer_button_viewed` now has preview-only production volume by design.
- **Reading rule.** Do not pool `fold_v1_stable_assignment` with `inline_result_rollout_v1`,
  or `app_screens_v3` with `analysis_rollout_v2`. A before-and-after read across this
  release is not randomized: traffic mix, season and the November 10 core update move
  independently. Old tabs can emit retired arms for a while, so filter by phase.
- **Also corrected.** `cta-tracking.md` had the November 17 event-volume cut recorded as
  pending; it shipped in `3f9101dc` on November 17 at 22:17 Eastern, verified live
  (`tool_funnel_viewed` 2,836 to 43 a day across the November 18 boundary, `$pageleave`
  2,979 to 34, `tool_cta_assigned` 5,143 to 1,863 as designed). Exclude boundary days
  from raw-count comparisons.
- **Still proposed, not approved.** F4 retarget `/blog/dexa-scan-cost/` (does not rank for
  its 12,100-volume KD-4 +49% head term at all; average position 31.2, 666 impressions,
  0 clicks). F5 diagnose `/blog/best-body-scanning-measurement-apps/` (impressions halved,
  clicks 500 to 200, positions slipped one place against a +22% market). F6 de-orphan
  `best-app-store-screenshot-tools`. **F4 and F5 need a live SERP brief first.** No posts
  were proposed this run and none shipped.
- **Verification:** 230 tests pass, production build passes, content inventory PASS at 296
  posts. Only the 7 touched files were staged in a shared, heavily modified checkout.

Checkpoints unchanged: October 27 cohort **November 27**, Improve vs Future **December 4**,
November 9 cohort **December 10**, January calendar **December 17**. New: read
`inline_result_rollout_v1` and the restored visualizer control on their **first complete 7
and 14 days** after the release timestamp above.

## November 24, 2026: the conversion layer is where the leverage is

[Full audit: performance, four live experiments, striking distance, 1,871 AI Overview
citations, six fixes](2026-11-24.md). **Review mode; nothing approved yet.**

Final Google data through November 22. Clicks 75,675 against 56,421 (+34.1%), nonbrand
39,784 against 27,982, GA4 organic sessions 73,213 against 57,336. `/tools/body-visualizer/`
supplied **89.6% of the net click gain** (+17,252 of +19,254), repeating the November 16
finding in a fresh window. Blog clicks rose only 3.2% while 22 new posts entered the window.

**The decisive result.** The Body Fat From Photo `analysis` arm, which puts the ask inside
the result card, converts 88/220 assigned iOS visitors (40.00%) against control's 26/202
(12.87%): +211% relative, z = 6.27, p = 3.6e-10. It survives conditioning on visitors who
actually saw a bridge (40.18% vs 17.69%, p = 5e-6), so this is offer plus placement, not
reach alone. Native arrivals are directional only (9 vs 3). Enrollment is ~220 per arm
against the registered 400; the 14-day gate closes November 25 and 400 per arm arrives about
December 5.

**The decisive failure.** All three Body Visualizer treatments lose at ~750 per arm against
control's 12.19%: `score_example` 6.60% (p = 1.8e-04), `front_side` 2.82% (p = 1.9e-11),
`future_you` 1.80% (p = 1.6e-15). The test is taking ~75% of eligible slider traffic and
costing roughly **24 Store clicks a day**. The `future_you_placement_v1` test is optimizing
the weakest arm; its real finding is mechanical (anchor above the image gives 100% button
visibility against 49.7%) and should be carried to surfaces that survive.

**New posts still do not convert, fourth cohort running.** The 20 posts published October 27,
November 9 and November 16 produced 300 landing sessions, 1 tool result and 3 Store clicks,
all three from `chatgpt-body-fat-percentage`. The other 19 produced zero. One CTA arm beat 20
posts by roughly 30 times in 13 days. **No new post is proposed this run**, and the November 9
cohort stays inside its window until December 7.

**Striking distance is empty, and the reason is intent, not position.** At matched positions
5 to 9, tool-intent queries convert normally (`weight simulator` 11.11%, `body visualizer 3d`
6.97%, `body maker` 6.25%) while definitional measurement queries do not (`hip size` 0.04%,
`waist size` 0.00%, `chest size` 0.03%, `30 inch waist` 0.00%). About 30,000 impressions
return about 30 clicks. No title or snippet fix addresses this; it re-confirms the August 1
ruling with far more data.

**Concentration risk, newly quantified.** DataForSEO puts "body visualizer" at −55% yearly and
−33% quarterly, with 18,100 actual October searches against a 40,500 nominal. The asset
carrying 90% of growth sits on a declining family; the site is taking a rising share of a
shrinking pool. Working now, not a durable base. Worth a standing watch item.

**AEO expanded enormously.** AI Overview citations are now **1,871** against the "30+" recorded
below, led by the standardized render gallery and measurement pages at ranks 1 to 3 on
high-volume terms. That explains the gallery click growth (+147 / +132 / +96 / +76 / +64 on the
male percentage URLs). Every cited term is definitional, and those pages do not reach the
Store: citations are discovery, not revenue.

**Inventory and indexing are clean.** 296 posts, 1,747 internal links, zero broken links, zero
cannibalization pairs, zero missing covers, 7 orphans (6 founder-lane). All 7 inspected URLs
indexed with matching canonicals. Discovery is not the constraint.

**Proposed, pending selection** (F1-F3 were approved and shipped the same day; see the
section above). F1 stop the Body Visualizer four-way now and return to control.
F2 ship the estimator `analysis` arm to 100% of eligible iOS, recording the departure from the
400-per-arm gate. F3 fold the Future You placement test into F1 and keep the visibility lesson.
F4 diagnose `/blog/dexa-scan-cost/`, which does not rank for its 12,100-volume KD-4 +49% head
term at all (average position 31.2, 666 impressions, 0 clicks). F5 diagnose
`/blog/best-body-scanning-measurement-apps/`, where impressions halved and clicks fell 500 to
200 while positions slipped one place against a +22% market. F6 de-orphan
`best-app-store-screenshot-tools`. F4 and F5 require a live SERP brief before execution.

Checkpoints retained: October 27 cohort **November 27**, Improve vs Future **December 4**,
November 9 cohort **December 10**, January calendar **December 17** plus a January read.

## November 18, 2026 CTA and indexing check

[Conversion rates, assignment checks and per-post Google clicks](2026-11-18.md). The current four-way iPhone Visualizer test began late November 16. At the first 24-hour read, the existing offer led with 4/36 Store clickers. The photo estimator’s inline analysis offer reached 41/120 against 16/95 for its control. Keep collecting to the estimator’s 400-per-arm and 14-day requirements. The men’s waist test has zero personal results among 107 assigned readers. Shared tool cards remain close at 5.73% Improve and 5.34% Future.

Google indexed all 41 inspected posts published since September 19, including the January calendar. Through November 16, the October 27 batch earned 113 clicks and the seven November 9 search guides earned seven. The calendar recorded its first provisional impression November 17. Keep the November 27, December 10 and December 17 settled search checkpoints.

## November 16 implementation and historical diagnosis

[Release, weekly Google history, experiment contracts and remaining December check](2026-11-16-execution.md). F1–F3 and P1 shipped. P2 is staged in draft PR 45. The first two roundup declines predate the November 10 core update. Keep the conversion experiments separate from historical periods.

## November 16, 2026: records driven by Body Visualizer

[Search drivers, conversion cohorts, seasonal briefs and selectable tests](2026-11-16.md). Review only. Final Google data through November 14 set daily (3,392), rolling seven-day (21,080) and 28-day (71,309) records. The Body Visualizer added 16,717 clicks, 90.2% of the net gain. Search-referrer Store reach rose from 3.91% to 5.00%, while blog reach fell from 1.59% to 1.01%. Best-list articles lost 77 of the 90 net article Store sessions. The complete article → personal result → keyed download click → native arrival path produced 375 → 33 → 5 from 17,397 search entries.

**Pending selection.** F1 test a real iPhone analysis-result screenshot on the Body Visualizer’s existing iOS card. F2 test a two-date comparison against the men’s waist article’s existing estimator panel. F3 add one Thanksgiving recording example to the existing weight-fluctuation guide. P1 printable January fitness challenge → personal photo pair; P2 Fitness Wrapped iPhone walkthrough → personal GIF/contact-sheet export. Verify annual recap availability before release. Retain the October 22/27 and November 9 maturity dates and the existing estimator four-way experiment. All 87 inspected URLs were indexed. No content shipped.

## November 9, 2026: four nonbrand questions published

[Four nonbrand articles and verification](2026-11-09-nonbrand-execution.md). N2 answers left/right arm differences, N4 documents the grip-strength protocol, N5 covers a training break, and N6 covers weight changes after starting creatine. The guides each have two contextual links. Measure the arm and break articles on photo comparisons and the grip and creatine articles on search discovery and worksheet use where measurable. The first full 28 days run November 10 through December 7. Review settled Search Console data around December 10. N1, N3 and N7 are still open.

## November 9, 2026: three approved articles and all seven fixes

[Execution record](2026-11-09-execution.md). P1, P3, P4 and F1–F7 were approved. The original P2/P5–P7 remain proposals. The three new articles have distinct jobs: create an iPhone photo pair, prepare for an InBody appointment and read a Fit3D report. Follow tool and Store outcomes independently of discovery. The first wave addresses the estimator and women's waist guide. Use the production boundaries in the execution record for the Android +7/+14 and editorial +28 reads.

[Seven nonbrand ideas](../keyword-research/2026-11-09-nonbrand-post-ideas.md) were proposed at this earlier stage. The later release above records the four selected. The owner asked for fresh stories based on formats that have worked beyond vendor reviews. Nine of the ten most-clicked blog articles cover measurements or visual proportions. The future-appearance article produced 20 Store-reaching sessions from 155 entries. N1 long femurs and N2 arm asymmetry build on proven proportions/measurements. N3 blind photo reveal is a first-party editorial test. N4 grip strength, N5 time off lifting, N6 creatine weight change and N7 double progression are additional options. The thigh guide keeps its existing calf-size/ratio searches.

## November 9, 2026: seven new post options and seven fixes awaiting selection

[Decision table, SERP briefs, 54 recent posts, 13 clusters and exact fix specifications](2026-11-09.md). Review only. No items from this run have owner approval.

- **Final Google data through November 7.** October 11–November 7 vs September 13–October 10: 63,965 vs 49,830 clicks, disclosed nonbrand 31,876 vs 23,935, brand 623 vs 770, unclassified 31,466 vs 25,125. Articles and blog index 16,264 vs 15,135. Tools and their index 45,970 vs 33,055. Measurement/scanner articles earned 11,085 (+16.3%), body-fat AI articles 596 (−46.1%).
- **Recent publication performance.** Fifty-four August 9–November 9 articles earned 906 vs 631 clicks. The four strongest scale articles earned 444 clicks in the current 28 days, and had zero observed Store-reaching sessions across 644 all-channel article entries. Thelo had four Store-reaching entries out of 83, ZOZOFIT one of 31. Across the entire recent group, five of 1,338 entries reached the Store. All twelve October 27 posts are indexed, 52 clicks / 4,973 impressions; ChatGPT body-fat guide leads at 17 clicks. First settled read about **November 27**. 79/79 sampled inspections passed, including the 1RM tool, recrawled November 3.
- **Estimator history.** Best seven days 1,162 clicks Sep 26–Oct 2. Oct 4–10 dipped to 765. Nov 1–7 recovered to 1,031. The latest 28 days' 3,784 are 2.3% below the rolling peak of 3,875 and 2.5% above the prior 3,692. Calculator / estimator exact terms improved to 1.59 / 2.59. US mobile snapshot cited the tool in the AI Overview and returned the how-to article as organic #5. AI/scanner roundups fell 247 → 79 and 163 → 49 clicks; use **November 15** for a settled October 15 release read. October 22 fixes are due about **November 22**. Do not extend the October 27 batch purely on first impressions.
- **Actual use.** Estimator 3,265 vs 3,200 GA4 organic landings. Of 4,235 all-channel PostHog starts, 3,385 reached a result, vs 3,718/4,553 previously. 169 vs 139 sessions reached Store after a result. Android Chrome had 223 failed read attempts across 122 browsers, 34 successful linked recoveries. The October 29 product intervention straddles the comparison. Whole-site Apple downloads and paid subscriptions cannot attribute article outcomes.
- **Posts proposed, pending.** P1 iPhone side-by-side photos → comparison tool. P2 RENPHO vs Etekcity → Apple Health guide / photo comparison. P3 InBody preparation → score guide / comparison tool. P4 Fit3D report → scanner hub / compare. P5 caliper guide → methods hub / photo estimator. P6 Apple Watch camera remote → photo setup / compare. P7 lat spread → pose guide / compare. Start with P1 and P3. The audit retains volume, intent, annual trend, competitors, visuals, link anchors and evidence boundaries per topic. Hardware earns discovery; its ability to send buyers to the app is still weak. Hold the smart tape review for model-specific evidence, wingspan for audience fit and another native photo-overlay URL for overlap with P1.
- **Fixes proposed, pending.** F1 replace the photo estimator's unsupported ±4–5% hero margin; F2 correct the women's waist landmark and illustration claims (11.2). F3 reproduce the Android Chrome picker failure and test immediate file preparation with reselection. F4 add the missing sourced age table to the women's body-fat reference (10.8); F5 create an at-a-glance overview on the existing body-fat chart (13.4); F6 add a recording sheet and landmark corrections to the tape guide (27.0); F7 replace fixed targets with a four-week log on women's recomp (12.8). URL-level positions are for the named queries in the audit. Preserve established ownership. No metadata retry on the young October batch.

## October 27, 2026: twelve articles and conversion repairs published

**Latest decision:** the owner approved all ten missing articles and fixes, plus ChatGPT body-fat and lagging-muscle guides. [Audit and historical results](2026-10-27.md); [execution and release record](2026-10-27-execution.md). Published October 27 at 15:13:37 UTC in `7ea85a0f`; all 46 articles and 52 assets match the production build. The supporting CTA copy correction in `d9a9d0ff` is also live (15:23:21 UTC), with all five checks and final 98/98 live comparisons passing.

- All ten dedicated URLs were absent; related review/comparison coverage is preserved. Official US H30/H40 listings cleared the prior hold. Twelve new articles cover app evaluation, hardware/scan interpretation and photo review. These are sourced evaluations and demand tests, not established download winners or hands-on accuracy trials.
- Refreshed `how-to-track-muscle-gain-progress` and `signs-you-are-building-muscle` instead of creating another general gym-progress page. The two new user themes use cautious image prompts and visual/training-record review; photos cannot establish muscle tissue gained or diagnose physical weakness.
- F1 desktop sticky activation repaired; F2 transformation roundup rebuilt with current listings, six screenshots, correct Recomp comparisons and a photo-tool link; F3 current offer/proof copy applied. Body-editor guide now covers three verified current editors. Added contextual inbound links, six commercial recovery links and necessary source schema/style/nearby fact repairs.
- Keep October 15 AI/scanner destination content stable for its settled read and respect the October 22 recomp/visceral hold. Annotate the global CTA repair and new links as interventions. Substantive source corrections include Hevy/Strong, MacroFactor review, Hevy integration, workout roundup and app stack; they affect the interpretation of those pages' results.
- Baseline: final GSC through October 25. All clicks **56,421 / 39,104 (+44.3%)**, blog **15,592 / 14,647 (+6.5%)**, tools **39,259 / 23,001 (+70.7%)**. Historical article traffic leaders are measurement guides. September 12-October 25 ordered article-session Store reach: scanner **45/254**, transformation **48/389**, AI **40/370**, free photos **15/143**. Native arrivals are not verified first-time downloads.
- Apple current 28 days: **1,182 first-time downloads**, including **344 Web Referrer** across all websites. No article-level install attribution or clean prior-28-day comparison. No cross-system conversion rate. Shared Improve/Future has no significant winner; preserve allocation and existing phase clocks.
- Use **October 27 at 15:13:37 UTC** as the boundary. Hold newly changed metadata through **November 6 at 15:13:37 UTC**. First complete new-content window: **October 28-November 24**; settled GSC around **November 27**. Separate discovery, tool/result/Store reach, native arrivals and Apple downloads. Do not expand the adjacent-topic batch based only on early impressions.
- Original comparative device/app trials remain future evidence work. No false firsthand evidence was created. The release record contains 17 manual Google URLs. All twelve new URLs are in the sitemap; fresh GSC inspection returned **85 indexed, twelve new/unknown and one existing 1RM crawled-not-indexed** (unchanged August 21 crawl). IndexNow accepted by Yandex/Seznam/Naver; Bing/aggregator 403 persists. IndexNow does not submit to Google.

## October 22, 2026: F1 and F2 shipped, no new posts

**Latest decision:** owner approved **all**, superseding the pre-approval October 22 review. [Audit](2026-10-22.md) and [execution receipt](2026-10-22-execution.md). Content commit `7b3b3cb9`, live **2026-10-22 22:31:40 UTC**, Worker `decabe69-1708-4976-a320-223981d98307` at 100%; all five remote checks and three-page live parity pass.

- **F1, cluster 5:** the existing `bulk-cut-or-recomp` hub now uses goals, recovery and repeated measurements instead of universal body-fat/FFMI cutoffs and promised outcomes. The exact 50-word answer, five FAQs, metadata/schema and two contextual links support Recomp Reality Checker and Progress Photo Compare. No sibling or merge. Preserve its existing comparison title.
- **F2, cluster 7:** `visceral-fat-appearance` and `visceral-fat-vs-subcutaneous-fat` retain separate appearance/comparison ownership. Photos, pinching and belly firmness cannot measure internal fat; waist is risk screening, and DXA VAT estimates differ from android fat. Comparison now gives appearance a contextual inbound link. Photo bridges document external change only. No treatment guide or conversion forecast.
- All three have the exact approved answers/descriptions and five matched FAQs. April 25 publication dates and all ten assets remain. Corrected cover descriptions and removed duplicate cover rendering. Inventory stays **274 posts / 23 tools / 1,580 blog links**, with no broken links, missing covers or malformed JSON-LD. QA defects **35→32**, schema-contract issues **61→58**, legacy-dash posts **152→149**.
- **Baseline through October 20:** recomp **70/6,594 clicks/impressions** versus 30/4,295; 80 organic sessions and **1/99** ordered Store reach. Recomp tool **22 viewers / 9 starters / 6 results / 2 Store**. Read discovery, navigation, successful tool results and Store actions separately. Appearance **5/625**, **0/30 Store**; comparison **1/3**, **0/17 Store**. Comparison rank is not meaningful. F2's job is factual trust and citation capture.
- **Indexing:** IndexNow Yandex/Seznam/Naver accepted; Bing/aggregator remain 403 authorization failures. Fresh GSC **81/82 PASS**, one 1RM crawled-not-indexed with unchanged August 21 crawl. All three repaired pages PASS, but their crawls precede this release. Google requests are manual; three URLs in the execution receipt. No sitemap resubmission.
- **Measurement:** metadata hold through **November 1 at 22:31:40 UTC**; first complete content window **October 23–November 19**, settled around **November 22**. Start from the production timestamp. The recomp hub is in the fixed 79-post cohort for `ios_inline_desktop_sticky_v3_rollout`; annotate the editorial intervention, preserve the September 29 phase clock, allocation and treatment. The visceral pair is outside the cohort. No causal CTA lift follows from a pre/post change.
- **Held:** no new-post work, no October 15 metadata change before October 25 at 13:53:05 UTC, and no MacroFactor/Hevy comparison before the October 24 settled read and ownership check. Existing October 6/9/15 content windows and new-post gates remain intact. F1/F2 are complete, not pending proposals. No automation created.

## October 22, 2026: review complete, retain two repairs and publish no new posts

**Latest decision record:** [October 22 audit](2026-10-22.md). **Status: Proposed; review mode.**
The October 19 F1/F2 proposals remain unbuilt. This invocation does not approve them.
Only raw receipts, the dated audit and this rolling record changed. No article, tool,
asset, TODO, commit, deployment or indexing submission. Preserve pre-existing edits.

### Current evidence and decisions

- **Final GSC through October 20:** September 23–October 20 versus August 26–September 22.
  Total **54,108 / 34,251 clicks (+58.0%)**, **2,331,851 / 1,804,841 impressions (+29.2%)**.
  Disclosed nonbrand **26,775 / 14,229 (+88.2%)**, brand **710 / 759**; unclassified
  **26,623 / 19,263** stays unclassified. Latest complete week **14,220 / 13,594 (+4.6%)**.
  Current query×page required three pages: **50,255 rows**, not a truncated 25,000/50,000.
- Tools/directory **37,147 / 18,934 clicks**; blog/directory **15,421 / 13,931**.
  Measurement/scanning **10,117 (+20.6%)**, visual reference **1,918 (+9.9%)**,
  recomp **632 (+16.0%)**. AI-body-fat articles **879 (-39.0%)** and rating
  articles **202 (-28.1%)**. Full 13-cluster table in audit; tools are separate.
- Protect the October 15 commercial refresh: AI-body-fat roundup **421 → 159 clicks**,
  impressions **4,979 → 2,767**, CTR **8.46% → 5.75%**, position **5.11 → 5.80**.
  Scanner roundup **200 → 124 clicks**. These are concerns, but only five full
  final-GSC days follow the release; keep metadata through **October 25, 13:53:05 UTC**.
  Exact plural AI-roundup keyword still has no market data, so demand decay is unproved.
- GA4 organic sessions **55,181 / 32,501**, engagement **78.86% / 74.42%**, with the
  September 11 collection-change caveat. Ordered same-path Store reach: AI roundup
  **15/201**, scanner roundup **15/156**, scanning hub **15/750**, free-photo roundup
  **8/71**. These all-channel person denominators are not organic sessions.
  Fresh RevenueCat overview **$2,385 booked MRR, 453 active subscriptions**, provider
  last28d revenue **$2,942**. No SEO-paid revenue total or fresh Apple outcome read.
- Inventory **274 posts / 23 actual tools / 1,580 links**, unchanged. **81/82
  inspections PASS**; both October 15 posts indexed. Only 1RM remains crawled-not-indexed
  with unchanged **August 21** crawl, predating its repair. No broad indexing blockage.
- Market: **20 fresh DataForSEO calls**, including four live SERPs and one seasonal
  Trends check. Overview batches **145/119** and **45/38** requested/returned,
  **157 unique** records; missing means no data. KD calibration median **3.5**.
  AIO database **1,576** references, unchanged, not a live citation census.

### Proposed scope, still awaiting approval

| ID | Scope | Fresh evidence and job |
|---|---|---|
| **F1, first** | `bulk-cut-or-recomp`: preserve URL/title; replace 33-word legacy summary with saved 50-word canonical answer; remove universal body-fat/FFMI cutoffs and guarantees; exact description, five FAQs/schema and style repairs. Contextual anchors **“compare your recomp tracking signals” → /tools/recomp-reality-checker/** and **“compare standardized progress photos” → /tools/progress-photo-compare/**. | **70 clicks / 6,594 impressions** versus 30/4,295; 80 organic sessions, **1/99** ordered Store reach. Two provider rank-5 AIO synonyms, no sampled live citation. Destination **22 viewers / 9 starters / 6 results / 2 Store clickers**. Accuracy and qualified tool activation, no uplift promise. |
| **F2** | `visceral-fat-appearance` and `visceral-fat-vs-subcutaneous-fat`: correct pinch/hard-belly/photo diagnosis, unsupported waist thresholds and fixed depot-loss promises. Saved 50-word answers, accurate metadata and five matched FAQs each. Add **comparison → appearance**, anchor **“why appearance cannot identify visceral fat”**. External-photo tracking links only. | Appearance **5 clicks / 625 impressions**, **0/30** Store reach; comparison **1/3**, **0/17**. Comparison rank is not meaningful. Trust/measurement-accuracy repair; preserve separate intents and avoid treatment-guide expansion. |

All three metadata histories last changed in the May 1 migration; preserve original
April 25 publication dates. Exact descriptions, answers, claim removals, FAQ topics and
sources are in the audit and `local/fix-specifications.json`. F2 adds the second source
and first contextual inbound for appearance. No new assets or URLs. Product-context
absolutes and `visceral-fat-test` remain unapproved backlog, not F3.
**`all` means F1 and F2 only. No new posts.**

### Newly mature reads and ownership

- September 21 registered cohort is now final: **September 22–October 19** versus
  **August 24–September 20**, excluding partial launch day. Free-photo roundup
  **56/106 search clicks**, **71/110 organic sessions**, ordered Store **9/73 vs 4/120**.
  Solo-photo clicks **13/9**, poses **11/1**, main photo roundup **34/34**.
  Comparison/setup tools still **zero search clicks**. Physique Rater **4,532/4,346**
  search clicks; Store **256/4,469 vs 236/3,830**. Mixed, observational outcomes;
  September 29 CTA and later editorial changes prevent causal content claims.
- Winter Arc first 28 days: article **168 clicks / 17,182 impressions**, planner
  **539 / 9,079**, but recent exposure has collapsed from the seasonal peak.
  October 7–13 → October 14–20 article impressions **395 → 26 (-93.4%)**,
  planner **765 → 562 (-26.5%)**. Fresh US Trends fell **17.0%** over those weeks,
  **61.5%** from the September 30–October 6 peak week. Seasonality explains direction,
  not the entire article loss. Both indexed; check page-specific query visibility
  before any rewrite. No seasonal expansion.
- Waist/height remains an ownership trap: property query **54 impressions / 18.39**,
  intended owner **41 / 26.37**. Do not call the intended article striking-distance.
  Lean-body-mass calculator now has **84 owner impressions / 17.48**; preserve this
  existing tool. Chart/women and FFMI have only one substantive shared-query split
  each and retain distinct intents. Rating action belongs to the tool; no merges/siblings.
- Hevy review **480/month, KD12, +127% yearly** still lacks prerequisite review/rating
  queries and original workflow evidence; current SERP includes editorial results.
  Fitbod/GymStreak standalone gates remain unmet. MacroFactor Workouts review is
  **16 clicks / 942 impressions**, but comparison queries have only 1–2 impressions
  per URL. Keep the already-approved comparison held until **October 24** settled
  data and ownership review. Calipers/model/workflow evidence gaps remain.
- Seven founder/product orphans skipped; no SEO orphans. QA issues35/schema drift61/
  long-dash pages152 unchanged. Stale count20→21 is only an age threshold change,
  not a new priority. Weak-link/contextual gaps are diagnostic receipts, not bulk scope.

### Active measurement contracts

- Shared `improve_vs_future_v4_stable_assignment` through complete October 21:
  Improve **4,632 exposed / 263 raw clickers**, Future **4,570 / 228**. Future still
  **30 short of 4,600**, before exclusions. Crossover **10/9,220 people**, **5/9,961
  person-session groups**. No winner/allocation change; eventual ordered exclusive-arm,
  assignment-denominator and nonvisualizer checks still required.
- Visualizer `analysis_rollout_v2`: completed **October 7–20** fortnight has ordered
  assigned clickers **839/6,131 iOS (13.68%)**, **230/2,206 desktop (10.43%)**.
  Cumulative crossover **0/9,413 people**. Keep rollout; no new randomized lift claim.
- Blog `ios_inline_desktop_sticky_v3_rollout`, fixed79-post cohort, complete
  **September 30–October 21**: assigned clickers **138/5,950 iOS**, **15/2,886 desktop**;
  137 iOS clickers have prior material exposure. Crossover **0/9,030 people**.
  October 15 intervention stays annotated; preserve cohort.
- Exact UUID web key → later native resolution → same-identity later positive billing
  event now yields sparse observed paid links: visualizer **1**, blog inline **4**,
  shared Improve **1**; Future/sticky **0**. Corresponding native keys **45/1,274**,
  **21/143**, **16/287**, **9/241**, **0/16**. No summed people, install proof,
  equal-follow-up paid rate or incremental lift. Exclude legacy recoveries and test
  observations; QR visibility is neither click nor scan.
- October 15 photo guidance currently has six full days **October 16–21**. Estimator
  **871 starters / 711 result people / 26 Store**, transformation **389 / 251 / 10**;
  event reaches are not a closed funnel. Errors/unusable outcomes overlap.
  First full week ends **October 22**, read **October 23**; fortnight read **October 30**.
- October 15 metadata hold **October 25, 13:53:05 UTC**; full content
  **October 16–November 12**, age28 **November 12**, settled **November 15**.
  New BodyScan2 and75Hard/Soft totals **0/141** and **0/14** clicks/impressions,
  too young for judgment. 1RM needs a newer crawl.
- September 23 cohort: settled **October 24**; September 24: settled **October 25**;
  September 29 comparisons: age28 **October 27**, settled **October 30**.
  October 6 content settled **November 6**; October 9 content **November 9**.
  Scanner sponsor metadata hold ended October 20; expiry is not a retitle instruction.
- Equal-maturity pricing outcomes were not refreshed; no pricing winner.
  No automation created. New repair clocks start only after approval and verified deployment.

---

## October 19, 2026: review complete, no new posts, two repairs proposed

**Latest decision record:** [October 19 audit](2026-10-19.md). **Status: Proposed; review mode.**
No article, tool, asset, TODO, deployment or indexing submission changed; no commit.
Only the dated audit, raw receipts and this rolling record were written. Preserve all
pre-existing edits in this shared strategy and the invoked skill. October 15 remains
shipped historical scope, not newly approved work.

### Current evidence and cluster bets

- **Final GSC through October 17:** September 20–October 17 versus August 23–September 19:
  **52,783 / 31,584 clicks (+67.1%)**, **2,278,160 / 1,726,998 impressions (+31.9%)**.
  Disclosed nonbrand **25,761 / 12,871 (+100.1%)**, brand **715 / 729**; unclassified
  **26,307 / 17,984** stays unclassified. Latest full week **13,736 / 13,690 (+0.34%)**.
  Tools/directory **35,782 / 16,908**, blog **15,432 / 13,369**. Do not call the current
  week accelerating just because the longer comparison is strong.
- Measurements/scanning **9,995 clicks (+24.5%)**, visual reference **1,909 (+14.7%)**,
  progress photos **920 (+18.1%)**, recomp **628 (+21.2%)**. AI body-fat articles
  **964 (-32.5%)**, rating articles **214 (-23.8%)**. All 13 clusters in the audit.
- **Protect money owner:** `best-ai-body-fat-apps` **449 → 182 clicks**, impressions
  **5,215 → 2,905**, CTR **8.61% → 6.27%**, position **5.26 → 5.53**. The former
  “position improved” explanation no longer fits this window. Only two full final-GSC
  days follow October 15's refresh; no verdict on that repair. Exact plural market
  keyword has no data, so national-demand decay remains unproved.
- **Business:** GA4 Organic Search **53,708 / 29,969 sessions**, engagement
  **78.66% / 73.10%**, with September 11 collection-change caveat. Ordered same-path
  Store reach: scanner roundup **23/181**, AI-body-fat roundup **16/229**, scanning hub
  **15/816**, free-photo roundup **9/75**. All-channel PostHog reaches are separate
  from organic sessions. RevenueCat fresh overview **$2,389 booked MRR, 453 active
  subscriptions**, provider last28d revenue **$3,112**; no SEO-paid attribution and
  no current Apple download read.
- **Indexing/inventory:** **274 posts / 23 actual tools / 1,580 links**. No broken
  links, missing covers, malformed JSON-LD or SEO-lane orphans; skip seven
  founder/product orphans. **77/78 inspections PASS**, including both October 15
  posts. Only 1RM remains crawled-not-indexed with the unchanged August 21 crawl;
  its October 15 repair has not been evaluated by that verdict.
- **Fresh market:** 19 DataForSEO calls; 136 first-batch terms / 111 returns,
  second batch 14 / 13, 120 unique returned terms overall. Mostly October-updated
  overview records now include September volume; older ranked records can still
  carry August figures. Missing values are never zero. KD calibration median3.5.
  AIO database records **1,576**, not a live citation census. Six competitor gaps
  show no justified new cluster or direct-app review opportunity.

### October 19 proposed scope

| ID | Concrete scope | Evidence and intended outcome |
|---|---|---|
| **F1, first** | `bulk-cut-or-recomp`: keep URL/title; replace 33-word legacy summary with saved 50-word canonical answer; replace BF/FFMI cutoff rules with goal/training/recovery framework; correct truncated description, FAQs/schema and visible long dashes; contextual links to `/tools/recomp-reality-checker/` (“compare your recomp tracking signals”) and `/tools/progress-photo-compare/` (“compare standardized progress photos”). | **65 clicks / 6,299 impressions** versus 29/4,059; two provider rank 5 AIO records for recomp/cut synonyms, not confirmed in current live AIO. **1/96** Store reach,77 organic sessions. Destination **23 viewers / 10 starters / 6 results / 2 Store clickers** is sparse. Job: accurate C5 hub discovery and existing-tool activation; no uplift promise. |
| **F2** | `visceral-fat-appearance` and `visceral-fat-vs-subcutaneous-fat`: correct pinch/hard-belly diagnosis, photo/AI organ-fat inference, unsupported waist thresholds and depot-change guarantees; each gets saved 50-word answer plus accurate metadata/FAQ/schema. Keep appearance vs comparison intents. Add contextual link **in comparison → appearance**, anchor “why appearance cannot identify visceral fat”; external-photo tracking bridge only. | Appearance **5 clicks / 608 impressions**, Store **0/30**; comparison **1 click / 3 impressions**, Store **0/13**. No reliable comparison rank, no live AIO citation. Medical SERPs and low conversion make this an accuracy/trust repair, not new competitive expansion. Existing appearance inbound plus new contextual source yields2 sources/1 contextual. |

All three target metadata histories end at the May 1 migration, safely outside current
holds; original publication remains April 25. Exact titles, descriptions, claim removals,
50-word answers, FAQ topics and sources are in the audit and raw local specifications.
F2 is a narrow measurement-accuracy repair, not a new treatment guide. Product-context's
remaining competitor/DEXA absolutes are **unapproved backlog, not F3**. Do not silently
expand into `visceral-fat-test`, which has a 47-word visible legacy answer and its own
older claims needing separate review.

Recommendation: **`all` = F1 and F2 only**; no new posts. F1 first. Neither is built.

### Ownership, holds and ruled-out hypotheses

- Fresh live briefs saved for recomp/cutting, visceral appearance, visceral comparison
  and Hevy review. Recomp remains the existing hub. Visceral SERPs favor medical
  explanations; repair current claims without opening more YMYL pages.
- Hevy review **480/KD12/+127% yearly** still has no prerequisite review/rating
  query family in complete GSC query×page; original workflow evidence also missing.
  Editorial review results exist, so do not revive “no editorial SERP” reasoning.
  Fitbod/GymStreak standalone brand gates remain unmet; Fitbod examples have at most
  seven impressions and GymStreak none on the four-way owner.
- MacroFactor Workouts/Hevy **40/month, KD/yearly no data** remains previously approved
  but held: prerequisite age October 21, settled read around October 24, then shared-query
  check. Calipers still requires original technique assets. Cal AI/MyFitnessPal and
  RENPHO Nova need original workflow/model evidence. No new tool or page factory.
- Waist/height property's49 impressions at 18.41 do **not** make the intended owner
  striking-distance: that article has 38 query×page impressions at 27.95; another URL
  contributes favorable positions. Preserve owner and investigate before any retitle.
- Chart/women shared queries have no pair with≥10 impressions on both; FFMI has one
  substantive split (ffmi22) but distinct reference intents; rating tool owns actions.
  No merge and no rating sibling. Query ownership precedes a new-URL proposal.
- October 15 BodyScan2 and 75Hard/Soft are now indexed; **0/67 and 0/3** search
  clicks/impressions are too young. September 29 comparisons all indexed,
  **45 clicks / 3,233 impressions**; do not declare winners before their maturity dates.

### Active measurement contract

- October 15 metadata hold through **October 25 13:53:05 UTC**; first complete photo
  week October 16–22, read **October 23**, fortnight read **October 30**.
  Only three completed operational days exist now. Content window
  October 16–November 12; new posts age 28 **November 12**, settled read **November 15**.
- 1RM: await a crawl newer than October 15; preserve its repair through October 25.
  Manual Google recrawl remains previously documented, not performed by this review.
- Shared Improve/Future through October 18: **4,306/4,236 exposed**,246/205 raw
  clickers, below 4,600/arm. Crossover9/8,558 people and 5/9,219 person-session groups.
  No winner/allocation change; final ordered exclusive-arm and nonvisualizer read required.
- Visualizer rollout October 12–18: ordered assigned408/2,985 iOS and 97/1,093 desktop;
  crossover0/7,363 people. First full fortnight endsOctober20, readOctober21.
  Frozen October 6 randomized evidence stays separate.
- Blog rollout September 30–October 18,19 days:116/5,144 iOS and 13/2,465 desktop assigned
  clickers; crossover0/7,803. Fixed79-post cohort unchanged; October 15 edits are an
  intervention, not randomized lift.
- Exact later native arrivals: visualizer41/998 keys; inline17/121; sticky0/14;
  shared Improve14/270, Future7/216. These are arrivals, not installs/paid outcomes.
  QR visibility remains outside click denominators.
- September 21 content settled aroundOctober22; September 23 five-post cohort ageOctober21/
  settledOctober24; September 24 seven-post cohort ageOctober22/settledOctober25;
  September 29 four comparisons ageOctober27/settledOctober30. Full per-slug list in audit.
- October 10 scanner sponsor metadata hold endsOctober20; October 12 attributed copy
  is a separate intervention. October 9 metadata hold endedOctober19 21:18:15 UTC,
  full content read~November 9. October 6 full content read~November 6.
- Annual-price test still running; all-age 49/813 vs58/865 paid is not equal-D28.
  September 26 monthly phase earliest D28 approximatelyOctober24. No pricing winner.
- No recurring automation created. Proposed repairs start their own clocks only after
  approval and verified deployment.

---


## October 15, 2026: full approved batch shipped

Owner approved **P1–P2 and F1–F4**; all shipped in `0c20a176`, verified live at **13:53:05 UTC**. [Execution and release record](2026-10-15-execution.md) supersedes the October 14 Proposed status; historical metrics remain dated October 11 final GSC / October 13 operational evidence. BodyScan 2 owns new-generation discovery; the original Withings review retains original-model ownership. 75 Hard vs 75 Soft is one adjacent experiment, not a new series commitment.

F1 improves the initial photo choice and bounded failure diagnostics while retaining recovery and CTA allocation. F2 refreshes both commercial roundups with five available US apps, new screenshots and truthful offer/privacy/evidence language. F3 repairs original Hume/Withings model and pricing claims. F4 repairs existing 1RM copy/schema and adds two inbounds while keeping arithmetic unchanged. New articles have three approved contextual inbound links each. No new tool was added.

Live US App Store lookup did not return bodyfatAI, Formfy or the old Recomp ID. The five current listings used are GainFrame, Spren, trackBod, Recomp AI and MeThreeSixty; the new Recomp listing is a distinct current ID. trackBod has a publisher App Store link because its listing supplied no verifiable standalone site. Do not revive unavailable products from stale screenshots or pretend a published-source evaluation was hands-on.

Current measurement contract: hold changed metadata through **October 25 at 13:53:05 UTC**. First complete photo week October 16–22 (read October 23), fortnight October 16–29 (read October 30); first complete content window October 16–November 12, settled GSC around November 15. New URLs reach 28 days November 12. No outcome is established at launch. Keep fixed 79-post CTA cohort unchanged; editorial refreshes are an intervention on affected pages, not evidence of treatment lift. Existing October 6/9 and September 29 windows remain in force. IndexNow accepted all 17 changed URLs via Yandex/Seznam/Naver; Bing and aggregator retain 403. Fresh 74-URL GSC sweep: 71 PASS, new articles unknown and too young (November 12 age / November 15 settled read), 1RM still crawled-not-indexed with its August 21 crawl. The F4 repair is live; request recrawl and confirm a newer crawl before judging it. Exact receipts live in the execution record.

## October 14, 2026: review complete, two posts and four fixes proposed

**Latest decision record:** [October 14 audit](2026-10-14.md). **Status: Proposed.**
Review mode only. Nothing published, committed, submitted for indexing or added to
`TODO_SEO.md`. October 14 IDs below do not reopen October 6/9 shipped scope.
Raw receipts: `analytics/raw/2026-10-14/seo-cycle/` (67 JSON files). Preserve the
pre-existing local edits in this strategy and the invoked skill.

### Current evidence

- **Final search through October 11:** September 14–October 11 versus August 17–September 13:
  **50,273 / 26,340 clicks (+90.9%)**, **2,153,456 / 1,536,097 impressions (+40.2%)**.
  Disclosed nonbrand **24,214 / 10,089 (+140.0%)**; brand **772 / 703**; anonymized
  queries stay unclassified. Latest full week **13,621 / 13,332 (+2.2%)**.
  Tools/directory **33,481 / 13,155** clicks, blog **15,149 / 12,014**.
  GA4 organic sessions **50,447 / 23,853**, engagement **78.59% / 72.94%**; retain
  September 11's collection-change caveat. No fresh financial/RevenueCat snapshot.
- **Cluster direction:** measurements/scanning **9,592 clicks (+36.2%)**, visual
  references **1,913 (+28.8%)**, progress photos **939 (+25.9%)**, recomp **622
  (+47.7%)**. AI body-fat articles **1,075 (-23.5%)**, rating articles **227
  (-27.5%)**. Tool winners remain separate: Visualizer **21,619**, Rater **4,606**,
  photo estimator **3,708** clicks. All 13 clusters are tabulated in the audit.
- **Commercial owner:** `best-ai-body-fat-apps` **467 → 232** clicks while average
  position improves **5.46 → 5.29**; this does not demonstrate a rank collapse.
  It still has **21 Store clickers / 288 visitors**; `best-body-fat-scanner-apps`
  has **22/186**. F2 repairs verified stale offers and unsupported claims.
- **Inventory/indexing:** **272 posts / 23 actual tool URLs / 1,571 internal links**,
  no broken links, missing covers or malformed JSON-LD. All seven orphans remain
  founder/product lane; skip. **61/62 valid inspections PASS**: 39/39 article/watch
  URLs and 22/23 tools. The existing 1RM calculator is **Crawled - currently not indexed**,
  successful August 21 crawl, indexing allowed, matching canonical, in sitemap.
  Exclude the mistakenly inspected literal dynamic-route placeholder from all counts.
- **Publishing:** last new batch September 29; its four indexed comparisons now have
  **29 clicks / 2,016 impressions**. Judge after October 27 age / approximately
  October 30 settled read. October 6/9 were fixes; October 10 changed the sponsored
  scanner placement. Bicep's full checkpoint has **405 clicks / 84,909 impressions /
  0.477% CTR / position 5.99** versus **473 / 80,521 / 0.587% / 5.60**; no win
  established, before period includes September 24 edits. No new bicep title proposed.

### October 14 proposed scope

| ID | Concrete scope | Decision and business job |
|---|---|---|
| **P1** | **Withings BodyScan 2 for Lifters: Features, Costs and Tracking Limits**; `withings body scan 2`, US 4,400/month, KD9 | Stronger new-content bet, C3. Sourced evaluation, not an invented hardware test. Preserve original-model review/comparison. Inbounds from `withings-body-scan-review`, `best-body-composition-scales`, `best-smart-scales-apple-health`; exact anchors and live SERP brief in audit. Bridge to photo estimator. Scale-specific Store conversion is weak; this is a discovery experiment. |
| **P2** | **75 Hard vs 75 Soft: Rules, Recovery and Tracking Your Progress**; US 1,900/month, KD no data, +50% yearly | One optional adjacent experiment, C5/C4. Official rules and clinical context, repeatable photo tracking; no weight-loss guarantees. Inbounds from `winter-arc-challenge`, `how-often-progress-photos`, `take-progress-photos-by-yourself`; exact anchors in audit. Link to existing photo setup/compare tools. No current site query evidence; do not expand to a series. |
| **F1, first** | Estimator/transformation photo guidance and failure diagnostics | Reuse compact framing guidance before photo selection and after transformation quality/multiple-person rejections. Preserve existing fresh-picker/Blob fallback, form values, safety handling and CTA experiments. Add bounded source/stage diagnostics, never private photo payloads. October 7–13 starters/results: estimator **959/786**, transformation **435/252**. Exact copy, error counts and recovery evidence in audit. |
| **F2, second** | `best-ai-body-fat-apps`, `best-body-fat-scanner-apps`, factual product-context/writer-spec tier references | Correct old $5.99/universal-free-limit copy and unsupported universal accuracy claims; reconcile current app availability, screenshots and ratings; synchronize FAQs/schema. Use current in-app price wording. Proposed honest titles and exact replacement copy in audit. Preserve CTA assignment; annotate edits and start a new metadata hold on deployment. |
| **F3** | Original Hume Body Pod and Withings Body Scan reviews | Correct model boundaries, unsupported DEXA/superiority/privacy claims, outdated app offer and FAQs. Two saved 50-word answers. Preserve original-model ownership; distinguish newer generations. Add photo-comparison bridge. Hume has a provider rank-1 price citation but **0/109** Store reach; Withings **0/26**. Trust repair, not proven revenue. |
| **F4, lower priority** | Existing 1RM calculator plus two contextual inbound links | Remove unsupported 2–3% accuracy and averaging-bias claims from body/schema; add 100 kg × 5 worked example and formula spread. Link from `strength-standards` and `beginner-intermediate-advanced-lifter`; reciprocal strength-calculator link. Preserve arithmetic. Reinspect after any deployment; indexing cause remains unproved. |

Preferred core batch: **`posts 1, fixes 1-3`**. F1/F2 first, then P1/F3. P2 can restart
cadence with one distinct adjacent test; F4 follows higher-value work. `all` means
P1–P2 and F1–F4 only. No new tool, blanket cleanup, extra rating URL or page factory.

### Market timing and holds

Fresh Google Trends complete weeks September 30–October 6 versus October 7–13:
**Winter Arc -54.9%**, **75 Soft -10.5%**, Cal AI roughly flat. BodyScan 2 is too sparse
to diagnose a weekly move. Database annual growth is separate: BodyScan 2's +43,900%
comes from a tiny launch base, while its latest database month is -56%. Neither P1
nor P2 is a verified current breakout. Existing Winter Arc and Gravl/Fitbod owners
already cover those opportunities. Missing September 19–21 graph days prevent a
complete 28-day comparison; mixed sparse-object/array trend values were normalized.

Hold Cal AI/MyFitnessPal until original workflow evidence and a clearer site bridge;
official acquisition changes its framing. Hold RENPHO Nova standalone pending original
model-specific evidence, broad DEXA-cost expansion because of mixed local/medical intent,
and Hevy/Fitbod/GymStreak reviews under prior evidence gates. **MacroFactor Workouts/Hevy
remains approved but held** to October 21 age / October 24 settled read. Calipers still
requires original technique assets. Live long-torso SERP remains clothing/style-heavy;
preserve its existing owner. DataForSEO has **1,527 AIO reference records**, not a live
citation census; Hume's cited factual defects are included in F3.

### Current rollout and measurement contracts

- Visualizer `analysis_rollout_v2`, October 7–13 ordered assigned clickers:
  **426/3,010 iOS (14.15%)**, **116/1,064 desktop (10.90%)**. Keep Analyze my photo.
  Current phase crossover **0/4,493 people**. Exact later native arrivals **27/626
  web click keys**, not verified installs or paid outcomes. Next full fortnight ends
  October 20, read October 21. Frozen randomized v1 remains separate.
- Blog `ios_inline_desktop_sticky_v3_rollout`, September 30–October 13:
  **84/3,832 iOS (2.19%)**, **8/1,806 desktop (0.44%)**; 83 iOS clickers have prior
  ordered material exposure. Phase crossover **0/5,832 people**. Later native joins
  **14/89 inline**, **0/9 sticky**. QR visibility is not a scan; deterministic rates
  are not randomized comparisons.
- Shared Improve/Future: **3,755/3,698 exposed**, **217/185 raw clickers**; below
  **4,600 per arm**. Crossover **9/7,467 people**, **5/8,039 person-session groups**.
  Do not declare a winner or change allocation. Eventual registered read must use
  ordered exclusive-arm metrics and retain nonvisualizer sensitivity.
- Preserve October 6 metadata hold through **October 16 13:16:11 UTC**, October 9
  through **October 19 21:18:15 UTC**. October 10 sponsor change is a separate
  intervention; preserve its metadata through October 20 if modified. All later
  content-age/read dates and proposed-work clocks are in the audit.

---

## October 9, 2026: F1-F3 shipped, no new posts

**Latest decision record:** [October 9 audit](2026-10-09.md). **Status: Shipped.**
F1-F3 and both contextual inbound links are live in `cd7a33eb` since **October 9, 21:18:15 UTC**. All five pages and the 576-page build passed verification. IndexNow accepted 3/5; existing Bing authorization failure remains. Post-release GSC inspection: **56/56 PASS**, including the five changed pages; this does not establish a fresh crawl. See the [execution receipt](2026-10-09-execution.md).
Changed metadata is protected through **October 19 at 21:18:15 UTC**. First full content window: **October 10-November 6**, settled around **November 9**.
Preserve the October 6 shipped changes below. October 9 F1-F3 are new proposal IDs,
not a reopening of the previous run's approved scope.

- **Search through October 6:** September 9–October 6 versus August 12–September 8:
  **47,646 / 21,645 clicks (+120.1%)**; disclosed nonbrand **22,520 / 7,540
  (+198.7%)**; brand **747 / 724**. Latest week **13,519 / 12,775 (+5.8%)**.
  Tools/directory **30,987 clicks**, blog **15,110**. GA4 Organic Search
  **47,421 / 19,345 sessions**, engagement **77.93% / 72.28%**; September 11's
  collection change makes behavioral pre/post comparisons descriptive.
- **Coverage:** 51/51 recent/zero-impression/watch URLs PASS, including September 29's
  four comparisons. Scope ages forward, not a decline from the earlier 54-URL sweep.
  **272 posts / 1,574 internal links**, no broken links or missing covers, no SEO-lane
  orphans. All seven orphans are founder/product-lane; skip cleanup.
- **Mature batch:** September 6 articles, first full September 7–October 4 window:
  **131 clicks / 16,359 impressions**. Hume/RENPHO 50, Evolt 25, Arboleaf 15,
  Gravl 13, ZOZOFIT 12. Subsequent edits/adjacent publications are intervening events.
  Hume/RENPHO's separate current business window has 0 Store clickers / 85 canonical
  visitors; discovery is demonstrated, paid value is not.
- **Protect money owner:** `best-ai-body-fat-apps` 468 -> 287 clicks, impressions
  5,821 -> 3,561, position improves 5.57 -> 5.04, CTR 8.04% -> 8.06%.
  26/345 current canonical-path Store clickers. No evidence-backed snippet retitle.
  Exact plural keyword is no data; national demand decay is unproven.
- **Bicep checkpoint:** September 27–October 6 289 clicks / 59,430 impressions /
  0.486% CTR / position 6.10 versus September 16–25 338 / 58,849 / 0.574% / 5.59.
  No win. September 24 content changes contaminate the before interval. Hold through
  October 10 complete days; settled second read around October 13 before a title decision.

### October 9 shipped scope (original evidence)

| Item | Concrete scope | Business/search job |
|---|---|---|
| **F1, first** | `visceral-fat-level`: legacy visible answer is 65 words despite inventory 0. Replace with the saved 51-word canonical answer; correct unsupported CT bands, exact fluctuation magnitudes and photo-to-visceral inferences; repair truncated metadata/schema/FAQ. Exact replacement text in audit. | 69 clicks / 8,449 impressions; narrower database AI citations. 0 Store clickers / 134 visitors. Accurate device interpretation -> `visceral-fat-test`; photo comparison only for external appearance. |
| **F2** | `jefit-vs-hevy`: 61 -> saved 50-word answer; acknowledge Hevy private photo comparison and entered measurements, correct old allowances/inference wording and source current product facts. Contextual links from `hevy-vs-strong` and `best-workout-tracker-apps`, exact anchors in audit. | 47 clicks / 743 impressions; **live AI Overview citation**. 0/53 Store reach; partner-adjacent discovery -> Hevy integration / Physique Rater. No proven conversion lift. |
| **F3** | `natty-limit`: missing answer -> saved 50-word block; remove personal FFMI ceiling/drug-use certainty, unsupported female limits and training-time guarantees; correct five FAQs/social description; calculator bridge. | 37 clicks / 5,039 impressions; provider rank-1 AI reference, live organic #6. Live AIO asynchronous, citation unconfirmed. 1/99 Store reach. Accurate discovery -> FFMI Calculator. |

**No new posts.** Hevy review family has only one GSC impression on the prerequisite
comparison; Fitbod/GymStreak have none on the four-way owner. Hevy's October 9 live
SERP now includes editorial comparisons as well as videos/forums/vendor/app results;
do not repeat October 6's editorial-free characterization. The site-specific evidence
and original-test gates still fail. Hevy app review 480/KD12/+84% yearly; Fitbod review
1,000/KD2/-28%; GymStreak 10/KD22/yearly no data. MacroFactor Workouts/Hevy remains
**approved but held** to October 21 age / October 24 settled read; fresh volume 30,
KD/yearly no data. Calipers still requires original technique assets; 3,600/KD9/-34%.

`bulk-cut-or-recomp` remains a future claim/schema review, **not an F4 proposal**.
It has a 33-word legacy short-version callout rather than no visible explanation.
Its live comparison SERP does not justify another URL. `body recomposition vs cutting`
is 170/KD2/+50%; the existing owner is preserved. Pure typography expansion of a legacy
answer is insufficient when its claims need correction.

### Current rollout / measurement state

- Visualizer `analysis_rollout_v2` through October 8: iOS 1,193 assigned / 1,156 viewed /
  163 clickers; desktop 440 / 433 / 45. No observed phase crossover among 1,633 people.
  Exact native arrivals 10/220 phase-tagged web click keys; sparse app arrivals, not
  proven installs/paid. QR shown to 427 people, not scans. Only two complete post-release
  days. First full week October 7–13; two weeks October 7–20. Frozen v1 stays separate.
- Blog first full week September 30–October 6: iOS 39/1,918 assigned clickers,
  desktop 4/865. Through October 8, crossover 0/3,791 people and 0/4,165 person-session
  groups. Deterministic device rollout remains descriptive; no new randomized claim.
  Full 14 days end October 13, read October 14. Exact later app arrivals through October 8
  are inline 10/51 click keys, desktop 0/6; no paid claim.
- Shared Improve/Future: 3,275/3,226 exposed, 192/158 clickers; still below 4,600/arm.
  Crossover affects 8/6,513 people and 5/6,996 sessions. These raw reaches are not the
  ordered exclusive-arm decision analysis. Keep collecting and exclude crossover at readout.
- Body Visualizer 19,311 rolling GSC clicks. Winter Arc Planner 474; October 2–8:
  87 result people, 56 exporters, 10 Store clickers, 3 Android-email people. Seasonal
  interval differs from prior run; existing assets remain owners.
- Twenty current DataForSEO calls; 110 unique keywords requested, 99 returned. Missing
  values remain no data. Median KD of ten high-click top-10 calibration queries is 4.
  1,271 AI references is provider database visibility, not a live census. Six competitor
  gap slices and unknown-win continuation support existing ownership; no new cluster.
- Product-context, writer-spec pricing/allowances and app-marketing context are stale.
  October 1 operating records remain the dated business baseline. No fresh Apple/RevenueCat
  read or financial claim this run. Annual original D28 October 13, monthly-price phase
  no earlier than approximately October 24.

Measurement windows below continue unchanged: September 16 -> settled October 17;
September 19 -> October 20; September 21 -> October 22; September 23 -> October 24;
September 24 -> October 25; September 29 comparisons -> October 30. October 6 jawline
metadata protected through October 16 at 13:16:11 UTC, content window October 7–November 3,
settled around November 6. Proposed fixes gain new clocks only after verified deployment.
All recent article age gates are tabulated in the October 9 audit. No recurring follow-up created.

---

## October 6, 2026: F1-F4 shipped

**Latest decision record:** [October 6 audit](2026-10-06.md). Owner approved **All**:
F1-F4 only, no new posts. Live in `15ef1dc9` since **October 6, 13:16:11 UTC**. Checks passed; all six URLs
return 200. IndexNow accepted 3/5; the post-release GSC sweep is 59/59 PASS. See [execution receipt](2026-10-06-execution.md) for release,
indexing and exact measurement boundaries. Older notes below are historical.

- **Search:** final through October 3. September 6–October 3 versus August 9–September 5:
  **44,743 / 19,729 clicks (+126.8%)**, disclosed nonbrand **20,669 / 6,722 (+207.5%)**,
  brand **711 / 715**. Latest week **13,206 / 12,151 (+8.7%)**. Tools/directory
  **28,256 clicks**, blog **14,970**. GA4 Organic Search **44,115 / 17,992 sessions**;
  collection changed September 11, so behavioral pre/post comparisons remain descriptive.
- **Indexing/inventory:** **54/54 inspected URLs indexed**, including all four September 29
  comparisons. Those four have **5 clicks / 526 impressions** and remain young. Inventory
  **272 posts, 1,571 internal links, zero broken links, no SEO-lane orphans**. All seven
  orphans are founder/product pieces; skip an SEO link-cleanup batch for them.
- **Cluster bets:** tools and measurement references remain strongest. Body Visualizer
  **16,807 search clicks**; Winter Arc Planner **406**, its article **156**. Latest full
  website week September 29–October 5: planner **262 result people, 164 exporters,
  30 Store clickers**, plus 10 Android-email people. Existing seasonal assets are working;
  do not create another planner, privacy editor or timelapse tool.
- **Protect commercial owners:** `best-ai-body-fat-apps` drops **470 -> 325 clicks** while
  position improves **5.69 -> 4.90** and CTR improves **7.67% -> 8.54%**. It still has
  **35 Store clickers / 377 canonical-path visitors**. This is not demonstrated rank loss;
  no retitle proposed. Exact plural market keyword has no current provider record.
- **Rating ownership:** `rate-my-physique` **158 -> 55 clicks**, but the tool takes
  **458** disclosed `rate my physique` clicks versus article **15**, and `rate my body`
  **345 versus 6**. Fifty shared queries confirm overlap, not a reason to delete useful
  explanation or add a sibling. Preserve September 16 bridge observation through October 14,
  settled around October 17. Rating-cluster blog decline is not a tool-conversion decline.

### Approved scope F1-F4

| Item | Concrete decision | Business job and evidence |
|---|---|---|
| **F1, first** | Body Visualizer: roll out existing **Analyze my photo** to eligible iOS/desktop, close `four_treatments_v1`, create deterministic `analysis_rollout_v2`; preserve Android/email behavior, QR/direct attribution and the separate Improve/Future test. 142 tool tests, 10 report tests, desktop/mobile/Android browser checks and the 576-page build passed. | Mature web clickers **286/2,032 (14.07%)** versus Direct **47/2,196 (2.14%)**; 20.69 days and all arms above 1,600. SRM p=.0806. Removing all-event crossovers leaves **286/2,032 versus 47/2,195**. Store-click sensitivity supports it; exact native arrivals **9 vs 5** are too sparse for install/paid claims. |
| **F2** | `body-fat-visible-jawline-men`: add missing 40–60 word answer, replace precise face-type BF targets/deadlines with uncertainty, correct matching FAQs, use the exact title/description in the audit. Keep general face-fat sibling distinct. | **289 clicks / 24,080 impressions**, provider-recorded AI references; one Store clicker / 358 canonical-path visitors. Supports the photo estimator with its explicit inability to measure facial fat. Accuracy/citation job, not promised conversion lift. |
| **F3** | `skinny-fat-to-muscular`: 61-word answer -> 40–60; correct seven FAQ/schema mismatches and visible long dashes; remove guarantees and add “compare standardized progress photos” -> `/tools/progress-photo-compare/`. Preserve title/description apart from required dash punctuation; remove the misleading Twitter scale claim. | **46 clicks / 5,504 impressions**, provider-recorded AI references, zero Store clickers / 98 canonical-path visitors. Supports repeatable personal-photo comparison; current comparison tool has five weekly result people. |
| **F4** | Add contextual links **from** `average-hip-size-women`, `average-waist-size-men`, `ideal-body-measurements-men` **to** `average-thigh-size`, using the exact anchors in the audit. Target metadata/content stay unchanged. | **787 clicks / 79,849 impressions**, only one inbound link. Measurement discovery/internal navigation; zero Store clickers / 817 visitors. Target already returns readers to measurement hub -> Body Fat Visualizer. |

**No new post proposed.** Fresh US DataForSEO and five saved live SERPs support these decisions:
Hevy app review **480/KD12/+84% yearly** held because the sample is community/store/review
platforms and existing review-family evidence is two impressions; Fitbod review
**1,000/KD2/-28%** held because the map's site-specific brand-query gate is unmet and no original
test was collected. Do not turn these holds into approved work. The prior approved
**MacroFactor Workouts vs Hevy remains held** to October 21 age / around October 24 settled read;
fresh volume is 30, with **KD and yearly trend no data**, not the previous KD reused.

Exact-query targets for fixes: `body fat percentage face` **140 / KD no data / -48% yearly**;
`skinny fat to muscular` **390 / KD10 / -19%**; `thigh measurement` **880 / KD no data /
yearly no data**, with 1,342 GSC impressions at 7.9. These are repairs to established owners,
not new declining-market expansion. The live face query cites `face-fat-and-body-fat`;
database rank-1 jawline references are a separate, earlier observation.

### What was tried and what remains under observation

- September 29 upload recovery is active: estimator **107 recovery starters / 40 later
  recoveries / 42 later results**; transformation **92 / 42 / 48** through October 5.
  Android raw-file errors remain (estimator 19 people, transformation 10). Do not call
  recovery eliminated errors or attribute a before/after change causally.
- Shared Improve/Future stays collecting: **2,955 / 2,939 exposed**, below **4,600/arm**.
  New blog rollout remains separate from old randomized v2: iOS **36/1,753 assigned**
  clickers, desktop **3/788**, six complete post-release calendar days. First seven-day
  read September 30–October 6, available October 7. QR visibility is not a scan.
- Twenty DataForSEO calls; 113 unique keywords requested, 96 returned. Missing records,
  difficulty and yearly trends remain no data. The 1,271 AI-reference total is provider
  database visibility, not a live-verified citation census. Top sample answer blocks are
  healthy; targeted deficiency slice identifies F2/F3. Broad nutrition/medical competitor
  gaps are outside this product's content priorities.
- October 1 operating records still identify first-period product value/return as the
  constraint. No new App Store Connect/RevenueCat financial read here. Annual-price
  original D28 October 13, shared $9.99 monthly phase earliest D28 around October 24.

### October 6 release observation

Hold the jawline metadata through **October 16 at 13:16:11 UTC**.
First complete rollout week: October 7-13; two weeks: October 7-20. Review v2
assignment, exposures, clicks, errors, QR visibility and exact native arrivals
separately from frozen v1. Full content window: October 7-November 3, settled GSC
around November 6. F4 also includes source dash/schema repairs, so label it a
combined internal-link/editorial change. Target `average-thigh-size` remains untouched.

### Measurement windows to carry forward

| Posts / change | Fair observation date |
|---|---|
| September 3 `dexa-scan-body-fat-percentage`, `inbody-vs-dexa` | Settled full 28-day window now available; protect ownership. |
| September 6 `arboleaf-scale-review`, `bodyspec-review`, `cronometer-vs-macrofactor`, `evolt-360-body-scan-accuracy`, `gravl-app-review`, `hume-vs-renpho`, `oxiline-scale-review`, `styku-body-scan-accuracy`, `weight-watchers-body-scanner-review`, `zozofit-review` | Age 28 October 4; full September 7–October 4 data not yet final, read around **October 7**. |
| September 7 `rirlift-vs-hevy` | Full days through October 5, settled around **October 8**. |
| September 26 `average-bicep-size` snippet | Ten days October 6 at release time; final data only through October 3. Read around **October 9**. |
| September 16 `gravl-vs-fitbod`, Lean Body Mass Calculator, rating bridge | October 14 age/full-window checkpoint; settled around **October 17**. |
| September 19 `winter-arc-challenge`, Winter Arc Planner | October 17; settled around **October 20**. |
| September 21 progress-photo/physique refresh | Full September 22–October 19; settled around **October 22**. |
| September 23 `blur-faces-iphone-gym-photos`, `fitbod-vs-hevy`, `hume-vs-withings`, `macrofactor-workouts-review`, `pump-vs-no-pump-progress-photos`, Privacy Editor, Timelapse Maker | October 21 age gate; settled around **October 24**. |
| September 24 `best-ai-fitness-apps-for-athletes`, `bicep-length`, `body-fat-scale-third-party-app-ios`, `body-scanning-platforms-for-coaches`, `meta-muse-fitness-tracking`, `meta-muse-workout-plan`, `shoulder-to-hip-ratio` | October 22 age gate; settled around **October 25**. |
| September 29 `oxiline-vs-hume`, `renpho-vs-withings`, `withings-body-smart-vs-body-comp`, `bod-pod-vs-dexa` | October 27 age gate; settled full-day read around **October 30**. |

The full dated audit includes all recent post rows, exact fix replacements/anchors, live result
URLs and features, business denominators, limitations and approval syntax. No recurring follow-up
was created. Preserve prior first-person device-test/caliper holds; do not revive a page factory.

---

> **September 29 execution, approved `all`:** Four comparisons (Oxiline/Hume, RENPHO/Withings, Body Smart/Comp, BOD POD/DEXA), their exact inbound links, F1 device rollout, F2 upload recovery and F3 Winter Arc links are live in `81187297` as of **September 29, 17:33:40 UTC**. All 30 production checks passed. IndexNow accepted by Yandex, Seznam and Naver; Bing/aggregator remain 403. Google indexing of the new pages is not yet established. Deployment and indexing status: [execution receipt](2026-09-29-execution.md). P5 MacroFactor Workouts vs Hevy is **approved but held** until the October 21 age gate and settled read around October 24. No fifth draft or URL exists. New articles have a 28-day age gate of October 27, with settled GSC around October 30.
> **New blog phase:** `ios_inline_desktop_sticky_v3_rollout`. iOS inline, desktop sticky, Android prior choices preserved. Desktop clipping discovered in visual QA is repaired and must be annotated as a separate rendering change. Do not pool this deterministic rollout with the completed randomized phase or claim its device subgroup was independently powered. Body Visualizer and shared tool result experiments remain unchanged.




> **Latest review: September 29, 2026.** [Review evidence and approval](2026-09-29.md). GSC final through September 27: **39,104 vs 16,370 clicks (+138.9%)**; disclosed nonbrand **17,138 vs 5,254 (+226.2%)**; latest week **12,391 vs 10,929 (+13.4%)**. GA4 organic sessions 37,455 vs 15,354, descriptive across the September 11 collection change. Tools/directory contribute 23,001 path clicks. **49/49 recent/watch URLs indexed**; Lean Body Mass is now PASS. Inventory is 268 articles; September added 29, including two founder pieces. The 27 September SEO/editorial posts have 190 clicks / 19,917 impressions, all still under 28 days. Hume vs RENPHO 36 clicks, Winter Arc 31, Evolt accuracy 26. Do not call these mature winners.
>
> **Historical review snapshot, before the approved execution above:** Blog inline **65/3,656 (1.78%)** vs sticky **33/3,631 (0.91%)**; pooled sample/time/interval gates pass and crossover exclusion preserves the effect. iOS **61/2,525 vs 20/2,485** favors inline, desktop **4/1,131 vs 13/1,146** reverses with only 17 direct clickers and QR incompleteness. F1 is an iOS rollout decision with final rendering/performance checks, keeping desktop control; device split is exploratory. Visualizer Analyze **186/1,208 (15.40%)** vs Direct **28/1,314 (2.13%)**; Track **90/1,293**, Future **49/1,242**. Remain collecting: slowest arm needs 392 additional 24-hour-mature viewers, plus 14 full days at September 29 19:27 UTC. Shared Improve **136/2,228** vs Future **110/2,205**, still short of 4,600 exposures/arm.
>
> **App read:** 451 active subscriptions / $2,457 overview MRR. Annual treatment **30/400, $1.87 revenue/customer** vs control **27/406, $1.53**; no D28-mature cohort. The September 26 shared US monthly-price change to $9.99 starts a separate phase, not an isolated monthly-price test. Original D28 October 13; earliest new-price-phase D28 around October 24. Compressed onboarding mature completion **542/637 vs 319/587** and RC paid **52/637 vs 45/587**; first-week return **135/637 vs 174/587** remains a material concern. Five paywall stories total 151 assigned, only 43 D7 mature. CPP/PPO remain PREPARE_FOR_SUBMISSION.
>
> **Attribution repair is observed live:** 73/73 fresh resolution keys on 3.22/3.23 valid; 39 recovery events kept separate. Active-phase exact app-arrival joins are now nonzero, including blog inline 4 and sticky 2. These are app arrivals, not proven new installs or paid lift. This supersedes old blanket zero-join and pending-native-release statements.
>
> **September 29 proposal evidence, prior to approval:** P1 Oxiline vs Hume (390/KD0, +950% yearly but -56% quarterly); P2 RENPHO vs Withings (50/KD5, +75% yearly); P3 Withings Body Smart vs Body Comp (70/KD6, +75% yearly); P4 BOD POD vs DEXA (590/KD0, +23% yearly); P5 MacroFactor Workouts vs Hevy (30/KD0, yearly no data, held to the September 23 review's window). All US metrics fetched this run; all have saved live SERP briefs, exact inbound anchors and named destinations in the audit. Start P1/P2, not an automatic five-post batch. Scale-comparison direct Store conversions remain unproven; their job is qualified discovery into the photo tool/integration flow. Hume vs InBody is **killed as a new URL** because the live SERP puts the existing Hume review #2.
>
> **Fix priorities:** F1 blog iOS decision above; F2 shared upload recovery for `raw_file_read_failed` (39 estimator people, 38 Android Chrome, only 16 later results) plus concrete framing guidance; F3 contextual links from `how-long-to-see-results-from-lifting` and `track-body-recomposition-photos` to `winter-arc-challenge`, and from `before-after-comparing-progress-photos` to the planner. F2 primarily improves Android results/email, not proven iPhone acquisition. Winter Arc currently has zero inbound blog links and the planner has 26 result people, 11 calendar exporters last week. Preserve metadata and active result CTAs.
>
> **Already built; never re-propose:** Winter Arc Planner September 19; Gym Photo Privacy Editor and Progress Photo Timelapse Maker September 23; all indexed. September 23 articles: blur-faces-iphone-gym-photos, fitbod-vs-hevy, hume-vs-withings, macrofactor-workouts-review, pump-vs-no-pump-progress-photos. September 24: best-ai-fitness-apps-for-athletes, bicep-length, body-fat-scale-third-party-app-ios, body-scanning-platforms-for-coaches, shoulder-to-hip-ratio, meta-muse-fitness-tracking, meta-muse-workout-plan. The waist-to-height article already has a calculator. The new weekly-progress-brief exporter is only an unvalidated product hypothesis; no new standalone tool recommended now.
>
> **Trends/competition:** Winter Arc returns seasonally; support existing assets before October 1. Waist-to-height calculator demand +312% yearly belongs to the existing article. Real Body Fat is newly discovered in this audit (launch date unverified); advertises overlapping tools and names GainFrame in a September 21 roundup. LeanLens now advertises iOS+web and broader muscle/history/future features, superseding old web-only notes. MacroFactor Workouts includes photos; Muse and log-aware coaching merit monitoring, not another overlapping article today. Exact niche keyword omissions are no data, not zero.
>
> **Measurement holds:** September 21 metadata through October 1; September 23/24 metadata ten days from actual release. New-post age gates: September 3 -> October 1; September 6 -> October 4; September 7 -> October 5; September 16 -> October 14; September 19 -> October 17; September 23 -> October 21; September 24 -> October 22. Add approximately 2–3 days for settled GSC and use full post-release days for final reads. RENPHO Sep 17–26: 13 clicks/1,841 impressions/0.71% CTR versus Sep 6–15 9/866/1.04%; no snippet win declared. WHtR's matched 14-day after window improved directionally, not causally. No content, tool, experiment, commit, deploy or index submission was executed in this review.

> **September 21 customer-intent execution: approved `all`.** F1/F2/F3/F5/F6/F7/F8/F9/F10 are live in `ed96f821`, verified at 100% on September 21, 13:05:01 UTC (Worker `2d757ab8-c762-487c-8a9a-7295a919311e`). Seven existing destination articles refreshed plus six contextual-link sources, setup-tool Store link corrected, rater explanation/sample added. No new URLs. [Scope and evidence](2026-09-21.md); [execution receipt](2026-09-21-execution.md). F4 was explicitly accelerated by the owner and shipped as `f1e92985` at September 21, 14:11:07 UTC; all ten improvements are complete. [F4 receipt](2026-09-21-f4-execution.md). Follow-up automation is paused. Freeze its new metadata through October 01, 14:11 UTC; sample/mixed results and exports remain separate from personal-photo activation.
> **Intent owners:** solo guide -> progress photos/gym progress photos; free roundup -> usable free options; main roundup -> paid-feature selection; body-tracking roundup -> categories and repeated physique tracking; score explainer -> interpretation; rater -> assessment. Physique tracker remains a secondary-copy hypothesis with no verified keyword conversion claim.
> **Fresh listing corrections:** Progress photos are Pro; SnapTrack imports/overlays/sharing are IAPs and its update is 2017; Fit-Stitch is now $4.99; Shapez is now FormaTrack; Hevy has private comparisons. Free app scoring exists within allowances. GainFrame's old 25-photo limit is not universal; current public copy defers to the in-app allowance.
> **Measurement:** preserve September 11 tool/blog experiment phases and September 15 Visualizer phase; content changes annotated, allocations/copy/eligibility unchanged. Freeze changed metadata through October 1, 13:05 UTC. Review September 22-October 19 with settled GSC around October 22. Comparison-tool inbounds changed before its gated product update; annotate separately. Fresh inspection is 88/89 PASS (all 15 changed URLs PASS); five-day-old Lean Body Mass Calculator remains unknown/too young. IndexNow accepted 3/5 engines; Google manual recrawl list and Bing verification remain in the execution receipt.

> **September 19 attribution repair follow-up, authorized by owner:** confirmed native privacy redaction erased **195/195 app web click keys** in the September 1–19 snapshot; **1,084/1,084 website click keys** remained intact. Local native fix preserves bounded join keys at event/person boundaries, forwards scene links, restores RevenueCat attribution, and emits legacy recovery as `web_attribution_recovered`, separately from fresh resolutions. Native release/device validation pending; AppsFlyer's empty universal-link association still requires dashboard sign-in and repair. Do not interpret prior zero joins as zero arrivals, pool recovery time into acquisition cohorts, or change experiment allocations. [Receipts](../../analytics/raw/2026-09-19/attribution-fix/README.md).
> **Latest status review: 2026-09-19.** Focused on current CTAs and experiments; no production changes or commit. [Full audit](2026-09-19.md). Final GSC through September 16: **29,080 vs 10,616 clicks (+173.9%)**; latest week **10,284 vs 7,347 (+40.0%)**. Disclosed nonbrand **11,516 vs 2,724**. Body Visualizer supplies **6,193** 28-day clicks and leads growth. GA4/PostHog comparisons straddle September 11's collection change and are descriptive.
> **Early CTA leaders, not rollout winners:** Body Visualizer Analyze my photo **36/221 mature viewers (16.29%)** versus Get the app **4/236 (1.69%)**; Track my progress **17/243 (7.00%)**, Future **6/222 (2.70%)**, snapshot September 19 13:29 UTC. Only 3.75 days elapsed; keep 1,600/arm plus 14-day commitment. Shared-tool Improve **77/1,189 assigned (6.48%)** versus Future **52/1,155 (4.50%)**; excluding visualizer **56/696 vs 39/681**. Blog inline **34/1,590 assigned (2.14%)** versus sticky **17/1,569 (1.08%)**; exposed **792 vs 1,235**, still below 1,500/arm. Shared phases end September 18 complete days. Crossover: tools **1/2,343**, blog **7/3,152**, visualizer **0/1,327**. Preserve copy, styles, eligibility, allocation and measurement clocks.
> **App outcomes:** compressed onboarding completion **466/550 vs 284/515**; only **328/336 D7-mature exposures**, paid **31/328 vs 30/336**. First-week return diagnostic remains weaker (**74/328 vs 104/336**); first-day pre-completion scoring failures **24/523 vs 10/498**. Keep investigating before promotion. New annual test is running: **8/108 payers at $49.99 vs 5/99 at $39.99**, revenue/customer **$1.37 vs $1.33**; too young, first D28 October 13. RevenueCat whole-business snapshot: **423 subscriptions, $2,390 MRR**; no SEO revenue attribution.
> **Attribution/indexing:** no exact later app arrivals matched current-phase direct click keys or the separate post-repair QR-key diagnostic. QR visibility is arriving but is not a scan. Fresh-install validation remains outstanding. Apple CPP/PPO remain **PREPARE_FOR_SUBMISSION**. **91/92** inspected pages PASS; Gravl vs Fitbod now indexed, three-day-old Lean Body Mass Calculator still unknown. Keep September 16 content windows through October 14, settled read around October 17; RENPHO remains frozen to September 26 17:24 UTC, settled read around September 29. Two fresh DataForSEO calls support existing ownership; no new content proposals or expansion.
>
> **Latest execution: 2026-09-16.** Owner approved all September 16 proposals: **F1–F5, T1 and P1**. Website **`a8f5e420`** is live at 100%, deployed **17:24:07 UTC**, Worker version **`1bfe6b1f-69f3-40c3-8309-e0188c8ed561`**. Lean Body Mass Calculator and Gravl vs Fitbod are published; all five fixes and required touched-source validation repairs are complete. Full scope, evidence and follow-ups: [September 16 audit](2026-09-16.md).
> **Search baseline:** final GSC through September 13: **26,340 clicks vs 9,519 (+176.7%)**, 1,536,097 impressions, average position 6.54; latest week **9,158 vs 6,626 (+38.2%)**. Tools/directory supply 13,155 clicks and blog paths 12,014. These gains predate today's release. Full source aggregates stay under `analytics/raw/2026-09-16/seo-cycle/` locally.
> **Release evidence:** 120 tool tests, 10 report tests, 13 strict post checks and a selected-source production build pass. Eighteen live pages and all three new images verified. Fresh Google sweep: **90 existing PASS, two same-day new URLs unknown**. IndexNow accepted **3/5**; Bing verification and manual Google requests remain. [Compact release receipts](receipts/2026-09-16/).
> **Attribution:** default listing restored on all three affected surfaces; campaign labels retained. Direct/QR HTTP redirects and Swift payload contract pass. New QR visibility events preserve the encoded key without changing click/exposure denominators. iOS uses first-touch attribution. **Fresh-install AppsFlyer delivery is unverified**, so there is no install/revenue attribution claim. App operating records are reconciled in docs-only commit `66f28a53`; no iOS release.
> **Next reads:** RENPHO metadata frozen through **September 26 at 17:24 UTC**; read final September 17–26 data around **September 29**. New tool/article and full content-link window September 17–October 14, settled read around **October 17**. Existing experiment allocation, copy, eligibility and launch clocks remain unchanged. Holds remain holds. Older snapshots below are historical.

> **Executed follow-up 2026-09-11:** website repair `a6f36ef6` plus startup-flush patch `9f41dc00` are live; clean phase clock **13:24:54 UTC**. Owner explicitly removed website consent gating; analytics starts on page load. Tool v4 and blog v2 stable-assignment phases reset measurement; retain the same visual arms. New blog/tool assignment events are confirmed arriving in PostHog; 156 tests and the production build pass. RevenueCat final anchor `expdfb28690d7` STOPPED at 2026-09-11T13:14:28.290000+00:00; default remains $7.99 monthly / $49.99 annual plus eligible $29.99 first-year annual rescue. No iOS release. Other paused legacy cohorts remain paused. See [execution record](2026-09-11-execution.md).
> Prior status review **2026-09-11**: final GSC through Sep 8 reached **21,645 clicks vs 8,340 (+159.5%)**, with disclosed nonbrand query clicks 7,540 vs 1,804 and weekly clicks +16.2%. GA4 organic sessions 19,345 vs 9,271. iOS tool Store events 100→258 while blog events 249→188. **All 14 September posts indexed; 120/121 inspected URLs PASS**, only Aug 31 Progress Photo Compare crawled/not indexed. No new posts, production changes, commit, deployment or experiment mutation in this status review.
> **New pricing guardrail evidence:** final anchor has 69/722 control payers vs 51/779 treatment; treatment conversion -31.49% with RevenueCat 95% relative-lift interval **-51.42% to -4.05%**. Revenue/customer $1.89 vs $2.08, MRR/customer $0.66 vs $0.41. Recommend owner ends challenger enrollment and retains control; no action taken. All-enrollment snapshot is not uniformly D28-mature and LTV superiority remains unestablished. **Compressed onboarding remains promising**: flag-exposure completion 259/299 vs 182/310; similar first-score reach; mature D7 paid 9/138 vs 8/143; keep collecting to 500/arm plus D7.
> **Current website phases remain contaminated:** tool `improve_vs_future_v3` Future 15/302 versus Improve 8/264, with 25/541 people crossing arms. Blog inline 33/744 versus sticky 20/1,180, with 91/1,833 crossing. These are descriptive, not winners. F1 assignment/reach and F2 routing/attribution fixes remain proposed. CPP/PPO still PREPARE_FOR_SUBMISSION; C3 inactive. Preserve Sep 9 approvals and Sep 13/19/22 measurement gates below. Full readout and scoped recommendations: [2026-09-11.md](2026-09-11.md).

> Latest owner-approved follow-up **2026-09-09: F3/F7 deployed**, commit `3aa858ec`, Cloudflare version `b8b126af-dda2-4e3f-bf46-9faf473a1ab6`, live verified 13:28:49 UTC. WHtR now leads with its calculator and has corrected screening guidance; frame-size and shoulder-to-waist guides support the existing bodybuilding chart. 140 tests, all touched strict checks, inventory, production build and live checks passed. IndexNow accepted 3/5 endpoints; all three Google inspections are indexed but crawls predate the release. **Shoulder width and average male body fat remain approved holds to approximately Sep 13; RENPHO F8 and Withings remain approved gated until final data includes Sep 10.** Final data currently ends Sep 6. F1/F2/F4/F5/F6/P1/T1 remain proposals. F3/F7 directional read Sep 19, ten-day read approximately Sep 22, full 28-day read approximately Oct 10. No recurring follow-up created. Release receipts: `analytics/raw/2026-09-09/page-one-deployment/`; details in `2026-09-09.md`.
> Owner-approved follow-up **2026-09-09: Track retired and live**, commit `0bc8eb9`, Cloudflare version `b2c15f3d-1b23-4b49-bd7b-7a7448815338`, verified 13:11:42 UTC. Tool-result CTAs now assign Improve/Future 50/50 under **`improve_vs_future_v3`**; saved Track assignments migrate to an active arm, and Track is removed from contextual copy and the scheduled active-arm report. 140 tests, inventory, production build and live bundle checks passed. At that point the owner had approved only this retirement; **F1–F8/P1/T1 were pending** (later F3/F7/F8 status is recorded above), and this is not a statistical winner or an assignment-integrity repair. See the approved-follow-up section in `2026-09-09.md`. Historical review snapshots below predate this deployment.
> Pre-execution review snapshot: **2026-09-09** (review complete; P1, T1 and F1–F8 proposed, no production changes or commits). Fresh GSC final through Sep 6: **20,324 clicks vs 7,902 (+157.2%)**, 1,246,024 impressions, average position 7.04; GA4 organic sessions 18,371 vs 8,826. Explicitly disclosed nonbrand query clicks 6,968 vs 1,628; anonymized queries prevent treating the residual as verified nonbrand. iOS tool Store events rose 101→230 while blog events fell 240→193. Both CTA tests remain contaminated by saved-assignment restoration: Future now leads tool exposed CTR, editorial inline leads blog exposed CTR, but neither supports a winner. Apple CPP creative remains PREPARE_FOR_SUBMISSION despite routing already in three tool surfaces. Thirteen September posts exist and are indexed; do not re-propose the ten Sep 6 sourced articles or RIRLift vs Hevy (Sep 7). Ab Analyzer is small but growing: 89 search clicks, 39 vs 11 weekly; ordered lifetime cohort 124 viewers→103 starts→92 results→4 later Store clickers. Prioritize CTA/routing repairs, the existing WHtR title, targeted inbound links, and a lean-body-mass calculator over another publishing batch. Full evidence and scoped approvals: [2026-09-09.md](2026-09-09.md).
> Historical snapshots below are preserved. The September 9 audit supersedes stale “zero new posts,” unbuilt ZOZOFIT/Gravl review, unknown-gallery, unavailable RevenueCat-results, and undeployed-CPP statements. Earlier numbered proposals retain their original audit-specific identity.
> Prior update: **2026-09-06** (approved photo-tool fixes shipped in `6a708dc`; ten new article briefs researched, zero new posts). Body Fat From Photo now has a benchmark-linked methodology with its limits, six visible FAQs matching JSON-LD, consistent result-confidence copy and three contextual inbound links. All touched strict checks, the build, Cloudflare deployment and live verification passed. Fresh US market data and live mobile SERPs support WW/ZOZOFIT/Gravl as the first testing priorities; eight briefs require original tests or service experience, while Cronometer vs MacroFactor and a Styku accuracy explainer can be commissioned as sourced articles. Preserve all earlier evidence and experiment gates. Details: `2026-09-06.md` and `../keyword-research/2026-09-06-customer-keyword-opportunities.md`.
> Last run: **2026-09-04** (focused CTA review; no production changes). GSC through Sep 2: 18,010 clicks (+157.5%) / 1,082,487 impressions; known nonbrand query clicks 5,986 vs 1,344, with anonymized queries excluded from that subset. GA4 organic sessions 16,656 (+111.9%), engagement 70.69%. Correct the device-blended conversion narrative: total App Store events fell 15.6%, but iOS rose 10.7%; iOS tool events doubled while blog events fell 13.5%. Current tool message CTR: Improve 11/276, Future 6/290, Track 1/287. Blog inline 7/104 vs sticky 5/182. **Neither test is decision-ready:** 71/772 tool viewers and 11/275 blog viewers saw multiple variants; a reproducible consent-restoration path overwrites saved assignments. September 3 presentation changes and small samples add limitations. F1 assignment repair + F2 assignment/reach/attribution measurement are proposed, not implemented. No new posts or market-data refresh. Detailed evidence in `2026-09-04.md` and `analytics/raw/2026-09-04/cta-review/`.
> Prior run: **2026-09-03** (review -> execution; owner approved `all`; P2/P4 plus fixes shipped in `e7812a7`). GSC reached 16,953 clicks / 997,347 impressions in 28d (+158% / +189%); tools supplied 7,280 clicks (+344%) and 42.9% of site clicks. Published InBody vs DEXA and a first-party GE Lunar DEXA report-reading pillar after existing report assets cleared P4's evidence gate. Retargeted the generic estimator to U.S. Navy tape-method intent, refreshed the page-two recomp timeline, aligned the average-male-BF schema, and added contextual support for FFMI, 1RM, strength, shoulder width, Progress Photo Compare, and Recomp Reality Checker. All 28 touched/new posts passed strict validation; global inventory passed at 241 posts; 94 tests and the 538-route build passed. Cloudflare deployed `860d4b8`; live pages/assets passed. IndexNow accepted seven URLs at 3/5 endpoints; Bing's known verification 403 remains. WeightWatchers, Evolt 360, and calipers remain approved but evidence-blocked. WHtR was held until the first settled Sep 1+ GSC row; those rows are now available but this focused CTA review does not execute the separate SEO change. · Data through 2026-08-31
> Prior run: **2026-09-02** (review; zero executable posts or fixes; P1 ZOZOFIT remains approved but blocked). GSC reached 16,953 clicks / 997,347 impressions in 28d (+158% / +189%) and 10,953 / 648,584 in the latest 14d (+83% / +86%); average position improved in both comparisons. Brand supplied about 4.1% of clicks and residual nonbrand clicks rose about 175%. GA4 organic sessions rose 118% with engagement up 5.45 points, while PostHog App Store clicks fell 7.7% over 28d and 6.0% over 14d. Existing tools absorbed the highest-value query growth: body visualizer rose 94 -> 1,345 clicks in the latest 14d, and physique rater rose 100 -> 2,431 clicks over 28d. The live `physique check` AI Overview no longer cited GainFrame on Sep 2, but the query family is already split deliberately between the rater tool and interpretation article; wait for the Aug 23 bridge's Sep 20 full read before changing it. 153/157 valid recent/watch URLs were indexed; two Aug 6 gallery URLs remain unknown until the Sep 3 gate, and two Aug 31 tools are too new to judge until Sep 28. · Data through 2026-08-31
> Prior run: **2026-08-30** (review -> execution; owner approved `all`; F1 SHIPPED in `a75e850`; zero posts). GSC reached 15,272 clicks / 888,340 impressions in 28d (+153% / +188%) and 9,924 / 587,704 in the latest 14d (+86% / +96%); average position improved in both comparisons. Brand supplied only 4.8% of clicks and residual nonbrand clicks rose about 168%. GA4 organic sessions rose 116% with engagement up 5.37 points. C2, C3, and C11 continue to lead growth; only C10 is flat. The best emerging keyword is physique check (140 volume / KD 2), but Google already assigns it to the existing rater tool and article, including both in the live AI Overview; do not create a sibling. F1 corrected two false descriptions of the photo-only body-proportion tool, normalized 35 long dashes in the measurement guide, and restored exact five-answer FAQ/schema parity in the scanning roundup. Global inventory, both strict slug checks, the 526-page build, Cloudflare Workers deployment, live-copy verification, and two indexed URL inspections passed. IndexNow accepted both refreshes at 3/5 endpoints; Bing and its aggregator retain the known authorization 403. P1 ZOZOFIT remains approved but blocked on first-party evidence. · Data through 2026-08-28
> Prior run: **2026-08-29** (review -> execution; owner approved `all`; F1-F2 SHIPPED in `5148b60`; zero posts). GSC reached 14,134 clicks / 818,626 impressions in 28d (+149% / +186%) and 9,139 / 545,761 in the latest 14d (+83% / +100%); average position improved in both comparisons. Residual nonbrand clicks rose about 164% over 28d. GA4 organic sessions rose from 6,337 to 13,638 with engagement up 5.7 points. The Aug 26 body-visualizer links were already shipped in `e59463f`, so page copy and targeting remain frozen. F1 added privacy-safe `body_visualizer_result_shown` instrumentation with unit and reference sex only; F2 repaired exact FAQ/schema parity, two reader-visible long dashes, and the canonical App Store link on the indexed DEXA benchmark. All tests, strict checks, the 526-page build, GitHub Pages deployment, and live URL verification passed. IndexNow accepted the DEXA refresh at 3/5 endpoints; Bing and its aggregator retain the known authorization 403. P1 ZOZOFIT remains approved but blocked on first-party evidence. · Data through 2026-08-26
> Prior run: **2026-08-26** (review; zero executable posts; F1-F3 proposed). Search growth accelerated to 13,084 clicks / 747,229 impressions in 28d (+144% / +183%) and 8,339 / 491,599 in the latest 14d (+76% / +92%). Residual nonbrand clicks rose about 82% in the two-week comparison while brand clicks fell by 10. GA4 organic sessions rose 44% with engagement up 3.4 points. `/tools/body-visualizer/` was the clearest existing-asset focus: 738 vs 27 clicks, 560 vs 34 organic sessions, 74.8% engagement, and exact-query position 12.5 in a 40,500-volume / KD 4 market. Proposed F1 added three relevant SEO-lane links, F2 added a privacy-safe result event, and F3 repaired FAQ/schema parity on the indexed but unmeasured DEXA benchmark. The three inbound links subsequently shipped in commit `e59463f`; the result event and DEXA repair did not. P1 ZOZOFIT remained approved but blocked on first-party evidence. 165/167 inspected recent or zero-impression URLs were indexed; the same two male gallery unknowns remained gated to Sep 3. · Data through 2026-08-24
> Prior run: **2026-08-23** (review -> execution; owner approved `all`; F1-F4 SHIPPED; P1 approved but HOLD on first-party evidence). GSC reached 11,447 clicks / 648,562 impressions in 28d (+137% / +178%); residual nonbrand clicks rose 153%. **P1 ZOZOFIT Review** remains the only clean net-new keyword at 720 US volume and +22% yearly, but its three controlled scans, tape comparison, setup notes, screenshots, and interview do not exist yet, so no article or URL was created. The shipped work repointed `rate-my-physique` to the physique rater, corrected current ZOZOFIT app/suit/pricing facts, consolidated InBody-vs-Withings coverage on the existing owner, and updated three mature pages for live Target Training and nutrition. All six modified posts pass strict launch checks and the production build passes. No indexing requests were made because no new URL shipped. `hume vs renpho` remains a hardware-gated watch; Fitbod/Hevy/LeanLens/MyFitnessPal siblings remain rejected. 507/509 live sitemap URLs are indexed; the two male gallery unknowns remain gated to Sep 3. · Data through 2026-08-21
> Prior run: **2026-08-21 same-day rerun** (review; zero posts, one fix proposed). Final GSC cutoff remained Aug 19, but the finalized 28d total rose to 10,616 clicks / 599,647 impressions (+140% / +186%); brand remained 702 clicks (6.6%). The Hume retitle and accurate-to-worth-it link now exist as **uncommitted local changes** and pass strict slug checks, so they were removed from the proposal without being counted as shipped. The only remaining action is the already-approved `rate-my-physique` CTA bridge to `/tools/physique-rater/`. The sibling stays HOLD: tool takes `rate my body ai` at 3.2 with 36 clicks while the blog gets 1 click at 17. DataForSEO was available: picture intent still resolves to existing chart/tool pages; `best smart scale` now reads -19% yearly rather than the earlier +23%, reinforcing the Sep 8-10 hold; `fitbod review` has 1 exact-query GSC impression, below the proposal threshold. Eight recent URLs are indexed; two Aug 6 male gallery URLs remain unknown and too new to judge until Sep 3. · Data through 2026-08-19
> Prior run: **2026-08-18** (review → execution; owner approved `all`: F4 absmaxx inbound SHIPPED same day; F1 Hume retitle + F2 accurate→worth-it remain SCHEDULED Aug 19; F3 rater CTA SCHEDULED Aug 21; zero posts; sibling HOLD) · Data through 2026-08-16
> Prior run: **2026-08-17** (review; full experiment audit — chart revert CLOSED keep-control at 0.60% CTR / pos 9.3; WHR WIN 14.7→9.8; WHtR MIXED (imp 2.4× but pos 13.2→16.4); rate-my-physique trending GO for the Aug 21 sibling at 7.3 / 4.2% CTR; Hume long-tail already ranking (price @ 9, subscription @ 7) with retitle proposed for Aug 19; women-chart overlap NOT found — leave; F1 chart→gallery link SHIPPED same day + F2 Hume retitle APPROVED-SCHEDULED for Aug 19, zero posts until the Aug 21 gate) · Data through 2026-08-15
> Prior run: **2026-08-14** (review → execution; owner approved `all`: Hume strengthen + waist size-8 chart + bodybuilding-measurements section SHIPPED same day; Hume retitle decision remains for ~Aug 19; F2's proposed retitle was already live since Jul 16 — only the chart section was needed) · **HUME FINDING**: 65K/mo brand family at KD 1-10 with hume-body-pod-review at rank 17-23 — F1 content strengthen proposed, retitle gated to ~Aug 19 by the Aug 11 og/subtitle dash-cleanup window; F2 average-waist-size-women retitle, F3 bodybuilding-measurements section; zero posts, competitors_domain sweep found no new brand targets) · Data through 2026-08-12
> Prior run: **2026-08-13** (review → execution; owner approved `all` AND directed a new abs tool: M1 body-composition 301 + F2 Hevy 301 + F1 shoulder-to-waist calculator + **NEW `/tools/ab-analyzer/`** all shipped) · Data through 2026-08-11
> Ab-analyzer bet: "do i have abs" 260 vol +529%/yr · "six pack calculator" thin-tool SERP (KD 5-6) · timeline FAQs (6,600+2,400 family). Windows: calculator directional ~Aug 23; ab-analyzer 28d ~Sep 10. "ab scanner" (720) excluded from titles — likely automotive-diagnostic ambiguity, verify SERP live before ever chasing it.
> **Correction (2026-08-13): PostHog conversion evidence EXISTS.** Project 357433 (GainFrame org) holds app AND web events — outbound_app_store_click 671/14d (homepage 238, bf-photo tool 68, best-ai-body-fat-apps 48), bf_tool uploads 2,658, physique_rater requests 1,091, waist_tool_calculated 83. The 2026-08-11/12 "zero events" findings were wrong-scope queries; the skill's data-sources table now records the REST fallback.
> Prior run: **2026-08-12** (review; App Store advice reconciliation; zero posts, one progress-focused hidden-keyword-field fix + the existing Hevy consolidation proposed) · Data through 2026-08-09
> Prior run: **2026-08-11 run 2** (owner approved `all`; smart-scale/RENPHO series SHIPPED: 3 posts + retitle + review refresh + interlinks, commit 9698973) · Data through 2026-08-09
> Same-day run 1: 2026-08-11 (review; zero posts, one low-risk consolidation fix proposed; full 257-URL inspection healthy; **F2 body-composition 301 still approved but GATED until data through Aug 11 is available ~Aug 13**)
> Prior run: 2026-08-10 (review; verification-only — Thelo post indexed in ~14h, Aug 8 set an impression record, nothing proposed)
> Prior run: 2026-08-09 (review → execution; owner approved `all`: Thelo review + gallery links + body-scan-app anchors shipped; F2 approved but gated)

## Current action ledger (September 16, 2026)

All seven approved items shipped in `a8f5e420`; H1 remains held. Exact scopes,
anchors, sources and validation are in the September 16 audit. Search evidence
is the pre-release August 17–September 13 versus July 20–August 16 comparison.

| ID | Delivered scope | Next decision |
|---|---|---|
| F1 | Default Store routing, exact link/parser/HTTP checks, separate QR visibility event, visualizer UTC cutoff and pooled-identity repair. | Annotate September 16 coverage/routing change. Verify actual fresh-install delivery; no arm-level install or revenue conclusion yet. |
| F2 | 51/52-word Quick Answers and visible FAQ/Article parity for photo-estimation and AI-trainer articles. | Keep titles/targets. Assess citations, query coverage and onward tool use around September 29; full read October 17. |
| F3 | RENPHO exact approved same-URL title/description/social/schema test. Baseline exact query 0 clicks/340 impressions, position 10.88. | Freeze through September 26 at 17:24 UTC. Read ten full days around September 29, controlling rank/query mix. |
| F4 | Both contextual Ab Analyzer inbounds added, with existing planning/general-rater bridges retained. | Measure referred starts/results and qualified handoffs. |
| F5 | Two RIRLift comparison inbounds and canonical Article cover repaired; now three established inbounds. | Preserve targeting through its original 28-day window. |
| T1 | Lean Body Mass Calculator published with dual units, optional sensitivity and real report example; three contextual inbounds and directory/sitemap entry. | 6,600 US/month, KD 0, +124% yearly is prelaunch market evidence. Business yield unproven; result activation then qualified handoff, full settled read October 17. |
| P1 | Gravl vs Fitbod published with current primary sources, both publisher screenshots and three contextual inbounds. | 390/month, KD 0, +809% yearly; reverse wording overlaps. Preserve standalone Gravl review intent. Evaluate qualified discovery and physique-rater/Store handoffs around October 17. |
| H1 | Existing bodybuilding chart remains the query owner; no new competing URL. | Hold calculator expansion until September 9 link-change measurement matures, full read around October 10. |

### Experiment and content measurement gates

- Shared tool v4: earliest two-full-week gate **September 26**, plus **4,600 exposed per arm**, assignment-based evidence and guardrails. One crossover identity out of 1,806; exclude crossover in sensitivity reads. Body Visualizer's September 15 departure changes the page mix; excluding it throughout preserves Improve's descriptive lead (40/435 assigned vs 25/426).
- Blog v2: **September 22–26** time gate, plus **1,500 exposed per arm**. Three crossover identities out of 1,942. Inline exposure reach is 48.7%, sticky 79.8%, so compare assigned visitors as well as exposed CTR.
- Body Visualizer `four_treatments_v1`: launch receipt for commit `352ad91f` at **2026-09-15T19:27:22.736891Z**. A/B/C/D raw clickers 0/7/5/2 from 63/60/74/69 assigned; no 24-hour-mature viewers at this read. Minimum **1,600 mature viewers per arm plus 14 elapsed days**, earliest **September 29 at 19:27 UTC**; three adjusted comparisons versus A. New content full window September 16–October 13, final GSC about **October 16**. Protect URL/intent and fresh metadata while collecting.
- Compressed onboarding: 465 vs 458 exposures, below **500 per arm plus D7 maturity**. Completion 393 vs 256; score reach 374 vs 368; mature D7 paid 20/254 vs 22/258. Separate diagnostic first-week return 51/254 vs 83/258 and first-day terminal scoring failures 22/427 vs 9/432 require version/acquisition and failure-cause investigation. They are guardrail signals, not a demonstrated mechanism. Reassurance remains active; stratify by onboarding arm. C3 remains inactive.
- Annual-price experiment `exp2a2a230e34`: started **September 15, 16:39:32 UTC**, $7.99 monthly fixed and annual $49.99 control vs $39.99 treatment, annual preselected, no trial, same eligible $29.99 first-year rescue. First D28 age checkpoint **October 13**; subsequent enrollees mature later. Treatment reuses `weekly_annual_999_3999` with changed package contents: never pool with historical weekly-price cohorts. Old `expdfb28690d7` remains stopped at 69/723 vs 51/780 payers, adverse treatment conversion interval -51.3% to -3.5%.
- September 9 WHtR/measurement-link changes: directional **September 19**, ten-day **September 22**, full **October 10**. Shoulder width continues to grow; male-BF exact query is too small for a ranking decision. Withings hold remains appropriate with declining provider demand and sparse local evidence.
- August 31 tools: **September 28 plus reporting lag** and fresh SERP brief before any redesign. Progress Photo Compare's previous indexing exclusion is resolved. September post cohorts: full reads around **October 4/7/8**, depending on publication date and final-data lag. Do not republish their existing subjects as gaps.

The pre-release review inventory was 254 posts (206 SEO-category, 48 founder-category), 1,469 links, seven founder/product orphans, 49 Quick Answer issues and 80 schema issue rows. The approved release brings it to 255 posts and 1,480 links; all 13 touched posts pass strict checks. No blanket orphan fixes or title-similarity merges. Provider keyword gaps must be reconciled with actual GSC ownership: `rate my body female` already has a strong tool owner, and the shoulder-to-waist guide already embeds a calculator. All 11 SEO clusters grew; C2/C3/C11 remain the growth centers. No recurring monitor was created.

## New findings (2026-09-09 - full SEO, tools and experiment review)

**Historical review snapshot: proposed, not built at review time.** The approved follow-ups above supersede release and approval status. This review changes the audit, rolling strategy and verified source notes only. No blog/tool copy, application code, allocation, indexing, commit or deployment changed. Raw receipts: `analytics/raw/2026-09-09/`. GSC is Aug 10–Sep 6 vs Jul 13–Aug 9; the latest weeks are Aug 31–Sep 6 vs Aug 24–30. PostHog is complete through Sep 8, production/consented; new-post GA4 is Sep 1–8. Market estimates and six US-English mobile SERPs are fresh Sep 9.

### Search and business evidence

- Three consecutive 28-day search blocks: **2,557 → 7,902 → 20,324 clicks**. Current blog clicks 9,987 vs 4,292; tool paths including directory 9,224 vs 2,499, about 45% of site clicks. C3 scanning/measurement/hardware, C2 visual body-fat content and C11 physique rating are the main growth centers. All 11 SEO clusters grew over the matched period; founder lanes have a different business job.
- GA4 organic sessions **18,371 vs 8,826** and engagement **71.80% vs 65.44%**. Total device-blended Store events fell 1,313→1,176, but iOS rose 708→818. iOS tools rose 101→230, blogs fell 240→193. These are click events, not installs or paid customers. Google-referred iOS blog events also declined 162→139.
- `best-ai-body-fat-apps` lost 528→461 clicks; `ai-physique-rating-apps` 121→61; `best-body-composition-apps` 50→17. Some disclosed tool-use queries moved to the actual photo/rating tools. Keep app-selection intent with articles and interactive intent with tools; this does not justify a merge or fighting the tool for the same query. Anonymized query rows limit how much loss can be explained.
- Fresh inventory: **252 posts (206 SEO, 46 founder/product), 1,461 internal links**, no broken internal links, missing covers or malformed JSON-LD. Six orphans are founder/product and skipped. Forty-nine Quick Answer issues do not become a blanket rewrite.
- **124/125 valid inspected URLs indexed**, including every September post and both correctly named male galleries. Only Aug 31 Progress Photo Compare is crawled/not indexed. Robots access and fetch succeed; indexing state is unspecified and no canonical fields are supplied. Hold a substantive rewrite to Sep 28 unless a concrete technical defect is established. The prior shorthand gallery inspections were invalid URLs, not real coverage defects.

### Current CTA and app experiments

- Tool phase `expanded_result_cards_v2`: earlier-exposure-matched unique clickers **Future 36/675 (5.33%), Improve 25/611 (4.09%), Track 5/639 (0.78%)**. Crossovers: 156/1,751 people (8.9%), 153/1,822 distinct person-sessions (8.4%). Only 13–15% of the required 4,600 per arm; two complete weeks required. Future overtook Improve descriptively; no allocation change or winner.
- Blog phase `sticky_vs_editorial_inline_v1`: **inline 27/564 (4.79%), sticky 13/873 (1.49%)**. Crossovers 69/1,368 people (5.0%) and 47/1,432 sessions (3.3%). Assignment denominators are missing and placement reach differs. Required 1,500 per arm plus 10–14 days. Exposed CTR is not total-visitor lift.
- Consent restoration still overwrites saved assignment in both helpers. Sep 3 design changes and Sep 6 photo-result copy are concurrent interventions. F1 repairs assignment and separates assignment/reach/material exposure, then starts new clean phases with frozen presentation. Preserve contaminated old data as descriptive only.
- **118 current-phase CTA click IDs have zero exact later app-resolution matches**; broader web/app records have populated IDs but empty CTA values. Campaign-level app arrivals exist (six inline, four sticky), so this is not evidence of zero installs. Audit exact direct/QR propagation before attributing paid outcomes.
- **CPP is already routed, not a future launch:** photo estimator and physique rater use `seo-physique-cpp-v1`, first observed Aug 24; the shared transformation client also passes the CPP ID in Body Measurements mode with a separate campaign. Apple still reports PREPARE_FOR_SUBMISSION. Campaign labels do not establish approved creative exposure. F2 restores default destinations until approval/public verification, fixes attribution and corrects the operating record before F1's clean phase starts.
- Onboarding flow-length remains active 50/50. Valid randomized starter diagnostic: compressed completion **216/252 (85.7%)** vs control **149/259 (57.5%)**; first score **203/252 vs 210/259**, roughly flat. This is not the preregistered flag-exposure denominator. Minimum 500 eligible exposures per arm and final-cohort D7 maturity remain unmet. Mature starter subset has only five vs three paid outcomes. Photo reassurance is active 50%, overlaps flow-length and has no standalone winner.
- RevenueCat final-anchor experiment `expdfb28690d7` is running. Read-only **`/experiments/{id}/results` works** and reports 674 control vs 724 treatment customers; paid conversion **9.20% vs 5.94%**; realized revenue/customer **$1.79 vs $1.85 (+3.35%)**; MRR/customer **$0.64 vs $0.41 (-35.94%)**. Control $7.99/month+$49.99/year; treatment $9.99/week+$39.99/year. Churn counts 4 vs 8, refunds 0 vs 1. Statistical winner unavailable; Sep 11 is the first D28 age gate, not full cohort maturity. Do not use the zero-valued exposed-customer field as the enrollment denominator or the sibling `/metrics` 404 as evidence results are unavailable.
- C3 toolkit paywall is an inactive draft without a carrying live build. Apple PPO is PREPARE_FOR_SUBMISSION, no dates. Old `paywall_variant` and `onboarding_friction` flag objects do not currently vary product behavior. The save offer is a 100% rollout: 12 shown, two accepted, ten declined in 28 days, no control. Apple Ads' Sep 12–26 plan is a dated saved schedule, not a freshly verified running campaign. Registry/API states and completed historical cohorts are kept separate.

### Tools and September publication ledger

- Individual tool search clicks: rater **2,982 vs 419**, photo **2,356 vs 1,376**, body visualizer **2,149 vs 17**, body-fat visualizer **910 vs 446**, AI transformation **385 vs 32**. Together **98.4%** of individual-tool clicks. Latest week rater/photo each lost 13 clicks, while body visualizer gained 164 and AI transformation gained 37; no broad tool collapse.
- Ab Analyzer: **89 current-28d clicks/461 impressions**, latest week **39 vs 11**. Since Aug 13, ordered production cohort **124 viewers→103 starts→92 results→4 later Store clickers**. Start-to-result 89.3%. Fresh `do i have abs` is 320/month, +614% yearly, but informational/video/AEO intent; `six pack calculator` is 70/month, -81% yearly, and the ab tool is result 8 in the live snapshot. Only two articles currently link to it. Restore assessment links before considering a title test after full data through Sep 10. Do not invent volume for `abs rater`/`ab scanner` (no provider data) or infer rank from one-impression GSC rows. Keep current assessment distinct from the Six-Pack Timeline planning tool.
- Body Measurements has **13 uploaders, five analysis result recipients, three preview requesters and two preview result recipients** in Sep 2–8 event cohorts. The normalized result event counts only the generated preview; it cannot measure initial-analysis completion. Initial-analysis failure paths lack a dedicated error event, so instrument before assigning a cause. Do not weaken rate limits on these small counts.
- September posts: Sep 3 **DEXA report guide, InBody vs DEXA**; Sep 6 **Arboleaf, BodySpec, Cronometer vs MacroFactor, Evolt, Gravl, Hume vs RENPHO, Oxiline, Styku, WeightWatchers scanner, ZOZOFIT**; Sep 7 **RIRLift vs Hevy**. All 13 indexed. Settled search Sep 1–6: **five clicks/316 impressions**; ten GA4 organic sessions through Sep 8; 43 tracked pageviews and no Store events. Far too early to rank performance. The ten Sep 6 pieces are sourced evaluations, not claimed original personal tests; future firsthand evidence belongs on those same URLs.
- RIRLift has only one contextual inbound link; restore two more now without altering metadata. Other new posts have three or more inbound links. Full post-launch periods end Oct 1 (Sep 3 articles), Oct 4 (Sep 6 batch), Oct 5 (RIRLift), with settled data approximately three days later.

### 2026-09-09 proposal ledger

Full briefs, exact copy and links are in `2026-09-09.md`; the numbers below belong only to this audit.

| Item | Proposed scope | State / evidence |
|---|---|---|
| P1 | **Gravl vs Fitbod: Which Workout App Fits Your Training?** One sourced comparison, no invented personal tests; three inbound links from AI-trainer roundup, four-way Fitbod comparison and Hevy vs Strong. | Proposed. `gravl vs fitbod` 320/month, reverse 170 (overlapping), bulk KD 0, strong growth from small bases. Live SERP has both vendors and firsthand forums; independent comparison fits. Comparable app-selection posts have weak direct Store evidence, so modest business expectations. |
| T1 | **Lean Body Mass Calculator**, weight+supplied BF to fat/fat-free mass, dual units and optional uncertainty range; onward photo/tracking path, three links from lean-vs-muscle, FFMI explainer and FFMI chart, explicit sitemap/directory entry. | Proposed after F1/F2. 6,600/month, bulk KD 0, +23% yearly; live calculator intent. Entrenched calculator publishers remain competition despite KD 0. |
| F1 | Fix both CTA assignments; separate assigned/exposed denominators; lifecycle verification; new clean phase IDs and frozen visuals. | Proposed, highest priority. Preserve consent requirements, sample/duration gates and old contaminated data. |
| F2 | Remove unapproved CPP routing from all three affected tool surfaces; default-listing campaigns; exact direct/QR click-ID/CTA audit; correct operating record. | Proposed, coordinate before F1 phase start. No approved creative or exact arm-level paid attribution established. |
| F3 | Existing WHtR title: **Waist-to-Height Ratio Calculator and Chart (cm & Inches)**; synchronize description/social/schema; correct absolute medical claims to current NHS limits. | **Shipped Sep 9 in `3aa858ec`.** Combined targeting/guidance refresh. Head query baseline 1 click/298 impressions at 17.7; 14,800/month, KD 20, +513% yearly. Preserve working calculator and page's 55 clicks. |
| F4 | Restore clear current-ab-assessment links from `how-long-to-see-abs` and `rate-my-physique` to Ab Analyzer. | Proposed. Retain timeline planning and general-rater primary CTA; no premature title change. |
| F5 | Repair Quick Answers in AI-cited `body-fat-from-photo-app` (missing) and `best-ai-personal-trainer-apps` (78 words) to 40–60 words with body/schema parity. | Proposed, specific extraction/bridge fix; no broad rewrite or title changes. |
| F6 | Add RIRLift vs Hevy links from `hevy-vs-strong` and `best-fitness-app-stack-2026`. | Proposed. Completes the three-source inbound contract. |
| F7 | Support `ideal-body-measurements-men` from `body-frame-size` and `shoulder-to-waist-ratio` with bodybuilding-chart anchors. | **Shipped Sep 9 in `3aa858ec`.** Existing exact query baseline 38 impressions at 10.4; 8,100/month, KD 4; retain page earning 409 clicks. |
| F8 | Conditional RENPHO title: **RENPHO Scale Review (2026): Accuracy, App & Is It Worth It?** | **Owner-approved, gated.** Only after settled data includes Sep 10 (~Sep 13), if relevant family remains positions 10–20 with impressions and few clicks. Otherwise keep. |
| H1 | Embedded historical bodybuilding chart calculator on existing measurements owner. | Research hold. Generic `body proportion calculator` SERP is art/dress/body-shape intent; bodybuilding-specific calculator needs its own live brief. No new URL approved. |
| H2 | Improve existing Recomp Reality Checker toward genuine calculator intent, if supported. | Hold to Sep 28 plus query/SERP validation. 5,400/month, +50% yearly; existing owner must be preserved. |
| H3 | Muscle-potential scenarios inside existing natty-limit content. | Research hold. 210/month niche; controlled US SERP/formula evidence required, no genetic-ceiling claims. |

**Suggested scope:** F1+F2, then F3–F7; F8 gated. T1 is preferable to another broad batch; P1 is the only executable new article brief. `all` for this audit means P1, T1, F1–F8, retaining gates; H1–H3 are not build approvals. No production approval was provided in this review.

### Current watch dates (supersede historical watch table below)

| Subject | Next evidence gate |
|---|---|
| CTA phases | Actual repair deployment starts the clean clock; keep pre-registered duration/sample gates |
| CPP | Apple approval and public creative verification before custom routing restarts |
| Final-anchor pricing | Sep 11 first D28 age read; later enrollees still immature |
| Ab Analyzer; RENPHO/Withings | Full data through Sep 10, approximately Sep 13 availability |
| Sep 3 Navy/recomp/male-BF/shoulder changes | Initial ~Sep 13; full Sep 4–Oct 1 |
| Sep 6 photo-tool method/result changes | Initial ~Sep 16; full Sep 7–Oct 4 |
| Hume | Sep 22 plus lag; annotate Sep 6 comparison publication |
| Chart/visualizer work | Sep 23 plus lag; protect whole-page growth |
| Aug 31 Progress Photo Compare/Recomp | Sep 28 plus lag; indexing and intended-query ownership |
| Sep 3 / Sep 6 / Sep 7 articles | Periods end Oct 1 / Oct 4 / Oct 5; settled approximately Oct 4 / Oct 7 / Oct 8 |

No new monitor or automation was created. Re-query source state at the next user-requested review.

## New findings (2026-09-06 - photo estimator and customer keyword opportunities)

- Photo estimator release `6a708dc` is live. Treat September 6 as the deployment day, use approximately September 16 for an initial settled read, and September 7-October 4 for a full post-release window. This is a concurrent content/result-copy change for the ongoing CTA experiments, not an experiment decision.
- The current 28-day photo-tool cohort has 1,383 iOS viewers and 67 later same-path store clickers, versus 813 and 41. App-selection roundups also show store handoffs. These are consented, all-channel observations, not verified paid conversions or causal support for a particular new topic.
- Ten distinct future article briefs are saved. First testing priorities: WeightWatchers scanner (260 US/month, KD 17), ZOZOFIT review (720, KD 8), Gravl review (390, KD 4). All require original app evidence before a personal review can be written. WW's +2,000% yearly trend starts from a small base; quarterly demand is down 19%.
- Research-ready formats: Cronometer vs MacroFactor (390, KD 0) as a sourced comparison with an original GainFrame tracking workflow; Styku accuracy (90, KD 0) as a sourced research explainer. Neither format may imply hands-on tests that did not happen.
- Evidence-gated follow-ons: Evolt accuracy (170, KD 0), Oxiline review (260, KD 0), Hume vs RENPHO (140, KD 1, preserve Sep 22 gate), Arboleaf review (140, KD 7), BodySpec review (210, KD 1, lower editorial confidence). Do not substitute larger navigational head-term volume for the specific article query.
- All ten live SERPs contain an AI Overview. Existing generic tool/roundup owners were excluded. No new blog article, device purchase, scan booking or outreach was performed in this research phase.

## New findings (2026-09-04 - CTA assignment integrity and device-qualified conversion)

- **Separate discovery from handoff.** iOS tool clickers rose 55 to 73 on 1,140 to 1,268
  production visitors in Aug 28-Sep 3 versus Aug 21-27. Blog clickers fell 45 to 38 on 1,267
  to 1,452 visitors. The weaker current handoff is the blog; search growth itself is healthy.
- **Treat current variant tables as descriptive.** Tool phase `expanded_result_cards_v2`
  began Aug 31; blog phase `sticky_vs_editorial_inline_v1` began Sep 2. Tool arms have about
  6% of the registered 4,600-viewer sample; blog arms have 104/182 of the required 1,500 each.
  Within-session crossover exists in both tests. No winner, rollback, or arm removal is approved.
- **F1, proposed:** repair the saved-assignment overwrite during consent restoration in both
  experiment helpers and verify stability across eligible pages/reloads without reading storage
  before consent. Start a new phase after repair and retain the old phase as contaminated evidence.
- **F2, proposed:** instrument assignment before material exposure, separate reach from
  exposed-reader CTR, preregister the assignment-based outcome for the clean phase, and verify
  direct/QR attribution. Downstream download events use `$os`, not `platform`. Thirty tracked
  test click IDs have zero exact resolved matches so far, while campaign attribution shows one
  app arrival per blog arm; neither a new install nor a paid winner is established.
- **H1, held:** after valid current-test decisions, test a contextual photo-analysis bridge from
  both visualizers to `/tools/body-fat-from-photo/`, measured on linked downstream store clicks
  per assigned source visitor, not just intermediate tool clicks. Sep 1-3 iOS same-path result
  users with later store clicks: physique rater 20/171, BF photo 9/107, BMI visualizer 2/109,
  BF visualizer 3/111. These small observational cohorts prioritize investigation, not tool ranks.
- **D1, proposed read-only diagnostic:** determine whether rater/photo rate limits and errors
  block a first successful result or affect repeat attempts; no limit-relaxation recommendation.
- **Protect clean measurement.** September 3 tool-dock and blog-design changes belong in the
  release ledger. Freeze visuals during the next clean phase. Measurement dates start at the
  repair deployment, with existing sample/duration gates unless prospectively re-registered.
- Marketing context dated July 21 is stale; historical revenue, pricing, and release status were
  not treated as current. Existing SEO proposals, evidence gates, and content windows remain.

## New findings (2026-09-03 - keyword, tool, and page-two execution)

- **The site is scaling, not stalling.** Search Console recorded 16,953 clicks and 997,347
  impressions in the latest 28 days, up 158% and 189%, while average position improved from 8.46
  to 7.48. CTR compression is consistent with rapid impression expansion.
- **Tools now contribute 42.9% of search clicks.** They generated 7,280 clicks versus 1,640 in
  the prior period (+344%). Physique Rater, Body Fat From Photo, Body Visualizer, Body-Fat
  Visualizer, and AI Body Transformation produced 98.9% of tool traffic; protect their active
  measurement windows.
- **The generic body-fat estimator has the clearest dormant-tool repositioning.** It is indexed
  but sits at average position 53 with no contextual blog links. `us navy body fat calculator`
  has 2,400 US searches, KD 5, and +650% yearly growth; `navy body fat calculator` adds 6,600 at
  KD 14. Retarget the existing owner rather than create a sibling.
- **New content should be evidence-led.** The priority set is WeightWatchers AI Body Scanner
  review (260, KD 17, +2,000% yearly), InBody vs DEXA (720, KD 3), Evolt 360 scanner (390,
  +238% yearly), DEXA body-fat report interpretation (40,500, KD 17, +123% yearly), and a
  lower-priority body-fat-calipers guide (3,600, KD 8, declining). Existing first-party GE Lunar
  report assets cleared the DEXA guide; WeightWatchers, Evolt, and calipers remain evidence-gated.
- **The best page-two actions are specific.** The recomp timeline answer/table/FAQ refresh and
  contextual links to average male body fat and shoulder width shipped. Waist-to-Height Ratio is
  held until the first settled Sep 1+ row; RENPHO and Withings title tests remain gated to Sep 10.
- **Discovery, not indexing, is the dormant-tool issue.** Established tools are indexed. Recomp
  Reality Checker and Progress Photo Compare now each have three contextual article links, and
  both were included in the post-deploy IndexNow submission.

### 2026-09-03 proposal ledger

| Item | Evidence | State |
|---|---|---|
| P1 WeightWatchers scanner review | 260 volume / KD 17 / +2,000% yearly; thin independent-review SERP | **Approved, evidence-blocked** |
| P2 InBody vs DEXA | 720 / KD 3; mixed Reddit/provider/research SERP | **Shipped Sep 3** |
| P3 Evolt 360 | 390 / +238% yearly; manufacturer/local-gym SERP | **Approved, evidence-blocked** |
| P4 DEXA report-reading pillar | 40,500 / KD 17 / +123% yearly; institutional SERP | **Shipped Sep 3 after existing report assets cleared the gate** |
| P5 Body-fat calipers guide | 3,600 / KD 8 / -34% yearly | **Approved, evidence-blocked and lower priority** |
| F1 U.S. Navy estimator retarget | Existing page pos 53; 0 contextual links; 2,400-volume KD 5 exact opportunity | **Shipped Sep 3** |
| F2 Recomp timeline refresh | Exact query pos 13.49; 1,600 volume; missing concise answer/FAQ contract | **Shipped Sep 3** |
| F3 WHtR calculator retitle | Exact query improved to pos 21.27; 14,800 volume / +513%; calculator-led SERP | **Approved, held until first settled Sep 1+ row** |
| F4 Internal-link pass | 1RM, FFMI, male body fat, shoulder width, and two Aug 31 tools lack adequate contextual links | **Shipped Sep 3** |

---

## New findings (2026-09-02 - existing-owner growth, conversion lag, and measurement hold)

- **Search growth remains broad, accelerating, and nonbrand.** GSC reached 16,953 clicks and
  997,347 impressions in 28 days, up 158% and 189%. Average position improved from 8.456 to
  7.481. Brand rows supplied about 4.1% of clicks; residual nonbrand clicks rose about 175%.
- **GA4 confirms engaged discovery, but downstream clicks declined.** Organic sessions rose 118%
  to 15,885 and engagement improved 5.45 points to 69.39%. PostHog App Store clicks fell 7.7%
  over 28 days and 6.0% over 14 days; Google-referred clicks fell in both windows. Do not convert
  search growth into an install, subscription, or revenue claim.
- **Existing tools absorbed the highest-value demand.** The body visualizer rose from 94 to 1,345
  GSC clicks in the latest 14-day comparison and exact-query position improved from 40.31 to
  10.30. The physique-rater tool rose from 100 to 2,431 clicks over 28 days and produced 1,836
  scores. Preserve both measurement windows.
- **Physique check remains an existing-owner opportunity.** Fresh market data is 140 volume / KD
  2 / informational / -18% monthly. The query generated 2 clicks / 430 impressions at position
  8.02, split mainly between the rater tool and interpretation article. The Sep 2 live AI
  Overview cited LeanLens and Power Craft rather than GainFrame, unlike the prior snapshot. Treat
  the citation as volatile and wait for the Aug 23 bridge's Sep 20 full read before changing the
  Quick Answer or adding a definition section. Never create a sibling.
- **No clean net-new executable post survived.** P1 ZOZOFIT remains the only defensible new URL:
  720 volume, +22% yearly, and an open independent-review SERP. The controlled scans, tape
  readings, setup/failure notes, screenshots, and first-person interview still do not exist.
- **Indexing is healthy.** 153/157 valid recent/watch URLs were submitted and indexed. The two
  Aug 6 male gallery URLs remain unknown one day before their Sep 3 action gate. Two Aug 31 tools
  are also unknown but too new to judge until Sep 28. There are no crawled-not-indexed or
  discovered-not-indexed verdicts.
- **Static inventory remains selective, not urgent.** There are 239 posts, 1,349 internal links,
  zero broken links, six founder/product orphans, 50 Quick Answer flags, 92 structured-data drift
  pages, and 212 posts with legacy long dashes. None creates a higher-leverage task than the live
  measurement windows.

### 2026-09-02 decision ledger

| Item | Target / evidence | State |
|---|---|---|
| Body visualizer | 40,500 volume / KD 4; exact-query 80 clicks / 1,879 impressions at 11.50; latest page window 1,345 vs 94 clicks | **Existing owner / measure.** No copy or metadata change before Sep 23 |
| Physique check | 140 volume / KD 2; 2 clicks / 430 impressions at 8.02; live AI citation changed | **Existing owners / hold.** Tool plus article; recheck Sep 20, no sibling |
| Best AI body-fat flagship decay | 478 vs 550 clicks over 28d, but 249 vs 229 in latest 14d; key queries transferred to the photo tool | **Useful ownership transfer.** Protect both owners; no rewrite |
| AI physique roundup decay | 66 vs 120 clicks while rater tool reached 2,431 clicks and 1,836 scores | **Useful ownership transfer.** Do not optimize the blog against the tool |
| P1 zozofit-review | 720 volume / +22% yearly / independent-test gap | **Approved, blocked.** Evidence contract unchanged |
| Aug 6 male gallery URLs | unknown to Google, 27 days old, sitemap and hub coverage verified | **Hold one day.** Reinspect Sep 3 |
| Aug 31 progress-photo/recomp tools | live, sitemap-listed, unknown to Google after one day | **Too new to judge.** Fair index/product read Sep 28 |

### Next measurement gates

| Asset / change | Read | Fair date |
|---|---|---|
| Two unknown male gallery URLs | URL Inspection verdict | Sep 3 |
| Body visualizer launch | exact-query position, CTR, and sessions | Sep 3 initial 28d; Sep 23 Aug 26 work |
| Aug 25 tools/content | query ownership, successful results, and qualified handoff | Sep 4 directional; Sep 22 full |
| Body-visualizer result event | valid results and result-to-CTA rate | Sep 5 directional; Sep 26 full |
| Thelo review | exact brand-query ownership, CTR, and engagement | Sep 6 |
| Aug 30 truth repair | page-to-tool behavior and query stability | Sep 6 directional; Sep 27 full |
| Smart-scale trio | query ownership and CTR | Sep 8 |
| Absmaxx comparison | brand-query ownership and qualified handoff | Sep 10 |
| Rate-my-physique / physique check | CTR, page split, live AI citation, and tool handoff | Sep 20 |
| Aug 31 progress-photo/recomp tools | index verdict, results, and qualified handoff | Sep 28 |
| P1 ZOZOFIT | evidence-pack existence | blocked |

## New findings (2026-08-30 — keyword ownership and growth review)

- **Search growth remains broad, accelerating, and nonbrand.** Search Console reached 15,272
  clicks and 888,340 impressions in 28 days, up 153% and 188%. Average position improved from
  8.38 to 7.63. Brand rows supplied 735 clicks, only 4.8% of the total; residual nonbrand clicks
  rose about 168%. The latest 14 days were also up 86% in clicks and 96% in impressions.
- **GA4 confirms engaged discovery, but downstream clicks are not keeping pace.** Organic sessions
  rose 116% to 14,504, engaged sessions rose 134%, and engagement rate improved 5.37 points.
  PostHog tool results rose across the major surfaces, but App Store clicks increased 18% over 28
  days and fell 6% in the latest 14 days. Google-referred store clicks also fell. Do not translate
  search growth into an install or revenue claim.
- **C2, C3, and C11 remain the expansion engines.** Visual-reference clicks rose 394%,
  measurement/hardware rose 248%, and physique rating rose 1,072%. Every cluster except C10 grew;
  C10 was flat and remains too adjacent to justify a Hevy or Fitbod review.
- **The best emerging keyword is physique check, but it is not a new-page opportunity.** The term
  has 140 US volume / KD 2 and reached 1 click / 352 impressions at position 8.42 from essentially
  no prior ownership. The rater article and tool both rank; physique check ai is already 4 clicks /
  51 impressions at position 4.86 on the tool. Google's live AI Overview cites both assets. Measure
  the Aug 23 change and consider a contained definition section only if CTR remains near zero or
  ownership remains fragmented. Do not create a sibling.
- **No clean net-new executable post survived.** ZOZOFIT review remains the only credible new URL:
  720 volume, +22% yearly, and a weak independent written SERP. It remains blocked on three
  controlled app-only scans, matching tape readings, setup/failure notes, current screenshots,
  and a first-person interview. Hume versus RENPHO requires both devices. Body type calculator is
  a product-mismatch kill despite its 22,200 volume.
- **The factual trust repair shipped.** Two Aug 25 posts falsely said the body-measurements
  calculator accepted seven tape readings, calculated five ratios, and returned circumference
  benchmarks. Commit `a75e850` now describes the photo-only workflow and its limits, normalizes
  the measurement guide's 35 long dashes, and makes the roundup's five FAQ schema answers exactly
  match the visible FAQ. Target keywords and unrelated claims are preserved.
- **Static inventory remains healthy enough to be selective.** There are 239 posts, 17 individual
  tool pages, 1,349 internal links, zero broken links, and no SEO-lane orphans. The topical map
  header is stale at 237 posts / 13 tools and omits 11 posts plus four tools; record the drift, but
  do not elevate documentation maintenance over live-site leverage.
- **Both modified pages are indexed.** The measurement guide and scanning roundup returned
  Submitted and indexed in fresh URL Inspection. The two Aug 6 male gallery watch URLs remain
  unknown and reach their fair action gate Sep 3.

### 2026-08-30 decision ledger

| Item | Target / evidence | State |
|---|---|---|
| Emerging keyword: physique check | 140 volume / KD 2; 352 GSC impressions at 8.42; tool and article both cited in AI Overview | **Existing owner / measure.** No sibling; directional read Sep 2-5, full read Sep 20 |
| F1 photo-proportion tool truth | Two posts promised nonexistent tape inputs, ratios, and circumference outputs | **Shipped Aug 30 in `a75e850`.** Both descriptions corrected; required strict dash and FAQ/schema cleanup complete; targeting preserved |
| P1 zozofit-review | 720 volume, +22% yearly, open review SERP | **Approved, blocked.** Evidence contract unchanged; no draft or URL without it |
| Body type calculator | 22,200 volume / KD 6, but fashion classification and tape-input intent | **Killed.** No honest GainFrame product bridge |
| Hume vs RENPHO / Hevy / Fitbod | missing hardware/diary evidence or weak product bridge | **Hold/reject** |
| Recent Aug 23-30 changes | inside directional or full measurement windows | **Freeze targeting.** Factual corrections remain allowed |

### Next measurement gates

| Asset / change | Read | Fair date |
|---|---|---|
| Two unknown male gallery URLs | URL Inspection verdict | Sep 3 |
| Aug 30 F1 truth repair | page-to-tool visits, successful results, and query/CTR stability without attribution | Sep 6 directional; Sep 27 full |
| Aug 26 body visualizer and links | exact-query clicks, CTR, position, and sessions | Sep 2-5 directional; Sep 23 full |
| Aug 23 rate-my-physique / physique check ownership | click-through, page split, and tool handoff | Sep 2-5 directional; Sep 20 full |
| Aug 25 new tools and content | query ownership, successful results, and qualified handoff | Sep 4 directional; Sep 22 full |
| Thelo review | query mix and engagement | Sep 6 |
| Smart-scale trio | query ownership and CTR | Sep 8 |
| Absmaxx comparison | brand-query ownership and qualified handoff | Sep 10 |
| Aug 29 body-visualizer result event | valid results and result-to-CTA rate | Sep 5 directional; Sep 26 full |
| P1 ZOZOFIT | evidence-pack existence | blocked |

## New findings (2026-08-29 — measurement and proposal reconciliation)

- **Organic growth remains broad and nonbrand.** Search Console reached 14,134 clicks and 818,626
  impressions in 28 days, up 149% and 186% from the prior period. Average position improved from
  8.36 to 7.74. Brand rows contributed 718 clicks, only 5.1% of the property total; residual
  nonbrand clicks rose about 164%.
- **GA4 confirms engaged organic discovery.** Organic sessions rose from 6,337 to 13,638 and
  engagement rate improved from 62.7% to 68.4%. The body visualizer produced 732 organic sessions
  at 74.2% engagement, but it still has no typed result event.
- **PostHog supports measurement work, not a new attribution claim.** Sitewide App Store clicks
  rose 27% over 28 days but fell 4% in the latest two-week comparison. Google-referred store clicks
  were nearly flat over 28 days and down over 14 days; direct and Reddit supplied much of the
  increase. The body visualizer produced 16 store clicks, but traffic-to-result completion remains
  unknown.
- **The prior body-visualizer link proposal is already shipped.** Commit `e59463f` added the three
  planned contextual links and changed the tool page on Aug 26. Do not duplicate the work or alter
  its copy/metadata before the directional Sep 2-5 and full Sep 23 reads.
- **No new post clears every gate.** Existing pages or tools own the striking-distance terms.
  ZOZOFIT remains the one credible open review SERP, but P1 cannot be drafted without three
  controlled app-only scans, matching tape readings, setup/failure notes, current screenshots,
  and a first-person test interview.
- **Two contained fixes survive.** F1 adds a privacy-safe `body_visualizer_result_shown` event.
  F2 makes the indexed DEXA benchmark's five FAQ schema entries exactly match the visible FAQ,
  removes two reader-visible long dashes, and restores the canonical App Store URL. Neither fix
  changes search targeting or factual claims.
- **Recent indexing remains healthy.** All 12 inspected Aug 25 content URLs are submitted and
  indexed. A wider recent/watch sample found 17 of 19 indexed; the same two Aug 6 male gallery URLs
  remain unknown and become fair to act on Sep 3.

### 2026-08-29 decision ledger

| Item | Target / evidence | State |
|---|---|---|
| F1 body-visualizer activation | 732 organic sessions, 74.2% engagement, 16 store clicks; result activation was absent | **Shipped Aug 29 in `5148b60`.** Once after an interacted valid result; properties limited to unit and reference sex |
| F2 DEXA launch quality | submitted/indexed; five FAQ/schema mismatches, two visible long dashes, noncanonical App Store href | **Shipped Aug 29 in `5148b60`.** Exact schema parity, dash normalization, and canonical href; claims and targeting preserved |
| Prior body-visualizer links | three planned SEO-lane links exist in commit `e59463f` | **Shipped Aug 26.** Measure; do not repeat or retarget |
| P1 `zozofit-review` | 720 volume, +22% yearly, open review SERP | **Approved, blocked.** Evidence contract unchanged; no draft or URL without it |
| Hume vs RENPHO / Hevy / Fitbod | missing first-party hardware/diary evidence or weak product bridge | **Hold/reject** |

### Next measurement gates

| Asset / change | Read | Fair date |
|---|---|---|
| Aug 26 body-visualizer page and links | exact-query clicks, CTR, position, and organic sessions | directional Sep 2-5; full Sep 23 |
| Aug 29 body-visualizer result event | valid results, result-to-CTA rate, unit/reference-sex mix | directional Sep 5; full Sep 26 |
| Aug 23 fixes | query mix, page CTR, destination visits, and downstream events | directional as data advances; full Sep 20 |
| Aug 25 benchmark, Hume, atlas, and related work | query ownership and engagement without attribution claims | directional Sep 4; full Sep 22 |
| Two unknown male gallery URLs | URL Inspection verdict | Sep 3 |
| P1 ZOZOFIT | evidence pack existence, then review-query ownership | blocked |

## New findings (2026-08-26 — two-week performance read)

- **The recent direction is decisively positive.** Latest-14d Search Console clicks rose 76% and
  impressions rose 92%; average position improved 0.73. Brand clicks fell by 10 while residual
  nonbrand clicks rose about 82%, so this is not a brand-demand artifact. GA4 organic sessions rose
  44%, engaged sessions rose 51%, and engagement rate improved from 66.1% to 69.5%.
- **Tools are the primary growth surface.** The body visualizer rose 27 -> 738 clicks, physique
  rater 481 -> 1,052, and the photo body-fat estimator 749 -> 1,291. C11 physique rating is up
  1,149% over the stable 28d baseline; C2 visual reference is up 399%. The blog is also growing,
  but the strongest incremental demand resolves to useful tools.
- **Body visualizer is the next best existing-asset bet.** `body visualizer` is 40,500 US volume /
  KD 4 / +22% quarterly. The tool already earns 969 exact-query impressions at position 12.5,
  560 two-week organic sessions, and 74.8% engagement. It has only two contextual inbound links,
  both from founder posts. Add three mature SEO-lane links without changing metadata before Sep 3.
- **Measurement lags traffic.** PostHog activations rose sharply, but App Store clicks were 639 vs
  653 in the two-week comparison. The body visualizer's shared CTA is measured, but its own result
  event is not. Add one privacy-safe activation event before interpreting conversion; do not send
  height, weight, BMI, or other health-sensitive inputs.
- **Aug 23-25 work is too fresh to judge.** The Aug 23 changes have one day in the Search Console
  cutoff; Aug 25 changes have none. The Hume page changed again Aug 25. Directional reads open
  around Aug 30-Sep 4 and full reads around Sep 20-22. Freeze targeting and metadata until then.
- **The new DEXA proof asset needs a contained launch repair.** It is indexed but has zero measured
  impressions through the cutoff. Inventory found five visible-FAQ/schema parity defects and two
  legacy long dashes. Fix those only; preserve every claim and targeting field.
- **No new post cleared every gate.** ZOZOFIT remains the one open SERP, but P1 is already approved
  and still blocked on controlled scans, tape readings, setup/failure notes, live screenshots, and
  a first-person test interview. Hume vs RENPHO remains hardware-gated. Hevy/Fitbod are rejected or
  held on product fit and business evidence.
- **Indexing remains healthy.** 165 of 167 inspected recent or zero-impression URLs are submitted
  and indexed. The two Aug 6 male gallery URLs remain unknown but are inside the Sep 3 fair window.

### 2026-08-26 decision ledger

| Item | Target / evidence | State |
|---|---|---|
| F1 body-visualizer inbound support | 40,500 volume / KD 4; exact query pos 12.5; 738 vs 27 clicks; only two founder inbounds | **Proposed.** Add three contextual links from `normal-bmi-but-look-fat`, `body-fat-percentage-vs-bmi`, and `why-do-i-weigh-more-than-i-look`; no metadata change |
| F2 body-visualizer activation | 560 vs 34 organic sessions, 74.8% engagement; CTA measured but result activation absent | **Proposed.** Add one `body_visualizer_result_shown` event with unit and reference sex only; no sensitive measurements |
| F3 DEXA launch quality | indexed new benchmark; five FAQ/schema parity defects and two legacy long dashes; zero GSC data | **Proposed.** Reconcile schema to visible FAQ and normalize two dashes; preserve targeting and claims |
| P1 `zozofit-review` | 720 volume, +22% yearly, open review SERP | **Approved, blocked.** Evidence contract unchanged; no draft or URL without it |
| Aug 23-25 targeting changes | one or zero measured days | **Freeze.** Directional reads Aug 30-Sep 4; full reads Sep 20-22 |
| Hume vs RENPHO / Hevy / Fitbod | missing hardware/diary assets or weak product/business bridge | **Hold/reject** |

### Next measurement gates

| Asset / change | Read | Fair date |
|---|---|---|
| Aug 23 F1-F4 | page/query movement and downstream events | directional Aug 30-Sep 2; full Sep 20 |
| Aug 25 content/tool work | index/query movement without attribution claims | directional Sep 4; full Sep 22 |
| Body visualizer launch window | exact-query position, CTR, SEO-lane link support | Sep 3 |
| Two unknown gallery URLs | inspect status; strengthen hub links only if still unknown | Sep 3 |
| P1 ZOZOFIT | no clock until the evidence pack and a page exist | blocked |

## New findings (2026-08-23 — keyword expansion reset -> execution)

- **One net-new keyword survived, with an evidence gate.** `zozofit review` is 720 US volume,
  informational, and +22% yearly. The site has no dedicated review; its alternatives page owns
  only a tiny review-query sample. The live SERP lacks a current independent app-only written
  test. P1 is therefore a controlled repeatability/tape review, not a synthesis. It cannot ship
  without first-party scans and screenshots.
- **The product-led expansion batch did not show measurable search demand.** Target Training,
  Physique Match, voice nutrition, recipe import, and progress-report phrases all returned no
  DataForSEO rows. These shipped features may warrant feature/support pages, but they do not yet
  justify keyword-led posts. Correct the stale existing product pages first.
- **Existing owners absorbed most tempting ideas.** About 99 InBody-vs-Withings impressions land
  on `best-inbody-alternatives`; all 124 MyFitnessPal-progress-photo impressions land on
  `best-progress-photo-apps`; the Hume review already carries alternative/comparison coverage;
  the 3D-body-scan hub ranks #5 and is cited twice in an AI Overview. Those are fixes or holds,
  not sibling URLs.
- **Fitbod's headline volume is not enough.** `fitbod app review` is 1,600 volume / KD 1 but down
  19% yearly, with no exact GSC row, one anecdotal `fitbod review` impression, workout-planner
  intent, and no store clicks from the measured existing comparison. Hevy and LeanLens are weaker.
- **Growth remains overwhelmingly nonbrand and tool-led.** Current 28d totals are 11,447 clicks /
  648,562 impressions; residual nonbrand clicks are about 10,743 (+153%). Physique Rater alone
  now has 1,158 clicks, 4,759 impressions, and 1,079 measured scores. The approved rater bridge
  remains the highest-leverage simple fix. Page-dimension totals are kept separate because they
  are not additive to Search Console's property total.
- **Business samples support C3 carefully, not indiscriminately.** The body-scanning roundup
  produced 27 App Store clicks from 694 visitors; ZOZOFIT alternatives produced 2 from 50. Brand
  reviews elsewhere produced 0–1 clicks each. P1 has a commercial job, but its outcome forecast
  remains directional.
- **Technical hygiene is healthy.** The working tree has 239 MDX posts, 1,352 internal links,
  zero SEO-lane orphans, zero broken internal links, and zero missing covers. 507 of 509 sitemap
  URLs are indexed. The topical map is materially stale and must be reconciled when approved work
  ships, not during this review.
- **Data-source recovery is now documented.** DataForSEO OAuth had expired; `codex mcp login
  dataforseo` repaired it and fresh official-MCP data worked in a new process. GSC used the
  documented service-account fallback for `sc-domain:gainframe.app`. No SEO Receipts data entered
  this run.

### 2026-08-23 decision ledger

| Item | Target / evidence | State |
|---|---|---|
| P1 `zozofit-review` | `zozofit review`: 720, +22% yearly; distinct current review gap | **Approved, blocked.** Require three controlled app-only scans, matching tape readings, setup/failure notes, first-party workflow/output/pricing screenshots, and a first-person test interview. Without the pack: HOLD |
| F1 rater CTA bridge | ranking `rate-my-physique` pointed at BF estimator; rater tool has 1,158 GSC clicks and 1,079 scores | **Shipped 2026-08-23.** CTA now routes to `/tools/physique-rater/`; strict FAQ/schema and punctuation cleanup included |
| F2 ZOZOFIT source truth | `best-body-composition-apps` said mandatory $69 suit and made unqualified reliability claims | **Shipped 2026-08-23.** Current app-only/optional-suit workflow, plans, 16 reported sites, official sources, and estimate limitations |
| F3 InBody vs Withings section | ~99 impressions already consolidate on `best-inbody-alternatives` at positions 12–19 | **Shipped 2026-08-23.** Exact section, six-row table, matching FAQ/schema, official Withings source, and contextual review link; primary targeting metadata unchanged |
| F4 shipped-product truth | Target Training and nutrition claims were definitely stale against v3.13 | **Shipped 2026-08-23** on three mature pages; live Target Training workflow, current nutrition suite, medical hedging, and a contextual Target Training inbound. The 15-day-old leaderboard/nutrition announcement still waits until Sep 5 |
| Hume vs RENPHO | 140 volume, KD 1, +250% yearly but -18% quarterly; existing-owner overlap | **Watch**, not proposed; side-by-side assets and post-deploy query split required |

### Measurement windows opened 2026-08-23

| Change | Read | Fair date |
|---|---|---|
| F1 rater bridge | source-path visits to the physique rater, scores, then downstream App Store clicks | directional Aug 30; full Sep 20 |
| F2 ZOZOFIT refresh | page clicks/CTR, ZOZOFIT query mix, and downstream App Store clicks | directional Aug 30-Sep 2; full Sep 20 |
| F3 InBody-vs-Withings section | exact-family impressions, CTR, and position on the existing owner | directional Aug 30-Sep 2; full Sep 20 |
| F4 product-truth pages | page clicks, Target Training query mix, and downstream App Store clicks | directional Aug 30-Sep 2; full Sep 20 |

P1 has no measurement clock because it has no draft or URL. The topical map was not changed:
these fixes do not add a cluster URL. The shared-checkout inventory passed with 239 posts (238
tracked plus the excluded local-only benchmark), all six strict slug checks passed, and the clean
238-post production build passed before shipping. No new-URL indexing submission was made.

## New findings (2026-08-21 same-day rerun - decision scope changed)

- **No new post survived the gates.** Current market candidates are already served, in declining
  zero-click lanes, below the site's evidence threshold, or inside measurement windows. The
  normalized result is `write=[]`, `fix=[rate_my_physique_bridge]`, and the picture/scale/Thelo/ab
  families remain watches.
- **F1/F2 from the morning audit are now local, not shipped.** `hume-body-pod-review` has the
  approved Accuracy/Price/Subscription title and `are-smart-scales-accurate` now links
  contextually to worth-it. Both pass strict slug checks. They belong to an uncommitted workstream;
  do not re-propose or stage them, and do not start their measurement clocks until deploy.
- **Only the rater bridge remains executable.** `rate-my-physique` earns 92 clicks / 2,169
  impressions at 8.5 but its 30-second CTA still points at the BF estimator. The matching rater
  tool earns 1,039 GSC clicks, 880 GA4 organic sessions at 89.7% engagement, 340 scores and 23
  store clicks in 7d. Change the link, not the page metadata and not the cluster shape.
- **The market layer reinforced the hold.** `best smart scale` is now 5,400 volume / KD 4 / -19%
  yearly; the earlier +23% reading is stale. `female body visualizer` is 12,100 / KD 5 / -33%
  with the existing tool inside its 28-day window. `fitbod review` is 1,000 / KD 2 / -12%, but the
  exact query has one GSC impression. Volume alone does not open a page.
- **Static hygiene lost to observed behavior.** `best-ai-personal-trainer-apps` has a 78-word
  Quick Answer defect, but Google already cites it at AI Overview rank 2 and its market is down
  63%. `shoulder-to-waist-ratio` has a valid 57-word answer and AI Overview rank 1. Do not turn
  the local checker into an automatic rewrite queue.
- **Indexing remains healthy enough to measure.** Eight recent blog/tool URLs are indexed. The
  12% and 30% male gallery URLs remain unknown to Google but are inside the Sep 3 window with
  sitemap and hub links already present.

## New findings (2026-08-18 — tools, conversion, next-blog HOLD)

- **Traffic is still compounding.** 9,268 clicks / 530,287 impressions in 28d (+142% / +203%),
  non-brand ~8,581. Aug 16 set a new click record at 502 / 31,894. Sitewide CTR 1.75% (was 2.19%)
  from impression dilution, not a rank drop (position 8.45 vs 8.50).
- **Tools are the working surface.** 3,061 clicks at 12.23% CTR vs blog 4,891 at 0.98%.
  `/tools/body-fat-from-photo/` 1,539c (was 425); `/tools/physique-rater/` 826c / **23.67% CTR** /
  pos 4.0 (new); `/tools/body-fat-visualizer/` 573c. Body-visualizer is still an impression-expansion
  play (77c / pos 33.9, judge Sep 3). Ab-analyzer is 13c, all in the last 7d (judge Sep 10).
- **Conversion picked up at the 28d grain, not from the Aug 17 tool card.** PostHog
  `outbound_app_store_click` 1,229 vs 679 (+81%). Tool completions 3-4x'd (`bf_tool_result_shown`
  2,658 vs 691; `physique_rater_scored` 924 vs 0). Tool-path store clicks stayed ~11/day across
  Aug 10-16 and Aug 17-18. Aug 18 homepage is Reddit + `$direct`. Split path and referrer before
  crediting a tool CTA change.
- **Working blogs are still roundups.** `best-ai-body-fat-apps` 479c (down from 573 as the tool
  absorbed the family — net win), scanning hub 436c (was 143), editor roundup 237c / 54 store
  clicks, transformation roundup 229c. Stats pages (`average-bicep-size` 197c / 49k imp / 0.40%
  CTR) remain zero-click AEO. Do not expand the stats factory.
- **Rate-my-body sibling is HOLD, not GO.** Query×page on `rate my body`: blog 12c pos 8.4, tool
  6c pos 4.8, `ai-physique-rating-apps` 1c pos 19.6. AI variants already resolve to the tool.
  `rate-my-physique` still CTAs `/tools/body-fat-from-photo/`. Next move is F3 (swap CTA Aug 21),
  not a third URL.
- **No new blog areas this run.** DataForSEO unavailable in Cursor; no volume/KD/SERP briefs.
  Do not open a cluster. Next fair content decisions: Hume retitle Aug 19, then Sep 3-10 windows
  (visualizer, WHR/WHtR, Thelo, scales, ab-analyzer).
- **Indexing is healthy.** 10 inspected recent URLs are Submitted and indexed. One SEO-lane
  orphan: `absmaxx-vs-gainframe` (F4 inbound from `recomp-ai-vs-gainframe`). Founder orphans skipped.
- **F1 Hume retitle remains approved-scheduled for Aug 19.** Last 7d the page is 1c / 364i /
  pos 13.9; head terms still missing from the top-250 7d query report.

## New findings (2026-08-12 — App Store progress-keyword reconciliation)

- **The current ASO advice mostly confirms the strategy.** `progress photo tracker` is #6
  (popularity 68 / difficulty 22), `progress photos` is #8 in the supplied provider and #9 in a
  fresh Apple Search API proxy, and broad `progress` is #127-129 at difficulty 70. Protect the
  progress-photo lane; do not chase the broad word.
- **The claim that a tiny metadata edit should produce #1 is too strong.** The title already has
  `Gym Progress Photos` and the subtitle has `Tracker`, so the phrase is already covered in the
  two highest-weight visible fields. The prior Jul 21 API proxy was #4 and the fresh one is #6;
  metadata inclusion is not the missing variable.
- **`body measurement tracker` is a product mismatch despite the attractive App Store score.**
  GainFrame does not log tape/circumference measurements. Its live Google SERP is dedicated
  measurement loggers, templates, and tape-tracking guides. The existing honest measurement-app
  roundup already surfaces directionally at ~position 2; do not add `measurement` to store copy
  until the feature exists.
- **`fitness progress tracker` remains workout-log intent.** The live SERP is Hevy, Strong,
  JEFIT, Google Fit, StrengthLog, and templates. Keep GainFrame complementary through the Hevy
  integration rather than rewriting the listing around a term that promises workout logging.
- **C4 progress photos is healthy and complete:** 459 clicks / 27,679 impressions (+34% / +83%
  versus prior), main hub position 6.47, and rank-1 AI Overview citations for `progress photos
  app`, `progress pics app`, and `picture progression app`. No new post proposed.
- **Proposed ASO F1:** keep title/subtitle fixed and change only the 99-character hidden field from
  `...dexa,hrv,sleep,coach,visual` to `...dexa,coach,pic,compare,pose`. This expands relevant
  progress-photo compounds without adding the mismatched `measurement` or `fitness` terms. Ship
  only with a planned version and freeze indexed metadata for 14 days.
- **Business evidence remains unavailable:** GainFrame PostHog returned zero because the website
  project has not ingested events; GA4, App Store Connect, and RevenueCat were unavailable. The
  operational marketing context is stale (it says v2.32 staged; Apple's live lookup shows v3.0
  released Aug 6 with 45 US ratings).
- **Indexing is still healthy:** all three Aug 11 smart-scale pages are already indexed. The mature
  `smart-integrations-hevy` rejection and two too-new male gallery unknowns are unchanged.

## New findings (2026-08-11 run 2 — smart-scale / RENPHO focus)

- **Product change**: GainFrame now reads weight, body fat, and lean mass from RENPHO scales via
  Apple Health (on-device, no direct scale/account connection). This gives the previously
  click-poor smart-scale lane (C3 hardware sub-lane) a real commercial bridge. Owner supplied two
  in-app screenshots (Integrations screen, Weight/trajectory screen) as first-party assets; they
  exist only as chat images until saved to disk.
- **"best smart scale" (5,400 vol, +23%/yr, KD 4) and "best body composition scale" (4,400, +24%,
  KD 3) are one SERP** (serp_competitors verified). The site has no page on the former; writing
  one would cannibalize `best-body-composition-scales` (pos 14.6). Proposed F1: retitle + extend
  that page to chase both.
- **"are smart scales worth it" (210, +91%/yr, KD 12) is the only rising query in the scale lane.**
  Its SERP has an AI Overview with a pros/cons block and no lifter-specific result. Proposed P1.
- **Apple Health scale family (~930/mo combined, KD 1-8, all declining)**: no ranking page covers
  the post-sync app workflow. Proposed P2 roundup as a strategic-fit (not volume) bet, stated
  honestly.
- **`renpho-scale-review` is the lane's biggest waste**: 748 impressions, 0 clicks, pos 16-31 on
  its query family; "renpho scale accuracy" is 880 vol at KD 3. Proposed F2 (integration section +
  accuracy Quick Answer + meta description).
- Killed this run: "best time to weigh yourself" (3,600, -18%), "how often should you weigh
  yourself" (1,300, -19%), "renpho health app" (navigational), standalone "how do smart scales
  work" (declining; folded into P1), "renpho vs withings" (40 vol; comparison lane held).
- DataForSEO WAS available this session (6 calls) despite being absent in run 1 the same morning —
  connector availability varies per session, so recheck each run before recording unavailable.

## New findings (2026-08-11)

- **Traffic set another record**: 7,902 clicks / 422,057 impressions in 28d (+209% / +300%
  versus prior), with 7,208 residual non-brand clicks (+231%). Aug 9 reached 448 clicks and
  23,597 impressions. GA4 separately showed 8,765 organic sessions (+199%), 65.2% engagement,
  and 181-second average session duration.
- **Conversion evidence remains missing**: the correct PostHog project has no events in the last
  30 days, and App Store Connect / RevenueCat were unavailable. Do not translate GA4 engagement
  into App Store clicks, downloads, or subscriptions. The operational figures in
  `app-marketing-context.md` are stale (Apr 20 metrics; May 20 goals).
- **Indexing is healthy at corpus scale**: 254 of 257 inspected URLs are submitted and indexed.
  The only mature rejection is `smart-integrations-hevy` (Feb 21, 557 words, crawled Jul 5),
  which substantially overlaps the indexed `hevy-app-gainframe-integration` page. Proposed F1:
  preserve the unique Album Sync section on the survivor, repoint four external inbound sources,
  remove the survivor's reciprocal link, 301, and remove the rejected page. Two Aug 6 gallery
  URLs are unknown but already in the sitemap and
  hub; judge them Sep 3 rather than treating them as a crawl problem.
- **Body-composition F2 remains supported but the approval gate is not open**: loser
  `best-ai-body-composition-app` fell 43→14 clicks and pos 11.03→17.22; winner held 49→50 clicks
  and pos 8.58→8.27. They share 10 visible queries, with the winner at 7.78 vs loser at 37.4 on
  `body composition app`. The explicit approval still requires data through Aug 11 (~Aug 13).
- **Women-chart overlap is real but gated**: the unisex and women-only chart pages share 46
  visible queries, and the unisex page currently dominates female-picture variants. The women
  page's 28-day window opens Aug 15; no merge or retarget before then.
- **The `rate my body` decision reset**: a parallel-session Aug 11 refresh changed
  `rate-my-physique` specifically for that query and added an inbound link. Recheck around Aug 21;
  do not create the sibling page at the old Aug 20 gate.
- **DataForSEO was absent from the session**: 0 calls; no prior volume/KD/intent/trend or AI
  Overview result was represented as fresh, and no post dependent on missing market/SERP evidence
  was proposed.

## New findings (2026-08-09)

- **Physique-rater breakout**: `/tools/physique-rater/` went 0 clicks ever → 277/wk (Aug 1–7) at
  pos 2.7–4.4 across the query family, starting Jul 31 — now the #2 tool by clicks. Timing
  coincides with the Aug 1 de-orphaning batch (causation not claimed). The "press C11" bet is
  paying off ahead of the Aug 20 reads.
- **`/body-fat/` gallery is content-graph-orphaned**: indexed, ~2,758 imp at pos 8–17, 19 clicks,
  and zero links from any blog post. Proposed F1 (8 named source posts; chart hub excluded until
  its window closes ~Aug 17).
- **`best-ai-body-composition-app` is the losing twin**: 42→15 clicks; on the "body composition
  app" family Google serves `best-body-composition-apps` at 7.4 vs this page at 41–50; its unique
  keywords are micro-volume ("ai body analyzer" 70). Proposed F2: 301 fold-in, re-verify Aug 11.
- **`best-body-fat-calculator-from-photo` decay (38→6) explained, no action**: its query family
  consolidated onto `/tools/body-fat-from-photo/` (152→1,302 clicks) — a net win.
- **Thelo** (new AI fitness app): "thelo app reviews" 65 imp @ 6.5 via the track-body roundup
  only; DataForSEO data starts May 2026 (brand-new). Proposed P1 dedicated review,
  competitor-scan first.
- Killed this run: "ai body editor" 1,600/KD 12 (already served at pos 6.0 by the vs-real-analysis
  page — do not cannibalize), "body fat percentage pictures" 2,900 (−45%/yr + pages in window),
  "normal hip size for female" (frozen zero-click stats), "average waist size women" (170 vol).

## New findings (2026-08-07)

- **Jul 18 chart CTR test FAILED**: post-change CTR 0.52% (72 clicks / 13,742 imp Jul 19–Aug 5)
  vs ~0.7–1.0% before, position unchanged (~11). Revert proposed (F1). Daily impressions also
  fell after Jul 22 — consistent with the −45%/yr market decline, cause not claimed.
- **Competitor gap analysis complete** (Spren / SKOR / ZOZOFIT domain intersections — the item
  deferred 2026-08-06): **essentially empty.** SKOR = zero qualifying gaps; ZOZOFIT = all
  workout/nutrition intent (killed wholesale); Spren = local DEXA navigational + gynoid/android
  fat (1,000 / 720 vol, definitional zero-click — killed under the stats freeze). Do not re-run
  these three intersections without a reason; the lane is clean.
- **WHR opportunity**: `waist-to-hip-ratio` page was pos 14.7 / 871 imp, long-tail only, on an
  18,100-vol flat KD-29 head term. Same pre-fix shape as WHtR. Calculator (F2) was proposed with
  a hold-until-Aug-16 recommendation; **owner approved `all` and it shipped 2026-08-07** —
  directional read ~Aug 17, full read ~Sep 4, against the 14.7 / 871-imp baseline.
- `/tools/body-visualizer/` indexed within ~1 day of ship (crawled 2026-08-07).
- Tooling: the `gsc` MCP server can be absent from a session; the skill now records the direct
  Search Console API fallback via the service account.

## New finding (2026-08-06): the body-visualizer family

≈86K monthly searches at KD ≤17, mostly rising, transactional-leaning, and the SERP is held by a
Max-Planck research demo + thin single-purpose tool sites (bmivisualizer.com, howheight.com) — no
medical or editorial lockout. Head term **"body visualizer" 40,500 vol, +22%/yr, KD 4–8**; family
includes female body visualizer (12.1K, KD 9), body shape visualizer (12.1K, KD 12), bmi
visualizer (6.6K, **+124%**), masculine body visualizer (4.4K), 3d body visualizer (1.9K), weight
visualizer (1K, KD 7). The site already ranks 4.8 for "body fat visualizer" with the exact asset.
Approved and shipped 2026-08-06 as a new `/tools/body-visualizer/` with height/weight/BMI input,
male/female standardized reference art, careful non-predictive limitations, and distinct metadata.
The separate route preserves the existing pos-4.8 ranking for the exact body-fat query. Also
killed the same run: menopause head term (YMYL SERP lockout verified live —
rescue is visual long-tail only), `resistance-training-guidelines` CTR (6.8K impressions are
LLM-grounding machine queries, not human demand).

---

## The central finding (2026-08-01 baseline)

Traffic is compounding hard — 28d clicks went **1,349 → 5,685 (+321%)** and impressions
**55,637 → 286,717 (+415%)** against the prior 28 days. Average position improved from roughly 12
to 8.3. That is the July publishing batch landing.

But the impression growth and the click growth are coming from **two different kinds of page**,
and conflating them would produce the wrong plan:

| Lane | Example | 28d impressions | CTR | What it does |
|---|---|---:|---:|---|
| Commercial / tool | `/tools/body-fat-from-photo/` | 8,814 | **11.07%** | Converts |
| Commercial / roundup | `/blog/best-ai-body-fat-apps/` | 10,110 | **5.76%** | Converts |
| Stats / informational | `/blog/average-bicep-size/` | 14,462 | **0.32%** | Impressions only |
| Stats / informational | `/blog/body-fat-percentage-chart/` | 20,381 | **0.65%** | Impressions only |
| Stats / informational | `/blog/average-chest-size/` | 7,645 | **0.39%** | Impressions only |

`average-chest-size` sits at **position 6.6** and converts at **0.39%**. A page at position 6-7
normally earns 3–8%. The gap is the SERP answering the question without the click — these are
definitional queries that AI Overviews and featured snippets satisfy in place.

**DataForSEO confirms this is structural, not a fixable CTR problem.** The whole stats family is
in market decline:

| Keyword | Volume | Yearly trend |
|---|---:|---:|
| average bicep size | 1,600 | **−66%** |
| ai personal trainer | 720 | **−63%** |
| ideal body measurements men | 110 | **−59%** |
| skeletal muscle mass percentage | 210 | **−56%** |
| body transformation app | 30 | **−50%** |
| body fat percentage chart | 14,800 | **−45%** |
| average hand size | 2,900 | −33% |
| how to get a smaller waist | 5,400 | −33% |
| average chest size | 210 | −33% |

Meanwhile the physique-rating lane is the only thing growing:

| Keyword | Volume | Yearly trend | KD | Status |
|---|---:|---:|---:|---|
| **rate my physique** | 590 | **+108%** | 8 | Post exists, **orphaned** |
| **physique rater** | 320 | **+85%** | — | `/tools/physique-rater/` live, pos 7.0 |
| body fat visualizer | 720 | **+22%** | 4 | Tool live, pos 8.0, transactional intent |
| ai body fat calculator | 210 | +22% qtr | — | pos 6.4 |

### What that means for the plan

1. **Stop expanding the measurement-stats cluster.** It is 11 posts deep into a family where the
   head terms are shedding 19–66% of volume a year and the traffic that remains does not click.
   The cluster is not broken; the market is leaving.
2. **Press the physique-rating lane.** It is the only cluster with positive yearly trend
   (+85% to +108%), low difficulty (KD 8), and commercial intent. GainFrame already ranks there.
3. **Protect the converters.** The homepage (16.88% CTR), `/tools/body-fat-from-photo/` (11.07%),
   and `best-ai-body-fat-apps` (5.76%) produce most of the real traffic. Nothing should destabilise
   them.

---

## New finding (2026-08-02): the self-assessment lane

LeanLens gap analysis + keyword scoring converge on a cluster GainFrame has no page for:
"do i look fat" (480 vol, **+1312%/yr**, KD 10), "am i fat" (5,400, +124%, KD 77 head term),
"ai body rater" (+57%), "body composition pictures" (KD 10). GSC shows "am i fat ai" queries
already hitting the site (55 imp @ 8.3) with no dedicated page. Proposed as P1 2026-08-02.
Killed the same day: first-cut guide (−80%), progress-photo poses (30 vol), withings review
(−19% + hardware reviews underperform), mogged/looksmaxxing lane (volatile, off-positioning) —
prune these from topical-map gap lines when next edited.

## Cluster bets

| Cluster | Stance | Why |
|---|---|---|
| AI body-fat estimation (C1) | **Protect** | Core money cluster; the photo tool is absorbing high-intent calculator/estimator queries from the flagship roundup. Saturated; do not expand |
| Physique rating (C11) | **Press existing assets** | Tool and article ecosystem is growing quickly. The next decision is a Sep 20 `physique check` AEO read, never a sibling page |
| Body-fat visual reference (C2) | **Hold / measure** | Body visualizer is the largest current opportunity and already moved sharply. Preserve the Aug 26 to Sep 23 window |
| Scanning / measurement (C3) | **Selective press** | Largest mapped cluster and strongest commercial roundup. Freeze stats pages, but permit distinct evidence-led brand reviews such as asset-gated ZOZOFIT P1 |
| AI coach / trainer (C9) | **Freeze** | "ai personal trainer" is −63%/yr at pos 9.8 with 0.84% CTR |
| Progress photos (C4) | **Hold** | Steady; AI Overview citations at rank 1 for "progress photos app" |
| GLP-1 (C8) | **Watch** | Untested since July batch; needs its own measurement window |

---

## Structural debt

**Largely cleared 2026-08-01.** As of 2026-09-02: 239 working-tree MDX posts, 1,349 internal
links, 6 orphans, median inbound 3, zero broken internal links, and zero missing covers.

- **6 orphans remain**, all founder/product-lane (exempt — judged on sessions/distribution, not
  GSC link equity).
- **50 Quick Answer defects remain.** They include frozen stats pages and a smaller set of
  commercial pages. Fresh AI Overview citation data was unavailable 2026-08-11, so do not bulk
  prioritize from the local count alone. Pages inside a measurement window remain untouched.
- The stricter Aug 11 checker now reports **92 structured-data contract drifts** and **212 posts
  with reader-visible long dashes**. These are not a blanket rewrite
  mandate; every newly modified post must pass the strict gate, and legacy work needs a
  leverage-ranked scope.
- **Cannibalization: none real.** The one flagged pair was a false positive (see below).

---

## Hypotheses ruled out

- ~~"New posts aren't indexing."~~ **Ruled out 2026-08-01.** All 10 recently-published URLs
  sampled came back `Submitted and indexed`, crawled 2026-07-20 to 2026-07-27. There is no crawl
  bottleneck; publishing is not blocked.
- ~~"The stats pages have a CTR/title problem."~~ **Ruled out 2026-08-01.** They rank at positions
  6–8 and the queries are definitional with declining volume. This is zero-click demand, not a
  snippet-copy problem. Retitling will not recover it.
- ~~"`average-bicep-size` and `average-chest-size` cannibalize each other."~~ **Ruled out
  2026-08-01** by `get_search_by_page_query`: zero shared queries. The bicep page serves
  "14.5 inch biceps", the chest page serves "40 inch chest". High title overlap came from a shared
  series template. **Title-overlap pairs must be verified against real queries before any merge** —
  acting on the signal alone would have deleted a page earning 7,645 impressions.

---

## AEO position

GainFrame is cited in Google AI Overviews for **30+ keywords**, several at rank 1–3:

- rank 1 — "progress photos app", "picture progression app", "body composition app"
- rank 2 — "best body editing apps", "body fat ai", "average american male waist size",
  "dexa scan alternatives", "alternative to dexa scan", "body fat app"
- rank 3 — "ai body fat calculator", "16.5 inch arms", "average dad bod", "apps that make you skinnier"

Two of those cited keywords have strong positive trend: **"dexa scan alternatives" (+80%)** and
**"alternative to dexa scan" (+29%)**, both already at rank 2 via `/blog/dexa-scan-alternative/`.
That page is worth defending and deepening.

---

## Measurement windows (do not touch)

| Item | Type | Window opens |
|---|---|---|
| P1 `zozofit-review`, if approved and asset-complete | New post, 28d | 28 days after deploy |
| Hume vs RENPHO candidate | Existing-owner/query split | 7–10 days after the local Hume metadata change deploys; no clock while uncommitted |
| `gainframe-leaderboard-nutrition-tracking` factual refresh | New-post/content window | 2026-09-05 |
| Local-only `ai-body-fat-estimator-accuracy-dexa-test` | Other workstream / new post | 28 days after its owning workstream deploys |
| Everything published 2026-07-23 → 2026-07-26 | New post, 28d | ~2026-08-20 to 2026-08-23 |
| Everything published 2026-07-16 → 2026-07-19 | New post, 28d | ~2026-08-13 to 2026-08-16 |
| `do-i-look-fat`, `body-composition-pictures` | New post, 28d | 2026-08-30 |
| `am-i-skinny-fat-quiz` (renders + fold-in), `ideal-body-measurements-women` (retitle) | Content/metadata | ~2026-08-12 |
| `menopause-body-composition` (pre-existing) | New post, 28d | 15 impressions at position ~8.6; still below the ≥30 reliability threshold |
| ~~`body-fat-percentage-chart` Jul 18 CTR test~~ | Metadata | **Closed 2026-08-07: test failed** (0.52% vs ~0.7–1.0%); reverted to control same day — new 7–10d window to ~2026-08-17 |
| `waist-to-hip-ratio` WHR calculator (F2) | Content | Directional ~2026-08-17; full ~2026-09-04 (baseline pos 14.7 / 871 imp) |
| `thelo-app-review` | New post, 28d | 2026-09-06 (baseline: "thelo app reviews" 65 imp @ 6.5 via the roundup) |
| `/body-fat/` gallery post-link boost (Aug 9) | Content | Directional ~2026-08-19; gallery's own 28d window ~2026-09-01 (baseline 19 clicks / ~2,758 imp / pos 8–17) |
| `best-body-scanning-measurement-apps` "body scan app" anchors | Content | Directional ~2026-08-19 (baseline pos 6.8 / 343 imp on the query) |
| `body-fat-percentage-chart-women` vs unisex chart | New post / shared-query diagnosis | 2026-08-15 (46 visible shared queries; hold merge/retarget until then) |
| `recomp-ai-vs-gainframe` F4 link + dash/metadata cleanup | Metadata/content | ~2026-08-25 to 2026-08-28 |
| `rate-my-physique` Aug 11 query refresh + new inbound link | Content | 2026-08-21; sibling HOLD; F3 is CTA to `/tools/physique-rater/` |
| `aesthetic-physique-body-fat-percentage` → `rate-my-physique` inbound link | Content | ~2026-08-21 directional |
| Approved F2 `best-ai-body-composition-app` fold-in | Explicit approval gate | Recheck with data through Aug 11, expected ~2026-08-13; do not ship sooner |
| `best-body-composition-scales` retitle + `renpho-scale-review` refresh (Aug 11) | Metadata | ~2026-08-21; position reads ~Sep 10 |
| `are-smart-scales-worth-it`, `best-smart-scales-apple-health`, `renpho-gainframe-integration` | New posts, 28d | ~2026-09-08 |
| `/body-fat/12-percent-body-fat-male/`, `/30-percent-body-fat-male/` | New gallery URLs, unknown to Google Aug 11 | 2026-09-03; sitemap + hub links already verified |

No existing-page metadata was edited in the Aug 11 refresh, but the exact-query body copy and an
inbound link changed. The new body visualizer's 28-day window opens 2026-09-03; the WHtR
calculator's earliest directional read is 2026-08-16, with a full read on 2026-09-03.

---

## 2026-08-11 run 2 shipped (smart-scale series)

| Item | Target | Evidence | State |
|---|---|---|---|
| P1 `are-smart-scales-worth-it` | are smart scales worth it (210, +91%, KD 12) | live SERP brief in audit; AEO pros/cons citation shape | **Shipped 2026-08-11**; 28d window ~Sep 8 |
| P2 `best-smart-scales-apple-health` | family ~930/mo, KD 1-8, declining (strategic-fit bet) | brief in audit; unique post-sync angle; proven roundup format | **Shipped 2026-08-11**; 28d window ~Sep 8 |
| P3 `renpho-gainframe-integration` | ~40/mo; Integration page (Hevy template) | destination for the in-app "RENPHO Setup Guide" row | **Shipped 2026-08-11**; judged on product job, not GSC |
| F1 retitle best-body-composition-scales | best smart scale 5,400 +23% KD 4 (shared SERP) | one-SERP proof via serp_competitors; page was 14.6 | **Shipped**; metadata window to ~Aug 21, position read ~Sep 10 |
| F2 renpho-scale-review refresh | renpho scale accuracy 880 KD 3 | was 748 imp / 0 clicks at pos 16-31 | **Shipped**; window to ~Aug 21, read ~Sep 10 |
| Interlink exclusion | are-smart-scales-accurate | inside Aug 9 anchor-read window | Present locally 2026-08-21, uncommitted; start read after deploy |
| Strict-gate cleanup | 9 touched posts pass no-dash + schema gates | sitewide legacy-dash count 234 → 228 | Done in the same commit |

## 2026-08-11 proposed / gated

| Item | Evidence | State |
|---|---|---|
| F1 fold `smart-integrations-hevy` into `hevy-app-gainframe-integration` | Mature `Crawled - currently not indexed` verdict; thin 557-word page; generic description + schema drift; substantial feature overlap; 0 current organic sessions on either page | **Proposed, not approved**. Preserve Album Sync section/screenshot, repoint four external inbound sources, remove the survivor's reciprocal link, add 301, remove rejected MDX |
| F2 fold `best-ai-body-composition-app` into `best-body-composition-apps` | Loser 43→14 clicks / pos 17.22; winner 49→50 / pos 8.27; 10 shared queries; winner 7.78 vs loser 37.4 on head term | **Already approved 2026-08-09, still gated** until data through Aug 11 arrives ~Aug 13 |
| New posts | DataForSEO unavailable; current GSC candidates are served or in windows | **None proposed** |

---

## 2026-08-06 shipped / held

Owner approved `all` after the review, choosing the separate-page variant for P1:

| Item | Evidence | Note |
|---|---|---|
| P1 body-visualizer tool page | "body visualizer" 40,500 vol +22% KD 4–8 + ~86K family | **Shipped** as separate `/tools/body-visualizer/`; 28d window 2026-09-03 |
| F1 `waist-to-height-ratio` WHtR calculator widget | pos 13.2, 2,542 imp, 12,100 vol **+49%/yr** | **Shipped** without metadata change; directional read 2026-08-16 |
| F3 topical-map backfill (82 omitted Jul 9–23 parallel-session posts) | Exhaustive git-to-map reconciliation; Aug 2 duplicate near-miss root cause | **Completed**; all 98 period posts now represented |

Held from the 2026-08-06 review: the menopause visual/PAA expansion. The exhaustive page report
shows 14 impressions at position 9.0; the top-50 report hid the page and was initially mistaken
for zero. Wait for ≥30 impressions before treating its position or targeting diagnosis as real.

From 2026-08-02: everything approved shipped same day EXCEPT the P2 menopause post, which turned
out to already exist (published 2026-07-09 by a parallel session — stale topical-map gap line;
skill now requires per-candidate existence grep). **Rate-my-body sibling: HOLD as of 2026-08-18**
(tool already ranks the AI variants; next move is the Aug 21 CTA swap on `rate-my-physique`, not a
new URL).

From 2026-08-01 (`fixes all` approved; both posts declined that cycle):

| Post | Keyword | Volume | Trend | Why it is still worth doing |
|---|---|---:|---:|---|
| Physique-rating lane expansion | `rate my physique` / `physique rater` | 590 / 320 | **+108% / +85%** | Only cluster with positive market trend, KD 8, site already at pos 7.0 |
| DEXA alternatives deepening | `dexa scan alternatives` | 90 | **+80%** | AI Overview rank 2 already held; F4/F5 strengthened the page, so measure before extending |

Re-check both against fresh data before writing — the fixes shipped 2026-08-01 may move these on
their own.

---

## Watch next run

| What | Metric | When |
|---|---|---|
| Two unknown male gallery URLs | URL Inspection verdict; action only if still unknown at the fair gate | 2026-09-03 |
| `/tools/body-visualizer/` | initial 28d query ownership, then Aug 26 link/copy window | 2026-09-03 initial; 2026-09-23 full |
| `rate-my-physique` / `physique check` | CTR, tool/article split, live AI citation, and tool handoff | 2026-09-20 |
| Aug 31 progress-photo/recomp tools | URL Inspection, successful result events, qualified handoff | 2026-09-28 |
| P1 ZOZOFIT review | first-party scan/tape/screenshot pack; after ship, exact review-query owner and App Store clicks | asset gate first; then 28d after deploy |
| Hume vs RENPHO | query×page across Hume review, scale roundup, and RENPHO review; side-by-side hardware assets | 7–10d after Hume local metadata deploys |
| `gainframe-leaderboard-nutrition-tracking` | correct shipped nutrition claims without interpreting early rank | 2026-09-05 |
| Approved F2 body-composition fold-in | loser vs winner on shared queries with data through Aug 11 | ~2026-08-13 |
| `body-fat-percentage-chart-women` vs unisex chart | shared-query split; differentiate/merge decision | 2026-08-15 |
| `rate-my-physique` after Aug 11 exact-query refresh | sibling HOLD; F3 CTA bridge to physique-rater remains the only proposal | 7d after ship |
| `/tools/physique-rater/` | position (currently 7.0) on "physique rater" | 2026-08-15 |
| `dexa-scan-alternative` | holds AI Overview rank 2 | 2026-08-15 |
| `menopause-body-composition` | visual/PAA expansion decision after ≥30 impressions | next cycle with enough signal |
| `/tools/body-visualizer/` | indexation, impressions, ranking across the ~86K family, engagement | 2026-09-03 |
| `waist-to-height-ratio` calculator | rank vs 13.2; clicks/CTR vs 2,542-impression baseline | 2026-08-16 directional; 2026-09-03 full |
| Stats-cluster CTR | whether 0.3–1.0% is stable or still falling | 2026-09-01 |
| Sitewide CTR | 1.98% and falling as impressions scale — expected, confirm it stabilises | 2026-09-01 |
| Two unknown male gallery URLs | discovery / index verdict | 2026-09-03 |
| `thelo-app-review` | 28-day brand-query verdict | 2026-09-06 |
| Smart-scale series (P1/P2/P3) | indexation, then 28d positions; P1 AI Overview citation check | index check next run; 2026-09-08 |
| `best-body-composition-scales` | "best smart scale" + "best body composition scale" positions vs 14.6 baseline | 2026-08-21 CTR; 2026-09-10 position |
| `renpho-scale-review` | "renpho scale accuracy" family vs 16-31 / 748 imp / 0 clicks baseline | 2026-09-10 |
| `are-smart-scales-accurate` | contextual link to worth-it exists locally but is uncommitted | 7d after deploy |
| Hume retitle F1 | approved title exists locally but is uncommitted | 7-10d after deploy |
| Tool conversion card | tool-path store clicks vs homepage Reddit/direct | next run with ≥7d after Aug 17 |
| `absmaxx-vs-gainframe` orphan | inbound from `recomp-ai-vs-gainframe` | **Shipped 2026-08-18** |


## 2026-09-06: ten sourced articles with protected query ownership

Wrote ten current-product evaluations and comparisons under the user's instruction to write the researched opportunities without cannibalizing existing work. See [ownership contract](../keyword-research/2026-09-06-blog-ownership.md) and [execution audit](2026-09-06-blog-batch.md). Baseline 241 posts, now 251; no new title/description overlap pairs; three contextual inbound links per article. The eight original personal-testing briefs remain unfulfilled as first-person evidence. This publication uses a different, explicitly disclosed sourced format and future testing should update the same URLs.

Preserve best-zozofit-alternatives, macrofactor-review, hume-body-pod-review, renpho-scale-review, and dexa-scan-body-fat-percentage as their existing intent owners. Hume vs RENPHO is limited to Body Pod versus MorphoScan Nova. Hume's September 22 review must annotate the new adjacent publication as an intervening event. Assess the new 28-day window September 7 to October 4 after final data is available, no earlier than October 7, using query-family combined clicks and consented article-to-App-Store behavior. No paid-customer or ranking guarantee, and no new automation.
