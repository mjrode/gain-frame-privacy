# December 8, 2026 execution receipt

Approved by the owner on December 8 ("Fixes 1-3") from the [December 8 audit](2026-12-08.md).
Scope was F1, F2 and F3 only. No new posts.

## Release

- Commit `bb84db59` pushed to `main` (fast-forward from `5a2e471c`).
- Workers Builds deployed it. Both URLs served the new content and returned 200 by
  **2026-12-09T03:05:25Z** (about five minutes after the push). Use that as the release time
  for every measurement window below.
- The live JS bundle carries `desktop_tool_handoff_v4` (chunk `0e8qxeif5w.8-.js`).

## F1: Hume Body Pod review refreshed for Pod 2.0

`/blog/hume-body-pod-review/`, URL unchanged.

- Title and description name Pod 2.0. dateModified 2026-12-08.
- New Quick Answer (55 words) covering both models.
- New sections: what changed in Pod 2.0 (comparison table), cost, Hume Plus, DEXA accuracy,
  visceral fat, and whether it is worth it.
- FAQ and FAQPage schema now answer the four PAA questions (cost, subscription, vs DEXA,
  visceral fat), plus "is it worth it". Body text matches the schema text.
- Contextual link to `/blog/best-hume-body-pod-alternatives/` in the "worth it" section; it
  also stays in Related.
- Facts checked on humehealth.com/pages/hume-pod-2-0-pdp3 on Dec 8: Pod 2.0 at $320 list and
  $249 holiday price (a $224 price with a 30% discount was also shown), original Pod from
  $229, Hume Plus $9.99 a month, no subscription needed for core readings, visceral fat
  listed, 45-day returns, 1-year defect replacement, $46 10-year warranty add-on. Hume's
  three DEXA figures (99%, ±2%, ±3%, one Socotech study) are quoted as unreconciled
  manufacturer claims. Hume Plus was $14.99 a month in October; the page says so.

## F2: abs timeline refreshed

`/blog/how-long-to-see-abs/`.

- Quick Answer rewritten (52 words) to give months by starting body fat (15%, 18%, 22%)
  from the post's own table math.
- Table gains a 15% row. New H2 "Can you get abs in 2 or 3 months?".
- Two female renders added (27% and 18%, age 30s, from the visualizer source set) with
  `post-render-figure` captions. The three male renders were already there.
- The six-pack timeline link above the fold now reads "run your own timeline".
- The legacy "free tier covers 25 photos lifetime" line was replaced with the current public
  offer wording.
- dateModified 2026-12-08.

## F3: desktop blog CTA tool handoff test

Phase `desktop_tool_handoff_v4_stable_assignment` under `blog_contextual_cta_v1`. Desktop is
randomized 50/50 between `sticky_control` and `tool_handoff_inline`. iOS (editorial inline)
and Android (saved v2 assignment) are unchanged and keep the v3 phase label. Pre-registration
is in `web/docs/blog-cta-experiment.md`.

- **Read date:** 14 full days from the release time above, so the first eligible read
  covers 2026-12-09 through 2026-12-22 (read on or after Dec 23).
- Verified locally on the built site: the forced challenger renders inline with the
  editorial layout, links to `/tools/body-fat-from-photo/` on a body-fat article, carries
  the v4 phase, hides the legacy CTA, and its click stores article assistance with
  `placement=blog_cta`, `rollout=blog_cta_tool_v1`.
- Tests: 36 passing across `blog-cta-experiment`, `blog-cta`, `article-assistance`,
  `download-cta-context` and `blog-sticky-trigger`. One existing assertion changed: desktop
  with random 1 now gets `tool_handoff_inline` instead of the v3 fixed sticky.

## Checks

- `content-inventory.mjs --check --slug` passes strict launch checks for both posts.
- No en or em dashes in either post.
- `npm run build` passed. (The first attempt failed on a full disk; the owner approved
  deleting the main checkout's git-ignored `web/out` and `web/.next`.)

## Indexing

- IndexNow key file returns 200. Ping: 3 of 5 accepted (Yandex, Seznam, Naver). Bing and the
  IndexNow aggregator return 403 `UserForbiddedToAccessSite`, as in earlier runs.
- Request indexing by hand in GSC URL Inspection:
  - https://gainframe.app/blog/hume-body-pod-review/
  - https://gainframe.app/blog/how-long-to-see-abs/

## Measurement windows

- No title or meta changes to either post before ~Dec 18.
- Hume review: compare position and clicks for `hume pod review` / `hume pod 2.0 review`
  (page at 9.2 before) from Dec 16.
- Abs post: position before the January peak (page at 9.9 before); check ~Dec 22.
- F3: read Dec 23. Visualizer `visualizer_inline_result_v1` keeps its Dec 16 gate; read it
  split by blog CTA arm.
