/**
 * நெடுநல்வாடை (Nedunalvadai) — நக்கீரர்
 * ------------------------------------------------------------------
 * ALL timing for the video lives in this file (seconds, from the start of
 * `public/12th Std (Unit 2 - High Search).mp3`).
 *
 * How to fine-tune:
 *   1. `npm run dev` → open the "Nedunalvadai" composition.
 *   2. Scrub to where a line is actually sung; read the time in the Studio
 *      timeline (or frame ÷ 30).
 *   3. Edit `start` / `end` below and save — Studio hot-reloads instantly.
 *
 * The initial values were measured from the track with speech recognition
 * (word onsets), then rounded to a frame-friendly tenth of a second.
 */

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const AUDIO_FILE = "12th Std (Unit 2 - High Search).mp3";
export const AUDIO_DURATION_SEC = 80.04;
export const DURATION_IN_FRAMES = Math.ceil(AUDIO_DURATION_SEC * FPS);

export type LyricLine = {
  /** 1-based line number used on screen */
  id: number;
  tamil: string;
  english: string;
  /** seconds — when the line becomes active (gold) */
  start: number;
  /** seconds — when the line stops being active */
  end: number;
};

export const LYRICS: LyricLine[] = [
  {
    id: 1,
    tamil: "வையகம் பனிப்ப வலனேர்பு வளைஇப்",
    english:
      "As the earth grew cold, dark clouds rose rightward encircling the peaks,",
    start: 26.9,
    end: 31.3,
  },
  {
    id: 2,
    tamil: "பொய்யா வானம் புதுப்பெயல் பொழிந்தென",
    english: "and the unfailing sky poured down fresh monsoon rains;",
    start: 31.4,
    end: 34.7,
  },
  {
    id: 3,
    tamil: "ஆர்கலி முனைஇய கொடுங்கோல் கோவலர்",
    english: "disliking the floodwaters, herders holding curved staffs",
    start: 34.8,
    end: 39.5,
  },
  {
    id: 4,
    tamil: "ஏறுடை இனநிரை வேறுபுலம் பரப்பிப்",
    english: "guided their herds of bulls and cattle to higher pastures;",
    start: 39.6,
    end: 43.6,
  },
  {
    id: 5,
    tamil: "புலம்பெயர் புலம்பொடு கலங்கிக் கோடல்",
    english:
      "grieved by leaving their familiar homes, their long-petaled Kanthal garlands",
    start: 43.7,
    end: 45.8,
  },
  {
    id: 6,
    tamil: "நீடுஇதழ்க் கண்ணி நீர் அலைக் கலாவ",
    english: "drenched and swaying in the wind-driven rain;",
    start: 45.85,
    end: 47.85,
  },
  {
    id: 7,
    tamil: "மெய்க்கொள் பெரும்பனி நலிய பலருடன்",
    english: "as intense winter cold pierced their bodies, huddled together,",
    start: 47.9,
    end: 49.9,
  },
  {
    id: 8,
    tamil: "கைக்கொள் கொள்ளியர் கவுள்புடையூஉ நடுங்க",
    english:
      "holding glowing fire-brands in hand, they shivered with chattering jaws.",
    start: 49.95,
    end: 52.6,
  },
];

/**
 * Scene boundaries (seconds). Neighbouring scenes cross-fade over
 * `SCENE_FADE` seconds centred on each boundary.
 */
export const SCENES = {
  intro: { start: 0, end: 26.4 },
  monsoon: { start: 26.4, end: 43.5 }, // lines 1–4
  campfire: { start: 43.5, end: 52.7 }, // lines 5–8
  recap: { start: 52.7, end: AUDIO_DURATION_SEC }, // fast recall + revision
} as const;

export const SCENE_FADE = 0.8;

/** Fast-recall drop: the 8 lines slam onto the golden card one by one. */
export const RECALL_DROP = { start: 52.9, interval: 0.42 };

/**
 * Lines the singer repeats during the recap. Each one glows gold on the
 * revision card while it is sung. After the last cue, the card keeps
 * cycling through all 8 lines (`RECAP_SWEEP`) to drill the order.
 */
export const RECAP_CUES: { line: number; start: number; end: number }[] = [
  { line: 1, start: 61.9, end: 66.2 },
  { line: 2, start: 66.3, end: 69.7 },
  { line: 8, start: 69.8, end: 73.2 },
];

export const RECAP_SWEEP = { start: 73.4, perLine: 0.75 };

/** Lyrics helpers */
export const activeLineIndex = (t: number): number =>
  LYRICS.findIndex((l) => t >= l.start && t < l.end);

/** The most recent line that has started (keeps the card stable in gaps). */
export const currentOrLastIndex = (t: number): number => {
  let idx = -1;
  LYRICS.forEach((l, i) => {
    if (t >= l.start) idx = i;
  });
  return idx;
};
