import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import {
  ChiaroscuroBackdrop,
  PhilosophicalTitle,
  SafeVisualStage,
  useAudioSync,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";
import { CLAMP, COLORS } from "./constants";

/**
 * SCENE 11 (Scene K) — TWO-SECOND DIRECT EXPERIENCE (78.75s -> 85.85s)
 * "अभी दो सेकंड आंखें बंद करके अपने अगले विचार का इंतज़ार कीजिए... और उस गैप को महसूस कीजिए।"
 *
 * Designed around the natural vocal cadence + 1.25s pure silence (82.78s -> 85.85s = 3.07s):
 * - 78.75 -> 82.65s: Gentle, calm instruction fades in while light dims down.
 * - 82.65 -> 85.85s: (>3s unbroken stillness) On-screen text fades away into near-total
 *   warm darkness, leaving only a tiny, slow-breathing point of amber awareness.
 */
export const Scene11: React.FC<SceneComponentProps> = ({
  durationInFrames,
  sceneStartSec,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 12, 10);
  const { timeSec, progressBetween } = useAudioSync(sceneStartSec);

  const dimDown = progressBetween(78.8, 82.7, Easing.inOut(Easing.sin));
  const promptIn = progressBetween(79.1, 80.1, Easing.out(Easing.sin));
  const promptOut = progressBetween(82.4, 83.25, Easing.inOut(Easing.sin));

  // Slow meditative breath for the faint awareness bindu (no distracting pulse)
  const binduBreath = 0.85 + 0.15 * Math.sin((timeSec - 78.75) * 1.6);
  const binduRadius = interpolate(dimDown, [0, 1], [5.5, 3.2], CLAMP);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <ChiaroscuroBackdrop
        lampOpacity={interpolate(dimDown, [0, 1], [0.16, 0.045], CLAMP)}
        lampX="50%"
        lampY="48%"
        beamOpacity={0}
        darkness={0.94}
        grainOpacity={0.015}
      />

      <SafeVisualStage>
        <defs>
          <radialGradient id="bindu-soft-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.parchment} stopOpacity={0.28 * binduBreath} />
            <stop offset="40%" stopColor={COLORS.amber} stopOpacity={0.12 * binduBreath} />
            <stop offset="100%" stopColor={COLORS.amber} stopOpacity={0} />
          </radialGradient>
        </defs>
        {/* Seamless radial glow around the faint awareness bindu */}
        <circle
          cx={425}
          cy={460}
          r={68 * binduBreath}
          fill="url(#bindu-soft-glow)"
        />
        <circle
          cx={425}
          cy={460}
          r={binduRadius * binduBreath}
          fill={COLORS.parchment}
          fillOpacity={0.82 * binduBreath}
        />
      </SafeVisualStage>

      <PhilosophicalTitle
        text="आँखें बंद करें"
        subtext="2 सेकंड — अगले विचार की प्रतीक्षा करें"
        top={345}
        fontSize={52}
        color={COLORS.ivory}
        opacity={promptIn * (1 - promptOut)}
      />
    </AbsoluteFill>
  );
};
