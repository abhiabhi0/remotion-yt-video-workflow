import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CinematicBrollLayer,
  TopTitleBadge,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";

/**
 * SCENE 07 — THE UNDERLYING SUBSTANCE
 * Glowing molten liquid gold flowing in slow motion.
 */
export const Scene07: React.FC<SceneComponentProps> = ({
  durationInFrames = 91,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 9);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CinematicBrollLayer
        src="video/AV-YT-Short-hi/scene07.mp4"
        durationInFrames={durationInFrames}
        startScale={1.07}
        endScale={1.01}
        seedPrefix="s07-dust"
      />
      <TopTitleBadge label="मूल सत्ता — सोना" />
    </AbsoluteFill>
  );
};
