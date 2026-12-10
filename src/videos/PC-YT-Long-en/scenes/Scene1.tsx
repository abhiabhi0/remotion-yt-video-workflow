import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  CLAMP,
  CanvasBackdrop,
  PillBadge,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(1);
const QUESTION = 'What is the Circuit Breaker Pattern?';

const CONTEXT_PILLS = [
  { label: 'Microservices', color: COLORS.healthyBlue, cueSec: 8.6 },
  { label: 'Retries', color: COLORS.warningAmber, cueSec: 11.18 },
  { label: 'Timeouts', color: COLORS.requestCyan, cueSec: 12.16 },
  { label: 'Fault Tolerance', color: COLORS.successGreen, cueSec: 12.96 },
];

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  const cardSpring = springAtAbsSec(frame, fps, s0, 0.0, 16, 150);
  const cardScale = interpolate(cardSpring, [0, 1], [0.95, 1], CLAMP);

  // Question types out cleanly during 3.4s -> 6.8s
  const typedLen = Math.floor(
    interpolateAbs(frame, fps, s0, [3.3, 6.7], [0, QUESTION.length])
  );
  const visibleQ = QUESTION.slice(0, typedLen);
  const showCursor = Math.floor(frame / 10) % 2 === 0 && !reachedAbsSec(frame, fps, s0, 9.0);

  // Highlight "Circuit Breaker Pattern" at 6.00s
  const highlightAmt = interpolateAbs(frame, fps, s0, [5.9, 6.6], [0, 1]);

  const prefix = 'What is the ';
  const target = 'Circuit Breaker Pattern';

  const prefixText = visibleQ.slice(0, Math.min(visibleQ.length, prefix.length));
  const targetText =
    visibleQ.length > prefix.length
      ? visibleQ.slice(prefix.length, Math.min(visibleQ.length, prefix.length + target.length))
      : '';
  const suffixText =
    visibleQ.length > prefix.length + target.length
      ? visibleQ.slice(prefix.length + target.length)
      : '';

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 8} panY={sec * 5} accentColor={COLORS.conceptPurple} />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          paddingTop: 90,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 40,
        }}
      >
        {/* Technical Interview Platform Card */}
        <div
          style={{
            width: 1280,
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${COLORS.borderBright}`,
            borderRadius: 22,
            overflow: 'hidden',
            boxShadow: '0 28px 70px rgba(0,0,0,0.5)',
            transform: `scale(${cardScale})`,
          }}
        >
          {/* Platform Top Bar */}
          <div
            style={{
              height: 52,
              backgroundColor: COLORS.backgroundDeep,
              borderBottom: `1px solid ${COLORS.borderSubtle}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 26px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: COLORS.failureRed }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: COLORS.warningAmber }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: COLORS.successGreen }} />
              <span
                style={{
                  marginLeft: 14,
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  fontWeight: 600,
                  color: COLORS.textSecondary,
                }}
              >
                system-design-interview.dev / senior-backend
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '4px 12px',
                borderRadius: 999,
                backgroundColor: `${COLORS.conceptPurple}22`,
                border: `1px solid ${COLORS.conceptPurple}80`,
                fontFamily: FONTS.mono,
                fontSize: 12.5,
                fontWeight: 700,
                color: '#C4B5FD',
              }}
            >
              <span style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: COLORS.conceptPurple }} />
              LIVE ROUND
            </div>
          </div>

          {/* Prompt Body */}
          <div style={{ padding: '48px 56px', display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  backgroundColor: `${COLORS.healthyBlue}22`,
                  border: `1.5px solid ${COLORS.healthyBlue}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  color: '#93C5FD',
                }}
              >
                Q1
              </div>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 600,
                  color: COLORS.textSecondary,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                }}
              >
                Interviewer Prompt
              </span>
            </div>

            <div
              style={{
                minHeight: 112,
                display: 'flex',
                alignItems: 'center',
                fontFamily: FONTS.heading,
                fontSize: 52,
                fontWeight: 800,
                lineHeight: 1.22,
                color: COLORS.textPrimary,
                letterSpacing: '-0.02em',
              }}
            >
              <span>
                {prefixText}
                {targetText && (
                  <span
                    style={{
                      padding: '2px 10px',
                      borderRadius: 10,
                      backgroundColor: `rgba(139, 92, 246, ${highlightAmt * 0.24})`,
                      borderBottom:
                        highlightAmt > 0.1
                          ? `4px solid rgba(6, 182, 212, ${highlightAmt})`
                          : '4px solid transparent',
                      color: highlightAmt > 0.5 ? '#67E8F9' : COLORS.textPrimary,
                    }}
                  >
                    {targetText}
                  </span>
                )}
                {suffixText}
                {showCursor && (
                  <span
                    style={{
                      display: 'inline-block',
                      width: 5,
                      height: 48,
                      backgroundColor: COLORS.requestCyan,
                      marginLeft: 6,
                      verticalAlign: 'middle',
                    }}
                  />
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Context Pills Row (07.56s - 13.58s) */}
        <div style={{ display: 'flex', gap: 20, minHeight: 56 }}>
          {CONTEXT_PILLS.map((pill) => {
            const sp = springAtAbsSec(frame, fps, s0, pill.cueSec, 15, 190);
            const op = interpolateAbs(frame, fps, s0, [pill.cueSec, pill.cueSec + 0.25], [0, 1]);
            const sc = interpolate(sp, [0, 1], [0.85, 1], CLAMP);
            return (
              <PillBadge
                key={pill.label}
                text={pill.label}
                color={pill.color}
                icon="◆"
                opacity={op}
                scale={sc}
              />
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
