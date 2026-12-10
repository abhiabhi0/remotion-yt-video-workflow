import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import { CircuitBreakerSwitch } from './CircuitDiagram';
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

const SCENE = getSceneByNumber(17);

export const Scene17: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  const badgeOp = interpolateAbs(frame, fps, s0, [273.04, 273.7], [0, 1]);
  const retryActive = reachedAbsSec(frame, fps, s0, 276.66);
  const cbActive = reachedAbsSec(frame, fps, s0, 279.46);

  // Left: retry loop packet repeating 1 -> 2 -> 3
  const retryCycle = (sec * 0.75) % 1;
  const retryAttempt = Math.min(3, Math.floor(((sec * 0.75) % 3) + 1));

  // Right: circuit breaker rejecting before sending
  const cbCycle = (sec * 0.65) % 1;
  const cbT = cbCycle < 0.5 ? cbCycle * 2 : 1 - (cbCycle - 0.5) * 2;

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 4} panY={sec * 2} accentColor={COLORS.databaseNode} />

      <SceneHeader
        badge="Key Distinction"
        badgeColor={COLORS.warningAmber}
        title="Retry Mechanism vs Circuit Breaker"
        subtitle="They solve completely different questions in distributed communication"
      />

      <div
        style={{
          position: 'absolute',
          top: 250,
          left: 88,
          right: 88,
          height: 620,
          display: 'flex',
          gap: 36,
        }}
      >
        {/* LEFT: RETRY */}
        <div
          style={{
            flex: 1,
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${retryActive ? COLORS.warningAmber : COLORS.borderBright}`,
            borderRadius: 22,
            padding: '28px 32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 24, fontWeight: 800, color: COLORS.warningAmber }}>
              RETRY
            </span>
            <span
              style={{
                padding: '5px 14px',
                borderRadius: 999,
                backgroundColor: `${COLORS.warningAmber}22`,
                border: `1px solid ${COLORS.warningAmber}`,
                fontFamily: FONTS.mono,
                fontSize: 13.5,
                fontWeight: 700,
                color: '#FCD34D',
              }}
            >
              TACTICAL RECOVERY
            </span>
          </div>

          <svg width={790} height={330}>
            <AnimatedArrow
              x1={270}
              y1={165}
              x2={520}
              y2={165}
              color={COLORS.warningAmber}
              progress={1}
              dashed
              dashSpeed={1.6}
              label={`Attempt #${retryAttempt} → Fail`}
              labelOffsetY={-28}
            />
            {retryActive && (
              <DataPacket
                x1={270}
                y1={165}
                x2={520}
                y2={165}
                t={retryCycle}
                label={`TRY ${retryAttempt}`}
                color={COLORS.warningAmber}
              />
            )}
            <ArchNode
              x={145}
              y={165}
              width={240}
              height={128}
              kind="order"
              title="Caller"
              subtitle="Re-sending call"
              status="SLOW"
            />
            <ArchNode
              x={645}
              y={165}
              width={240}
              height={128}
              kind="payment"
              title="Payment Svc"
              subtitle="Still failing"
              status="FAILING"
              dangerFlash={0.9}
            />
          </svg>

          <div
            style={{
              padding: '18px 22px',
              borderRadius: 14,
              backgroundColor: COLORS.backgroundDeep,
              border: `1px solid ${COLORS.borderSubtle}`,
              fontFamily: FONTS.heading,
              fontSize: 22,
              fontWeight: 700,
              color: COLORS.textPrimary,
            }}
          >
            Decides <span style={{ color: COLORS.warningAmber }}>how &amp; when to repeat</span> a failed attempt.
          </div>
        </div>

        {/* RIGHT: CIRCUIT BREAKER */}
        <div
          style={{
            flex: 1,
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${cbActive ? COLORS.requestCyan : COLORS.borderBright}`,
            borderRadius: 22,
            padding: '28px 32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 24, fontWeight: 800, color: COLORS.requestCyan }}>
              CIRCUIT BREAKER
            </span>
            <span
              style={{
                padding: '5px 14px',
                borderRadius: 999,
                backgroundColor: `${COLORS.requestCyan}22`,
                border: `1px solid ${COLORS.requestCyan}`,
                fontFamily: FONTS.mono,
                fontSize: 13.5,
                fontWeight: 700,
                color: '#67E8F9',
              }}
            >
              ADMISSION CONTROL
            </span>
          </div>

          <svg width={790} height={330}>
            <AnimatedArrow
              x1={230}
              y1={165}
              x2={335}
              y2={165}
              color={COLORS.failureRed}
              progress={1}
            />
            <AnimatedArrow
              x1={565}
              y1={165}
              x2={640}
              y2={165}
              color={COLORS.borderSubtle}
              progress={1}
              dashed
              opacity={0.35}
            />

            {cbActive && (
              <DataPacket
                x1={230}
                y1={165}
                x2={335}
                y2={165}
                t={cbT}
                label={cbCycle < 0.5 ? 'REQ?' : 'BLOCKED'}
                color={COLORS.failureRed}
              />
            )}

            <ArchNode
              x={125}
              y={165}
              width={210}
              height={124}
              kind="order"
              title="Caller"
              subtitle="Protected"
              status="PROTECTED"
            />
            <CircuitBreakerSwitch
              x={450}
              y={165}
              state="OPEN"
              scale={0.88}
              subtitle="NO ATTEMPT"
            />
            <ArchNode
              x={705}
              y={165}
              width={160}
              height={120}
              kind="payment"
              title="Payment"
              subtitle="Spared"
              opacity={0.65}
            />
          </svg>

          <div
            style={{
              padding: '18px 22px',
              borderRadius: 14,
              backgroundColor: COLORS.backgroundDeep,
              border: `1px solid ${COLORS.borderSubtle}`,
              fontFamily: FONTS.heading,
              fontSize: 22,
              fontWeight: 700,
              color: COLORS.textPrimary,
            }}
          >
            Decides <span style={{ color: COLORS.requestCyan }}>whether to attempt</span> the request at all.
          </div>
        </div>
      </div>

      <KeywordOverlay
        text="RETRY ≠ CIRCUIT BREAKER"
        subtext="One repeats failures; the other stops sending them"
        color={COLORS.warningAmber}
        opacity={badgeOp}
      />
    </AbsoluteFill>
  );
};
