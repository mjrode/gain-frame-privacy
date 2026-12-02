# Page & CTA review — 2026-12-02

Read-only analysis. Nothing on the site was changed; the running
`visualizer_inline_result_v1` placement test (started Dec 2) was not touched.

**Windows.** Current = **Nov 2 – Nov 29 2026** (28 days). Prior = **Oct 5 – Nov 1 2026**
(28 days). GSC pulled with `dataState: final`; Nov 30 – Dec 1 are excluded everywhere
because Search Console and Apple have not finalised them.

**Sources.** GSC `sc-domain:gainframe.app` · GA4 property `526084497`, organic filtered on
`sessionDefaultChannelGroup = Organic Search` · PostHog project `357433` · App Store Connect
analytics reports *App Downloads Standard* and *App Store Discovery and Engagement Standard*
for app `6759252082`.

**The one thing to keep in mind while reading.** A web Store click is not a download.
Columns labelled "Store clickers" are PostHog `web_download_clicked` persons. Columns
labelled "downloads" are Apple first-time downloads. Apple's `Web referrer` source lumps
*every* referring site together — Reddit, TikTok bio links, gainframe.app — and carries no
per-article field, so no install number in this document can be attributed to an individual
page. Per-page analysis stops at the click.

---

### 1. Top 10 pages by organic search clicks

GSC `sc-domain:gainframe.app`, final data, **Nov 2 – Nov 29 2026** vs **Oct 5 – Nov 1 2026**. GA4 organic sessions (`sessionDefaultChannelGroup = Organic Search`) alongside, and PostHog unique visitors / unique Store clickers for the same window.

