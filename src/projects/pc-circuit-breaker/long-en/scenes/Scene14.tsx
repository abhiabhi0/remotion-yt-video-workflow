import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  AnimatedArrow,
  CanvasBackdrop,
  DataPacket,
  SceneHeader,
  interpolateAbs,
  reachedAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(14);

export const Scene14: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  const closedHighlight = reachedAbsSec(frame, fps, s0, 207.48) && !reachedAbsSec(frame, fps, s0, 210.0);
  const openHighlight = reachedAbsSec(frame, fps, s0, 210.1) && !reachedAbsSec(frame, fps, s0, 212.3);
  const halfHighlight = reachedAbsSec(frame, fps, s0, 212.36) && !reachedAbsSec(frame, fps, s0, 216.2);
  const returnPhase = reachedAbsSec(frame, fps, s0, 216.24);

  const token1T = interpolateAbs(frame, fps, s0, [209.0, 210.3], [0, 1]);
  const token2T = interpolateAbs(frame, fps, s0, [211.4, 212.6], [0, 1]);
  const tokenBackOkT = interpolateAbs(frame, fps, s0, [216.0, 217.4], [0, 1]);
  const tokenBackFailT = interpolateAbs(frame, fps, s0, [217.2, 218.5], [0, 1]);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 5} panY={sec * 3} accentColor={COLORS.warningAmber} />

      <SceneHeader
        badge="Complete Lifecycle"
        badgeColor={COLORS.warningAmber}
        title="The Complete Circuit Breaker State Machine"
        subtitle="Three states working together to detect faults, shed load, and test recovery"
      />

      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        {/* CLOSED -> OPEN */}
        <AnimatedArrow
          x1={520}
          y1={420}
          x2={790}
          y2={420}
          color={COLORS.failureRed}
          strokeWidth={4}
          progress={1}
          label="Threshold Exceeded"
          labelOffsetY={-28}
        />

        {/* OPEN -> HALF-OPEN */}
        <AnimatedArrow
          x1={1130}
          y1={420}
          x2={1400}
          y2={420}
          color={COLORS.warningAmber}
          strokeWidth={4}
          progress={1}
          label="Cooldown Elapsed"
          labelOffsetY={-28}
        />

        {/* HALF-OPEN -> CLOSED (Top arc) */}
        <AnimatedArrow
          x1={1570}
          y1={325}
          x2={350}
          y2={325}
          cx={960}
          cy={175}
          color={COLORS.successGreen}
          strokeWidth={3.8}
          progress={1}
          label="Test Probes Succeed → Close"
          labelOffsetY={-22}
        />

        {/* HALF-OPEN -> OPEN (Bottom arc) */}
        <AnimatedArrow
          x1={1510}
          y1={535}
          x2={960}
          y2={535}
          cx={1235}
          cy={685}
          color={COLORS.failureRed}
          strokeWidth={3.8}
          progress={1}
          dashed
          dashSpeed={1.2}
          label="Test Probes Fail → Re-Open"
          labelOffsetY={32}
        />

        {/* Traveling state transition tokens */}
        <DataPacket
          x1={520}
          y1={420}
          x2={790}
          y2={420}
          t={token1T}
          color={COLORS.failureRed}
          visible={token1T > 0.02 && token1T < 0.98}
        />
        <DataPacket
          x1={1130}
          y1={420}
          x2={1400}
          y2={420}
          t={token2T}
          color={COLORS.warningAmber}
          visible={token2T > 0.02 && token2T < 0.98}
        />
        <DataPacket
          x1={1570}
          y1={325}
          x2={350}
          y2={325}
          cx={960}
          cy={175}
          t={tokenBackOkT}
          label="RECOVERED"
          color={COLORS.successGreen}
          visible={tokenBackOkT > 0.02 && tokenBackOkT < 0.98}
        />
        <DataPacket
          x1={1510}
          y1={535}
          x2={960}
          y2={535}
          cx={1235}
          cy={685}
          t={tokenBackFailT}
          label="FAILED"
          color={COLORS.failureRed}
          visible={tokenBackFailT > 0.02 && tokenBackFailT < 0.98}
        />

        {/* State Nodes */}
        {[
          {
            x: 350,
            title: 'CLOSED',
            sub: 'Allow requests',
            detail: 'Monitor failure rate',
            color: COLORS.successGreen,
            active: closedHighlight || returnPhase,
          },
          {
            x: 960,
            title: 'OPEN',
            sub: 'Fail fast',
            detail: 'Block calls & protect resources',
            color: COLORS.failureRed,
            active: openHighlight || returnPhase,
          },
          {
            x: 1570,
            title: 'HALF-OPEN',
            sub: 'Test recovery',
            detail: 'Allow limited probe traffic',
            color: COLORS.warningAmber,
            active: halfHighlight,
          },
        ].map((node) => {
          const sc = node.active ? 1.05 : 1;
          return (
            <g key={node.title} transform={`translate(${node.x}, 430) scale(${sc})`}>
              {node.active && (
                <rect
                  x={-182}
                  y={-112}
                  width={364}
                  height={224}
                  rx={26}
                  fill="none"
                  stroke={node.color}
                  strokeWidth={3}
                  strokeOpacity={0.6}
                />
              )}
              <rect
                x={-170}
                y={-100}
                width={340}
                height={200}
                rx={22}
                fill={COLORS.surfaceCard}
                stroke={node.color}
                strokeWidth={node.active ? 3.5 : 2.4}
              />
              <rect x={-140} y={-100} width={280} height={6} rx={3} fill={node.color} />
              <text
                x={0}
                y={-30}
                textAnchor="middle"
                fill={node.color}
                fontFamily={FONTS.mono}
                fontSize={34}
                fontWeight={800}
              >
                {node.title}
              </text>
              <text
                x={0}
                y={22}
                textAnchor="middle"
                fill={COLORS.textPrimary}
                fontFamily={FONTS.heading}
                fontSize={24}
                fontWeight={700}
              >
                {node.sub}
              </text>
              <text
                x={0}
                y={60}
                textAnchor="middle"
                fill={COLORS.textSecondary}
                fontFamily={FONTS.body}
                fontSize={16.5}
              >
                {node.detail}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Bottom Summary Strip */}
      <div
        style={{
          position: 'absolute',
          top: 790,
          left: 160,
          right: 160,
          display: 'flex',
          gap: 24,
          justifyContent: 'center',
        }}
      >
        {[
          { k: 'Closed', v: 'Allow requests', c: COLORS.successGreen, active: reachedAbsSec(frame, fps, s0, 207.48) },
          { k: 'Open', v: 'Fail fast', c: COLORS.failureRed, active: reachedAbsSec(frame, fps, s0, 210.1) },
          { k: 'Half-Open', v: 'Test recovery', c: COLORS.warningAmber, active: reachedAbsSec(frame, fps, s0, 212.36) },
        ].map((item) => (
          <div
            key={item.k}
            style={{
              flex: 1,
              padding: '16px 24px',
              borderRadius: 14,
              backgroundColor: COLORS.surfaceCard,
              border: `1.5px solid ${item.active ? item.c : COLORS.borderSubtle}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              opacity: item.active ? 1 : 0.4,
            }}
          >
            <span style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 800, color: item.c }}>
              {item.k}
            </span>
            <span style={{ fontFamily: FONTS.body, fontSize: 18, fontWeight: 600, color: COLORS.textPrimary }}>
              {item.v}
            </span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
