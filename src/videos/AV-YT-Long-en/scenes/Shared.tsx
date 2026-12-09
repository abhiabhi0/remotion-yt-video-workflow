import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const PALETTE = {
  bg: '#080912',
  bgGlow: '#0F0E17',
  gold: '#D4AF37',
  saffron: '#FF9933',
  mist: '#94A3B8',
} as const;

export const CANVAS = {
  width: 1920,
  height: 1080,
  cx: 960,
  cy: 540,
} as const;

/**
 * Deterministic pseudo-random number in [0, 1) using a sine hash.
 * Safe for Remotion frame-by-frame rendering (never uses Math.random).
 */
export function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Clamped Remotion interpolate helper.
 */
export function clampInterpolate(
  input: number,
  inputRange: readonly number[],
  outputRange: readonly number[],
  easing?: (t: number) => number
): number {
  return interpolate(input, inputRange as number[], outputRange as number[], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
}

/**
 * Smooth sine-eased fade-in and fade-out opacity envelope for a scene.
 */
export function useSceneFade(
  durationInFrames: number,
  fadeInFrames = 45,
  fadeOutFrames = 45
): number {
  const frame = useCurrentFrame();
  const fadeIn =
    fadeInFrames > 0
      ? clampInterpolate(frame, [0, fadeInFrames], [0, 1], Easing.inOut(Easing.sin))
      : 1;
  const fadeOut =
    fadeOutFrames > 0
      ? clampInterpolate(
          frame,
          [Math.max(0, durationInFrames - fadeOutFrames), durationInFrames],
          [1, 0],
          Easing.inOut(Easing.sin)
        )
      : 1;
  return Math.min(fadeIn, fadeOut);
}

/**
 * Continuous breath-synced oscillation in [0, 1].
 */
export function useBreath(periodSec = 8, phaseOffsetRad = 0): number {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return 0.5 - 0.5 * Math.cos((t / periodSec) * Math.PI * 2 + phaseOffsetRad);
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  r: number;
  opacity: number;
  driftX: number;
  driftY: number;
  phase: number;
  speed: number;
  tone: 'gold' | 'saffron' | 'mist';
}

export function generateParticles(
  count: number,
  seedBase: number,
  bounds: { xMin?: number; xMax?: number; yMin?: number; yMax?: number } = {}
): Particle[] {
  const xMin = bounds.xMin ?? 0;
  const xMax = bounds.xMax ?? CANVAS.width;
  const yMin = bounds.yMin ?? 0;
  const yMax = bounds.yMax ?? CANVAS.height;

  const particles: Particle[] = [];
  for (let i = 0; i < count; i++) {
    const s = seedBase + i * 17.31;
    const toneVal = seededRandom(s + 6);
    const tone: Particle['tone'] =
      toneVal < 0.45 ? 'gold' : toneVal < 0.78 ? 'saffron' : 'mist';

    particles.push({
      id: i,
      x: xMin + seededRandom(s + 1) * (xMax - xMin),
      y: yMin + seededRandom(s + 2) * (yMax - yMin),
      r: 1.0 + seededRandom(s + 3) * 2.8,
      opacity: 0.14 + seededRandom(s + 4) * 0.42,
      driftX: (seededRandom(s + 5) - 0.5) * 40,
      driftY: -12 - seededRandom(s + 7) * 38,
      phase: seededRandom(s + 8) * Math.PI * 2,
      speed: 0.4 + seededRandom(s + 9) * 0.9,
      tone,
    });
  }
  return particles;
}

export function particleColor(tone: Particle['tone']): string {
  if (tone === 'saffron') return PALETTE.saffron;
  if (tone === 'mist') return PALETTE.mist;
  return PALETTE.gold;
}

/**
 * Minimalist seated lotus-posture meditating silhouette geometry
 * centered horizontally at x = 960, resting on baseline y = 740.
 */
export const MEDITATOR_PATHS = {
  /** Closed outer silhouette suitable for soft fills or glow layers */
  closedBody:
    'M 960 398 ' +
    'C 978 398, 991 412, 991 431 ' +
    'C 991 449, 978 463, 960 463 ' +
    'C 942 463, 929 449, 929 431 ' +
    'C 929 412, 942 398, 960 398 Z ' +
    'M 960 474 ' +
    'C 982 474, 1007 487, 1022 508 ' +
    'C 1038 532, 1047 576, 1068 614 ' +
    'C 1084 643, 1118 656, 1136 678 ' +
    'C 1149 694, 1143 722, 1116 731 ' +
    'C 1072 745, 1018 742, 960 742 ' +
    'C 902 742, 848 745, 804 731 ' +
    'C 777 722, 771 694, 784 678 ' +
    'C 802 656, 836 643, 852 614 ' +
    'C 873 576, 882 532, 898 508 ' +
    'C 913 487, 938 474, 960 474 Z',

  /** Refined open linework contours for antique-gold vector drawings */
  headCx: 960,
  headCy: 430,
  headRx: 30,
  headRy: 33,
  shouldersAndArms:
    'M 804 726 ' +
    'C 780 718, 774 694, 788 677 ' +
    'C 806 655, 838 643, 853 613 ' +
    'C 872 575, 882 532, 898 508 ' +
    'C 914 485, 937 475, 960 475 ' +
    'C 983 475, 1006 485, 1022 508 ' +
    'C 1038 532, 1048 575, 1067 613 ' +
    'C 1082 643, 1114 655, 1132 677 ' +
    'C 1146 694, 1140 718, 1116 726',
  lotusBase:
    'M 804 726 ' +
    'C 848 740, 902 738, 960 738 ' +
    'C 1018 738, 1072 740, 1116 726',
  crossedLegsFold:
    'M 848 674 C 892 694, 932 710, 960 712 C 988 710, 1028 694, 1072 674',
  innerArmLeft:
    'M 902 544 C 896 588, 886 626, 852 652',
  innerArmRight:
    'M 1018 544 C 1024 588, 1034 626, 1068 652',
  spineX: 960,
  spineTopY: 476,
  spineBottomY: 726,
} as const;

export interface MeditatorLineworkProps {
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
  fill?: string;
  fillOpacity?: number;
  filter?: string;
  transform?: string;
}

export const MeditatorLinework: React.FC<MeditatorLineworkProps> = ({
  stroke = PALETTE.gold,
  strokeWidth = 2,
  opacity = 0.72,
  fill = 'none',
  fillOpacity = 0,
  filter,
  transform,
}) => (
  <g opacity={opacity} filter={filter} transform={transform}>
    {fill !== 'none' && (
      <path
        d={MEDITATOR_PATHS.closedBody}
        fill={fill}
        fillOpacity={fillOpacity}
      />
    )}
    <ellipse
      cx={MEDITATOR_PATHS.headCx}
      cy={MEDITATOR_PATHS.headCy}
      rx={MEDITATOR_PATHS.headRx}
      ry={MEDITATOR_PATHS.headRy}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <path
      d={MEDITATOR_PATHS.shouldersAndArms}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d={MEDITATOR_PATHS.lotusBase}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
    <path
      d={MEDITATOR_PATHS.crossedLegsFold}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth * 0.72}
      strokeOpacity={0.55}
      strokeLinecap="round"
    />
    <path
      d={MEDITATOR_PATHS.innerArmLeft}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth * 0.65}
      strokeOpacity={0.42}
      strokeLinecap="round"
    />
    <path
      d={MEDITATOR_PATHS.innerArmRight}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth * 0.65}
      strokeOpacity={0.42}
      strokeLinecap="round"
    />
  </g>
);

