import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  CANVAS,
  MEDITATOR_PATHS,
  MeditatorLinework,
  NocturneCanvas,
  PALETTE,
  clampInterpolate,
  generateParticles,
  particleColor,
  useBreath,
  useSceneFade,
} from './Shared';

const COSMIC_DUST = generateParticles(36, 707, {
  xMin: 140,
  xMax: 1780,
  yMin: 90,
  yMax: 990,
});

/**
 * Scene 7: Weightlessness (127.5s–147.5s, 600 frames)
 * Bottom horizon line fades away completely; the softly glowing silhouette
 * floats weightlessly at center with an imperceptible slow vertical drift
 * (±8px amplitude over 12 seconds) and warm saffron-gold radial halo.
 */
const Scene7: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 45, 45);
  const breath = useBreath(9);

  // Bottom horizon line fades out smoothly over the first 6.5 seconds
  const horizonOpacity = clampInterpolate(
    frame,
    [15, 195],
    [0.34, 0],
    Easing.inOut(Easing.sin)
  );
  const horizonDropY = clampInterpolate(
    frame,
    [15, 195],
    [740, 785],
    Easing.inOut(Easing.sin)
  );

  // Almost imperceptible weightless vertical drift: ±8px over a 12-second cycle
  // Plus a gentle initial upward lift (-16px) as floor support dissolves
  const liftOffset = clampInterpolate(
    frame,
    [30, 270],
    [0, -18],
    Easing.inOut(Easing.sin)
  );
  const verticalDrift = liftOffset + Math.sin((t / 12) * Math.PI * 2) * 8;

  return (
    <NocturneCanvas
      scenePrefix="s7"
      fadeOpacity={fadeOpacity}
      bgGlowCenterY="50%"
      bgGlowRadius="64%"
      defs={
        <>
          <radialGradient id="s7-halo-outer" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PALETTE.saffron} stopOpacity={0.44} />
            <stop offset="38%" stopColor={PALETTE.gold} stopOpacity={0.18} />
            <stop offset="72%" stopColor={PALETTE.gold} stopOpacity={0.04} />
            <stop offset="100%" stopColor={PALETTE.bg} stopOpacity={0} />
          </radialGradient>

          <linearGradient id="s7-horizon-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={PALETTE.gold} stopOpacity={0} />
            <stop offset="25%" stopColor={PALETTE.gold} stopOpacity={0.5} />
            <stop offset="50%" stopColor={PALETTE.gold} stopOpacity={0.9} />
            <stop offset="75%" stopColor={PALETTE.gold} stopOpacity={0.5} />
            <stop offset="100%" stopColor={PALETTE.gold} stopOpacity={0} />
          </linearGradient>

          <filter id="s7-halo-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="24" />
          </filter>

          <filter id="s7-body-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="9" />
          </filter>

          <filter id="s7-line-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </>
      }
    >
      {/* Sparse weightless deep-space motes */}
      <g>
        {COSMIC_DUST.map((p) => {
          const px = p.x + Math.sin(t * 0.18 * p.speed + p.phase) * 18;
          const py = p.y + Math.cos(t * 0.16 * p.speed + p.phase) * 14;
          const twinkle = 0.5 + 0.5 * Math.sin(t * 0.55 * p.speed + p.phase);
          return (
            <circle
              key={p.id}
              cx={px}
              cy={py}
              r={p.r * 0.72}
              fill={particleColor(p.tone)}
              opacity={p.opacity * 0.42 * twinkle}
            />
          );
        })}
      </g>

      {/* Bottom floor / horizon line dissolving into open cosmos */}
      {horizonOpacity > 0.002 && (
        <line
          x1={420}
          y1={horizonDropY}
          x2={1500}
          y2={horizonDropY}
          stroke="url(#s7-horizon-grad)"
          strokeWidth={1.5}
          opacity={horizonOpacity}
        />
      )}

      {/* Weightless floating silhouette & warm saffron-gold radial halo */}
      <g transform={`translate(0, ${verticalDrift.toFixed(2)})`}>
        <circle
          cx={CANVAS.cx}
          cy={570}
          r={300 + 22 * breath}
          fill="url(#s7-halo-outer)"
          opacity={0.82 + 0.18 * breath}
          filter="url(#s7-halo-blur)"
        />

        {/* Delicate concentric openness rings */}
        <circle
          cx={CANVAS.cx}
          cy={570}
          r={245 + 10 * breath}
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={0.9}
          strokeOpacity={0.22 + 0.06 * breath}
        />
        <circle
          cx={CANVAS.cx}
          cy={570}
          r={315 + 14 * breath}
          fill="none"
          stroke={PALETTE.mist}
          strokeWidth={0.8}
          strokeOpacity={0.14}
          strokeDasharray="3 14"
        />

        {/* Soft luminous body aura */}
        <path
          d={MEDITATOR_PATHS.closedBody}
          fill={PALETTE.saffron}
          fillOpacity={0.16 + 0.05 * breath}
          filter="url(#s7-body-glow)"
        />

        {/* Refined gold-saffron floating silhouette */}
        <MeditatorLinework
          stroke={PALETTE.gold}
          strokeWidth={2.0}
          opacity={0.75}
          fill={PALETTE.saffron}
          fillOpacity={0.08}
          filter="url(#s7-line-glow)"
        />
      </g>
    </NocturneCanvas>
  );
};

export default Scene7;
