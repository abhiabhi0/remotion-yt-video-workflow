import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  AnimatedArrow,
  ArchNode,
  CLAMP,
  CanvasBackdrop,
  DataPacket,
  PillBadge,
  SceneHeader,
  absSecToLocalFrame,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(11);
const SAFEGUARDS = [
  { label: 'Durability', cueSec: 326.64 },
  { label: 'Retries', cueSec: 327.82 },
  { label: 'Persistence', cueSec: 328.32 },
  { label: 'Recovery', cueSec: 329.12 },
];

export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // 295.8..300.5: Fast App <-> Cache loop + dashed async arrow to DB
  // 309.5..319.8: Batch queue groups updates and glides asynchronously to DB
  // 319.9..330.17: Red Cache Crash at 319.90s ('cache fails'), DATA LOST at 322.88s, 4 durability pills at 326.64..329.12s

  const asyncArrowProg = interpolateAbs(frame, fps, s0, [297.5, 300.5], [0, 1]);
  const isCrashPhase = reachedAbsSec(frame, fps, s0, 319.9);
  const crashStartF = absSecToLocalFrame(319.9, s0, fps);
  const crashFlash = isCrashPhase
    ? 0.65 + 0.35 * Math.sin(((frame - crashStartF) / fps) * 18)
    : 0;

  // Fast App <-> Cache write stream from 295.8s before crash
  const fastStartF = absSecToLocalFrame(295.8, s0, fps);
  const showFastWrite = !isCrashPhase && frame >= fastStartF;
  const fastLoop = showFastWrite ? (((frame - fastStartF) / fps) * 1.15) % 1 : 0;
  const fastOut = fastLoop < 0.5;
  const fastT = fastOut ? fastLoop * 2 : (fastLoop - 0.5) * 2;

  // Async batch flush packet (309.5..319.9s)
  const batchStartF = absSecToLocalFrame(309.5, s0, fps);
  const showBatch = !isCrashPhase && frame >= batchStartF;
  const batchCycle = showBatch ? (((frame - batchStartF) / fps) % 4.2) / 4.2 : 0;

  const dataLostReached = reachedAbsSec(frame, fps, s0, 322.88);
  const crashSpring = springAtAbsSec(frame, fps, s0, 322.88, 10, 220);
  const highlightCache = !isCrashPhase && reachedAbsSec(frame, fps, s0, 309.5);
  const dbFresh = !isCrashPhase && reachedAbsSec(frame, fps, s0, 313.5);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 6} accentColor={isCrashPhase ? COLORS.missFailure : COLORS.cacheNode} />

      <SceneHeader
        badge="Strategy 4 • Write Pattern"
        badgeColor={COLORS.cacheNode}
        title="4. Write-Behind (Write-Back)"
        subtitle="Instant ACK from cache, asynchronous batched flush to the database"
      />

      <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Fast App <-> Cache loop */}
        <AnimatedArrow
          x1={470}
          y1={470}
          x2={795}
          y2={470}
          color={COLORS.hitSuccess}
          strokeWidth={4.5}
          stepNumber={1}
          label="Instant Update + ACK (~1ms)"
          labelOffsetY={-28}
          bidirectional
        />

        {/* Dashed Async Batch Arrow: Cache -> DB */}
        <AnimatedArrow
          x1={1105}
          y1={470}
          x2={1450}
          y2={470}
          color={isCrashPhase ? COLORS.missFailure : COLORS.cacheNode}
          strokeWidth={4}
          progress={asyncArrowProg}
          dashed
          dashSpeed={isCrashPhase ? 0 : 2.5}
          stepNumber={2}
          label="Async Batch Flush"
          labelOffsetY={-28}
        />

        {/* Rapid App <-> Cache packets before crash */}
        {showFastWrite && (
          <DataPacket
            x1={fastOut ? 470 : 795}
            y1={470}
            x2={fastOut ? 795 : 470}
            y2={470}
            t={fastT}
            label={fastOut ? 'WRITE' : 'ACK ✓'}
            color={fastOut ? COLORS.appNode : COLORS.hitSuccess}
          />
        )}

        {/* Batch Packet gliding asynchronously to DB */}
        {showBatch && (
          <DataPacket
            x1={1105}
            y1={470}
            x2={1450}
            y2={470}
            t={batchCycle}
            label="BATCH [x10]"
            color={COLORS.cacheNode}
          />
        )}

        {/* Buffer Queue Visual under Cache -> DB arrow */}
        <g transform="translate(1275, 575)">
          <rect
            x={-135}
            y={-34}
            width={270}
            height={68}
            rx={14}
            fill={isCrashPhase ? '#450A0A' : COLORS.surfaceCard}
            stroke={isCrashPhase ? COLORS.missFailure : COLORS.cacheNode}
            strokeWidth={2}
          />
          <text
            x={0}
            y={-12}
            textAnchor="middle"
            fill={isCrashPhase ? '#FCA5A5' : COLORS.textSecondary}
            fontFamily={FONTS.mono}
            fontSize={12}
            fontWeight={700}
          >
            {isCrashPhase ? 'UNFLUSHED BUFFER LOST!' : 'ASYNC WRITE BUFFER'}
          </text>
          {[0, 1, 2, 3, 4].map((i) => {
            const shatterY = dataLostReached ? interpolateAbs(frame, fps, s0, [322.88, 324.8], [0, 26 + i * 7]) : 0;
            const shatterOp = dataLostReached ? interpolateAbs(frame, fps, s0, [322.88, 324.8], [1, 0.15]) : 1;
            return (
              <rect
                key={i}
                x={-105 + i * 44}
                y={2 + shatterY}
                width={34}
                height={18}
                rx={4}
                fill={isCrashPhase ? COLORS.missFailure : COLORS.cacheNode}
                opacity={shatterOp}
              />
            );
          })}
        </g>

        {/* Nodes */}
        <ArchNode
          x={330}
          y={470}
          width={275}
          height={148}
          kind="app"
          title="App Server"
          subtitle="Ultra-Low Write Latency"
        />

        <ArchNode
          x={950}
          y={470}
          width={300}
          height={154}
          kind="cache"
          title="Redis Cache"
          subtitle={isCrashPhase ? 'NODE CRASHED!' : 'Write Buffer + Queue'}
          status={isCrashPhase ? 'CRASH' : 'HIT'}
          dangerFlash={crashFlash}
          highlight={highlightCache}
        />

        {/* Crash Lightning Bolt + DATA LOST stamp at 05:22.88 ('We could lose those updates') */}
        {dataLostReached && (
          <g
            transform={`translate(950, 330) scale(${interpolate(crashSpring, [0, 1], [1.6, 1], CLAMP)})`}
            opacity={interpolate(crashSpring, [0, 0.3], [0, 1], CLAMP)}
          >
            <rect
              x={-130}
              y={-28}
              width={260}
              height={56}
              rx={14}
              fill="#7F1D1D"
              stroke={COLORS.missFailure}
              strokeWidth={3}
            />
            <text
              x={0}
              y={9}
              textAnchor="middle"
              fill="#FECACA"
              fontFamily={FONTS.mono}
              fontSize={24}
              fontWeight={900}
            >
              ⚡ DATA LOST!
            </text>
          </g>
        )}

        <ArchNode
          x={1590}
          y={470}
          width={275}
          height={148}
          kind="db"
          title="Database"
          subtitle={isCrashPhase ? 'Missing Unflushed Data' : 'Load Stays Green'}
          status={dbFresh ? 'FRESH' : undefined}
        />
      </svg>

      {/* Bottom Risk Banner + 4 Durability Safeguard Pills */}
      <div
        style={{
          position: 'absolute',
          bottom: 62,
          left: 72,
          right: 72,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
        }}
      >
        {isCrashPhase && (
          <div
            style={{
              backgroundColor: '#450A0A',
              border: `2px solid ${COLORS.missFailure}`,
              borderRadius: 16,
              padding: '14px 32px',
              fontFamily: FONTS.heading,
              fontSize: 24,
              fontWeight: 800,
              color: '#FECACA',
            }}
          >
            ⚠ RISK: If cache crashes before flushing to DB, acknowledged writes are permanently lost!
          </div>
        )}

        <div style={{ display: 'flex', gap: 20, justifyContent: 'center' }}>
          {SAFEGUARDS.map((item) => {
            const sp = springAtAbsSec(frame, fps, s0, item.cueSec, 12, 160);
            return (
              <PillBadge
                key={item.label}
                text={item.label}
                icon="🛡"
                color={COLORS.cyanAccent}
                opacity={interpolate(sp, [0, 0.35], [0, 1], CLAMP)}
                scale={interpolate(sp, [0, 1], [0.75, 1], CLAMP)}
              />
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
