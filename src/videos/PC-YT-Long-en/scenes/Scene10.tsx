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

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // 271.2..277.5: Stacked latency bar expands horizontally ('Every write now involves both...')
  const cacheBarW = interpolateAbs(frame, fps, s0, [271.2, 273.2], [0, 150]);
  const dbBarW = interpolateAbs(frame, fps, s0, [273.2, 276.8], [0, 440]);
  const tradeOffOpacity = interpolateAbs(frame, fps, s0, [270.16, 271.2], [0, 1]);

  // 282.5..286.26: High-volume write packets queue up ('not ideal for extremely write heavy workloads')
  const queueOpacity = interpolateAbs(frame, fps, s0, [282.0, 283.0], [0, 1]);
  const warnSpring = springAtAbsSec(frame, fps, s0, 282.96, 12, 160);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 5} accentColor={COLORS.cacheNode} />

      <SceneHeader
        badge="Strategy 3 • Write-Through"
        badgeColor={COLORS.cacheNode}
        title="When to Use Write-Through & Its Trade-Off"
        subtitle="Strong freshness after writes, at the cost of higher write latency"
      />

      {/* Left Panel: Stacked Latency Bar & Write Congestion Queue */}
      <div
        style={{
          position: 'absolute',
          top: 265,
          left: 72,
          width: 840,
          height: 680,
          backgroundColor: COLORS.surfaceCard,
          border: `1.5px solid ${COLORS.borderSubtle}`,
          borderRadius: 22,
          padding: '32px 36px',
          display: 'flex',
          flexDirection: 'column',
          gap: 32,
          boxSizing: 'border-box',
        }}
      >
        <div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: COLORS.cacheNode, marginBottom: 10 }}>
            WRITE LATENCY BREAKDOWN
          </div>
          <div style={{ fontFamily: FONTS.heading, fontSize: 28, fontWeight: 800, color: COLORS.textPrimary }}>
            Every Write Pays Cache + DB Latency
          </div>
        </div>

        {/* Stacked Horizontal Latency Bar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: cacheBarW,
                height: 62,
                borderRadius: '12px 0 0 12px',
                backgroundColor: COLORS.cacheNode,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 800,
                color: COLORS.backgroundDeep,
                overflow: 'hidden',
                whiteSpace: 'nowrap',
              }}
            >
              {cacheBarW > 75 ? 'Cache (~2ms)' : ''}
            </div>
            <div
              style={{
                width: dbBarW,
                height: 62,
                borderRadius: '0 12px 12px 0',
                backgroundColor: COLORS.databaseNode,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 800,
                color: COLORS.backgroundDeep,
                overflow: 'hidden',
                whiteSpace: 'nowrap',
              }}
            >
              {dbBarW > 140 ? '+ Database Sync Write (~48ms)' : ''}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: FONTS.mono,
              fontSize: 17,
              color: COLORS.textSecondary,
            }}
          >
            <span>0 ms</span>
            <span style={{ color: COLORS.textPrimary, fontWeight: 800 }}>
              Total Write Latency ≈ {Math.round((cacheBarW / 150) * 2 + (dbBarW / 440) * 48)} ms
            </span>
          </div>
        </div>

        {/* Write Congestion Queue (22s..29s) */}
        <div
          style={{
            marginTop: 12,
            opacity: queueOpacity,
            backgroundColor: COLORS.backgroundDeep,
            border: `2px solid ${COLORS.missFailure}`,
            borderRadius: 18,
            padding: '24px 26px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 800, color: COLORS.missFailure }}>
              HIGH WRITE TRAFFIC CONGESTION
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 800,
                backgroundColor: '#7F1D1D',
                color: '#FECACA',
                padding: '4px 12px',
                borderRadius: 999,
              }}
            >
              🔒 SYNC BOTTLENECK
            </span>
          </div>

          {/* Queued packets */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {[1, 2, 3, 4, 5, 6].map((idx) => {
              const wobble = Math.sin(sec * 10 + idx) * 3;
              return (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    height: 46,
                    borderRadius: 10,
                    backgroundColor: idx === 6 ? '#7F1D1D' : '#291D0A',
                    border: `1.5px solid ${idx === 6 ? COLORS.missFailure : COLORS.cacheNode}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONTS.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: idx === 6 ? '#FECACA' : '#FDE68A',
                    transform: `translateX(${wobble}px)`,
                  }}
                >
                  W{idx}
                </div>
              );
            })}
            <div
              style={{
                padding: '10px 16px',
                borderRadius: 10,
                backgroundColor: COLORS.missFailure,
                color: COLORS.textPrimary,
                fontFamily: FONTS.mono,
                fontSize: 14,
                fontWeight: 900,
              }}
            >
              WAIT
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel: Use Cases + Trade-Off Cards */}
      <div
        style={{
          position: 'absolute',
          top: 265,
          left: 948,
          right: 72,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        {/* Best For Card */}
        <div
          style={{
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${COLORS.hitSuccess}`,
            borderRadius: 22,
            padding: '28px 32px',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          <div style={{ fontFamily: FONTS.heading, fontSize: 26, fontWeight: 800, color: COLORS.hitSuccess }}>
            ✓ Frequently Read Right After Write
          </div>

          {[
            { title: 'User Profiles', sub: 'User updates bio/avatar and immediately reloads page', delay: 267.06 },
            { title: 'App Configuration', sub: 'Admin changes setting and all requests must see it now', delay: 268.52 },
          ].map((item) => {
            const sp = springAtAbsSec(frame, fps, s0, item.delay, 13, 140);
            return (
              <div
                key={item.title}
                style={{
                  backgroundColor: COLORS.backgroundDeep,
                  border: `1.5px solid ${COLORS.borderSubtle}`,
                  borderRadius: 14,
                  padding: '18px 22px',
                  opacity: interpolate(sp, [0, 0.35], [0, 1], CLAMP),
                  transform: `translateY(${interpolate(sp, [0, 1], [24, 0], CLAMP)}px)`,
                }}
              >
                <div style={{ fontFamily: FONTS.heading, fontSize: 22, fontWeight: 800, color: COLORS.textPrimary }}>
                  • {item.title}
                </div>
                <div style={{ fontFamily: FONTS.body, fontSize: 17, color: COLORS.textSecondary, marginTop: 4 }}>
                  {item.sub}
                </div>
              </div>
            );
          })}
        </div>

        {/* Trade-Off Card */}
        <div
          style={{
            backgroundColor: '#291D0A',
            border: `2px solid ${COLORS.cacheNode}`,
            borderRadius: 22,
            padding: '24px 30px',
            opacity: tradeOffOpacity,
          }}
        >
          <div style={{ fontFamily: FONTS.heading, fontSize: 23, fontWeight: 800, color: COLORS.cacheNode }}>
            ⚠ Trade-Off: Higher Write Latency
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 19, color: COLORS.textPrimary, marginTop: 8, lineHeight: 1.45 }}>
            Every write hits both Cache and Database synchronously before returning to the caller.
          </div>
        </div>

        {/* Red Warning Badge (23s..29s) */}
        <div
          style={{
            backgroundColor: '#450A0A',
            border: `2.5px solid ${COLORS.missFailure}`,
            borderRadius: 18,
            padding: '20px 28px',
            fontFamily: FONTS.heading,
            fontSize: 22,
            fontWeight: 800,
            color: '#FECACA',
            opacity: interpolate(warnSpring, [0, 0.35], [0, 1], CLAMP),
            transform: `scale(${interpolate(warnSpring, [0, 1], [0.92, 1], CLAMP)})`,
          }}
        >
          ✗ Not ideal for extremely write-heavy workloads
        </div>
      </div>
    </AbsoluteFill>
  );
};
