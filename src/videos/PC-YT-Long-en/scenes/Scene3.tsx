import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, getSceneByNumber } from './constants';
import {
  AnimatedArrow,
  ArchNode,
  CLAMP,
  CanvasBackdrop,
  DataPacket,
  MetricCard,
  SceneHeader,
  absSecToLocalFrame,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(3);

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // 00:45–00:56.7: App and DB draw in; slow packets bounce App <-> DB
  const nodeDraw = interpolateAbs(frame, fps, s0, [45.2, 47.0], [0, 1]);
  const slowArrowProg = interpolateAbs(frame, fps, s0, [46.8, 48.2], [0, 1]);
  const slowPhaseOpacity = interpolateAbs(frame, fps, s0, [56.2, 57.0], [1, 0.25]);

  // Slow packet cycle (period 3.0s) from 47.8s until Cache inserts at 56.72s
  const slowStartF = absSecToLocalFrame(47.8, s0, fps);
  const cacheInsertF = absSecToLocalFrame(56.72, s0, fps);
  const showSlow = frame >= slowStartF && frame < cacheInsertF;
  const slowCycle = showSlow ? (((frame - slowStartF) / fps) % 3.0) / 3.0 : 0;
  const slowGoing = slowCycle < 0.5;
  const slowT = slowGoing ? slowCycle * 2 : (slowCycle - 0.5) * 2;

  // 00:56.72–01:01.2: Cache node inserts; fast packets zip App <-> Cache
  const cacheSpring = springAtAbsSec(frame, fps, s0, 56.72, 12, 150);
  const cacheScale = interpolate(cacheSpring, [0, 1], [0.4, 1], CLAMP);
  const cacheOpacity = interpolateAbs(frame, fps, s0, [56.72, 57.3], [0, 1]);
  const fastArrowProg = interpolateAbs(frame, fps, s0, [57.3, 58.1], [0, 1]);

  // Fast packet cycle (period 1.1s) starting 58.0s
  const fastStartF = absSecToLocalFrame(58.0, s0, fps);
  const showFast = frame >= fastStartF;
  const fastCycle = showFast ? (((frame - fastStartF) / fps) % 1.1) / 1.1 : 0;
  const fastGoing = fastCycle < 0.5;
  const fastT = fastGoing ? fastCycle * 2 : (fastCycle - 0.5) * 2;

  const fastHighlight = reachedAbsSec(frame, fps, s0, 58.0);
  const hitBadgeActive = reachedAbsSec(frame, fps, s0, 59.26);

  // 01:01.28–01:06.48: Three KPI cards pop up on spoken benefits
  const kpiSparkProg = interpolateAbs(frame, fps, s0, [61.3, 65.8], [0.15, 1]);
  const latencyMs = Math.round(interpolateAbs(frame, fps, s0, [61.3, 64.5], [50, 1]));
  const dbCpuPct = Math.round(interpolateAbs(frame, fps, s0, [62.88, 65.5], [84, 18]));
  const rpsK = interpolateAbs(frame, fps, s0, [64.42, 66.1], [2.4, 28.5]).toFixed(1);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 6} accentColor={COLORS.cacheNode} />

      <SceneHeader
        badge="Fundamentals"
        badgeColor={COLORS.appNode}
        title="Why We Need Caching"
        subtitle="Keep hot data in fast in-memory storage (Redis / Memcached) to shield the database"
      />

      {/* 3-Tier Architecture SVG Canvas */}
      <svg
        width="1920"
        height="1080"
        style={{ position: 'absolute', inset: 0 }}
      >
        {/* Slow direct App <-> DB arc (active 0..10s) */}
        <AnimatedArrow
          x1={470}
          y1={420}
          x2={1450}
          y2={420}
          cx={960}
          cy={285}
          color={COLORS.missFailure}
          strokeWidth={3.5}
          progress={slowArrowProg}
          opacity={slowPhaseOpacity}
          label="Direct DB Query (~50ms)"
          labelOffsetY={-20}
          bidirectional
        />

        {showSlow && (
          <DataPacket
            x1={slowGoing ? 470 : 1450}
            y1={420}
            x2={slowGoing ? 1450 : 470}
            y2={420}
            cx={960}
            cy={285}
            t={slowT}
            label={slowGoing ? 'SELECT *' : '50ms'}
            color={COLORS.missFailure}
          />
        )}

        {/* Fast App <-> Cache arrows (active 10s+) */}
        <AnimatedArrow
          x1={485}
          y1={480}
          x2={815}
          y2={480}
          color={COLORS.hitSuccess}
          strokeWidth={4}
          progress={fastArrowProg}
          label="GET / HIT (~1ms)"
          labelOffsetY={-26}
          bidirectional
        />

        {/* Cache -> DB fallback dotted line */}
        <AnimatedArrow
          x1={1105}
          y1={480}
          x2={1435}
          y2={480}
          color={COLORS.borderBright}
          strokeWidth={2.5}
          progress={fastArrowProg}
          dashed
          dashSpeed={1.2}
          label="Fallback on Miss"
          labelOffsetY={-24}
        />

        {showFast && (
          <DataPacket
            x1={fastGoing ? 495 : 805}
            y1={480}
            x2={fastGoing ? 805 : 495}
            y2={480}
            t={fastT}
            label={fastGoing ? 'GET' : '1ms'}
            color={COLORS.hitSuccess}
          />
        )}

        {/* App Server Node */}
        <ArchNode
          x={340}
          y={480}
          width={280}
          height={146}
          kind="app"
          title="App Server"
          subtitle="API / Go Service"
          drawProgress={nodeDraw}
          highlight={fastHighlight}
        />

        {/* Cache Node */}
        <ArchNode
          x={960}
          y={480}
          width={286}
          height={146}
          kind="cache"
          title="Cache Layer"
          subtitle="Redis / Memcached ~1ms"
          status={hitBadgeActive ? 'HIT' : undefined}
          opacity={cacheOpacity}
          scale={cacheScale}
          highlight={fastHighlight}
        />

        {/* Database Node */}
        <ArchNode
          x={1580}
          y={480}
          width={280}
          height={146}
          kind="db"
          title="Database"
          subtitle="Disk I/O ~50ms"
          drawProgress={nodeDraw}
        />
      </svg>

      {/* Bottom 3 KPI Metric Cards (15..20s) */}
      <div
        style={{
          position: 'absolute',
          bottom: 78,
          left: 72,
          right: 72,
          display: 'flex',
          justifyContent: 'center',
          gap: 36,
        }}
      >
        {[
          {
            title: 'Response Latency',
            value: `~${latencyMs} ms`,
            delta: '↓ 98% Latency',
            color: COLORS.hitSuccess,
            spark: [92, 88, 84, 72, 42, 18, 10, 6],
            delay: 61.28,
          },
          {
            title: 'Database CPU Load',
            value: `${dbCpuPct}%`,
            delta: '↓ DB Load',
            color: COLORS.appNode,
            spark: [86, 84, 80, 65, 45, 28, 22, 18],
            delay: 62.88,
          },
          {
            title: 'System Throughput',
            value: `${rpsK}k RPS`,
            delta: '↑ Throughput',
            color: COLORS.cacheNode,
            spark: [12, 18, 26, 42, 64, 78, 88, 96],
            delay: 64.42,
          },
        ].map((kpi) => {
          const sp = springAtAbsSec(frame, fps, s0, kpi.delay, 13, 150);
          return (
            <MetricCard
              key={kpi.title}
              title={kpi.title}
              value={kpi.value}
              delta={kpi.delta}
              accentColor={kpi.color}
              sparkline={kpi.spark}
              drawProgress={kpiSparkProg}
              width={460}
              opacity={interpolate(sp, [0, 0.4], [0, 1], CLAMP)}
              translateY={interpolate(sp, [0, 1], [50, 0], CLAMP)}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
