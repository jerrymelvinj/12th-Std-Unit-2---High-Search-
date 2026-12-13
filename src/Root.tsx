import React from "react";
import { Composition } from "remotion";
import { Nedunalvadai } from "./Video";
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from "./lyrics";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Nedunalvadai"
    component={Nedunalvadai}
    durationInFrames={DURATION_IN_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
