import React from "react";
import { random } from "remotion";

/** A soft cumulonimbus built from seeded puffs. Uses gradient `fillId`. */
export const Cloud: React.FC<{
  seed: string;
  x: number;
  y: number;
  scale: number;
  opacity: number;
  fillId: string;
  filterId?: string;
  puffs?: number;
}> = ({ seed, x, y, scale, opacity, fillId, filterId = "cloudBlur", puffs = 9 }) => {
  const circles = [];
  for (let i = 0; i < puffs; i++) {
    const a = (i / puffs) * Math.PI;
    const r = 60 + random(`${seed}-r-${i}`) * 70;
    const px = Math.cos(a) * -150 + (random(`${seed}-x-${i}`) - 0.5) * 70;
    const py = -Math.sin(a) * 55 + (random(`${seed}-y-${i}`) - 0.5) * 30;
    circles.push(<circle key={i} cx={px} cy={py} r={r} />);
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <g fill={`url(#${fillId})`} filter={`url(#${filterId})`}>
        <ellipse cx={0} cy={30} rx={230} ry={60} />
        {circles}
      </g>
    </g>
  );
};
