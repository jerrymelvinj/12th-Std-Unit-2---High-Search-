import React from "react";
import { AbsoluteFill, random } from "remotion";
import { Cloud } from "../components/Cloud";
import { Cow, Herder } from "../components/Cattle";
import { Rain, Splashes } from "../components/Rain";
import { LYRICS, SCENES } from "../lyrics";
import { lerp, ramp } from "../util";

const L = (n: number) => LYRICS[n - 1];

/** Ridge the herd climbs: lower-left → higher pastures on the right. */
const ridgeY = (x: number) => 625 - 0.14 * x + 16 * Math.sin(x / 260);

const PEAK = { x: 820, y: 150 };

const bolt = (seed: string, x: number, y0: number, y1: number) => {
  let d = `M${x} ${y0}`;
  let cx = x;
  const steps = 9;
  for (let i = 1; i <= steps; i++) {
    cx += (random(`${seed}-${i}`) - 0.5) * 70;
    d += ` L${cx.toFixed(1)} ${(y0 + ((y1 - y0) * i) / steps).toFixed(1)}`;
  }
  return d;
};

const STRIKES = [
  { at: L(2).start - 0.05, x: 1240, seed: "b1" },
  { at: 37.6, x: 420, seed: "b2" },
  { at: L(4).start + 1.6, x: 1500, seed: "b3" },
];

/** herd composition: [offset along path px, kind] */
const HERD: { off: number; kind: "herder" | "cow" | "bull"; body?: string; shade?: string; lane: number }[] = [
  { off: 0, kind: "herder", lane: 0 },
  { off: -150, kind: "bull", body: "#d8d2c4", shade: "#9b9384", lane: 6 },
  { off: -290, kind: "cow", body: "#8b5a3a", shade: "#5c3a25", lane: -4 },
  { off: -420, kind: "cow", body: "#e4ded0", shade: "#a39a88", lane: 10 },
  { off: -560, kind: "bull", body: "#3b3430", shade: "#221d1a", lane: 0 },
  { off: -690, kind: "cow", body: "#b0805a", shade: "#7a5438", lane: 8 },
  { off: -820, kind: "cow", body: "#d1cabb", shade: "#958c7b", lane: -2 },
  { off: -960, kind: "herder", lane: 4 },
  { off: -1090, kind: "cow", body: "#6d4a33", shade: "#4a3021", lane: 9 },
  { off: -1220, kind: "bull", body: "#ebe6da", shade: "#aaa190", lane: 0 },
  { off: -1360, kind: "herder", lane: 6 },
];

