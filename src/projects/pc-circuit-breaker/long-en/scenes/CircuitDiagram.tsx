import React from 'react';
import { COLORS, FONTS } from './constants';

export type BreakerState = 'CLOSED' | 'OPEN' | 'HALF-OPEN';

export const BREAKER_STATE_COLORS: Record<BreakerState, string> = {
  CLOSED: COLORS.successGreen,
  OPEN: COLORS.failureRed,
  'HALF-OPEN': COLORS.warningAmber,
};

export const BREAKER_STATE_LABELS: Record<BreakerState, string> = {
  CLOSED: 'ALLOW REQUESTS',
  OPEN: 'FAIL FAST',
  'HALF-OPEN': 'TEST RECOVERY',
};

/**
 * Canonical coordinates for the evolving E-Commerce Microservices Backbone:
 * User -> Order Service -> [Circuit Breaker] -> Payment Service -> Payment Database
 */
export const BACKBONE_X_NO_BREAKER = {
  user: 250,
  order: 685,
  payment: 1175,
  db: 1630,
} as const;

export const BACKBONE_X_WITH_BREAKER = {
  user: 205,
  order: 575,
  breaker: 960,
  payment: 1345,
  db: 1715,
} as const;

export interface CircuitBreakerSwitchProps {
  x: number;
  y: number;
  state: BreakerState;
  armOpenRatio?: number; // 0 = closed flat, 1 = fully open angled, 0.45 = half-open
  scale?: number;
  opacity?: number;
  subtitle?: string;
}

/**
 * Visual SVG Circuit Breaker component that physically shows Closed (connected),
 * Open (severed/blocked path), and Half-Open (narrow probe gate) states.
 */
export const CircuitBreakerSwitch: React.FC<CircuitBreakerSwitchProps> = ({
  x,
  y,
  state,
  armOpenRatio,
  scale = 1,
  opacity = 1,
  subtitle,
}) => {
  const color = BREAKER_STATE_COLORS[state];
  const openRatio =
    armOpenRatio !== undefined
      ? armOpenRatio
      : state === 'CLOSED'
        ? 0
        : state === 'OPEN'
          ? 1
          : 0.42;

  // Arm rotates upward around left terminal (-44, 0) to right terminal (+44, 0)
  const armAngleDeg = -openRatio * 42;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      {/* Outer protective housing */}
      <rect
        x={-114}
        y={-82}
        width={228}
        height={164}
        rx={20}
        fill={COLORS.backgroundDeep}
        stroke={color}
        strokeWidth={2.8}
      />
      <rect
        x={-114}
        y={-82}
        width={228}
        height={164}
        rx={20}
        fill={`${color}10`}
      />

      {/* Top label */}
      <text
        x={0}
        y={-52}
        textAnchor="middle"
        fill={COLORS.textSecondary}
        fontFamily={FONTS.mono}
        fontSize={12.5}
        fontWeight={700}
        letterSpacing="0.08em"
      >
        CIRCUIT BREAKER
      </text>

      {/* State badge */}
      <rect
        x={-68}
        y={-96}
        width={136}
        height={28}
        rx={14}
        fill={
          state === 'CLOSED'
            ? '#14532D'
            : state === 'OPEN'
              ? '#7F1D1D'
              : '#78350F'
        }
        stroke={color}
        strokeWidth={2}
      />
      <text
        x={0}
        y={-77.5}
        textAnchor="middle"
        fill={COLORS.textPrimary}
        fontFamily={FONTS.mono}
        fontSize={13}
        fontWeight={800}
        letterSpacing="0.06em"
      >
        {state}
      </text>

      {/* Switch terminals and bridge */}
      <line x1={-114} y1={4} x2={-48} y2={4} stroke={COLORS.textSecondary} strokeWidth={3} />
      <line x1={48} y1={4} x2={114} y2={4} stroke={color} strokeWidth={3} strokeDasharray={state === 'OPEN' ? '6 6' : undefined} strokeOpacity={state === 'OPEN' ? 0.35 : 1} />

      {/* Left & Right terminal circles */}
      <circle cx={-48} cy={4} r={8} fill={COLORS.surfaceCard} stroke={color} strokeWidth={3} />
      <circle cx={48} cy={4} r={8} fill={COLORS.surfaceCard} stroke={color} strokeWidth={3} />

      {/* Moving switch bridge arm */}
      <g transform={`translate(-48, 4) rotate(${armAngleDeg})`}>
        <line
          x1={0}
          y1={0}
          x2={96}
          y2={0}
          stroke={color}
          strokeWidth={5.5}
          strokeLinecap="round"
        />
        <circle cx={96} cy={0} r={5} fill={color} />
      </g>

      {/* Half-open probe indicator */}
      {state === 'HALF-OPEN' && (
        <line
          x1={-40}
          y1={4}
          x2={40}
          y2={4}
          stroke={COLORS.warningAmber}
          strokeWidth={2.5}
          strokeDasharray="5 6"
          strokeOpacity={0.75}
        />
      )}

      {/* Open block barrier */}
      {state === 'OPEN' && (
        <g transform="translate(48, 4)">
          <line x1={12} y1={-16} x2={12} y2={16} stroke={COLORS.failureRed} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      )}

      {/* Bottom mode caption */}
      <text
        x={0}
        y={52}
        textAnchor="middle"
        fill={color}
        fontFamily={FONTS.mono}
        fontSize={13.5}
        fontWeight={800}
      >
        {subtitle ?? BREAKER_STATE_LABELS[state]}
      </text>
    </g>
  );
};
