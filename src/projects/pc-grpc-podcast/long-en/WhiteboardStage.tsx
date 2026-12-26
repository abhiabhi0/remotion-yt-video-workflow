import React from 'react';
import { AbsoluteFill, Easing, interpolate } from 'remotion';
import { GRPC_COLORS, GRPC_FONTS, GRPC_SAFE } from './theme';

export const WhiteboardStage: React.FC<{
  children: React.ReactNode;
  chapterLabel?: string;
  showGridDots?: boolean;
  /** Subtle faint erased marker residue for opening/whiteboard authenticity */
  residueOpacity?: number;
}> = ({ children, chapterLabel, showGridDots = true, residueOpacity = 0.08 }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: GRPC_COLORS.ivoryBg,
        color: GRPC_COLORS.navyInk,
        fontFamily: GRPC_FONTS.body,
        overflow: 'hidden',
      }}
    >
      {/* Warm ivory subtle radial paper sheen & faint board texture */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}
      >
        <defs>
          <radialGradient id="wb-glow" cx="50%" cy="42%" r="65%">
            <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.9" />
            <stop offset="100%" stopColor={GRPC_COLORS.ivoryBg} stopOpacity="0" />
          </radialGradient>
          <pattern id="wb-dots" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="24" cy="24" r="1.2" fill={GRPC_COLORS.navyInk} fillOpacity="0.06" />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill="url(#wb-glow)" />
        {showGridDots && <rect width="1920" height="1080" fill="url(#wb-dots)" />}

        {/* Faint marker residue smudges when board is wiped */}
        {residueOpacity > 0 && (
          <g opacity={residueOpacity}>
            <path
              d="M 280 260 Q 520 220 790 275 M 310 310 Q 590 285 840 315 M 1120 380 C 1280 350 1440 420 1580 370"
              stroke={GRPC_COLORS.navyInk}
              strokeWidth="14"
              strokeLinecap="round"
              fill="none"
            />
            <ellipse
              cx="610"
              cy="470"
              rx="220"
              ry="48"
              fill={GRPC_COLORS.navyInk}
              opacity="0.35"
            />
          </g>
        )}

        {/* Subtle dry-erase frame border */}
        <rect
          x="32"
          y="28"
          width="1856"
          height="1024"
          rx="18"
          fill="none"
          stroke={GRPC_COLORS.ivoryLine}
          strokeWidth="3"
        />
      </svg>

      {chapterLabel && (
        <div
          style={{
            position: 'absolute',
            left: GRPC_SAFE.marginX,
            top: 46,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontFamily: GRPC_FONTS.mono,
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: GRPC_COLORS.navyMuted,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 99,
              backgroundColor: GRPC_COLORS.callCyanInk,
              display: 'inline-block',
            }}
          />
          {chapterLabel}
        </div>
      )}

      <div style={{ position: 'relative', zIndex: 2, width: '100%', height: '100%' }}>
        {children}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Deterministic animated SVG stroke drawing primitive.
 */
export const DrawnPath: React.FC<{
  d: string;
  length?: number;
  progress: number;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  fillOpacity?: number;
  strokeDasharray?: string;
}> = ({
  d,
  length = 1000,
  progress,
  stroke = GRPC_COLORS.navyInk,
  strokeWidth = 4,
  fill = 'none',
  fillOpacity = 1,
  strokeDasharray,
}) => {
  const clamped = Math.max(0, Math.min(1, progress));
  const offset = length * (1 - clamped);
  return (
    <path
      d={d}
      fill={fill}
      fillOpacity={fill === 'none' ? 0 : fillOpacity * clamped}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={strokeDasharray ?? `${length}`}
      strokeDashoffset={strokeDasharray ? undefined : offset}
      opacity={strokeDasharray ? clamped : 1}
    />
  );
};

export const WhiteboardQuestion: React.FC<{
  text: string;
  localFrame: number;
  startFrame?: number;
  top?: number;
  fontSize?: number;
  highlight?: string;
  highlightColor?: string;
}> = ({
  text,
  localFrame,
  startFrame = 0,
  top = 128,
  fontSize = 88,
  highlight,
  highlightColor = GRPC_COLORS.callCyanInk,
}) => {
  const p = interpolate(localFrame, [startFrame, startFrame + 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const yShift = interpolate(p, [0, 1], [18, 0]);

  let before = text;
  let match = '';
  let after = '';
  if (highlight && text.includes(highlight)) {
    const idx = text.indexOf(highlight);
    before = text.slice(0, idx);
    match = highlight;
    after = text.slice(idx + highlight.length);
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: GRPC_SAFE.marginX,
        right: GRPC_SAFE.marginX,
        top,
        opacity: p,
        transform: `translateY(${yShift}px)`,
        fontFamily: GRPC_FONTS.question,
        fontSize,
        fontWeight: 800,
        lineHeight: 1.12,
        letterSpacing: '-0.025em',
        color: GRPC_COLORS.navyInk,
      }}
    >
      {before}
      {match && (
        <span
          style={{
            color: highlightColor,
            textDecoration: 'underline',
            textDecorationThickness: 5,
            textUnderlineOffset: 10,
          }}
        >
          {match}
        </span>
      )}
      {after}
    </div>
  );
};
