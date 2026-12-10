import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CinematicBrollLayer,
  TopTitleBadge,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";

/**
 * SCENE 04 — THE TEACHING OF VASISHTHA
 * Warm glowing candlelight / serene temple atmosphere.
 */
export const Scene04: React.FC<SceneComponentProps> = ({
  durationInFrames = 268,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 9);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CinematicBrollLayer
        src="video/AV-YT-Short-hi/scene04.mp4"
        durationInFrames={durationInFrames}
        startScale={1.01}
        endScale={1.08}
        seedPrefix="s04-dust"
      />
      <TopTitleBadge label="महर्षि वशिष्ठ का अद्वैत ज्ञान" />
    </AbsoluteFill>
  );
};
