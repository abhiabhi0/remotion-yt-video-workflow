import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  CLAMP,
  CanvasBackdrop,
  SceneHeader,
  absSecToLocalFrame,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(12);

const GOOD_FITS = [
  { title: 'Analytics Counters', desc: 'Page views, likes, impressions aggregated in batches', icon: '📊', cueSec: 338.36 },
  { title: 'Activity Tracking', desc: 'Clickstreams, telemetry, user engagement events', icon: '⚡', cueSec: 339.66 },
  { title: 'High-Volume Aggregation', desc: 'IoT metrics & leaderboard score updates', icon: '📈', cueSec: 341.14 },
];

const AVOID_LIST = [
  { title: 'Financial Transactions', desc: 'Bank transfers & ledger postings require strict durability', icon: '🏦', cueSec: 344.96 },
  { title: 'Wallet Balances', desc: 'Cannot lose a single acknowledged credit or debit', icon: '💳', cueSec: 346.4 },
  { title: 'Payment Records', desc: 'Zero tolerance for lost orders or double-spends', icon: '🧾', cueSec: 347.36 },
];

export const Scene12: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // 330.5s: Left green column slides in
  const leftSpring = springAtAbsSec(frame, fps, s0, 330.5, 13, 140);

  // 343.06s: Right red column slams in with subtle shake ('But I would avoid casually using it...')
  const rightSpring = springAtAbsSec(frame, fps, s0, 343.06, 10, 210);
  const shakeStartF = absSecToLocalFrame(343.2, s0, fps);
  const shakeEndF = absSecToLocalFrame(343.8, s0, fps);
  const rightShake =
    frame >= shakeStartF && frame <= shakeEndF
      ? Math.sin(((frame - shakeStartF) / fps) * 52) *
        10 *
        interpolate(frame, [shakeStartF, shakeEndF], [1, 0], CLAMP)
      : 0;

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 5} accentColor={COLORS.hitSuccess} />

      <SceneHeader
        badge="Strategy 4 • Write-Behind"
        badgeColor={COLORS.cacheNode}
        title="Write-Behind: Where It Shines vs Where to Avoid"
        subtitle="Choose based on whether minor data loss on a crash is acceptable"
      />

      <div
        style={{
          position: 'absolute',
          top: 265,
          left: 72,
          right: 72,
          bottom: 76,
          display: 'flex',
          gap: 40,
        }}
      >
        {/* Left Emerald Column: GOOD FIT */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#052E1688',
            border: `3px solid ${COLORS.hitSuccess}`,
            borderRadius: 24,
            padding: '32px 36px',
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
            opacity: interpolate(leftSpring, [0, 0.35], [0, 1], CLAMP),
            transform: `translateX(${interpolate(leftSpring, [0, 1], [-60, 0], CLAMP)}px)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontFamily: FONTS.heading, fontSize: 32, fontWeight: 900, color: COLORS.hitSuccess }}>
              ✓ GOOD FIT
            </div>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 800,
                color: '#86EFAC',
                backgroundColor: '#14532D',
                padding: '6px 14px',
                borderRadius: 999,
              }}
            >
              DELAY ACCEPTABLE
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, flex: 1, justifyContent: 'center' }}>
            {GOOD_FITS.map((item) => {
              const sp = springAtAbsSec(frame, fps, s0, item.cueSec, 13, 150);
              return (
                <div
                  key={item.title}
                  style={{
                    backgroundColor: COLORS.surfaceCard,
                    border: `1.5px solid ${COLORS.hitSuccess}66`,
                    borderRadius: 16,
                    padding: '22px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                    opacity: interpolate(sp, [0, 0.35], [0, 1], CLAMP),
                    transform: `translateY(${interpolate(sp, [0, 1], [24, 0], CLAMP)}px)`,
                  }}
                >
                  <span style={{ fontSize: 34 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontFamily: FONTS.heading, fontSize: 24, fontWeight: 800, color: COLORS.textPrimary }}>
                      {item.title}
                    </div>
                    <div style={{ fontFamily: FONTS.body, fontSize: 17, color: COLORS.textSecondary, marginTop: 4 }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Crimson Column: AVOID */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#450A0A88',
            border: `3px solid ${COLORS.missFailure}`,
            borderRadius: 24,
            padding: '32px 36px',
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
            opacity: interpolate(rightSpring, [0, 0.3], [0, 1], CLAMP),
            transform: `translateX(${interpolate(rightSpring, [0, 1], [70, 0], CLAMP) + rightShake}px)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontFamily: FONTS.heading, fontSize: 32, fontWeight: 900, color: COLORS.missFailure }}>
              ✗ AVOID
            </div>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 800,
                color: '#FECACA',
                backgroundColor: '#7F1D1D',
                padding: '6px 14px',
                borderRadius: 999,
              }}
            >
              ZERO DATA LOSS
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, flex: 1, justifyContent: 'center' }}>
            {AVOID_LIST.map((item) => {
              const sp = springAtAbsSec(frame, fps, s0, item.cueSec, 12, 160);
              return (
                <div
                  key={item.title}
                  style={{
                    backgroundColor: COLORS.surfaceCard,
                    border: `1.5px solid ${COLORS.missFailure}88`,
                    borderRadius: 16,
                    padding: '22px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                    opacity: interpolate(sp, [0, 0.35], [0, 1], CLAMP),
                    transform: `translateY(${interpolate(sp, [0, 1], [24, 0], CLAMP)}px)`,
                  }}
                >
                  <span style={{ fontSize: 34 }}>{item.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: FONTS.heading, fontSize: 24, fontWeight: 800, color: COLORS.textPrimary }}>
                      {item.title}
                    </div>
                    <div style={{ fontFamily: FONTS.body, fontSize: 17, color: COLORS.textSecondary, marginTop: 4 }}>
                      {item.desc}
                    </div>
                  </div>
                  <span
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: '50%',
                      backgroundColor: '#7F1D1D',
                      border: `2px solid ${COLORS.missFailure}`,
                      color: '#FECACA',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: FONTS.mono,
                      fontWeight: 900,
                      fontSize: 18,
                    }}
                  >
                    ✕
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
