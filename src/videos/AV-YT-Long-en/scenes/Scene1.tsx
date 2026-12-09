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

const DUST_PARTICLES = generateParticles(28, 101, {
  xMin: 260,
  xMax: 1660,
  yMin: 180,
  yMax: 740,
});

const SPINE_NODES = [700, 650, 602, 554, 506, 464, 428];

/**
 * Scene 1: Arrival (0.0s–16.5s)
 * Centered minimalist meditating silhouette in thin antique gold (#D4AF37)
 * linework above a soft horizon line; subtle saffron (#FF9933) vertical
 * alignment glow rising along the spine.
 */
const Scene1: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Scene 1 fades in over 60 frames (2.0s) and fades out over 45 frames (1.5s)
  const fadeOpacity = useSceneFade(durationInFrames, 60, 45);
  const breath = useBreath(8);

  // Vertical alignment glow rises gently along the spine from 1.2s to 10.5s
  const spineRise = clampInterpolate(
    frame,
    [36, 315],
    [0, 1],
    Easing.inOut(Easing.sin)
  );
  const spineGlowTopY = clampInterpolate(spineRise, [0, 1], [724, 412]);
  const spineGlowOpacity =
    clampInterpolate(frame, [30, 150], [0, 0.58], Easing.inOut(Easing.sin)) *
    (0.86 + 0.14 * breath);

  // Outer halo settles slowly from a wider softer radius into calm presence
  const haloScale =
    clampInterpolate(frame, [0, 210], [1.14, 1.0], Easing.out(Easing.cubic)) +
    0.03 * breath;
  const haloOpacity =
    clampInterpolate(frame, [15, 165], [0, 0.36], Easing.inOut(Easing.sin)) *
    (0.85 + 0.15 * breath);

  // Subtle horizon reveal
  const horizonHalfWidth = clampInterpolate(
    frame,
    [15, 180],
    [220, 740],
    Easing.out(Easing.cubic)
  );

  // Imperceptible breathing lift on the silhouette
  const silhouetteDriftY = -2.5 * breath;

  return (
    <NocturneCanvas
      scenePrefix="s1"
      fadeOpacity={fadeOpacity}
      bgGlowCenterY="54%"
      bgGlowRadius="58%"
      defs={
        <>
          <radialGradient id="s1-halo-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PALETTE.saffron} stopOpacity={0.55} />
            <stop offset="42%" stopColor={PALETTE.gold} stopOpacity={0.18} />
            <stop offset="100%" stopColor={PALETTE.bg} stopOpacity={0} />
          </radialGradient>

          <linearGradient id="s1-spine-grad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor={PALETTE.saffron} stopOpacity={0.85} />
            <stop offset="65%" stopColor={PALETTE.gold} stopOpacity={0.45} />
            <stop offset="100%" stopColor={PALETTE.saffron} stopOpacity={0} />
          </linearGradient>

          <linearGradient id="s1-horizon-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={PALETTE.gold} stopOpacity={0} />
            <stop offset="22%" stopColor={PALETTE.gold} stopOpacity={0.32} />
            <stop offset="50%" stopColor={PALETTE.gold} stopOpacity={0.62} />
            <stop offset="78%" stopColor={PALETTE.gold} stopOpacity={0.32} />
            <stop offset="100%" stopColor={PALETTE.gold} stopOpacity={0} />
          </linearGradient>

          <filter id="s1-soft-blur" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="24" />
          </filter>

          <filter id="s1-spine-blur" x="-200%" y="-20%" width="500%" height="140%">
            <feGaussianBlur stdDeviation="12" />
          </filter>

          <filter id="s1-line-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </>
      }
    >
      {/* Ambient slow-drifting dust */}
      <g>
        {DUST_PARTICLES.map((p) => {
          const px = p.x + Math.sin(t * 0.25 * p.speed + p.phase) * 16;
          const py = p.y + (t * p.driftY * 0.22) % 140;
          const twinkle = 0.55 + 0.45 * Math.sin(t * 0.6 * p.speed + p.phase);
          return (
            <circle
              key={p.id}
              cx={px}
              cy={py}
              r={p.r * 0.75}
              fill={particleColor(p.tone)}
              opacity={p.opacity * 0.45 * twinkle}
            />
          );
        })}
      </g>

      {/* Settling outer saffron-gold halo behind silhouette */}
      <g
        transform={`translate(${CANVAS.cx}, 575) scale(${haloScale}) translate(${-CANVAS.cx}, -575)`}
        opacity={haloOpacity}
      >
        <circle
          cx={CANVAS.cx}
          cy={575}
          r={270}
          fill="url(#s1-halo-grad)"
          filter="url(#s1-soft-blur)"
        />
        <circle
          cx={CANVAS.cx}
          cy={575}
          r={215}
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth={0.9}
          strokeOpacity={0.22}
          strokeDasharray="3 10"
        />
      </g>

      {/* Soft horizontal horizon line */}
      <line
        x1={CANVAS.cx - horizonHalfWidth}
        y1={740}
        x2={CANVAS.cx + horizonHalfWidth}
        y2={740}
        stroke="url(#s1-horizon-grad)"
        strokeWidth={1.6}
      />
      <ellipse
        cx={CANVAS.cx}
        cy={742}
        rx={210 + 18 * breath}
        ry={10}
        fill={PALETTE.saffron}
        opacity={0.14 * (0.85 + 0.15 * breath)}
        filter="url(#s1-soft-blur)"
      />

      {/* Rising saffron vertical alignment glow along the spine */}
      <g transform={`translate(0, ${silhouetteDriftY})`}>
        <line
          x1={MEDITATOR_PATHS.spineX}
          y1={726}
          x2={MEDITATOR_PATHS.spineX}
          y2={spineGlowTopY}
          stroke="url(#s1-spine-grad)"
          strokeWidth={16}
          strokeLinecap="round"
          opacity={spineGlowOpacity * 0.75}
          filter="url(#s1-spine-blur)"
        />
        <line
          x1={MEDITATOR_PATHS.spineX}
          y1={726}
          x2={MEDITATOR_PATHS.spineX}
          y2={spineGlowTopY}
          stroke={PALETTE.saffron}
          strokeWidth={2}
          strokeLinecap="round"
          opacity={spineGlowOpacity * 0.9}
        />

        {/* Delicate spine alignment nodes illuminating sequentially */}
        {SPINE_NODES.map((ny, idx) => {
          const threshold = idx / (SPINE_NODES.length - 1);
          const nodeOpacity = clampInterpolate(
            spineRise,
            [Math.max(0, threshold - 0.12), Math.min(1, threshold + 0.08)],
            [0, 0.55],
            Easing.inOut(Easing.sin)
          );
          return (
            <circle
              key={ny}
              cx={MEDITATOR_PATHS.spineX}
              cy={ny}
              r={2.4 + 0.7 * breath}
              fill={PALETTE.saffron}
              opacity={nodeOpacity * (0.8 + 0.2 * breath)}
            />
          );
        })}

        {/* Minimalist meditating silhouette in thin antique gold linework */}
        <MeditatorLinework
          stroke={PALETTE.gold}
          strokeWidth={2.1}
          opacity={0.72}
          fill={PALETTE.bg}
          fillOpacity={0.35}
          filter="url(#s1-line-glow)"
        />
      </g>
    </NocturneCanvas>
  );
};

export default Scene1;
