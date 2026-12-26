import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { CS_COLORS, CS_FONTS, CS_HEIGHT, CS_SAFE, CS_WIDTH } from '../theme';

const MODE_PALETTE: Record<string, { color: string; bg: string }> = {
  PROBLEM: { color: CS_COLORS.coral, bg: CS_COLORS.coralBg },
  BASICS: { color: CS_COLORS.cyan, bg: CS_COLORS.cyanBg },
  FAILURE: { color: CS_COLORS.coral, bg: CS_COLORS.coralBg },
  SOLUTION: { color: CS_COLORS.green, bg: CS_COLORS.greenBg },
  SCALING: { color: CS_COLORS.violet, bg: CS_COLORS.violetBg },
  SAFETY: { color: CS_COLORS.amber, bg: CS_COLORS.amberBg },
  TIMING: { color: CS_COLORS.amber, bg: CS_COLORS.amberBg },
  RECAP: { color: CS_COLORS.green, bg: CS_COLORS.greenBg },
  QUESTION: { color: CS_COLORS.violet, bg: CS_COLORS.violetBg },
};

export interface StageProps {
  absFrame: number;
  chapterNumber: number;
  totalChapters?: number;
  title: string;
  subtitle?: string;
  mode: string;
  children: React.ReactNode;
}

export const Stage: React.FC<StageProps> = ({
  absFrame,
  chapterNumber,
  totalChapters = 9,
  mode,
  children,
}) => {
  const palette = MODE_PALETTE[mode] ?? { color: CS_COLORS.cyan, bg: CS_COLORS.cyanBg };
  const driftX = 960 + Math.sin(absFrame / 280) * 160;
  const driftY = 390 + Math.cos(absFrame / 340) * 80;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CS_COLORS.bgDeep,
        color: CS_COLORS.white,
        fontFamily: CS_FONTS.body,
        overflow: 'hidden',
      }}
    >
      {/* Background: calm radial gradient + crisp architectural grid */}
      <svg
        width={CS_WIDTH}
        height={CS_HEIGHT}
        viewBox={`0 0 ${CS_WIDTH} ${CS_HEIGHT}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <defs>
          <radialGradient id="cs-bg-radial" cx="50%" cy="42%" r="68%">
            <stop offset="0%" stopColor="#14203B" stopOpacity="0.52" />
            <stop offset="58%" stopColor="#0A1020" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#060A14" stopOpacity="1" />
          </radialGradient>
          <radialGradient
            id="cs-bg-spot"
            cx={driftX / CS_WIDTH}
            cy={driftY / CS_HEIGHT}
            r="0.45"
          >
            <stop offset="0%" stopColor={palette.color} stopOpacity="0.06" />
            <stop offset="100%" stopColor={palette.color} stopOpacity="0" />
          </radialGradient>
          <pattern id="cs-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke={CS_COLORS.gridLine}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width={CS_WIDTH} height={CS_HEIGHT} fill="url(#cs-bg-radial)" />
        <rect width={CS_WIDTH} height={CS_HEIGHT} fill="url(#cs-grid)" />
        <rect width={CS_WIDTH} height={CS_HEIGHT} fill="url(#cs-bg-spot)" />
      </svg>

      {/* Minimal silent chapter progress hairline along the very top edge */}
      <div
        style={{
          position: 'absolute',
          left: CS_SAFE.marginX,
          right: CS_SAFE.marginX,
          top: 18,
          height: 3,
          display: 'flex',
          gap: 6,
          opacity: 0.72,
        }}
      >
        {Array.from({ length: totalChapters }, (_, i) => {
          const ch = i + 1;
          const active = ch === chapterNumber;
          const done = ch < chapterNumber;
          const opacity = active
            ? interpolate(Math.sin(absFrame / 18), [-1, 1], [0.76, 1])
            : done
              ? 0.55
              : 0.18;
          return (
            <div
              key={ch}
              style={{
                flex: 1,
                height: '100%',
                borderRadius: 2,
                backgroundColor: active
                  ? palette.color
                  : done
                    ? CS_COLORS.green
                    : CS_COLORS.border,
                opacity,
              }}
            />
          );
        })}
      </div>

      {/* Safe main stage — vertically centered above captions rail with zero header clutter */}
      <div
        style={{
          position: 'absolute',
          left: CS_SAFE.marginX,
          right: CS_SAFE.marginX,
          top: 68,
          width: CS_SAFE.contentWidth,
          height: CS_SAFE.stageHeight,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
