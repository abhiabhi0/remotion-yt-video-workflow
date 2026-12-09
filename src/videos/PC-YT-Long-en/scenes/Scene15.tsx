import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  CLAMP,
  CanvasBackdrop,
  PillBadge,
  SceneHeader,
  brightTextForAccent,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(15);

const MATRIX_ROWS = [
  {
    workload: 'Read-Heavy + App Control',
    strategy: 'Cache-Aside',
    behavior: 'App checks cache, loads DB on miss',
    watchout: 'Cold start / TTL misses hit DB',
    color: COLORS.cyanAccent,
    startSec: 410.5,
    endSec: 418.0,
  },
  {
    workload: 'Consistent Cache-Managed Misses',
    strategy: 'Read-Through',
    behavior: 'Cache layer loads DB transparently',
    watchout: 'Needs cache library / loader infra',
    color: COLORS.appNode,
    startSec: 418.0,
    endSec: 423.85,
  },
  {
    workload: 'Freshness Right After Write',
    strategy: 'Write-Through',
    behavior: 'Sync write to Cache + DB together',
    watchout: 'Higher write latency on every write',
    color: COLORS.hitSuccess,
    startSec: 423.85,
    endSec: 429.86,
  },
  {
    workload: 'Extreme Write Throughput (Async OK)',
    strategy: 'Write-Behind',
    behavior: 'Instant cache ACK + async DB batch',
    watchout: 'Data loss risk if cache crashes',
    color: COLORS.cacheNode,
    startSec: 429.86,
    endSec: 436.05,
  },
  {
    workload: 'Write-Once, Rarely Read',
    strategy: 'Write-Around',
    behavior: 'Writes bypass cache straight to DB',
    watchout: 'Higher 1st-read latency on miss',
    color: COLORS.highlightAccent,
    startSec: 436.05,
    endSec: 442.98,
  },
];

const FACTORS = [
  { label: 'Read / Write Ratio', cueSec: 448.28 },
  { label: 'Consistency', cueSec: 449.3 },
  { label: 'Latency', cueSec: 450.8 },
  { label: 'Failure Handling', cueSec: 452.0 },
];

export const Scene15: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // 442.98..454.32: Table dims slightly; bold banner + 4 factor chips pop in on exact spoken words
  const summaryPhase = reachedAbsSec(frame, fps, s0, 442.98);
  const tableOpacity = interpolateAbs(frame, fps, s0, [442.98, 444.1], [1, 0.72]);
  const bannerSpring = springAtAbsSec(frame, fps, s0, 442.98, 13, 150);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 4} accentColor={COLORS.databaseNode} />

      <SceneHeader
        badge="Decision Matrix"
        badgeColor={COLORS.databaseNode}
        title="Which Caching Strategy Should You Choose?"
        subtitle="Map your workload characteristics directly to the right caching pattern"
      />

      {/* 5-Row Decision Matrix Table */}
      <div
        style={{
          position: 'absolute',
          top: 252,
          left: 72,
          right: 72,
          opacity: tableOpacity,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {/* Table Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.35fr 0.85fr 1.35fr 1.25fr',
            gap: 16,
            padding: '12px 26px',
            fontFamily: FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            color: COLORS.textSecondary,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}
        >
          <span>Workload Pattern</span>
          <span>Strategy</span>
          <span>How It Works</span>
          <span>Key Trade-Off</span>
        </div>

        {/* Rows */}
        {MATRIX_ROWS.map((row) => {
          const sp = springAtAbsSec(frame, fps, s0, row.startSec, 14, 150);
          const isSpotlight =
            !summaryPhase &&
            reachedAbsSec(frame, fps, s0, row.startSec) &&
            !reachedAbsSec(frame, fps, s0, row.endSec);

          return (
            <div
              key={row.strategy}
              style={{
                display: 'grid',
                gridTemplateColumns: '1.35fr 0.85fr 1.35fr 1.25fr',
                gap: 16,
                alignItems: 'center',
                backgroundColor: isSpotlight ? `${row.color}1C` : COLORS.surfaceCard,
                border: `2px solid ${isSpotlight ? row.color : COLORS.borderSubtle}`,
                borderRadius: 16,
                padding: '20px 26px',
                opacity: interpolate(sp, [0, 0.35], [0, 1], CLAMP),
                transform: `translateX(${interpolate(sp, [0, 1], [-45, 0], CLAMP)}px) scale(${isSpotlight ? 1.015 : 1})`,
              }}
            >
              <div style={{ fontFamily: FONTS.heading, fontSize: 22, fontWeight: 800, color: COLORS.textPrimary }}>
                {row.workload}
              </div>

              <div>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '7px 16px',
                    borderRadius: 999,
                    backgroundColor: `${row.color}26`,
                    border: `1.8px solid ${row.color}`,
                    color: brightTextForAccent(row.color),
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    fontWeight: 800,
                  }}
                >
                  {row.strategy}
                </span>
              </div>

              <div style={{ fontFamily: FONTS.body, fontSize: 19, color: COLORS.textPrimary }}>
                {row.behavior}
              </div>

              <div style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.textSecondary }}>
                {row.watchout}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom 'No Universally Best Strategy' Banner + 4 Decision Factor Chips (39..50s) */}
      <div
        style={{
          position: 'absolute',
          bottom: 56,
          left: 72,
          right: 72,
          opacity: interpolate(bannerSpring, [0, 0.35], [0, 1], CLAMP),
          transform: `translateY(${interpolate(bannerSpring, [0, 1], [45, 0], CLAMP)}px)`,
          backgroundColor: COLORS.backgroundDeep,
          border: `2.5px solid ${COLORS.databaseNode}`,
          borderRadius: 20,
          padding: '22px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        <div style={{ fontFamily: FONTS.heading, fontSize: 25, fontWeight: 900, color: COLORS.textPrimary }}>
          No Universally Best Strategy — Depends On:
        </div>

        <div style={{ display: 'flex', gap: 14 }}>
          {FACTORS.map((f) => {
            const fsp = springAtAbsSec(frame, fps, s0, f.cueSec, 12, 160);
            return (
              <PillBadge
                key={f.label}
                text={f.label}
                color={COLORS.databaseNode}
                opacity={interpolate(fsp, [0, 0.35], [0, 1], CLAMP)}
                scale={interpolate(fsp, [0, 1], [0.8, 1], CLAMP)}
              />
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
