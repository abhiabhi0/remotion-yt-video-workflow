import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CinematicBrollLayer,
  TopTitleBadge,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";

/**
 * SCENE 09 — WHAT REMAINS
 * Warm golden light bokeh & shimmering ripples in slow motion.
 */
export const Scene09: React.FC<SceneComponentProps> = ({
  durationInFrames = 91,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 9);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CinematicBrollLayer
        src="video/AV-YT-Short-hi/scene09.mp4"
        durationInFrames={durationInFrames}
        startScale={1.08}
        endScale={1.01}
        seedPrefix="s09-dust"
      />
      <TopTitleBadge label="सत्ता वही रहती है" />
    </AbsoluteFill>
  );
};
