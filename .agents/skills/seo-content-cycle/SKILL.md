---
name: seo-content-cycle
description: "End-to-end SEO content run for gainframe.app: pull Search Console data, layer real DataForSEO volume/difficulty/SERP intelligence on top, audit what is ranking and what is missing, then propose new posts and fixes for approval before writing anything. Pass `auto` to skip the approval gate and write and ship in one pass. Use when the user says \"run the SEO cycle\", \"seo-content-cycle\", \"do an SEO audit and write posts\", \"what should we publish next\", or \"submit new posts for indexing\"."
---

# SEO Content Cycle (GainFrame)

Closes the loop: **load business context → measure → inspect the live SERP → propose → approve →
write → ship → index → measure business outcomes → record**.

This skill is the orchestrator. It does not restate the editorial rules — `$blog-post-generator`
and `seo-tools/writer-spec.md` own those, and every post written here must follow them verbatim.
X-vs-Y posts follow `$comparison-article-generator`. Tool/feature pages follow
`$feature-page-generator`.

The thing that separates this from `$keyword-discovery` (which estimates demand from autocomplete
depth and SERP shape) is **DataForSEO**: real search volume, real keyword difficulty, real
12-month trend, real SERP composition. Stop guessing at tiers. When this skill and
`$keyword-discovery` disagree on a keyword's value, DataForSEO wins.

Each run leaves two artifacts:

- `seo-tools/content-audits/YYYY-MM-DD.md` — the record of one run, written in **both** modes.
- `seo-tools/content-audits/strategy.md` — rolling state. **Read this first, update it last.**
  It carries the cluster bets, target keywords, what has already been tried, and what is still
  waiting for a measurement window. Without it, every run re-derives the same conclusions and
  re-proposes the same ideas.

## Modes — read this before anything else

| Mode | Trigger | Behavior |
|---|---|---|
| **Review** (default) | Any invocation without `auto` | Run Phases 0–5, present the breakdown and numbered proposals, then **stop and wait**. Write nothing to `web/content/blog`, `docs/blog`, or `TODO_SEO.md`. No commit, no deploy, no indexing |
| **Auto** | The word `auto` in the skill argument or the user's message — `/seo-content-cycle auto`, "run the seo cycle on auto" | Run all phases end to end with no gate. Still obeys every guardrail below |

**Review is the default. When in doubt, review.** An ambiguous invocation is a review run, and
saying "run it" again is not `auto` — only the literal word `auto` is.

State the active mode in the first line of your output so the user is never guessing.

In review mode, Phase 5 ends the turn. Do not write a post "to show what it would look like", do
not create an assets directory, do not run a build against unwritten work. Present and stop.

Once the user approves — in the same session or a later one — resume at Phase 6 with exactly the
scope they approved. Approval of five posts is not approval of ten. If they approve a subset,
carry the rest forward in `strategy.md` as proposed-but-not-built so the next run does not
re-derive them from scratch.

---

## Data sources, and what actually works

Verified 2026-08-18. Re-check at the start of every run; if the picture has changed, fix this
section in the same commit.

| Source | Status | Use for |
|---|---|---|
| `mcp__gsc__*` | **Works when connected**, but the server (`pipx run mcp-gsc`, defined in `~/.claude.json`) is **absent from some sessions** (first seen 2026-08-07). `sc-domain:gainframe.app` shows as `siteFullUser` | All GSC performance, queries, pages, index verdicts, URL inspection. **This is the performance source for this site.** If the tools are missing (ToolSearch finds nothing for `select:mcp__gsc__*`), do NOT stop and do NOT touch the SEO Receipts connector — call the Search Console API directly: the service account key is `~/.config/gainframe/gsc-service-account.json`, scope `https://www.googleapis.com/auth/webmasters.readonly`. As of 2026-08-29, neither `/usr/bin/python3` nor the active pyenv Python has `google-auth`; use `/Users/michael.rode/.local/pipx/venvs/mcp-gsc/bin/python`, which carries the dependency with the installed server. POST `searchAnalytics/query` on `sites/sc-domain%3Againframe.app` for analytics and `v1/urlInspection/index:inspect` for verdicts — a ~40-line scratchpad helper covers the whole phase (see `seo-tools/content-audits/2026-08-07.md`) |
| `mcp__dataforseo__*` (official DataForSEO remote MCP) | **Registered in Codex as `dataforseo` at `https://mcp.dataforseo.com/mcp` and authenticated with OAuth.** Cursor sessions often have **no DataForSEO tools in the MCP catalog** (confirmed 2026-08-18). At the start of a run, `GetMcpTools` with pattern `dataforseo` (Cursor) or `codex mcp get dataforseo` (Codex). If missing in Cursor, do not stall and do not backfill: GSC still runs via the service-account fallback, and **every post whose case needs volume/KD/SERP is withheld**. If Codex reports `Auth: Not logged in`, run `codex mcp login dataforseo`; on 2026-08-23 the browser authorization completed automatically. The current task's MCP catalog does **not** hot-load tools after that login, so continue in a fresh task or a fresh read-only Codex subprocess before declaring the source unavailable. If it is registered in Codex but absent, also inspect `codex mcp list` for a disabled state. Only after these repair attempts fail should the run record the source as unavailable. Never reuse prior volume/KD as current-run data | Real search volume, keyword difficulty, search intent, 12-month trend, SERP composition, competitor keyword gaps, AI Overview presence, backlinks |
| `mcp__2676e48c-…__*` (SEO Receipts connector) | **Bound to `sc-domain:seoreceipts.com`, NOT gainframe.app** | **Nothing in this skill.** Every number it returns is a different website. Do not call it here |
| `mcp__analytics-mcp__*` (GA4) | Available when the connector is up; this Cursor session used on-disk `analytics/raw/YYYY-MM-DD/` TSVs instead. **Stamp each file's window.** A 21-day GA4 export is not comparable to the GSC 28d/prior-28d pair (seen 2026-08-18). When the MCP tools are absent, the read-only GA4 Data API fallback works with `/Users/michael.rode/.config/gainframe/ga-mcp-key.json`, property `526084497`, scope `https://www.googleapis.com/auth/analytics.readonly`, and `/Users/michael.rode/.local/pipx/venvs/mcp-gsc/bin/python`; POST `v1beta/properties/526084497:runReport` and filter `sessionDefaultChannelGroup = Organic Search`. The raw summary key `ga4_recent_21d` can contain a 28-day window, so trust its stamped `start`, `end`, and `days`, not the legacy key name (confirmed 2026-08-29) | Organic sessions and engagement by landing page. Use as a separate behavioural layer in every decision run; never substitute it for GSC clicks |
| PostHog, configured read-only connection | **GainFrame project `357433` at `https://us.posthog.com`, app and website events together.** Prefer the project-scoped read-only `posthog` MCP. Otherwise use authenticated read-only REST/HogQL with the existing personal API credential, privately resolved from `POSTHOG_PERSONAL_API_KEY` or the GainFrame project's `.mcp.json`. Do not start with the bundled OAuth connector, use an ingestion token, or ask for reauthentication based on that connector. Attempt the actual read-only connection before declaring access unavailable. Use bounded aggregates and project-scoped flag reads; never print credentials or export individual event/customer payloads | Landing-page conversion paths, tool results, email submissions, App Store clicks, and experiment integrity. Verified working September 9 |
| `seo-tools/content-inventory.mjs` | **Working.** No network, no model | Every local fact: link graph, orphans, cannibalization, freshness, Quick Answer lengths |

### Conversion preview checks, November 16

Use a verified current app build for screenshot treatments. Show both variants inside the actual tool page. Open each forced preview in a desktop browser and on a mobile viewport without prior interaction, separately from testing normal device and interaction eligibility.

### Source checks verified 2026-10-27

- Recompute historical format winners instead of treating the baseline below as
  permanent. The July 28–October 25 article traffic leaders are measurement/reference
  pages; app-selection and photo roundups retain much stronger observed Store reach.
  Separate traffic leaders from conversion leaders, and include ordered
  article-landing session → tool → Store → exact native-arrival paths. Same-path
  clicks alone miss article-assisted conversions. Native arrivals still are not
  verified first-time downloads.
- Apple Analytics current daily downloads are available through the existing
  read-only report requests. In this run, September 28–October 25 is complete;
  the prior 28-day history is incomplete. Report Apple `First-time download` and
  `Web referrer` separately; the latter includes all referring websites and has
  no article field. Product-page views are counts, not an install-cohort denominator.
