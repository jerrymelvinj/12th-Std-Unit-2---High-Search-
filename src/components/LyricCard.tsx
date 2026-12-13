import React from "react";
import { AbsoluteFill } from "remotion";
import { LYRICS, SCENES, currentOrLastIndex } from "../lyrics";
import { GOLD, sansFont, tamilFont } from "../fonts";
import { clamp, ramp } from "../util";

/** Split Tamil text into words and light them progressively (karaoke). */
const KaraokeLine: React.FC<{ text: string; progress: number }> = ({ text, progress }) => {
  const words = text.split(" ");
  const total = words.reduce((s, w) => s + w.length, 0);
  let acc = 0;
  return (
    <span>
      {words.map((w, i) => {
        const a = acc / total;
        acc += w.length;
        const b = acc / total;
        const k = clamp((progress - a) / (b - a));
        const lit = k > 0;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              marginRight: i < words.length - 1 ? "0.32em" : 0,
              color: lit ? GOLD : "rgba(255, 240, 210, 0.92)",
              textShadow: lit
                ? `0 0 ${14 + 18 * k}px rgba(255, 190, 80, ${0.35 + 0.35 * k}), 0 2px 4px rgba(0,0,0,0.6)`
                : "0 2px 4px rgba(0,0,0,0.6)",
              transform: `translateY(${-3 * Math.sin(Math.PI * k)}px)`,
            }}
          >
            {w}
          </span>
        );
      })}
    </span>
  );
};

export const LyricCard: React.FC<{ t: number }> = ({ t }) => {
  const showFrom = LYRICS[0].start - 0.9;
  const showTo = SCENES.recap.start;
  if (t < showFrom - 0.5 || t > showTo + 0.6) return null;

  const cardIn = ramp(t, showFrom, showFrom + 0.7) * (1 - ramp(t, showTo - 0.2, showTo + 0.5));
  const idx = Math.max(0, currentOrLastIndex(t));
  const line = LYRICS[idx];
  const next = LYRICS[idx + 1];
  const started = t >= line.start;
  // karaoke fills over ~92% of the line window, leaving a short hold
  const progress = started ? clamp((t - line.start) / ((line.end - line.start) * 0.92)) : 0;
  const swap = ramp(t, line.start - 0.05, line.start + 0.3); // per-line entrance

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", pointerEvents: "none" }}>
      <div
        style={{
          marginBottom: 58,
          width: 1480,
          padding: "26px 56px 28px",
          borderRadius: 30,
          background: "linear-gradient(180deg, rgba(14,16,28,0.62), rgba(8,9,16,0.74))",
          border: "1.5px solid rgba(255, 209, 102, 0.28)",
          boxShadow: "0 24px 70px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.08)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          opacity: cardIn,
          transform: `translateY(${(1 - cardIn) * 40}px)`,
          textAlign: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -19,
            left: "50%",
            transform: "translateX(-50%)",
            fontFamily: sansFont,
            fontWeight: 700,
            fontSize: 20,
            letterSpacing: 3,
            color: "#1b1206",
            background: GOLD,
            padding: "6px 18px",
            borderRadius: 999,
            boxShadow: "0 6px 18px rgba(255,190,80,0.35)",
          }}
        >
          வரி {line.id} / {LYRICS.length} · LINE {line.id}
        </div>
        <div
          style={{
            fontFamily: tamilFont,
            fontWeight: 800,
            fontSize: 50,
            lineHeight: 1.45,
            whiteSpace: "nowrap",
            opacity: 0.35 + 0.65 * swap,
            transform: `translateY(${(1 - swap) * 18}px)`,
          }}
        >
          <KaraokeLine text={line.tamil} progress={progress} />
        </div>
        <div
          style={{
            fontFamily: tamilFont,
            fontWeight: 500,
            fontSize: 30,
            lineHeight: 1.45,
            whiteSpace: "nowrap",
            marginTop: 4,
            color: "rgba(255, 236, 200, 0.42)",
            minHeight: 45,
          }}
        >
          {next ? next.tamil : "· · ·"}
        </div>
        <div
          style={{
            marginTop: 12,
            paddingTop: 12,
            borderTop: "1px solid rgba(255,255,255,0.12)",
            fontFamily: sansFont,
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: 27,
            color: "rgba(226, 236, 255, 0.9)",
            opacity: swap,
          }}
        >
          {line.english}
        </div>
      </div>
    </AbsoluteFill>
  );
};
