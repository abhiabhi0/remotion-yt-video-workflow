import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CinematicBrollLayer,
  TopTitleBadge,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";

/**
 * SCENE 01 — THE CENTRAL QUESTION
 * Instant Frame-0 hook: deep cosmic nebula & glowing golden stardust.
 */
export const Scene01: React.FC<SceneComponentProps> = ({
  durationInFrames = 196,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 0, 9);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CinematicBrollLayer
        src="video/AV-YT-Short-hi/scene01.mp4"
        durationInFrames={durationInFrames}
        startScale={1.03}
        endScale={1.11}
        seedPrefix="s01-dust"
      />
      <TopTitleBadge label="ब्रह्म और जगत?" />
    </AbsoluteFill>
  );
};