- A production desktop CTA defect was reproduced at 1280×720:
  `BlogArticleCta.tsx` uses bottom `rootMargin: -60%`, whose percentage resolves
  against viewport **width**, not height. The effective trigger region collapses
  at this aspect ratio; scrolling past the first H2 leaves no card, while reloading
  below it renders the card through the initial bounds check. Check actual rendering
  and viewport geometry before blaming desktop copy or QR preferences. The approved October 27 execution adds a height-based trigger, scroll fallback
  and regression coverage; the release timestamp is recorded in the execution receipt.

### Source checks verified 2026-10-14

- DataForSEO Google Trends graphs can mix sparse numeric-key objects and arrays
  inside `data[].values` in the same response. Normalize both against `keywords`
  before calculating summaries. A day with no `values` is unavailable, not zero
  interest; report the observed-day count. The October 14 read omitted September
  19-21. Use complete seven-day comparisons when the longer window has gaps.
- Treat Labs monthly/yearly growth as dated database evidence. Validate a claimed
  current breakout against a fresh trend window; October 14 Winter Arc was up
  annually but down about 55% in the latest complete week from its October peak.
- Enumerate tools from the live sitemap or resolved `CALC_SLUGS` plus static
  routes, never from literal Next.js dynamic folders such as `tools/[slug]`.
  Exclude accidental placeholder inspections from the coverage denominator.

### Source checks verified 2026-10-09

- The inventory's zero Quick Answer count does not prove there is no visible
  answer. Before the October 9 repair, `visceral-fat-level` had a legacy
  65-word “Quick answer” callout;
  `bulk-cut-or-recomp` has a 33-word “The short version,” both reported as zero
  (counts exclude the label). Inspect
  the rendered/source passage and count it before calling it missing. Report
  recognized-block count separately from legacy visible-answer count; a
  formatting repair must also correct unsupported claims rather than making
  them easier to extract unchanged.

- During October 9 live verification, Python `urllib.request` received HTTP 403
  for a public article while ordinary `curl` and the browser returned 200 with
  the correct deployed revision. Recheck the public URL with curl/browser before
  reporting a site outage; validate response content, not just the status code.

### Source checks verified 2026-10-06

- October 6 owner approval closes Body Visualizer `four_treatments_v1` and rolls
  Personal analysis out to eligible iOS/desktop in `analysis_rollout_v2`, live
  **2026-10-06T13:16:11.009384Z** (`15ef1dc9`).
  Use the frozen October 6 12:04:08 UTC v1 snapshot for the decision; later
  reruns against `now()` are not the same cohort. Old open tabs can still emit
  v1 events after rollout. Exact release boundary belongs in the execution receipt.

- Build the recent-post inspection list from `content-inventory.mjs`'s
  `posts[].published`. Many posts put `datePublished` only in JSON-LD; a grep
  for a top-level YAML `datePublished:` silently omitted the September 29 batch.
  Cross-check new files in Git and read their frontmatter when the inventory
  omits a date. On November 18 the inventory missed the November 11 founder
  post because its JSON-LD uses whitespace after the date field's colon.
- URL Inspection can return HTTP 500 `Internal error encountered.` for an
  indexed URL. Retry those failed reads up to twice, separately from successful
  inspections. On October 6 all six transient failures recovered (one needed
  both retries). An API failure is an unavailable verdict, never evidence of
  non-indexation or an unknown URL.
- There is no normalized `tool_funnel_error` event in the website contract.
  Read `bf_tool_error`, `bt_tool_error`, the tool-specific unusable events, and
  `tool_photo_recovery_started` / `tool_photo_recovery_succeeded`. An empty query
  for an invented normalized error event is not evidence that uploads work.

### Source checks verified 2026-09-29

- Use `https://www.googleapis.com/auth/webmasters.readonly` for the direct GSC analytics and URL-inspection fallback. Resolve the key from local Codex `mcp_servers.gsc.env.GSC_CREDENTIALS_PATH`; never print it. The configured path still matches the documented service-account file.
- Native attribution repair is now observed in production: versions 3.22/3.23 produced 73 fresh resolutions with valid UUID-shaped click keys in the September 19–28 read. Exact active-phase web-to-app joins are nonzero. Keep 39 legacy recovery events separate; do not repeat the older blanket zero-join or unreleased-repair conclusion.
- Read the current experiment registry before interpreting prices: the September 26 shared US monthly increase to $9.99 creates a new phase inside the annual-price experiment. October 13 is the original launch D28 checkpoint; the new monthly-price phase cannot be D28-mature before approximately October 24.
- Re-list tools as well as posts at proposal time. Winter Arc Planner (September 19), Gym Photo Privacy Editor and Progress Photo Timelapse Maker (September 23) already exist. An older strategy entry is not proof that a proposed tool remains unbuilt.
- A live SERP can supersede database/gap ownership: September 29 `hume vs inbody` returned GainFrame's existing Hume review at organic #2, so the new sibling was rejected. Archive the exact live result and preserve the current owner.

### Source and execution checks verified 2026-09-16

- September 19 attribution diagnosis: all 195 native web resolutions in the
  September 1–19 snapshot carried `<redacted-id>` as the click key. Nonempty
  keys alone do not prove valid attribution, and zero exact joins did not mean
  zero AppsFlyer delivery. The native privacy-boundary and SwiftUI forwarding
  repair is tested locally (39 tests), pending release; check actual rollout
  before treating it as live. Schema 2 preserves bounded anonymous join IDs.
  `web_attribution_recovered` restores legacy first touch on upgrade; its event
  time is not an install time. Keep recoveries separate from new resolutions.
  The AppsFlyer-hosted AASA was also empty; dashboard repair and physical-device
  direct/QR validation remain outstanding. Receipts:
  `analytics/raw/2026-09-19/attribution-fix/`.

- Use GainFrame's configured read-only PostHog project `357433` connection,
  not a bundled OAuth connector or a different project's default scope.
- Read current app/website experiment records every run. Annual-price test
  `exp2a2a230e34` started September 15; its reused offering ID does not make
  historical weekly-price cohorts comparable. The old final-anchor test is stopped.
- Body Visualizer runs `body_visualizer_cta_v1` / `four_treatments_v1` from
  `2026-09-15T19:27:22.736891Z`. Require 24-hour mature exposures, 1,600 per
  arm and 14 full days. Keep it separate from Improve/Future; annotate its
  September 15 departure and include a non-visualizer sensitivity read.
- The visualizer helper was repaired September 16: launch cutoffs are explicitly
  UTC and pooled conversion identities have their own deduplicated query.
  Never sum platform subtotals to construct a pooled experiment result.
- September 11's analytics collection change breaks pre/post GA4/PostHog
  comparability. Search Console provides independent search-growth evidence.
- September 16 website release `a8f5e420` removed unapproved CPP routing from
  three surfaces, retaining campaigns. The CPP remains in preparation and its
  measurement clock has not started. Read current routing records before reuse.
- `web_download_qr_shown` records the encoded key at 50% QR visibility. It is
  neither a click nor a scan; keep it out of existing experiment denominators.
  The iOS resolver preserves first-touch attribution and ignores later touches.
  Link/parser/HTTP checks pass, but fresh-install delivery remains unverified.
- Workers deployment readiness is established by its exact Git annotation plus
  live URLs/assets. A shared dirty checkout can include unrelated untracked
  routes; build a selected-source snapshot before shipping. Turbopack rejects
  an external node_modules symlink, so use a temporary lockfile install and
  remove the temporary build after verification. GitHub check-runs expose
  Workers build progress; `wrangler builds` is not a supported command.

### Additional source checks verified 2026-09-09

September 11 readout checks:
- PostHog project timestamps return America/New_York offsets. Compare a UTC deployment
  instant with an explicitly zoned expression such as
  `toDateTime('2026-09-09 13:11:42', 'UTC')`; an unzoned string silently starts the
  cohort four hours late during daylight saving time. Keep complete-day cutoffs and
  source time zones stated separately.
- Use distinct person-session groups for session crossover. Summing groups that still
  contain variant doubles crossover sessions. Pool platforms with a separate unique-person
  query rather than assuming platform subtotals cannot overlap.
- Cross-check AI-cited pages against `inventory.posts[].quickAnswerWords`, not only
  `quickAnswerIssues`: `body-fat-from-photo-app` has zero Quick Answer words but its
  `Deep Dive` category excludes it from the latter list. It is an informational SEO
  page, so this classification must not silently exempt it from an extraction review.
- RevenueCat's final-anchor conversion interval became available on September 11 while
  realized-LTV intervals remained unavailable. Check availability per metric and do not
  reuse a previous blanket "insufficient data" statement. Day 28 of enrollment is not
  a fully mature D28 cohort for every customer.

