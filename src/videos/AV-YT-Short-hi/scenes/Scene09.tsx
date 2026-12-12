import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import {
  CameraStage,
  ChiaroscuroBackdrop,
  MeditatingSilhouette,
  PhilosophicalTitle,
  SafeVisualStage,
  useAudioSync,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";
import { CLAMP, COLORS } from "./constants";

/**
 * SCENE 09 (Scene I) — SHUNYA BHAVANA (67.25s -> 73.30s)
 * "इसे कहते हैं 'शून्य भावना'। यहाँ न कोई विचार है, न कोई उलझन—सिर्फ गहरी, शुद्ध शांति।"
 */
export const Scene09: React.FC<SceneComponentProps> = ({
  durationInFrames,
  sceneStartSec,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 10, 10);
  const { progressBetween } = useAudioSync(sceneStartSec);

  const titleIn = progressBetween(68.1, 69.2, Easing.out(Easing.sin));
  const subIn = progressBetween(70.2, 71.4, Easing.out(Easing.sin));

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CameraStage
        durationInFrames={durationInFrames}
        startScale={1.03}
        endScale={1.0}
        origin="50% 58%"
      >
        {/* Expansive, warm minimalist deep-espresso stillness */}
        <ChiaroscuroBackdrop
          lampOpacity={0.22}
          lampX="50%"
          lampY="62%"
          beamOpacity={0.04}
          darkness={0.86}
          grainOpacity={0.03}
        />
      </CameraStage>

      <SafeVisualStage>
        <defs>
          <radialGradient id="shunya-hearth-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.amber} stopOpacity={0.14} />
            <stop offset="58%" stopColor={COLORS.copper} stopOpacity={0.05} />
            <stop offset="100%" stopColor={COLORS.amber} stopOpacity={0} />
          </radialGradient>
        </defs>
        {/* Seamless warm horizon glow behind the quietly seated figure */}
        <ellipse
          cx={425}
          cy={640}
          rx={260}
          ry={160}
          fill="url(#shunya-hearth-glow)"
        />

        {/* Quietly illuminated seated silhouette nestled in generous negative space */}
        <MeditatingSilhouette
          cx={425}
          cy={650}
          scale={0.88}
          variant="seeker"
          rimOpacity={0.62}
          opacity={0.92}
        />
      </SafeVisualStage>

      <PhilosophicalTitle
        text="शून्य भावना"
        top={310}
        fontSize={70}
        color={COLORS.gold}
        opacity={titleIn}
        translateY={interpolate(titleIn, [0, 1], [12, 0], CLAMP)}
      />

      <PhilosophicalTitle
        text="न विचार • न उलझन • केवल शांति"
        top={420}
        fontSize={32}
        color={COLORS.parchment}
        opacity={subIn * 0.88}
      />
    </AbsoluteFill>
  );
};
