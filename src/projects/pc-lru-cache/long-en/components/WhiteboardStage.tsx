import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { LRU_COLORS, LRU_FONTS, LRU_SAFE, LRU_WIDTH, LRU_HEIGHT } from '../theme';

export type ModeBadgeKind =
  | 'CONCEPT'
  | 'PSEUDOCODE'
  | 'GO · MAP + COUNTER'
  | 'GO · MAP + DOUBLY LINKED LIST'
  | 'TRACE · CAP = 2'
  | 'COMPLEXITY'
  | 'CONCURRENCY';

export interface ChapterTab {
  id: number;
  shortLabel: string;
  startFrame: number;
  endFrame: number;
}

export const CHAPTER_TABS: readonly ChapterTab[] = [
  { id: 1, shortLabel: '1. LRU Concept', startFrame: 0, endFrame: 3600 },
  { id: 2, shortLabel: '2. Map + Counter', startFrame: 3600, endFrame: 8500 },
  { id: 3, shortLabel: '3. Why DLL + Map', startFrame: 8500, endFrame: 11200 },
  { id: 4, shortLabel: '4. Optimal Design', startFrame: 11200, endFrame: 16200 },
  { id: 5, shortLabel: '5. Go Map-Only', startFrame: 16200, endFrame: 19200 },
  { id: 6, shortLabel: '6. Go Map + DLL', startFrame: 19200, endFrame: 26600 },
  { id: 7, shortLabel: '7. Trace (Cap 2)', startFrame: 26600, endFrame: 29200 },
  { id: 8, shortLabel: '8. Complexity', startFrame: 29200, endFrame: 31000 },
  { id: 9, shortLabel: '9. Mutex & Recap', startFrame: 31000, endFrame: 34828 },
];

const MODE_COLORS: Record<ModeBadgeKind, { bg: string; border: string; text: string }> = {
  CONCEPT: { bg: LRU_COLORS.cyanDim, border: LRU_COLORS.cyan, text: LRU_COLORS.cyan },
  PSEUDOCODE: { bg: LRU_COLORS.violetDim, border: LRU_COLORS.violet, text: LRU_COLORS.violet },
  'GO · MAP + COUNTER': { bg: LRU_COLORS.amberDim, border: LRU_COLORS.amber, text: LRU_COLORS.amber },
  'GO · MAP + DOUBLY LINKED LIST': { bg: LRU_COLORS.checkDim, border: LRU_COLORS.check, text: LRU_COLORS.check },
  'TRACE · CAP = 2': { bg: LRU_COLORS.cyanDim, border: LRU_COLORS.cyan, text: LRU_COLORS.cyan },
  COMPLEXITY: { bg: LRU_COLORS.coralDim, border: LRU_COLORS.coral, text: LRU_COLORS.coral },
  CONCURRENCY: { bg: LRU_COLORS.coralDim, border: LRU_COLORS.coral, text: LRU_COLORS.coral },
};

export interface WhiteboardStageProps {
  absFrame: number;
  chapterNumber: number;
  chapterTitle: string;
  mode: ModeBadgeKind;
  subtitle?: string;
  children: React.ReactNode;
}

/**
 * Multi-layered deep-ink engineering whiteboard ground with subtle grid,
 * radial depth, chapter progress hairline, and explicit mode distinction.
 */