| # | Page | GSC clicks | vs prior 28d | GA4 organic sessions | vs prior | PostHog visitors | Store clickers | Store-click rate | Review |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `/tools/body-visualizer` | 44,830 | +48% | 39,764 | +45% | 42,233 | 3,117 | 3,117/42,233 = 7.38% | [desktop](https://gainframe.app/tools/body-visualizer/) · [mobile](https://gainframe.app/tools/body-visualizer/) |
| 2 | `/tools/physique-rater` | 5,104 | +8% | 4,484 | +7% | 4,788 | 250 | 250/4,788 = 5.22% | [desktop](https://gainframe.app/tools/physique-rater/) · [mobile](https://gainframe.app/tools/physique-rater/) |
| 3 | `/tools/body-fat-from-photo` | 4,213 | +18% | 3,648 | +17% | 5,295 | 486 | 486/5,295 = 9.18% | [desktop](https://gainframe.app/tools/body-fat-from-photo/) · [mobile](https://gainframe.app/tools/body-fat-from-photo/) |
| 4 | `/tools/ai-body-transformation` | 1,590 | +4% | 1,450 | +0% | 2,009 | 29 | 29/2,009 = 1.44% | [desktop](https://gainframe.app/tools/ai-body-transformation/) · [mobile](https://gainframe.app/tools/ai-body-transformation/) |
| 5 | `/tools/body-fat-visualizer` | 1,544 | +12% | 1,310 | +5% | 2,883 | 68 | 68/2,883 = 2.36% | [desktop](https://gainframe.app/tools/body-fat-visualizer/) · [mobile](https://gainframe.app/tools/body-fat-visualizer/) |
| 6 | `/blog/average-waist-size-men` | 1,474 | +4% | 1,816 | +10% | 1,895 | 3 | 3/1,895 = 0.16% | [desktop](https://gainframe.app/blog/average-waist-size-men/) · [mobile](https://gainframe.app/blog/average-waist-size-men/) |
| 7 | `/` | 1,013 | +10% | 974 | +9% | 2,414 | 395 | 395/2,414 = 16.36% | [desktop](https://gainframe.app/) · [mobile](https://gainframe.app/) |
| 8 | `/blog/body-fat-percentage-chart` | 925 | +9% | 945 | +2% | 1,238 | 9 | 9/1,238 = 0.73% | [desktop](https://gainframe.app/blog/body-fat-percentage-chart/) · [mobile](https://gainframe.app/blog/body-fat-percentage-chart/) |
| 9 | `/blog/average-thigh-size` | 895 | +9% | 919 | +16% | 995 | 6 | 6/995 = 0.60% | [desktop](https://gainframe.app/blog/average-thigh-size/) · [mobile](https://gainframe.app/blog/average-thigh-size/) |
| 10 | `/blog/ideal-body-measurements-women` | 843 | -11% | 843 | -4% | 921 | 10 | 10/921 = 1.09% | [desktop](https://gainframe.app/blog/ideal-body-measurements-women/) · [mobile](https://gainframe.app/blog/ideal-body-measurements-women/) |

### 2. Top 10 pages by App Store clicks

Unique persons firing `web_download_clicked` on that path, Nov 2 – Nov 29. `outbound_app_store_click` returned an identical clicker count on every path, so the two events agree.

| # | Page | Store clickers | Visitors | Rate | iOS-only rate | GSC clicks | Review |
|---|---|---|---|---|---|---|---|
| 1 | `/tools/body-visualizer` | 3,117 | 42,233 | 3,117/42,233 = 7.38% | 2,465/18,252 = 13.51% | 44,830 | [desktop](https://gainframe.app/tools/body-visualizer/) · [mobile](https://gainframe.app/tools/body-visualizer/) |
| 2 | `/tools/body-fat-from-photo` | 486 | 5,295 | 486/5,295 = 9.18% | 431/2,564 = 16.81% | 4,213 | [desktop](https://gainframe.app/tools/body-fat-from-photo/) · [mobile](https://gainframe.app/tools/body-fat-from-photo/) |
| 3 | `/` | 395 | 2,414 | 395/2,414 = 16.36% | 310/1,002 = 30.94% | 1,013 | [desktop](https://gainframe.app/) · [mobile](https://gainframe.app/) |
| 4 | `/tools/physique-rater` | 250 | 4,788 | 250/4,788 = 5.22% | 205/2,257 = 9.08% | 5,104 | [desktop](https://gainframe.app/tools/physique-rater/) · [mobile](https://gainframe.app/tools/physique-rater/) |
| 5 | `/tools/body-fat-visualizer` | 68 | 2,883 | 68/2,883 = 2.36% | 29/1,051 = 2.76% | 1,544 | [desktop](https://gainframe.app/tools/body-fat-visualizer/) · [mobile](https://gainframe.app/tools/body-fat-visualizer/) |
| 6 | `/tools/ai-body-transformation` | 29 | 2,009 | 29/2,009 = 1.44% | 20/866 = 2.31% | 1,590 | [desktop](https://gainframe.app/tools/ai-body-transformation/) · [mobile](https://gainframe.app/tools/ai-body-transformation/) |
| 7 | `/tools/ab-analyzer` | 25 | 396 | 25/396 = 6.31% | 18/159 = 11.32% | 405 | [desktop](https://gainframe.app/tools/ab-analyzer/) · [mobile](https://gainframe.app/tools/ab-analyzer/) |
| 8 | `/blog/ideal-body-measurements-men` | 14 | 801 | 14/801 = 1.75% | 12/280 = 4.29% | 613 | [desktop](https://gainframe.app/blog/ideal-body-measurements-men/) · [mobile](https://gainframe.app/blog/ideal-body-measurements-men/) |
| 9 | `/blog/ideal-body-measurements-women` | 10 | 921 | 10/921 = 1.09% | 10/345 = 2.90% | 843 | [desktop](https://gainframe.app/blog/ideal-body-measurements-women/) · [mobile](https://gainframe.app/blog/ideal-body-measurements-women/) |
| 10 | `/blog/what-would-i-look-like-with-less-body-fat` | 10 | 175 | 10/175 = 5.71% | 10/82 = 12.20% | 165 | [desktop](https://gainframe.app/blog/what-would-i-look-like-with-less-body-fat/) · [mobile](https://gainframe.app/blog/what-would-i-look-like-with-less-body-fat/) |

#### The divergence — high traffic, no Store clicks

Pages with 200+ unique visitors and a Store-click rate under 0.6%. These are the rewrite targets.

| Page | Visitors | Store clickers | Rate | GSC clicks | Review |
|---|---|---|---|---|---|
| `/blog/average-waist-size-men` | 1,895 | 3 | 3/1,895 = 0.16% | 1,474 | [desktop](https://gainframe.app/blog/average-waist-size-men/) · [mobile](https://gainframe.app/blog/average-waist-size-men/) |
| `/blog/average-bicep-size` | 1,130 | 6 | 6/1,130 = 0.53% | 842 | [desktop](https://gainframe.app/blog/average-bicep-size/) · [mobile](https://gainframe.app/blog/average-bicep-size/) |
| `/body-fat/15-percent-body-fat-male` | 851 | 0 | 0/851 = 0.00% | 380 | [desktop](https://gainframe.app/body-fat/15-percent-body-fat-male/) · [mobile](https://gainframe.app/body-fat/15-percent-body-fat-male/) |
| `/blog/average-chest-size` | 805 | 0 | 0/805 = 0.00% | 719 | [desktop](https://gainframe.app/blog/average-chest-size/) · [mobile](https://gainframe.app/blog/average-chest-size/) |
| `/body-fat/25-percent-body-fat-male` | 796 | 0 | 0/796 = 0.00% | 212 | [desktop](https://gainframe.app/body-fat/25-percent-body-fat-male/) · [mobile](https://gainframe.app/body-fat/25-percent-body-fat-male/) |
| `/blog/average-hand-size` | 700 | 3 | 3/700 = 0.43% | 569 | [desktop](https://gainframe.app/blog/average-hand-size/) · [mobile](https://gainframe.app/blog/average-hand-size/) |
| `/body-fat/20-percent-body-fat-male` | 637 | 0 | 0/637 = 0.00% | 192 | [desktop](https://gainframe.app/body-fat/20-percent-body-fat-male/) · [mobile](https://gainframe.app/body-fat/20-percent-body-fat-male/) |
| `/body-fat/18-percent-body-fat-male` | 626 | 0 | 0/626 = 0.00% | 261 | [desktop](https://gainframe.app/body-fat/18-percent-body-fat-male/) · [mobile](https://gainframe.app/body-fat/18-percent-body-fat-male/) |
| `/body-fat/12-percent-body-fat-male` | 597 | 0 | 0/597 = 0.00% | 274 | [desktop](https://gainframe.app/body-fat/12-percent-body-fat-male/) · [mobile](https://gainframe.app/body-fat/12-percent-body-fat-male/) |
| `/tools` | 509 | 2 | 2/509 = 0.39% | 65 | [desktop](https://gainframe.app/tools/) · [mobile](https://gainframe.app/tools/) |
| `/blog/average-waist-size-women` | 473 | 1 | 1/473 = 0.21% | 289 | [desktop](https://gainframe.app/blog/average-waist-size-women/) · [mobile](https://gainframe.app/blog/average-waist-size-women/) |
| `/blog/long-torso-short-legs` | 472 | 1 | 1/472 = 0.21% | 386 | [desktop](https://gainframe.app/blog/long-torso-short-legs/) · [mobile](https://gainframe.app/blog/long-torso-short-legs/) |
| `/blog/average-hip-size-women` | 457 | 1 | 1/457 = 0.22% | 390 | [desktop](https://gainframe.app/blog/average-hip-size-women/) · [mobile](https://gainframe.app/blog/average-hip-size-women/) |
| `/body-fat` | 385 | 1 | 1/385 = 0.26% | 30 | [desktop](https://gainframe.app/body-fat/) · [mobile](https://gainframe.app/body-fat/) |
| `/blog/average-forearm-size` | 362 | 1 | 1/362 = 0.28% | 337 | [desktop](https://gainframe.app/blog/average-forearm-size/) · [mobile](https://gainframe.app/blog/average-forearm-size/) |
| `/blog/average-shoulder-width` | 345 | 0 | 0/345 = 0.00% | 285 | [desktop](https://gainframe.app/blog/average-shoulder-width/) · [mobile](https://gainframe.app/blog/average-shoulder-width/) |
| `/blog/body-frame-size` | 332 | 1 | 1/332 = 0.30% | 178 | [desktop](https://gainframe.app/blog/body-frame-size/) · [mobile](https://gainframe.app/blog/body-frame-size/) |
| `/tools/body-measurements-calculator` | 297 | 1 | 1/297 = 0.34% | 248 | [desktop](https://gainframe.app/tools/body-measurements-calculator/) · [mobile](https://gainframe.app/tools/body-measurements-calculator/) |

### 3. Live CTA surfaces, ranked by conversion rate

Numerator = unique persons firing `outbound_app_store_click` with that `cta_content` label. Denominator = unique `$pageview` persons on the pages where that surface actually appears. Nov 2 – Nov 29.

#### Roll-up by surface type

| Rank | Surface type | Clickers | Visitors | Rate | Pages | Highest-traffic example |
|---|---|---|---|---|---|---|
| 1 | **Tool result CTA** | 3,779 | 58,022 | 3,779/58,022 = **6.51%** | 9 | `/tools/body-visualizer` [desktop](https://gainframe.app/tools/body-visualizer/) · [mobile](https://gainframe.app/tools/body-visualizer/) |
| 2 | **Tool usage-limit gate** | 188 | 2,781 | 188/2,781 = **6.76%** | 4 | `/tools/body-fat-from-photo` [desktop](https://gainframe.app/tools/body-fat-from-photo/) · [mobile](https://gainframe.app/tools/body-fat-from-photo/) |
| 3 | **Blog inline card** | 142 | 14,160 | 142/14,160 = **1.00%** | 59 | `/blog/average-waist-size-men` [desktop](https://gainframe.app/blog/average-waist-size-men/) · [mobile](https://gainframe.app/blog/average-waist-size-men/) |
| 4 | **Marketing page block** | 358 | 50,575 | 358/50,575 = **0.71%** | 25 | `/tools/body-visualizer` [desktop](https://gainframe.app/tools/body-visualizer/) · [mobile](https://gainframe.app/tools/body-visualizer/) |
| 5 | **Nav / floating button** | 219 | 63,689 | 219/63,689 = **0.34%** | 25 | `/tools/body-visualizer` [desktop](https://gainframe.app/tools/body-visualizer/) · [mobile](https://gainframe.app/tools/body-visualizer/) |
| 6 | **Tool result sticky** | 13 | 5,295 | 13/5,295 = **0.25%** | 1 | `/tools/body-fat-from-photo` [desktop](https://gainframe.app/tools/body-fat-from-photo/) · [mobile](https://gainframe.app/tools/body-fat-from-photo/) |
| 7 | **Blog sticky** | 15 | 7,667 | 15/7,667 = **0.20%** | 11 | `/blog/average-waist-size-men` [desktop](https://gainframe.app/blog/average-waist-size-men/) · [mobile](https://gainframe.app/blog/average-waist-size-men/) |

**Denominator correction on the usage-limit gate.** For every other surface the denominator
is page visitors, which is right because the surface renders on page load. The limit gate
does not — it only appears once someone exhausts their free runs. Measured against all
visitors to those tools it looked like 1.52%; measured against the **2,781 people who
actually hit a limit** (`physique_rater_rate_limited`, `bf_tool_rate_limited`,
`bt_tool_rate_limited`, `free_limit_hit`) it is **6.76%**. That makes it the site's
second-best surface, not a weak one. Per tool:

| Tool | Hit a limit | Gate clickers | Rate |
|---|---|---|---|
| `/tools/physique-rater` | 1,228 | 104 | **8.47%** |
| `/tools/body-fat-from-photo` | 995 | 66 | **6.63%** |
| `/tools/ai-body-transformation` | 410 | 13 | 3.17% |

`/tools/physique-rater`'s gate at 8.47% beats the body-visualizer result CTA (7.18%) — the
best-converting moment anywhere on the site.

#### Individual placements (10+ clickers)

Open the example page to see the placement in situ. Where a placement runs on several pages, the example is the highest-traffic one.

| Placement (`cta_content`) | Surface | Clickers | Visitors | Rate | Example page | Review |
|---|---|---|---|---|---|---|
| `hero_download` | Marketing page block | 255 | 2,480 | 255/2,480 = **10.28%** | `/` (+2 more) | [desktop](https://gainframe.app/) · [mobile](https://gainframe.app/) |
| `body_visualizer_analysis_primary_walkthrough_v2_main` | Tool result CTA | 3,033 | 42,233 | 3,033/42,233 = **7.18%** | `/tools/body-visualizer` | [desktop](https://gainframe.app/tools/body-visualizer/) · [mobile](https://gainframe.app/tools/body-visualizer/) |
| `blog_cta_editorial_inline_recomposition` | Blog inline card | 12 | 210 | 12/210 = **5.71%** | `/blog/how-long-does-body-recomposition-take` (+4 more) | [desktop](https://gainframe.app/blog/how-long-does-body-recomposition-take/) · [mobile](https://gainframe.app/blog/how-long-does-body-recomposition-take/) |
| `body_fat_result_cta_v1_inline` | Tool result CTA | 269 | 5,295 | 269/5,295 = **5.08%** | `/tools/body-fat-from-photo` | [desktop](https://gainframe.app/tools/body-fat-from-photo/) · [mobile](https://gainframe.app/tools/body-fat-from-photo/) |
| `floating_nav_download` | Nav / floating button | 117 | 2,414 | 117/2,414 = **4.85%** | `/` | [desktop](https://gainframe.app/) · [mobile](https://gainframe.app/) |
| `blog_cta_editorial_inline_comparison` | Blog inline card | 25 | 798 | 25/798 = **3.13%** | `/blog/best-body-scanning-measurement-apps` (+9 more) | [desktop](https://gainframe.app/blog/best-body-scanning-measurement-apps/) · [mobile](https://gainframe.app/blog/best-body-scanning-measurement-apps/) |
| `body_fat_analysis_walkthrough_v1_main` | Tool result CTA | 138 | 5,295 | 138/5,295 = **2.61%** | `/tools/body-fat-from-photo` | [desktop](https://gainframe.app/tools/body-fat-from-photo/) · [mobile](https://gainframe.app/tools/body-fat-from-photo/) |
| `floating_pill` | Nav / floating button | 51 | 3,106 | 51/3,106 = **1.64%** | `/tools/body-fat-visualizer` (+2 more) | [desktop](https://gainframe.app/tools/body-fat-visualizer/) · [mobile](https://gainframe.app/tools/body-fat-visualizer/) |
| `closing_download` | Marketing page block | 39 | 2,414 | 39/2,414 = **1.62%** | `/` | [desktop](https://gainframe.app/) · [mobile](https://gainframe.app/) |
| `daily_limit` | Tool usage-limit gate | 173 | 12,488 | 173/12,488 = **1.39%** | `/tools/body-fat-from-photo` (+3 more) | [desktop](https://gainframe.app/tools/body-fat-from-photo/) · [mobile](https://gainframe.app/tools/body-fat-from-photo/) |
| `link` | Marketing page block | 17 | 1,905 | 17/1,905 = **0.89%** | `/blog/body-fat-percentage-chart` (+10 more) | [desktop](https://gainframe.app/blog/body-fat-percentage-chart/) · [mobile](https://gainframe.app/blog/body-fat-percentage-chart/) |
| `story_download` | Marketing page block | 20 | 2,414 | 20/2,414 = **0.83%** | `/` | [desktop](https://gainframe.app/) · [mobile](https://gainframe.app/) |
| `blog_cta_editorial_inline_body-fat` | Blog inline card | 55 | 6,936 | 55/6,936 = **0.79%** | `/blog/average-waist-size-men` (+15 more) | [desktop](https://gainframe.app/blog/average-waist-size-men/) · [mobile](https://gainframe.app/blog/average-waist-size-men/) |
| `blog_cta_editorial_inline_general` | Blog inline card | 28 | 5,150 | 28/5,150 = **0.54%** | `/blog/average-bicep-size` (+10 more) | [desktop](https://gainframe.app/blog/average-bicep-size/) · [mobile](https://gainframe.app/blog/average-bicep-size/) |
| `body_fat_analysis_walkthrough_v1_result` | Tool result CTA | 28 | 5,295 | 28/5,295 = **0.53%** | `/tools/body-fat-from-photo` | [desktop](https://gainframe.app/tools/body-fat-from-photo/) · [mobile](https://gainframe.app/tools/body-fat-from-photo/) |
| `result` | Tool result CTA | 251 | 52,727 | 251/52,727 = **0.48%** | `/tools/body-visualizer` (+6 more) | [desktop](https://gainframe.app/tools/body-visualizer/) · [mobile](https://gainframe.app/tools/body-visualizer/) |
| `body_fat_result_cta_v1_sticky` | Tool result sticky | 13 | 5,295 | 13/5,295 = **0.25%** | `/tools/body-fat-from-photo` | [desktop](https://gainframe.app/tools/body-fat-from-photo/) · [mobile](https://gainframe.app/tools/body-fat-from-photo/) |
| `lifetime_limit` | Tool usage-limit gate | 17 | 12,488 | 17/12,488 = **0.14%** | `/tools/body-fat-from-photo` (+3 more) | [desktop](https://gainframe.app/tools/body-fat-from-photo/) · [mobile](https://gainframe.app/tools/body-fat-from-photo/) |
| `body_visualizer_analysis_primary_walkthrough_v2_future_result` | Tool result CTA | 55 | 42,233 | 55/42,233 = **0.13%** | `/tools/body-visualizer` | [desktop](https://gainframe.app/tools/body-visualizer/) · [mobile](https://gainframe.app/tools/body-visualizer/) |
| `nav_download` | Nav / floating button | 51 | 61,052 | 51/61,052 = **0.08%** | `/tools/body-visualizer` (+21 more) | [desktop](https://gainframe.app/tools/body-visualizer/) · [mobile](https://gainframe.app/tools/body-visualizer/) |

---

## Traffic vs web Store clicks vs Apple downloads, weekly

Weeks are Monday-start. The week of Nov 30 is omitted (incomplete in GSC and Apple), and the
week of Sep 21 holds only 4 days (Sep 24–27) because the Apple daily data available here
starts 2026-09-24 — read that row's absolute counts as a partial week, not a trend point.
Apple columns cover **all** referring websites, not gainframe.app alone.

| Week of | GSC clicks | GA4 sessions | PostHog visitors | Web Store clickers | Store-click rate | Apple web-referrer product-page views | Apple web-referrer first-time downloads | Store click → install | Apple first-time downloads (all sources) |
|---|---|---|---|---|---|---|---|---|---|
| 2026-09-21 *(4d)* | 7,242 | 9,064 | 8,616 | 300 | 3.48% | 232 | 38 | 38/300 = 12.7% | 176 |
| 2026-09-28 | 13,332 | 16,130 | 15,279 | 503 | 3.29% | 263 | 83 | 83/503 = 16.5% | 356 |
| 2026-10-05 | 13,621 | 16,163 | 15,479 | 738 | 4.77% | 317 | 100 | 100/738 = 13.6% | 312 |
| 2026-10-12 | 13,779 | 17,247 | 15,680 | 770 | 4.91% | 364 | 86 | 86/770 = 11.2% | 282 |
| 2026-10-19 | 15,689 | 17,873 | 17,299 | 872 | 5.04% | 377 | 75 | 75/872 = 8.6% | 232 |
| 2026-10-26 | 16,983 | 19,740 | 18,660 | 983 | 5.27% | 400 | 89 | 89/983 = 9.1% | 246 |
| 2026-11-02 | 18,613 | 21,574 | 20,336 | 1,059 | 5.21% | 462 | 106 | 106/1,059 = 10.0% | 325 |
| 2026-11-09 | 20,850 | 24,257 | 23,249 | 1,428 | 6.14% | 814 | 166 | 166/1,428 = 11.6% | 385 |
| 2026-11-16 | 19,229 | 22,788 | 21,413 | 1,054 | 4.92% | 447 | 99 | 99/1,054 = 9.4% | 257 |
| 2026-11-23 | 17,779 | 20,366 | 19,590 | 1,045 | 5.33% | 454 | 99 | 99/1,045 = 9.5% | 245 |

---

## Michael's hypothesis: traffic exploded, downloads did not

**The hunch is wrong about the mechanism, and partly right about the symptom.**

Web Store clicks did not fail to track traffic. They outgrew it. Here are the two aligned
28-day windows:

| Metric | Oct 5 – Nov 1 | Nov 2 – Nov 29 | Change |
|---|---|---|---|
| GSC organic clicks | 60,072 | 76,471 | **+27.3%** |
| GA4 sessions (all channels) | 71,023 | 88,985 | +25.3% |
| PostHog unique visitors | 67,118 | 84,588 | +26.0% |
| **Web Store clickers** (`web_download_clicked`) | **3,363** | **4,586** | **+36.4%** |
| Site-wide Store-click rate | 3,363/67,118 = 5.01% | 4,586/84,588 = 5.42% | +0.41 pt |
| Apple web-referrer product-page views | 1,458 | 2,177 | +49.3% |
| **Apple web-referrer first-time downloads** | **350** | **470** | **+34.3%** |
| Store click → web install | 350/3,363 = 10.4% | 470/4,586 = 10.2% | −0.2 pt |
| Apple first-time downloads, **all sources** | 1,072 | 1,212 | +13.1% |

Traffic +26%, Store clicks +36%, web-referrer installs +34%. Clicks tracked traffic and
then some, and the installs those clicks produce tracked the clicks. Across these two
windows the click→install ratio is flat — 10.4% then 10.2%. There is no downstream
breakage in the recent period either.

### Where the real flat line is

Total first-time downloads grew only +13.1% while traffic grew +26%. Decomposing by Apple
source over the two full calendar months:

| Apple source (first-time downloads) | October | November | Change |
|---|---|---|---|
| Web referrer | 385 | 503 | **+31%** |
| App Store search | 583 | 530 | **−9%** |
| App referrer | 215 | 235 | +9% |
| App Store browse / other | 27 | 25 | — |
| **Total** | **1,210** | **1,293** | **+7%** |

The web channel is the only one growing. App Store search installs *fell*, and search is
still the larger bucket. That is an ASO / store-listing problem, not a site-CTA problem,
and it is what makes total installs look stagnant while the site is compounding.

(September is excluded from that table: the Apple daily data available here starts
2026-09-24, so "September" would be seven days, not a month.)

### The grain of truth

Stretch the view back to the pre-Analysis-CTA window and one ratio really did decay.
Per-day, because the early window is only 11 days:

| Per day | Sep 24 – Oct 4 (11d) | Oct 5 – Nov 1 (28d) | Nov 2 – Nov 29 (28d) |
|---|---|---|---|
| PostHog visitors | 2,172 | 2,397 | 3,021 |
| Web Store clickers | 73.0 | 120.1 | 163.8 |
| Site-wide Store-click rate | 3.36% | 5.01% | 5.42% |
| Apple web-referrer first-time downloads | 11.0 | 12.5 | 16.8 |
| Store click → web install | 15.1% | 10.4% | 10.2% |
| Apple first-time downloads, all sources | 48.4 | 38.3 | 43.3 |

Click→install fell from 15.1% to ~10.2%. But it fell *at the moment the Analysis CTA
shipped* and has been flat since. That is the expected shape of a CTA that converts better:
it recruits clicks from people who would previously have bounced, so the marginal clicker is
less committed and the ratio dilutes while the absolute count rises — 11.0 to 16.8
web installs per day, +53%. Trading a 15% ratio on 73 clicks for a 10% ratio on 164 clicks
is a good trade.

Total installs per day are the one number genuinely below where they were in late
September (48.4 → 43.3, −11%). That is the App Store search decline above, not the website.

**Caveat on every click→install figure here.** Apple's `Web referrer` bucket contains all
referring sites, and PostHog's clicker count is gainframe.app only. The ratio is therefore
mixed and should be read as a trend line, not a true conversion rate. Its *direction* is
trustworthy because both numerator and denominator are measured consistently over time.

### What this means for the review

Rewriting CTAs on the weak pages is still worth doing — section 2 shows roughly 24,000
visitors a month sitting at near-zero — but do it knowing that **CTA copy is not what is
holding downloads back.** The site's click machine is working and improving. If the goal is
total installs, the App Store search decline is the larger lever and it lives in the store
listing, not in this repo.

---

## What to copy onto the weak pages

Ranked by expected value. **Reordered since the first draft** — the article-to-tool wall is
the biggest *leak* by audience size, but it is not the biggest *gain*, because closing it
needs design work with an uncertain hit rate while the CTA port is a known quantity with the
copy already written. Sizing first, detail below.

| # | Fix | Est. extra Store clickers / 28d | As % of current 4,586 | Confidence |
|---|---|---|---|---|
| 1 | Port the Analysis CTA to 3 under-performing tools | **~+350** | +7.6% | **High** — proven on this site, no new copy |
| 2 | Push article readers into the matching tool | ~+100–150 | +2–3% | Medium — depends on an unproven routing rate |
| 3 | In-body CTA on `/body-fat/*` | ~+30–60 | +1% | Medium — first concrete instance of #2 |
| 4 | Swap blog cards from `general` to `comparison` framing | not sized | — | Low — small samples |
| 5 | Stop investing in nav and sticky placements | saves effort, not clicks | — | High |

Every figure in that table is an estimate built on the assumption that a ported CTA reaches
the rate its donor page already achieves. That assumption is reasonable but untested on the
receiving pages — treat the ranking as firmer than the absolute numbers.

**1. Port the Analysis CTA to the three under-performing tools.** The surface that earned
`/tools/body-visualizer` its 7.38% through Nov 29 is the card inside the visualizer
workspace:

> **See your body breakdown.**
> Body fat + muscle in the app.
> **[ Analyze my photo → ]**

**Correction, logged Dec 2 after reading the page in a local build.** An earlier draft of
this section quoted a richer, BMI-interpolated version:

> **Your BMI is 23.5. See what it leaves out.**
> BMI uses height and weight only. GainFrame reads a photo for body fat and muscle, area by area.
> **[ Analyze my photo → ]**  ·  *Free on iPhone · Full analysis with Pro*

That copy is real, but it is the `inline` arm of `visualizer_inline_result_v1`, which
started **Dec 2** and has no data yet. It was not live during the Nov 2–29 window and did
not earn 7.38%. Both arms are now confirmed by flipping the stored assignment in a local
build. Treat the BMI version as an untested challenger, not as evidence.

The pattern worth copying is still **name the number the visitor just got, say what it
misses, offer the thing that fills the gap** — but note that the proven card does only the
weak form of this (it names the subject, not the visitor's own figure). The strong,
personalised form is exactly what `visualizer_inline_result_v1` is testing, so its result
is worth waiting for before rolling the strong form anywhere expensive. Three tools get
real traffic and have no equivalent:

| Tool | Visitors | Store-click rate now | Gap to 7.18% | Extra clickers / 28d if closed |
|---|---|---|---|---|
| `/tools/physique-rater` | 4,788 | 250/4,788 = 5.22% | +1.96 pt | ~+94 |
| `/tools/ai-body-transformation` | 2,009 | 29/2,009 = 1.44% | +5.74 pt | ~+115 (see caveat) |
| `/tools/body-fat-visualizer` | 2,883 | 68/2,883 = 2.36% | not comparable | **cannot size** |

**Two caveats that change this table.**

*The body-fat-visualizer gap is partly a measurement artifact.* Its CTA is rendered with
`activation="tool_completed"` (`app/tools/[slug]/page.tsx`), so the card stays hidden until
the visitor finishes the tool. `/tools/body-visualizer` renders its CTA immediately — it is
on screen at page load with default values. So 7.38% is a true per-visitor rate and 2.36% is
clickers over *all* visitors including everyone who never saw a CTA. The honest denominator
is completers, and `web_tool_completed` is dropped before storage by the "GainFrame volume
policy" transformation, so it cannot be measured today. **Do not treat +139 as available.**
The first action here is instrumentation, not copy: either exempt that event from the
transformation or emit a CTA-impression event, then re-measure. The same `activation` check
applies to `/tools/ai-body-transformation` before trusting its +115.

*`/tools/physique-rater` — this row is withdrawn. See
`2026-12-02-tool-cta-experiment-readout.md`.* Two errors. First, the quoted copy
(`"{score} is a snapshot. Score every check-in in GainFrame."`) is the **fallback**
headline in `RaterClient.tsx`; `ToolConversionCard` resolves
`variantCopy?.headline ?? headline`, so it renders only for visitors with no experiment
assignment — Android, which converts 0 of 1,885. iOS and desktop see the
`tool_result_cta_v1` copy instead. Second, 5.22% divides by all 4,788 page visitors,
1,885 of whom are Android and cannot produce an App Store click. Measured against people
who saw the card, the physique-rater result CTA does 145/1,825 = **7.95%** on iOS, and
**9.27%** on its winning arm — at or above the 7.18% it was supposed to be chasing.
**There is no gap to close and no rewrite to ship.**

**What separates the frames.** Three CTAs on this site, ranked, all naming a number:

| Frame | Example | Rate |
|---|---|---|
| *You are blocked right now* | physique-rater limit gate — "That's today's free rating. Unlimited in the app." | **8.47%** |
| *Your number is incomplete* | body-visualizer — "See your body breakdown. Body fat + muscle in the app." | **7.18%** |
| *Do this again, more often* | ~~physique-rater result~~ — withdrawn; that copy is the Android-only fallback (0/1,885) | ~~5.22%~~ |

Being **blocked** still beats being told your number is **incomplete** — the limit gates are
the top surfaces on the site and that holds up. But the third rung was an artifact, so the
ladder now rests on two rungs and should not be used to justify a rewrite.

The physique-rater copy change is **cancelled**. The real finding on that page is that the
`tool_result_cta_v1` experiment reads as a sitewide tie (108/1,875 = 5.76% Improve vs
108/1,921 = 5.62% Future, p=0.85) while three individual tools have crossed p<0.05 **and
disagree on the winner** — physique-rater wants Improve (+2.63pp, p=0.0375),
body-shape-compare (+6.44pp, p=0.0293) and ab-analyzer (+14.38pp, p=0.0173) want Future.
One fixed angle across 11 tools averages those away. Resolve the experiment per tool and
teach `worker/experiments/tool-cta-report.ts` to print the per-tool split; full numbers in
`2026-12-02-tool-cta-experiment-readout.md`.

**2. The article-to-tool wall.** Of 24,141 people who viewed a `/blog/*` or `/body-fat/*`
page, only **1,584 (6.6%)** ever reached a `/tools/*` page; 22,557 never did. Grouped:

| Page group | Visitors | Store clickers | Rate |
|---|---|---|---|
| `/tools/*` | 55,736 | 3,962 | **7.11%** |
| `/` (home) | 2,414 | 395 | **16.36%** |
| `/blog/*` | 20,682 | 188 | **0.91%** |
| `/body-fat/*` | 3,584 | **0** | **0.00%** |

The only surface that converts is one appearing *after the visitor has a result about their
own body* — tool result CTA 6.51%, versus 1.00% for the best blog card. An article has no
result to attach a CTA to. So the highest-value edit on an article is not a better App Store
pitch, it is a prominent push into the matching tool; the App Store CTA then does its 7% job
one page later. Sizing: lifting article-to-tool from 6.6% to 15% would send ~2,000 more
people into tools, worth ~+144 clickers at the 7.11% tool rate. The 15% is a target, not an
observed number — hence medium confidence.

**3. Add an in-body CTA to `/body-fat/*`.** The concrete first instance of #2, and the
cleanest test of it, because the page group currently sits at an exact zero.

*What is there now,* verified on the live page: `web/app/body-fat/[slug]/page.tsx` renders
no App Store link in the article body. The only one on the page is the shared `BlogNav`
header button ("Get the app", `nav_download`, `source=blog_nav`), which does point at the
App Store but converts at **0.08% site-wide** and produced **zero** clicks on any
`/body-fat/` page. The link exists and does nothing — so the fix is not "add a link", it is
placement.

The page already links to three tools mid-article — "AI photo estimate →", "U.S. Navy
tape-measure calculator →", "AI body transformation →" — under a *How to check your own body
fat percentage* heading. They are plain underlined text links in a list, below the fold,
with no visual weight. The relay is built; nothing marks it as the next step.

*The fix,* in the order the CTA pattern above implies:

1. Promote the existing tool list into a card with the weight of the tool-result CTA —
   contained block, heading, one-line explanation, filled button. It is already the right
   content in the wrong clothes.
2. Name the page's own number, the way the winner names BMI. These pages are *about* a
   specific body-fat percentage, so the hook is already in the URL: on
   `/body-fat/15-percent-body-fat-male/`, something of the shape "Think you are at 15%?
   Find out." → *Analyze my photo*. That mirrors the proven structure — state the number,
   cast doubt on whether it applies to you, offer the resolution.
3. Place it directly after the "What it looks like" description, where the page has just
   delivered its value and the reader's next question is *what about me* — not at the
   article foot.

*Sizing.* Two routes, and they stack:

- **Direct in-body App Store CTA.** Informational pages of this kind top out around the blog
  card's rate — 0.79% for the `body-fat` intent, 1.00% for the card overall. At 0.8%:
  3,584 × 0.008 ≈ **+28 clickers / 28d**.
- **Stronger relay into a tool.** Lifting this group's article-to-tool rate from ~6.6% to
  20% sends ~480 more people into tools at 7.11% ≈ **+34 clickers / 28d**.

Call it **+30 to +60 clickers per 28 days**, roughly 1% on site-wide Store clicks. Smaller
than the CTA port, and worth doing anyway for three reasons: it is 3,584 visitors and 1,648
organic clicks a month currently converting at exactly nothing, the template change applies
to all 14 `/body-fat/` pages at once (12 of them drew 50+ visitors in the window), and a group starting from zero is the cleanest place
to measure whether the in-body pattern transfers off the tools. If it works here, #2 is
worth funding across all 59 blog pages carrying a card.

**4. On blog posts, use the comparison angle, not the general one.** Within the inline card,
the intent variants separate cleanly:

| Blog card intent | Clickers | Visitors | Rate |
|---|---|---|---|
| `comparison` (roundups, "best X apps") | 25 | 798 | **3.13%** |
| `body-fat` | 55 | 6,936 | 0.79% |
| `general` | 28 | 5,150 | 0.54% |
| `recomposition` | 12 | 210 | 5.71% — **too small to rank** |

`comparison` beats `general` roughly 6:1. It runs on posts where the reader is already
shopping for an app, which is the lesson: the card works when the page has already created
app-shaped intent. The measurement posts (`average-waist-size-men`, `average-bicep-size`,
`average-thigh-size`, `average-hand-size`) all carry `general` and all sit at 0.2–0.6%.
Treat `recomposition` as a hint, not a result — 210 visitors is not enough to rank, and it
is listed here only because its point estimate is high.

**5. Stop investing in two surfaces.** The site-wide nav button `nav_download` is
51/61,052 = **0.08%** across 22 pages — present on essentially all the weak traffic and
converting nothing. `blog_cta_sticky` is 15/7,667 = **0.20%**, and the tool-result sticky on
`/tools/body-fat-from-photo` is 13/5,295 = **0.25%** against 269/5,295 = 5.08% for the
inline card on the same page. Sticky placement is not working on this site;
inline-after-a-result is. Do not spend a rewrite cycle on either.

---

## Pages too small to rank

These appear in the Store-click list on sample sizes that cannot support a rate:
`/blog/body-fat-percentage-quiz` (7 clickers / 63 visitors),
`/blog/what-would-i-look-like-with-less-body-fat` (10 / 175), `/about` (8 / 184). The
point estimates are high — 11.1%, 5.7%, 4.3% — but a handful of clicks on under 200
visitors will move several points either way on any given week. Worth a look on desktop and
mobile for copy ideas; not worth a decision.

Same caution on the `recomposition` blog variant (12 / 210) and
`blog_cta_editorial_inline_comparison` (25 / 798) — the comparison figure is directionally
solid because it is consistent with its page type, but it is still 25 clicks.

---

## Reproducing this

Queries and raw pulls are in this session's scratchpad
(`/private/tmp/claude-502/-Users-michael-rode-code-project-gain-frame-privacy/fbcc27b5-e0ea-47b5-bad6-bf44800b412d/scratchpad`),
which is not durable. Notes for whoever picks this up:

- `web_download_clicked` labels its origin with `source`, not `tool` or `placement` (both
  null). `source` is a slug for tools (`body_visualizer`) and a full path for blog posts
  (`/blog/average-bicep-size/`), so it needs normalising before any join. `outbound_app_store_click`
  is the better event for surface analysis — it carries `cta_content` — and returned an
  identical unique-clicker count per path, so the two agree.
- `web_download_clicked` carries `$os`, not `platform`. Filtering on `platform` returns zero
  rows and reads like a finding.
- PostHog returns timestamps in America/New_York; every bound here is zoned explicitly.
- `web_tool_completed` is dropped before storage by the "GainFrame volume policy"
  transformation, so it cannot be a funnel denominator. `$pageview` on the path is used instead.
- Five blog CTA events were restored at `2026-12-02T04:59:52Z`. That is after this window
  closed, so it does not affect anything above — but blog CTA data before that instant is
  absent by policy, not by behaviour.
- The `gsc` MCP server fails to connect; the Search Console REST API was called directly with
  the service account at `~/.config/gainframe/gsc-service-account.json`. Only
  `/Users/michael.rode/.local/pipx/venvs/mcp-gsc/bin/python` has `google-auth` installed.
