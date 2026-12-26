import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import { BACKBONE_X_WITH_BREAKER, CircuitBreakerSwitch } from './CircuitDiagram';
import {
  AnimatedArrow,
  ArchNode,
  CanvasBackdrop,
  DataPacket,
  KeywordOverlay,
  SceneHeader,
  interpolateAbs,
  reachedAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(11);
const BACKBONE_Y = 365;

// 12 sample requests in a 10s illustrative rolling window
const WINDOW_SAMPLES = [
  { ok: true, cue: 147.2 },
  { ok: true, cue: 147.9 },
  { ok: true, cue: 148.6 },
  { ok: false, cue: 149.4 },
  { ok: true, cue: 150.1 },
  { ok: false, cue: 150.9 },
  { ok: false, cue: 151.7 },
  { ok: true, cue: 152.4 },
  { ok: false, cue: 153.2 },
  { ok: false, cue: 153.9 },
  { ok: false, cue: 154.6 },
  { ok: false, cue: 155.3 },
];

export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  const tripped = reachedAbsSec(frame, fps, s0, 155.8);
  const armOpen = interpolateAbs(frame, fps, s0, [155.8, 156.5], [0, 1]);

  // Normal request flow loop during Closed state (141.88..155.5s)
  const flowActive = reachedAbsSec(frame, fps, s0, 141.5) && !tripped;
  const pktT = ((sec * 0.55) % 1);

  const visibleSamples = WINDOW_SAMPLES.filter((s) => reachedAbsSec(frame, fps, s0, s.cue));
  const failCount = visibleSamples.filter((s) => !s.ok).length;
  const totalShown = Math.max(1, visibleSamples.length);
  const failRatePct = Math.round((failCount / totalShown) * 100);
  const monitorOp = interpolateAbs(frame, fps, s0, [146.28, 146.9], [0, 1]);

  return (
    <AbsoluteFill>
      <CanvasBackdrop
        panX={sec * 4}
        panY={sec * 2}
        accentColor={tripped ? COLORS.failureRed : COLORS.successGreen}
      />

      <SceneHeader
        badge="State 1 of 3 • CLOSED"
        badgeColor={tripped ? COLORS.failureRed : COLORS.successGreen}
        title="Closed State: Normal Flow & Failure Tracking"
        subtitle="Requests pass through to Payment Service while a rolling window monitors failure rate"
      />

      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.user + 124}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.order - 134}
          y2={BACKBONE_Y}
          color={COLORS.requestCyan}
          progress={1}
        />
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.order + 134}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.breaker - 114}
          y2={BACKBONE_Y}
          color={COLORS.requestCyan}
          progress={1}
        />
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.breaker + 114}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.payment - 134}
          y2={BACKBONE_Y}
          color={tripped ? COLORS.failureRed : COLORS.successGreen}
          progress={1}
          dashed={tripped}
        />
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.payment + 134}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.db - 122}
          y2={BACKBONE_Y}
          color={COLORS.databaseNode}
          progress={1}
        />

        {/* Passing packet through CLOSED circuit breaker */}
        {flowActive && (
          <DataPacket
            x1={BACKBONE_X_WITH_BREAKER.order + 134}
            y1={BACKBONE_Y}
            x2={BACKBONE_X_WITH_BREAKER.payment - 134}
            y2={BACKBONE_Y}
            t={pktT}
            label="PASS"
            color={failRatePct >= 50 ? COLORS.warningAmber : COLORS.successGreen}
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
          subtitle="Sending calls"
          status="HEALTHY"
        />

        <CircuitBreakerSwitch
          x={BACKBONE_X_WITH_BREAKER.breaker}
          y={BACKBONE_Y}
          state={tripped ? 'OPEN' : 'CLOSED'}
          armOpenRatio={armOpen}
          subtitle={tripped ? 'THRESHOLD TRIPPED' : 'ALLOW REQUESTS'}
        />

        <ArchNode
          x={BACKBONE_X_WITH_BREAKER.payment}
          y={BACKBONE_Y}
          width={260}
          height={132}
          kind="payment"
          title="Payment Service"
          subtitle={failCount > 2 ? 'Errors rising' : 'Responding'}
          status={failCount > 3 ? 'FAILING' : failCount > 1 ? 'SLOW' : 'HEALTHY'}
          dangerFlash={failCount > 3 ? 0.85 : 0}
          warningFlash={failCount > 1 && failCount <= 3 ? 0.6 : 0}
        />
        <ArchNode
          x={BACKBONE_X_WITH_BREAKER.db}
          y={BACKBONE_Y}
          width={236}
          height={132}
          kind="db"
          title="Payment DB"
          subtitle="PostgreSQL"
          status={failCount > 3 ? 'DEGRADED' : 'OK'}
        />
      </svg>

      {/* Rolling Time Window Failure Monitor Panel */}
      <div
        style={{
          position: 'absolute',
          top: 560,
          left: 240,
          right: 240,
          backgroundColor: COLORS.surfaceCard,
          border: `2px solid ${tripped ? COLORS.failureRed : COLORS.borderBright}`,
          borderRadius: 20,
          padding: '26px 34px',
          opacity: monitorOp,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          boxShadow: '0 22px 55px rgba(0,0,0,0.45)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 800, color: COLORS.textPrimary }}>
              ROLLING TIME-WINDOW MONITOR
            </span>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 999,
                backgroundColor: `${COLORS.requestCyan}20`,
                border: `1px solid ${COLORS.requestCyan}88`,
                fontFamily: FONTS.mono,
                fontSize: 12.5,
                fontWeight: 700,
                color: '#67E8F9',
              }}
            >
              ILLUSTRATIVE EXAMPLE (10s WINDOW • 50% THRESHOLD)
            </span>
          </div>

          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 22,
              fontWeight: 800,
              color: failRatePct > 50 ? COLORS.failureRed : COLORS.successGreen,
            }}
          >
            FAILURE RATE: {visibleSamples.length > 0 ? `${failRatePct}%` : '0%'} ({failCount}/{visibleSamples.length})
          </div>
        </div>

        {/* 12 Request Event Slots */}
        <div style={{ display: 'flex', gap: 12, height: 84, alignItems: 'center' }}>
          {WINDOW_SAMPLES.map((sample, idx) => {
            const shown = reachedAbsSec(frame, fps, s0, sample.cue);
            const c = sample.ok ? COLORS.successGreen : COLORS.failureRed;
            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: 74,
                  borderRadius: 12,
                  backgroundColor: shown ? `${c}22` : COLORS.backgroundDeep,
                  border: `2px solid ${shown ? c : COLORS.borderSubtle}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 4,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: shown ? c : COLORS.borderBright,
                  }}
                >
                  {shown ? (sample.ok ? '200' : '500') : '···'}
                </span>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 11.5,
                    color: shown ? COLORS.textBody : COLORS.textSecondary,
                  }}
                >
                  {shown ? (sample.ok ? 'OK' : 'FAIL') : `#${idx + 1}`}
                </span>
              </div>
            );
          })}
        </div>

        {/* Threshold Progress Gauge */}
        <div style={{ position: 'relative', height: 22, borderRadius: 11, backgroundColor: COLORS.surfaceElevated }}>
          <div
            style={{
              width: `${Math.min(100, failRatePct)}%`,
              height: '100%',
              borderRadius: 11,
              backgroundColor: failRatePct > 50 ? COLORS.failureRed : failRatePct >= 40 ? COLORS.warningAmber : COLORS.successGreen,
            }}
          />
          {/* 50% threshold marker */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: -6,
              bottom: -6,
              width: 3,
              backgroundColor: COLORS.warningAmber,
            }}
          />
          <span
            style={{
              position: 'absolute',
              left: '50%',
              top: -24,
              transform: 'translateX(-50%)',
              fontFamily: FONTS.mono,
              fontSize: 11.5,
              fontWeight: 700,
              color: COLORS.warningAmber,
            }}
          >
            EXAMPLE THRESHOLD: 50%
          </span>
        </div>
      </div>

      <KeywordOverlay
        text={tripped ? 'THRESHOLD CROSSED → BREAKER TRIPS' : 'STATE: CLOSED'}
        subtext={tripped ? 'Transitioning immediately to OPEN state' : 'Allowing requests while tracking failure count'}
        color={tripped ? COLORS.failureRed : COLORS.successGreen}
        opacity={1}
      />
    </AbsoluteFill>
  );
};
