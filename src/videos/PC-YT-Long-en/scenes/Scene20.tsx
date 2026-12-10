import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  CLAMP,
  CanvasBackdrop,
  KeywordOverlay,
  MetricCard,
  SceneHeader,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(20);

export const Scene20: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  const metricsOn = reachedAbsSec(frame, fps, s0, 310.4);
  const logsOn = reachedAbsSec(frame, fps, s0, 311.2);
  const alertsOn = reachedAbsSec(frame, fps, s0, 311.9);

  const protectsOn = interpolateAbs(frame, fps, s0, [315.22, 315.8], [0, 1]);
  const diagnosesOn = interpolateAbs(frame, fps, s0, [317.3, 317.9], [0, 1]);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 4} panY={sec * 2} accentColor={COLORS.conceptPurple} />

      <SceneHeader
        badge="Observability"
        badgeColor={COLORS.conceptPurple}
        title="Not a Replacement for Monitoring"
        subtitle="The Circuit Breaker protects uptime — observability reveals why the dependency failed"
      />

      <div
        style={{
          position: 'absolute',
          top: 255,
          left: 96,
          right: 96,
          display: 'flex',
          gap: 36,
        }}
      >
        {/* Left: Runtime Protection */}
        <div
          style={{
            flex: 0.9,
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${COLORS.healthyBlue}`,
            borderRadius: 22,
            padding: '32px 34px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <div>
            <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 800, color: '#93C5FD' }}>
              RUNTIME PROTECTION
            </span>
            <h2 style={{ margin: '10px 0 8px', fontFamily: FONTS.heading, fontSize: 32, fontWeight: 800, color: COLORS.textPrimary }}>
              Circuit Breaker
            </h2>
            <p style={{ margin: 0, fontFamily: FONTS.body, fontSize: 19, color: COLORS.textSecondary, lineHeight: 1.5 }}>
              Prevents cascading overload and keeps upstream services responsive during outages.
            </p>
          </div>

          <div
            style={{
              padding: '20px 24px',
              borderRadius: 16,
              backgroundColor: COLORS.backgroundDeep,
              border: `1.5px solid ${COLORS.healthyBlue}88`,
              opacity: Math.max(0.35, protectsOn),
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.healthyBlue, fontWeight: 700 }}>
              ROLE IN PRODUCTION
            </div>
            <div style={{ fontFamily: FONTS.heading, fontSize: 24, fontWeight: 800, color: COLORS.textPrimary, marginTop: 6 }}>
              Protects your system
            </div>
          </div>
        </div>

        {/* Right: Observability Triad (Metrics, Logs, Alerts) */}
        <div
          style={{
            flex: 1.25,
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${COLORS.conceptPurple}`,
            borderRadius: 22,
            padding: '32px 34px',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 800, color: '#C4B5FD' }}>
              DIAGNOSTIC OBSERVABILITY
            </span>
            <span style={{ fontFamily: FONTS.mono, fontSize: 13.5, color: COLORS.textSecondary }}>
              WHY IS PAYMENT FAILING?
            </span>
          </div>

          <div style={{ display: 'flex', gap: 18 }}>
            <MetricCard
              title="Metrics"
              value="503 Spike"
              delta="+64% err"
              accentColor={COLORS.failureRed}
              sparkline={[12, 15, 18, 22, 48, 76, 88, 92]}
              drawProgress={metricsOn ? 1 : 0.2}
              width={290}
              opacity={metricsOn ? 1 : 0.3}
            />
            <div
              style={{
                flex: 1,
                backgroundColor: COLORS.backgroundDeep,
                border: `1.5px solid ${logsOn ? COLORS.requestCyan : COLORS.borderSubtle}`,
                borderRadius: 16,
                padding: '16px 20px',
                opacity: logsOn ? 1 : 0.3,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <span style={{ fontFamily: FONTS.mono, fontSize: 13.5, fontWeight: 800, color: '#67E8F9' }}>
                LOGS
              </span>
              <code style={{ fontFamily: FONTS.mono, fontSize: 13, color: COLORS.textBody, lineHeight: 1.45 }}>
                ERR payment_db: connection pool exhausted (5001ms)
              </code>
            </div>
          </div>

          <div
            style={{
              padding: '16px 22px',
              borderRadius: 14,
              backgroundColor: alertsOn ? '#2B1216' : COLORS.backgroundDeep,
              border: `1.5px solid ${alertsOn ? COLORS.warningAmber : COLORS.borderSubtle}`,
              opacity: alertsOn ? 1 : 0.3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 800, color: COLORS.warningAmber }}>
              ALERTS • Pager Triggered: CircuitBreakerOpen(payment-svc)
            </span>
            <span style={{ fontFamily: FONTS.mono, fontSize: 13, color: COLORS.textSecondary }}>
              ON-CALL NOTIFIED
            </span>
          </div>

          <div
            style={{
              padding: '18px 24px',
              borderRadius: 16,
              backgroundColor: COLORS.backgroundDeep,
              border: `1.5px solid ${COLORS.conceptPurple}88`,
              opacity: Math.max(0.35, diagnosesOn),
              transform: `scale(${interpolate(springAtAbsSec(frame, fps, s0, 317.3, 15, 170), [0, 1], [0.96, 1], CLAMP)})`,
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: '#C4B5FD', fontWeight: 700 }}>
              ROLE IN PRODUCTION
            </div>
            <div style={{ fontFamily: FONTS.heading, fontSize: 24, fontWeight: 800, color: COLORS.textPrimary, marginTop: 6 }}>
              Observability helps you diagnose the problem
            </div>
          </div>
        </div>
      </div>

      <KeywordOverlay
        text="PROTECTION + OBSERVABILITY"
        subtext="Circuit Breaker buys time; Metrics, Logs & Alerts fix root causes"
        color={COLORS.conceptPurple}
        opacity={diagnosesOn}
      />
    </AbsoluteFill>
  );
};
