import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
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

const SCENE = getSceneByNumber(18);

export const Scene18: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  const ampActive = reachedAbsSec(frame, fps, s0, 289.78);
  const multiplier = ampActive
    ? Math.round(interpolateAbs(frame, fps, s0, [290.2, 294.5], [100, 300]))
    : 100;
  const loadRatio = Math.min(1, interpolateAbs(frame, fps, s0, [287.4, 296.5], [0.78, 1.0]));

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 4} panY={sec * 2} accentColor={COLORS.failureRed} />

      <SceneHeader
        badge="Anti-Pattern Alert"
        badgeColor={COLORS.failureRed}
        title="Blindly Combining Retries Makes Outages Worse"
        subtitle="Retrying 3× against an already overloaded service triples the incoming traffic storm"
      />

      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        {/* Incoming 1x traffic */}
        <AnimatedArrow
          x1={380}
          y1={460}
          x2={640}
          y2={460}
          color={COLORS.requestCyan}
          progress={1}
          label="100 req/s (1x)"
          labelOffsetY={-26}
        />

        {/* Amplified 3x Retry fan-out */}
        {[-95, 0, 95].map((dy, idx) => (
          <React.Fragment key={idx}>
            <AnimatedArrow
              x1={920}
              y1={460}
              x2={1260}
              y2={460 + dy}
              color={ampActive ? COLORS.failureRed : COLORS.warningAmber}
              progress={1}
              dashed
              dashSpeed={ampActive ? 2.5 : 1.2}
              label={idx === 1 && ampActive ? `${multiplier} req/s (3× RETRIES)` : undefined}
              labelOffsetY={-26}
            />
            {ampActive && (
              <DataPacket
                x1={920}
                y1={460}
                x2={1260}
                y2={460 + dy}
                t={(sec * 0.9 + idx * 0.3) % 1}
                label="RETRY"
                color={COLORS.failureRed}
              />
            )}
          </React.Fragment>
        ))}

        <ArchNode
          x={250}
          y={460}
          width={250}
          height={136}
          kind="client"
          title="Callers"
          subtitle="100 req/s baseline"
          status="OK"
        />
        <ArchNode
          x={780}
          y={460}
          width={280}
          height={146}
          kind="order"
          title="Order Service"
          subtitle={ampActive ? 'Naive Retry × 3' : 'Retry Policy Enabled'}
          status={ampActive ? 'OVERLOADED' : 'SLOW'}
          warningFlash={!ampActive ? 0.6 : 0}
          dangerFlash={ampActive ? 0.85 : 0}
        />
        <ArchNode
          x={1450}
          y={460}
          width={340}
          height={180}
          kind="payment"
          title="Payment Service"
          subtitle={`Incoming: ${multiplier} req/s`}
          status="STRUGGLING"
          dangerFlash={1}
          loadRatio={loadRatio}
        />
      </svg>

      {/* Configuration Rule Callout */}
      <div
        style={{
          position: 'absolute',
          top: 690,
          left: 220,
          right: 220,
          padding: '22px 32px',
          borderRadius: 18,
          backgroundColor: COLORS.surfaceCard,
          border: `1.5px solid ${COLORS.borderBright}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: interpolateAbs(frame, fps, s0, [295.0, 296.0], [0, 1]),
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 800, color: COLORS.warningAmber }}>
            WHY CAREFUL CONFIGURATION MATTERS
          </span>
          <span style={{ fontFamily: FONTS.heading, fontSize: 23, fontWeight: 700, color: COLORS.textPrimary }}>
            Wrap bounded retries with a Circuit Breaker so open circuits stop retry amplification
          </span>
        </div>
        <span
          style={{
            padding: '10px 18px',
            borderRadius: 12,
            backgroundColor: '#7F1D1D',
            border: `1px solid ${COLORS.failureRed}`,
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 800,
            color: '#FCA5A5',
          }}
        >
          100 req/s → 300 req/s
        </span>
      </div>

      <KeywordOverlay
        text="RETRY AMPLIFICATION MAKES FAILURES WORSE"
        subtext="Circuit Breaker must short-circuit retries when dependency is down"
        color={COLORS.failureRed}
        opacity={interpolateAbs(frame, fps, s0, [296.88, 297.6], [0, 1])}
      />
    </AbsoluteFill>
  );
};
