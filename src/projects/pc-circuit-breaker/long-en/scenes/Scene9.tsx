import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import { BACKBONE_X_WITH_BREAKER, CircuitBreakerSwitch } from './CircuitDiagram';
import {
  AnimatedArrow,
  ArchNode,
  CLAMP,
  CanvasBackdrop,
  KeywordOverlay,
  SceneHeader,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(9);
const BACKBONE_Y = 415;

export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  const paymentLoad = interpolateAbs(frame, fps, s0, [118.82, 125.0], [0.95, 0.25]);
  const mythCardOp = interpolateAbs(frame, fps, s0, [126.9, 127.6], [0, 1]);
  const isolationOp = interpolateAbs(frame, fps, s0, [130.36, 130.9], [0, 1]);
  const truthSpring = springAtAbsSec(frame, fps, s0, 130.36, 15, 170);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 4} panY={sec * 2} accentColor={COLORS.successGreen} />

      <SceneHeader
        badge="Scope & Boundary"
        badgeColor={COLORS.requestCyan}
        title="Protects Resources & Gives Time to Recover"
        subtitle="A circuit breaker does not repair the broken service — it stops failure from spreading"
      />

      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.user + 124}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.order - 134}
          y2={BACKBONE_Y}
          color={COLORS.healthyBlue}
          progress={1}
          dashed
          dashSpeed={1.8}
        />
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.order + 134}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.breaker - 114}
          y2={BACKBONE_Y}
          color={COLORS.failureRed}
          progress={1}
          label="Short-Circuited"
        />
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.breaker + 114}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.payment - 134}
          y2={BACKBONE_Y}
          color={COLORS.borderSubtle}
          progress={1}
          dashed
          opacity={0.35}
          label="0 req/s"
        />
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.payment + 134}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.db - 122}
          y2={BACKBONE_Y}
          color={COLORS.databaseNode}
          progress={1}
          dashed
          dashSpeed={0.8}
        />

        <ArchNode
          x={BACKBONE_X_WITH_BREAKER.user}
          y={BACKBONE_Y}
          width={238}
          height={132}
          kind="client"
          title="User"
          subtitle="Fast response"
          status="OK"
        />
        <ArchNode
          x={BACKBONE_X_WITH_BREAKER.order}
          y={BACKBONE_Y}
          width={260}
          height={136}
          kind="order"
          title="Order Service"
          subtitle="Resources Protected"
          status="PROTECTED"
          loadRatio={0.18}
          highlight
        />

        <CircuitBreakerSwitch
          x={BACKBONE_X_WITH_BREAKER.breaker}
          y={BACKBONE_Y}
          state="OPEN"
          subtitle="ISOLATING FAULT"
        />

        <ArchNode
          x={BACKBONE_X_WITH_BREAKER.payment}
          y={BACKBONE_Y}
          width={260}
          height={136}
          kind="payment"
          title="Payment Service"
          subtitle="Load shedding active"
          status="RECOVERING"
          warningFlash={reachedAbsSec(frame, fps, s0, 122.0) ? 0 : 0.4}
          loadRatio={paymentLoad}
        />
        <ArchNode
          x={BACKBONE_X_WITH_BREAKER.db}
          y={BACKBONE_Y}
          width={236}
          height={132}
          kind="db"
          title="Payment DB"
          subtitle="Pool draining"
          status="RECOVERING"
        />
      </svg>

      {/* Myth vs Reality Clarifier Cards (126.90s+) */}
      <div
        style={{
          position: 'absolute',
          top: 605,
          left: 110,
          right: 110,
          display: 'flex',
          gap: 36,
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${COLORS.failureRed}88`,
            borderRadius: 18,
            padding: '24px 30px',
            opacity: mythCardOp,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 800, color: '#FCA5A5' }}>
            ✕ WHAT IT DOES NOT DO
          </span>
          <div style={{ fontFamily: FONTS.heading, fontSize: 26, fontWeight: 800, color: COLORS.textPrimary }}>
            Does NOT magically fix Payment Service
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.textSecondary }}>
            Bugs, locked queries, or exhausted DB pools still require real remediation or time to heal.
          </div>
        </div>

        <div
          style={{
            flex: 1,
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${COLORS.successGreen}`,
            borderRadius: 18,
            padding: '24px 30px',
            opacity: isolationOp,
            transform: `scale(${interpolate(truthSpring, [0, 1], [0.94, 1], CLAMP)})`,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 800, color: '#86EFAC' }}>
            ✓ WHAT IT ACTUALLY DOES
          </span>
          <div style={{ fontFamily: FONTS.heading, fontSize: 26, fontWeight: 800, color: COLORS.textPrimary }}>
            Prevents failure from spreading
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.textSecondary }}>
            Stops wasted work in Order Service and removes retry/timeout pressure from Payment Service.
          </div>
        </div>
      </div>

      <KeywordOverlay
        text="FAILURE ISOLATION"
        subtext="Contain the blast radius before it reaches upstream services"
        color={COLORS.successGreen}
        opacity={isolationOp}
      />
    </AbsoluteFill>
  );
};
