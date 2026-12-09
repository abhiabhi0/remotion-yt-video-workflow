import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  CANVAS,
  MEDITATOR_PATHS,
  MeditatorLinework,
  NocturneCanvas,
  PALETTE,
  ROOM_CUBE_SEGMENTS,
  clampInterpolate,
  generateParticles,
  particleColor,
  useBreath,
  useSceneFade,
} from './Shared';

const DAWN_MOTES = generateParticles(32, 1212, {
  xMin: 220,
  xMax: 1700,
  yMin: 220,
  yMax: 740,
});

/**
 * Scene 12: Gentle Return (266.0s–314.0s, 1440 frames)
 * The central golden (#D4AF37) bindu gently blooms into a warm saffron
 * (#FF9933) horizon dawn, softly outlining the meditating silhouette and a
 * spacious geometric frame before a slow 4-second (120-frame) fade to #080912.
 */
const Scene12: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Scene 12 fades in over 45 frames and fades out slowly over 120 frames (4.0s)
  const fadeOpacity = useSceneFade(durationInFrames, 45, 120);
  const breath = useBreath(8);

  // Stage 1 (0s–14s): Central bindu blooms into warm saffron radiance
  const bloom = clampInterpolate(
    t,
    [0.8, 15.0],
    [0, 1],
    Easing.inOut(Easing.sin)
  );

  // Stage 2 (8s–24s): Warm saffron horizon dawn unfolds along y = 740
  const dawnProgress = clampInterpolate(
    t,
    [7.5, 24.0],
    [0, 1],
    Easing.inOut(Easing.sin)
  );

  // Stage 3 (14s–30s): Meditating silhouette softly emerges in antique gold
  const silhouetteOpacity = clampInterpolate(
    t,
    [13.5, 29.0],
    [0, 0.72],
    Easing.inOut(Easing.sin)
  );

  // Stage 4 (20s–36s): Spacious geometric room frame returns gently at low opacity
  const roomFrameOpacity = clampInterpolate(
    t,
    [19.5, 35.5],
    [0, 0.34],
    Easing.inOut(Easing.sin)
  );

  // Bindu shrinks/melts smoothly into the heart of the emerging dawn
  const binduOpacity = clampInterpolate(t, [0, 9.0, 18.0], [0.78, 0.65, 0.15]);
  const binduRadius = 3.8 + bloom * 5.2 + breath * 1.1;

  // Horizon line widens gently from center
  const horizonHalfWidth = clampInterpolate(
    dawnProgress,
    [0, 1],
    [40, 820],
    Easing.out(Easing.cubic)
  );

  return (
    <NocturneCanvas
      scenePrefix="s12"
      fadeOpacity={fadeOpacity}
      bgGlowCenterY="62%"
      bgGlowRadius="68%"
      defs={
        <>
          <radialGradient id="s12-bloom-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PALETTE.saffron} stopOpacity={0.5} />
            <stop offset="38%" stopColor={PALETTE.gold} stopOpacity={0.22} />
            <stop offset="72%" stopColor={PALETTE.saffron} stopOpacity={0.05} />
            <stop offset="100%" stopColor={PALETTE.bg} stopOpacity={0} />
          </radialGradient>

          <radialGradient id="s12-dawn-horizon" cx="50%" cy="100%" r="72%">
            <stop offset="0%" stopColor={PALETTE.saffron} stopOpacity={0.42} />
            <stop offset="45%" stopColor={PALETTE.gold} stopOpacity={0.16} />
            <stop offset="100%" stopColor={PALETTE.bg} stopOpacity={0} />
          </radialGradient>

          <linearGradient id="s12-horizon-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={PALETTE.gold} stopOpacity={0} />
            <stop offset="22%" stopColor={PALETTE.saffron} stopOpacity={0.48} />
            <stop offset="50%" stopColor={PALETTE.gold} stopOpacity={0.82} />
            <stop offset="78%" stopColor={PALETTE.saffron} stopOpacity={0.48} />
            <stop offset="100%" stopColor={PALETTE.gold} stopOpacity={0} />
          </linearGradient>

          <filter id="s12-dawn-blur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="28" />
          </filter>

          <filter id="s12-line-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </>
      }
    >
      {/* Warm saffron horizon dawn rising behind the horizon line */}
      <ellipse
        cx={CANVAS.cx}
        cy={740}
        rx={260 + dawnProgress * 660 + breath * 26}
        ry={120 + dawnProgress * 280 + breath * 14}
        fill="url(#s12-dawn-horizon)"
        opacity={dawnProgress * (0.85 + 0.15 * breath)}
        filter="url(#s12-dawn-blur)"
      />

      {/* Central golden bindu blooming outward */}
      <circle
        cx={CANVAS.cx}
        cy={CANVAS.cy + dawnProgress * 40}
        r={45 + bloom * 340 + breath * 18}
        fill="url(#s12-bloom-grad)"
        opacity={(0.32 + bloom * 0.48) * (0.9 + 0.1 * breath)}
      />

      {/* Subtle warm dawn dust motes */}
      <g opacity={dawnProgress * 0.7}>
        {DAWN_MOTES.map((p) => {
          const px = p.x + Math.sin(t * 0.22 * p.speed + p.phase) * 18;
          const py = p.y - ((t * 5 * p.speed) % 90);
          const twinkle = 0.5 + 0.5 * Math.sin(t * 0.55 * p.speed + p.phase);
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

      {/* Spacious geometric room frame returning softly */}
      {roomFrameOpacity > 0.002 && (
        <g>
          {ROOM_CUBE_SEGMENTS.map((seg) => {
            const groupMult =
              seg.group === 'back' ? 1 : seg.group === 'corner' ? 0.72 : 0.42;
            return (
              <line
                key={seg.id}
                x1={seg.x1}
                y1={seg.y1}
                x2={seg.x2}
                y2={seg.y2}
                stroke={PALETTE.gold}
                strokeWidth={seg.weight * 0.9}
                strokeOpacity={roomFrameOpacity * groupMult}
              />
            );
          })}
        </g>
      )}

      {/* Warm saffron-gold horizon line */}
      {dawnProgress > 0.002 && (
        <line
          x1={CANVAS.cx - horizonHalfWidth}
          y1={740}
          x2={CANVAS.cx + horizonHalfWidth}
          y2={740}
          stroke="url(#s12-horizon-stroke)"
          strokeWidth={1.7}
          opacity={dawnProgress * 0.88}
        />
      )}

      {/* Meditating silhouette softly outlined in antique gold */}
      {silhouetteOpacity > 0.002 && (
        <g transform={`translate(0, ${(-2 * breath).toFixed(2)})`}>
          <path
            d={MEDITATOR_PATHS.closedBody}
            fill={PALETTE.saffron}
            fillOpacity={silhouetteOpacity * 0.1}
            filter="url(#s12-dawn-blur)"
          />
          <MeditatorLinework
            stroke={PALETTE.gold}
            strokeWidth={2.0}
            opacity={silhouetteOpacity}
            fill={PALETTE.bg}
            fillOpacity={0.28 * silhouetteOpacity}
            filter="url(#s12-line-glow)"
          />
        </g>
      )}

      {/* Lingering central golden bindu anchoring the transition from Scene 11 */}
      <circle
        cx={CANVAS.cx}
        cy={CANVAS.cy}
        r={binduRadius}
        fill={PALETTE.gold}
        opacity={binduOpacity}
      />
    </NocturneCanvas>
  );
};

export default Scene12;
