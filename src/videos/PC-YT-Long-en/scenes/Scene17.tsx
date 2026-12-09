import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  CLAMP,
  CanvasBackdrop,
  MetricCard,
  SceneHeader,
  brightTextForAccent,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(17);

const STRATEGY_PILLS = [
  { name: 'Cache-Aside', tag: 'Read-heavy + app control', color: COLORS.cyanAccent, startSec: 534.48, endSec: 543.3 },
  { name: 'Read-Through', tag: 'Cache-managed loader', color: COLORS.appNode, startSec: 543.3, endSec: 547.84 },
  { name: 'Write-Through', tag: 'Sync freshness', color: COLORS.hitSuccess, startSec: 547.84, endSec: 552.84 },
  { name: 'Write-Behind', tag: 'Async high write volume', color: COLORS.cacheNode, startSec: 552.84, endSec: 559.9 },
  { name: 'Write-Around', tag: 'Avoid cache pollution', color: COLORS.highlightAccent, startSec: 559.9, endSec: 567.12 },
];

const LIFECYCLE_PILLARS = [
  { label: 'Invalidation Strategy', icon: 'DEL', color: COLORS.missFailure, delay: 569.96 },
  { label: 'TTL & Expiration', icon: 'TTL', color: COLORS.cacheNode, delay: 572.56 },
  { label: 'Cache Failure Fallback', icon: 'SAFE', color: COLORS.hitSuccess, delay: 573.88 },
];