export const WhiteboardStage: React.FC<WhiteboardStageProps> = ({
  absFrame,
  chapterNumber,
  chapterTitle,
  mode,
  subtitle,
  children,
}) => {
  const modeStyle = MODE_COLORS[mode];
  // Subtle deterministic ambient light drift (no random, pure function of absFrame)
  const driftX = 960 + Math.sin(absFrame / 240) * 140;
  const driftY = 380 + Math.cos(absFrame / 310) * 70;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: LRU_COLORS.bgDeep,
        color: LRU_COLORS.offWhite,
        fontFamily: LRU_FONTS.body,
        overflow: 'hidden',
      }}
    >
      {/* Layer 1: Radial depth + subtle engineering grid */}
      <svg
        width={LRU_WIDTH}
        height={LRU_HEIGHT}
        viewBox={`0 0 ${LRU_WIDTH} ${LRU_HEIGHT}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <defs>
          <radialGradient id="wb-ambient" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#162241" stopOpacity="0.58" />
            <stop offset="60%" stopColor="#0B1120" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#070B16" stopOpacity="1" />
          </radialGradient>
          <radialGradient
            id="wb-spot"
            cx={driftX / LRU_WIDTH}
            cy={driftY / LRU_HEIGHT}
            r="0.45"
          >
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
          </radialGradient>
          <pattern id="wb-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke={LRU_COLORS.gridLine}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width={LRU_WIDTH} height={LRU_HEIGHT} fill="url(#wb-ambient)" />
        <rect width={LRU_WIDTH} height={LRU_HEIGHT} fill="url(#wb-grid)" />
        <rect width={LRU_WIDTH} height={LRU_HEIGHT} fill="url(#wb-spot)" />
      </svg>

      {/* Layer 2: Compact top header bar */}
      <div
        style={{
          position: 'absolute',
          left: LRU_SAFE.marginX,
          right: LRU_SAFE.marginX,
          top: 28,
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${LRU_COLORS.border}`,
          paddingBottom: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              fontFamily: LRU_FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              color: LRU_COLORS.cyan,
              backgroundColor: LRU_COLORS.cyanDim,
              border: `1.5px solid ${LRU_COLORS.cyan}`,
              borderRadius: 8,
              padding: '5px 14px',
              letterSpacing: '0.02em',
            }}
          >
            {String(chapterNumber).padStart(2, '0')} / 09
          </div>
          <div
            style={{
              fontFamily: LRU_FONTS.heading,
              fontSize: 30,
              fontWeight: 700,
              color: LRU_COLORS.offWhite,
              letterSpacing: '-0.02em',
            }}
          >
            {chapterTitle}
          </div>
          {subtitle ? (
            <div
              style={{
                fontFamily: LRU_FONTS.body,
                fontSize: 22,
                fontWeight: 500,
                color: LRU_COLORS.muted,
                marginLeft: 6,
              }}
            >
              — {subtitle}
            </div>
          ) : null}
        </div>

        {/* Explicit Pseudocode vs Go vs Concept indicator */}
        <div
          style={{
            fontFamily: LRU_FONTS.mono,
            fontSize: 20,
            fontWeight: 700,
            color: modeStyle.text,
            backgroundColor: modeStyle.bg,
            border: `1.5px solid ${modeStyle.border}`,
            borderRadius: 10,
            padding: '6px 18px',
            letterSpacing: '0.03em',
          }}
        >
          {mode}
        </div>
      </div>

      {/* Subtle 9-segment progress bar directly under top border */}
      <div
        style={{
          position: 'absolute',
          left: LRU_SAFE.marginX,
          right: LRU_SAFE.marginX,
          top: 91,
          height: 3,
          display: 'flex',
          gap: 6,
        }}
      >
        {Array.from({ length: 9 }, (_, i) => {
          const ch = i + 1;
          const active = ch === chapterNumber;
          const done = ch < chapterNumber;
          const barOpacity = active
            ? interpolate(Math.sin(absFrame / 15), [-1, 1], [0.78, 1])
            : done
              ? 0.65
              : 0.22;
          return (
            <div
              key={ch}
              style={{
                flex: 1,
                height: '100%',
                borderRadius: 2,
                backgroundColor: active
                  ? LRU_COLORS.cyan
                  : done
                    ? LRU_COLORS.check
                    : LRU_COLORS.border,
                opacity: barOpacity,
              }}
            />
          );
        })}
      </div>

      {/* Layer 3: Safe Stage Content (y: 114 .. 904) */}
      <div
        style={{
          position: 'absolute',
          left: LRU_SAFE.marginX,
          right: LRU_SAFE.marginX,
          top: 114,
          height: 790,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
