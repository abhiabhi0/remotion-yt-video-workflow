import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import {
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
 * SCENE 05 (Scene E) — STOP FIGHTING / ANALOCHANA (31.90s -> 39.00s)
 * "शिव कहते हैं: विचारों को धक्का मत दो, बस सहजता से उन पर ध्यान देना छोड़ दो।
 *  तंत्र में इसे 'अनालोचन' कहते हैं।"
 */
export const Scene05: React.FC<SceneComponentProps> = ({
  durationInFrames,
  sceneStartSec,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 8);
  const { timeSec, progressBetween } = useAudioSync(sceneStartSec);

  const driftProgress = progressBetween(31.9, 38.9, Easing.linear);
  const labelOneIn = progressBetween(33.2, 34.0, Easing.out(Easing.cubic));
  const labelTwoIn = progressBetween(36.9, 37.8, Easing.out(Easing.cubic));

  // Ribbons glide calmly left-to-right past the unmoving observer without resistance
  const passes = [
    { y: 260, speed: 1.0, phase: 0.0, stroke: 2.8, col: COLORS.amber },
    { y: 340, speed: 0.85, phase: 1.4, stroke: 2.0, col: COLORS.sandstone },
    { y: 660, speed: 0.92, phase: 2.3, stroke: 2.4, col: COLORS.copper },
    { y: 740, speed: 0.78, phase: 3.1, stroke: 1.8, col: COLORS.amber },
  ];

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CameraStage
        durationInFrames={durationInFrames}
        startScale={1.03}
        endScale={1.0}
        origin="50% 50%"
      >
        <ChiaroscuroBackdrop
          lampOpacity={0.28}
          lampY="46%"
          beamOpacity={0.1}
          darkness={0.82}
        />
      </CameraStage>

      <SafeVisualStage>
        {/* Distant horizontal calm plane */}
        <line
          x1={110}
          y1={646}
          x2={740}
          y2={646}
          stroke={COLORS.gold}
          strokeOpacity={0.22}
          strokeWidth={1}
        />

        {/* Effortless drifting thought ribbons passing untouched */}
        {passes.map((p, idx) => {
          const xOffset = interpolate(
            (driftProgress * p.speed + idx * 0.14) % 1,
            [0, 1],
            [-280, 960],
            CLAMP,
          );
          const wave = Math.sin(timeSec * 1.8 + p.phase) * 18;
          const d = `M ${xOffset - 170} ${p.y + wave} C ${xOffset - 60} ${p.y - wave}, ${xOffset + 60} ${p.y + wave}, ${xOffset + 170} ${p.y - wave * 0.5}`;
          return (
            <ThoughtRibbon
              key={idx}
              d={d}
              strokeWidth={p.stroke}
              color={p.col}
              glowColor={COLORS.copper}
              opacity={0.55}
            />
          );
        })}

        {/* Still central witnessing silhouette — zero push, zero tension */}
        <MeditatingSilhouette
          cx={425}
          cy={508}
          scale={1.04}
          variant="seeker"
          rimOpacity={0.76}
        />
      </SafeVisualStage>

      <PhilosophicalTitle
        text="विचारों से लड़ना नहीं"
        top={228}
        fontSize={48}
        color={COLORS.ivory}
        opacity={labelOneIn * (1 - 0.25 * labelTwoIn)}
      />

      <PhilosophicalTitle
        text="अनालोचन"
        subtext="सहज दृष्टा भाव — बिना किसी पकड़ के"
        top={790}
        fontSize={56}
        color={COLORS.gold}
        opacity={labelTwoIn}
        translateY={interpolate(labelTwoIn, [0, 1], [14, 0], CLAMP)}
      />
    </AbsoluteFill>
  );
};
