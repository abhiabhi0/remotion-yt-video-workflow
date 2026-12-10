import React from "react";
import { AbsoluteFill } from "remotion";
import {
  CinematicBrollLayer,
  TopTitleBadge,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";

/**
 * SCENE 02 — THE EXPERIENCE OF SEPARATION
 * Misty mountains, river, and forest silhouette at twilight.
 */
export const Scene02: React.FC<SceneComponentProps> = ({
  durationInFrames = 245,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 9);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CinematicBrollLayer
        src="video/AV-YT-Short-hi/scene02.mp4"
        durationInFrames={durationInFrames}
        startScale={1.06}
        endScale={1.06}
        startX={18}
        endX={-18}
        seedPrefix="s02-dust"
      />
      <TopTitleBadge label="अलग-अलग नाम और रूप" />
    </AbsoluteFill>
  );
};
