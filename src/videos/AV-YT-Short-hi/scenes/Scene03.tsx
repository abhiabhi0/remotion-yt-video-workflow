import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CinematicBrollLayer,
  TopTitleBadge,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";

/**
 * SCENE 03 — QUESTIONING THE SEPARATION
 * Golden sunbeams piercing through dark mist/clouds.
 */
export const Scene03: React.FC<SceneComponentProps> = ({
  durationInFrames = 90,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 9);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CinematicBrollLayer
        src="video/AV-YT-Short-hi/scene03.mp4"
        durationInFrames={durationInFrames}
        startScale={1.02}
        endScale={1.09}
        seedPrefix="s03-dust"
      />
      <TopTitleBadge label="क्या सत्ता भी अलग है?" />
    </AbsoluteFill>
  );
};
