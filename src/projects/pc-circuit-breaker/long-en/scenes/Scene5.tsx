import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import { BACKBONE_X_NO_BREAKER } from './CircuitDiagram';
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

const SCENE = getSceneByNumber(5);
const BACKBONE_Y = 435;

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  const waitingCount = Math.round(
    interpolateAbs(frame, fps, s0, [63.0, 76.0], [18, 480])
  );
  const goroutinePct = interpolateAbs(frame, fps, s0, [71.0, 76.8], [0.38, 0.98]);
  const connPct = interpolateAbs(frame, fps, s0, [72.2, 77.2], [0.42, 1.0]);
  const memPct = interpolateAbs(frame, fps, s0, [73.2, 77.8], [0.35, 0.94]);

  const orderOverloaded = reachedAbsSec(frame, fps, s0, 76.9);
  const twoStruggling = reachedAbsSec(frame, fps, s0, 79.54);

  // Subtle camera push onto Order -> Payment congestion
  const stageScale = interpolateAbs(frame, fps, s0, [63.0, 76.0], [1, 1.03]);

  // Continuous stacked request packets
  const packetOffsets = [0, 0.18, 0.36, 0.54, 0.72, 0.88];

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 4} panY={sec * 2} accentColor={COLORS.failureRed} />

      <SceneHeader
        badge="Resource Exhaustion"
        badgeColor={COLORS.failureRed}
        title="Queued Requests Starve the Order Service"
        subtitle="High concurrency + 5-second waits exhaust goroutines, connections, and memory"
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${stageScale})`,
          transformOrigin: '52% 45%',
        }}
      >
        <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
          <AnimatedArrow
            x1={BACKBONE_X_NO_BREAKER.user + 132}
            y1={BACKBONE_Y}
            x2={BACKBONE_X_NO_BREAKER.order - 142}
            y2={BACKBONE_Y}
            color={COLORS.warningAmber}
            progress={1}
            dashed
            dashSpeed={2.6}
            label="Keep Arriving"
          />
          <AnimatedArrow
            x1={BACKBONE_X_NO_BREAKER.order + 142}
            y1={BACKBONE_Y}
            x2={BACKBONE_X_NO_BREAKER.payment - 142}
            y2={BACKBONE_Y}
            color={COLORS.failureRed}
            strokeWidth={5}
            progress={1}
            dashed
            dashSpeed={0.6}
            label={`${waitingCount} WAITING`}
            labelOffsetY={-28}
          />
          <AnimatedArrow
            x1={BACKBONE_X_NO_BREAKER.payment + 142}
            y1={BACKBONE_Y}
            x2={BACKBONE_X_NO_BREAKER.db - 136}
            y2={BACKBONE_Y}
            color={COLORS.failureRed}
            progress={1}
            dashed
            dashSpeed={0.3}
          />

          {/* Accumulating stalled packets */}
          {packetOffsets.map((offset, idx) => {
            const loopT = ((sec * 0.25 + offset) % 1) * 0.78 + 0.08;
            return (
              <DataPacket
                key={idx}
                x1={BACKBONE_X_NO_BREAKER.order + 142}
                y1={BACKBONE_Y + ((idx % 3) - 1) * 14}
                x2={BACKBONE_X_NO_BREAKER.payment - 142}
                y2={BACKBONE_Y + ((idx % 3) - 1) * 14}
                t={loopT}
                color={idx % 2 === 0 ? COLORS.failureRed : COLORS.warningAmber}
              />
            );
          })}

          <ArchNode
            x={BACKBONE_X_NO_BREAKER.user}
            y={BACKBONE_Y}
            width={260}
            height={142}
            kind="client"
            title="Users"
            subtitle="High traffic"
            status={orderOverloaded ? 'DEGRADED' : 'OK'}
            warningFlash={orderOverloaded ? 0.6 : 0}
          />
          <ArchNode
            x={BACKBONE_X_NO_BREAKER.order}
            y={BACKBONE_Y}
            width={286}
            height={148}
            kind="order"
            title="Order Service"
            subtitle={orderOverloaded ? 'Thread/Goroutine Starved' : 'Holding Connections'}
            status={twoStruggling ? 'STRUGGLING' : orderOverloaded ? 'OVERLOADED' : 'SLOW'}
            dangerFlash={orderOverloaded ? 0.95 : 0}
            warningFlash={!orderOverloaded ? 0.8 : 0}
            loadRatio={Math.max(goroutinePct, connPct)}
          />
          <ArchNode
            x={BACKBONE_X_NO_BREAKER.payment}
            y={BACKBONE_Y}
            width={286}
            height={148}
            kind="payment"
            title="Payment Service"
            subtitle="5s Timeout Stall"
            status={twoStruggling ? 'STRUGGLING' : 'FAILING'}
            dangerFlash={1}
            loadRatio={0.98}
          />
          <ArchNode
            x={BACKBONE_X_NO_BREAKER.db}
            y={BACKBONE_Y}
            width={268}
            height={142}
            kind="db"
            title="Payment DB"
            subtitle="Saturated"
            status="OVERLOADED"
            dangerFlash={0.9}
          />
        </svg>

        {/* Order Service Resource Exhaustion Panel (70.76s -> 75.22s) */}
        <div
          style={{
            position: 'absolute',
            top: 590,
            left: 330,
            width: 710,
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${orderOverloaded ? COLORS.failureRed : COLORS.warningAmber}`,
            borderRadius: 18,
            padding: '22px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            boxShadow: '0 20px 50px rgba(0,0,0,0.45)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 800,
                color: orderOverloaded ? '#FCA5A5' : '#FCD34D',
              }}
            >
              ORDER SERVICE RESOURCES CONSUMED
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 14,
                fontWeight: 700,
                color: COLORS.textSecondary,
              }}
            >
              {waitingCount} blocked requests
            </span>
          </div>

          {[
            { label: 'Goroutines', pct: goroutinePct, val: `${Math.round(goroutinePct * 5000)} / 5000`, cue: 71.86 },
            { label: 'DB & HTTP Connections', pct: connPct, val: `${Math.round(connPct * 100)}% used`, cue: 72.94 },
            { label: 'Heap Memory', pct: memPct, val: `${Math.round(memPct * 100)}%`, cue: 73.84 },
          ].map((res) => {
            const active = reachedAbsSec(frame, fps, s0, res.cue - 0.5);
            const barColor =
              res.pct > 0.85 ? COLORS.failureRed : res.pct > 0.6 ? COLORS.warningAmber : COLORS.requestCyan;
            return (
              <div
                key={res.label}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  opacity: active ? 1 : 0.45,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONTS.mono, fontSize: 15 }}>
                  <span style={{ color: COLORS.textPrimary, fontWeight: 700 }}>{res.label}</span>
                  <span style={{ color: barColor, fontWeight: 800 }}>{res.val}</span>
                </div>
                <div style={{ height: 12, borderRadius: 6, backgroundColor: COLORS.surfaceElevated, overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${Math.round(res.pct * 100)}%`,
                      height: '100%',
                      backgroundColor: barColor,
                      borderRadius: 6,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Causal Summary Box on Right */}
        <div
          style={{
            position: 'absolute',
            top: 590,
            left: 1090,
            width: 560,
            backgroundColor: COLORS.surfaceCard,
            border: `1.5px solid ${COLORS.borderBright}`,
            borderRadius: 18,
            padding: '24px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, color: COLORS.warningAmber }}>
            CONCURRENCY FEEDBACK LOOP
          </span>
          {[
            '1. Requests arrive faster than 5s timeouts resolve',
            '2. Each waiting call locks memory & sockets',
            '3. Order Service runs out of capacity for ALL endpoints',
          ].map((step) => (
            <div
              key={step}
              style={{
                fontFamily: FONTS.body,
                fontSize: 19,
                fontWeight: 500,
                color: COLORS.textBody,
                lineHeight: 1.4,
              }}
            >
              {step}
            </div>
          ))}
        </div>
      </div>

      <KeywordOverlay
        text="TWO SERVICES NOW STRUGGLING"
        subtext="Healthy Order Service overloaded by slow Payment Service"
        color={COLORS.failureRed}
        opacity={interpolateAbs(frame, fps, s0, [79.54, 80.1], [0, 1])}
      />
    </AbsoluteFill>
  );
};