- RevenueCat's configured read-only v2 credential can read
  `GET /v2/projects/{project_id}/experiments`,
  `GET /v2/projects/{project_id}/experiments/{experiment_id}`, and
  `GET /v2/projects/{project_id}/experiments/{experiment_id}/results`.
  The results contain per-arm enrollment, conversion, realized LTV, MRR, churn,
  refunds, and statistical-availability fields. The sibling `/metrics` route
  returns 404. Do not repeat the older claim that per-arm results require a
  dashboard export. Resolve the existing credential privately using the
  RevenueCat skill; never substitute PostHog offer-load proxies for these results.
- Reconcile campaign routing with Apple state, not only the local experiment
  registry. On September 9 the physique CPP was still `PREPARE_FOR_SUBMISSION`
  in Apple's API, but the photo-estimator and physique-rater clients already
  passed its ID and campaign, and the campaign had web clicks since August 24.
  The shared transformation client also passed the CPP ID in measurements mode
  under its separate campaign; search all call sites when reconciling routing. A campaign-labeled app
  arrival does not prove the approved custom creative was shown.
- A 25,000-row GSC query or query-by-page result needs pagination with
  `startRow=25000` before analyzing the zero-click tail. The September 9 run
  returned another 548 queries and 7,257 query-by-page rows. Keep raw URLs
  distinct or aggregate clicks/impressions and impression-weighted position
  when normalizing trailing slashes; never let a one-impression alias overwrite
  its canonical page's metrics.
- Confirm actual gallery slugs from `web/lib/body-fat-gallery.ts` before URL
  inspection. The valid male examples are `8-percent-body-fat-male` and
  `30-percent-body-fat-male`; fabricated shorthand URLs report unknown and
  must not enter the coverage denominator.

**When a PostHog event series drops to exactly zero while sibling events from the same
`track()` call keep arriving, check GA4 before looking for a website bug.** `track()` feeds
GA4 and PostHog with no per-event routing, so GA4 is the control. On 2026-12-02 three blog CTA
events read as dead in PostHog for seven days while GA4 showed all of them at full volume; the
cause was PostHog-side ingestion, and the read-only credential returns 403 on
`ingestion_warnings/`.

**Probing a CTA in the browser:** query `[data-blog-cta-slug]`, which is present whether or
not an assignment exists. `[data-experiment-variant]` is undefined when `assignment` is null,
and card class names are CSS-module hashed, so neither is a presence check. Wait for layout
before scrolling and assert the resulting `window.scrollY`; a `scrollTo` issued too early
clamps to 0 and looks exactly like a missing card. To drive a React controlled input, use the
native value setter before dispatching `input`.

The most common way to waste a run is to call the SEO Receipts connector, get clean-looking data,
and write an entire audit about someone else's website. Check the property name on every
performance number before it enters the report.

---

## The baseline reality — do not skip this

gainframe.app is a **mature, indexed, trafficked site**: 230 blog posts, 11 tools, real non-brand
clicks, and clusters with established hubs. That is the opposite of a fresh-index situation, and
it changes what the evidence hierarchy looks like:

1. **Clicks and click deltas** — real and usable. Trends are callable over multi-day windows.
2. **Striking-distance queries** — positions 5–20 with impressions are the highest-ROI lane,
   because the site has enough authority for a nudge to actually move a page.
3. **Real market data** (DataForSEO volume + difficulty + intent) — this is what stops the site
   from publishing another well-crafted post into a 90/month keyword.
4. **Impressions** — the demand signal for pages that have not earned clicks yet.
5. **Coverage gaps** — real index verdicts, never an impressions proxy.

Three site-specific facts that override generic SEO instinct here:

- **Roundups and brand-"alternatives" posts are the proven click winners.** Informational posts
  mostly pull impressions (AEO/zero-click). Weight proposals accordingly — this is an observed
  pattern for this site, not a theory.
- **Programmatic SEO is explicitly deferred by owner decision** (topical map, 2026-07-07). Never
  propose a page factory. Revisit only with a real strategy doc and a proprietary data angle.
- **The visualizer render library is the differentiating asset.** Standardized per-level and
  per-age physique renders took `body-fat-percentage-chart` from position 43 to 10 in five days.
  A proposal that can use those renders is worth more than one that cannot.

Never manufacture a win. "No query cleared the striking-distance threshold this run" is the
correct, honest finding, and it belongs in the audit file and in the proposal.

---

# Both modes run Phases 0–5

## Phase 0 — Load prior context

1. Read `seo-tools/content-audits/strategy.md`. If it does not exist, this is run one; create it
   in the final phase.
2. Read the most recent `seo-tools/content-audits/*.md` for what the last run shipped or proposed,
   and what it said to watch. Anything marked proposed-but-not-built is a candidate this run —
   re-check that its evidence still holds rather than re-deriving it.
3. Read `seo-tools/topical-map.md` — the cluster map and the standing gap list. **Check this
   before proposing any keyword.** Update it in Phase 10 when posts ship.
4. Read the ACTIVE section of `seo-tools/TODO_SEO.md` for open backlog items.
5. Read `seo-tools/product-context.md` (positioning, tier boundaries, claim limits),
   `../gain-frame/app-marketing-context.md` (business model, operational goals, current conversion
   constraints), and `seo-tools/writer-spec.md` (hard invariants for any post that gets written).
   If the marketing context is stale, say so. Do not silently treat an old MRR, download, or
   conversion value as current.
6. Define the business-outcome map for this run before looking at keywords:
   - **Commercial posts and landing pages:** `outbound_app_store_click` is the primary web
     conversion. App Store downloads or paid subscriptions are separate downstream metrics and
     require App Store Connect or RevenueCat evidence.
   - **Interactive tools:** a successful tool result is the activation event; an email submission
     or App Store click is the next conversion. Use the tool-specific events in `web/lib/analytics.ts`.
   - **Informational/AEO posts:** the page must name the commercial or tool page it supports. Its
     direct job may be qualified discovery, internal-link authority, or an AI citation rather than
     an immediate install.
   - **Founder/social posts:** sessions and social distribution remain the primary outcome unless
     the post contains a deliberate commercial CTA.
7. **Re-list `web/content/blog/` before briefing anything.** Other sessions publish into this
   repo in parallel; the topical map records a 2026-07-13 near-miss where a batch nearly
   duplicated pages another session had shipped two days earlier.
8. Note which posts are inside a measurement window:
   - **Metadata/title/meta-description changes: 7–10 days.** Never touch a page's metadata twice
     inside that window, and never propose doing so.
   - **New posts: 28 days** before their position is fair to judge.

   `git log --since="<28 days ago>" --name-only --pretty=format:"%ad %s" --date=short -- web/content/blog/`
   gives you both lists in one call.

## Phase 1 — Pull Search Console data

Property is `sc-domain:gainframe.app` — always this exact string. GSC lags ~2 days and the final
day is often partial; establish the real data-through date first and stamp every number with it.

Pull, at minimum:

- `mcp__gsc__get_advanced_search_analytics` with `dimensions="date"` over a generous window — the
  latest date present is `END`.
- **Queries**, 28d and prior 28d, `dimensions="query"`, row_limit 200. Pull once sorted by clicks
  and once by impressions; the second pull surfaces the zero-click AEO pools the first hides.
- **Pages**, 28d and prior 28d, `dimensions="page"`, row_limit 50. This is the top-page report,
  not an exhaustive coverage list. Before calling an omitted page "zero impressions," pull pages
  with `row_limit=25000` or filter that exact URL; on 2026-08-06 a top-50 pull hid
  `menopause-body-composition` even though the exhaustive report showed 14 impressions.
- **Query × page** (`mcp__gsc__get_search_by_page_query`) for any page you suspect of splitting a
  query with another page.
- `mcp__gsc__compare_search_periods` for the 28d-vs-prior view. **Its `Change` and `%` columns
  render with an inverted sign** — a page that went from 38 clicks to 976 is reported as
  `-938 / -96.1%`. Always read direction off the raw P1 and P2 click counts, never off the delta
  column. A run that trusts that column will report a record month as a collapse.

Then sweep index status with `mcp__gsc__batch_url_inspection` (**10 URLs per call**, so issue
batches in parallel; the API allows 2,000 inspections/day per property). You do not need all 240+
URLs every run — inspect anything published in the last 60 days plus anything with zero
impressions.

