import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  NocturneCanvas,
  PALETTE,
  clampInterpolate,
  useBreath,
  useSceneFade,
} from './Shared';

interface WaveLayerConfig {
  id: number;
  baseY: number;
  color: string;
  opacity: number;
  strokeWidth: number;
  baseAmp: number;
  settledAmp: number;
  freq: number;
  rippleFreq: number;
  phaseOffset: number;
  speed: number;
  hasFill: boolean;
}

const WAVE_LAYERS: readonly WaveLayerConfig[] = [
  {
    id: 0,
    baseY: 685,
    color: PALETTE.mist,
    opacity: 0.2,
    strokeWidth: 1.4,
    baseAmp: 24,
    settledAmp: 9,
    freq: 0.0024,
    rippleFreq: 0.011,
    phaseOffset: 0.0,
    speed: 0.72,
    hasFill: false,
  },
  {
    id: 1,
    baseY: 726,
    color: PALETTE.gold,
    opacity: 0.34,
    strokeWidth: 1.6,
    baseAmp: 28,
    settledAmp: 11,
    freq: 0.0021,
    rippleFreq: 0.0095,
    phaseOffset: 1.1,
    speed: 0.64,
    hasFill: false,
  },
  {
    id: 2,
    baseY: 768,
    color: PALETTE.mist,
    opacity: 0.25,
    strokeWidth: 1.5,
    baseAmp: 30,
    settledAmp: 12,
    freq: 0.0019,
    rippleFreq: 0.0085,
    phaseOffset: 2.3,
    speed: 0.58,
    hasFill: true,
  },
  {
    id: 3,
    baseY: 812,
    color: PALETTE.gold,
    opacity: 0.48,
    strokeWidth: 1.9,
    baseAmp: 32,
    settledAmp: 13,
    freq: 0.0017,
    rippleFreq: 0.0078,
    phaseOffset: 3.4,
    speed: 0.52,
    hasFill: true,
  },
  {
    id: 4,
    baseY: 858,
    color: PALETTE.mist,
    opacity: 0.26,
    strokeWidth: 1.4,
    baseAmp: 26,
    settledAmp: 10,
    freq: 0.0015,
    rippleFreq: 0.007,
    phaseOffset: 4.5,
    speed: 0.46,
    hasFill: true,
  },
  {
    id: 5,
    baseY: 906,
    color: PALETTE.gold,
    opacity: 0.38,
    strokeWidth: 1.5,
    baseAmp: 22,
    settledAmp: 9,
    freq: 0.0014,
    rippleFreq: 0.0062,
    phaseOffset: 5.4,
    speed: 0.42,
    hasFill: true,
  },
  {
    id: 6,
    baseY: 954,
    color: PALETTE.mist,
    opacity: 0.22,
    strokeWidth: 1.2,
    baseAmp: 18,
    settledAmp: 7,
    freq: 0.0013,
    rippleFreq: 0.0055,
    phaseOffset: 6.1,
    speed: 0.36,
    hasFill: true,
  },
];

function buildWavePaths(
  layer: WaveLayerConfig,
  t: number,
  settleFactor: number,
  breathSwell: number
): { strokeD: string; fillD: string } {
  const amp =
    (layer.baseAmp * (1 - settleFactor) + layer.settledAmp * settleFactor) *
    (0.85 + 0.3 * breathSwell);
  const rippleAmp = 10 * (1 - settleFactor);
  // Smoothly decelerating phase integral (faster early, calm later)
  const slowPhase = t * layer.speed * (1.25 - 0.55 * settleFactor) + layer.phaseOffset;

  const step = 32;
  const points: string[] = [];
  for (let x = 0; x <= 1920; x += step) {
    const primary = Math.sin(x * layer.freq + slowPhase) * amp;
    const secondary =
      Math.sin(x * layer.rippleFreq - slowPhase * 1.45 + layer.id) * rippleAmp;
    const verticalBreath = Math.sin((x / 1920) * Math.PI) * (breathSwell - 0.5) * 14;
    const y = layer.baseY + primary + secondary + verticalBreath;
    points.push(`${x === 0 ? 'M' : 'L'} ${x} ${y.toFixed(2)}`);
  }

  const strokeD = points.join(' ');
  const fillD = `${strokeD} L 1920 1080 L 0 1080 Z`;
  return { strokeD, fillD };
}

/**
 * Scene 3: Settling (30.5s–46.5s)
 * Layered horizontal sine waves in muted gold (#D4AF37) and slate mist
 * (#94A3B8) across the lower third gradually slowing and flattening into
 * calm, rhythmic swells synced to an 8-second breath cycle.
 */
const Scene3: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 45, 45);
  // Calm 8-second breath cycle
  const breath = useBreath(8);

  // Rippled waves gradually slow and flatten over the first 12 seconds
  const settleFactor = clampInterpolate(
    frame,
    [0, Math.round(durationInFrames * 0.78)],
    [0, 1],
    Easing.inOut(Easing.sin)
  );

  return (
    <NocturneCanvas
      scenePrefix="s3"
      fadeOpacity={fadeOpacity}
      bgGlowCenterY="72%"
      bgGlowRadius="64%"
      defs={
        <>
          <linearGradient id="s3-gold-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={PALETTE.gold} stopOpacity={0.07} />
            <stop offset="100%" stopColor={PALETTE.bg} stopOpacity={0} />
          </linearGradient>

          <linearGradient id="s3-mist-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={PALETTE.mist} stopOpacity={0.06} />
            <stop offset="100%" stopColor={PALETTE.bg} stopOpacity={0} />
          </linearGradient>

          <radialGradient id="s3-horizon-aura" cx="50%" cy="68%" r="48%">
            <stop offset="0%" stopColor={PALETTE.saffron} stopOpacity={0.14} />
            <stop offset="55%" stopColor={PALETTE.gold} stopOpacity={0.05} />
            <stop offset="100%" stopColor={PALETTE.bg} stopOpacity={0} />
          </radialGradient>

          <filter id="s3-wave-glow" x="-10%" y="-40%" width="120%" height="180%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </>
      }
    >
      {/* Subtle warm lunar/saffron reflection over the calming waters */}
      <ellipse
        cx={960}
        cy={735}
        rx={620 + 40 * breath}
        ry={190}
        fill="url(#s3-horizon-aura)"
        opacity={0.75 + 0.25 * breath}
      />

      {/* Layered horizontal sine waves across the lower third */}
      {WAVE_LAYERS.map((layer) => {
        const { strokeD, fillD } = buildWavePaths(layer, t, settleFactor, breath);
        const isGold = layer.color === PALETTE.gold;

        return (
          <g key={layer.id}>
            {layer.hasFill && (
              <path
                d={fillD}
                fill={isGold ? 'url(#s3-gold-fill)' : 'url(#s3-mist-fill)'}
              />
            )}
            <path
              d={strokeD}
              fill="none"
              stroke={layer.color}
              strokeWidth={layer.strokeWidth * 3.2}
              strokeOpacity={layer.opacity * 0.28}
              filter="url(#s3-wave-glow)"
            />
            <path
              d={strokeD}
              fill="none"
              stroke={layer.color}
              strokeWidth={layer.strokeWidth}
              strokeOpacity={layer.opacity}
            />
          </g>
        );
      })}
    </NocturneCanvas>
  );
};

export default Scene3;
