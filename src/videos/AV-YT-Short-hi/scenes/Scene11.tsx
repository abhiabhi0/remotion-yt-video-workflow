import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CinematicBrollLayer,
  TopTitleBadge,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";

/**
 * SCENE 11 — NAMES AND FORMS
 * Calm starry night sky / consciousness behind manifold forms.
 */
export const Scene11: React.FC<SceneComponentProps> = ({
  durationInFrames = 300,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 9);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CinematicBrollLayer
        src="video/AV-YT-Short-hi/scene11.mp4"
        durationInFrames={durationInFrames}
        startScale={1.01}
        endScale={1.08}
        seedPrefix="s11-dust"
      />
      <TopTitleBadge label="नाम और रूप • एक परम चेतना" />
    </AbsoluteFill>
  );
};
