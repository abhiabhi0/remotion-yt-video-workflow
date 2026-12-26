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
 * SCENE 02 (Scene B) — WHY FIGHTING THOUGHTS FAILS (5.15s -> 10.10s)
 * "क्योंकि आप दिमाग से जितना लड़ेंगे, विचार उतनी ही तेज़ी से वापस आएंगे।"
 */
export const Scene02: React.FC<SceneComponentProps> = ({
  durationInFrames,
  sceneStartSec,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 6, 8);
  const { timeSec, progressBetween } = useAudioSync(sceneStartSec);

  // Phase 1 (5.15 -> 7.25s): Figure pushes outward against incoming thoughts
  const pushEffort = progressBetween(5.75, 6.95, Easing.out(Easing.cubic));
  // Phase 2 (7.25 -> 10.10s): Thoughts rebound from edges faster and multiplied
  const rebound = progressBetween(7.25, 9.6, Easing.inOut(Easing.cubic));

  const shockwaveRadius = interpolate(pushEffort, [0, 1], [110, 310], CLAMP);
  const shockwaveOpacity = interpolate(pushEffort, [0, 0.25, 1], [0, 0.72, 0.1], CLAMP);

  // Incoming ribbons travel out during push, then surge back multiplied
  const strands = [
    { side: -1, y: 310, delay: 0.0 },
    { side: 1, y: 340, delay: 0.1 },
    { side: -1, y: 450, delay: 0.18 },
    { side: 1, y: 470, delay: 0.08 },
    { side: -1, y: 580, delay: 0.22 },
    { side: 1, y: 590, delay: 0.14 },
  ];

  const titleReveal = progressBetween(7.45, 8.15, Easing.out(Easing.cubic));

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CameraStage
        durationInFrames={durationInFrames}
        startScale={1.06}
        endScale={1.0}
        origin="50% 48%"
      >
        <ChiaroscuroBackdrop
          lampOpacity={0.34}
          lampY="46%"
          beamOpacity={0.1}
          darkness={0.82}
        />
        <AtmosphericVideoLayer
          src="av-legacy-short-hi/short-hi-01/assets/video/dark_smoke.mp4"
          opacity={0.16 + 0.12 * rebound}
          scale={1.15}
        />
      </CameraStage>

      <SafeVisualStage>
        {/* Central silhouette resisting incoming thoughts */}
        <MeditatingSilhouette
          cx={425}
          cy={505}
          scale={1.02}
          variant="resisting"
          pushEffort={pushEffort * (1 - 0.5 * rebound)}
          rimOpacity={0.78}
        />

        {/* Golden repulsion wave arcs */}
        <circle
          cx={425}
          cy={450}
          r={shockwaveRadius}
          fill="none"
          stroke={COLORS.amber}
          strokeWidth={2.5}
          strokeOpacity={shockwaveOpacity}
        />
        <circle
          cx={425}
          cy={450}
          r={shockwaveRadius * 0.78}
          fill="none"
          stroke={COLORS.gold}
          strokeWidth={1.3}
          strokeDasharray="10 14"
          strokeOpacity={shockwaveOpacity * 0.8}
        />

        {/* 3 primary thought ribbons pushed out, rebounding as 6 faster strands */}
        {strands.map((s, idx) => {
          const isExtraRebound = idx >= 3;
          const pushShift = interpolate(pushEffort, [0, 1], [150, 325], CLAMP);
          const reboundShift = interpolate(
            rebound,
            [0, 1],
            [325, 115 + (idx % 3) * 26],
            CLAMP,
          );
          const dist = rebound > 0.01 ? reboundShift : pushShift;
          const xAnchor = 425 + s.side * dist;
          const xOuter = 425 + s.side * (dist + 210);
          const wave = Math.sin(timeSec * (4.2 + idx * 0.7) + idx) * (18 + 14 * rebound);
          const d = `M ${xOuter} ${s.y - wave} Q ${(xOuter + xAnchor) / 2} ${s.y + wave * 1.4}, ${xAnchor} ${s.y}`;
          const opacity = isExtraRebound
            ? interpolate(rebound, [0.05, 0.35], [0, 0.88], CLAMP)
            : 0.88;

          return (
            <ThoughtRibbon
              key={idx}
              d={d}
              strokeWidth={isExtraRebound ? 2.4 : 3.2}
              color={idx % 2 === 0 ? COLORS.amber : COLORS.sandstone}
              glowColor={COLORS.copper}
              opacity={opacity}
            />
          );
        })}
      </SafeVisualStage>

      <PhilosophicalTitle
        text="जितना प्रतिरोध"
        subtext="उतना तीव्र विचार-प्रवाह"
        top={238}
        fontSize={52}
        color={COLORS.ivory}
        opacity={titleReveal}
        translateY={interpolate(titleReveal, [0, 1], [14, 0], CLAMP)}
      />
    </AbsoluteFill>
  );
};
