import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  CLAMP,
  CanvasBackdrop,
  absSecToLocalFrame,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(1);
const QUESTION_TEXT = 'Explain different caching strategies & when to use each';

const PILLARS = [
  {
    title: 'Strategies',
    desc: 'Read & write patterns across cache and DB',
    color: COLORS.appNode,
    icon: '◈',
    cueSec: 20.86,
  },
  {
    title: 'Trade-offs',
    desc: 'Consistency, latency, durability & failure modes',
    color: COLORS.cacheNode,
    icon: '⚖',
    cueSec: 22.6,
  },
  {
    title: 'Workload Fit',
    desc: 'Match read/write ratios to business risk',
    color: COLORS.databaseNode,
    icon: '◎',
    cueSec: 24.8,
  },
];

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // 00:00–00:08: Typewriter reveal completes with question at 00:04.2
  const typedChars = Math.floor(
    interpolateAbs(frame, fps, s0, [0.2, 4.2], [0, QUESTION_TEXT.length])
  );
  const visibleQuestion = QUESTION_TEXT.slice(0, typedChars);
  const cursorVisible = Math.floor(frame / 12) % 2 === 0 && !reachedAbsSec(frame, fps, s0, 8.5);

  // 00:10.5–00:16: Redis bubble slides in ('I will use Redis'), INCOMPLETE stamp at 00:14.28 ('You're missing')
  const bubbleSpring = springAtAbsSec(frame, fps, s0, 10.5, 13, 130);
  const bubbleOpacity = interpolateAbs(frame, fps, s0, [10.5, 11.1], [0, 1]);
  const bubbleY = interpolate(bubbleSpring, [0, 1], [50, 0], CLAMP);

  const stampActive = reachedAbsSec(frame, fps, s0, 14.28);
  const stampSpring = springAtAbsSec(frame, fps, s0, 14.28, 10, 220);
  const shakeStartFrame = absSecToLocalFrame(14.28, s0, fps);
  const shakeEndFrame = absSecToLocalFrame(14.88, s0, fps);
  const shakeOffset =
    frame >= shakeStartFrame && frame <= shakeEndFrame
      ? Math.sin(((frame - shakeStartFrame) / fps) * 55) *
        14 *
        interpolate(frame, [shakeStartFrame, shakeEndFrame], [1, 0], CLAMP)
      : 0;
  const bubbleDim = interpolateAbs(frame, fps, s0, [14.28, 15.0], [1, 0.52]);

  // 00:20–00:27: Slight camera zoom + 3 pillar cards pop on exact spoken words
  const stageScale = interpolateAbs(frame, fps, s0, [19.5, 25.5], [1, 1.035]);
  const promptShiftY = interpolateAbs(frame, fps, s0, [19.5, 20.8], [0, -36]);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 10} panY={sec * 6} accentColor={COLORS.highlightAccent} />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          paddingTop: 108,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 34,
          transform: `scale(${stageScale}) translateY(${promptShiftY}px)`,
        }}
      >
        {/* Interview Prompt Terminal Card */}
        <div
          style={{
            width: 1220,
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${COLORS.borderBright}`,
            borderRadius: 20,
            overflow: 'hidden',
            boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
          }}
        >
          {/* Terminal bar */}
          <div
            style={{
              height: 46,
              backgroundColor: COLORS.backgroundDeep,
              borderBottom: `1px solid ${COLORS.borderSubtle}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 22px',
            }}
          >
            <div style={{ display: 'flex', gap: 9 }}>
              <span style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#EF4444' }} />
              <span style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
              <span style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#22C55E' }} />
            </div>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                color: COLORS.textSecondary,
                fontWeight: 600,
              }}
            >
              system-design-interview :: prompt.md
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13,
                color: COLORS.highlightAccent,
                backgroundColor: `${COLORS.highlightAccent}20`,
                padding: '3px 10px',
                borderRadius: 6,
                fontWeight: 700,
              }}
            >
              INTERVIEWER
            </span>
          </div>

          <div style={{ padding: '36px 44px' }}>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                color: COLORS.cyanAccent,
                marginBottom: 12,
                letterSpacing: '0.06em',
                fontWeight: 700,
              }}
            >
              &gt; QUESTION
            </div>
            <div
              style={{
                fontFamily: FONTS.heading,
                fontSize: 44,
                fontWeight: 800,
                color: COLORS.textPrimary,
                lineHeight: 1.25,
                minHeight: 112,
              }}
            >
              {visibleQuestion}
              {cursorVisible && (
                <span
                  style={{
                    display: 'inline-block',
                    width: 4,
                    height: 44,
                    backgroundColor: COLORS.appNode,
                    marginLeft: 6,
                    verticalAlign: 'middle',
                  }}
                />
              )}
            </div>
          </div>
        </div>

        {/* Candidate Speech Bubble with Redis Logo + INCOMPLETE Stamp */}
        <div
          style={{
            position: 'relative',
            width: 1080,
            opacity: bubbleOpacity,
            transform: `translate(${shakeOffset}px, ${bubbleY}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.surfaceElevated,
              border: `2px solid ${stampActive ? COLORS.missFailure : COLORS.borderSubtle}`,
              borderRadius: 20,
              padding: '26px 36px',
              display: 'flex',
              alignItems: 'center',
              gap: 26,
              opacity: bubbleDim,
            }}
          >
            {/* Inline Redis SVG badge */}
            <div
              style={{
                width: 74,
                height: 74,
                borderRadius: 16,
                backgroundColor: '#7F1D1D44',
                border: `2px solid ${COLORS.missFailure}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <svg width="46" height="46" viewBox="0 0 48 48">
                <ellipse cx="24" cy="14" rx="18" ry="7" fill="#EF4444" />
                <path d="M6 14v10c0 4 8 7 18 7s18-3 18-7V14" fill="#DC2626" />
                <path d="M6 24v10c0 4 8 7 18 7s18-3 18-7V24" fill="#B91C1C" />
                <circle cx="18" cy="14" r="3" fill="#FEE2E2" />
                <rect x="25" y="11.5" width="7" height="5" rx="1" fill="#FEE2E2" />
              </svg>
            </div>

            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  color: COLORS.textSecondary,
                  marginBottom: 6,
                  fontWeight: 700,
                }}
              >
                TYPICAL CANDIDATE ANSWER
              </div>
              <div
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 30,
                  fontWeight: 600,
                  color: COLORS.textPrimary,
                }}
              >
                &ldquo;I will use Redis to cache frequently accessed data.&rdquo;
              </div>
            </div>
          </div>

          {/* Red INCOMPLETE Stamp at 00:14.28 */}
          {stampActive && (
            <div
              style={{
                position: 'absolute',
                top: -22,
                right: 30,
                transform: `scale(${interpolate(stampSpring, [0, 1], [2.1, 1], CLAMP)}) rotate(-8deg)`,
                opacity: interpolate(stampSpring, [0, 0.3], [0, 1], CLAMP),
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: 8,
              }}
            >
              <div
                style={{
                  backgroundColor: '#7F1D1D',
                  border: `4px solid ${COLORS.missFailure}`,
                  color: '#FECACA',
                  fontFamily: FONTS.mono,
                  fontSize: 28,
                  fontWeight: 900,
                  padding: '8px 24px',
                  borderRadius: 12,
                  letterSpacing: '0.12em',
                }}
              >
                ✕ INCOMPLETE
              </div>
              <div
                style={{
                  backgroundColor: COLORS.backgroundDeep,
                  border: `1.5px solid ${COLORS.missFailure}`,
                  color: '#FCA5A5',
                  fontFamily: FONTS.body,
                  fontSize: 16,
                  fontWeight: 700,
                  padding: '5px 14px',
                  borderRadius: 999,
                }}
              >
                Missing the core point
              </div>
            </div>
          )}
        </div>

        {/* Three Glowing Pillar Badges (00:16–00:25, 0.3s stagger) */}
        <div
          style={{
            display: 'flex',
            gap: 28,
            marginTop: 8,
          }}
        >
          {PILLARS.map((pillar) => {
            const sp = springAtAbsSec(frame, fps, s0, pillar.cueSec, 12, 150);
            const y = interpolate(sp, [0, 1], [60, 0], CLAMP);
            const op = interpolate(sp, [0, 0.4], [0, 1], CLAMP);
            return (
              <div
                key={pillar.title}
                style={{
                  width: 375,
                  backgroundColor: COLORS.surfaceCard,
                  border: `2px solid ${pillar.color}`,
                  borderRadius: 18,
                  padding: '24px 26px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  opacity: op,
                  transform: `translateY(${y}px)`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      backgroundColor: `${pillar.color}25`,
                      border: `1.5px solid ${pillar.color}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: pillar.color,
                      fontSize: 22,
                      fontWeight: 800,
                    }}
                  >
                    {pillar.icon}
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.heading,
                      fontSize: 26,
                      fontWeight: 800,
                      color: COLORS.textPrimary,
                    }}
                  >
                    {pillar.title}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: 18,
                    color: COLORS.textSecondary,
                    lineHeight: 1.4,
                  }}
                >
                  {pillar.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
