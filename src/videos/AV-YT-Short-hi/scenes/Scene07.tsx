import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import {
  CameraStage,
  ChiaroscuroBackdrop,
  GradedPhotoLayer,
  PhilosophicalTitle,
  SafeVisualStage,
  SandstoneArchFrame,
  useAudioSync,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";
import { CLAMP, COLORS } from "./constants";

/**
 * SCENE 07 (Scene G) — SECOND CURIOSITY HOOK (48.20s -> 52.00s)
 * "लेकिन रुकिए! इसका अगला लेवल और भी गहरा है।"
 */
export const Scene07: React.FC<SceneComponentProps> = ({
  durationInFrames,
  sceneStartSec,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 6, 8);
  const { timeSec, progressBetween } = useAudioSync(sceneStartSec);

  const expand = progressBetween(48.35, 51.6, Easing.inOut(Easing.cubic));
  const hookIn = progressBetween(48.35, 48.95, Easing.out(Easing.cubic));
  const hookOut = progressBetween(49.45, 49.95, Easing.inOut(Easing.sin));
  const deepIn = progressBetween(49.75, 50.55, Easing.out(Easing.cubic));

  const portalWidth = interpolate(expand, [0, 1], [68, 420], CLAMP);
  const portalHeight = interpolate(expand, [0, 1], [260, 480], CLAMP);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CameraStage
        durationInFrames={durationInFrames}
        startScale={1.0}
        endScale={1.16}
        origin="50% 46%"
      >
        <ChiaroscuroBackdrop
          lampOpacity={0.34 + 0.16 * expand}
          lampY="46%"
          beamOpacity={0.18}
          darkness={0.82}
        />
        <GradedPhotoLayer
          src="images/shared/temples/shaiva_temple_sanctum.jpg"
          durationInFrames={durationInFrames}
          opacity={0.28 + 0.24 * expand}
          startScale={1.06}
          endScale={1.18}
          brightness={0.55}
        />
      </CameraStage>

      <SafeVisualStage>
        <SandstoneArchFrame
          opacity={0.75}
          spread={interpolate(expand, [0, 1], [0, 86], CLAMP)}
        />

        {/* Expanding nested sanctuary portal thresholds */}
        {[1, 0.72, 0.46].map((factor, idx) => (
          <rect
            key={idx}
            x={425 - (portalWidth * factor) / 2}
            y={540 - (portalHeight * factor) / 2}
            width={portalWidth * factor}
            height={portalHeight * factor}
            rx={28 * factor}
            fill={idx === 2 ? "#0E0907" : "none"}
            fillOpacity={idx === 2 ? 0.68 : 0}
            stroke={idx === 0 ? COLORS.gold : COLORS.amber}
            strokeWidth={idx === 0 ? 1.8 : 1.1}
            strokeOpacity={0.55 - idx * 0.12}
          />
        ))}
      </SafeVisualStage>

      {timeSec < 50.0 ? (
        <PhilosophicalTitle
          text="लेकिन रुकिए!"
          top={246}
          fontSize={64}
          color={COLORS.amber}
          opacity={hookIn * (1 - hookOut)}
          scale={interpolate(hookIn, [0, 1], [0.92, 1], CLAMP)}
        />
      ) : null}

      <PhilosophicalTitle
        text="एक और गहरा रहस्य..."
        subtext="विचारों से भी परे की अवस्था"
        top={238}
        fontSize={54}
        color={COLORS.ivory}
        opacity={deepIn}
        translateY={interpolate(deepIn, [0, 1], [16, 0], CLAMP)}
      />
    </AbsoluteFill>
  );
};
