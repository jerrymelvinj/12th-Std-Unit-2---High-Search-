import React from "react";
import { AbsoluteFill, random } from "remotion";
import { FlameDefs, Kuthuvilakku } from "../components/Lamp";
import { PalmLeaf } from "../components/PalmLeaf";
import { Rain } from "../components/Rain";
import { GOLD, sansFont, tamilFont } from "../fonts";
import { SCENES } from "../lyrics";
import { flicker, ramp } from "../util";

const Embers: React.FC<{ t: number; count: number; opacity: number }> = ({ t, count, opacity }) => {
  const out = [];
  for (let i = 0; i < count; i++) {
    const life = 5 + random(`em-l-${i}`) * 5;
    const k = ((t + random(`em-o-${i}`) * life) % life) / life;
    const side = random(`em-s-${i}`) > 0.5 ? 1660 : 260;
    const x = side + (random(`em-x-${i}`) - 0.5) * 220 + Math.sin(t * 1.3 + i) * 20 * k;
    const y = 640 - k * 700;
    out.push(
      <circle key={i} cx={x} cy={y} r={1.4 + random(`em-r-${i}`) * 2.2} fill="#ffc36b" opacity={opacity * Math.sin(Math.PI * k)} />
    );
  }
  return <g>{out}</g>;
};

