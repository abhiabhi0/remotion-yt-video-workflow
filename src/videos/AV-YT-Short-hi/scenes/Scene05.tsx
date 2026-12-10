import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CinematicBrollLayer,
  TopTitleBadge,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";

/**
 * SCENE 05 — THE TWO METAPHORS
 * Dramatic dark-blue ocean wave rising and curling in slow motion.
 */
export const Scene05: React.FC<SceneComponentProps> = ({
  durationInFrames = 329,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 9);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CinematicBrollLayer
        src="video/AV-YT-Short-hi/scene05.mp4"
        durationInFrames={durationInFrames}
        startScale={1.08}
        endScale={1.02}
        seedPrefix="s05-dust"
      />
      <TopTitleBadge label="सोना और कंगन • जल और लहर" />
    </AbsoluteFill>
  );
};
