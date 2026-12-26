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
 * SCENE 06 (Scene F) — UNMESH (39.00s -> 48.20s, 3 beats)
 * "और जैसे ही आप उस खाली गैप में टिकते हैं... अचानक बिजली की चमक की तरह
 *  परम चेतना का अनुभव होता है, जिसे शास्त्रों में 'उन्मेष' कहा गया है।"
 */
export const Scene06: React.FC<SceneComponentProps> = ({
  durationInFrames,
  sceneStartSec,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 8);
  const { timeSec, progressBetween } = useAudioSync(sceneStartSec);

  // Beat F1 (39.00 -> 42.35s): Narrowing vertical band of anticipation
  const slitNarrow = progressBetween(39.1, 42.2, Easing.inOut(Easing.sin));

  // Beat F2 (42.35 -> 45.40s): Single refined golden-ivory dawn illumination at "बिजली की चमक"
  const flashUp = progressBetween(42.35, 42.95, Easing.out(Easing.cubic));
  const flashSettle = progressBetween(42.95, 45.0, Easing.inOut(Easing.sin));
  const peakLight = flashUp * (1 - 0.62 * flashSettle);

  // Beat F3 (45.40 -> 48.20s): "उन्मेष" title settled in deep luminous temple depth
  const unmeshIn = progressBetween(45.6, 46.5, Easing.out(Easing.cubic));

  const slitWidth =
    timeSec < 42.35
      ? interpolate(slitNarrow, [0, 1], [34, 6], CLAMP)
      : interpolate(flashUp, [0, 1], [6, 380], CLAMP);

  const curtainShift = interpolate(flashUp, [0, 1], [0, 320], CLAMP);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CameraStage
        durationInFrames={durationInFrames}
        startScale={1.0}
        endScale={1.09}
        origin="50% 45%"
      >
        <ChiaroscuroBackdrop
          lampOpacity={0.18 + 0.56 * peakLight}
          lampY="42%"
          beamOpacity={0.05 + 0.36 * peakLight}
          darkness={0.88 - 0.3 * peakLight}
        />

        {/* Temple sanctum revealed gently by the Unmesh illumination */}
        <GradedPhotoLayer
          src="shared/images/temples/shaiva_temple_sanctum.jpg"
          durationInFrames={durationInFrames}
          opacity={0.06 + 0.58 * flashUp * (1 - 0.15 * flashSettle)}
          startScale={1.05}
          endScale={1.12}
          brightness={0.78}
        />
      </CameraStage>

      {/* Painterly vertical golden-ivory light veil (soft blurred glow, never a hard pill) */}
      <div
        style={{
          position: "absolute",
          left: 505 - Math.max(40, slitWidth * 1.3) / 2,
          top: 210,
          width: Math.max(40, slitWidth * 1.3),
          height: 840,
          background: `radial-gradient(ellipse at 50% 45%, rgba(244, 233, 216, ${0.42 + 0.45 * peakLight}) 0%, rgba(214, 155, 84, ${0.24 + 0.34 * peakLight}) 42%, transparent 74%)`,
          filter: "blur(26px)",
          mixBlendMode: "screen",
          pointerEvents: "none",
        }}
      />

      {/* Crisp thin central golden-ivory filament in Beat F1 -> dissolves on illumination */}
      {timeSec < 43.3 ? (
        <div
          style={{
            position: "absolute",
            left: 505 - Math.max(2, slitWidth * 0.08) / 2,
            top: 310,
            width: Math.max(2, slitWidth * 0.08),
            height: 620,
            borderRadius: 99,
            background: `linear-gradient(180deg, transparent 0%, rgba(244, 233, 216, ${0.85 * (1 - flashSettle)}) 48%, transparent 100%)`,
            boxShadow: `0 0 28px rgba(214, 155, 84, ${0.7 * (1 - flashSettle)})`,
            pointerEvents: "none",
          }}
        />
      ) : null}

      <SafeVisualStage>
        {/* Soft feathered shadow curtains parting smoothly on Unmesh */}
        <defs>
          <linearGradient id="curtain-l" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#100A08" stopOpacity={0.96} />
            <stop offset="85%" stopColor="#100A08" stopOpacity={0.92} />
            <stop offset="100%" stopColor="#100A08" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="curtain-r" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#100A08" stopOpacity={0} />
            <stop offset="15%" stopColor="#100A08" stopOpacity={0.92} />
            <stop offset="100%" stopColor="#100A08" stopOpacity={0.96} />
          </linearGradient>
        </defs>

        <rect
          x={-180 - curtainShift}
          y={-180}
          width={605 - slitWidth * 0.35}
          height={1200}
          fill="url(#curtain-l)"
          opacity={1 - 0.85 * flashUp}
        />
        <rect
          x={425 + slitWidth * 0.35 + curtainShift}
          y={-180}
          width={605}
          height={1200}
          fill="url(#curtain-r)"
          opacity={1 - 0.85 * flashUp}
        />

        <SandstoneArchFrame
          opacity={0.18 + 0.62 * flashUp}
          spread={interpolate(flashUp, [0, 1], [0, 44], CLAMP)}
        />
      </SafeVisualStage>

      <PhilosophicalTitle
        text="उन्मेष"
        subtext="चेतना का अचानक उन्मीलन"
        top={410}
        fontSize={80}
        color={COLORS.ivory}
        opacity={unmeshIn}
        scale={interpolate(unmeshIn, [0, 1], [0.94, 1], CLAMP)}
      />
    </AbsoluteFill>
  );
};