export const Intro: React.FC<{ t: number }> = ({ t }) => {
  const end = SCENES.intro.end;
  const lampLitL = ramp(t, 0.6, 1.4);
  const lampLitR = ramp(t, 1.2, 2.0);
  const glow = flicker("introGlow", t, 4, 0.08);
  const unroll = ramp(t, 2.0, 4.2);
  const titleWipe = ramp(t, 3.8, 6.2);
  const sub = ramp(t, 6.0, 7.2);
  const badge = ramp(t, 7.4, 8.4);
  const chips = [ramp(t, 10, 10.8), ramp(t, 11.2, 12.0), ramp(t, 12.4, 13.2)];
  const hint = ramp(t, 15.5, 16.5) * (1 - ramp(t, 21.5, 22.5));
  const storm = ramp(t, 20.5, end);
  const flash = Math.max(
    Math.exp(-Math.pow((t - 23.1) / 0.09, 2)),
    0.8 * Math.exp(-Math.pow((t - 23.45) / 0.07, 2)),
    Math.exp(-Math.pow((t - 25.4) / 0.1, 2))
  );
  const push = 1 + 0.05 * ramp(t, 0, end);

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 55%, rgba(120,62,14,${0.55 * glow}) 0%, rgba(40,20,6,1) 55%, #0b0603 100%)`,
        }}
      />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
          <defs>
            <FlameDefs />
            <radialGradient id="introFloor" cx="0.5" cy="0" r="0.8">
              <stop offset="0" stopColor="#5a3414" />
              <stop offset="1" stopColor="#120904" />
            </radialGradient>
          </defs>
          {/* stone floor / kolam platform */}
          <rect x={0} y={880} width={1920} height={200} fill="url(#introFloor)" />
          <line x1={0} x2={1920} y1={880} y2={880} stroke="#8a5a22" strokeWidth={2} opacity={0.5} />
          {/* lamp halos */}
          <circle cx={260} cy={600} r={380} fill="url(#flameGlow)" opacity={0.35 * lampLitL * glow} />
          <circle cx={1660} cy={600} r={380} fill="url(#flameGlow)" opacity={0.35 * lampLitR * glow} />
          <g transform="translate(260 960)">
            <Kuthuvilakku t={t} seed="lampL" lit={lampLitL} scale={1.3} />
          </g>
          <g transform="translate(1660 960)">
            <Kuthuvilakku t={t} seed="lampR" lit={lampLitR} scale={1.3} />
          </g>
          <Embers t={t} count={40} opacity={0.8 * Math.max(lampLitL, lampLitR) * (1 - storm * 0.7)} />
          <g transform="translate(960 400)">
            <PalmLeaf w={1180} h={310} unroll={unroll} id="introLeaf" />
          </g>
        </svg>
      </AbsoluteFill>

      {/* Title on the leaf */}
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <div
          style={{
            position: "absolute",
            top: 262,
            width: "100%",
            textAlign: "center",
            fontFamily: tamilFont,
            fontWeight: 800,
            fontSize: 118,
            lineHeight: 1.2,
            color: "#3d2108",
            textShadow: "0 1px 0 rgba(255,236,180,0.7), 0 -1px 0 rgba(60,30,5,0.4)",
            clipPath: `inset(-20% ${(1 - titleWipe) * 100}% -20% 0)`,
          }}
        >
          நெடுநல்வாடை
        </div>
        <div
          style={{
            position: "absolute",
            top: 432,
            width: "100%",
            textAlign: "center",
            fontFamily: sansFont,
            fontWeight: 700,
            fontSize: 38,
            letterSpacing: 2,
            color: "#5a330e",
            opacity: sub,
            transform: `translateY(${(1 - sub) * 12}px)`,
          }}
        >
          Nedunalvadai <span style={{ opacity: 0.6 }}>—</span>{" "}
          <span style={{ fontFamily: tamilFont, fontWeight: 800 }}>நக்கீரர்</span>{" "}
          <span style={{ fontWeight: 500, fontSize: 30 }}>(Nakkeerar)</span>
        </div>

        {/* badge */}
        <div
          style={{
            position: "absolute",
            top: 598,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            opacity: badge,
            transform: `scale(${0.85 + 0.15 * badge})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              padding: "14px 34px",
              borderRadius: 999,
              background: "linear-gradient(180deg, #ffe08a, #f2b440)",
              color: "#2a1604",
              fontFamily: sansFont,
              fontWeight: 800,
              fontSize: 34,
              letterSpacing: 1,
              boxShadow: "0 10px 40px rgba(255,170,60,0.45)",
            }}
          >
            12th Std Tamil · Memory Poem
            <span style={{ fontFamily: tamilFont, fontWeight: 700, fontSize: 28, opacity: 0.8 }}>
              மனப்பாடப் பகுதி
            </span>
          </div>
        </div>

        {/* context chips */}
        <div
          style={{
            position: "absolute",
            top: 700,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            gap: 22,
          }}
        >
          {[
            ["பத்துப்பாட்டு", "Pattuppattu"],
            ["சங்க இலக்கியம்", "Sangam Era"],
            ["கூதிர்காலம்", "Winter Monsoon"],
          ].map(([ta, en], i) => (
            <div
              key={en}
              style={{
                opacity: chips[i],
                transform: `translateY(${(1 - chips[i]) * 20}px)`,
                padding: "10px 24px",
                borderRadius: 16,
                border: "1.5px solid rgba(255,209,102,0.45)",
                background: "rgba(20,10,3,0.55)",
                color: "#ffe6b0",
                fontFamily: sansFont,
                fontWeight: 600,
                fontSize: 24,
                display: "flex",
                gap: 12,
                alignItems: "baseline",
              }}
            >
              <span style={{ fontFamily: tamilFont, fontWeight: 700, fontSize: 26, color: GOLD }}>{ta}</span>
              {en}
            </div>
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            top: 800,
            width: "100%",
            textAlign: "center",
            fontFamily: sansFont,
            fontWeight: 500,
            fontSize: 26,
            letterSpacing: 6,
            color: "rgba(255,230,180,0.8)",
            opacity: hint,
          }}
        >
          LISTEN · READ ALONG · RECALL
        </div>
      </AbsoluteFill>

      {/* the monsoon arrives */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, rgba(18,24,40,0.95), rgba(10,14,24,0.6))",
          opacity: storm * 0.75,
        }}
      />
      <AbsoluteFill>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
          <Rain t={t} seed="introRain" count={360} density={storm} wind={0.18} len={[40, 80]} speed={[1500, 2100]} width={1.6} opacity={0.5} />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "#dfe9ff", opacity: flash * 0.75 }} />
    </AbsoluteFill>
  );
};
