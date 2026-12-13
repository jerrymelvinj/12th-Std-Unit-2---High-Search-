import React from "react";
import { flicker, wobble } from "../util";

/** Teardrop flame with inner core; origin at the wick. */
export const Flame: React.FC<{ t: number; seed: string; size: number; lit?: number; lean?: number }> = ({
  t,
  seed,
  size,
  lit = 1,
  lean = 0,
}) => {
  if (lit <= 0.001) return null;
  const f = flicker(seed, t, 9, 0.14);
  const sway = wobble(seed + "w", t, 3) * 6 + lean;
  const h = size * f * lit;
  const w = size * 0.36 * lit;
  const outer = `M0 0 C${-w} ${-h * 0.25} ${-w * 0.7} ${-h * 0.7} ${sway} ${-h} C${w * 0.7} ${-h * 0.7} ${w} ${-h * 0.25} 0 0 Z`;
  const h2 = h * 0.62;
  const w2 = w * 0.55;
  const inner = `M0 0 C${-w2} ${-h2 * 0.25} ${-w2 * 0.7} ${-h2 * 0.7} ${sway * 0.6} ${-h2} C${w2 * 0.7} ${-h2 * 0.7} ${w2} ${-h2 * 0.25} 0 0 Z`;
  return (
    <g>
      <circle cx={sway * 0.3} cy={-h * 0.45} r={size * 1.6 * lit} fill="url(#flameGlow)" opacity={0.55 * f} />
      <path d={outer} fill="url(#flameOuter)" />
      <path d={inner} fill="#fff6d2" opacity={0.95} />
    </g>
  );
};

/** Shared gradient defs for flames & brass. Mount once per <svg>. */
export const FlameDefs: React.FC = () => (
  <>
    <radialGradient id="flameGlow">
      <stop offset="0" stopColor="#ffd27a" stopOpacity={0.9} />
      <stop offset="0.35" stopColor="#ff9a3c" stopOpacity={0.35} />
      <stop offset="1" stopColor="#ff7a1a" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="flameOuter" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stopColor="#ff5a12" />
      <stop offset="0.45" stopColor="#ffa52e" />
      <stop offset="1" stopColor="#ffe9a0" />
    </linearGradient>
    <linearGradient id="brass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#6e4a14" />
      <stop offset="0.3" stopColor="#d9a842" />
      <stop offset="0.5" stopColor="#fbe39a" />
      <stop offset="0.72" stopColor="#c48e2c" />
      <stop offset="1" stopColor="#5a3b0e" />
    </linearGradient>
  </>
);

/**
 * Kuthuvilakku (குத்துவிளக்கு) — tall South-Indian brass oil lamp with a
 * five-wick bowl and an annam (swan) finial. Base sits at the origin.
 */
export const Kuthuvilakku: React.FC<{ t: number; seed: string; lit: number; scale?: number }> = ({
  t,
  seed,
  lit,
  scale = 1,
}) => {
  const knob = (y: number, rx: number, ry: number) => <ellipse cx={0} cy={y} rx={rx} ry={ry} fill="url(#brass)" />;
  const wicks = [-62, -32, 0, 32, 62];
  return (
    <g transform={`scale(${scale})`}>
      {/* base */}
      <path d="M-95 0 C-90 -22 -40 -34 0 -34 C40 -34 90 -22 95 0 Z" fill="url(#brass)" />
      <ellipse cx={0} cy={0} rx={95} ry={10} fill="#5a3b0e" />
      {knob(-40, 34, 10)}
      {/* stem */}
      <rect x={-9} y={-250} width={18} height={212} fill="url(#brass)" />
      {knob(-110, 22, 8)}
      {knob(-180, 18, 7)}
      {knob(-250, 26, 8)}
      {/* bowl */}
      <path d="M-82 -268 C-70 -250 -40 -246 0 -246 C40 -246 70 -250 82 -268 Z" fill="url(#brass)" />
      <ellipse cx={0} cy={-268} rx={82} ry={11} fill="#8a5d18" />
      <ellipse cx={0} cy={-268} rx={74} ry={7} fill="#3b2405" />
      {/* five spouts */}
      {wicks.map((x) => (
        <path key={x} d={`M${x - 7} -268 L${x * 1.08} -280 L${x + 7} -268 Z`} fill="url(#brass)" />
      ))}
      {/* finial: stem + annam */}
      <rect x={-5} y={-340} width={10} height={70} fill="url(#brass)" />
      {knob(-300, 14, 6)}
      <path
        d="M-22 -346 C-26 -360 -10 -368 6 -362 C10 -380 2 -392 -6 -394 C6 -402 20 -390 16 -372 C26 -368 30 -352 20 -344 Z"
        fill="url(#brass)"
      />
      {/* flames */}
      {wicks.map((x, i) => (
        <g key={i} transform={`translate(${x * 1.08} -282)`}>
          <Flame t={t} seed={`${seed}-${i}`} size={i === 2 ? 46 : 38} lit={lit} />
        </g>
      ))}
    </g>
  );
};
