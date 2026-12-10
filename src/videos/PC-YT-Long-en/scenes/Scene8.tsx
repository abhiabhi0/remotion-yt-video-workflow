import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import { BACKBONE_X_WITH_BREAKER, CircuitBreakerSwitch } from './CircuitDiagram';
import {
  AnimatedArrow,
  ArchNode,
  CLAMP,
  CanvasBackdrop,
  DataPacket,
  SceneHeader,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(8);
const BACKBONE_Y = 365;

export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  const breakerSpring = springAtAbsSec(frame, fps, s0, 104.34, 15, 160);
  const breakerTripped = reachedAbsSec(frame, fps, s0, 110.5);
  const armOpen = interpolateAbs(frame, fps, s0, [110.5, 111.1], [0, 1]);

  // Comparison cards appear at 112.84s ("Instead of waiting for every request to fail...")
  const compareOp = interpolateAbs(frame, fps, s0, [112.84, 113.5], [0, 1]);
  const compareY = interpolate(
    springAtAbsSec(frame, fps, s0, 112.84, 16, 150),
    [0, 1],
    [28, 0],
    CLAMP
  );

  // Blocked packet bouncing back at breaker (111.0..118.0s)
  const rejectLoop = ((sec - 6) * 0.55) % 1;
  const bounceT = rejectLoop < 0.5 ? rejectLoop * 2 : 1 - (rejectLoop - 0.5) * 2;

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 4} panY={sec * 2} accentColor={COLORS.requestCyan} />

      <SceneHeader
        badge="Software Pattern"
        badgeColor={COLORS.requestCyan}
        title="Inserting the Software Circuit Breaker"
        subtitle="Placed between Order Service and Payment Service to reject failing calls immediately"
      />

      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.user + 124}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.order - 134}
          y2={BACKBONE_Y}
          color={COLORS.requestCyan}
          progress={1}
          dashed
          dashSpeed={1.8}
        />
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.order + 134}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.breaker - 114}
          y2={BACKBONE_Y}
          color={breakerTripped ? COLORS.failureRed : COLORS.requestCyan}
          progress={1}
        />
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.breaker + 114}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.payment - 134}
          y2={BACKBONE_Y}
          color={breakerTripped ? COLORS.borderSubtle : COLORS.failureRed}
          progress={1}
          dashed={breakerTripped}
          opacity={breakerTripped ? 0.35 : 1}
        />
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.payment + 134}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.db - 122}
          y2={BACKBONE_Y}
          color={COLORS.failureRed}
          progress={1}
          dashed
          dashSpeed={0.3}
        />

        {/* Fast-rejected packet bouncing back from Circuit Breaker */}
        {breakerTripped && (
          <DataPacket
            x1={BACKBONE_X_WITH_BREAKER.order + 134}
            y1={BACKBONE_Y}
            x2={BACKBONE_X_WITH_BREAKER.breaker - 114}
            y2={BACKBONE_Y}
            t={bounceT}
            label={rejectLoop < 0.5 ? 'REQ' : 'REJECT <1ms'}
            color={COLORS.failureRed}
          />
        )}

        <ArchNode
          x={BACKBONE_X_WITH_BREAKER.user}
          y={BACKBONE_Y}
          width={238}
          height={132}
          kind="client"
          title="User"
          subtitle="Checkout"
          status="OK"
        />
        <ArchNode
          x={BACKBONE_X_WITH_BREAKER.order}
          y={BACKBONE_Y}
          width={260}
          height={132}
          kind="order"
          title="Order Service"
          subtitle="Protected caller"
          status={breakerTripped ? 'PROTECTED' : 'SLOW'}
          loadRatio={breakerTripped ? 0.22 : 0.72}
        />

        <CircuitBreakerSwitch
          x={BACKBONE_X_WITH_BREAKER.breaker}
          y={BACKBONE_Y}
          state={breakerTripped ? 'OPEN' : 'CLOSED'}
          armOpenRatio={armOpen}
          scale={interpolate(breakerSpring, [0, 1], [0.8, 1], CLAMP)}
          opacity={interpolate(breakerSpring, [0, 1], [0, 1], CLAMP)}
        />

        <ArchNode
          x={BACKBONE_X_WITH_BREAKER.payment}
          y={BACKBONE_Y}
          width={260}
          height={132}
          kind="payment"
          title="Payment Service"
          subtitle="Unhealthy"
          status="FAILING"
          dangerFlash={1}
        />
        <ArchNode
          x={BACKBONE_X_WITH_BREAKER.db}
          y={BACKBONE_Y}
          width={236}
          height={132}
          kind="db"
          title="Payment DB"
          subtitle="Overloaded"
          status="OVERLOADED"
          dangerFlash={0.85}
        />
      </svg>

      {/* Side-by-side comparison cards (112.84s+) */}
      <div
        style={{
          position: 'absolute',
          top: 565,
          left: 88,
          right: 88,
          display: 'flex',
          gap: 40,
          opacity: compareOp,
          transform: `translateY(${compareY}px)`,
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: '#1E1118',
            border: `2px solid ${COLORS.failureRed}88`,
            borderRadius: 20,
            padding: '28px 34px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 800, color: '#FCA5A5' }}>
              WITHOUT CIRCUIT BREAKER
            </span>
            <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, color: COLORS.failureRed }}>
              5,000ms WAIT
            </span>
          </div>
          <div style={{ fontFamily: FONTS.heading, fontSize: 28, fontWeight: 800, color: COLORS.textPrimary }}>
            Every request still travels to a failing service
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 19, color: COLORS.textBody, lineHeight: 1.45 }}>
            Requests wait for the full timeout, holding goroutines and connections hostage until Order Service crashes.
          </div>
        </div>

        <div
          style={{
            flex: 1,
            backgroundColor: '#0B1D26',
            border: `2px solid ${COLORS.requestCyan}`,
            borderRadius: 20,
            padding: '28px 34px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 800, color: '#67E8F9' }}>
              WITH CIRCUIT BREAKER (OPEN)
            </span>
            <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, color: COLORS.successGreen }}>
              &lt; 1ms FAIL FAST
            </span>
          </div>
          <div style={{ fontFamily: FONTS.heading, fontSize: 28, fontWeight: 800, color: COLORS.textPrimary }}>
            Reject or handle requests immediately
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 19, color: COLORS.textBody, lineHeight: 1.45 }}>
            No waiting on dead dependencies. Order Service frees resources immediately and shields downstream Payment Service.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
