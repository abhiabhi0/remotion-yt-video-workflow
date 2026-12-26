import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import { BACKBONE_X_NO_BREAKER } from './CircuitDiagram';
import {
  AnimatedArrow,
  ArchNode,
  CLAMP,
  CanvasBackdrop,
  CountdownRing,
  DataPacket,
  PillBadge,
  SceneHeader,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(4);
const BACKBONE_Y = 470;

const ROOT_CAUSES = [
  { label: 'DB Overloaded', cueSec: 49.2 },
  { label: 'Connection Pool Exhausted', cueSec: 51.24 },
  { label: 'Buggy Deployment', cueSec: 52.84 },
];

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  const paymentWarn = reachedAbsSec(frame, fps, s0, 46.2);
  const paymentFail = reachedAbsSec(frame, fps, s0, 50.0);
  const timeoutPhase = reachedAbsSec(frame, fps, s0, 55.7);

  // 5-second timeout countdown animation: 55.70 -> 59.90s
  const timeoutProgress = interpolateAbs(frame, fps, s0, [56.0, 59.8], [0, 1]);
  const elapsedSec = (timeoutProgress * 5).toFixed(1);
  const latencyMs = Math.round(
    interpolateAbs(frame, fps, s0, [46.5, 58.8], [28, 5000])
  );

  // Slow/stalled request packet creeping toward Payment Service
  const stalledT = interpolateAbs(frame, fps, s0, [56.0, 59.8], [0.08, 0.72]);
  const realProblemOp = interpolateAbs(frame, fps, s0, [60.4, 61.2], [0, 1]);

  return (
    <AbsoluteFill>
      <CanvasBackdrop
        panX={sec * 4}
        panY={sec * 2}
        accentColor={paymentFail ? COLORS.failureRed : COLORS.warningAmber}
      />

      <SceneHeader
        badge="Degradation Begins"
        badgeColor={COLORS.warningAmber}
        title="Payment Service Starts Failing"
        subtitle="Latency climbs from milliseconds to 5-second timeouts under downstream stress"
      />

      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <AnimatedArrow
          x1={BACKBONE_X_NO_BREAKER.user + 132}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_NO_BREAKER.order - 142}
          y2={BACKBONE_Y}
          color={COLORS.requestCyan}
          progress={1}
          dashed
          dashSpeed={1.8}
          label="Incoming Orders"
        />
        <AnimatedArrow
          x1={BACKBONE_X_NO_BREAKER.order + 142}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_NO_BREAKER.payment - 142}
          y2={BACKBONE_Y}
          color={timeoutPhase ? COLORS.failureRed : COLORS.warningAmber}
          progress={1}
          dashed
          dashSpeed={timeoutPhase ? 0.45 : 1.0}
          label={timeoutPhase ? 'WAITING 5.0s...' : `LATENCY: ${latencyMs}ms`}
          labelOffsetY={-26}
        />
        <AnimatedArrow
          x1={BACKBONE_X_NO_BREAKER.payment + 142}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_NO_BREAKER.db - 136}
          y2={BACKBONE_Y}
          color={paymentFail ? COLORS.failureRed : COLORS.warningAmber}
          progress={1}
          dashed
          dashSpeed={0.35}
          label="LOCKED / SLOW"
          labelOffsetY={-26}
        />

        {/* Stalled packet waiting on Payment Service */}
        <DataPacket
          x1={BACKBONE_X_NO_BREAKER.order + 142}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_NO_BREAKER.payment - 142}
          y2={BACKBONE_Y}
          t={stalledT}
          label={`${elapsedSec}s`}
          color={COLORS.failureRed}
          visible={timeoutPhase}
        />

        {/* 5.0s Timeout Countdown Ring */}
        {timeoutPhase && (
          <CountdownRing
            x={(BACKBONE_X_NO_BREAKER.order + BACKBONE_X_NO_BREAKER.payment) / 2}
            y={BACKBONE_Y + 125}
            radius={52}
            progress={timeoutProgress}
            displayValue={`${elapsedSec}s`}
            label="TIMEOUT"
            color={timeoutProgress > 0.85 ? COLORS.failureRed : COLORS.warningAmber}
            opacity={interpolateAbs(frame, fps, s0, [55.7, 56.2], [0, 1])}
          />
        )}

        {/* Backbone Nodes */}
        <ArchNode
          x={BACKBONE_X_NO_BREAKER.user}
          y={BACKBONE_Y}
          width={260}
          height={142}
          kind="client"
          title="User"
          subtitle="Waiting for checkout"
          status="OK"
        />
        <ArchNode
          x={BACKBONE_X_NO_BREAKER.order}
          y={BACKBONE_Y}
          width={280}
          height={142}
          kind="order"
          title="Order Service"
          subtitle="Holding open calls"
          status={timeoutPhase ? 'SLOW' : 'HEALTHY'}
          warningFlash={timeoutPhase ? 0.6 : 0}
          loadRatio={interpolateAbs(frame, fps, s0, [46.0, 61.5], [0.25, 0.68])}
        />
        <ArchNode
          x={BACKBONE_X_NO_BREAKER.payment}
          y={BACKBONE_Y}
          width={280}
          height={142}
          kind="payment"
          title="Payment Service"
          subtitle={`p99: ${latencyMs}ms`}
          status={paymentFail ? 'FAILING' : paymentWarn ? 'SLOW' : 'HEALTHY'}
          warningFlash={paymentWarn && !paymentFail ? 0.8 : 0}
          dangerFlash={paymentFail ? 0.9 : 0}
          loadRatio={interpolateAbs(frame, fps, s0, [45.5, 55.0], [0.45, 0.96])}
        />
        <ArchNode
          x={BACKBONE_X_NO_BREAKER.db}
          y={BACKBONE_Y}
          width={268}
          height={142}
          kind="db"
          title="Payment DB"
          subtitle="CPU 98% • Pool Full"
          status={paymentFail ? 'OVERLOADED' : 'SLOW'}
          dangerFlash={paymentFail ? 0.85 : 0}
          warningFlash={!paymentFail ? 0.7 : 0}
        />
      </svg>

      {/* Root Cause Pills beneath Payment Service & DB */}
      <div
        style={{
          position: 'absolute',
          top: 660,
          left: 880,
          right: 72,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 16,
        }}
      >
        {ROOT_CAUSES.map((cause) => {
          const sp = springAtAbsSec(frame, fps, s0, cause.cueSec, 15, 180);
          const op = interpolateAbs(frame, fps, s0, [cause.cueSec, cause.cueSec + 0.3], [0, 1]);
          return (
            <PillBadge
              key={cause.label}
              text={cause.label}
              color={COLORS.failureRed}
              icon="▲"
              opacity={op}
              scale={interpolate(sp, [0, 1], [0.88, 1], CLAMP)}
            />
          );
        })}
      </div>

      {/* Causal Transition Warning */}
      <div
        style={{
          position: 'absolute',
          top: 860,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: realProblemOp,
        }}
      >
        <div
          style={{
            padding: '12px 28px',
            borderRadius: 14,
            backgroundColor: 'rgba(127, 29, 29, 0.45)',
            border: `1.5px solid ${COLORS.failureRed}`,
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            color: '#FCA5A5',
          }}
        >
          5s TIMEOUT PER REQUEST × RISING CONCURRENCY = RESOURCE EXHAUSTION
        </div>
      </div>
    </AbsoluteFill>
  );
};
