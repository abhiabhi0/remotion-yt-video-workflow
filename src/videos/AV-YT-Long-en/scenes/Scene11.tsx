import React from 'react';
import type { SceneComponentProps } from '../LongComposition';
import {
  CANVAS,
  NocturneCanvas,
  PALETTE,
  useBreath,
  useSceneFade,
} from './Shared';

/**
 * Scene 11: Effortless Stillness (240.0s–266.0s, 780 frames)
 * Minimalist pure deep indigo (#080912) canvas with only a single tiny,
 * softly breathing antique gold (#D4AF37) bindu point at exact center
 * (960, 540), pulsing almost imperceptibly during the deep silence.
 */
const Scene11: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const fadeOpacity = useSceneFade(durationInFrames, 45, 45);
  // Slow, serene 10-second meditative breath pulse
  const breath = useBreath(10);

  const binduRadius = 3.2 + breath * 1.4;
  const haloRadius = 38 + breath * 22;
  const coreOpacity = 0.62 + breath * 0.22;
  const haloOpacity = 0.24 + breath * 0.14;

  return (
    <NocturneCanvas
      scenePrefix="s11"
      fadeOpacity={fadeOpacity}
      bgGlowCenterY="50%"
      bgGlowRadius="42%"
      bgGlowOpacity={0.35 + 0.08 * breath}
      defs={
        <>
          <radialGradient id="s11-bindu-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PALETTE.gold} stopOpacity={0.75} />
            <stop offset="28%" stopColor={PALETTE.saffron} stopOpacity={0.28} />
            <stop offset="68%" stopColor={PALETTE.gold} stopOpacity={0.05} />
            <stop offset="100%" stopColor={PALETTE.bg} stopOpacity={0} />
          </radialGradient>

          <filter id="s11-bindu-blur" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </>
      }
    >
      {/* Whisper-soft luminous halo around the central bindu */}
      <circle
        cx={CANVAS.cx}
        cy={CANVAS.cy}
        r={haloRadius}
        fill="url(#s11-bindu-halo)"
        opacity={haloOpacity}
      />

      {/* Soft glow core */}
      <circle
        cx={CANVAS.cx}
        cy={CANVAS.cy}
        r={binduRadius * 2.4}
        fill={PALETTE.saffron}
        opacity={0.22 + breath * 0.1}
        filter="url(#s11-bindu-blur)"
      />

      {/* Single tiny antique gold bindu point at exact center (960, 540) */}
      <circle
        cx={CANVAS.cx}
        cy={CANVAS.cy}
        r={binduRadius}
        fill={PALETTE.gold}
        opacity={coreOpacity}
      />
    </NocturneCanvas>
  );
};

export default Scene11;
