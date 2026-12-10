import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CinematicBrollLayer,
  TopTitleBadge,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";

/**
 * SCENE 08 — FORMS CHANGE
 * Glowing golden sparks / hot metal being shaped in dark workshop.
 */
export const Scene08: React.FC<SceneComponentProps> = ({
  durationInFrames = 177,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 9);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CinematicBrollLayer
        src="video/AV-YT-Short-hi/scene08.mp4"
        durationInFrames={durationInFrames}
        startScale={1.02}
        endScale={1.09}
        seedPrefix="s08-dust"
      />
      <TopTitleBadge label="रूप बदलता है" />
    </AbsoluteFill>
  );
};
