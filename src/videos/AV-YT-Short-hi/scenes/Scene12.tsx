import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import {
  CameraStage,
  ChiaroscuroBackdrop,
  GradedPhotoLayer,
  PhilosophicalTitle,
  SafeVisualStage,
  SandstoneArchFrame,
  SubtleEmberMotes,
  useAudioSync,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";
import { CLAMP, COLORS, DEVANAGARI_FONT_FAMILY } from "./constants";

/**
 * SCENE 12 (Scene L) — FINAL REFLECTION & CTA (85.85s -> 90.28s)
 * "क्या आपको वो शांति महसूस हुई? कमेंट में 'हर हर महादेव' लिखकर ज़रूर बताइए!"
 */
export const Scene12: React.FC<SceneComponentProps> = ({
  durationInFrames,
  sceneStartSec,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 10, 0);
  const { progressBetween } = useAudioSync(sceneStartSec);

  const warmthReturn = progressBetween(85.85, 87.4, Easing.out(Easing.sin));
  const questionIn = progressBetween(85.95, 86.75, Easing.out(Easing.cubic));
  const questionFade = progressBetween(87.35, 87.95, Easing.inOut(Easing.sin));
  const ctaIn = progressBetween(87.75, 88.6, Easing.out(Easing.cubic));

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CameraStage
        durationInFrames={durationInFrames}
        startScale={1.06}
        endScale={1.0}
        origin="50% 45%"
      >
        <ChiaroscuroBackdrop
          lampOpacity={0.14 + 0.38 * warmthReturn}
          lampY="50%"
          beamOpacity={0.04 + 0.16 * warmthReturn}
          darkness={0.76}
        />
        <GradedPhotoLayer
          src="images/AV-YT-Short-hi/shaiva_temple_sanctum.jpg"
          durationInFrames={durationInFrames}
          opacity={0.56 * warmthReturn}
          startScale={1.06}
          endScale={1.0}
          objectPosition="50% 44%"
          brightness={0.68}
        />
      </CameraStage>

      <SafeVisualStage>
        <SandstoneArchFrame opacity={0.58 * warmthReturn} spread={36} />
        <SubtleEmberMotes
          count={10}
          seed="s12-warm"
          cx={425}
          cy={540}
          spreadX={220}
          spreadY={180}
          opacity={0.38 * warmthReturn}
        />
      </SafeVisualStage>

      <PhilosophicalTitle
        text="क्या आपने वो शांति महसूस की?"
        top={370}
        fontSize={52}
        color={COLORS.ivory}
        opacity={questionIn * (1 - questionFade)}
      />

      {ctaIn > 0.01 ? (
        <div
          style={{
            position: "absolute",
            top: 375,
            left: 100,
            width: 810,
            textAlign: "center",
            opacity: ctaIn,
            transform: `translateY(${interpolate(ctaIn, [0, 1], [14, 0], CLAMP)}px)`,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontFamily: DEVANAGARI_FONT_FAMILY,
              fontSize: 68,
              fontWeight: 700,
              color: COLORS.gold,
              textShadow:
                "0 6px 28px rgba(10, 6, 5, 0.94), 0 0 28px rgba(198, 161, 91, 0.34)",
            }}
          >
            हर हर महादेव
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: DEVANAGARI_FONT_FAMILY,
              fontSize: 30,
              fontWeight: 500,
              color: COLORS.parchment,
              opacity: 0.9,
              textShadow: "0 4px 16px rgba(10, 6, 5, 0.94)",
            }}
          >
            कमेंट में ज़रूर बताइए
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
