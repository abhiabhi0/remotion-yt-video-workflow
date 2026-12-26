import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import { BACKBONE_X_WITH_BREAKER, BreakerState, CircuitBreakerSwitch } from './CircuitDiagram';
import {
  AnimatedArrow,
  ArchNode,
  CanvasBackdrop,
  CountdownRing,
  DataPacket,
  KeywordOverlay,
  SceneHeader,
  interpolateAbs,
  reachedAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(13);
const BACKBONE_Y = 365;

export const Scene13: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // Timeline phases inside Half-Open scene:
  // 175.37..182.42: Cooldown countdown -> switches OPEN -> HALF-OPEN
  // 182.42..192.42: Limited test probes pass through
  // 192.42..198.80: Branch 1 (Success -> CLOSED)
  // 198.80..204.88: Branch 2 (Failure -> OPEN)
  const cooldownProgress = interpolateAbs(frame, fps, s0, [179.0, 182.3], [0, 1]);
  const cooldownRemSec = Math.max(0, Math.ceil((1 - cooldownProgress) * 30));

  const isHalfOpen = reachedAbsSec(frame, fps, s0, 182.42);
  const branchSuccess = reachedAbsSec(frame, fps, s0, 192.42) && !reachedAbsSec(frame, fps, s0, 199.08);
  const closedAgain = reachedAbsSec(frame, fps, s0, 196.2) && !reachedAbsSec(frame, fps, s0, 199.08);
  const branchFail = reachedAbsSec(frame, fps, s0, 199.08);
  const reopened = reachedAbsSec(frame, fps, s0, 201.4);

  const breakerState: BreakerState = reopened
    ? 'OPEN'
    : closedAgain
      ? 'CLOSED'
      : isHalfOpen
        ? 'HALF-OPEN'
        : 'OPEN';

  const armOpenRatio =
    breakerState === 'CLOSED' ? 0 : breakerState === 'HALF-OPEN' ? 0.42 : 1;

  // Limited test probe animation (187.42 -> 192.4s)
  const probing = reachedAbsSec(frame, fps, s0, 187.42) && !closedAgain && !branchFail;
  const probeT = interpolateAbs(frame, fps, s0, [188.2, 191.5], [0, 1]);

  // Success traffic resuming
  const resumeT = ((sec * 0.7) % 1);

  return (
    <AbsoluteFill>
      <CanvasBackdrop
        panX={sec * 4}
        panY={sec * 2}
        accentColor={
          breakerState === 'CLOSED'
            ? COLORS.successGreen
            : breakerState === 'HALF-OPEN'
              ? COLORS.warningAmber
              : COLORS.failureRed
        }
      />

      <SceneHeader
        badge="State 3 of 3 • HALF-OPEN"
        badgeColor={COLORS.warningAmber}
        title="Half-Open State: Controlled Recovery Probes"
        subtitle="After a cooldown period, allow a few test requests — then close or re-open based on results"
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
          color={
            breakerState === 'CLOSED'
              ? COLORS.successGreen
              : breakerState === 'HALF-OPEN'
                ? COLORS.warningAmber
                : COLORS.failureRed
          }
          progress={1}
        />
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.breaker + 114}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.payment - 134}
          y2={BACKBONE_Y}
          color={
            breakerState === 'CLOSED'
              ? COLORS.successGreen
              : breakerState === 'HALF-OPEN'
                ? COLORS.warningAmber
                : COLORS.borderSubtle
          }
          progress={1}
          dashed={breakerState !== 'CLOSED'}
          opacity={breakerState === 'OPEN' ? 0.32 : 1}
          label={
            breakerState === 'HALF-OPEN'
              ? '3 TEST PROBES'
              : breakerState === 'CLOSED'
                ? 'FULL TRAFFIC'
                : 'BLOCKED'
          }
        />
        <AnimatedArrow
          x1={BACKBONE_X_WITH_BREAKER.payment + 134}
          y1={BACKBONE_Y}
          x2={BACKBONE_X_WITH_BREAKER.db - 122}
          y2={BACKBONE_Y}
          color={branchFail ? COLORS.failureRed : COLORS.databaseNode}
          progress={1}
        />

        {/* Cooldown Countdown Ring beside Circuit Breaker before Half-Open */}
        {!isHalfOpen && (
          <CountdownRing
            x={BACKBONE_X_WITH_BREAKER.breaker}
            y={BACKBONE_Y + 135}
            radius={44}
            progress={cooldownProgress}
            displayValue={`${cooldownRemSec}s`}
            label="COOLDOWN"
            color={COLORS.warningAmber}
          />
        )}

        {/* Test Probe Packet */}
        {probing && (
          <DataPacket
            x1={BACKBONE_X_WITH_BREAKER.order + 134}
            y1={BACKBONE_Y}
            x2={BACKBONE_X_WITH_BREAKER.payment - 134}
            y2={BACKBONE_Y}
            t={probeT}
            label="PROBE 1/3"
            color={COLORS.warningAmber}
          />
        )}

        {/* Resumed Green Packet on Success */}
        {closedAgain && (
          <DataPacket
            x1={BACKBONE_X_WITH_BREAKER.order + 134}
            y1={BACKBONE_Y}
            x2={BACKBONE_X_WITH_BREAKER.payment - 134}
            y2={BACKBONE_Y}
            t={resumeT}
            label="200 OK"
            color={COLORS.successGreen}
          />
        )}

        {/* Failed Probe Packet returning on Failure Branch */}
        {branchFail && !reopened && (
          <DataPacket
            x1={BACKBONE_X_WITH_BREAKER.payment - 134}
            y1={BACKBONE_Y}
            x2={BACKBONE_X_WITH_BREAKER.breaker + 114}
            y2={BACKBONE_Y}
            t={interpolateAbs(frame, fps, s0, [199.4, 201.2], [0, 1])}
            label="503 FAIL"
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
          subtitle={probing ? 'Sending 3 probes' : closedAgain ? 'Normal traffic' : 'Protected'}
          status={closedAgain ? 'HEALTHY' : 'PROTECTED'}
        />

        <CircuitBreakerSwitch
          x={BACKBONE_X_WITH_BREAKER.breaker}
          y={BACKBONE_Y}
          state={breakerState}
          armOpenRatio={armOpenRatio}
        />

        <ArchNode
          x={BACKBONE_X_WITH_BREAKER.payment}
          y={BACKBONE_Y}
          width={260}
          height={132}
          kind="payment"
          title="Payment Service"
          subtitle={branchFail ? 'Still failing' : closedAgain ? 'Recovered' : 'Probed'}
          status={branchFail ? 'FAILING' : closedAgain ? 'HEALTHY' : 'RECOVERING'}
          dangerFlash={branchFail ? 0.9 : 0}
        />
        <ArchNode
          x={BACKBONE_X_WITH_BREAKER.db}
          y={BACKBONE_Y}
          width={236}
          height={132}
          kind="db"
          title="Payment DB"
          subtitle="PostgreSQL"
          status={branchFail ? 'OVERLOADED' : 'OK'}
          dangerFlash={branchFail ? 0.8 : 0}
        />
      </svg>

      {/* Two-Outcome Animated Branch Panel */}
      <div
        style={{
          position: 'absolute',
          top: 565,
          left: 110,
          right: 110,
          display: 'flex',
          gap: 36,
        }}
      >
        {/* Outcome A: Probes Succeed -> CLOSED */}
        <div
          style={{
            flex: 1,
            backgroundColor: branchSuccess ? '#0B2419' : COLORS.surfaceCard,
            border: `2.5px solid ${branchSuccess ? COLORS.successGreen : COLORS.borderSubtle}`,
            borderRadius: 20,
            padding: '26px 32px',
            opacity: branchSuccess ? 1 : branchFail ? 0.42 : 0.72,
            transform: `scale(${branchSuccess ? 1.02 : 1})`,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 800, color: COLORS.successGreen }}>
              BRANCH A • PROBES SUCCEED
            </span>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 999,
                backgroundColor: '#14532D',
                border: `1px solid ${COLORS.successGreen}`,
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 800,
                color: '#86EFAC',
              }}
            >
              HALF-OPEN → CLOSED
            </span>
          </div>
          <div style={{ fontFamily: FONTS.heading, fontSize: 25, fontWeight: 800, color: COLORS.textPrimary }}>
            Dependency recovered — resume normal traffic
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.textSecondary }}>
            Failure counters reset and full traffic is safely restored across the bridge.
          </div>
        </div>

        {/* Outcome B: Probes Fail -> OPEN */}
        <div
          style={{
            flex: 1,
            backgroundColor: branchFail ? '#281115' : COLORS.surfaceCard,
            border: `2.5px solid ${branchFail ? COLORS.failureRed : COLORS.borderSubtle}`,
            borderRadius: 20,
            padding: '26px 32px',
            opacity: branchFail ? 1 : branchSuccess ? 0.42 : 0.72,
            transform: `scale(${branchFail ? 1.02 : 1})`,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 800, color: COLORS.failureRed }}>
              BRANCH B • PROBES FAIL
            </span>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 999,
                backgroundColor: '#7F1D1D',
                border: `1px solid ${COLORS.failureRed}`,
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 800,
                color: '#FCA5A5',
              }}
            >
              HALF-OPEN → OPEN
            </span>
          </div>
          <div style={{ fontFamily: FONTS.heading, fontSize: 25, fontWeight: 800, color: COLORS.textPrimary }}>
            Still unhealthy — trip back to Open
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.textSecondary }}>
            Cooldown timer restarts immediately, giving Payment Service more recovery time.
          </div>
        </div>
      </div>

      <KeywordOverlay
        text={
          reopened
            ? 'RE-OPENED • MORE RECOVERY TIME'
            : closedAgain
              ? 'RECOVERY CONFIRMED • CLOSED'
              : 'HALF-OPEN • LIMITED TEST REQUESTS'
        }
        color={
          reopened
            ? COLORS.failureRed
            : closedAgain
              ? COLORS.successGreen
              : COLORS.warningAmber
        }
        opacity={isHalfOpen ? 1 : 0}
      />
    </AbsoluteFill>
  );
};