export const Scene17: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // Tier 1: 521.13..567.12 (recap pills 534.48..566.68)
  // Tier 2: 567.12..575.68
  // Tier 3: 575.68..590.16 + STRONG HIRE SIGNAL stamp at 584.42s
  const tier1Active = !reachedAbsSec(frame, fps, s0, 567.12);
  const tier2Active = reachedAbsSec(frame, fps, s0, 567.12) && !reachedAbsSec(frame, fps, s0, 575.68);
  const tier3Active = reachedAbsSec(frame, fps, s0, 575.68);
  const stampVisible = reachedAbsSec(frame, fps, s0, 584.42);

  const tier2Spring = springAtAbsSec(frame, fps, s0, 567.12, 13, 140);
  const tier3Spring = springAtAbsSec(frame, fps, s0, 575.68, 13, 140);
  const stampSpring = springAtAbsSec(frame, fps, s0, 584.42, 10, 210);
  const sparkDraw = interpolateAbs(frame, fps, s0, [576.8, 583.5], [0.15, 1]);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 4} accentColor={COLORS.hitSuccess} />

      <SceneHeader
        badge="Interview Framework"
        badgeColor={COLORS.hitSuccess}
        title="The Complete Interview Answer Framework"
        subtitle="Structure your system design answer like a senior backend engineer"
      />

      {/* Strong Hire Signal Stamp (top right at 584.42s) */}
      {stampVisible && (
        <div
          style={{
            position: 'absolute',
            top: 108,
            right: 72,
            transform: `scale(${interpolate(stampSpring, [0, 1], [1.8, 1], CLAMP)}) rotate(-4deg)`,
            opacity: interpolate(stampSpring, [0, 0.3], [0, 1], CLAMP),
            backgroundColor: '#052E16',
            border: `3px solid ${COLORS.hitSuccess}`,
            color: '#86EFAC',
            fontFamily: FONTS.mono,
            fontSize: 20,
            fontWeight: 900,
            padding: '10px 22px',
            borderRadius: 12,
            letterSpacing: '0.08em',
            zIndex: 20,
          }}
        >
          ★ STRONG HIRE SIGNAL
        </div>
      )}

      {/* 3-Tier Vertical Scorecard */}
      <div
        style={{
          position: 'absolute',
          top: 244,
          left: 72,
          right: 72,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        {/* TIER 1: Match Strategy to Workload */}
        <div
          style={{
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${tier1Active ? COLORS.cyanAccent : COLORS.borderSubtle}`,
            borderRadius: 20,
            padding: '22px 30px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                backgroundColor: COLORS.cyanAccent,
                color: COLORS.backgroundDeep,
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              1
            </span>
            <span style={{ fontFamily: FONTS.heading, fontSize: 26, fontWeight: 800, color: COLORS.textPrimary }}>
              Match Strategy to Workload
            </span>
          </div>

          <div style={{ display: 'flex', gap: 14 }}>
            {STRATEGY_PILLS.map((p) => {
              const lit = reachedAbsSec(frame, fps, s0, p.startSec);
              const isCurrent =
                reachedAbsSec(frame, fps, s0, p.startSec) &&
                !reachedAbsSec(frame, fps, s0, p.endSec);
              return (
                <div
                  key={p.name}
                  style={{
                    flex: 1,
                    backgroundColor: isCurrent ? `${p.color}28` : lit ? `${p.color}14` : COLORS.backgroundDeep,
                    border: `2px solid ${isCurrent ? p.color : lit ? `${p.color}88` : COLORS.borderSubtle}`,
                    borderRadius: 14,
                    padding: '14px 16px',
                    transform: `scale(${isCurrent ? 1.04 : 1})`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      color: lit ? brightTextForAccent(p.color) : COLORS.textSecondary,
                    }}
                  >
                    {lit ? '✓ ' : '○ '}
                    {p.name}
                  </div>
                  <div style={{ fontFamily: FONTS.body, fontSize: 14, color: COLORS.textSecondary, marginTop: 4 }}>
                    {p.tag}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* TIER 2: Define Lifecycle (Invalidation + TTL + Failure Handling) */}
        <div
          style={{
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${tier2Active ? COLORS.cacheNode : COLORS.borderSubtle}`,
            borderRadius: 20,
            padding: '22px 30px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            opacity: interpolate(tier2Spring, [0, 0.35], [0, 1], CLAMP),
            transform: `translateY(${interpolate(tier2Spring, [0, 1], [35, 0], CLAMP)}px)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                backgroundColor: COLORS.cacheNode,
                color: COLORS.backgroundDeep,
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              2
            </span>
            <span style={{ fontFamily: FONTS.heading, fontSize: 26, fontWeight: 800, color: COLORS.textPrimary }}>
              Define Cache Lifecycle: Invalidation + TTL + Failure Handling
            </span>
          </div>

          <div style={{ display: 'flex', gap: 20 }}>
            {LIFECYCLE_PILLARS.map((lp) => {
              const checked = reachedAbsSec(frame, fps, s0, lp.delay);
              return (
                <div
                  key={lp.label}
                  style={{
                    flex: 1,
                    backgroundColor: checked ? '#291D0A' : COLORS.backgroundDeep,
                    border: `2px solid ${checked ? COLORS.cacheNode : COLORS.borderSubtle}`,
                    borderRadius: 14,
                    padding: '16px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span
                      style={{
                        padding: '4px 10px',
                        borderRadius: 8,
                        backgroundColor: `${lp.color}24`,
                        border: `1px solid ${lp.color}`,
                        color: brightTextForAccent(lp.color),
                        fontFamily: FONTS.mono,
                        fontSize: 13,
                        fontWeight: 900,
                      }}
                    >
                      {lp.icon}
                    </span>
                    <span style={{ fontFamily: FONTS.heading, fontSize: 20, fontWeight: 700, color: COLORS.textPrimary }}>
                      {lp.label}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 18,
                      fontWeight: 900,
                      color: checked ? COLORS.hitSuccess : COLORS.textSecondary,
                    }}
                  >
                    {checked ? '✓' : '…'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* TIER 3: Mini Grafana-Style Production Monitoring Dashboard */}
        <div
          style={{
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${tier3Active ? COLORS.hitSuccess : COLORS.borderSubtle}`,
            borderRadius: 20,
            padding: '22px 30px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            opacity: interpolate(tier3Spring, [0, 0.35], [0, 1], CLAMP),
            transform: `translateY(${interpolate(tier3Spring, [0, 1], [40, 0], CLAMP)}px)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  backgroundColor: COLORS.hitSuccess,
                  color: COLORS.backgroundDeep,
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                3
              </span>
              <span style={{ fontFamily: FONTS.heading, fontSize: 26, fontWeight: 800, color: COLORS.textPrimary }}>
                Monitor in Production
              </span>
            </div>
            <span style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.hitSuccess, fontWeight: 700 }}>
              ● LIVE TELEMETRY
            </span>
          </div>

          <div style={{ display: 'flex', gap: 20, justifyContent: 'space-between' }}>
            <MetricCard
              title="Cache Hit Ratio"
              value="96.4%"
              delta="Healthy"
              accentColor={COLORS.hitSuccess}
              sparkline={[88, 90, 92, 94, 95, 96, 96, 97]}
              drawProgress={sparkDraw}
              width={410}
            />
            <MetricCard
              title="Cache p99 Latency"
              value="1.2 ms"
              delta="Fast"
              accentColor={COLORS.cyanAccent}
              sparkline={[24, 18, 16, 15, 14, 13, 12, 12]}
              drawProgress={sparkDraw}
              width={410}
            />
            <MetricCard
              title="Database CPU"
              value="21%"
              delta="Shielded"
              accentColor={COLORS.appNode}
              sparkline={[45, 38, 30, 26, 24, 22, 21, 21]}
              drawProgress={sparkDraw}
              width={410}
            />
            <MetricCard
              title="Eviction Rate"
              value="12 /s"
              delta="Watch Memory"
              accentColor={COLORS.cacheNode}
              sparkline={[8, 10, 14, 18, 15, 12, 11, 12]}
              drawProgress={sparkDraw}
              width={410}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