| Verdict | Meaning | Action |
|---|---|---|
| `Submitted and indexed` | In the index | None |
| `Crawled - currently not indexed` | Google read it and declined | Real signal. Check for a duplicate, thin content, or a cannibalization pair |
| `Discovered - currently not indexed` | Queued, never fetched | Usually crawl backlog. Only act if the URL is 28+ days old |
| `URL is unknown to Google` | Not even discovered | Check sitemap presence and internal links first |

**Split brand from non-brand.** `gainframe`, `gain frame`, `gainframe app` reflect the TikTok and
social halo, not SEO. Reporting them mixed into organic wins overstates the SEO result every time.

**Position reliability threshold.** Quote a query's position as meaningful only at ≥30 impressions
in the window. 10–30 is directional. Under 10 is an anecdote — never present it as a rank. GSC
averages only the impressions that occurred, so a 2-impression "position 1" is usually one
personalized result or a single AI Overview citation.

### Phase 1b — Pull business and engagement evidence

Run this in every decision cycle after the Search Console pull. An unavailable connector is a
reported limitation, not permission to invent a conversion story.

1. In GA4, pull organic landing-page sessions and engagement for the same 28-day and prior-28-day
   windows. Keep sessions and engagement separate from GSC clicks.
2. In PostHog, switch to the GainFrame project, then inspect the conversion events appropriate to
   each candidate's page type. At minimum check successful tool results, email submissions, and
   `outbound_app_store_click`, segmented by landing path or the most specific available source
   property.
3. For pages without enough conversions to calculate a stable rate, report the raw numerator and
   denominator and label the result directional. Do not rank two pages on a one-event difference.
4. Reconcile current operational priorities against `../gain-frame/app-marketing-context.md`.
   Search volume is not business value: a large informational query can be a worse bet than a
   smaller commercial query that reaches an App Store click or a high-intent tool run.
5. Record `unavailable` when GA4, PostHog, App Store Connect, or RevenueCat evidence cannot be
   accessed. Never use one system as a proxy for another.
6. **Do not credit a tool CTA or conversion-card change from a sitewide store-click spike.** Split
   `outbound_app_store_click` by `$pathname` and `$referring_domain` (or equivalent). On 2026-08-18
   a homepage Reddit/`$direct` surge landed in the same window as an Aug 17 tool card; tool-path
   store clicks were flat at ~11/day. Credit the path that actually moved.
7. **CTA reviews must read the current experiment contracts and deployment history first.**
   `web/docs/cta-tracking.md` and `web/docs/blog-cta-experiment.md` define phase IDs, exclusions,
   exposure rules, sample commitments, and guardrails. Never pool earlier phases or interpret
   a before/after redesign as a randomized result. Record visual changes made during a phase.
8. **Check assignment integrity before declaring a winner.** As of September 11, 2026, the owner explicitly removed website consent gating: production analytics starts on page load. Active phases are `improve_vs_future_v4_stable_assignment` and `sticky_vs_editorial_inline_v2_stable_assignment`, starting 13:24:54 UTC. Read `web/docs/cta-tracking.md`; do not reintroduce a consent workflow or pool prior phases. Next 16.2.4 invokes inline Script.onReady before executing the script; the PostHog queue flush must run in a microtask after bootstrap. The installed-loader regression and live assignment-event check pass after patch `9f41dc00`. Count distinct variants per
   `distinct_id` and per visitor/session using non-forced exposure events; match clickers to
   an earlier exposure. On 2026-09-04, 71/772 tool viewers and 11/275 blog viewers had multiple
   variants. A local reproduction showed a pending-consent assignment could overwrite an
   existing saved assignment after consent restoration. Treat contaminated arms as descriptive;
   first-exposure sensitivity is not a replacement for fixing assignment and collecting clean data.
   Blog material-exposure counts also differ by placement: they are not assignment counts.
   Track assignment separately before using the exposed-visitor CTR to infer total conversion lift.
9. **Split device eligibility and event schemas.** On 2026-09-04, 28-day App Store events fell
   15.6% while iOS events rose 10.7%; Android store events fell from 367 to 108. Never label the
   unsegmented decline an iPhone conversion loss. Experiment CTA events use `platform`, but
   `web_download_clicked` and `outbound_app_store_click` have `$os` and no `platform` field.
   Reusing `platform IN ('ios','desktop')` on those downstream events falsely returns zero.
10. **Verify downstream joins rather than assuming attribution is absent.** GainFrame emits
    `web_attribution_resolved` with `web_click_id`, `campaign`, `cta`, and `download_page`;
    the `web_campaign`/`web_cta` names are RevenueCat attributes, not these event properties.
    Join consented web clicks by click ID and require a real matched key before counting a
    later purchase. HogQL left joins may fill unmatched fields with default values instead of
    null; `IS NOT NULL` alone produced a false purchaser for every zero-match arm on Sep 4.
    Zero linked arrivals from a young test does not prove zero installs, and QR scans need
    campaign attribution because they do not emit the desktop anchor-click event.

## Phase 2 — Layer on DataForSEO market data

This is what makes the proposal defensible. GSC tells you what already happened on this site;
DataForSEO tells you how large the opportunity actually is and who you would have to beat.

Every call takes `location_name: "United States"` and `language_code: "en"` unless the target
audience is explicitly elsewhere.

### 2a. Score every candidate keyword

`dataforseo_labs_google_keyword_overview` accepts **up to 700 keywords in a single call**. Batch
every candidate from Phase 1 plus every gap in the topical map into one or two calls. Returns per
keyword: `search_volume`, 12 months of `monthly_searches`, `search_volume_trend`,
`keyword_difficulty`, `main_intent`, `competition`, `cpc`.

**A keyword missing from the response means DataForSEO has no data for it, which is not the same
as zero volume.** Say "no data" in the report; never silently convert it to zero.

Read three things from the result, in this order:

1. **`search_intent_info.main_intent`.** This is the fastest way to kill a bad idea. The site's
   own history proves it: "best cutting apps" and "best abs apps" were correctly skipped because
   their SERPs are nutrition-tracking and workout-programming intent, which is the wrong lane for
   an AI-photo body-composition app. Intent mismatch is a hard skip regardless of volume.
2. **`search_volume_trend.yearly`.** A −45% yearly trend (which is what `body fat percentage
   chart` currently shows) means a keyword that looked great a year ago is decaying beneath you.
   Weight rising keywords above flat ones and flat above declining ones.
3. **`keyword_difficulty`** relative to what the site already ranks for. Pull
   `dataforseo_labs_bulk_keyword_difficulty` on ten keywords the site already holds top-10
   positions for; that median is the realistic ceiling. A KD far above it is a multi-month bet,
   not a next-batch post.

### 2b. See what the site actually ranks for

`dataforseo_labs_google_ranked_keywords` with `target: "gainframe.app"`.

**This response is enormous — 65KB at limit 15, and 113KB at limit 30, which overflows the tool
result entirely.** Constrain it and plan to post-process:

- `limit` **no higher than 25**, and expect even that to be saved to a file rather than returned
  inline.
- `filters` to the slice you care about, e.g.
  `[["ranked_serp_element.serp_item.rank_group","<=",20],"and",["keyword_data.keyword_info.search_volume",">",500]]`
  (the `filters` array caps at 3 elements, so that is two conditions joined by one operator —
  filter on the two that matter most and narrow the rest in post-processing).
- `order_by: ["keyword_data.keyword_info.search_volume,desc"]`

When the response is written to a file instead of returned, do not try to read it back in chunks.
Extract the four fields that matter with a one-liner and work from that:

```bash
python3 - "<saved-file>" <<'EOF'
import json, sys
data = json.loads(open(sys.argv[1]).read()[open(sys.argv[1]).read().index('{'):])
for it in data['items']:
    kd, se = it['keyword_data'], it['ranked_serp_element']['serp_item']
    ki = kd['keyword_info']
    print(kd['keyword'], ki.get('search_volume'),
          (ki.get('search_volume_trend') or {}).get('yearly'),
          se.get('rank_group'), se.get('url'))
EOF
```

Run it three ways:

- **Striking distance:** rank 5–20 with volume >500. These are the fix-don't-write candidates.
- **AEO visibility:** `item_types: ["ai_overview_reference"]` — the queries where GainFrame is
  cited inside a Google AI Overview. This is the only direct read on the AEO work, and it belongs
  in every audit.
- **Unknown wins:** keywords ranking top-20 that GSC under-reports and no post deliberately
  targets. These are free cluster expansion signals.

### 2c. Validate the SERP before proposing a post

For each shortlisted keyword, `dataforseo_labs_google_serp_competitors` (cheap) tells you which
domains own the SERP. Reserve `serp_organic_live_advanced` (live, more expensive) for the final
three to five candidates, where you need the actual result set.