/**
 * Shared 3D-perspective room wireframe lines (used in Scene 5, Scene 6, Scene 12)
 * so transitions between solid room, dissolving walls, and gentle return align seamlessly.
 */
export interface RoomSegment {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  weight: number;
  group: 'back' | 'corner' | 'floor' | 'ceiling';
}

export const ROOM_CUBE_SEGMENTS: readonly RoomSegment[] = [
  // Back wall rectangle
  { id: 'back-top', x1: 520, y1: 230, x2: 1400, y2: 230, weight: 1.5, group: 'back' },
  { id: 'back-bottom', x1: 520, y1: 740, x2: 1400, y2: 740, weight: 1.6, group: 'back' },
  { id: 'back-left', x1: 520, y1: 230, x2: 520, y2: 740, weight: 1.5, group: 'back' },
  { id: 'back-right', x1: 1400, y1: 230, x2: 1400, y2: 740, weight: 1.5, group: 'back' },
  // 4 perspective corner rays extending to frame edges
  { id: 'ray-tl', x1: 520, y1: 230, x2: 0, y2: 0, weight: 1.25, group: 'corner' },
  { id: 'ray-tr', x1: 1400, y1: 230, x2: 1920, y2: 0, weight: 1.25, group: 'corner' },
  { id: 'ray-bl', x1: 520, y1: 740, x2: 0, y2: 1080, weight: 1.4, group: 'corner' },
  { id: 'ray-br', x1: 1400, y1: 740, x2: 1920, y2: 1080, weight: 1.4, group: 'corner' },
  // Subtle perspective floor depth lines
  { id: 'floor-1', x1: 350, y1: 851, x2: 1570, y2: 851, weight: 0.9, group: 'floor' },
  { id: 'floor-2', x1: 175, y1: 965, x2: 1745, y2: 965, weight: 0.8, group: 'floor' },
  // Subtle ceiling depth line
  { id: 'ceil-1', x1: 300, y1: 133, x2: 1620, y2: 133, weight: 0.75, group: 'ceiling' },
];

export interface NocturneCanvasProps {
  scenePrefix: string;
  fadeOpacity: number;
  bgGlowCenterY?: string;
  bgGlowRadius?: string;
  bgGlowOpacity?: number;
  defs?: React.ReactNode;
  children: React.ReactNode;
}

export const NocturneCanvas: React.FC<NocturneCanvasProps> = ({
  scenePrefix,
  fadeOpacity,
  bgGlowCenterY = '52%',
  bgGlowRadius = '62%',
  bgGlowOpacity = 1,
  defs,
  children,
}) => {
  const bgGradId = `${scenePrefix}-bg-grad`;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bg }}>
      <svg
        viewBox="0 0 1920 1080"
        width="1920"
        height="1080"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient
            id={bgGradId}
            cx="50%"
            cy={bgGlowCenterY}
            r={bgGlowRadius}
          >
            <stop
              offset="0%"
              stopColor={PALETTE.bgGlow}
              stopOpacity={bgGlowOpacity}
            />
            <stop offset="100%" stopColor={PALETTE.bg} stopOpacity={1} />
          </radialGradient>
          {defs}
        </defs>

        <rect width="1920" height="1080" fill={PALETTE.bg} />
        <rect width="1920" height="1080" fill={`url(#${bgGradId})`} />

        <g opacity={fadeOpacity}>{children}</g>
      </svg>
    </AbsoluteFill>
  );
};
