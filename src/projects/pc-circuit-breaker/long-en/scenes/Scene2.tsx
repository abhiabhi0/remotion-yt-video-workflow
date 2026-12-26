import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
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

const SCENE = getSceneByNumber(2);

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // Textbook card fades/crosses out at 14.18..16.5s
  const textbookDim = interpolateAbs(frame, fps, s0, [14.6, 15.8], [1, 0.38]);
  const slashProgress = interpolateAbs(frame, fps, s0, [14.8, 15.6], [0, 1]);

  // System mesh appears at 17.6s
  const meshSpring = springAtAbsSec(frame, fps, s0, 17.6, 16, 150);
  const meshOpacity = interpolateAbs(frame, fps, s0, [17.6, 18.4], [0, 1]);
  const meshScale = interpolate(meshSpring, [0, 1], [0.94, 1], CLAMP);

  // One service fails at 21.30s -> spreads to upstream at 22.3s & 23.2s
  const failingActive = reachedAbsSec(frame, fps, s0, 21.1);
  const wave1 = interpolateAbs(frame, fps, s0, [21.6, 22.6], [0, 1]);
  const wave2 = interpolateAbs(frame, fps, s0, [22.6, 23.6], [0, 1]);
  const systemOverload = reachedAbsSec(frame, fps, s0, 23.2);

  // Production scenario banner at 25.08s
  const scenarioOp = interpolateAbs(frame, fps, s0, [25.08, 25.6], [0, 1]);
  const scenarioScale = interpolate(
    springAtAbsSec(frame, fps, s0, 25.08, 16, 170),
    [0, 1],
    [0.92, 1],
    CLAMP
  );

  return (
    <AbsoluteFill>
      <CanvasBackdrop
        panX={sec * 6}
        panY={sec * 4}
        accentColor={failingActive ? COLORS.failureRed : COLORS.conceptPurple}
      />

      <SceneHeader
        badge="Why It Matters"
        badgeColor={COLORS.conceptPurple}
        title="What Interviewers Really Want to Know"
        subtitle="Beyond textbook definitions — how to prevent one failing service from taking down the system"
      />

      {/* Left: Dismissed Textbook Card */}
      <div
        style={{
          position: 'absolute',
          top: 290,
          left: 84,
          width: 470,
          padding: 32,
          borderRadius: 20,
          backgroundColor: COLORS.surfaceCard,
          border: `1.5px solid ${COLORS.borderSubtle}`,
          opacity: textbookDim,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 14,
            fontWeight: 700,
            color: COLORS.textSecondary,
            letterSpacing: '0.06em',
          }}
        >
          TEXTBOOK ANSWER
        </div>
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: 22,
            lineHeight: 1.5,
            color: COLORS.textBody,
          }}
        >
          “A state machine wrapper with Closed, Open, and Half-Open states…”
        </div>
        <div
          style={{
            padding: '10px 16px',
            borderRadius: 10,
            backgroundColor: `${COLORS.failureRed}1C`,
            border: `1px solid ${COLORS.failureRed}88`,
            color: '#FCA5A5',
            fontFamily: FONTS.mono,
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          ✕ Missing Production Context
        </div>

        {/* Animated diagonal strike */}
        <svg
          width={470}
          height={250}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          <line
            x1={24}
            y1={220}
            x2={24 + 422 * slashProgress}
            y2={220 - 190 * slashProgress}
            stroke={COLORS.failureRed}
            strokeWidth={4}
            strokeLinecap="round"
            opacity={slashProgress > 0.05 ? 0.75 : 0}
          />
        </svg>
      </div>

      {/* Right: Failing Microservices Preview */}
      <div
        style={{
          position: 'absolute',
          top: 245,
          left: 600,
          right: 72,
          height: 620,
          borderRadius: 22,
          backgroundColor: COLORS.surfaceCard,
          border: `2px solid ${failingActive ? COLORS.failureRed : COLORS.borderBright}`,
          opacity: meshOpacity,
          transform: `scale(${meshScale})`,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '18px 28px',
            backgroundColor: COLORS.backgroundDeep,
            borderBottom: `1px solid ${COLORS.borderSubtle}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              color: failingActive ? '#FCA5A5' : COLORS.textBody,
            }}
          >
            {failingActive ? '⚠ FAILURE PROPAGATION PREVIEW' : 'PRODUCTION MICROSERVICES'}
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 13.5,
              fontWeight: 700,
              color: systemOverload ? COLORS.failureRed : COLORS.healthyBlue,
            }}
          >
            {systemOverload ? 'BLAST RADIUS: SYSTEM-WIDE' : 'BLAST RADIUS: CONTAINED'}
          </span>
        </div>

        <svg width={1248} height={550}>
          <AnimatedArrow
            x1={290}
            y1={275}
            x2={510}
            y2={170}
            color={systemOverload ? COLORS.failureRed : COLORS.healthyBlue}
            progress={1}
            dashed
            dashSpeed={systemOverload ? 1.5 : 2.2}
          />
          <AnimatedArrow
            x1={290}
            y1={275}
            x2={510}
            y2={390}
            color={systemOverload ? COLORS.failureRed : COLORS.healthyBlue}
            progress={1}
            dashed
            dashSpeed={systemOverload ? 1.5 : 2.2}
          />
          <AnimatedArrow
            x1={760}
            y1={170}
            x2={935}
            y2={275}
            color={failingActive ? COLORS.failureRed : COLORS.requestCyan}
            progress={1}
            dashed
            dashSpeed={failingActive ? 1.2 : 2.4}
          />
          <AnimatedArrow
            x1={760}
            y1={390}
            x2={935}
            y2={275}
            color={wave1 > 0.3 ? COLORS.failureRed : COLORS.requestCyan}
            progress={1}
            dashed
            dashSpeed={wave1 > 0.3 ? 1.2 : 2.4}
          />

          {/* Reverse failure wave indicators */}
          {failingActive && (
            <>
              <circle
                cx={1045 - 240 * wave1}
                cy={275 - 105 * wave1}
                r={9}
                fill={COLORS.failureRed}
                opacity={1 - wave1 * 0.4}
              />
              <circle
                cx={635 - 340 * wave2}
                cy={170 + 105 * wave2}
                r={9}
                fill={COLORS.failureRed}
                opacity={wave2 > 0.05 ? 1 - wave2 * 0.4 : 0}
              />
            </>
          )}

          <ArchNode
            x={175}
            y={275}
            width={230}
            height={118}
            kind="gateway"
            title="API Gateway"
            subtitle="Edge Router"
            status={systemOverload ? 'OVERLOADED' : 'HEALTHY'}
            dangerFlash={systemOverload ? 0.8 : 0}
          />
          <ArchNode
            x={635}
            y={170}
            width={248}
            height={118}
            kind="order"
            title="Order Service"
            subtitle="Checkout API"
            status={wave1 > 0.6 ? 'OVERLOADED' : 'HEALTHY'}
            dangerFlash={wave1 > 0.6 ? 0.9 : 0}
          />
          <ArchNode
            x={635}
            y={390}
            width={248}
            height={118}
            kind="service"
            title="Cart Service"
            subtitle="Session State"
            status={systemOverload ? 'DEGRADED' : 'HEALTHY'}
            warningFlash={systemOverload ? 0.7 : 0}
          />
          <ArchNode
            x={1060}
            y={275}
            width={256}
            height={122}
            kind="payment"
            title="Payment Svc"
            subtitle="Downstream"
            status={failingActive ? 'FAILING' : 'HEALTHY'}
            dangerFlash={failingActive ? 1 : 0}
          />
        </svg>
      </div>

      <KeywordOverlay
        text="REAL PRODUCTION SCENARIO"
        subtext="An e-commerce microservices example"
        color={COLORS.requestCyan}
        opacity={scenarioOp}
        scale={scenarioScale}
      />
    </AbsoluteFill>
  );
};
