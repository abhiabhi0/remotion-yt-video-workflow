import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { DOC_FONTS } from '../../../../utils/docFonts';

export const PALETTE = {
  bg: '#070811',
  bgGlow: '#0F1328',
  bgDeep: '#04050B',
  gold: '#D4AF37',
  goldSoft: '#E9CE78',
  saffron: '#FF9933',
  ivory: '#F5F1E6',
  silver: '#CBD5E1',
  mist: '#94A3B8',
} as const;

export const CANVAS = {
  width: 1920,
  height: 1080,
  cx: 960,
  cy: 540,
  centerX: 960,
  centerY: 540,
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
  fadeInFrames = 30,
  fadeOutFrames = 30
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

/**
 * Smooth presence window in [0, 1] with eased fade-in and fade-out.
 */
export function cueWindow(
  t: number,
  startSec: number,
  endSec: number,
  fadeInSec = 0.8,
  fadeOutSec = 0.8
): number {
  const enter =
    fadeInSec > 0
      ? clampInterpolate(t, [startSec, startSec + fadeInSec], [0, 1], Easing.inOut(Easing.sin))
      : t >= startSec
        ? 1
        : 0;
  const exit =
    fadeOutSec > 0
      ? clampInterpolate(t, [endSec - fadeOutSec, endSec], [1, 0], Easing.inOut(Easing.sin))
      : t <= endSec
        ? 1
        : 0;
  return Math.min(enter, exit);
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
  tone: 'gold' | 'saffron' | 'mist' | 'ivory';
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
      toneVal < 0.42
        ? 'gold'
        : toneVal < 0.7
          ? 'saffron'
          : toneVal < 0.88
            ? 'mist'
            : 'ivory';

    particles.push({
      id: i,
      x: xMin + seededRandom(s + 1) * (xMax - xMin),
      y: yMin + seededRandom(s + 2) * (yMax - yMin),
      r: 0.9 + seededRandom(s + 3) * 2.4,
      opacity: 0.14 + seededRandom(s + 4) * 0.44,
      driftX: (seededRandom(s + 5) - 0.5) * 32,
      driftY: -8 - seededRandom(s + 7) * 28,
      phase: seededRandom(s + 8) * Math.PI * 2,
      speed: 0.3 + seededRandom(s + 9) * 0.7,
      tone,
    });
  }
  return particles;
}

export function particleColor(tone: Particle['tone']): string {
  if (tone === 'saffron') return PALETTE.saffron;
  if (tone === 'mist') return PALETTE.mist;
  if (tone === 'ivory') return PALETTE.ivory;
  return PALETTE.gold;
}

/**
 * Minimalist seated lotus-posture meditating silhouette geometry
 * centered horizontally at x = 960, resting on baseline y = 740.
 */
export const MEDITATOR_PATHS = {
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
  innerArmLeft: 'M 902 544 C 896 588, 886 626, 852 652',
  innerArmRight: 'M 1018 544 C 1024 588, 1034 626, 1068 652',
} as const;

export interface MeditatorLineworkProps {
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
  fill?: string;
  fillOpacity?: number;
  filter?: string;
  transform?: string;
  withCrescent?: boolean;
}

