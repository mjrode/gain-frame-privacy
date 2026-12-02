---
name: tiktok
description: "Create saveable GainFrame workout-tip carousels with the original lean-athletic comic mascot, useful training examples, and a relevant GainFrame app plug in every post. Includes built-in image generation, captions, gallery assets and iCloud drafts. For plush Gary, use the separate tiktok-gainframe-plush skill."
---

# GainFrame TikTok Creator

Create complete posts: copy, finished artwork, captions, gallery assets and phone drafts.

**Default restored October 27, 2026:** the user wants the original lean-athletic comic GainFrame Guy, more frequent app promotion, and workout advice people will save and use. This supersedes the September 24 plush default.

## Select the workflow

- Default, `style=comic`, `style=legacy-comic`, “old mascot,” or “old comic style”: read [legacy-comic-workflow.md](references/legacy-comic-workflow.md). Its filename is historical; this is the current default workflow.
- Explicit `style=plush` or a plush Gary request: use the separate [tiktok-gainframe-plush](../tiktok-gainframe-plush/SKILL.md) skill. Never blend the two head designs.
- Standalone memes or batches of jokes: follow [tiktok-meme](../tiktok-meme/SKILL.md). Do not force an educational carousel onto a meme.
- Integration announcements use the current comic mascot unless another style is explicitly requested. Verify release status and actual behavior.

## Default character

Read `docs/assets/gainframe-guy/illustrations/STYLE_GUIDE.md` and inspect the lean-athletic reference, badge/face reference and numbered master. Supply absolute local reference paths to every generation, with clear reference roles.

Use the open scan-frame head: four disconnected L corners with white/open interior; three black corners and a red lower-right corner, asymmetric eyes and attached sweeping S curve. Strong lean-athletic charcoal body, restrained two-tone cel shading, olive shorts, taupe trainers. Crisp comic linework, mostly white background and small pale color washes. No filled cushion head, plush texture, huge bodybuilder proportions or old dominant red brush streak.

## Saveable workout content

Check `web/lib/comics-manifest.mjs`, `docs/assets/tiktok/comic/POST_LOG.md` and recent batches for duplicate angles.

Prefer a concrete gym decision or reference over general reminders: exercise setup checklists, substitution maps, realistic session templates, progression examples, rep-quality cues, or troubleshooting trees. Make the hook specific and deliver its promise.

Every educational carousel must include:
- A clear use case: what the reader can do differently in their next workout.
- Five numbered value slides; “Top N” must deliver exactly N promised items.
- At least one useful screenshot-ready checklist, worked example, comparison, or compact reference table within those value slides.
- At least one accurately drawn action scene and a comparison when it teaches a meaningful distinction.
- A final action the reader can use, not a generic motivation slogan.

State example sets, reps and schedules as examples, not universal optimal prescriptions. Explain important conditions in plain language. Verify substantive health/training claims against current primary sources. Keep citations in `spec.md`, never `content.md`. Do not promise guaranteed gains, diagnose problems from photos or imply a visual muscle score measures activation or growth.

Before generation, write the title/subtitle/scene table and source notes. An authorized batch includes routine topic, copy and artwork choices; proceed without extra approval checkpoints unless requested.

## GainFrame in every educational post

Default structure: **cover + five numbered value slides + one additional GainFrame promo = seven slides**. Never replace a promised tip with an ad.

- Tie the final app slide directly to the lesson: the training is the action; GainFrame helps the user review visual progress or another verified relevant feature.
- Use a specific benefit and a short clear CTA such as “Track your progress in GainFrame” or “Compare your check-ins in GainFrame.”
- Include a natural GainFrame benefit/CTA in each caption. Keep the caption one casual line, one blank line, and exactly five relevant hashtags.
- An app mention within a value slide is optional and must help that slide's lesson. Do not add repetitive advertising to every tip.
- Verify features from current product sources and screenshots. Hevy imports are not native workout logging. Do not invent workout plans, automatic load recommendations, exercise-form analysis, clinical measurements or guaranteed outcomes.
- Use real current screenshot references when showing UI. Keep actual data/text faithful; inspect the output. Do not present sample transformations as guaranteed results or the outcome of the featured routine.
- The comic promo uses one large portrait phone held by one charcoal comic hand, a short lesson-linked headline, and a small GainFrame mark outside the screen. No full body or huge bicep. Follow the detailed comic workflow.
- If no truthful feature connection exists, improve the topic/bridge before generating the promo.
- **This applies to the myth-bust / "sound-fake" lane built with `docs/assets/tiktok/comic/_pipeline/build.py` too** (cover + 4 tips). Every spec in that lane must have a `plug` block (screenshot from `docs/app-screenshots/1.21/`, never `ai-coach.png`); `build.py` refuses a post without one. In Nov 2026 the two best organic comics ("strength tips that sound illegal", "fat loss backwards", 2.9K–3.9K views) shipped with `"plug": null`, so the top-reach posts promoted nothing. (User correction, 2026-12-02.)
- Order matters for reach: lead the hook and the caption's first words with the myth or lift, then the GainFrame mention (e.g. `ate 6 meals a day for a year. tracking protein in gainframe mattered more`). Captions that open with "Save this… in GainFrame" got 38–371 views versus 700–3,900 for hook-first ones.

## Generate and review

Use the built-in `image_gen` tool for every finished image and its typography. No silent API/CLI or alternate-provider fallback. Generate one slide at a time within each carousel and inspect before continuing. Independent carousels may be produced in parallel.

Target 4:5 at1080×1350, verify actual returned dimensions, and preserve originals. Prefer cover headline starting around18–20% of canvas height, ending by38%, inside the central60–70% width; shorten copy before shrinking it. Confirm the complete headline survives a center square crop.

Check exact wording, spelling, face marks, open head, limb counts, grips, equipment mechanics, exercise/copy agreement, chart arithmetic, real app UI and crop safety. Repair meaningful defects through image generation. Save exact prompts separately from captions.

## Save, gallery and phone delivery

Read [draft-delivery.md](references/draft-delivery.md). Preserve earlier batches and user edits.

Completed posts live in `docs/assets/tiktok/comic/<slug>/`: `slide-0-cover.png`, `slide-1.png` through `slide-5.png`, additional promo `slide-6.png`, and `content.md`. Keep sources/production notes in `spec.md` or `prompts.json`.

- Append date, title, slug, seven-slide count, GainFrame mention, style and Done status to `POST_LOG.md`.
- Add entries at the top of `web/lib/comics-manifest.mjs` with `ext: "webp"` and `slideCount: 7` so the gallery includes the final app slide.
- Populate `web/lib/comics-transcripts.json` from visually verified rendered text, including labels and the promo.
- Run `npm run prebuild` from `web/`; never hand-edit the generated served manifest.
- Copy finished PNGs and captions into `~/Library/Mobile Documents/com~apple~CloudDocs/TikTok-Drafts/<slug>/`, compare hashes, and check remote sync separately.
- Keep assets, manifest and transcripts together in any later authorized commit. Do not commit, push, deploy, schedule or post unless requested.

Explicit experiments stay under `_drafts/<dated-batch>/` unless approved as completed gallery posts. Finish with completed count, preview link, phone location and honest upload status.
