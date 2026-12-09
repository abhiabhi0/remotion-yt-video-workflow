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
  absSecToLocalFrame,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(13);

export const Scene13: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // 351.8..363.8: Write bypasses Cache straight to DB; later read misses and populates Cache
  const bypassProg = interpolateAbs(frame, fps, s0, [351.8, 354.0], [0, 1]);
  const writeStartF = absSecToLocalFrame(353.3, s0, fps);
  const writeEndF = absSecToLocalFrame(358.8, s0, fps);
  const showWritePacket = frame >= writeStartF && frame < writeEndF;
  const writePacketT = showWritePacket ? (((frame - writeStartF) / fps) % 2.75) / 2.75 : 0;

  const showReadMiss = reachedAbsSec(frame, fps, s0, 359.1) && !reachedAbsSec(frame, fps, s0, 363.8);
  const readMissT = interpolateAbs(frame, fps, s0, [359.1, 363.4], [0, 1]);

  // 366.3..382.32: Memory meter enters (366.3s), shows pollution (372.7..380.4s) then Write-Around protection (380.4s+)
  const meterSpring = springAtAbsSec(frame, fps, s0, 366.3, 13, 140);
  const isPollutedPhase = reachedAbsSec(frame, fps, s0, 372.7) && !reachedAbsSec(frame, fps, s0, 380.4);
  const isProtectedPhase = reachedAbsSec(frame, fps, s0, 380.4);

  const coldFillCount = isPollutedPhase
    ? Math.floor(interpolateAbs(frame, fps, s0, [373.0, 379.8], [0, 7]))
    : 0;

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 5} accentColor={COLORS.appNode} />

      <SceneHeader
        badge="Strategy 5 • Write Pattern"
        badgeColor={COLORS.cacheNode}
        title="5. Write-Around Caching"
        subtitle="Writes go directly to the database, bypassing the cache to prevent cache pollution"
      />

      {/* Top Architecture Diagram */}
      <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Curved bypass write arrow arcing BELOW the Cache straight from App to DB */}
        <AnimatedArrow
          x1={460}
          y1={460}
          x2={1455}
          y2={460}
          cx={960}
          cy={650}
          color={COLORS.appNode}
          strokeWidth={4.5}
          progress={bypassProg}
          label="WRITE: App → Database (Bypass Cache)"
          labelOffsetY={26}
        />

        {/* Read path App -> Cache (populates on miss) */}
        <AnimatedArrow
          x1={470}
          y1={405}
          x2={815}
          y2={405}
          color={reachedAbsSec(frame, fps, s0, 359.1) ? COLORS.hitSuccess : COLORS.borderBright}
          strokeWidth={3}
          dashed
          dashSpeed={1.4}
          label="Read populates on miss"
          labelOffsetY={-22}
          bidirectional
        />

        {/* Animated Write Bypass Packet */}
        {showWritePacket && (
          <DataPacket
            x1={460}
            y1={460}
            x2={1455}
            y2={460}
            cx={960}
            cy={650}
            t={writePacketT}
            label="LOG / RECORD"
            color={COLORS.appNode}
          />
        )}

        {/* Later Read Packet populating Cache */}
        {showReadMiss && (
          <DataPacket
            x1={470}
            y1={405}
            x2={815}
            y2={405}
            t={readMissT}
            label="READ → CACHE"
            color={COLORS.hitSuccess}
          />
        )}

        <ArchNode
          x={330}
          y={420}
          width={270}
          height={142}
          kind="app"
          title="App Server"
          subtitle="Writes Direct to DB"
        />

        <ArchNode
          x={960}
          y={405}
          width={280}
          height={142}
          kind="cache"
          title="Redis Cache"
          subtitle={isProtectedPhase ? '100% Hot Keys Preserved' : 'Bypassed on Write'}
          status={isProtectedPhase ? 'FRESH' : undefined}
          highlight={isProtectedPhase}
        />

        <ArchNode
          x={1590}
          y={420}
          width={270}
          height={142}
          kind="db"
          title="Database"
          subtitle="Primary Write Target"
          highlight={showWritePacket}
        />
      </svg>

      {/* Bottom Cache Memory Meter Simulation (14s..31s) */}
      <div
        style={{
          position: 'absolute',
          bottom: 70,
          left: 140,
          right: 140,
          opacity: interpolate(meterSpring, [0, 0.35], [0, 1], CLAMP),
          transform: `translateY(${interpolate(meterSpring, [0, 1], [55, 0], CLAMP)}px)`,
          backgroundColor: COLORS.surfaceCard,
          border: `2.5px solid ${isProtectedPhase ? COLORS.hitSuccess : COLORS.missFailure}`,
          borderRadius: 22,
          padding: '26px 34px',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 800,
                color: isProtectedPhase ? COLORS.hitSuccess : COLORS.missFailure,
                backgroundColor: isProtectedPhase ? '#14532D' : '#7F1D1D',
                padding: '6px 14px',
                borderRadius: 999,
              }}
            >
              {isProtectedPhase ? '🛡 WRITE-AROUND ENABLED' : '⚠ WITHOUT WRITE-AROUND'}
            </span>
            <span style={{ fontFamily: FONTS.heading, fontSize: 24, fontWeight: 800, color: COLORS.textPrimary }}>
              {isProtectedPhase
                ? 'Prevents Cache Pollution & Hot Data Eviction'
                : 'Cold Write-Once Records Flood Cache & Evict Hot Keys'}
            </span>
          </div>
          <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: COLORS.textSecondary }}>
            CACHE MEMORY SLOTS (10/10)
          </span>
        </div>

        {/* 10 Memory Slots */}
        <div style={{ display: 'flex', gap: 12 }}>
          {Array.from({ length: 10 }).map((_, idx) => {
            const isCold = isPollutedPhase && idx < coldFillCount;
            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: 58,
                  borderRadius: 12,
                  backgroundColor: isCold ? '#1E293B' : '#291D0A',
                  border: `2px solid ${isCold ? COLORS.missFailure : COLORS.cacheNode}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  color: isCold ? '#FCA5A5' : '#FCD34D',
                }}
              >
                <span>{isCold ? 'COLD' : 'HOT 🔥'}</span>
                <span style={{ fontSize: 12, color: isCold ? '#E2E8F0' : '#FDE68A' }}>
                  {isCold ? `log:${idx + 1}` : `prod:${idx + 1}`}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
