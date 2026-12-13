import React from "react";
import { random } from "remotion";
import { lerp } from "../util";

type Props = {
  t: number;
  seed: string;
  count: number;
  /** 0..1 — fraction of drops that are falling */
  density: number;
  /** horizontal drift per vertical px (wind-driven slant) */
  wind: number;
  len: [number, number];
  speed: [number, number];
  width: number;
  opacity: number;
  color?: string;
  top?: number;
  bottom?: number;
};

/** Deterministic SVG rain streaks — rendered as one <path> for speed. */
export const Rain: React.FC<Props> = ({
  t,
  seed,
  count,
  density,
  wind,
  len,
  speed,
  width,
  opacity,
  color = "#cfdcf2",
  top = -120,
  bottom = 1120,
}) => {
  const span = bottom - top;
  let d = "";
  for (let i = 0; i < count; i++) {
    if (random(`${seed}-on-${i}`) > density) continue;
    const sp = lerp(speed[0], speed[1], random(`${seed}-sp-${i}`));
    const l = lerp(len[0], len[1], random(`${seed}-l-${i}`));
    const phase = random(`${seed}-ph-${i}`) * span;
    const y = top + ((phase + t * sp) % span);
    const x0 = random(`${seed}-x-${i}`) * (1920 + 700) - 350;
    const x = x0 + (y - top) * wind;
    d += `M${x.toFixed(1)} ${y.toFixed(1)}L${(x - l * wind).toFixed(1)} ${(y - l).toFixed(1)}`;
  }
  return (
    <path d={d} stroke={color} strokeWidth={width} strokeLinecap="round" opacity={opacity} fill="none" />
  );
};

/** Little splash rings on a ground/water line */
export const Splashes: React.FC<{
  t: number;
  seed: string;
  count: number;
  y: (x: number) => number;
  x0?: number;
  x1?: number;
  opacity: number;
  color?: string;
}> = ({ t, seed, count, y, x0 = 0, x1 = 1920, opacity, color = "#dfe8f8" }) => {
  const items = [];
  for (let i = 0; i < count; i++) {
    const period = 0.5 + random(`${seed}-p-${i}`) * 0.6;
    const off = random(`${seed}-o-${i}`) * period;
    const cycle = Math.floor((t + off) / period);
    const k = ((t + off) % period) / period;
    const x = lerp(x0, x1, random(`${seed}-x-${i}-${cycle}`));
    const yy = y(x) + random(`${seed}-y-${i}-${cycle}`) * 30;
    items.push(
      <ellipse
        key={i}
        cx={x}
        cy={yy}
        rx={2 + 14 * k}
        ry={0.8 + 4 * k}
        fill="none"
        stroke={color}
        strokeWidth={1.4}
        opacity={opacity * (1 - k)}
      />
    );
  }
  return <g>{items}</g>;
};
