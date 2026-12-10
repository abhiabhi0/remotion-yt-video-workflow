import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CinematicBrollLayer,
  TopTitleBadge,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";

/**
 * SCENE 12 — NOT ESCAPING THE WORLD
 * Peaceful silhouette meditating in misty morning nature.
 */
export const Scene12: React.FC<SceneComponentProps> = ({
  durationInFrames = 184,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 9);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CinematicBrollLayer
        src="video/AV-YT-Short-hi/scene12.mp4"
        durationInFrames={durationInFrames}
        startScale={1.05}
        endScale={1.05}
        startX={-16}
        endX={16}
        seedPrefix="s12-dust"
      />
      <TopTitleBadge label="ज्ञान का अर्थ पलायन नहीं" />
    </AbsoluteFill>
  );
};