export const Monsoon: React.FC<{ t: number }> = ({ t }) => {
  const s = SCENES.monsoon;
  const local = t - s.start;
  const pour = ramp(t, L(2).start - 0.3, L(2).start + 1.5); // புதுப்பெயல் — fresh rain pours
  const flood = ramp(t, L(3).start - 0.5, L(4).start + 1.5); // ஆர்கலி — swelling floodwater
  const herdIn = ramp(t, L(3).start - 1.2, L(3).start + 0.4);
  const spread = ramp(t, L(4).start, L(4).end); // வேறுபுலம் பரப்பி — spreading onto new pasture
  const zoom = 1.06 - 0.06 * ramp(t, s.start, s.end);

  const flash = STRIKES.reduce((m, b) => Math.max(m, Math.exp(-Math.pow((t - b.at) / 0.08, 2)) + 0.6 * Math.exp(-Math.pow((t - b.at - 0.22) / 0.06, 2))), 0);

  // clouds orbit the peak clockwise (வலன் ஏர்பு வளைஇ): left → over the top → right
  const clouds = [];
  const N = 9;
  for (let i = 0; i < N; i++) {
    const period = 22 + random(`co-p-${i}`) * 6;
    const u = ((local + 2 + (i / N) * period) / period) % 1;
    const th = lerp(205, -25, u) * (Math.PI / 180);
    const R = 480 + random(`co-r-${i}`) * 160;
    const x = PEAK.x + R * Math.cos(th);
    const y = PEAK.y + 60 - R * 0.36 * Math.sin(th) + random(`co-y-${i}`) * 50;
    const sc = 1.0 + random(`co-s-${i}`) * 0.8;
    const op = Math.min(1, Math.sin(Math.PI * u) * 1.6);
    clouds.push(
      <Cloud key={i} seed={`c${i}`} x={x} y={y} scale={sc} opacity={op} fillId={i % 2 ? "cloudA" : "cloudB"} />
    );
  }
  const deck = [];
  for (let i = 0; i < 7; i++) {
    const x = ((i * 380 + local * 26) % 2660) - 370;
    deck.push(<Cloud key={i} seed={`d${i}`} x={x} y={-30 + (i % 2) * 30} scale={1.3} opacity={0.9} fillId="cloudDeck" puffs={11} />);
  }

  const floodTop = lerp(1110, 780, flood);
  const waterPath = (() => {
    let d = `M0 1080 L0 ${floodTop}`;
    for (let x = 0; x <= 1920; x += 40) {
      d += ` L${x} ${(floodTop + 6 * Math.sin(x / 60 + t * 3) + 4 * Math.sin(x / 23 - t * 5)).toFixed(1)}`;
    }
    return d + " L1920 1080 Z";
  })();

  // herd walking up the ridge
  const travel = Math.max(0, t - (L(3).start - 1.4)) * 150; // px/s along x
  const herd = HERD.map((h, i) => {
    let x = -120 + travel + h.off;
    // on line 4, the herd fans out over the upper meadow
    const fan = spread * (random(`fan-${i}`) - 0.3) * 120;
    x += fan;
    const lane = h.lane + spread * (random(`lane-${i}`) - 0.5) * 50;
    const y = ridgeY(x) + 20 + lane;
    if (x < -260 || x > 2100) return null;
    const phase = t * (h.kind === "herder" ? 7 : 6) + i * 1.7;
    const sc = 0.74 + (lane + 10) * 0.005;
    return (
      <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(-6) scale(${sc})`} opacity={herdIn}>
        {h.kind === "herder" ? (
          <Herder phase={phase} wet={0.6} />
        ) : (
          <Cow phase={phase} body={h.body!} shade={h.shade!} bull={h.kind === "bull"} />
        )}
      </g>
    );
  });

  const ridgePath = (() => {
    let d = `M-20 1100 L-20 ${ridgeY(-20)}`;
    for (let x = 0; x <= 1940; x += 30) d += ` L${x} ${ridgeY(x).toFixed(1)}`;
    return d + " L1940 1100 Z";
  })();

  // Mullai foothill flora: rain-bent grass tufts and white jasmine shrubs
  const bend = 6 + 10 * pour;
  const flora = [];
  for (let i = 0; i < 70; i++) {
    const x = random(`gx-${i}`) * 1960 - 20;
    const y = ridgeY(x) + 30 + random(`gy-${i}`) * 420;
    const h = 14 + random(`gh-${i}`) * 18;
    const w = Math.sin(t * 3 + i) * 3 + bend;
    flora.push(
      <path
        key={`g${i}`}
        d={`M${x} ${y} q${w * 0.4} ${-h * 0.6} ${w} ${-h} M${x + 5} ${y} q${w * 0.3} ${-h * 0.5} ${w * 0.9 + 7} ${-h * 0.8} M${x - 5} ${y} q${w * 0.2} ${-h * 0.5} ${w * 0.7 - 6} ${-h * 0.75}`}
        stroke="#5d8a45"
        strokeWidth={2.2}
        fill="none"
        strokeLinecap="round"
        opacity={0.8}
      />
    );
  }
  for (let i = 0; i < 12; i++) {
    const x = 60 + i * 165 + random(`bx-${i}`) * 60;
    const y = ridgeY(x) + 90 + random(`by-${i}`) * 260;
    const dots = [];
    for (let j = 0; j < 9; j++) {
      dots.push(
        <circle key={j} cx={x + (random(`bd-${i}-${j}`) - 0.5) * 60} cy={y - 10 - random(`bdy-${i}-${j}`) * 26} r={3} fill="#f4f2e6" opacity={0.9} />
      );
    }
    flora.push(
      <g key={`b${i}`}>
        <ellipse cx={x} cy={y - 12} rx={40} ry={20} fill="#24391c" />
        <ellipse cx={x - 8} cy={y - 20} rx={26} ry={14} fill="#2f4a24" />
        {dots}
      </g>
    );
  }

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
          <defs>
            <linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0c1019" />
              <stop offset="0.55" stopColor="#2e3747" />
              <stop offset="1" stopColor="#5a6880" />
            </linearGradient>
            <linearGradient id="cloudA" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a3adc0" />
              <stop offset="0.45" stopColor="#4c5466" />
              <stop offset="1" stopColor="#151922" />
            </linearGradient>
            <linearGradient id="cloudB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8791a6" />
              <stop offset="0.5" stopColor="#3a4152" />
              <stop offset="1" stopColor="#10131b" />
            </linearGradient>
            <linearGradient id="cloudDeck" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0e1119" />
              <stop offset="1" stopColor="#2c3342" />
            </linearGradient>
            <linearGradient id="peak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3b4a4a" />
              <stop offset="1" stopColor="#1c2624" />
            </linearGradient>
            <linearGradient id="ridge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3f5e34" />
              <stop offset="1" stopColor="#16220f" />
            </linearGradient>
            <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6b6a5c" stopOpacity={0.95} />
              <stop offset="1" stopColor="#2b2a22" />
            </linearGradient>
            <linearGradient id="rainCurtain" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#9aa8c0" stopOpacity={0.0} />
              <stop offset="1" stopColor="#9aa8c0" stopOpacity={0.35} />
            </linearGradient>
            <filter id="cloudBlur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
            <filter id="boltGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>
          <rect width={1920} height={1080} fill="url(#mSky)" />
          {/* lightning bolts behind the clouds */}
          {STRIKES.map((b) => {
            const k = Math.exp(-Math.pow((t - b.at) / 0.12, 2));
            if (k < 0.02) return null;
            const d = bolt(b.seed, b.x, 120, 560);
            return (
              <g key={b.seed} opacity={k}>
                <path d={d} stroke="#cfe0ff" strokeWidth={10} fill="none" filter="url(#boltGlow)" />
                <path d={d} stroke="#ffffff" strokeWidth={3} fill="none" />
              </g>
            );
          })}
          {/* far ranges */}
          <path d="M0 560 L180 470 L340 520 L520 420 L700 500 L1000 430 L1260 470 L1500 400 L1720 470 L1920 430 L1920 1080 L0 1080 Z" fill="#2f3a48" opacity={0.85} />
          {/* the great peak */}
          <path
            d={`M120 1080 L460 560 L640 360 L760 220 L${PEAK.x} ${PEAK.y} L880 200 L960 260 L1120 420 L1380 540 L1700 600 L1920 640 L1920 1080 Z`}
            fill="url(#peak)"
          />
          <path d={`M${PEAK.x} ${PEAK.y} L760 220 L700 300 L780 260 L820 330 L860 240 L880 200 Z`} fill="#7f8c94" opacity={0.35} />
          {/* streams running down the slope once the rain pours */}
          {[640, 900, 1180].map((x, i) => (
            <path
              key={x}
              d={`M${x} ${260 + i * 60} C${x + 40} ${400 + i * 40} ${x - 30} ${520} ${x + 20} 680`}
              stroke="#c9d8e8"
              strokeWidth={3}
              fill="none"
              strokeDasharray="18 22"
              strokeDashoffset={-t * 120}
              opacity={0.55 * pour}
            />
          ))}
          {/* rain curtain veils */}
          <rect width={1920} height={1080} fill="url(#rainCurtain)" opacity={0.4 + 0.6 * pour} />
          {deck}
          {clouds}
          <Rain t={t} seed="mFar" count={520} density={0.12 + 0.88 * pour} wind={0.22} len={[30, 55]} speed={[1300, 1700]} width={1.2} opacity={0.38} />
          {/* ridge / foothills */}
          <path d={ridgePath} fill="url(#ridge)" />
          {flora}
          {herd}
          {/* floodwater */}
          <path d={waterPath} fill="url(#water)" opacity={0.92} />
          {flood > 0.05 && (
            <Splashes t={t} seed="fl" count={40} y={() => floodTop + 4} opacity={0.7 * flood} />
          )}
          <Rain t={t} seed="mNear" count={260} density={0.08 + 0.92 * pour} wind={0.26} len={[70, 130]} speed={[2100, 2700]} width={2.2} opacity={0.55} />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "#d8e4ff", opacity: Math.min(0.7, flash * 0.6) }} />
    </AbsoluteFill>
  );
};
