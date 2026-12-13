import React from "react";
import { random } from "remotion";

/**
 * Palm-leaf manuscript (ஓலைச்சுவடி) strip centred on the origin.
 * `unroll` (0..1) reveals it from the centre outwards.
 */
export const PalmLeaf: React.FC<{ w: number; h: number; unroll: number; id: string }> = ({ w, h, unroll, id }) => {
  const fibres = [];
  for (let i = 0; i < 26; i++) {
    const y = -h / 2 + 10 + (i / 25) * (h - 20);
    fibres.push(
      <line
        key={i}
        x1={-w / 2}
        x2={w / 2}
        y1={y}
        y2={y + (random(`${id}-f-${i}`) - 0.5) * 3}
        stroke="#7a5a26"
        strokeWidth={0.8 + random(`${id}-fw-${i}`) * 1.2}
        opacity={0.18 + random(`${id}-fo-${i}`) * 0.2}
      />
    );
  }
  const rx = h * 0.5;
  const visW = Math.max(1, w * unroll);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0d595" />
          <stop offset="0.5" stopColor="#ddb46a" />
          <stop offset="1" stopColor="#b88a45" />
        </linearGradient>
        <radialGradient id={`${id}-age`} cx="0.5" cy="0.5" r="0.7">
          <stop offset="0.6" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#5a3510" stopOpacity={0.5} />
        </radialGradient>
        <clipPath id={`${id}-clip`}>
          <rect x={-visW / 2} y={-h / 2 - 20} width={visW} height={h + 40} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        <rect x={-w / 2 + 6} y={-h / 2 + 14} width={w} height={h} rx={rx} fill="#000" opacity={0.45} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={rx} fill={`url(#${id}-g)`} />
        {fibres}
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={rx} fill={`url(#${id}-age)`} />
        {/* margin rules incised by the stylus */}
        <line x1={-w / 2 + 150} x2={-w / 2 + 150} y1={-h / 2 + 14} y2={h / 2 - 14} stroke="#6b4a1c" strokeWidth={1.5} opacity={0.5} />
        <line x1={w / 2 - 150} x2={w / 2 - 150} y1={-h / 2 + 14} y2={h / 2 - 14} stroke="#6b4a1c" strokeWidth={1.5} opacity={0.5} />
        {/* binding holes with cord */}
        {[-w / 2 + 80, w / 2 - 80].map((x) => (
          <g key={x}>
            <circle cx={x} cy={0} r={12} fill="#3a250c" />
            <circle cx={x} cy={0} r={6} fill="#1a1005" />
          </g>
        ))}
        <path
          d={`M${-w / 2 + 80} 0 C${-w / 2 + 60} ${h / 2 + 40} ${-w / 2 + 20} ${h / 2 + 70} ${-w / 2 - 10} ${h / 2 + 110}`}
          stroke="#8b1e1e"
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
};
