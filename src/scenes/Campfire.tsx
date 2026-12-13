import React from "react";
import { AbsoluteFill, random } from "remotion";
import { Flame, FlameDefs } from "../components/Lamp";
import { Rain } from "../components/Rain";
import { LYRICS, SCENES } from "../lyrics";
import { flicker, lerp, ramp, wobble } from "../util";

const L = (n: number) => LYRICS[n - 1];
const FIRE = { x: 960, y: 560 };

/**
 * Head garland (கண்ணி) of white kanthal (கோடல்) blossoms: a wreath around the
 * forehead, each bloom with long reflexed petals, dripping with rain.
 */
const KanthalGarland: React.FC<{ r: number; sway: number; t: number; seed: string; drench: number }> = ({
  r,
  sway,
  t,
  seed,
  drench,
}) => {
  const blooms = [];
  const n = 9;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.3;
    const front = Math.sin(a) > -0.15;
    if (!front) continue;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r * 0.3;
    const wig = Math.sin(t * 8 + i * 1.9) * 9 * sway;
    const petals = [];
    for (let p = 0; p < 6; p++) {
      const ang = -90 + (p - 2.5) * 26 + wig;
      petals.push(
        <path
          key={p}
          transform={`rotate(${ang.toFixed(1)})`}
          d="M0 0 C-2.6 -4 -3 -9 -1 -13 C0 -10 1 -10 1.6 -13 C3 -9 2.6 -4 0 0 Z"
          fill="#f7f4e8"
        />
      );
    }
    blooms.push(
      <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${0.85 + 0.25 * Math.sin(a)})`}>
        {petals}
        <circle r={2.2} fill="#d9d27a" />
      </g>
    );
  }
  const drops = [];
  for (let i = 0; i < 6; i++) {
    const per = 0.7 + random(`${seed}-dp-${i}`) * 0.5;
    const k = ((t + random(`${seed}-do-${i}`) * per) % per) / per;
    const x = lerp(-r, r, random(`${seed}-dx-${i}`));
    drops.push(<ellipse key={i} cx={x} cy={6 + k * 60} rx={1.6} ry={3.2} fill="#d7ecff" opacity={drench * (1 - k)} />);
  }
  return (
    <g>
      <ellipse cx={0} cy={0} rx={r} ry={r * 0.3} stroke="#4f6b2c" strokeWidth={3} fill="none" />
      {blooms}
      {drops}
    </g>
  );
};

/**
 * Huddled herder seated on the ground, facing +x (toward the fire),
 * holding a burning fire-brand (கொள்ளி). Origin at the ground.
 */
const HuddledHerder: React.FC<{
  t: number;
  seed: string;
  sway: number;
  shiver: number;
  chatter: number;
  breath: number;
  heat: number;
  drench: number;
  shawl: string;
}> = ({ t, seed, sway, shiver, chatter, breath, heat, drench, shawl }) => {
  const jx = shiver * (Math.sin(t * 61 + random(seed) * 9) * 2.2 + Math.sin(t * 37) * 1.4);
  const lean = wobble(seed + "lean", t, 1.2) * 3 * sway;
  const jaw = chatter * (0.5 + 0.5 * Math.sin(t * 46 + random(seed + "j") * 6));
  const puffs = [];
  for (let i = 0; i < 3; i++) {
    const per = 1.6;
    const k = ((t + i * 0.53) % per) / per;
    puffs.push(
      <ellipse
        key={i}
        cx={52 + k * 46}
        cy={-152 - k * 40}
        rx={6 + k * 22}
        ry={4 + k * 12}
        fill="#e9f0ff"
        opacity={breath * 0.35 * (1 - k)}
      />
    );
  }
  return (
    <g transform={`translate(${jx.toFixed(2)} 0) rotate(${lean.toFixed(2)})`}>
      {/* huddled body wrapped in cloth */}
      <path d="M-46 0 C-62 -60 -48 -126 -6 -134 C30 -138 46 -104 48 -64 C50 -30 46 0 34 0 Z" fill={shawl} />
      {/* rain-soaked darkening */}
      <path d="M-46 0 C-62 -60 -48 -126 -6 -134 C30 -138 46 -104 48 -64 C50 -30 46 0 34 0 Z" fill="#203048" opacity={0.25 * drench} />
      {/* firelight on the fire-facing side */}
      <path d="M-46 0 C-62 -60 -48 -126 -6 -134 C30 -138 46 -104 48 -64 C50 -30 46 0 34 0 Z" fill="url(#litSide)" opacity={heat} />
      {/* knees */}
      <ellipse cx={34} cy={-34} rx={30} ry={24} fill="#d9cfb8" />
      <ellipse cx={34} cy={-34} rx={30} ry={24} fill="url(#litSide)" opacity={heat * 0.8} />
      {/* head */}
      <g transform="translate(16 -160)">
        <circle r={25} fill="#5b3620" />
        <circle r={25} fill="url(#litFace)" opacity={heat} />
        {/* eye + brow */}
        <ellipse cx={14} cy={-4} rx={2.6} ry={2} fill="#120905" />
        <path d="M9 -11 L20 -9" stroke="#1c0f07" strokeWidth={2.2} strokeLinecap="round" />
        {/* chattering jaw (கவுள் புடையூஉ) */}
        <path d={`M12 ${11 + jaw * 2} Q19 ${12 + jaw * 6} 24 ${10 + jaw * 2}`} stroke="#1c0f07" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        <path d={`M12 ${10} L22 ${9 + jaw * 4}`} stroke="#f5e9d6" strokeWidth={1.4} opacity={jaw} />
        {/* head cloth */}
        <path d="M-26 6 C-30 -24 -6 -34 14 -30 C-4 -22 -14 -6 -18 18 Z" fill={shawl} opacity={0.95} />
        <g transform="translate(-2 -18) rotate(-8)">
          <KanthalGarland r={26} sway={sway} t={t} seed={seed} drench={drench} />
        </g>
      </g>
      {puffs}
      {/* arm holding the fire-brand toward the blaze */}
      <path d="M10 -100 C30 -96 46 -86 62 -94" stroke={shawl} strokeWidth={16} strokeLinecap="round" fill="none" />
      <circle cx={64} cy={-94} r={8} fill="#6a4127" />
      <path d="M44 -66 L98 -138" stroke="#3a2312" strokeWidth={7} strokeLinecap="round" />
      <path d="M92 -130 L98 -138" stroke="#ff8a2a" strokeWidth={8} strokeLinecap="round" opacity={0.9} />
      <g transform="translate(98 -140)">
        <Flame t={t} seed={seed + "brand"} size={34} lean={10 * sway} />
      </g>
    </g>
  );
};

const HERDERS = [
  { x: 560, y: 610, s: 1.05, flip: false, shawl: "#7a2f22" },
  { x: 720, y: 520, s: 0.88, flip: false, shawl: "#2f4a5e" },
  { x: 1200, y: 520, s: 0.9, flip: true, shawl: "#5c4a2a" },
  { x: 1360, y: 612, s: 1.08, flip: true, shawl: "#3b5a3a" },
  { x: 960, y: 455, s: 0.72, flip: false, shawl: "#6a3a52" },
];

export const Campfire: React.FC<{ t: number }> = ({ t }) => {
  const s = SCENES.campfire;
  const f = flicker("bonfire", t, 7, 0.16);
  const sway = 0.25 + 0.75 * ramp(t, L(6).start - 0.2, L(6).start + 0.5); // wind-driven rain
  const shiver = ramp(t, L(7).start - 0.2, L(7).start + 0.4) * 0.6 + ramp(t, L(8).start - 0.2, L(8).start + 0.4) * 0.8;
  const chatter = ramp(t, L(8).start - 0.1, L(8).start + 0.3);
  const breath = ramp(t, L(7).start - 0.3, L(7).start + 0.5);
  const huddle = ramp(t, L(7).start, L(7).end); // பலருடன் — draw closer together
  const drench = 0.5 + 0.5 * ramp(t, L(6).start - 0.3, L(6).start + 0.6);
  const zoom = 1.08 - 0.08 * ramp(t, s.start - 1, s.end) + 0.04 * huddle;
  const wind = 0.22 + 0.25 * sway;

  const sparks = [];
  for (let i = 0; i < 46; i++) {
    const life = 1.2 + random(`sp-l-${i}`) * 1.6;
    const k = ((t + random(`sp-o-${i}`) * life) % life) / life;
    const x = FIRE.x + (random(`sp-x-${i}`) - 0.5) * 80 + Math.sin(t * 4 + i) * 18 * k + k * 90 * sway;
    const y = FIRE.y - 40 - k * 420;
    sparks.push(<circle key={i} cx={x} cy={y} r={1.2 + random(`sp-r-${i}`) * 2} fill="#ffcf7a" opacity={(1 - k) * 0.9} />);
  }

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: `50% 52%` }}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
          <defs>
            <FlameDefs />
            <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#070b16" />
              <stop offset="1" stopColor="#1a2236" />
            </linearGradient>
            <radialGradient id="fireLight" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#ffb057" stopOpacity={0.75} />
              <stop offset="0.4" stopColor="#ff7a2a" stopOpacity={0.28} />
              <stop offset="1" stopColor="#ff6a1a" stopOpacity={0} />
            </radialGradient>
            <linearGradient id="litSide" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0.25" stopColor="#ff9a3c" stopOpacity={0} />
              <stop offset="1" stopColor="#ffa040" stopOpacity={0.85} />
            </linearGradient>
            <radialGradient id="litFace" cx="0.85" cy="0.55" r="0.75">
              <stop offset="0" stopColor="#ffbb6a" stopOpacity={0.95} />
              <stop offset="1" stopColor="#ff8a2a" stopOpacity={0} />
            </radialGradient>
            <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1c1d22" />
              <stop offset="1" stopColor="#0b0b0e" />
            </linearGradient>
          </defs>
          <rect width={1920} height={1080} fill="url(#nightSky)" />
          {/* distant foothills under rain */}
          <path d="M0 420 L240 330 L420 380 L640 300 L860 360 L1080 290 L1320 350 L1560 300 L1780 360 L1920 330 L1920 1080 L0 1080 Z" fill="#141a28" />
          <Rain t={t} seed="cFar" count={420} density={1} wind={wind} len={[30, 55]} speed={[1300, 1700]} width={1.1} opacity={0.3} />
          {/* rock overhang shelter edges */}
          <path d="M-20 -20 L560 -20 C520 40 420 70 300 80 C180 92 60 140 -20 200 Z" fill="#0d0e12" />
          <path d="M1940 -20 L1380 -20 C1420 50 1520 80 1640 92 C1760 104 1860 150 1940 210 Z" fill="#0d0e12" />
          {/* ground */}
          <path d="M0 470 C400 440 1500 440 1920 470 L1920 1080 L0 1080 Z" fill="url(#ground)" />
          {/* fire glow on the ground */}
          <ellipse cx={FIRE.x} cy={FIRE.y + 10} rx={760 * f} ry={300 * f} fill="url(#fireLight)" />
          {/* herders behind the fire line first (smaller y) */}
          {[...HERDERS]
            .sort((a, b) => a.y - b.y)
            .map((h, i) => {
              const toward = h.flip ? -1 : 1;
              const close = huddle * 40 * toward * (h.x === 960 ? 0 : 1);
              const heat = (0.55 + 0.45 * f) * (h.y < 500 ? 0.8 : 1);
              return (
                <g key={i} transform={`translate(${h.x + close} ${h.y}) scale(${(h.flip ? -1 : 1) * h.s} ${h.s})`}>
                  <HuddledHerder
                    t={t}
                    seed={`h${i}`}
                    sway={sway}
                    shiver={shiver}
                    chatter={chatter}
                    breath={breath}
                    heat={heat}
                    drench={drench}
                    shawl={h.shawl}
                  />
                </g>
              );
            })}
          {/* the bonfire */}
          <g transform={`translate(${FIRE.x} ${FIRE.y})`}>
            <path d="M-80 6 L60 -22 M-70 -18 L84 8 M-20 10 L30 -34" stroke="#2c1a0c" strokeWidth={14} strokeLinecap="round" />
            <ellipse cx={0} cy={4} rx={70} ry={14} fill="#ff6a1a" opacity={0.6 * f} />
            {[-34, 0, 30, -14, 16].map((x, i) => (
              <g key={i} transform={`translate(${x} 0)`}>
                <Flame t={t} seed={`bf${i}`} size={[110, 170, 120, 90, 100][i]} lean={sway * 24} />
              </g>
            ))}
          </g>
          {sparks}
          {/* firelit rain near the blaze */}
          <g opacity={0.9}>
            <Rain t={t} seed="cNear" count={300} density={1} wind={wind + 0.05} len={[60, 120]} speed={[2000, 2600]} width={2} opacity={0.4} color="#ffd9a8" />
          </g>
        </svg>
      </AbsoluteFill>
      {/* cold blue grade that the firelight fights against */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 30%, rgba(10,24,52,${0.45 + 0.15 * shiver}) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};
