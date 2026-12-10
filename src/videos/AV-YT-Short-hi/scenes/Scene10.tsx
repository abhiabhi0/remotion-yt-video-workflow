import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CinematicBrollLayer,
  TopTitleBadge,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";

/**
 * SCENE 10 — APPLY THE METAPHOR TO THE WORLD
 * Majestic aerial view of mountains illuminated by golden sunrise light.
 */
export const Scene10: React.FC<SceneComponentProps> = ({
  durationInFrames = 269,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 9);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CinematicBrollLayer
        src="video/AV-YT-Short-hi/scene10.mp4"
        durationInFrames={durationInFrames}
        startScale={1.09}
        endScale={1.01}
        seedPrefix="s10-dust"
      />
      <TopTitleBadge label="ब्रह्म ही परम आधार है" />
    </AbsoluteFill>
  );
};
