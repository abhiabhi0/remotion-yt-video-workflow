import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CinematicBrollLayer,
  TopTitleBadge,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";

/**
 * SCENE 14 — THE REALIZATION OF ADVAITA
 * Radiant calm golden horizon echoing the cosmic unity of Scene 01.
 */
export const Scene14: React.FC<SceneComponentProps> = ({
  durationInFrames = 575,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 9, 0);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CinematicBrollLayer
        src="video/AV-YT-Short-hi/scene14.mp4"
        durationInFrames={durationInFrames}
        startScale={1.08}
        endScale={1.01}
        seedPrefix="s14-dust"
      />
      <TopTitleBadge label="यही अद्वैत है • अनेकता में एक" />
    </AbsoluteFill>
  );
};
