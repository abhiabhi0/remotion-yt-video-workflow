import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import { CircuitBreakerSwitch } from './CircuitDiagram';
import {
  CLAMP,
  CanvasBackdrop,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(22);

const LEAD_WORDS = [
  { text: 'Because', sec: 337.52 },
  { text: 'in', sec: 337.76 },
  { text: 'distributed', sec: 338.04 },
  { text: 'systems,', sec: 338.42 },
  { text: 'sometimes', sec: 339.42 },
  { text: 'the', sec: 339.95 },
  { text: 'smartest', sec: 340.18 },
  { text: 'request', sec: 340.6 },
  { text: 'is', sec: 340.98 },
];

export const Scene22: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  const punchActive = reachedAbsSec(frame, fps, s0, 341.05);
  const punchSpring = springAtAbsSec(frame, fps, s0, 341.05, 14, 170);
  const punchScale = interpolate(punchSpring, [0, 1], [0.9, 1], CLAMP);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.backgroundDeep }}>
      <CanvasBackdrop panX={sec * 3} panY={sec * 2} accentColor={COLORS.successGreen} />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          paddingTop: 72,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 48,
        }}
      >
        {/* Minimalist Circuit Breaker Open Motif */}
        <svg width={440} height={190}>
          <line x1={20} y1={95} x2={110} y2={95} stroke={COLORS.requestCyan} strokeWidth={4} />
          <line
            x1={330}
            y1={95}
            x2={420}
            y2={95}
            stroke={COLORS.borderSubtle}
            strokeWidth={4}
            strokeDasharray="6 6"
          />
          <CircuitBreakerSwitch x={220} y={95} state="OPEN" scale={0.95} subtitle="PROTECTED" />
        </svg>

        {/* Word-by-word lead sentence */}
        <div
          style={{
            maxWidth: 1380,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '10px 16px',
            padding: '0 80px',
          }}
        >
          {LEAD_WORDS.map((w, idx) => {
            const op = interpolateAbs(frame, fps, s0, [w.sec, w.sec + 0.25], [0, 1]);
            return (
              <span
                key={idx}
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 44,
                  fontWeight: 700,
                  color: COLORS.textBody,
                  opacity: op,
                }}
              >
                {w.text}
              </span>
            );
          })}
        </div>

        {/* Highlighted Final Punchline */}
        <div
          style={{
            opacity: punchActive ? 1 : 0,
            transform: `scale(${punchScale})`,
            padding: '24px 52px',
            borderRadius: 22,
            backgroundColor: 'rgba(34, 197, 94, 0.14)',
            border: `2.5px solid ${COLORS.successGreen}`,
            boxShadow: '0 20px 60px rgba(34, 197, 94, 0.2)',
          }}
        >
          <span
            style={{
              fontFamily: FONTS.heading,
              fontSize: 64,
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: COLORS.textPrimary,
            }}
          >
            THE REQUEST YOU <span style={{ color: COLORS.successGreen }}>DON&apos;T SEND</span>
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