Kill a candidate when:

- The SERP is app-store listings and marketplace pages with no editorial results — nothing to rank.
- The SERP is owned entirely by medical or institutional domains (YMYL) and the site has no
  authority signal to compete on.
- The site already ranks for it with a different page — that is a fix, not a new post.

Note `serp_item_types` on every shortlisted keyword. An `ai_overview` present means budget the
Quick Answer block for extraction and expect the click-through to be lower than the position
implies. That is worth saying out loud in the proposal rather than promising clicks that a
zero-click SERP will never deliver.

For every final candidate, save a **live SERP brief** in the dated audit. It must contain:

- observation date, location, language, and the exact keyword;
- dominant intent and the page format Google rewards (tool, roundup, comparison, guide, forum,
  marketplace, institutional reference, or mixed);
- the leading result URLs, their publish/update freshness when visible, and the standard a new
  page must beat;
- SERP features: AI Overview, featured snippet, PAA, video, image pack, app pack, local pack, and
  other elements that affect click potential;
- recurring subtopics and questions across the results;
- the visual standard set by the ranking pages;
- the specific information, first-party asset, tool, or point of view GainFrame can add that the
  current results do not; and
- a plain decision: `write`, `fix existing`, `hold`, or `kill`, with the reason.

The brief is part of the approved content specification. Phase 6 must reread it rather than
reconstructing the SERP from memory. A provider's intent label does not replace looking at the
actual results.

### 2d. Competitor gaps

`dataforseo_labs_google_domain_intersection` between `gainframe.app` and a competitor returns
keywords the competitor ranks for and GainFrame does not — this is the cleanest gap list
available anywhere in the toolchain. Run it against the known set:
`leanlens.ai`, `joinskor.com`, `spren.com`, `zozofit.com`, `trackbod.com`, plus anything
`dataforseo_labs_google_competitors_domain` surfaces that the competitor profiles in
`seo-tools/competitor-research/` do not already cover.

As of 2026-09-02, the official remote MCP schema advertises `order_by` for
`dataforseo_labs_google_competitors_domain`, but the endpoint rejects it with
`Invalid Field: 'order_by' (40501)`. Omit `order_by` and use the endpoint's default relevance
order. This quirk does not affect `google_domain_intersection`, whose documented ordering still
works. The same remote MCP also advertises `filters` for
`dataforseo_labs_google_domain_intersection` but rejects that field with the same 40501 error.
For gap sweeps, omit `filters`, keep the returned limit small, and post-process volume and rank
locally.

Cross-check any new competitor against `$competitor-scan` before writing about it, and against the
LeanLens and Specimen watch notes — LeanLens cloned this blog title-for-title in May 2026, so a
gap list from that domain needs a second look before it becomes a content plan.

### 2e. Expansion, only after the above

`dataforseo_labs_google_keyword_suggestions` (long-tail from a seed) and
`dataforseo_labs_google_related_keywords` (semantic neighbours) expand a cluster the site is
already winning in. Use them to deepen, never to open a new cluster on a whim.

### Cost discipline

DataForSEO bills per call. Keep a run inside a sane envelope:

- Batch keyword scoring into **one or two** `keyword_overview` calls, never one call per keyword.
- Prefer Labs endpoints (database) over `*_live_advanced` (fresh scrape). Cap live SERP calls at
  ~5 per run.
- Skip `backlinks_*` and `on_page_lighthouse` unless the run is specifically diagnosing authority
  or technical health — they are not part of a routine content cycle.
- Record roughly how many calls the run made in the audit file, so cost per cycle stays visible.

## Phase 3 — Local inventory

```bash
node seo-tools/content-inventory.mjs --markdown
```

`--check` gives a pass/fail gate, no arguments gives full JSON, `--slug <slug>` gives one post's
row including exactly which posts link in and out. This is the source of truth for:

- **Orphans and weakly-linked posts.** A post with 0 inbound internal links gets no link equity.
- **Cannibalization risk** — title+description token overlap ≥ 0.6 between two posts.
- **Freshness** — `dateModified` older than 180 days.
- **Quick Answer discipline** — the 40–60 word AEO block, counted. Founder-lane and
  product-announcement categories are exempt and excluded automatically.
- **Broken internal links** and covers referenced but missing from disk.

The site sitemap is **generated** by `web/app/sitemap.ts` directly from `web/content/blog/`, so a
new post is in the sitemap the moment the file exists. There is no manual sitemap step and no
sitemap drift to check. New **tools** pages are the exception — those are hardcoded in
`CALC_SLUGS` and `staticEntries` in that file.

## Phase 4 — Analysis

Work out the findings before proposing anything. Cover:

1. **Performance.** 28d vs prior 28d, 90-day direction, data-through date, brand split out from
   non-brand. State plainly when a sample is too small to conclude anything.
2. **Cluster health.** For each cluster in `seo-tools/topical-map.md`: clicks, impressions, best
   position, post count, whether the hub is holding, and direction versus the last run. A cluster
   with spokes and a slipping hub is the most urgent shape.
3. **Striking distance.** Queries at positions 5–20 with ≥30 impressions, joined to real
   DataForSEO volume. Rank by `volume × position-improvement-potential`, not by volume alone.
4. **Decay.** Pages losing clicks month over month. Separate the two causes: the site slipping
   (fixable) versus the keyword itself declining (a `search_volume_trend` problem — refreshing
   the post will not bring back demand that left the market).
5. **Coverage gaps.** Real index verdicts. `Crawled - currently not indexed` deserves a content
   fix; `Discovered` on a recent URL is queue depth. **Confirm the most recent batch is actually
   indexed before recommending more posts** — writing into an indexing bottleneck is fighting the
   wrong blocker.
6. **Cannibalization.** Two posts splitting one query is a merge-or-differentiate decision, never
   "write a third".

   **Never merge on title overlap alone — confirm shared queries first:**

   ```
   mcp__gsc__get_search_by_page_query(site_url, page_url=<page A>, days=28)
   mcp__gsc__get_search_by_page_query(site_url, page_url=<page B>, days=28)
   ```

   The local detector scores title+description tokens, which makes any *series* look like
   cannibalization — every "Average [Body Part] Size" page shares a template. On 2026-08-01 the
   one flagged pair (`average-bicep-size` vs `average-chest-size`, 0.74 overlap) shared **zero**
   queries: one serves "14.5 inch biceps", the other "40 inch chest". Merging on the score alone
   would have deleted a page earning 7,645 impressions a month. The detector now labels
   same-template pairs `likely series`, but the GSC query check is what decides.
7. **Internal linking.** Every orphan needs a named source post to link from, chosen from the same
   cluster. Note that this corpus uses **three** related-block formats — a `post-related` list, a
   `post-related-grid` of cards, and a trailing markdown list — and **three** link syntaxes
   (`href="/blog/x/"`, `](../x/)`, `](/blog/x/)`). Any script that edits or counts links must
   handle all of them; the first version of the inventory tool counted one syntax and reported 10
   linked posts as orphans.
8. **AEO.** AI Overview citations from 2b, Quick Answer defects from Phase 3, and whether
   zero-click impression pools are growing.
9. **Business outcome.** Join the search opportunity to the Phase 1b evidence. Name the intended
   conversion, the page that completes it, and whether comparable pages have produced that action.
   Informational content without a commercial bridge must have a deliberate non-conversion job
   such as citation capture, proprietary visual discovery, or support for a proven money page.

## Phase 5 — Break it down and propose

Present the breakdown, then the proposals, in this order and this shape. Favour tables over prose.

### 1. Where the site stands

Three to five bullets. What moved, what did not, what the data will not support a conclusion on.
Stamp it with the data-through date, and keep brand queries out of the organic claim.

### 2. Cluster map

| Cluster | Clicks 28d | Δ vs prior | Impressions | Hub position | Posts | vs last run |
|---|---:|---:|---:|---:|---:|---|

### 3. Proposed posts

Up to ten, numbered, strongest first:

| # | Working title | Target keyword | Volume | KD | Intent | Trend | Cluster | Funnel role | Target conversion | Business evidence | Search evidence | Skill | Inbound plan |
|---:|---|---|---:|---:|---|---|---|---|---|---|---|---|---|

**Volume, KD, intent and trend come from DataForSEO and are never estimated.** If a keyword
returned no data, write "no data" — do not fill the cell with a guess.

**Search evidence** is the specific reason this post should exist: a named query with its
impressions and position, a competitor-gap row, a hub gap, a cannibalization resolution, plus the
live SERP brief from Phase 2c. "Rounds out the cluster" is not evidence. If fewer than ten have
real evidence, **propose fewer and say why**.

