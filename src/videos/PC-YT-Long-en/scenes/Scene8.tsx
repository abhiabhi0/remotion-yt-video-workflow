import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  AnimatedArrow,
  ArchNode,
  CLAMP,
  CanvasBackdrop,
  SceneHeader,
  interpolateAbs,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(8);

export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // 202.5..215.8: Multi-service diagram builds; boilerplate code lines strike through & collapse
  const svcDraw = interpolateAbs(frame, fps, s0, [203.0, 205.5], [0, 1]);
  const strikeProg = interpolateAbs(frame, fps, s0, [209.0, 211.2], [0, 1]);
  const afterSpring = springAtAbsSec(frame, fps, s0, 211.82, 13, 150);

  // 216.26..224.79: Amber infrastructure caveat card slides in
  const caveatSpring = springAtAbsSec(frame, fps, s0, 216.26, 12, 140);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 5} accentColor={COLORS.cacheNode} />

      <SceneHeader
        badge="Strategy 2 • Read-Through"
        badgeColor={COLORS.cyanAccent}
        title="When to Use Read-Through & The Caveat"
        subtitle="Uniform caching across microservices with cleaner application code"
      />

      {/* Left Panel: Multi-Service -> Unified Cache -> DB */}
      <div
        style={{
          position: 'absolute',
          top: 255,
          left: 72,
          width: 960,
          height: 690,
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
            fontFamily: FONTS.mono,
            fontSize: 15,
            fontWeight: 700,
            color: COLORS.cyanAccent,
          }}
        >
          ✓ CONSISTENT LOADING ACROSS MULTIPLE SERVICES
        </div>

        <svg width="960" height="630" style={{ position: 'absolute', top: 60, left: 0 }}>
          {/* Service A, B, C -> Unified Cache */}
          <AnimatedArrow x1={260} y1={135} x2={425} y2={280} color={COLORS.cyanAccent} strokeWidth={3.2} progress={svcDraw} />
          <AnimatedArrow x1={260} y1={315} x2={425} y2={315} color={COLORS.cyanAccent} strokeWidth={3.2} progress={svcDraw} />
          <AnimatedArrow x1={260} y1={495} x2={425} y2={350} color={COLORS.cyanAccent} strokeWidth={3.2} progress={svcDraw} />

          {/* Unified Cache -> DB */}
          <AnimatedArrow
            x1={665}
            y1={315}
            x2={745}
            y2={315}
            color={COLORS.databaseNode}
            strokeWidth={3.8}
            progress={svcDraw}
          />

          <ArchNode x={145} y={135} width={220} height={110} kind="service" title="Service A" subtitle="Orders" drawProgress={svcDraw} />
          <ArchNode x={145} y={315} width={220} height={110} kind="service" title="Service B" subtitle="Catalog" drawProgress={svcDraw} />
          <ArchNode x={145} y={495} width={220} height={110} kind="service" title="Service C" subtitle="Search" drawProgress={svcDraw} />

          <ArchNode
            x={545}
            y={315}
            width={240}
            height={160}
            kind="cache"
            title="Unified Cache"
            subtitle="Read-Through"
            highlight
            drawProgress={svcDraw}
          />

          <ArchNode x={845} y={315} width={190} height={135} kind="db" title="DB" subtitle="Shared" drawProgress={svcDraw} />
        </svg>
      </div>

      {/* Right Column: Code Cleanup + Redis Caveat */}
      <div
        style={{
          position: 'absolute',
          top: 255,
          left: 1068,
          right: 72,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        {/* Code Cleanup Visual */}
        <div
          style={{
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${COLORS.hitSuccess}`,
            borderRadius: 22,
            padding: '24px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ fontFamily: FONTS.heading, fontSize: 23, fontWeight: 800, color: COLORS.hitSuccess }}>
            ✓ Cleaner Application Code
          </div>

          {/* Boilerplate block getting struck through */}
          <div
            style={{
              backgroundColor: COLORS.backgroundDeep,
              borderRadius: 14,
              padding: '16px 20px',
              fontFamily: FONTS.mono,
              fontSize: 16,
              lineHeight: 1.65,
              color: COLORS.textSecondary,
              position: 'relative',
              opacity: interpolate(strikeProg, [0, 1], [1, 0.72], CLAMP),
            }}
          >
            <div>val, err := redis.Get(ctx, key)</div>
            <div>if err == redis.Nil {'{'}</div>
            <div style={{ paddingLeft: 20 }}>val = db.Query(key)</div>
            <div style={{ paddingLeft: 20 }}>redis.Set(ctx, key, val, ttl)</div>
            <div>{'}'}</div>
            {/* Red strike line */}
            {strikeProg > 0.05 && (
              <div
                style={{
                  position: 'absolute',
                  left: 16,
                  top: '50%',
                  width: `${strikeProg * 92}%`,
                  height: 3,
                  backgroundColor: COLORS.missFailure,
                }}
              />
            )}
          </div>

          {/* Clean single-line call */}
          <div
            style={{
              backgroundColor: '#052E16',
              border: `2px solid ${COLORS.hitSuccess}`,
              borderRadius: 14,
              padding: '16px 20px',
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              color: '#86EFAC',
              opacity: interpolate(afterSpring, [0, 0.4], [0, 1], CLAMP),
              transform: `translateY(${interpolate(afterSpring, [0, 1], [20, 0], CLAMP)}px)`,
            }}
          >
            val := cache.Get(ctx, key) // miss handled!
          </div>
        </div>

        {/* Amber Infrastructure Caveat Card (14s..23s) */}
        <div
          style={{
            backgroundColor: '#291D0A',
            border: `2.5px solid ${COLORS.cacheNode}`,
            borderRadius: 22,
            padding: '26px 28px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 20,
            opacity: interpolate(caveatSpring, [0, 0.35], [0, 1], CLAMP),
            transform: `translateX(${interpolate(caveatSpring, [0, 1], [70, 0], CLAMP)}px)`,
          }}
        >
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 14,
              backgroundColor: `${COLORS.cacheNode}24`,
              border: `2px solid ${COLORS.cacheNode}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              flexShrink: 0,
            }}
          >
            🔧
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontFamily: FONTS.heading, fontSize: 23, fontWeight: 800, color: COLORS.cacheNode }}>
              ⚠ Infrastructure / Library Support Required
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 19, color: COLORS.textPrimary, lineHeight: 1.45 }}>
              Not built-in by default in standard Redis setups—requires a caching library (e.g., Caffeine, Ehcache) or a custom proxy/loader layer.
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
