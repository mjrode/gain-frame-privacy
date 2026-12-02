# Tool result CTA experiment — readout before changing the physique-rater copy

Pulled 2026-12-02 from PostHog project 357433, trailing 30 days,
`experiment_phase = improve_vs_future_v4_stable_assignment`,
QA-forced assignments excluded. Denominators are unique people who
actually saw the card (`tool_cta_viewed`, 40% visible), not page
visitors.

## Why this exists

The page/CTA review recommended rewriting the physique-rater result
card, on the reading that the page converts 250/4,788 = 5.22% while its
usage-limit gate converts 8.47%. That comparison was wrong: the two
numbers have different denominators. 4,788 counts everyone who loaded
the page, including the 1,885 Android visitors who can never produce an
App Store click. Measured against people who saw the card, the
physique-rater result card is one of the best surfaces on the site.

**The copy is not the problem. Do not rewrite it.**

## Per-arm, iOS, 30 days

| Tool | Improve | Future | Winner | p |
|---|---|---|---|---|
| physique_rater | **84/906 = 9.27%** | 61/919 = 6.64% | Improve | 0.0375 |
| body_shape_compare | 9/169 = 5.33% | **24/204 = 11.76%** | Future | 0.0293 |
| ab_analyzer | 4/64 = 6.25% | **13/63 = 20.63%** | Future | 0.0173 |
| ai_body_transformation | 8/222 = 3.60% | 3/217 = 1.38% | Improve | 0.1366 |
| body_fat_visualizer | 3/551 = 0.54% | 4/552 = 0.72% | — | ns |
| six_pack_timeline | 0/8 | 3/17 | Future | 0.2053 |
| **Sitewide** | **108/1,875 = 5.76%** | **108/1,921 = 5.62%** | **dead heat** | **0.8545** |

## The finding

Sitewide the experiment is a tie — 0.14pp apart, p=0.85. It reads as
"no effect." It isn't. Three tools have moved past p<0.05 and **they
disagree about which arm wins**:

- physique-rater wants Improve (+2.63pp)
- body-shape-compare wants Future (+6.44pp)
- ab-analyzer wants Future (+14.38pp)

The experiment holds one message angle fixed across 11 tools, so these
cancel in the average. Calling it on the sitewide number would ship the
wrong copy to the three tools that have an answer, and the daily Slack
report — which only prints the sitewide split — will keep saying
"no eligible leader" indefinitely.

This is a design fault, not a sample-size problem. More traffic makes
the sitewide number *more* precisely a tie.

## What to do instead

1. **Stop treating this as one experiment.** Resolve it per tool. The
   three significant tools get their winning angle pinned; the rest stay
   randomized until they have enough data. This needs no new copy — both
   arms already exist for every tool in `lib/tool-cta-experiment.ts`.
2. **Update `worker/experiments/tool-cta-report.ts`** to print the
   per-tool split, not just the sitewide one. Today's report structurally
   cannot surface the result above.
3. **Then** look at Android, which is the actual hole on these pages:
   1,885 CTA viewers across the three physique-rater placements,
   **zero** App Store clicks, 559 dismissals (41.2%). It converts to
   email instead (61 submissions), so it is a separate funnel — but it
   is the reason every page-level rate on the tools looks half as good
   as it is.

## Physique-rater, for the record

Measured honestly, by placement and platform, 30 days:

| Placement | Platform | Clicked/viewed | Rate | Dismissed |
|---|---|---|---|---|
| lifetime_limit | ios | 6/34 | 17.65% | — |
| daily_limit | ios | 91/645 | 14.11% | — |
| daily_limit | desktop | 12/98 | 12.24% | — |
| result | desktop | 27/260 | 10.38% | 21 (8.1%) |
| result | ios | 145/1,825 | 7.95% | 610 (33.4%) |
| result | android | 0/1,357 | 0.00% | 559 (41.2%) |
| daily_limit | android | 0/503 | 0.00% | — |

The limit gate still beats the result card roughly 2:1 on iOS, which is
real and worth its own look. But the result card at 7.95% — 9.27% on the
winning arm — is not underperforming, and the 33.4% iOS dismissal rate
is a more interesting signal than the copy.