**Funnel role, target conversion, and business evidence are mandatory.** Business evidence is a
named comparable landing page and its measured behaviour, an observed commercial cluster pattern,
or an explicit product-strategy priority. If the intended result is not a direct conversion, say
what the page supports and name the destination page. Do not use CPC, volume, or intent labels as
proof that a keyword will make money.

**Before a post makes the proposal table, grep `web/content/blog/` for its keyword family** —
`ls web/content/blog/ | grep -iE '<stem1>|<stem2>'` plus a content grep for the exact phrase. The
topical map's gap lines go stale the moment a parallel session ships, and Phase 0's directory
re-listing does not protect you unless you actually match each candidate against it. On
2026-08-02 the map still listed menopause body composition as the "biggest untapped audience" gap
and it was proposed and approved — the post had existed since 2026-07-09 with 4 inbound links.
Writing it would have created a straight duplicate. Existence is checked per-candidate,
mechanically, at proposal time; never from the map's gap line alone.

**Before proposing a sibling for a query the site already ranks, pull query×page across the
existing blog AND the matching tool.** On 2026-08-18 `rate my body` looked like a GO for a new
post until the split showed `rate-my-physique` at pos 8.4, `/tools/physique-rater/` at pos 4.8,
and `ai-physique-rating-apps` already in the SERP. AI variants (`rate my body ai`, `physique rater`)
resolved to the tool. A third URL is a split, not a deepening. The fix in that shape is a
contextual CTA from the ranking blog to the converting tool — and `rate-my-physique` was still
pointing at `/tools/body-fat-from-photo/`. Check that commercial-bridge before writing.

**Skill** is which downstream generator writes it: `$blog-post-generator` (guides, roundups,
stats pages), `$comparison-article-generator` (X vs Y), `$feature-page-generator` (tool/feature
pages).

**Fresh ideas beyond vendor reviews (owner feedback, November 9, 2026).** When the owner asks for fresh topics beyond brands, start with the site's successful nonbrand formats. Compare exact article clicks and ordered tool or Store reach across measurement references, visual explainers, practical photo workflows and training questions. Use each winner to identify a different unanswered reader task and a concrete asset we can make. Check the current inventory, tool and query owners for each. Present selectable new ideas alongside the observed comparable, with direct-conversion evidence and discovery evidence labeled separately. Keep newly brainstormed topics at proposal stage until selected; previously approved branded work retains its scope.

Bias toward **deepening a cluster with existing traction** over opening a new one, and toward
roundup and brand-"alternatives" formats over informational ones, because that is what converts
to clicks on this site.

**Inbound link contract for every proposed post:** the `Inbound plan` cell names two or three
established, topically relevant source pages and the descriptive anchor text each will use. At
least one link must be contextual inside the source article body rather than appearing only in a
Related Articles block. Prefer sources that already have at least two inbound links, and include
the cluster hub when it is genuinely relevant. The new post must also link back to its hub or the
commercial/tool destination named in its funnel role. If the corpus cannot support this contract,
hold the proposal or explain the exception before approval. Internal links support discovery,
crawling, and topical understanding; they do not guarantee indexation.

### 4. Proposed fixes

Numbered separately from the posts so they can be approved independently, and **ordered by
leverage rather than by number** — say which one to do first.

**Every fix must be concrete enough to execute without asking a follow-up question.** A fix is not
"add inbound links to orphan posts" — that is a category, and the user has to do the real work of
turning it into a task list. Name the actual slugs on both ends:

- ❌ "F1 | 34 recent orphans | Add inbound links from cluster-adjacent posts"
- ✅ A table with one row per orphan: `average-body-fat-percentage-men` ← link from
  `average-body-fat-percentage-women` (0.80 overlap), `average-body-fat-percentage-by-age` (0.70)

Generate those pairings mechanically rather than by eye. For each orphan, score title-token
overlap against every post that already has ≥2 inbound links (established pages make better link
sources than other orphans), and take the top 2–3 above ~0.12:

```bash
node - <<'EOF'
import {execSync} from 'node:child_process';
const inv = JSON.parse(execSync('node seo-tools/content-inventory.mjs',{maxBuffer:1e8}).toString());
const STOP=new Set("a an and are as at be by for from how in is it its of on or that the to what with your you vs best top guide review app apps 2026 2025 gainframe".split(" "));
const tok=s=>new Set(s.toLowerCase().replace(/[^a-z0-9\s-]/g," ").split(/[\s-]+/).filter(t=>t.length>2&&!STOP.has(t)));
const jac=(a,b)=>{let s=0;for(const t of a)if(b.has(t))s++;return s/(a.size+b.size-s)||0;};
const T=new Map(inv.posts.map(p=>[p.slug,tok(p.title)]));
for (const o of inv.orphans) {
  const cands = inv.posts.filter(p=>p.slug!==o.slug && p.inbound>=2)
    .map(p=>({slug:p.slug, score:jac(T.get(o.slug),T.get(p.slug))}))
    .filter(c=>c.score>0.12).sort((a,b)=>b.score-a.score).slice(0,3);
  console.log(`${o.slug} | ${cands.map(c=>`${c.slug} (${c.score.toFixed(2)})`).join(', ') || '— pick by hand'}`);
}
EOF
```

State the link direction explicitly: the link goes **in the source post, pointing at the orphan**.
Where the script finds no match above threshold, say "pick by hand from cluster N" rather than
inventing a pairing.

Apply the same standard to every other fix type: name the page, name the defect, name the
replacement. A Quick Answer fix names the slug and its current word count. A cannibalization fix
names both slugs, the overlap score, and says which page absorbs which.

**A fix whose case depends on the SERP carries its live brief at proposal time, not at
execution.** A retarget, a retitle, or any "why doesn't this page rank" repair is a SERP
claim, and it cannot be ranked against other fixes until you have looked at the results. On
2026-12-01 F4 proposed retargeting `/blog/dexa-scan-cost/` on a 12,100-volume, KD-4, +49%
head term with the brief deferred to execution; the brief pulled on 2026-12-02 showed six of
nine organic results were MDsave city pages with no editorial result in the top 10, and the
fix was killed. Pulling it a day earlier would have saved the proposal. A page sitting at
position 30+ on a high-volume term is a SERP-shape question first and an on-page question
second.

**Verify the mechanism before proposing a page-level defect.** Three of the six fixes proposed
on 2026-12-01 dissolved on verification: one was a PostHog ingestion drop rather than a
website bug (GA4 had every event), one was a probe error rather than a missing CTA, and one
was an unwinnable SERP. Each was inferred from a metric without checking the thing the metric
was supposed to indicate. A metric establishes that something is worth looking at; it does not
establish what is wrong.

**Cross-reference fixes against the AI Overview citation list from Phase 2b before ranking them.**
A page Google already cites at rank 1 that is missing its Quick Answer block is the highest-value
fix available on this site, and it will look like a routine hygiene item unless the two data sets
are joined. The 2026-08-01 baseline found three such pages.

**Separate founder-lane orphans out and say you are skipping them.** Cluster 12–13 posts are
judged on sessions and social traction, so orphan status costs them nothing. Listing them pads the
fix count with work that has no SEO return.

Typical fixes, in rough priority order:

1. Add inbound internal links to orphan posts from topically adjacent posts in the same cluster.
2. Resolve a cannibalization pair by narrowing one post's keyword and title.
3. Rewrite a Quick Answer that falls outside 40–60 words — it is what AI Overviews extract.
4. Retitle a page with impressions but a position past 20 to match the query Google actually shows.
5. Investigate any `Crawled - currently not indexed` verdict.
6. Refresh a post older than 180 days whose cluster is now better understood **and** whose keyword
   is not in market decline.

Skip anything inside its measurement window (Phase 0), and say that you skipped it and when the
window opens.

### 5. What I recommend

Your actual opinion, in two or three sentences. Which numbered items you would do this run, which
you would hold, and the one thing you would do first if only one thing happened.

### 6. How to approve

```
Reply with:
  all              — every proposed post and fix
  posts 1,3,7      — only those posts
  fixes 2-4        — only those fixes
  posts all, fixes 1
  none             — record the audit and stop
```

Then **write the audit file** with `**Status:** Proposed` and end the turn. Do not continue to
Phase 6, and do not ask "shall I proceed?" as a separate question — the block above already did.

---

# Phases 6–10 run in auto mode, or after approval

Execute **only** the approved scope.

## Phase 6 — Write

