import React from "react";

/**
 * Side-view zebu cow / bull (ஏறு) facing right, hooves at the origin.
 * `phase` drives the walk cycle.
 */
export const Cow: React.FC<{
  phase: number;
  body: string;
  shade: string;
  bull?: boolean;
  headBob?: number;
}> = ({ phase, body, shade, bull = false, headBob = 0 }) => {
  const s = Math.sin(phase);
  const c = Math.sin(phase + Math.PI);
  const leg = (x: number, swing: number, color: string) => (
    <path
      d={`M${x - 6} -48 L${x + 6} -48 L${x + 4 + swing * 9} -2 L${x - 4 + swing * 9} -2 Z`}
      fill={color}
    />
  );
  const bob = Math.abs(s) * 2 + headBob;
  return (
    <g>
      {/* far legs */}
      {leg(-38, c, shade)}
      {leg(38, s, shade)}
      {/* tail */}
      <path
        d={`M-58 -78 Q${-72 + s * 4} -50 ${-66 + s * 6} -22`}
        stroke={shade}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx={-66 + s * 6} cy={-20} rx={5} ry={9} fill="#2a211b" />
      {/* body */}
      <path
        d="M-62 -70 C-64 -92 -40 -98 -5 -96 C30 -96 52 -98 60 -82 C66 -66 60 -48 44 -44 C10 -40 -30 -40 -52 -44 C-64 -48 -62 -60 -62 -70 Z"
        fill={body}
      />
      {/* belly shade */}
      <path d="M-55 -50 C-20 -40 20 -40 48 -46 C40 -38 -30 -36 -55 -50 Z" fill={shade} opacity={0.55} />
      {/* hump */}
      {bull && <ellipse cx={36} cy={-98} rx={18} ry={13} fill={body} />}
      {/* dewlap */}
      <path d={`M54 -70 Q64 -42 ${74} -58 Z`} fill={shade} opacity={0.8} />
      {/* head */}
      <g transform={`translate(0 ${bob})`}>
        <path d="M50 -90 C62 -98 76 -92 82 -80 L94 -60 C97 -54 92 -48 86 -50 L70 -58 C60 -64 52 -74 50 -90 Z" fill={body} />
        <ellipse cx={90} cy={-54} rx={7} ry={6} fill="#3a2c24" />
        <ellipse cx={74} cy={-80} rx={2.2} ry={2.2} fill="#111" />
        {/* ear */}
        <path d="M64 -86 L52 -80 L62 -78 Z" fill={shade} />
        {/* curved horns */}
        <path
          d={bull ? "M68 -92 C66 -110 74 -118 82 -116" : "M68 -92 C68 -104 74 -110 78 -108"}
          stroke="#e8dcc0"
          strokeWidth={bull ? 5 : 4}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={bull ? "M62 -92 C56 -108 60 -118 66 -118" : "M62 -92 C60 -102 63 -108 66 -108"}
          stroke="#cbbd9e"
          strokeWidth={bull ? 5 : 4}
          strokeLinecap="round"
          fill="none"
        />
      </g>
      {/* near legs */}
      {leg(-30, s, body)}
      {leg(46, c, body)}
    </g>
  );
};

/** Walking herder (கோவலர்) with a curved crook staff (கொடுங்கோல்), feet at origin, facing right. */
export const Herder: React.FC<{ phase: number; skin?: string; cloth?: string; wet?: number }> = ({
  phase,
  skin = "#6a4127",
  cloth = "#e9e1cc",
  wet = 0,
}) => {
  const s = Math.sin(phase);
  const hip = { x: 0, y: -86 };
  const foot = (sw: number) => ({ x: hip.x + sw * 22, y: -2 });
  const f1 = foot(s);
  const f2 = foot(-s);
  const bob = Math.abs(Math.cos(phase)) * 3;
  return (
    <g transform={`translate(0 ${-bob})`}>
      {/* back leg */}
      <path d={`M${hip.x} ${hip.y} L${f2.x} ${f2.y}`} stroke={skin} strokeWidth={10} strokeLinecap="round" />
      {/* back arm swinging */}
      <path d={`M-2 -140 L${-10 - s * 12} -100`} stroke={skin} strokeWidth={8} strokeLinecap="round" opacity={0.85} />
      {/* front leg */}
      <path d={`M${hip.x} ${hip.y} L${f1.x} ${f1.y}`} stroke={skin} strokeWidth={11} strokeLinecap="round" />
      {/* veshti / dhoti (knee length) */}
      <path d="M-18 -104 L18 -104 L22 -58 Q0 -50 -20 -58 Z" fill={cloth} />
      <path d="M-18 -104 L18 -104 L22 -58 Q0 -50 -20 -58 Z" fill="#7d8aa0" opacity={wet * 0.35} />
      {/* torso */}
      <path d="M-15 -104 C-18 -130 -14 -146 0 -150 C14 -146 18 -130 16 -104 Z" fill={skin} />
      {/* upper cloth (thundu) across shoulder */}
      <path d="M-14 -146 L16 -108 L10 -104 L-16 -138 Z" fill={cloth} opacity={0.9} />
      {/* head + turban */}
      <circle cx={3} cy={-163} r={13} fill={skin} />
      <path d="M-11 -168 C-10 -182 14 -184 17 -170 C10 -174 -2 -174 -11 -168 Z" fill={cloth} />
      <circle cx={10} cy={-164} r={1.6} fill="#160d08" />
      {/* staff arm + curved crook staff */}
      <path d="M2 -142 L24 -118" stroke={skin} strokeWidth={8} strokeLinecap="round" />
      <path
        d="M14 -2 L30 -206 C32 -226 16 -230 10 -220 C6 -212 12 -206 16 -210"
        stroke="#5a3a1e"
        strokeWidth={5}
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
};
