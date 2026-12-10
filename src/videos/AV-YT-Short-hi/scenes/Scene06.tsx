import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CinematicBrollLayer,
  TopTitleBadge,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";

/**
 * SCENE 06 — THE ORNAMENT
 * Macro close-up of ornate gold jewelry glowing under warm dark directional light.
 */
export const Scene06: React.FC<SceneComponentProps> = ({
  durationInFrames = 187,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 9);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CinematicBrollLayer
        src="video/AV-YT-Short-hi/scene06.mp4"
        durationInFrames={durationInFrames}
        startScale={1.02}
        endScale={1.1}
        seedPrefix="s06-dust"
      />
      <TopTitleBadge label="नाम और आकार" />
    </AbsoluteFill>
  );
};
