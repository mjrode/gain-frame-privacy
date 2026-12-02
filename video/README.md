# GainFrame short-form videos (Remotion)

Vertical 1080x1920 TikTok / Reels / Shorts videos built from Mike's real check-in photos and app screen recordings.

## Compositions

| Id | File | What it is |
|---|---|---|
| `Excuse` | `src/Excuse.tsx` | Out-of-shape photo + excuse, "EXCUSE #2,423" on the lean photo, then body fat 22% → 13% on the Compare screen |
| `Excuse-<Id>` | `src/ExcuseSeries.tsx` | More episodes of the same format; add one to `EPISODES` |
| `StoryCoach` | `src/StoryCoach.tsx` | Heaviest photo → real Deep Dive → coach advice (quoted word for word) → 18 months of check-ins → payoff |
| `StoryCarousel` | `src/StoryCarousel.tsx` | 8-slide photo carousel, rendered as stills with `--props='{"slide":N}'` |
| `StitchCut` | `src/StitchCut.tsx` | "Cut 25 lbs, kept the muscle" stats reply, made to be stitched onto a myth video |
| `BeforeAfter` | `src/BeforeAfter.tsx` | Full-screen before/after wipe, then the score counter. Also exports shared helpers |
| `CoachVerdict` | `src/CoachVerdict.tsx` | Older Deep Dive verdict cards. Kept for its `Caption` and `VerdictCard` components |
| `SliderLoop` | `src/SliderLoop.tsx` | First pipeline test. Not for posting |

## Media (not in git)

`public/rec`, `public/img` and `public/audio` are git-ignored because they hold personal photos and large recordings. They come from:

- `public/rec/*.mp4`: screen recordings in `../tiktok-media/`, converted with `ffmpeg -vf "fps=30,scale=1080:-2" -c:v libx264 -crf 18 -an`
- `public/img/`: check-in photos from `../../gain-frame/outputs/real-footage-video-2026-11-24/source/assets/` plus crops of those recordings
- `public/audio/chilltrap-140.m4a`: the synthesized placeholder music bed from `../../gain-frame/outputs/real-footage-video-2026-11-24/music/tracks/`

Never use the Dec 17 2023 bathroom photo or the Dec 2 2026 front locker-room check-in.

## Commands

```console
npm i
npm run dev                                   # Remotion Studio
npx remotion render <Id> out/<name>.mp4       # render a video
npx remotion still StoryCarousel out/carousel/1.png --props='{"slide":1}'
npm run lint                                  # eslint + tsc
```

Remotion's agent skills live in `.agents/skills/` (linked from `.claude/skills/`).

`bookings.json` logs every Postiz post booked from this folder.