For each approved post, follow `seo-tools/writer-spec.md` and `$blog-post-generator` exactly:
frontmatter shape, schema blocks, Quick Answer at 40–60 counted words, H2s as full questions,
FAQ section with matching `FAQPage` schema, honest hedging on every statistic, GainFrame mentioned
at most twice.

Non-negotiables that get caught in review otherwise:

- **App Store link is `https://apps.apple.com/us/app/gainframe-progress-photos/id6759252082`.**
  The other ID is a dead listing.
- **No "not X, but Y" antithesis constructions** in any form, and **no meta section headers**
  ("The Honest Part", "The Real Story"). Both are flagged AI tells.
- **No lead-ins that rank their own section's importance** ("the caveats, because these matter
  more than the wins"). Label the section plainly and start.
- **No long dashes in reader-visible copy.** Do not use U+2013 en dashes or U+2014 em dashes in
  frontmatter, article prose, captions, FAQs, tables, or CTA copy. Rewrite with a period, comma,
  parentheses, a plain hyphen, or the word `to`. This is a GainFrame voice rule, not a ranking
  claim.
- **Roundup entries are all first-class:** every ranked app gets a real screenshot converted to
  WebP, a site link, an App Store link, and ratings verified live from the iTunes API at write
  time. Never screenshot one favoured entry and leave the rest as text.
- **Captions follow the caption contract:** `<p className="post-caption">` inside a wrapper that
  has a scoped CSS rule. A new wrapper class means a new scoped rule in the same commit.
- Cover images come from the `$image-generate` skill into `docs/blog/<slug>/assets/cover.webp`.

**When writing or rewriting a Quick Answer, verify every claim against that post's own body
first.** The block summarises the page, so naming a product the page does not actually cover
creates a contradiction Google may extract verbatim. On 2026-08-01 two drafts needed correcting
this way: one named Snapsie (present in the meta description, absent from the body) and one named
Spren in a roundup that never mentions it. Grep the body for each entity you plan to name, and
count the words before committing — the band is 40–60, and a script that refuses to write outside
it is better than counting by eye.

A batch in one run is a lot of surface area for voice drift. After writing, re-read the
**Writing Voice & Style** section of `$blog-post-generator` and audit every post against it.

Apply the approved fixes, and update `seo-tools/TODO_SEO.md` — check off what shipped with the
date and slug, following the format at the top of that file.

## Phase 7 — Verify

```bash
node seo-tools/content-inventory.mjs --check
```

Must exit clean. Then build:

```bash
cd web && npm run build
```

Other sessions share this checkout. If the build fails on files this run did not touch, say so
explicitly and confirm the failure exists without your changes before shipping past it.

For every new or modified post, run strict structured-data and style validation:

```bash
node seo-tools/content-inventory.mjs --check --slug <slug>
rg -n '[—–]' web/content/blog/<slug>.mdx
```

The strict slug check must find valid JSON-LD, the canonical author/publisher contract, matching
frontmatter and Article fields, a correct final breadcrumb, and FAQ schema text that appears in the
visible body. The `rg` command must produce no output; exit status 1 means the file is clean.

October 15 MDX compilation check: an inline `<div><table>...<tbody>` opening followed by
separate `<tr>` lines can pass inventory yet fail compilation with “Expected a closing tag
for `<tbody>` before the end of paragraph.” Keep compact JSX tables on one line as in the
exemplars, or use a fully block-formatted JSX structure. Compile the actual articles in the
production build; JSON-LD parity alone does not validate MDX.

The strict slug check is not a substitute for compiling the frontmatter. A plain YAML scalar that
contains `: ` can pass the inventory check and then fail `generate-blog-grid.mjs` during the
production build with `incomplete explicit mapping pair`. Quote any title, description,
subtitle, or social field that contains a colon, and keep the full build as a mandatory gate.

Confirm every new post receives the approved two or three inbound links from existing posts, with
at least one contextual in-body link and the approved anchor text. Also confirm the new post links
to its named hub or commercial/tool destination. Use `--slug <slug>` to inspect the inbound source
list, then inspect the source passages themselves; a Related Articles link alone does not satisfy
the contextual requirement.

## Phase 8 — Ship

Stage only the files this run touched — never `git add -A`, because other sessions share this
checkout. Commit, push to `main`, and Workers Builds deploys automatically (see `CLAUDE.md`).

Wait for the deploy and confirm each new URL returns 200 before Phase 9. **Submitting a URL that
is not live yet trains the search engines to distrust the feed.**

```bash
curl -o /dev/null -s -w "%{http_code} %{url_effective}\n" https://gainframe.app/blog/<slug>/
```

## Phase 9 — Indexing

**Check the key file before submitting.** IndexNow authenticates by fetching a key file from the
site root, and the script reports its own HTTP status but nothing fails loudly when the key 404s —
submissions just get rejected forever:

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://gainframe.app/99929eeb331db70cd363352a87102acf.txt
# must be 200, and the body must be exactly the 32-char key with no trailing newline
```

The key must live in **`web/public/`** so the Next.js build copies it into `web/out`. A copy also
exists in `docs/` (the legacy Jekyll tree) which is **not** served — on 2026-08-01 that was the
only copy, the URL 404'd, and every submission had been failing with
`403 UserForbiddedToAccessSite` since at least 2026-04-30. Nobody noticed because the script logs
the failure to `scripts/indexnow-log.csv` and exits normally.

```bash
python3 scripts/indexnow-ping.py https://gainframe.app/blog/<slug>/ https://gainframe.app/blog/<other>/
```

**Read the per-engine response, do not assume success.** The script submits to five endpoints and
reports each. `api.indexnow.org` is Microsoft-operated and shares Bing's authorization state, so a
Bing rejection takes out the aggregator too — pinging only the aggregator means Yandex, Seznam and
Naver never hear about the URLs even though they would accept the identical payload.

As of 2026-08-01 the expected result is **3 of 5**: Yandex, Seznam and Naver accept; Bing and the
aggregator return `403 UserForbiddedToAccessSite` pending `gainframe.app` being verified in **Bing
Webmaster Tools** (a manual step requiring account access). If Bing starts accepting, note it in
the audit — it means the verification landed. If an engine that was working starts failing,
that is a regression worth chasing.

That fans out to Bing, Yandex, Seznam, and Naver, and logs to `scripts/indexnow-log.csv`.
**Google does not participate in IndexNow**, and its Indexing API only accepts `JobPosting` and
`BroadcastEvent`, so Google submission is manual: print a paste-ready list of URLs for
Search Console → URL Inspection → Request indexing, and put that same list in the audit file.

The sitemap needs no resubmission — Google recrawls a known sitemap on its own. Only resubmit if
Search Console reports a fetch error.

Then re-run the Phase 1 inspection sweep and report the not-yet-indexed list, split by verdict.
`Crawled - currently not indexed` goes at the top with a proposed content fix. `Discovered` and
`unknown` on URLs younger than 28 days go in a "too new to judge" line with the date each becomes
fair to assess.

## Phase 10 — Record

Write `seo-tools/content-audits/YYYY-MM-DD.md`:

```markdown
# SEO content cycle — YYYY-MM-DD

**Status:** Proposed | Approved (scope) | Shipped
**Mode:** review | auto
**Data through:** YYYY-MM-DD (GSC lag ~2 days) · **Property:** sc-domain:gainframe.app
**DataForSEO calls:** ~N

## Performance
28d vs prior 28d, 90d direction, brand vs non-brand split, honest note on sample size.

## Business outcomes
GA4 organic landing sessions/engagement and PostHog conversion events, kept separate. Current
business priority, target conversion by page type, unavailable sources, and directional samples.

## Cluster health
Cluster table: clicks / delta / impressions / hub position / posts / direction vs last run.

## Market data
Keywords scored this run: volume, KD, intent, yearly trend. Which were killed on intent
mismatch or market decline, and why.

## Live SERP briefs
One brief per final candidate: observed intent and format, ranking URLs, SERP features, recurring
coverage, visual standard, unique GainFrame contribution, and write/fix/hold/kill decision.

## Proposed
The numbered posts and fixes exactly as presented, so a later run can pick up what was skipped.

## Shipped
New posts (slug, keyword, cluster, funnel role, target conversion), exact inbound source/anchor
pairs, commercial or hub destination, and fixes (slug, what changed, why). Empty in a review run.

## Indexing
IndexNow submissions. Paste-ready Google list. Not-yet-indexed, split by verdict.

## Not done / blocked
Anything proposed and declined, plus anything the data could not answer.

