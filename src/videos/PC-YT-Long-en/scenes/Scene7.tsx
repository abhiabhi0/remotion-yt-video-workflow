import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  CLAMP,
  CanvasBackdrop,
  KeywordOverlay,
  SceneHeader,
  interpolateAbs,
  reachedAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(7);

export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // Surge builds 96.74 -> 98.8s, breaker snaps open at 98.9s
  const surgeRatio = interpolateAbs(frame, fps, s0, [96.6, 98.8], [0, 1]);
  const tripped = reachedAbsSec(frame, fps, s0, 98.9);
  const armOpen = interpolateAbs(frame, fps, s0, [98.9, 99.4], [0, 1]);
  const protectedOp = interpolateAbs(frame, fps, s0, [100.48, 101.1], [0, 1]);

  const currentAmps = tripped
    ? 0
    : Math.round(interpolate(surgeRatio, [0, 1], [12, 48], CLAMP));
  const wireColor = tripped
    ? COLORS.borderBright
    : surgeRatio > 0.55
      ? COLORS.failureRed
      : surgeRatio > 0.2
        ? COLORS.warningAmber
        : COLORS.requestCyan;

  return (
    <AbsoluteFill>
      <CanvasBackdrop
        panX={sec * 4}
        panY={sec * 3}
        accentColor={tripped ? COLORS.successGreen : COLORS.warningAmber}
      />

      <SceneHeader
        badge="Physical Analogy"
        badgeColor={COLORS.requestCyan}
        title="The Electrical Circuit Breaker"
        subtitle="When excess current surges, a breaker trips open to protect downstream wiring"
      />

      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        {/* Circuit loop */}
        {/* Left source -> breaker */}
        <path
          d="M 380 490 L 380 390 L 790 390"
          fill="none"
          stroke={tripped ? COLORS.warningAmber : wireColor}
          strokeWidth={6}
          strokeLinecap="round"
        />
        {/* Breaker -> Load */}
        <path
          d="M 1110 390 L 1540 390 L 1540 490"
          fill="none"
          stroke={tripped ? COLORS.borderSubtle : wireColor}
          strokeWidth={6}
          strokeLinecap="round"
        />
        {/* Return ground path */}
        <path
          d="M 1540 620 L 1540 710 L 380 710 L 380 620"
          fill="none"
          stroke={tripped ? COLORS.borderSubtle : COLORS.healthyBlue}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray="12 8"
        />

        {/* Current flow dots when circuit is closed */}
        {!tripped &&
          [0, 0.25, 0.5, 0.75].map((off, idx) => {
            const speed = 0.35 + surgeRatio * 0.6;
            const t = (sec * speed + off) % 1;
            const px = 420 + t * 1080;
            return (
              <circle
                key={idx}
                cx={px}
                cy={390}
                r={8 + surgeRatio * 4}
                fill={wireColor}
              />
            );
          })}

        {/* Power Source Box */}
        <g transform="translate(380, 555)">
          <rect
            x={-130}
            y={-65}
            width={260}
            height={130}
            rx={18}
            fill={COLORS.surfaceCard}
            stroke={surgeRatio > 0.5 && !tripped ? COLORS.failureRed : COLORS.warningAmber}
            strokeWidth={2.5}
          />
          <text
            x={0}
            y={-18}
            textAnchor="middle"
            fill={COLORS.textSecondary}
            fontFamily={FONTS.mono}
            fontSize={13}
            fontWeight={700}
          >
            POWER SOURCE
          </text>
          <text
            x={0}
            y={18}
            textAnchor="middle"
            fill={tripped ? COLORS.warningAmber : wireColor}
            fontFamily={FONTS.mono}
            fontSize={28}
            fontWeight={800}
          >
            {tripped ? 'SURGE HALTED' : `${currentAmps}A LOAD`}
          </text>
        </g>

        {/* Mechanical Breaker Switch in Center */}
        <g transform="translate(950, 390)">
          <rect
            x={-160}
            y={-95}
            width={320}
            height={190}
            rx={22}
            fill={COLORS.backgroundDeep}
            stroke={tripped ? COLORS.failureRed : COLORS.requestCyan}
            strokeWidth={3}
          />
          <text
            x={0}
            y={-58}
            textAnchor="middle"
            fill={COLORS.textSecondary}
            fontFamily={FONTS.mono}
            fontSize={14}
            fontWeight={700}
            letterSpacing="0.06em"
          >
            ELECTRICAL BREAKER
          </text>
          <circle cx={-85} cy={10} r={10} fill={COLORS.surfaceElevated} stroke={COLORS.textPrimary} strokeWidth={3} />
          <circle cx={85} cy={10} r={10} fill={COLORS.surfaceElevated} stroke={COLORS.textPrimary} strokeWidth={3} />
          <g transform={`translate(-85, 10) rotate(${-armOpen * 44})`}>
            <line
              x1={0}
              y1={0}
              x2={170}
              y2={0}
              stroke={tripped ? COLORS.failureRed : wireColor}
              strokeWidth={7}
              strokeLinecap="round"
            />
          </g>
          <text
            x={0}
            y={68}
            textAnchor="middle"
            fill={tripped ? COLORS.failureRed : COLORS.requestCyan}
            fontFamily={FONTS.mono}
            fontSize={16}
            fontWeight={800}
          >
            {tripped ? 'TRIPPED — FLOW INTERRUPTED' : surgeRatio > 0.4 ? 'OVERCURRENT!' : 'NORMAL FLOW'}
          </text>
        </g>

        {/* Protected Downstream System */}
        <g transform="translate(1540, 555)">
          <rect
            x={-145}
            y={-65}
            width={290}
            height={130}
            rx={18}
            fill={COLORS.surfaceCard}
            stroke={tripped ? COLORS.successGreen : COLORS.healthyBlue}
            strokeWidth={2.8}
          />
          <text
            x={0}
            y={-18}
            textAnchor="middle"
            fill={COLORS.textSecondary}
            fontFamily={FONTS.mono}
            fontSize={13}
            fontWeight={700}
          >
            DOWNSTREAM SYSTEM
          </text>
          <text
            x={0}
            y={18}
            textAnchor="middle"
            fill={tripped ? COLORS.successGreen : COLORS.textPrimary}
            fontFamily={FONTS.heading}
            fontSize={24}
            fontWeight={800}
          >
            {tripped ? 'PROTECTED ✓' : 'Receiving Power'}
          </text>
        </g>
      </svg>

      <KeywordOverlay
        text="INTERRUPT FLOW TO PROTECT THE SYSTEM"
        subtext="Same principle — applied to distributed microservice calls"
        color={COLORS.successGreen}
        opacity={protectedOp}
      />
    </AbsoluteFill>
  );
};
