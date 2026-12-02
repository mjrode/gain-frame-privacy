# Build spec — in-body CTA for `/body-fat/*` (variant B, "name the number")

Status: **spec only, nothing built.** Companion to
`2026-12-02-page-cta-review.md`. Mockups: https://claude.ai/artifact/B5oNDv1BVFBJjJi48e4Gs5

## Why this page group

3,584 unique visitors and 1,648 GSC organic clicks in 28 days (Nov 2–29), and **zero**
App Store clicks. The only App Store link on the page today is the shared `BlogNav`
"Get the app" button, which converts at 0.08% site-wide and produced nothing here. The
template change hits all 14 pages at once, and a group starting from exactly zero is the
cleanest place to learn whether the in-body pattern transfers off the tools.

## The frame this copies

Ranked, from this site's own data over the same window:

| Frame | Live example | Rate |
|---|---|---|
| You are blocked right now | physique-rater limit gate | 188/2,781 = **6.76%** (8.47% on that tool) |
| Your number is incomplete | body-visualizer — "See your body breakdown. Body fat + muscle in the app." | **7.18%** |
| Do this again, more often | physique-rater result — "{score} is a snapshot. Score every check-in." | 5.22% |

A `/body-fat/` reader has no number of their own yet, so the gap is one step back: the
reference photo they are looking at cannot tell them where *they* sit.

## Copy

Interpolated per page from `lib/body-fat-gallery.ts` (`percent`, `gender`). Shown for
`15-percent-body-fat-male`:

| Slot | Text |
|---|---|
| Eyebrow | Where do you actually sit? |
| Headline | **{percent}% looks different on different bodies.** |
| Body | Lighting, pump and frame all change what a percentage looks like in a photo. GainFrame reads your own photo for body fat and muscle, area by area. |
| Button | Analyze my photo → |
| Desktop body | Scan with your iPhone to read your own photo for body fat and muscle, area by area. |
| Fine print | Free on iPhone · Full analysis with Pro |

No gender fork in v1 — the sentence reads correctly for both. Keep it that way so there is
one variant to judge.

**Do not ship a prevalence statistic.** An earlier draft used "Most men guess their body fat
5 points too low." There is no source for it. The copy above makes the same argument from a
claim that is plainly true.

## Placement

In `web/app/body-fat/[slug]/page.tsx`, insert **after** the `Where {percent}% sits on the
scale` section (currently ~line 195) and **before** `How to check your own body fat
percentage` (~line 198).

By that point the page has delivered what the visitor came for — what the percentage looks
like, and where it sits — and the next question is *where am I*. The existing three tool
links stay where they are, directly below, as the softer option for people who want to
measure before installing. Do not move them in this change; leaving them put keeps the
experiment to one variable.

## Implementation

Use the existing `components/PlatformDownloadLink.tsx` inside a styled card. It already
handles the iOS / Android / desktop fork (desktop gets a QR, Android gets
`androidLabel`), which matters because **20% of Store clickers site-wide are not on iOS**
and cannot install.

```
source              "body_fat_page"
content             "bodyfat_inline_v1"
campaign            "web-bodyfat-inline"
customProductPageId ANALYSIS_APP_STORE_PAGE.id   // lib/site.ts
androidLabel        "Try the free web tool"
```

**On the product page id.** Use `ANALYSIS_APP_STORE_PAGE` (`lib/site.ts`), whose creative is
photo body-fat analysis — it matches what this CTA promises, so the store page continues the
same sentence. Do **not** use `SEO_PHYSIQUE_TOOLS_CPP.id`: the comment on that constant says
it must not be passed until Apple approves it and the public destination is verified, and as
of the last note in that file it was still `PREPARE_FOR_SUBMISSION`. Re-check before
shipping rather than trusting this line.

Styling: match the tool result card rather than the blog card — `--acid: #dcff45` button on
near-white, ink `#20221b`, the same radius the tool cards use. The blog card styling is
associated with the 1.00% surface; the tool card styling with the 6.51% one.

## Tracking

