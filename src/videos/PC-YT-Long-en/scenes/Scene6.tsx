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

const SCENE = getSceneByNumber(6);

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // Zoom out smoothly to show dependent services
  const zoomOut = interpolateAbs(frame, fps, s0, [81.6, 83.2], [1.1, 1], EASE_OUT_QUAD);
  const depAppear = interpolateAbs(frame, fps, s0, [81.7, 82.8], [0, 1]);

  // Red failure propagation waves
  const spreadWave1 = interpolateAbs(frame, fps, s0, [82.8, 84.5], [0, 1]);
  const spreadWave2 = interpolateAbs(frame, fps, s0, [84.2, 86.0], [0, 1]);

  const gatewayDegraded = reachedAbsSec(frame, fps, s0, 84.5);
  const upstreamDegraded = reachedAbsSec(frame, fps, s0, 85.8);
  const cascadeBanner = reachedAbsSec(frame, fps, s0, 86.8);

  const bannerSpring = springAtAbsSec(frame, fps, s0, 86.8, 12, 200);
  const bannerOp = interpolateAbs(frame, fps, s0, [86.8, 87.3], [0, 1]);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 3} panY={sec * 2} accentColor={COLORS.failureRed} />

      <SceneHeader
        badge="System-Wide Impact"
        badgeColor={COLORS.failureRed}
        title="Cascading Failure Across Dependent Services"
        subtitle="One unhealthy dependency propagates overload up the entire call graph"
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoomOut})`,
          transformOrigin: '60% 52%',
        }}
      >
        <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
          {/* Upstream Dependent Services -> Order Service */}
          <g opacity={depAppear}>
            <AnimatedArrow
              x1={380}
              y1={360}
              x2={700}
              y2={495}
              color={gatewayDegraded ? COLORS.failureRed : COLORS.healthyBlue}
              progress={1}
              dashed
              dashSpeed={1.2}
              label={gatewayDegraded ? 'TIMEOUTS' : undefined}
            />
            <AnimatedArrow
              x1={380}
              y1={545}
              x2={700}
              y2={530}
              color={upstreamDegraded ? COLORS.failureRed : COLORS.healthyBlue}
              progress={1}
              dashed
              dashSpeed={1.2}
            />
            <AnimatedArrow
              x1={380}
              y1={730}
              x2={700}
              y2={565}
              color={upstreamDegraded ? COLORS.failureRed : COLORS.healthyBlue}
              progress={1}
              dashed
              dashSpeed={1.2}
            />
          </g>

          {/* Order -> Payment -> DB */}
          <AnimatedArrow
            x1={970}
            y1={530}
            x2={1220}
            y2={530}
            color={COLORS.failureRed}
            strokeWidth={4.5}
            progress={1}
            dashed
            dashSpeed={0.6}
            label="BLOCKED"
          />
          <AnimatedArrow
            x1={1490}
            y1={530}
            x2={1610}
            y2={530}
            color={COLORS.failureRed}
            progress={1}
            dashed
            dashSpeed={0.4}
          />

          {/* Red Failure Propagation Pulses moving RIGHT-TO-LEFT */}
          {spreadWave1 > 0.02 && spreadWave1 < 0.98 && (
            <circle
              cx={700 - 320 * spreadWave1}
              cy={495 - 135 * spreadWave1}
              r={11}
              fill={COLORS.failureRed}
            />
          )}
          {spreadWave2 > 0.02 && spreadWave2 < 0.98 && (
            <>
              <circle
                cx={700 - 320 * spreadWave2}
                cy={530 + 15 * spreadWave2}
                r={11}
                fill={COLORS.failureRed}
              />
              <circle
                cx={700 - 320 * spreadWave2}
                cy={565 + 165 * spreadWave2}
                r={11}
                fill={COLORS.failureRed}
              />
            </>
          )}

          {/* Dependent Services (Left Column) */}
          <g opacity={depAppear}>
            <ArchNode
              x={250}
              y={360}
              width={260}
              height={120}
              kind="gateway"
              title="API Gateway"
              subtitle="504 Gateway Timeout"
              status={gatewayDegraded ? 'FAILING' : 'HEALTHY'}
              dangerFlash={gatewayDegraded ? 0.9 : 0}
            />
            <ArchNode
              x={250}
              y={545}
              width={260}
              height={120}
              kind="service"
              title="Checkout UI"
              subtitle="Requests Queued"
              status={upstreamDegraded ? 'DEGRADED' : 'HEALTHY'}
              warningFlash={upstreamDegraded ? 0.85 : 0}
            />
            <ArchNode
              x={250}
              y={730}
              width={260}
              height={120}
              kind="service"
              title="Notification Svc"
              subtitle="Event Backlog"
              status={upstreamDegraded ? 'DEGRADED' : 'HEALTHY'}
              warningFlash={upstreamDegraded ? 0.85 : 0}
            />
          </g>

          {/* Core Backbone */}
          <ArchNode
            x={835}
            y={530}
            width={270}
            height={140}
            kind="order"
            title="Order Service"
            subtitle="Threads Exhausted"
            status="OVERLOADED"
            dangerFlash={1}
          />
          <ArchNode
            x={1355}
            y={530}
            width={270}
            height={140}
            kind="payment"
            title="Payment Service"
            subtitle="Root Failure"
            status="FAILING"
            dangerFlash={1}
          />
          <ArchNode
            x={1735}
            y={530}
            width={250}
            height={136}
            kind="db"
            title="Payment DB"
            subtitle="Overloaded"
            status="FAILING"
            dangerFlash={0.9}
          />
        </svg>
      </div>

      {/* Prominent "CASCADING FAILURE" Moment */}
      {cascadeBanner && (
        <div
          style={{
            position: 'absolute',
            top: 235,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: bannerOp,
            transform: `scale(${interpolate(bannerSpring, [0, 1], [0.88, 1], CLAMP)})`,
            zIndex: 20,
          }}
        >
          <div
            style={{
              padding: '14px 38px',
              borderRadius: 16,
              backgroundColor: 'rgba(127, 29, 29, 0.92)',
              border: `2.5px solid ${COLORS.failureRed}`,
              boxShadow: '0 16px 40px rgba(239, 68, 68, 0.35)',
              display: 'flex',
              alignItems: 'center',
              gap: 18,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 30,
                fontWeight: 800,
                letterSpacing: '0.08em',
                color: COLORS.textPrimary,
              }}
            >
              CASCADING FAILURE
            </span>
            <span
              style={{
                fontFamily: FONTS.body,
                fontSize: 19,
                fontWeight: 600,
                color: '#FECACA',
                borderLeft: `1px solid ${COLORS.failureRed}`,
                paddingLeft: 18,
              }}
            >
              1 Unhealthy Dependency → Entire Service Chain Unhealthy
            </span>
          </div>
        </div>
      )}

      <KeywordOverlay
        text="BLAST RADIUS: ENTIRE SYSTEM"
        subtext="Without isolation, local latency becomes a global outage"
        color={COLORS.failureRed}
        opacity={interpolateAbs(frame, fps, s0, [89.5, 90.2], [0, 1])}
      />
    </AbsoluteFill>
  );
};

// Local smooth ease helper matching Remotion Easing
function EASE_OUT_QUAD(t: number): number {
  return 1 - (1 - t) * (1 - t);
}
