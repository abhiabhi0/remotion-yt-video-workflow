import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  CLAMP,
  CanvasBackdrop,
  SceneHeader,
  interpolateAbs,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(10);

const STATE_CARDS = [
  {
    num: '01',
    name: 'CLOSED',
    color: COLORS.successGreen,
    cueSec: 136.0,
    headline: 'Allow Requests',
    desc: 'Normal traffic flows to Payment Service while failures are counted.',
  },
  {
    num: '02',
    name: 'OPEN',
    color: COLORS.failureRed,
    cueSec: 136.96,
    headline: 'Fail Fast',
    desc: 'Threshold breached. Requests are blocked immediately without waiting.',
  },
  {
    num: '03',
    name: 'HALF-OPEN',
    color: COLORS.warningAmber,
    cueSec: 137.82,
    headline: 'Test Recovery',
    desc: 'After a cooldown, limited probe requests check if dependency recovered.',
  },
];

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 6} panY={sec * 4} accentColor={COLORS.warningAmber} />

      <SceneHeader
        badge="State Machine"
        badgeColor={COLORS.warningAmber}
        title="Remember Three States"
        subtitle="Every Circuit Breaker operates as a finite state machine across three modes"
      />

      <div
        style={{
          position: 'absolute',
          top: 310,
          left: 88,
          right: 88,
          display: 'flex',
          gap: 36,
          justifyContent: 'center',
        }}
      >
        {STATE_CARDS.map((card) => {
          const sp = springAtAbsSec(frame, fps, s0, card.cueSec - 0.15, 14, 180);
          const op = interpolateAbs(frame, fps, s0, [card.cueSec - 0.15, card.cueSec + 0.25], [0.15, 1]);
          const sc = interpolate(sp, [0, 1], [0.88, 1], CLAMP);

          return (
            <div
              key={card.name}
              style={{
                flex: 1,
                backgroundColor: COLORS.surfaceCard,
                border: `2.5px solid ${card.color}`,
                borderTop: `8px solid ${card.color}`,
                borderRadius: 24,
                padding: '38px 34px',
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
                opacity: op,
                transform: `scale(${sc})`,
                boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    color: COLORS.textSecondary,
                  }}
                >
                  STATE {card.num}
                </span>
                <span
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    backgroundColor: card.color,
                  }}
                />
              </div>

              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 44,
                  fontWeight: 800,
                  color: card.color,
                  letterSpacing: '0.04em',
                }}
              >
                {card.name}
              </div>

              <div
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 26,
                  fontWeight: 700,
                  color: COLORS.textPrimary,
                }}
              >
                {card.headline}
              </div>

              <div
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 20,
                  lineHeight: 1.5,
                  color: COLORS.textSecondary,
                }}
              >
                {card.desc}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
