import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import { BACKBONE_X_NO_BREAKER } from './CircuitDiagram';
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

const SCENE = getSceneByNumber(3);
const BACKBONE_Y = 500;

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  const userSp = springAtAbsSec(frame, fps, s0, 28.4, 16, 150);
  const orderSp = springAtAbsSec(frame, fps, s0, 31.2, 16, 150);
  const paymentSp = springAtAbsSec(frame, fps, s0, 34.4, 16, 150);
  const dbSp = springAtAbsSec(frame, fps, s0, 35.6, 16, 150);

  const arrow1Prog = interpolateAbs(frame, fps, s0, [31.0, 32.2], [0, 1]);
  const arrow2Prog = interpolateAbs(frame, fps, s0, [34.4, 35.6], [0, 1]);
  const arrow3Prog = interpolateAbs(frame, fps, s0, [35.6, 36.8], [0, 1]);

  // Continuous healthy pulse at 37.3s+
  const healthyActive = reachedAbsSec(frame, fps, s0, 37.34);

  // Spoken request flow:
  // 40.26s: Order sends request -> Payment -> DB
  const req1T = interpolateAbs(frame, fps, s0, [40.26, 41.35], [0, 1]);
  const req2T = interpolateAbs(frame, fps, s0, [41.35, 42.1], [0, 1]);
  const showReq1 = reachedAbsSec(frame, fps, s0, 40.26) && !reachedAbsSec(frame, fps, s0, 41.4);
  const showReq2 = reachedAbsSec(frame, fps, s0, 41.35) && !reachedAbsSec(frame, fps, s0, 42.15);

  // 42.18s: Payment responds -> Order -> User
  const res1T = interpolateAbs(frame, fps, s0, [42.18, 42.85], [0, 1]);
  const res2T = interpolateAbs(frame, fps, s0, [42.85, 43.75], [0, 1]);
  const res3T = interpolateAbs(frame, fps, s0, [43.75, 44.55], [0, 1]);
  const showRes1 = reachedAbsSec(frame, fps, s0, 42.18) && !reachedAbsSec(frame, fps, s0, 42.9);
  const showRes2 = reachedAbsSec(frame, fps, s0, 42.85) && !reachedAbsSec(frame, fps, s0, 43.8);
  const showRes3 = reachedAbsSec(frame, fps, s0, 43.75) && !reachedAbsSec(frame, fps, s0, 44.6);

  // Earlier initial user order packet at 30.92s
  const initOrderT = interpolateAbs(frame, fps, s0, [30.92, 32.5], [0, 1]);
  const showInitOrder = reachedAbsSec(frame, fps, s0, 30.92) && !reachedAbsSec(frame, fps, s0, 32.6);

  const processedOp = interpolateAbs(frame, fps, s0, [43.8, 44.3], [0, 1]);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 5} panY={sec * 3} accentColor={COLORS.successGreen} />

      <SceneHeader
        badge="Healthy Baseline"
        badgeColor={COLORS.successGreen}
        title="E-Commerce Microservices Architecture"
        subtitle="Under normal conditions, requests flow smoothly end-to-end with low latency"
      />

      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        {/* Request Arrows (top track y = 472) */}
        <AnimatedArrow
          x1={BACKBONE_X_NO_BREAKER.user + 138}
          y1={BACKBONE_Y - 24}
          x2={BACKBONE_X_NO_BREAKER.order - 144}
          y2={BACKBONE_Y - 24}
          color={COLORS.requestCyan}
          progress={arrow1Prog}
          label="POST /orders"
          labelOffsetY={-24}
        />
        <AnimatedArrow
          x1={BACKBONE_X_NO_BREAKER.order + 144}
          y1={BACKBONE_Y - 24}
          x2={BACKBONE_X_NO_BREAKER.payment - 144}
          y2={BACKBONE_Y - 24}
          color={COLORS.requestCyan}
          progress={arrow2Prog}
          label="POST /charge"
          labelOffsetY={-24}
        />
        <AnimatedArrow
          x1={BACKBONE_X_NO_BREAKER.payment + 144}
          y1={BACKBONE_Y - 24}
          x2={BACKBONE_X_NO_BREAKER.db - 140}
          y2={BACKBONE_Y - 24}
          color={COLORS.requestCyan}
          progress={arrow3Prog}
          label="COMMIT TX"
          labelOffsetY={-24}
        />

        {/* Response Arrows (bottom track y = 528) */}
        <AnimatedArrow
          x1={BACKBONE_X_NO_BREAKER.db - 140}
          y1={BACKBONE_Y + 26}
          x2={BACKBONE_X_NO_BREAKER.payment + 144}
          y2={BACKBONE_Y + 26}
          color={COLORS.successGreen}
          progress={arrow3Prog}
          dashed
          dashSpeed={1.6}
          label="ROW OK"
          labelOffsetY={28}
        />
        <AnimatedArrow
          x1={BACKBONE_X_NO_BREAKER.payment - 144}
          y1={BACKBONE_Y + 26}
          x2={BACKBONE_X_NO_BREAKER.order + 144}
          y2={BACKBONE_Y + 26}
          color={COLORS.successGreen}
          progress={arrow2Prog}
          dashed
          dashSpeed={1.6}
          label="200 Paid"
          labelOffsetY={28}
        />
        <AnimatedArrow
          x1={BACKBONE_X_NO_BREAKER.order - 144}
          y1={BACKBONE_Y + 26}
          x2={BACKBONE_X_NO_BREAKER.user + 138}
          y2={BACKBONE_Y + 26}
          color={COLORS.successGreen}
          progress={arrow1Prog}
          dashed
          dashSpeed={1.6}
          label="201 Created"
          labelOffsetY={28}
        />

        {/* Animated Request & Response Packets */}
        <DataPacket
          x1={BACKBONE_X_NO_BREAKER.user + 138}
          y1={BACKBONE_Y - 24}
          x2={BACKBONE_X_NO_BREAKER.order - 144}
          y2={BACKBONE_Y - 24}
          t={initOrderT}
          label="Order"
          color={COLORS.requestCyan}
          visible={showInitOrder}
        />
        <DataPacket
          x1={BACKBONE_X_NO_BREAKER.order + 144}
          y1={BACKBONE_Y - 24}
          x2={BACKBONE_X_NO_BREAKER.payment - 144}
          y2={BACKBONE_Y - 24}
          t={req1T}
          label="REQ"
          color={COLORS.requestCyan}
          visible={showReq1}
        />
        <DataPacket
          x1={BACKBONE_X_NO_BREAKER.payment + 144}
          y1={BACKBONE_Y - 24}
          x2={BACKBONE_X_NO_BREAKER.db - 140}
          y2={BACKBONE_Y - 24}
          t={req2T}
          label="SQL"
          color={COLORS.requestCyan}
          visible={showReq2}
        />

        <DataPacket
          x1={BACKBONE_X_NO_BREAKER.db - 140}
          y1={BACKBONE_Y + 26}
          x2={BACKBONE_X_NO_BREAKER.payment + 144}
          y2={BACKBONE_Y + 26}
          t={res1T}
          label="OK"
          color={COLORS.successGreen}
          visible={showRes1}
        />
        <DataPacket
          x1={BACKBONE_X_NO_BREAKER.payment - 144}
          y1={BACKBONE_Y + 26}
          x2={BACKBONE_X_NO_BREAKER.order + 144}
          y2={BACKBONE_Y + 26}
          t={res2T}
          label="200 OK"
          color={COLORS.successGreen}
          visible={showRes2}
        />
        <DataPacket
          x1={BACKBONE_X_NO_BREAKER.order - 144}
          y1={BACKBONE_Y + 26}
          x2={BACKBONE_X_NO_BREAKER.user + 138}
          y2={BACKBONE_Y + 26}
          t={res3T}
          label="CONFIRMED"
          color={COLORS.successGreen}
          visible={showRes3}
        />

        {/* Backbone Nodes */}
        <ArchNode
          x={BACKBONE_X_NO_BREAKER.user}
          y={BACKBONE_Y}
          width={260}
          height={142}
          kind="client"
          title="User"
          subtitle="Web / Mobile App"
          status={healthyActive ? 'OK' : undefined}
          opacity={interpolate(userSp, [0, 1], [0, 1], CLAMP)}
          scale={interpolate(userSp, [0, 1], [0.9, 1], CLAMP)}
        />
        <ArchNode
          x={BACKBONE_X_NO_BREAKER.order}
          y={BACKBONE_Y}
          width={280}
          height={142}
          kind="order"
          title="Order Service"
          subtitle="Go • HTTP/gRPC"
          status={healthyActive ? 'HEALTHY' : undefined}
          loadRatio={healthyActive ? 0.22 : undefined}
          opacity={interpolate(orderSp, [0, 1], [0, 1], CLAMP)}
          scale={interpolate(orderSp, [0, 1], [0.9, 1], CLAMP)}
        />
        <ArchNode
          x={BACKBONE_X_NO_BREAKER.payment}
          y={BACKBONE_Y}
          width={280}
          height={142}
          kind="payment"
          title="Payment Service"
          subtitle="Stripe / Ledger"
          status={healthyActive ? 'HEALTHY' : undefined}
          loadRatio={healthyActive ? 0.28 : undefined}
          opacity={interpolate(paymentSp, [0, 1], [0, 1], CLAMP)}
          scale={interpolate(paymentSp, [0, 1], [0.9, 1], CLAMP)}
        />
        <ArchNode
          x={BACKBONE_X_NO_BREAKER.db}
          y={BACKBONE_Y}
          width={268}
          height={142}
          kind="db"
          title="Payment DB"
          subtitle="PostgreSQL"
          status={healthyActive ? 'OK' : undefined}
          opacity={interpolate(dbSp, [0, 1], [0, 1], CLAMP)}
          scale={interpolate(dbSp, [0, 1], [0.9, 1], CLAMP)}
        />
      </svg>

      {/* Legend clarifying Request vs Response */}
      <div
        style={{
          position: 'absolute',
          top: 710,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          gap: 36,
          opacity: interpolateAbs(frame, fps, s0, [37.4, 38.2], [0, 1]),
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 22px',
            borderRadius: 12,
            backgroundColor: COLORS.surfaceCard,
            border: `1px solid ${COLORS.requestCyan}66`,
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 700,
            color: '#67E8F9',
          }}
        >
          <span style={{ width: 14, height: 4, backgroundColor: COLORS.requestCyan, borderRadius: 2 }} />
          OUTBOUND REQUESTS (20ms avg)
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 22px',
            borderRadius: 12,
            backgroundColor: COLORS.surfaceCard,
            border: `1px solid ${COLORS.successGreen}66`,
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 700,
            color: '#86EFAC',
          }}
        >
          <span style={{ width: 14, height: 4, backgroundColor: COLORS.successGreen, borderRadius: 2 }} />
          SUCCESSFUL RESPONSES (200 OK)
        </div>
      </div>

      <KeywordOverlay
        text="ORDER PROCESSED • 28ms"
        subtext="Healthy baseline before dependency degradation"
        color={COLORS.successGreen}
        opacity={processedOp}
      />
    </AbsoluteFill>
  );
};
