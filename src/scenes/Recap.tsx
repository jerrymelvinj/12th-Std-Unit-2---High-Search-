import React from "react";
import { AbsoluteFill, random } from "remotion";
import { FlameDefs, Kuthuvilakku } from "../components/Lamp";
import { GOLD, sansFont, tamilFont } from "../fonts";
import { AUDIO_DURATION_SEC, LYRICS, RECALL_DROP, RECAP_CUES, RECAP_SWEEP, SCENES } from "../lyrics";
import { clamp, flicker, ramp } from "../util";

/** Which line (1-based) should glow on the revision card at time t, if any. */
const highlightedLine = (t: number): number | null => {
  const cue = RECAP_CUES.find((c) => t >= c.start && t < c.end);
  if (cue) return cue.line;
  if (t >= RECAP_SWEEP.start) {
    return (Math.floor((t - RECAP_SWEEP.start) / RECAP_SWEEP.perLine) % LYRICS.length) + 1;
  }
  return null;
};

const LoopIcon: React.FC<{ spin: number }> = ({ spin }) => (
  <svg width={38} height={38} viewBox="-20 -20 40 40" style={{ transform: `rotate(${spin}deg)` }}>
    <path d="M-12 -2 A12 12 0 0 1 10 -7" stroke="#2a1604" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M10 -15 L11 -6 L2 -6" stroke="#2a1604" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 2 A12 12 0 0 1 -10 7" stroke="#2a1604" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M-10 15 L-11 6 L-2 6" stroke="#2a1604" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Recap: React.FC<{ t: number }> = ({ t }) => {
  const s = SCENES.recap;
  const f = flicker("recapGlow", t, 4, 0.07);
  // card drops in with a small overshoot
  const dropK = clamp((t - s.start) / 0.55);
  const overshoot = 1 - Math.pow(1 - dropK, 3) * Math.cos(dropK * Math.PI * 1.5);
  const cardY = (1 - overshoot) * -220;
  const cardO = ramp(t, s.start - 0.1, s.start + 0.25);
  const allIn = RECALL_DROP.start + RECALL_DROP.interval * LYRICS.length;
  const allGlow = ramp(t, allIn, allIn + 0.4) * (1 - ramp(t, RECAP_CUES[0]?.start ?? 999, (RECAP_CUES[0]?.start ?? 999) + 0.3));
  const badge = ramp(t, allIn + 0.2, allIn + 0.8);
  const active = highlightedLine(t);
  const outro = ramp(t, AUDIO_DURATION_SEC - 1.6, AUDIO_DURATION_SEC);
  // beat pulse on the drop
  const beat = LYRICS.reduce((m, _, i) => {
    const at = RECALL_DROP.start + i * RECALL_DROP.interval;
    return Math.max(m, Math.exp(-Math.pow((t - at) / 0.08, 2)));
  }, 0);

  const motes = [];
  for (let i = 0; i < 34; i++) {
    const life = 6 + random(`rm-l-${i}`) * 6;
    const k = ((t + random(`rm-o-${i}`) * life) % life) / life;
    motes.push(
      <circle
        key={i}
        cx={random(`rm-x-${i}`) * 1920 + Math.sin(t * 0.8 + i) * 30}
        cy={1100 - k * 1200}
        r={1.5 + random(`rm-r-${i}`) * 2.5}
        fill="#ffe2a0"
        opacity={0.5 * Math.sin(Math.PI * k)}
      />
    );
  }

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 45%, rgba(214,150,52,${0.9 * f}) 0%, #6a3c10 45%, #1d0f04 100%)`,
        }}
      />
      <AbsoluteFill>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
          <defs>
            <FlameDefs />
          </defs>
          {motes}
          <g transform="translate(95 1040)" opacity={0.9}>
            <Kuthuvilakku t={t} seed="rl" lit={1} scale={0.95} />
          </g>
          <g transform="translate(1825 1040)" opacity={0.9}>
            <Kuthuvilakku t={t} seed="rr" lit={1} scale={0.95} />
          </g>
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "#fff3d0", opacity: beat * 0.12 }} />

      {/* golden manuscript card */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            width: 1560,
            height: 930,
            transform: `translateY(${cardY}px) scale(${1 + beat * 0.006})`,
            opacity: cardO,
            borderRadius: 46,
            padding: "34px 70px 30px",
            boxSizing: "border-box",
            background:
              "repeating-linear-gradient(180deg, rgba(122,90,38,0.10) 0px, rgba(122,90,38,0.10) 1px, transparent 1px, transparent 7px), linear-gradient(180deg, #f6dfa2 0%, #e7bf6c 55%, #cf9e4e 100%)",
            boxShadow: `0 40px 120px rgba(0,0,0,0.55), 0 0 ${60 + 40 * allGlow}px rgba(255,200,90,${0.25 + 0.35 * allGlow}), inset 0 0 80px rgba(110,60,10,0.35)`,
            border: "3px solid #8a5a1c",
            position: "relative",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: tamilFont, fontWeight: 800, fontSize: 54, color: "#3d2108", lineHeight: 1.25 }}>
                நெடுநல்வாடை <span style={{ fontSize: 34, fontWeight: 700, color: "#6b3f12" }}>· நக்கீரர்</span>
              </div>
              <div style={{ fontFamily: sansFont, fontWeight: 700, fontSize: 22, letterSpacing: 4, color: "#6b3f12", marginTop: 2 }}>
                FAST RECALL · REVISION RECAP · 12TH STD TAMIL
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 26px 12px 18px",
                borderRadius: 999,
                background: `linear-gradient(180deg, #fff0b8, ${GOLD})`,
                border: "2px solid #8a5a1c",
                fontFamily: sansFont,
                fontWeight: 800,
                fontSize: 28,
                color: "#2a1604",
                opacity: badge,
                transform: `scale(${0.7 + 0.3 * badge + 0.03 * Math.sin(t * 4)})`,
                boxShadow: "0 8px 26px rgba(120,60,0,0.35)",
              }}
            >
              <LoopIcon spin={t * 90} />
              Loop &amp; Memorize
            </div>
          </div>
          <div style={{ height: 2, background: "linear-gradient(90deg, transparent, #8a5a1c, transparent)", margin: "16px 0 10px" }} />

          {/* the 8 lines */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
            {LYRICS.map((l, i) => {
              const at = RECALL_DROP.start + i * RECALL_DROP.interval;
              const k = clamp((t - at) / 0.28);
              const slam = 1 + (1 - k) * 0.35;
              const on = active === l.id;
              const glow = on ? 1 : allGlow * 0.5;
              return (
                <div
                  key={l.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 26,
                    opacity: k,
                    transform: `scale(${slam}) translateX(${on ? 12 : 0}px)`,
                    transformOrigin: "left center",
                    filter: `blur(${(1 - k) * 6}px)`,
                    padding: "2px 18px",
                    borderRadius: 16,
                    background: on ? "rgba(60,28,4,0.88)" : "transparent",
                    boxShadow: on ? "0 6px 24px rgba(60,28,4,0.45)" : "none",
                  }}
                >
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      flex: "0 0 50px",
                      borderRadius: 25,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: sansFont,
                      fontWeight: 800,
                      fontSize: 24,
                      color: on ? "#2a1604" : "#fbe6b2",
                      background: on ? GOLD : "#7a4a14",
                    }}
                  >
                    {l.id}
                  </div>
                  <div
                    style={{
                      fontFamily: tamilFont,
                      fontWeight: 800,
                      fontSize: 42,
                      lineHeight: 1.45,
                      whiteSpace: "nowrap",
                      color: on ? GOLD : "#3a1f06",
                      textShadow: on
                        ? "0 0 22px rgba(255,200,90,0.7)"
                        : `0 0 ${18 * glow}px rgba(255,240,190,${glow})`,
                    }}
                  >
                    {l.tamil}
                  </div>
                </div>
              );
            })}
          </div>
          <div
            style={{
              marginTop: 8,
              textAlign: "center",
              fontFamily: sansFont,
              fontWeight: 600,
              fontSize: 20,
              letterSpacing: 3,
              color: "#6b3f12",
              opacity: badge,
            }}
          >
            SAMACHEER KALVI · 12TH STANDARD TAMIL · UNIT 2 · MEMORY POEM (மனப்பாடப் பகுதி)
          </div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: outro * 0.85 }} />
    </AbsoluteFill>
  );
};
