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

const SCENE = getSceneByNumber(14);

const USE_CASES = [
  {
    title: 'Logging Systems',
    desc: 'High-volume audit & application logs written once, rarely queried',
    icon: 'LOG',
    color: COLORS.appNode,
    cueSec: 389.48,
  },
  {
    title: 'Historical Records',
    desc: 'Archived orders, compliance snapshots, cold ledger history',
    icon: 'ARC',
    color: COLORS.cyanAccent,
    cueSec: 390.78,
  },
  {
    title: 'Data Ingestion',
    desc: 'Bulk ETL pipelines & event streams imported into storage',
    icon: 'ETL',
    color: COLORS.databaseNode,
    cueSec: 392.3,
  },
];

export const Scene14: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // 394.26..403.31: Trade-off balance scale enters ('The trade-off') and tilts toward 'Cache Efficiency' (398.96..402.5)
  const scaleSpring = springAtAbsSec(frame, fps, s0, 394.26, 12, 130);
  const tiltDeg = interpolateAbs(frame, fps, s0, [398.96, 402.5], [0, 11]);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 5} accentColor={COLORS.databaseNode} />

      <SceneHeader
        badge="Strategy 5 • Write-Around"
        badgeColor={COLORS.cacheNode}
        title="When to Use Write-Around & The Deliberate Trade-Off"
        subtitle="Protect precious RAM for genuinely hot data"
      />

      {/* Top Row: 3 Use-Case Tiles (0..12s) */}
      <div
        style={{
          position: 'absolute',
          top: 265,
          left: 72,
          right: 72,
          display: 'flex',
          gap: 30,
        }}
      >
        {USE_CASES.map((uc) => {
          const sp = springAtAbsSec(frame, fps, s0, uc.cueSec, 12, 150);
          return (
            <div
              key={uc.title}
              style={{
                flex: 1,
                backgroundColor: COLORS.surfaceCard,
                border: `2px solid ${uc.color}`,
                borderRadius: 20,
                padding: '28px 30px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                opacity: interpolate(sp, [0, 0.35], [0, 1], CLAMP),
                transform: `translateY(${interpolate(sp, [0, 1], [45, 0], CLAMP)}px)`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 14,
                    backgroundColor: `${uc.color}22`,
                    border: `1.5px solid ${uc.color}`,
                    color: uc.color,
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {uc.icon}
                </span>
                <span style={{ fontFamily: FONTS.heading, fontSize: 26, fontWeight: 800, color: COLORS.textPrimary }}>
                  {uc.title}
                </span>
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 19, color: COLORS.textSecondary, lineHeight: 1.45 }}>
                {uc.desc}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Row: Animated Trade-Off Balance Scale (12.8s..22s) */}
      <div
        style={{
          position: 'absolute',
          bottom: 72,
          left: 140,
          right: 140,
          height: 360,
          backgroundColor: COLORS.surfaceCard,
          border: `2px solid ${COLORS.borderBright}`,
          borderRadius: 24,
          opacity: interpolate(scaleSpring, [0, 0.35], [0, 1], CLAMP),
          transform: `translateY(${interpolate(scaleSpring, [0, 1], [50, 0], CLAMP)}px)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '26px 40px',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ fontFamily: FONTS.heading, fontSize: 26, fontWeight: 800, color: COLORS.textPrimary }}>
          Deliberate Trade-Off:{' '}
          <span style={{ color: COLORS.cacheNode }}>Sacrifice 1st-Read Latency</span> →{' '}
          <span style={{ color: COLORS.hitSuccess }}>Preserve Cache Efficiency</span>
        </div>

        <svg width="1100" height="230" viewBox="0 0 1100 230">
          {/* Fulcrum triangle */}
          <polygon points="550,150 515,212 585,212" fill={COLORS.surfaceElevated} stroke={COLORS.borderBright} strokeWidth="3" />
          <circle cx="550" cy="142" r="11" fill={COLORS.highlightAccent} />

          {/* Tilting beam */}
          <g transform={`translate(550, 142) rotate(${tiltDeg})`}>
            <rect x="-360" y="-6" width="720" height="12" rx="6" fill={COLORS.borderBright} />

            {/* Left pan: 1st Read = DB Query (higher) */}
            <g transform="translate(-310, -48)">
              <rect
                x="-145"
                y="-34"
                width="290"
                height="68"
                rx="14"
                fill="#291D0A"
                stroke={COLORS.cacheNode}
                strokeWidth="2.5"
              />
              <text x="0" y="-4" textAnchor="middle" fill={COLORS.cacheNode} fontFamily={FONTS.mono} fontSize="18" fontWeight="800">
                1st Read = DB Query
              </text>
              <text x="0" y="20" textAnchor="middle" fill="#FDE68A" fontFamily={FONTS.body} fontSize="14">
                Acceptable cold-miss cost
              </text>
            </g>

            {/* Right pan: Cache Efficiency (heavier / prioritized) */}
            <g transform="translate(310, -48)">
              <rect
                x="-155"
                y="-34"
                width="310"
                height="68"
                rx="14"
                fill="#052E16"
                stroke={COLORS.hitSuccess}
                strokeWidth="3"
              />
              <text x="0" y="-4" textAnchor="middle" fill={COLORS.hitSuccess} fontFamily={FONTS.mono} fontSize="18" fontWeight="800">
                ★ Cache Efficiency
              </text>
              <text x="0" y="20" textAnchor="middle" fill="#BBF7D0" fontFamily={FONTS.body} fontSize="14">
                Zero pollution • Higher hit ratio
              </text>
            </g>
          </g>
        </svg>
      </div>
    </AbsoluteFill>
  );
};
