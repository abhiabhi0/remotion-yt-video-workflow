import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import { CircuitBreakerSwitch } from './CircuitDiagram';
import {
  AnimatedArrow,
  ArchNode,
  CanvasBackdrop,
  KeywordOverlay,
  SceneHeader,
  interpolateAbs,
  reachedAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(21);

export const Scene21: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // Step-by-step payoff matching 328.62 -> 337.16s
  const step1Fail = reachedAbsSec(frame, fps, s0, 328.62); // One service fails
  const step2Queue = reachedAbsSec(frame, fps, s0, 329.98); // Requests keep coming
  const step3Exhaust = reachedAbsSec(frame, fps, s0, 331.76); // Resources get exhausted
  const step4Spread = reachedAbsSec(frame, fps, s0, 333.4); // Failure spreads
  const breakerInterrupts = reachedAbsSec(frame, fps, s0, 335.06); // Circuit breaker interrupts chain

  return (
    <AbsoluteFill>
      <CanvasBackdrop
        panX={sec * 4}
        panY={sec * 2}
        accentColor={breakerInterrupts ? COLORS.successGreen : COLORS.failureRed}
      />

      <SceneHeader
        badge="System Protection"
        badgeColor={COLORS.successGreen}
        title="The Production Problem It Solves"
        subtitle="Payment failure with vs. without a Circuit Breaker"
      />

      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        {/* TOP LANE: WITHOUT CIRCUIT BREAKER -> FAILURE SPREADS */}
        <g transform="translate(0, 295)">
          <rect
            x={96}
            y={-52}
            width={1728}
            height={235}
            rx={22}
            fill="#191016"
            stroke={step4Spread ? COLORS.failureRed : COLORS.borderBright}
            strokeWidth={2}
          />
          <text x={132} y={-14} fill="#FCA5A5" fontFamily={FONTS.mono} fontSize={15} fontWeight={800}>
            WITHOUT CIRCUIT BREAKER → FAILURE SPREADS
          </text>

          <AnimatedArrow
            x1={380}
            y1={74}
            x2={570}
            y2={74}
            color={step4Spread ? COLORS.failureRed : COLORS.healthyBlue}
            progress={1}
            dashed
            dashSpeed={1.2}
          />
          <AnimatedArrow
            x1={840}
            y1={74}
            x2={1060}
            y2={74}
            color={step2Queue ? COLORS.failureRed : COLORS.warningAmber}
            progress={1}
            dashed
            dashSpeed={0.8}
            label={step2Queue ? '5s TIMEOUT QUEUE' : undefined}
          />
          <AnimatedArrow
            x1={1340}
            y1={74}
            x2={1470}
            y2={74}
            color={COLORS.failureRed}
            progress={1}
            dashed
            dashSpeed={0.5}
          />

          <ArchNode
            x={255}
            y={74}
            width={245}
            height={118}
            kind="gateway"
            title="Upstream API"
            subtitle="Cascading 504"
            status={step4Spread ? 'FAILING' : 'HEALTHY'}
            dangerFlash={step4Spread ? 0.9 : 0}
          />
          <ArchNode
            x={705}
            y={74}
            width={265}
            height={118}
            kind="order"
            title="Order Service"
            subtitle="Threads Exhausted"
            status={step3Exhaust ? 'OVERLOADED' : step2Queue ? 'SLOW' : 'HEALTHY'}
            dangerFlash={step3Exhaust ? 0.95 : 0}
            warningFlash={step2Queue && !step3Exhaust ? 0.7 : 0}
          />
          <ArchNode
            x={1200}
            y={74}
            width={270}
            height={118}
            kind="payment"
            title="Payment Service"
            subtitle="Root Failure"
            status={step1Fail ? 'FAILING' : 'SLOW'}
            dangerFlash={step1Fail ? 1 : 0}
          />
          <ArchNode
            x={1605}
            y={74}
            width={240}
            height={118}
            kind="db"
            title="Payment DB"
            subtitle="Overloaded"
            status="FAILING"
            dangerFlash={0.85}
          />
        </g>

        {/* BOTTOM LANE: WITH CIRCUIT BREAKER -> FAILURE ISOLATED */}
        <g transform="translate(0, 610)">
          <rect
            x={96}
            y={-52}
            width={1728}
            height={235}
            rx={22}
            fill="#0B1C1A"
            stroke={breakerInterrupts ? COLORS.successGreen : COLORS.borderBright}
            strokeWidth={2.2}
          />
          <text x={132} y={-14} fill="#86EFAC" fontFamily={FONTS.mono} fontSize={15} fontWeight={800}>
            WITH CIRCUIT BREAKER → FAILURE ISOLATED
          </text>

          <AnimatedArrow
            x1={380}
            y1={74}
            x2={555}
            y2={74}
            color={COLORS.successGreen}
            progress={1}
          />
          <AnimatedArrow
            x1={815}
            y1={74}
            x2={920}
            y2={74}
            color={COLORS.requestCyan}
            progress={1}
          />
          <AnimatedArrow
            x1={1130}
            y1={74}
            x2={1255}
            y2={74}
            color={COLORS.borderSubtle}
            progress={1}
            dashed
            opacity={0.3}
            label="ISOLATED"
          />
          <AnimatedArrow
            x1={1525}
            y1={74}
            x2={1590}
            y2={74}
            color={COLORS.borderSubtle}
            progress={1}
            dashed
            opacity={0.35}
          />

          <ArchNode
            x={255}
            y={74}
            width={245}
            height={118}
            kind="gateway"
            title="Upstream API"
            subtitle="Responsive"
            status="HEALTHY"
          />
          <ArchNode
            x={685}
            y={74}
            width={255}
            height={118}
            kind="order"
            title="Order Service"
            subtitle="Resources Safe"
            status="PROTECTED"
            highlight={breakerInterrupts}
          />
          <CircuitBreakerSwitch
            x={1025}
            y={74}
            state="OPEN"
            scale={0.86}
            subtitle="CHAIN BROKEN"
          />
          <ArchNode
            x={1390}
            y={74}
            width={260}
            height={118}
            kind="payment"
            title="Payment Service"
            subtitle="Contained Fault"
            status="FAILING"
            dangerFlash={0.8}
          />
          <ArchNode
            x={1695}
            y={74}
            width={210}
            height={118}
            kind="db"
            title="Payment DB"
            subtitle="Healing"
            status="RECOVERING"
          />
        </g>
      </svg>

      <KeywordOverlay
        text="FAILURE ISOLATED AT THE BOUNDARY"
        subtext="The circuit breaker interrupts the cascading chain"
        color={COLORS.successGreen}
        opacity={interpolateAbs(frame, fps, s0, [335.06, 335.6], [0, 1])}
      />
    </AbsoluteFill>
  );
};