## Watch next run
Named queries and URLs with the metric and the date each becomes measurable.
```

Then update:

- `seo-tools/content-audits/strategy.md` — cluster bets, target keywords, live SERP decisions,
  funnel roles, target conversions, comparable-page business evidence, what was tried and what it
  produced, hypotheses ruled out, proposed-but-not-built items, and every post inside a
  measurement window with the date it becomes fair to judge.
- `seo-tools/topical-map.md` — add each shipped post to its cluster and revise that cluster's gap
  line.

In a review run, commit only the audit and strategy files, and say that is all you committed.

---

## Feedback goes back into this file, immediately

When the user corrects the output of a run — the shape of a table, a missing level of detail, an
analysis step that was skipped, a number that was reported the wrong way round — **edit this skill
in the same turn, before answering the question they asked.** Then answer.

The user should never have to give the same note twice. If a correction is worth making once, it
is worth encoding, and a skill that has to be re-taught every run is worse than no skill.

This applies to tool behaviour too. Every quirk discovered at runtime (an inverted sign column, a
response that overflows, an endpoint bound to the wrong property) gets written into the relevant
phase the moment it is found, with the concrete symptom so the next run recognises it.

Corrections recorded this way so far:

| Date | Correction | Where it landed |
|---|---|---|
| 2026-08-01 | Proposed fixes were categories, not executable tasks — the user had to derive the actual slug pairings | Phase 5 §4, with a script that generates the pairings |
| 2026-08-01 | `compare_search_periods` reports deltas with an inverted sign | Phase 1 |
| 2026-08-01 | `ranked_keywords` overflows the tool result at limit 30 | Phase 2b, with a jq/python extractor |
| 2026-08-01 | The SEO Receipts connector reads seoreceipts.com, not this property | Data sources table |
| 2026-08-01 | Cannibalization flagged a *series* as a duplicate; merging would have deleted a page earning 7,645 impressions | Phase 4 §6 — GSC query check now mandatory before any merge |
| 2026-08-01 | Link tooling handled one syntax of three, reporting linked posts as orphans | Phase 4 §7 + `content-inventory.mjs` |
| 2026-08-01 | Draft Quick Answers named apps that were not in the post | Phase 6 — verify every claim against the body first |
| 2026-08-01 | IndexNow had been failing `403` since ~2026-04-30 — key file was only in the legacy `docs/` tree, so the URL 404'd | Phase 9 — check the key returns 200 before submitting, and read the response |
| 2026-08-01 | Pinging only the aggregator let Bing's 403 silently suppress Yandex, Seznam and Naver, which accept the same payload | Phase 9 + `indexnow-ping.py` submits per-engine |
| 2026-08-02 | Proposed a post that already existed (menopause, shipped Jul 9 by a parallel session) because the topical map's gap line was stale | Phase 5 §3 — mechanical per-candidate existence grep before any post enters the proposal table |
| 2026-08-06 | A page omitted from the top-50 page report was reported as zero impressions even though the exhaustive report showed 14 | Phase 1 — exact/exhaustive page pull required before declaring zero |
| 2026-08-07 | The `gsc` MCP server was absent from the session entirely; the run would have stalled at Phase 1 | Data sources table — direct Search Console API fallback via the service account, with key path, scope, and endpoints |
| 2026-08-11 | The cycle could find traffic opportunities without proving their business job, SERP briefs were not persisted, one inbound link could satisfy the gate, structured data was checked mostly for presence, and long dashes were not banned | Phases 0, 1b, 2c, 4–7, 10 and `content-inventory.mjs` |
| 2026-08-11 | The DataForSEO connector was absent from a session even though GA4 and PostHog were available; silently reusing prior market figures would make them look fresh | Data sources table — mark unavailable, never backfill volume/KD from memory, and withhold dependent post proposals |
| 2026-08-11 | A missing DataForSEO connector was recorded as a limitation instead of being diagnosed and repaired first; Codex had no `dataforseo` MCP registration and the skill referenced a stale hashed connector name | Data sources table — official remote MCP URL, OAuth login, fresh-task reload, and registration/authentication checks are now explicit |
| 2026-08-18 | Cursor often has no DataForSEO MCP even when Codex does; stalling or backfilling would fake freshness | Data sources table — Cursor catalog check, withhold volume-dependent posts, keep GSC fallback |
| 2026-08-23 | DataForSEO was registered but OAuth had expired; login repaired it, while the current task catalog still could not hot-load the newly available tools | Data sources table — exact `Auth: Not logged in` symptom, `codex mcp login dataforseo`, and fresh-task/subprocess continuation |
| 2026-08-18 | A sitewide store-click spike was almost credited to an Aug 17 tool card; path+referrer showed homepage Reddit/direct | Phase 1b item 6 |
| 2026-08-18 | Rate-my-body sibling trending GO until query×page showed the tool already taking AI variants, and the blog CTAd the wrong tool | Phase 5 §3 sibling/tool split + commercial-bridge check |
| 2026-08-18 | On-disk GA4 TSVs used a 21d window next to GSC 28d | Data sources GA4 row |
| 2026-08-29 | GA4 MCP tools were absent, the on-disk summary retained a misleading `ga4_recent_21d` key for a 28-day range, and the documented GSC fallback interpreter no longer matched the installed dependency | Data sources GSC and GA4 rows — exact pipx interpreter plus direct GA4 Data API fallback and stamped-window rule |
| 2026-08-30 | The strict slug validator passed an unquoted colon in a plain frontmatter description; `generate-blog-grid.mjs` then rejected it as an incomplete YAML mapping pair | Phase 7 — quote colon-bearing frontmatter strings and retain the full build gate |
| 2026-09-02 | `google_competitors_domain` advertised `order_by`, but the live remote MCP rejected the field with error 40501 | Phase 2d — omit `order_by` and use default relevance order |
| 2026-09-02 | `google_domain_intersection` advertised `filters`, but the live remote MCP rejected the field with error 40501 | Phase 2d — omit `filters` and narrow volume/rank locally |
| 2026-12-02 | A retarget was proposed on volume and difficulty with its mandatory live SERP brief deferred to execution; the brief then killed it (six of nine results were marketplace city pages) | Phase 5 §4 — SERP-dependent fixes carry the brief at proposal time |
| 2026-12-02 | Three of six proposed fixes dissolved on verification, each inferred from a metric without checking the mechanism | Phase 5 §4 — verify the mechanism before proposing a page-level defect |
| 2026-12-02 | A PostHog event series dropping to exactly zero was read as a website regression; GA4, fed by the same `track()` call, showed every event arriving normally | Data sources — cross-check GA4 before diagnosing a PostHog gap as a site bug |
| 2026-12-02 | A browser probe used an attribute absent without an assignment plus CSS-module class guesses, and a `scrollTo` issued before layout clamped to 0, together producing a false "no CTA renders" finding | Data sources — probe `[data-blog-cta-slug]` after an explicit wait and assert `window.scrollY` |

## Guardrails

- **Review mode writes no content.** No post, no `TODO_SEO.md` edit, no commit, no deploy, no
  IndexNow call until the user approves. The proposal is the deliverable.
- **Approval is scoped and single-use.** It covers the numbered items named, this run only.
- **Never call the SEO Receipts connector for this site.** It reads seoreceipts.com.
- **Read-only against Search Console.** This skill measures; it never submits or deletes a sitemap.
- **Never re-edit a page's metadata inside its 7–10 day window**, or judge a new post's position
  inside 28 days, without saying so and why.
- **Confirm indexing before recommending more content.** More posts do not fix a crawl backlog.
- **Never blend metrics.** GSC clicks are not GA4 sessions are not PostHog events. Brand queries
  are not organic SEO wins.
- **Every proposal has a business job.** Traffic volume without a funnel role, target conversion,
  or deliberate non-conversion purpose is vanity traffic and does not enter the table.
- **Every final candidate has a saved live SERP brief.** A provider label or remembered SERP is
  not enough.
- **Every new SEO post launches with the approved inbound-link contract.** Links improve discovery
  and understanding; never promise that they guarantee indexing.
- **Reader-visible copy contains no en or em dashes.** Treat this as a deterministic style check.
- **New or modified posts pass strict structured-data validation.** Do not waive malformed or
  drifting schema because older posts contain legacy markup.
- **Never state a search volume, difficulty, or third-party statistic from memory.** It comes from
  DataForSEO or the iTunes API at run time, or it gets hedged explicitly.
- **Never claim causation.** A post published and a position that improved are two facts.
- **Never propose programmatic SEO.** Deferred by owner decision.
- **Propose fewer items rather than padding to ten.** The count is a ceiling, not a quota.
- **When a phase yields nothing, say so.** An empty finding is data. A fabricated one compounds
  across every future run, because the next run reads this one as ground truth.
