# நெடுநல்வாடை (Nedunalvadai) — நக்கீரர் · 12th Std Tamil Memory Poem

A 1920×1080, 30 fps Remotion (React + TypeScript) lyric video. It is synced to
`public/12th Std (Unit 2 - High Search).mp3` (80 s).

| Time | Scene |
|---|---|
| 0:00–0:26 | **Intro**: palm-leaf manuscript (ஓலைச்சுவடி) between two Kuthuvilakku lamps, title card, then the monsoon rolls in |
| 0:26–0:43 | **Lines 1–4**: clouds circle the peak clockwise (வலனேர்பு வளைஇ), fresh rain pours on line 2, floodwater rises on line 3, herders with crook staffs lead the herd uphill |
| 0:43–0:52 | **Lines 5–8**: herders in dripping kanthal garlands huddle around the fire holding fire-brands, shivering and chattering in the cold |
| 0:52–1:20 | **Fast recall + revision recap**: all 8 lines snap onto a golden manuscript card. A "Loop & Memorize" badge appears, and the lines glow as they are sung again |

## Commands

```bash
npm install
npm run dev        # Remotion Studio: scrub, preview and tweak timings live
npm run build      # renders out/nedunalvadai-1080p.mp4
```

## Adjusting the lyric sync

All timings are in **`src/lyrics.ts`**, in seconds:

- `LYRICS[].start / end`: when each line turns gold in the karaoke card
- `SCENES`: scene boundaries (the scenes cross-fade over `SCENE_FADE`)
- `RECALL_DROP`: when the 8 lines drop onto the recap card, and how far apart
- `RECAP_CUES`: lines the singer repeats during the recap (they glow on the card)
- `RECAP_SWEEP`: the closing line-by-line memorisation sweep

The starting values come from word onsets that speech recognition measured on the track.

## Fonts

Noto Serif Tamil and Plus Jakarta Sans (Google Fonts, OFL) are bundled in
`public/fonts`, so renders also work offline.
