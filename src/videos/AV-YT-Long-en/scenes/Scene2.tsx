import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  CANVAS,
  NocturneCanvas,
  PALETTE,
  clampInterpolate,
  generateParticles,
  particleColor,
  useBreath,
  useSceneFade,
} from './Shared';

const AMBIENT_MOTES = generateParticles(24, 202, {
  xMin: 360,
  xMax: 1560,
  yMin: 140,
  yMax: 940,
});

/**
 * Scene 2: Breath (16.5s–30.5s, 420 frames)
 * Two concentric luminous rings (inner warm saffron #FF9933, outer delicate
 * gold #D4AF37) expanding smoothly on inhale (1.4s–5.8s), holding softly
 * (5.8s–7.2s), and contracting with outward slate-mist ripples on exhale
 * (7.2s–12.0s).
 */
const Scene2: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 45, 45);
  const microBreath = useBreath(6);

  // Exact breath choreography from script.json (local seconds):
  // Inhale: 1.4s–5.8s (frames 42–174)
  // Hold:   5.8s–7.2s (frames 174–216)
  // Exhale: 7.2s–12.0s (frames 216–360)
  const inhaleProgress = clampInterpolate(
    t,
    [1.4, 5.8],
    [0, 1],
    Easing.inOut(Easing.sin)
  );
  const exhaleProgress = clampInterpolate(
    t,
    [7.2, 12.0],
    [0, 1],
    Easing.inOut(Easing.sin)
  );
  const breathExpansion = inhaleProgress - exhaleProgress * 0.96;

  // Soft radiance shimmer during the 1.4s hold
  const holdGlow = clampInterpolate(
    t,
    [5.4, 6.5, 7.6],
    [0, 1, 0],
    Easing.inOut(Easing.sin)
  );

  // Inner saffron ring radius: 105px -> 235px -> 110px
  const innerRadius = 105 + breathExpansion * 130 + microBreath * 3;
  // Outer gold ring radius: 158px -> 325px -> 164px
  const outerRadius = 158 + breathExpansion * 167 + microBreath * 4;

  // Slow continuous orbital rotation for delicate dashed accent ring
  const orbitDeg = t * 4.5;

  // Three staggered outward slate-mist ripples during exhale (7.2s–12.5s)
  const rippleOffsets = [0, 0.75, 1.5];

  return (
    <NocturneCanvas
      scenePrefix="s2"
      fadeOpacity={fadeOpacity}
      bgGlowCenterY="50%"
      bgGlowRadius="60%"
      defs={
        <>
          <radialGradient id="s2-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PALETTE.saffron} stopOpacity={0.38} />
            <stop offset="45%" stopColor={PALETTE.saffron} stopOpacity={0.14} />
            <stop offset="78%" stopColor={PALETTE.gold} stopOpacity={0.05} />
            <stop offset="100%" stopColor={PALETTE.bg} stopOpacity={0} />
          </radialGradient>

          <filter id="s2-saffron-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="16" />
          </filter>

          <filter id="s2-gold-blur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" />
          </filter>

          <filter id="s2-mist-blur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </>
      }
    >
      {/* Subtle drifting ambient motes */}
      <g>
        {AMBIENT_MOTES.map((p) => {
          const px = p.x + Math.sin(t * 0.3 * p.speed + p.phase) * 14;
          const py = p.y + Math.cos(t * 0.25 * p.speed + p.phase) * 14;
          return (
            <circle
              key={p.id}
              cx={px}
              cy={py}
              r={p.r * 0.7}
              fill={particleColor(p.tone)}
              opacity={p.opacity * 0.35}
            />
          );
        })}
      </g>

      {/* Soft radial light diffusion behind rings */}
      <circle
        cx={CANVAS.cx}
        cy={CANVAS.cy}
        r={outerRadius * 1.45}
        fill="url(#s2-core-glow)"
        opacity={0.75 + 0.25 * breathExpansion + 0.12 * holdGlow}
      />

      {/* Outward slate-mist ripples released on exhale */}
      {rippleOffsets.map((delay, idx) => {
        const rp = clampInterpolate(
          t,
          [7.2 + delay, 11.8 + delay],
          [0, 1],
          Easing.out(Easing.cubic)
        );
        const rippleR = 230 + rp * 340;
        const rippleOpacity =
          clampInterpolate(rp, [0, 0.18, 1], [0, 0.28, 0]) * (1 - idx * 0.14);

        return (
          <g key={delay} opacity={rippleOpacity}>
            <circle
              cx={CANVAS.cx}
              cy={CANVAS.cy}
              r={rippleR}
              fill="none"
              stroke={PALETTE.mist}
              strokeWidth={14 - rp * 8}
              filter="url(#s2-mist-blur)"
            />
            <circle
              cx={CANVAS.cx}
              cy={CANVAS.cy}
              r={rippleR}
              fill="none"
              stroke={PALETTE.mist}
              strokeWidth={1.3}
              strokeOpacity={0.75}
            />
          </g>
        );
      })}

      {/* Outer delicate antique gold ring */}
      <g>
        <circle
          cx={CANVAS.cx}
          cy={CANVAS.cy}
          r={outerRadius}
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={5}
          strokeOpacity={0.22 + 0.14 * holdGlow}
          filter="url(#s2-gold-blur)"
        />
        <circle
          cx={CANVAS.cx}
          cy={CANVAS.cy}
          r={outerRadius}
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={1.9}
          strokeOpacity={0.58 + 0.17 * breathExpansion}
        />
        {/* Subtle dashed harmonic orbit just outside the gold ring */}
        <circle
          cx={CANVAS.cx}
          cy={CANVAS.cy}
          r={outerRadius + 24}
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={1}
          strokeOpacity={0.26}
          strokeDasharray="2 14"
          transform={`rotate(${orbitDeg} ${CANVAS.cx} ${CANVAS.cy})`}
        />
      </g>

      {/* Inner warm saffron luminous ring */}
      <g>
        <circle
          cx={CANVAS.cx}
          cy={CANVAS.cy}
          r={innerRadius}
          fill="none"
          stroke={PALETTE.saffron}
          strokeWidth={18}
          strokeOpacity={0.34 + 0.18 * breathExpansion + 0.12 * holdGlow}
          filter="url(#s2-saffron-blur)"
        />
        <circle
          cx={CANVAS.cx}
          cy={CANVAS.cy}
          r={innerRadius}
          fill="none"
          stroke={PALETTE.saffron}
          strokeWidth={2.6}
          strokeOpacity={0.78 + 0.18 * holdGlow}
        />
      </g>

      {/* Calm center anchor point */}
      <circle
        cx={CANVAS.cx}
        cy={CANVAS.cy}
        r={3.5 + breathExpansion * 2.5}
        fill={PALETTE.gold}
        opacity={0.55 + 0.25 * holdGlow}
      />
    </NocturneCanvas>
  );
};

export default Scene2;
