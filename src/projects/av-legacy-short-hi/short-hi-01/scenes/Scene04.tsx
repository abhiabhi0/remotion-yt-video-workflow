import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import {
  CameraStage,
  ChiaroscuroBackdrop,
  PhilosophicalTitle,
  SafeVisualStage,
  SubtleEmberMotes,
  ThoughtRibbon,
  useAudioSync,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";
import { CLAMP, COLORS, DEVANAGARI_FONT_FAMILY } from "./constants";

/**
 * SCENE 04 (Scene D) — THE GAP BETWEEN THOUGHTS (19.60s -> 31.90s, 3 beats)
 * "इसे कहते हैं: दो विचारों के बीच का गैप। ध्यान से समझिए—जब आपके दिमाग में
 *  एक विचार खत्म होता है और दूसरा शुरू होता है... उन दोनों के बीच एक बहुत बारीक, खाली पल होता है।"
 */
export const Scene04: React.FC<SceneComponentProps> = ({
  durationInFrames,
  sceneStartSec,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 8);
  const { timeSec, progressBetween } = useAudioSync(sceneStartSec);

  // Beat D1 (19.60 -> 23.20s): Introduce two distinct luminous ribbons & central gap
  const intro = progressBetween(19.75, 21.0, Easing.out(Easing.cubic));

  // Beat D2 (23.20 -> 28.10s): Thought 1 glides & fades out (25.2-26.4s), pause, Thought 2 rises (26.6-28.0s)
  const t1FadeOut = progressBetween(24.9, 26.35, Easing.inOut(Easing.cubic));
  const t2RiseIn = progressBetween(26.65, 28.0, Easing.out(Easing.cubic));

  // Beat D3 (28.10 -> 31.90s): Focus narrows into the pure empty interval between them
  const zoomToGap = progressBetween(28.2, 31.5, Easing.inOut(Easing.sin));

  // Thought 1 visibility: visible in Beat D1, then fades out cleanly in Beat D2, subtle echo in Beat D3
  const leftOpacity =
    timeSec < 24.9
      ? intro * 0.92
      : timeSec < 28.1
        ? 0.92 * (1 - t1FadeOut)
        : interpolate(zoomToGap, [0, 0.5], [0.12, 0.34], CLAMP);

  // Thought 2 visibility: visible in Beat D1, dims briefly at 23.5s, re-emerges on cue at 26.65s
  const rightDim = progressBetween(23.1, 24.4, Easing.out(Easing.sin));
  const rightOpacity =
    timeSec < 23.1
      ? intro * 0.92
      : timeSec < 26.65
        ? 0.92 * (1 - 0.85 * rightDim)
        : 0.14 + 0.78 * t2RiseIn;

  // Gap width subtly tightens when highlighting "बहुत बारीक, खाली पल"
  const halfGap = interpolate(zoomToGap, [0, 1], [54, 34], CLAMP);
  const gapBorderGlow = 0.35 + 0.55 * zoomToGap;

  const t1Drift = Math.sin(timeSec * 2.1) * 14;
  const t2Drift = Math.cos(timeSec * 2.1) * 14;

  // Thought 1 fades leftward as it ends; Thought 2 emerges from right
  const leftXShift = interpolate(t1FadeOut, [0, 1], [0, -34], CLAMP);
  const rightXShift = interpolate(t2RiseIn, [0, 1], [34, 0], CLAMP);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CameraStage
        durationInFrames={durationInFrames}
        startScale={1.0}
        endScale={1.13}
        origin="50% 48%"
      >
        <ChiaroscuroBackdrop
          lampOpacity={0.18 + 0.14 * zoomToGap}
          lampX="50%"
          lampY="48%"
          beamOpacity={0.04}
          darkness={0.88}
        />
      </CameraStage>

      <SafeVisualStage>
        {/* Subtle distant embers on the dissolving left thought only (never inside the gap!) */}
        <SubtleEmberMotes
          count={8}
          seed="s04-left-ember"
          cx={210}
          cy={470}
          spreadX={110}
          spreadY={80}
          opacity={0.45 * leftOpacity}
        />

        {/* LEFT THOUGHT FORM (fades before next arises) */}
        <g transform={`translate(${leftXShift}, 0)`} opacity={leftOpacity}>
          <ThoughtRibbon
            d={`M 45 ${470 + t1Drift} C 150 ${415 - t1Drift}, 265 ${525 + t1Drift}, ${425 - halfGap - 8} 470`}
            strokeWidth={4.5}
            color={COLORS.amber}
            glowColor={COLORS.copper}
          />
          <ThoughtRibbon
            d={`M 75 ${496 - t1Drift * 0.6} C 180 ${452 + t1Drift}, 280 ${520 - t1Drift}, ${425 - halfGap - 14} 482`}
            strokeWidth={2}
            color={COLORS.parchment}
            glowColor={COLORS.amber}
            opacity={0.65}
          />
        </g>

        {/* RIGHT THOUGHT FORM (emerges after the empty interval) */}
        <g transform={`translate(${rightXShift}, 0)`} opacity={rightOpacity}>
          <ThoughtRibbon
            d={`M ${425 + halfGap + 8} 470 C 585 ${415 + t2Drift}, 700 ${525 - t2Drift}, 805 ${470 - t2Drift}`}
            strokeWidth={4.5}
            color={COLORS.gold}
            glowColor={COLORS.copper}
          />
          <ThoughtRibbon
            d={`M ${425 + halfGap + 14} 484 C 570 ${450 - t2Drift}, 685 ${518 + t2Drift}, 775 ${492 + t2Drift * 0.6}`}
            strokeWidth={2}
            color={COLORS.parchment}
            glowColor={COLORS.gold}
            opacity={0.65}
          />
        </g>

        {/* THE EMPTY INTERVAL — framed solely by two hairline golden verticals; ZERO clutter inside */}
        <g opacity={intro * gapBorderGlow}>
          <line
            x1={425 - halfGap}
            y1={350}
            x2={425 - halfGap}
            y2={590}
            stroke={COLORS.gold}
            strokeWidth={1.6}
            strokeOpacity={0.75}
          />
          <line
            x1={425 + halfGap}
            y1={350}
            x2={425 + halfGap}
            y2={590}
            stroke={COLORS.gold}
            strokeWidth={1.6}
            strokeOpacity={0.75}
          />
          {/* Subtle top & bottom bracket ticks */}
          <path
            d={`M ${425 - halfGap} 350 L ${425 - halfGap + 12} 350 M ${425 + halfGap - 12} 350 L ${425 + halfGap} 350`}
            stroke={COLORS.amber}
            strokeWidth={1.4}
          />
          <path
            d={`M ${425 - halfGap} 590 L ${425 - halfGap + 12} 590 M ${425 + halfGap - 12} 590 L ${425 + halfGap} 590`}
            stroke={COLORS.amber}
            strokeWidth={1.4}
          />
        </g>
      </SafeVisualStage>

      {/* Small clear Hindi label above the empty interval */}
      <div
        style={{
          position: "absolute",
          top: 472,
          left: 80,
          width: 850,
          textAlign: "center",
          fontFamily: DEVANAGARI_FONT_FAMILY,
          fontSize: 28,
          fontWeight: 600,
          color: COLORS.gold,
          letterSpacing: "0.02em",
          opacity: intro * (0.78 + 0.22 * zoomToGap),
          textShadow: "0 4px 16px rgba(10, 6, 5, 0.95)",
          pointerEvents: "none",
        }}
      >
        दो विचारों के बीच
      </div>

      <PhilosophicalTitle
        text="दो विचारों के बीच का गैप"
        subtext={timeSec >= 28.1 ? "एक सूक्ष्म, शांत, खाली पल" : undefined}
        top={238}
        fontSize={48}
        color={COLORS.ivory}
        opacity={intro}
      />
    </AbsoluteFill>
  );
};