Nothing custom needed. `PlatformDownloadLink` fires `web_download_clicked`, and the
site-wide delegated listener in `components/AppStoreClickTracker.tsx` fires
`outbound_app_store_click` with `cta_content = "bodyfat_inline_v1"`. That makes the new
surface show up as its own row in the same analysis that produced the review, with
`$pathname` giving the per-page split for free.

Render the card **immediately**, not behind an activation gate. `/tools/body-fat-visualizer`
gates its card on `tool_completed` and that is exactly why its 2.36% cannot be interpreted —
the denominator is unknowable while `web_tool_completed` is dropped by the "GainFrame volume
policy" transformation. Do not repeat that here.

## Measurement

**Ship to all 14 pages. Do not A/B test this one.** The baseline is exactly zero, so any
non-zero result is unambiguous, and a 50/50 split would halve an already small sample to buy
a comparison against a known constant. Reserve the experiment slots for changes where the
control is non-zero.

- **Decision point:** 14 days after deploy (~1,790 visitors at current run-rate).
- **Expected:** ~0.8%, the rate of the blog `body-fat` intent card, ≈ 14 clickers in that
  window, ≈ 28 per 28 days.
- **Success:** ≥ 0.5%. Below the blog card but decisively above zero, and enough to justify
  rolling the pattern to the 59 blog pages that currently carry a card.
- **Failure:** < 0.2% after 14 days. That would say the pattern does not transfer to
  informational pages and the article audience needs routing into a tool instead, not a
  better pitch — i.e. fall back to variant A.
- **Guardrail:** watch clicks on the three existing tool links below. If the card simply
  moves clicks off them rather than adding any, net gain is zero and the result is a wash.

## What this is worth, and what it is not

~+30 clickers per 28 days, roughly 1% on site-wide Store clicks. It is **not** the biggest
item on the list — porting the Analysis CTA to `/tools/physique-rater` and the other
under-performing tools is worth ~+350. This one earns its place because it is a template
change across 14 pages, it is cheap, and it is the cleanest available test of whether the
in-body pattern works away from the tools. Treat it as an experiment that happens to pay for
itself, not as the growth lever.

## As built (Dec 2)

Shipped in `web/app/body-fat/[slug]/BodyFatInlineCta.tsx`, rendered from
`web/app/body-fat/[slug]/page.tsx` at the specced position on all 14 pages. Verified in a
local production build: the anchor resolves to the AppsFlyer OneLink carrying
`af_ad=bodyfat_inline_v1`, `ct=web-bodyfat-inline`, `af_ios_store_cpp=3f5f18c6-…` (the
approved page) and `af_siteid=/body-fat/<slug>/`.

Two deviations from the copy table above, both deliberate:

1. **No desktop-specific body copy.** The spec listed a separate desktop sentence. Dropped:
   `PlatformDownloadLink` sends desktop to the same App Store page it sends iOS to, and the
   7.18% card carries one body for every platform. One variant is easier to judge.
2. **The fine print is platform-aware.** As specced, Android read "Try the free web tool"
   under "Free on iPhone · Full analysis with Pro" — a button and a caption that contradict
   each other, seen on the first screenshot. Android now reads "Free in your browser · Full
   analysis in the app"; every other platform, including the pre-hydration render, keeps the
   iPhone line.

**On the frame this copies.** Corrected the same day: the 7.18% surface is the plainer
"See your body breakdown. / Body fat + muscle in the app." The BMI-interpolated version is
the `inline` arm of `visualizer_inline_result_v1`, started Dec 2, with no data. This card
borrows the challenger's shape, not a proven one. That does not change the expected value
— it was anchored to the blog card's ~0.8%, never to 7.18% — but it does mean this card and
`visualizer_inline_result_v1` are testing the same idea on two surfaces at once. If both
land, the personalised frame is real; if the visualizer arm loses and this one wins, the
win is in having any in-body card at all.

**Known defect, not fixed here.** `PlatformDownloadLink`'s Android branch always routes to
`/tools/body-fat-from-photo/`, so `VisualizerInlineCta`'s `androidLabel` of "Email me the
iPhone link" promises an email capture Android users do not get. Pre-existing and on a
surface this change was told to leave alone. Worth a separate fix.