export const MeditatorLinework: React.FC<MeditatorLineworkProps> = ({
  stroke = PALETTE.gold,
  strokeWidth = 2,
  opacity = 0.78,
  fill = 'none',
  fillOpacity = 0,
  filter,
  transform,
  withCrescent = false,
}) => (
  <g opacity={opacity} filter={filter} transform={transform}>
    {fill !== 'none' && (
      <path d={MEDITATOR_PATHS.closedBody} fill={fill} fillOpacity={fillOpacity} />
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
    {withCrescent && (
      <g>
        {/* Subtle crescent moon above Shiva crown and third-eye bindu */}
        <path
          d="M 947 386 A 16 16 0 0 0 975 386 A 12 12 0 0 1 947 386 Z"
          fill={PALETTE.ivory}
          fillOpacity={0.75}
        />
        <circle cx={960} cy={424} r={2.2} fill={PALETTE.saffron} opacity={0.85} />
      </g>
    )}
  </g>
);

export interface DocumentaryStageProps {
  scenePrefix: string;
  fadeOpacity: number;
  bgGlowCenterX?: string;
  bgGlowCenterY?: string;
  bgGlowRadius?: string;
  bgGlowColor?: string;
  bgGlowOpacity?: number;
  vignetteOpacity?: number;
  cameraScale?: number;
  cameraX?: number;
  cameraY?: number;
  defs?: React.ReactNode;
  backdrop?: React.ReactNode;
  transparentStage?: boolean;
  children?: React.ReactNode;
  overlay?: React.ReactNode;
}

/**
 * Full-frame 1920x1080 cinematic documentary stage with cosmic midnight base,
 * controllable atmospheric radial glow, soft vignette, and deterministic camera rig.
 */
export const DocumentaryStage: React.FC<DocumentaryStageProps> = ({
  scenePrefix,
  fadeOpacity,
  bgGlowCenterX = '50%',
  bgGlowCenterY = '50%',
  bgGlowRadius = '62%',
  bgGlowColor = PALETTE.bgGlow,
  bgGlowOpacity = 0.95,
  vignetteOpacity = 0.68,
  cameraScale = 1,
  cameraX = 0,
  cameraY = 0,
  defs,
  backdrop,
  transparentStage = false,
  children,
  overlay,
}) => {
  const bgGradId = `${scenePrefix}-bg-grad`;
  const vigGradId = `${scenePrefix}-vig-grad`;
  const hasBackdrop = Boolean(backdrop) || transparentStage;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgDeep, overflow: 'hidden' }}>
      {backdrop ? (
        <AbsoluteFill style={{ opacity: fadeOpacity, pointerEvents: 'none' }}>
          {backdrop}
        </AbsoluteFill>
      ) : null}
      <svg
        viewBox="0 0 1920 1080"
        width="1920"
        height="1080"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: 'relative', background: 'transparent' }}
      >
        <defs>
          <radialGradient
            id={bgGradId}
            cx={bgGlowCenterX}
            cy={bgGlowCenterY}
            r={bgGlowRadius}
          >
            <stop offset="0%" stopColor={bgGlowColor} stopOpacity={bgGlowOpacity} />
            <stop offset="55%" stopColor={PALETTE.bg} stopOpacity={hasBackdrop ? 0.35 : 0.96} />
            <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity={hasBackdrop ? 0.65 : 1} />
          </radialGradient>

          <radialGradient id={vigGradId} cx="50%" cy="50%" r="72%">
            <stop offset="58%" stopColor={PALETTE.bgDeep} stopOpacity={0} />
            <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity={vignetteOpacity} />
          </radialGradient>

          {defs}
        </defs>

        {!hasBackdrop && <rect width="1920" height="1080" fill={PALETTE.bg} />}
        {!hasBackdrop && <rect width="1920" height="1080" fill={`url(#${bgGradId})`} />}

        <g
          opacity={fadeOpacity}
          transform={`translate(${960 + cameraX}, ${540 + cameraY}) scale(${cameraScale}) translate(-960, -540)`}
        >
          {children}
        </g>

        <rect
          width="1920"
          height="1080"
          fill={`url(#${vigGradId})`}
          pointerEvents="none"
        />
      </svg>

      {overlay ? (
        <AbsoluteFill style={{ opacity: fadeOpacity, pointerEvents: 'none' }}>
          {overlay}
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

export interface StatementOverlayProps {
  title?: string | null;
  subtitle?: string | null;
  sanskrit?: string | null;
  opacity?: number;
  y?: number;
  align?: 'center' | 'bottom' | 'top';
  fontSize?: number;
}

/**
 * Editorial documentary typography overlay rendered cleanly in HTML/CSS with
 * Google Fonts (Cormorant Garamond, Inter, Noto Serif Devanagari) and generous
 * Devanagari line-height so matras never clip.
 */
export const StatementOverlay: React.FC<StatementOverlayProps> = ({
  title,
  subtitle,
  sanskrit,
  opacity = 1,
  y,
  align = 'center',
  fontSize = 60,
}) => {
  if (opacity <= 0.005) return null;

  const topStyle =
    y !== undefined
      ? { top: y }
      : align === 'top'
        ? { top: 110 }
        : align === 'bottom'
          ? { bottom: 105 }
          : { top: '50%', transform: 'translateY(-50%)' };

  return (
    <div
      style={{
        position: 'absolute',
        left: 140,
        right: 140,
        ...topStyle,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 16,
        opacity,
        pointerEvents: 'none',
      }}
    >
      {sanskrit ? (
        <div
          style={{
            fontFamily: DOC_FONTS.devanagari,
            fontSize: 38,
            fontWeight: 600,
            lineHeight: 1.55,
            paddingTop: 4,
            paddingBottom: 4,
            letterSpacing: '0.04em',
            color: PALETTE.goldSoft,
            textShadow: '0 2px 24px rgba(212, 175, 55, 0.35)',
          }}
        >
          {sanskrit}
        </div>
      ) : null}

      {title ? (
        <div
          style={{
            fontFamily: DOC_FONTS.serif,
            fontSize,
            fontWeight: 500,
            lineHeight: 1.24,
            letterSpacing: '0.02em',
            color: PALETTE.ivory,
            textShadow: '0 4px 28px rgba(4, 5, 11, 0.9)',
            maxWidth: 1380,
          }}
        >
          {title}
        </div>
      ) : null}

      {subtitle ? (
        <div
          style={{
            fontFamily: DOC_FONTS.sans,
            fontSize: 28,
            fontWeight: 400,
            lineHeight: 1.5,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: PALETTE.mist,
            textShadow: '0 2px 18px rgba(4, 5, 11, 0.9)',
            maxWidth: 1180,
          }}
        >
          {subtitle}
        </div>
      ) : null}
    </div>
  );
};
