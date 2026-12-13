import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AUDIO_FILE, SCENE_FADE, SCENES } from "./lyrics";
import { window01 } from "./util";
import { Intro } from "./scenes/Intro";
import { Monsoon } from "./scenes/Monsoon";
import { Campfire } from "./scenes/Campfire";
import { Recap } from "./scenes/Recap";
import { LyricCard } from "./components/LyricCard";
import { Vignette } from "./components/Vignette";
import "./fonts";

type SceneProps = { t: number };
const ORDER: { key: keyof typeof SCENES; C: React.FC<SceneProps> }[] = [
  { key: "intro", C: Intro },
  { key: "monsoon", C: Monsoon },
  { key: "campfire", C: Campfire },
  { key: "recap", C: Recap },
];

export const Nedunalvadai: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  return (
    <AbsoluteFill style={{ backgroundColor: "#07070c" }}>
      <Audio src={staticFile(AUDIO_FILE)} />
      {ORDER.map(({ key, C }, i) => {
        const s = SCENES[key];
        const first = i === 0;
        const last = i === ORDER.length - 1;
        const start = first ? -10 : s.start;
        const end = last ? s.end + 10 : s.end;
        if (t < start - SCENE_FADE || t > end + SCENE_FADE) return null;
        const o = window01(t, start, end, SCENE_FADE);
        if (o <= 0.001) return null;
        return (
          <AbsoluteFill key={key} style={{ opacity: o }}>
            <C t={t} />
          </AbsoluteFill>
        );
      })}
      <LyricCard t={t} />
      <Vignette />
    </AbsoluteFill>
  );
};
