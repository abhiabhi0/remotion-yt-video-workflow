import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  CLAMP,
  CanvasBackdrop,
  PillBadge,
  SceneHeader,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(15);

const PHRASES = [
  {
    tag: '01 • CORE DEFINITION',
    phrase: 'Resilience Pattern',
    detail: 'Built for Distributed Systems',
    color: COLORS.healthyBlue,
    cue: 226.5,
  },
  {
    tag: '02 • PRIMARY GOAL',
    phrase: 'Prevent Cascading Failures',
    detail: 'Isolate repeated remote dependency faults',
    color: COLORS.failureRed,
    cue: 230.2,
  },
  {
    tag: '03 • MECHANISM',
    phrase: 'Monitor Dependency Calls',
    detail: 'Track errors & latency across a finite state machine',
    color: COLORS.requestCyan,
    cue: 235.0,
  },
];

const MINI_STATES = [
  { label: 'CLOSED', color: COLORS.successGreen, cue: 239.4 },
  { label: 'OPEN', color: COLORS.failureRed, cue: 240.16 },
  { label: 'HALF-OPEN', color: COLORS.warningAmber, cue: 240.96 },
];

export const Scene15: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  const cardSpring = springAtAbsSec(frame, fps, s0, 221.8, 16, 150);
  const cardScale = interpolate(cardSpring, [0, 1], [0.95, 1], CLAMP);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 5} panY={sec * 3} accentColor={COLORS.healthyBlue} />

      <SceneHeader
        badge="Interview Answer"
        badgeColor={COLORS.healthyBlue}
        title="Circuit Breaker Pattern: Core Definition"
        subtitle="Resilience pattern for distributed systems operating across three states"
      />

      {/* Interview Answer Card */}
      <div
        style={{
          position: 'absolute',
          top: 245,
          left: 110,
          right: 110,
          backgroundColor: COLORS.surfaceCard,
          border: `2px solid ${COLORS.healthyBlue}88`,
          borderRadius: 24,
          overflow: 'hidden',
          boxShadow: '0 28px 70px rgba(0,0,0,0.48)',
          transform: `scale(${cardScale})`,
        }}
      >
        <div
          style={{
            height: 54,
            backgroundColor: COLORS.backgroundDeep,
            borderBottom: `1px solid ${COLORS.borderSubtle}`,
            padding: '0 30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: '#93C5FD' }}>
            INTERVIEW ANSWER CARD • DEFINITION & ARCHITECTURE
          </span>
          <span style={{ fontFamily: FONTS.mono, fontSize: 13.5, color: COLORS.textSecondary }}>
            “What is the Circuit Breaker Pattern?”
          </span>
        </div>

        <div style={{ padding: '36px 42px', display: 'flex', flexDirection: 'column', gap: 28 }}>
          {/* 3 Highlighted Spoken Concept Rows */}
          <div style={{ display: 'flex', gap: 24 }}>
            {PHRASES.map((item) => {
              const active = reachedAbsSec(frame, fps, s0, item.cue);
              const op = interpolateAbs(frame, fps, s0, [item.cue, item.cue + 0.35], [0.2, 1]);
              const sp = springAtAbsSec(frame, fps, s0, item.cue, 15, 170);
              return (
                <div
                  key={item.phrase}
                  style={{
                    flex: 1,
                    backgroundColor: COLORS.backgroundDeep,
                    border: `2px solid ${active ? item.color : COLORS.borderSubtle}`,
                    borderTop: `5px solid ${item.color}`,
                    borderRadius: 18,
                    padding: '24px 26px',
                    opacity: op,
                    transform: `translateY(${interpolate(sp, [0, 1], [16, 0], CLAMP)}px)`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 700, color: item.color }}>
                    {item.tag}
                  </span>
                  <div style={{ fontFamily: FONTS.heading, fontSize: 28, fontWeight: 800, color: COLORS.textPrimary }}>
                    {item.phrase}
                  </div>
                  <div style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.textSecondary, lineHeight: 1.4 }}>
                    {item.detail}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Three States Highlight Bar (238.08s -> 241.44s) */}
          <div
            style={{
              backgroundColor: COLORS.surfaceElevated,
              borderRadius: 16,
              padding: '24px 32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              border: `1px solid ${COLORS.borderBright}`,
            }}
          >
            <span style={{ fontFamily: FONTS.heading, fontSize: 23, fontWeight: 700, color: COLORS.textPrimary }}>
              Operates in Three States:
            </span>

            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              {MINI_STATES.map((st, idx) => {
                const sp = springAtAbsSec(frame, fps, s0, st.cue, 14, 190);
                const op = interpolateAbs(frame, fps, s0, [st.cue, st.cue + 0.25], [0.2, 1]);
                return (
                  <React.Fragment key={st.label}>
                    <PillBadge
                      text={st.label}
                      color={st.color}
                      icon="●"
                      opacity={op}
                      scale={interpolate(sp, [0, 1], [0.85, 1], CLAMP)}
                    />
                    {idx < 2 && (
                      <span style={{ fontFamily: FONTS.mono, fontSize: 22, color: COLORS.textSecondary }}>→</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
