import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CinematicBrollLayer,
  TopTitleBadge,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";

/**
 * SCENE 13 — DESIRE, ATTACHMENT AND EGO
 * Sequential contrast: turbulent storm clouds cross-dissolving into a still lake reflection.
 */
export const Scene13: React.FC<SceneComponentProps> = ({
  durationInFrames = 556,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 9);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CinematicBrollLayer
        src="video/AV-YT-Short-hi/scene13.mp4"
        durationInFrames={durationInFrames}
        startScale={1.07}
        endScale={1.01}
        seedPrefix="s13-dust"
      />
      <TopTitleBadge label="आसक्ति से शांति • अहंकार से मुक्ति" />
    </AbsoluteFill>
  );
};
