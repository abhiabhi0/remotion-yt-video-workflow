import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import {
  AtmosphericVideoLayer,
  CameraStage,
  ChiaroscuroBackdrop,
  MeditatingSilhouette,
  PhilosophicalTitle,
  SafeVisualStage,
  ThoughtRibbon,
  useAudioSync,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";
import { CLAMP, COLORS } from "./constants";

/**
 * SCENE 01 (Scene A) — OPENING PATTERN INTERRUPT (0.00s -> 5.15s)
 * "मेडिटेशन में विचारों को रोकने की कोशिश करना... आपकी सबसे बड़ी गलती है!"
 */
export const Scene01: React.FC<SceneComponentProps> = ({
  durationInFrames,
  sceneStartSec,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 0, 6);
  const { frame, timeSec, progressBetween } = useAudioSync(sceneStartSec);

  // Sharp interruption right at "सबसे बड़ी गलती" (~3.65s)
  const interrupt = progressBetween(3.55, 3.85, Easing.out(Easing.cubic));
  const afterShock = progressBetween(3.65, 4.35, Easing.out(Easing.sin));

  // Before interrupt, ribbons swirl tightly; on interrupt they freeze & split outward
  const swirlTime =
    timeSec < 3.65
      ? timeSec
      : 3.65 + (timeSec - 3.65) * 0.14;
  const splitOffset = interpolate(interrupt, [0, 1], [0, 145], CLAMP);
  const ribbonFade = interpolate(afterShock, [0, 1], [0.92, 0.34], CLAMP);

  // Subtle amber vertical fracture line on interruption
  const crackOpacity =
    interpolate(timeSec, [3.55, 3.72, 4.45], [0, 0.95, 0], CLAMP);
  const titleOpacity = progressBetween(3.62, 3.92, Easing.out(Easing.cubic));
  const titleScale = interpolate(titleOpacity, [0, 1], [1.14, 1], CLAMP);

  const ribbonAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CameraStage
        durationInFrames={durationInFrames}
        startScale={1}
        endScale={timeSec < 3.65 ? 1.08 : 1.04}
        origin="50% 45%"
      >
        <ChiaroscuroBackdrop
          lampOpacity={0.32 + 0.18 * crackOpacity}
          lampY="42%"
          beamOpacity={0.08}
          darkness={0.84}
        />
        <AtmosphericVideoLayer
          src="av-legacy-short-hi/short-hi-01/assets/video/dark_smoke.mp4"
          opacity={0.22 * (1 - 0.55 * interrupt)}
          scale={1.18}
        />
      </CameraStage>

      <SafeVisualStage>
        {/* Central meditating figure under mental pressure */}
        <MeditatingSilhouette
          cx={425}
          cy={500}
          scale={1.06}
          rimOpacity={0.55 + 0.35 * interrupt}
          opacity={0.96}
        />

        {/* Swirling overlapping calligraphic ink & amber thought ribbons */}
        <g opacity={ribbonFade}>
          {ribbonAngles.map((baseDeg, i) => {
            const direction = i % 2 === 0 ? 1 : -1;
            const radius = 148 + (i % 3) * 46 + splitOffset * (0.7 + (i % 2) * 0.35);
            const rot = baseDeg + swirlTime * (52 + i * 7) * direction;
            const wave = Math.sin(swirlTime * 3.8 + i) * 26;
            const yShift = -65 + (i % 4) * 32;
            const d = `M ${-radius} ${wave} C ${-radius * 0.45} ${-70 - wave}, ${radius * 0.45} ${70 + wave}, ${radius} ${-wave}`;
            return (
              <g
                key={i}
                transform={`translate(425, ${460 + yShift}) rotate(${rot * 0.38})`}
              >
                <ThoughtRibbon
                  d={d}
                  strokeWidth={i % 3 === 0 ? 3.2 : 2.1}
                  color={i % 2 === 0 ? COLORS.amber : COLORS.copper}
                  glowColor={COLORS.copper}
                  opacity={0.82 - (i % 3) * 0.14}
                />
              </g>
            );
          })}
        </g>

        {/* Subtle amber tension pulse ring tightening before interrupt */}
        <circle
          cx={425}
          cy={420}
          r={interpolate(timeSec, [0, 3.55], [240, 152], CLAMP) + splitOffset}
          fill="none"
          stroke={COLORS.amber}
          strokeWidth={1.2}
          strokeDasharray="8 16"
          strokeOpacity={0.35 * (1 - interrupt)}
        />

        {/* Sharp vertical golden interruption fracture at "सबसे बड़ी गलती" */}
        {crackOpacity > 0.01 ? (
          <g opacity={crackOpacity}>
            <line
              x1={425}
              y1={205}
              x2={425}
              y2={760}
              stroke={COLORS.amber}
              strokeWidth={10}
              strokeOpacity={0.28}
            />
            <line
              x1={425}
              y1={215}
              x2={425}
              y2={730}
              stroke={COLORS.ivory}
              strokeWidth={2.4}
            />
          </g>
        ) : null}
      </SafeVisualStage>

      {/* Subtle subtle opening hook anchor (fades before interrupt) */}
      <PhilosophicalTitle
        text="मन को रोकना?"
        top={236}
        fontSize={44}
        color={COLORS.parchment}
        opacity={
          interpolate(frame, [0, 10], [0.85, 0.92], CLAMP) *
          (1 - progressBetween(3.35, 3.65))
        }
      />

      {/* Sharp cinematic interruption typography */}
      <PhilosophicalTitle
        text="सबसे बड़ी गलती?"
        subtext="विचारों से लड़ना समाधान नहीं"
        top={246}
        fontSize={64}
        color={COLORS.ivory}
        opacity={titleOpacity}
        scale={titleScale}
      />
    </AbsoluteFill>
  );
};
