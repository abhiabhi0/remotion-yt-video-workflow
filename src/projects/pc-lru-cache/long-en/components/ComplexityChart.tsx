import React from 'react';
import { interpolate } from 'remotion';
import { LRU_COLORS, LRU_FONTS } from '../theme';

export interface ComplexityChartProps {
  width?: number;
  height?: number;
  /** 0..1 reveal progress */
  progress: number;
}

/**
 * Native SVG two-line asymptotic complexity illustration:
 * Cache size N vs Eviction work — rising O(N) vs flat O(1).
 * Explicitly labeled "Asymptotic illustration • no benchmark data".
 */
export const ComplexityChart: React.FC<ComplexityChartProps> = ({
  width = 820,
  height = 480,
  progress,
}) => {
  const isWide = width >= 1100;
  const padL = isWide ? 124 : 104;
  const padR = 44;
  const padT = isWide ? 76 : 68;
  const padB = isWide ? 94 : 86;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const lineReveal = interpolate(progress, [0.1, 0.85], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const x0 = padL;
  const y0 = padT + plotH;
  const xEnd = padL + plotW;
  const yTop = padT + 20;
  const yFlat = y0 - 38;

  const currentX = x0 + plotW * lineReveal;
  const currentLinearY = y0 - (y0 - yTop) * lineReveal;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={16}
        fill={LRU_COLORS.surface}
        stroke={LRU_COLORS.borderBright}
        strokeWidth={2}
      />

      {/* Explicit non-benchmark disclosure */}
      <text
        x={padL}
        y={isWide ? 44 : 38}
        fill={LRU_COLORS.muted}
        fontFamily={LRU_FONTS.mono}
        fontSize={isWide ? 28 : 22}
        fontWeight={700}
      >
        Asymptotic scaling • no benchmark data
      </text>

      {/* Grid lines */}
      {[0.25, 0.5, 0.75, 1].map((f) => {
        const gy = y0 - plotH * f;
        return (
          <line
            key={f}
            x1={x0}
            y1={gy}
            x2={xEnd}
            y2={gy}
            stroke={LRU_COLORS.gridLine}
            strokeWidth={1.5}
          />
        );
      })}

      {/* Axes */}
      <line x1={x0} y1={y0} x2={xEnd} y2={y0} stroke={LRU_COLORS.offWhite} strokeWidth={2.5} />
      <line x1={x0} y1={y0} x2={x0} y2={padT} stroke={LRU_COLORS.offWhite} strokeWidth={2.5} />

      <text
        x={(x0 + xEnd) / 2}
        y={height - (isWide ? 26 : 24)}
        textAnchor="middle"
        fill={LRU_COLORS.bodyInk}
        fontFamily={LRU_FONTS.mono}
        fontSize={isWide ? 31 : 25}
        fontWeight={800}
      >
        Cache Size (N) →
      </text>
      <text
        x={isWide ? 42 : 34}
        y={(padT + y0) / 2}
        textAnchor="middle"
        transform={`rotate(-90, ${isWide ? 42 : 34}, ${(padT + y0) / 2})`}
        fill={LRU_COLORS.bodyInk}
        fontFamily={LRU_FONTS.mono}
        fontSize={isWide ? 31 : 25}
        fontWeight={800}
      >
        Eviction Work →
      </text>

      {/* O(N) rising line */}
      <line
        x1={x0}
        y1={y0}
        x2={currentX}
        y2={currentLinearY}
        stroke={LRU_COLORS.coral}
        strokeWidth={5}
        strokeLinecap="round"
      />

      {/* O(1) flat line */}
      <line
        x1={x0}
        y1={yFlat}
        x2={currentX}
        y2={yFlat}
        stroke={LRU_COLORS.check}
        strokeWidth={5}
        strokeLinecap="round"
      />

      {/* End labels when revealed */}
      {lineReveal > 0.7 && (
        <g>
          <rect
            x={xEnd - (isWide ? 470 : 405)}
            y={yTop - 12}
            width={isWide ? 350 : 296}
            height={isWide ? 54 : 46}
            rx={10}
            fill={LRU_COLORS.coralDim}
            stroke={LRU_COLORS.coral}
            strokeWidth={2}
          />
          <text
            x={xEnd - (isWide ? 295 : 257)}
            y={yTop + (isWide ? 24 : 19)}
            textAnchor="middle"
            fill={LRU_COLORS.coral}
            fontFamily={LRU_FONTS.mono}
            fontSize={isWide ? 30 : 24}
            fontWeight={800}
          >
            Map-only: O(N)
          </text>

          <rect
            x={xEnd - (isWide ? 370 : 300)}
            y={yFlat - (isWide ? 68 : 58)}
            width={isWide ? 350 : 286}
            height={isWide ? 54 : 46}
            rx={10}
            fill={LRU_COLORS.checkDim}
            stroke={LRU_COLORS.check}
            strokeWidth={2}
          />
          <text
            x={xEnd - (isWide ? 195 : 157)}
            y={yFlat - (isWide ? 32 : 27)}
            textAnchor="middle"
            fill={LRU_COLORS.check}
            fontFamily={LRU_FONTS.mono}
            fontSize={isWide ? 30 : 24}
            fontWeight={800}
          >
            Map + DLL: O(1) ✓
          </text>
        </g>
      )}
    </svg>
  );
};
