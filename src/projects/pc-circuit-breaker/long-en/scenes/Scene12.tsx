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
  KeywordOverlay,
  SceneHeader,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(12);
const BACKBONE_Y = 385;

const GRACEFUL_OPTIONS = [
  { title: 'Structured Error', desc: 'Return HTTP 503 immediately with Retry-After', color: COLORS.failureRed, cue: 169.5 },
  { title: 'Safe Fallback', desc: 'Serve cached quote or queued payment mode', color: COLORS.warningAmber, cue: 171.8 },
  { title: 'Graceful Handling', desc: 'Degrade checkout without crashing Order Service', color: COLORS.requestCyan, cue: 173.6 },
];

export const Scene12: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  const armOpen = interpolateAbs(frame, fps, s0, [157.46, 158.2], [0.15, 1]);
  const failFastActive = reachedAbsSec(frame, fps, s0, 164.0);

  // Request hits breaker and bounces straight back as fast error
  const cycle = (sec * 0.6) % 1;
  const bounceT = cycle < 0.48 ? cycle / 0.48 : 1 - (cycle - 0.48) / 0.52;
  const isReturning = cycle >= 0.48;

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 4} panY={sec * 2} accentColor={COLORS.failureRed} />

      <SceneHeader
        badge="State 2 of 3 • OPEN"
        badgeColor={COLORS.failureRed}
        title="Open State: Short-Circuit & Fail Fast"
        subtitle="Software 'Open' means the path is interrupted — zero calls reach Payment Service"
      />

      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.user + 124}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.order - 134}
          y2={BACKBONE_Y}
          color={COLORS.healthyBlue}
          progress={1}
        />
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.order + 134}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.breaker - 114}
          y2={BACKBONE_Y}
          color={COLORS.failureRed}
          progress={1}
        />
        {/* Disconnected path to Payment Service */}
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.breaker + 114}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.payment - 134}
          y2={BACKBONE_Y}
          color={COLORS.borderSubtle}
          progress={1}
          dashed
          opacity={0.3}
          label="NO TRAFFIC"
        />
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.payment + 134}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.db - 122}
          y2={BACKBONE_Y}
          color={COLORS.borderSubtle}
          progress={1}
          dashed
          opacity={0.35}
        />

        {/* Fast-Rejected Packet */}
        <DataPacket
          x1={BACKBONE_X_WITH_BREAKER.order + 134}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.breaker - 114}
          y2={BACKBONE_Y}
          t={bounceT}
          label={isReturning ? 'FAIL FAST' : 'REQ'}
          color={isReturning ? COLORS.failureRed : COLORS.requestCyan}
        />

        <ArchNode
          x={BACKBONE_X_WITH_BREAKER.user}
          y={BACKBONE_Y}
          width={238}
          height={132}
          kind="client"
          title="User"
          subtitle="Instant feedback"
          status="OK"
        />
        <ArchNode
          x={BACKBONE_X_WITH_BREAKER.order}
          y={BACKBONE_Y}
          width={260}
          height={136}
          kind="order"
          title="Order Service"
          subtitle="0s timeout wait saved"
          status="PROTECTED"
          loadRatio={0.16}
          highlight
        />

        <CircuitBreakerSwitch
          x={BACKBONE_X_WITH_BREAKER.breaker}
          y={BACKBONE_Y}
          state="OPEN"
          armOpenRatio={armOpen}
          subtitle="PATH BLOCKED"
        />

        <ArchNode
          x={BACKBONE_X_WITH_BREAKER.payment}
          y={BACKBONE_Y}
          width={260}
          height={132}
          kind="payment"
          title="Payment Service"
          subtitle="Spared new load"
          status="RECOVERING"
          opacity={0.75}
        />
        <ArchNode
          x={BACKBONE_X_WITH_BREAKER.db}
          y={BACKBONE_Y}
          width={236}
          height={132}
          kind="db"
          title="Payment DB"
          subtitle="Idle / Healing"
          status="RECOVERING"
          opacity={0.75}
        />
      </svg>

      {/* Latency Savings Callout Strip */}
      <div
        style={{
          position: 'absolute',
          top: 545,
          left: 240,
          right: 240,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 28px',
          borderRadius: 16,
          backgroundColor: COLORS.surfaceCard,
          border: `1.5px solid ${COLORS.borderBright}`,
          opacity: interpolateAbs(frame, fps, s0, [164.0, 165.0], [0, 1]),
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span
            style={{
              padding: '6px 14px',
              borderRadius: 10,
              backgroundColor: `${COLORS.failureRed}26`,
              border: `1px solid ${COLORS.failureRed}`,
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 800,
              color: '#FCA5A5',
            }}
          >
            FAIL FAST: &lt; 1ms
          </span>
          <span style={{ fontFamily: FONTS.body, fontSize: 19, color: COLORS.textBody }}>
            Avoids wasting <strong style={{ color: COLORS.warningAmber }}>5,000ms</strong> per request waiting on timeouts
          </span>
        </div>
        <span style={{ fontFamily: FONTS.mono, fontSize: 13.5, color: COLORS.textSecondary }}>
          Software OPEN = Circuit Interrupted
        </span>
      </div>

      {/* Three Graceful Handling Cards (169.14s -> 175.12s) */}
      <div
        style={{
          position: 'absolute',
          top: 645,
          left: 110,
          right: 110,
          display: 'flex',
          gap: 28,
        }}
      >
        {GRACEFUL_OPTIONS.map((opt) => {
          const sp = springAtAbsSec(frame, fps, s0, opt.cue, 15, 170);
          const op = interpolateAbs(frame, fps, s0, [opt.cue, opt.cue + 0.3], [0, 1]);
          return (
            <div
              key={opt.title}
              style={{
                flex: 1,
                backgroundColor: COLORS.surfaceCard,
                border: `1.5px solid ${opt.color}88`,
                borderTop: `4px solid ${opt.color}`,
                borderRadius: 16,
                padding: '22px 26px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                opacity: op,
                transform: `scale(${interpolate(sp, [0, 1], [0.92, 1], CLAMP)})`,
              }}
            >
              <span style={{ fontFamily: FONTS.heading, fontSize: 22, fontWeight: 800, color: COLORS.textPrimary }}>
                {opt.title}
              </span>
              <span style={{ fontFamily: FONTS.body, fontSize: 17.5, color: COLORS.textSecondary, lineHeight: 1.4 }}>
                {opt.desc}
              </span>
            </div>
          );
        })}
      </div>

      <KeywordOverlay
        text="FAIL FAST • ZERO DOWNSTREAM LOAD"
        subtext="Threads & connections remain free for healthy traffic"
        color={COLORS.failureRed}
        opacity={failFastActive ? 1 : 0}
      />
    </AbsoluteFill>
  );
};
