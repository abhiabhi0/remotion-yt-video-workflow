import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  AnimatedArrow,
  ArchNode,
  CLAMP,
  CanvasBackdrop,
  DataPacket,
  SceneHeader,
  TTLCountdown,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(6);

const USE_CASES = [
  { title: 'Product Details', desc: 'High read-to-write catalog pages', glyph: 'PG', color: COLORS.cyanAccent, cueSec: 140.38 },
  { title: 'User Profiles', desc: 'Frequently viewed account info', glyph: 'ID', color: COLORS.appNode, cueSec: 141.38 },
  { title: 'Config Data', desc: 'Feature flags & app settings', glyph: '{}', color: COLORS.cacheNode, cueSec: 142.44 },
  { title: 'Metadata', desc: 'Tags, categories, lookup tables', glyph: '#', color: COLORS.hitSuccess, cueSec: 143.48 },
];

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // 02:28.94 abs: Limitation card slides up; TTL hits 00:00 at 02:35.1 ('expires') and falls through to DB
  const ttlRatio = interpolateAbs(frame, fps, s0, [150.0, 155.1], [1, 0]);
  const ttlExpired = reachedAbsSec(frame, fps, s0, 155.1);
  const showFallbackPacket = ttlExpired && !reachedAbsSec(frame, fps, s0, 158.4);
  const fallbackT = interpolateAbs(frame, fps, s0, [156.0, 158.2], [0, 1]);

  const limitSpring = springAtAbsSec(frame, fps, s0, 148.94, 13, 140);
  const summarySpring = springAtAbsSec(frame, fps, s0, 158.52, 13, 150);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 5} accentColor={COLORS.hitSuccess} />

      <SceneHeader
        badge="Strategy 1 • Cache-Aside"
        badgeColor={COLORS.cyanAccent}
        title="When to Use Cache-Aside & Its Limitation"
        subtitle="The default workhorse for read-heavy backend systems"
      />

      {/* Left Mini-Diagram Panel with TTL Expiry Fallthrough */}
      <div
        style={{
          position: 'absolute',
          top: 255,
          left: 72,
          width: 780,
          height: 640,
          backgroundColor: COLORS.surfaceCard,
          border: `1.5px solid ${COLORS.borderSubtle}`,
          borderRadius: 22,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '18px 26px',
            borderBottom: `1px solid ${COLORS.borderSubtle}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 700, color: COLORS.textSecondary }}>
            CACHE-ASIDE LIFECYCLE
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 14,
              fontWeight: 700,
              color: ttlExpired ? COLORS.missFailure : COLORS.hitSuccess,
            }}
          >
            {ttlExpired ? 'TTL EXPIRED → DB HIT' : 'HOT IN REDIS'}
          </span>
        </div>

        <svg width="780" height="580" style={{ position: 'absolute', top: 60, left: 0 }}>
          {/* App -> Redis */}
          <AnimatedArrow
            x1={245}
            y1={230}
            x2={455}
            y2={145}
            color={ttlExpired ? COLORS.missFailure : COLORS.hitSuccess}
            strokeWidth={3.5}
            label={ttlExpired ? 'MISS' : 'HIT'}
            labelOffsetY={-20}
          />

          {/* App -> DB fallback */}
          <AnimatedArrow
            x1={245}
            y1={295}
            x2={455}
            y2={425}
            color={ttlExpired ? COLORS.databaseNode : COLORS.borderSubtle}
            strokeWidth={ttlExpired ? 4 : 2.5}
            dashed={!ttlExpired}
            label="DB Fallback Query"
            labelOffsetY={24}
          />

          {/* Falling-through packet after TTL expiry */}
          {showFallbackPacket && (
            <DataPacket
              x1={245}
              y1={295}
              x2={455}
              y2={425}
              t={fallbackT}
              label="SELECT"
              color={COLORS.cacheNode}
            />
          )}

          <ArchNode
            x={145}
            y={265}
            width={205}
            height={128}
            kind="app"
            title="App"
            subtitle="Service"
          />

          <ArchNode
            x={585}
            y={135}
            width={255}
            height={132}
            kind="cache"
            title="Redis"
            subtitle={ttlExpired ? '(empty / evicted)' : 'product:101'}
            status={ttlExpired ? 'MISS' : 'HIT'}
          />

          <ArchNode
            x={585}
            y={435}
            width={255}
            height={132}
            kind="db"
            title="Database"
            subtitle="Source of Truth"
            highlight={ttlExpired}
          />

          {/* Animated TTL Countdown Clock attached to Redis */}
          <TTLCountdown
            x={420}
            y={265}
            radius={46}
            remainingRatio={ttlRatio}
            totalSeconds={300}
            label="TTL"
          />
        </svg>
      </div>

      {/* Right Panel: Best For (Green) + Limitation (Amber) */}
      <div
        style={{
          position: 'absolute',
          top: 255,
          left: 888,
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
            padding: '26px 30px',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              fontFamily: FONTS.heading,
              fontSize: 26,
              fontWeight: 800,
              color: COLORS.hitSuccess,
            }}
          >
            <span>✓</span>
            <span>Best For: Read-Heavy Workloads</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {USE_CASES.map((uc) => {
              const sp = springAtAbsSec(frame, fps, s0, uc.cueSec, 13, 150);
              return (
                <div
                  key={uc.title}
                  style={{
                    backgroundColor: COLORS.backgroundDeep,
                    border: `1.5px solid ${COLORS.borderSubtle}`,
                    borderRadius: 14,
                    padding: '16px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    opacity: interpolate(sp, [0, 0.35], [0, 1], CLAMP),
                    transform: `translateY(${interpolate(sp, [0, 1], [24, 0], CLAMP)}px)`,
                  }}
                >
                  <span
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      backgroundColor: `${uc.color}22`,
                      border: `1.5px solid ${uc.color}`,
                      color: uc.color,
                      fontFamily: FONTS.mono,
                      fontSize: 18,
                      fontWeight: 900,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {uc.glyph}
                  </span>
                  <div>
                    <div
                      style={{
                        fontFamily: FONTS.heading,
                        fontSize: 20,
                        fontWeight: 700,
                        color: COLORS.textPrimary,
                      }}
                    >
                      {uc.title}
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.body,
                        fontSize: 14,
                        color: COLORS.textSecondary,
                      }}
                    >
                      {uc.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Limitation Card (slides up at 15s) */}
        <div
          style={{
            backgroundColor: '#291D0A',
            border: `2px solid ${COLORS.cacheNode}`,
            borderRadius: 22,
            padding: '26px 30px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            opacity: interpolate(limitSpring, [0, 0.35], [0, 1], CLAMP),
            transform: `translateY(${interpolate(limitSpring, [0, 1], [40, 0], CLAMP)}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 24,
              fontWeight: 800,
              color: COLORS.cacheNode,
            }}
          >
            ⚠ Limitation: Cold Start &amp; Post-Expiry Misses
          </div>
          <div
            style={{
              fontFamily: FONTS.body,
              fontSize: 20,
              color: COLORS.textPrimary,
              lineHeight: 1.45,
            }}
          >
            The very first request for a key—and every request right after TTL expiration—still hits the database directly.
          </div>
        </div>
      </div>

      {/* Bottom Summary Pill (26s..31s) */}
      <div
        style={{
          position: 'absolute',
          bottom: 58,
          left: 72,
          right: 72,
          display: 'flex',
          justifyContent: 'center',
          opacity: interpolate(summarySpring, [0, 0.4], [0, 1], CLAMP),
          transform: `translateY(${interpolate(summarySpring, [0, 1], [30, 0], CLAMP)}px)`,
        }}
      >
        <div
          style={{
            backgroundColor: COLORS.surfaceElevated,
            border: `2px solid ${COLORS.cyanAccent}`,
            borderRadius: 999,
            padding: '14px 36px',
            fontFamily: FONTS.heading,
            fontSize: 24,
            fontWeight: 800,
            color: COLORS.textPrimary,
          }}
        >
          Simple &amp; Flexible — Doesn&apos;t eliminate DB reads
        </div>
      </div>
    </AbsoluteFill>
  );
};
