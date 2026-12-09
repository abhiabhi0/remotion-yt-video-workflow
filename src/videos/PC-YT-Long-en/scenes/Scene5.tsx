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
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(5);

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // Phase windows (absolute seconds):
  // 86.72..101.8: Title & triangular diagram build with GET /products/101 at 97.8s
  // 101.8..110.0: CACHE HIT path (App <-> Redis)
  // 110.0..119.8: CACHE MISS 4-step path (1 Check Redis -> MISS, 2 Query DB, 3 SET product:101, 4 Return)
  // 119.8..132.94: Subsequent HIT + App 'Controller' halo (125.2s) + Key Rule banner

  const diagramDraw = interpolateAbs(frame, fps, s0, [87.2, 89.5], [0, 1]);
  const reqBadgeSpring = springAtAbsSec(frame, fps, s0, 97.8, 13, 140);

  const isHitPhase = reachedAbsSec(frame, fps, s0, 101.8) && !reachedAbsSec(frame, fps, s0, 110.0);
  const isMissPhase = reachedAbsSec(frame, fps, s0, 110.0) && !reachedAbsSec(frame, fps, s0, 119.8);
  const isControllerPhase = reachedAbsSec(frame, fps, s0, 119.8);

  // Hit phase packets (101.8..109.6s)
  const hitReqT = interpolateAbs(frame, fps, s0, [101.8, 104.7], [0, 1]);
  const hitResT = interpolateAbs(frame, fps, s0, [106.5, 109.5], [0, 1]);

  // Miss phase packets (110.0..119.6s)
  const missStep1T = interpolateAbs(frame, fps, s0, [110.0, 112.5], [0, 1]); // App -> Redis (MISS)
  const missStep2ReqT = interpolateAbs(frame, fps, s0, [113.4, 115.0], [0, 1]); // App -> DB
  const missStep2ResT = interpolateAbs(frame, fps, s0, [115.0, 116.3], [0, 1]); // DB -> App
  const missStep3T = interpolateAbs(frame, fps, s0, [116.4, 118.0], [0, 1]); // App -> Redis (SET)
  const missStep4T = interpolateAbs(frame, fps, s0, [118.1, 119.6], [0, 1]); // App -> User

  // Subsequent clean hit (119.9..123.3s)
  const nextHitT = interpolateAbs(frame, fps, s0, [119.9, 121.6], [0, 1]);
  const nextHitBackT = interpolateAbs(frame, fps, s0, [121.7, 123.3], [0, 1]);

  // Controller halo on App node at 02:05.2 abs ('the application manages the cache')
  const controllerSpring = springAtAbsSec(frame, fps, s0, 125.2, 12, 140);
  const appScale = 1 + controllerSpring * 0.08;

  const hitPacketOut = reachedAbsSec(frame, fps, s0, 101.8) && !reachedAbsSec(frame, fps, s0, 104.8);
  const hitPacketBack = reachedAbsSec(frame, fps, s0, 106.5) && !reachedAbsSec(frame, fps, s0, 109.6);

  const missP1 = reachedAbsSec(frame, fps, s0, 110.0) && !reachedAbsSec(frame, fps, s0, 112.6);
  const missP2Req = reachedAbsSec(frame, fps, s0, 113.4) && !reachedAbsSec(frame, fps, s0, 115.1);
  const missP2Res = reachedAbsSec(frame, fps, s0, 115.0) && !reachedAbsSec(frame, fps, s0, 116.4);
  const missP3 = reachedAbsSec(frame, fps, s0, 116.4) && !reachedAbsSec(frame, fps, s0, 118.1);
  const missP4 = reachedAbsSec(frame, fps, s0, 118.1) && !reachedAbsSec(frame, fps, s0, 119.7);

  const nextP1 = reachedAbsSec(frame, fps, s0, 119.9) && !reachedAbsSec(frame, fps, s0, 121.7);
  const nextP2 = reachedAbsSec(frame, fps, s0, 121.7) && !reachedAbsSec(frame, fps, s0, 123.4);

  const redisStatus = isHitPhase
    ? reachedAbsSec(frame, fps, s0, 106.5)
      ? 'HIT'
      : undefined
    : isMissPhase
      ? reachedAbsSec(frame, fps, s0, 117.6)
        ? 'FRESH'
        : reachedAbsSec(frame, fps, s0, 111.9)
          ? 'MISS'
          : undefined
      : isControllerPhase && reachedAbsSec(frame, fps, s0, 121.5)
        ? 'HIT'
        : undefined;

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 5} accentColor={COLORS.cyanAccent} />

      <SceneHeader
        badge="Strategy 1 • Read Pattern"
        badgeColor={COLORS.cyanAccent}
        title="1. Cache-Aside (Lazy Loading)"
        subtitle="Application checks cache first; on miss, fetches from DB and populates cache"
      />

      {/* Request Context Pill */}
      <div
        style={{
          position: 'absolute',
          top: 112,
          right: 72,
          opacity: interpolate(reqBadgeSpring, [0, 0.4], [0, 1], CLAMP),
          transform: `translateY(${interpolate(reqBadgeSpring, [0, 1], [-20, 0], CLAMP)}px)`,
          backgroundColor: COLORS.surfaceCard,
          border: `2px solid ${COLORS.appNode}`,
          borderRadius: 14,
          padding: '12px 22px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 15,
            fontWeight: 800,
            color: COLORS.hitSuccess,
            backgroundColor: `${COLORS.hitSuccess}22`,
            padding: '4px 10px',
            borderRadius: 6,
          }}
        >
          GET
        </span>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 20,
            fontWeight: 700,
            color: COLORS.textPrimary,
          }}
        >
          /products/101
        </span>
      </div>

      {/* Main Triangular Architecture Canvas */}
      <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Client -> App arrow */}
        <AnimatedArrow
          x1={295}
          y1={560}
          x2={495}
          y2={560}
          color={COLORS.highlightAccent}
          strokeWidth={3.5}
          progress={diagramDraw}
          label="product:101"
          labelOffsetY={-24}
          bidirectional
        />

        {/* App <-> Redis arrow (top leg) */}
        <AnimatedArrow
          x1={780}
          y1={510}
          x2={1255}
          y2={375}
          color={
            isHitPhase || isControllerPhase
              ? COLORS.hitSuccess
              : isMissPhase && !reachedAbsSec(frame, fps, s0, 116.4)
                ? COLORS.missFailure
                : COLORS.cacheNode
          }
          strokeWidth={4}
          progress={diagramDraw}
          stepNumber={isMissPhase ? 1 : undefined}
          label={
            isMissPhase && reachedAbsSec(frame, fps, s0, 116.4)
              ? '3. SET product:101'
              : 'GET product:101'
          }
          labelOffsetY={-24}
          bidirectional
        />

        {/* App <-> DB arrow (bottom leg) */}
        <AnimatedArrow
          x1={780}
          y1={610}
          x2={1255}
          y2={745}
          color={
            isMissPhase && reachedAbsSec(frame, fps, s0, 113.4) && !reachedAbsSec(frame, fps, s0, 116.5)
              ? COLORS.databaseNode
              : COLORS.borderBright
          }
          strokeWidth={isMissPhase && reachedAbsSec(frame, fps, s0, 113.4) ? 4 : 3}
          progress={diagramDraw}
          stepNumber={isMissPhase && reachedAbsSec(frame, fps, s0, 113.4) ? 2 : undefined}
          label="SELECT * FROM products WHERE id=101"
          labelOffsetY={28}
          bidirectional
        />

        {/* Animated Packets: HIT phase */}
        {hitPacketOut && (
          <DataPacket x1={780} y1={510} x2={1255} y2={375} t={hitReqT} label="GET" color={COLORS.appNode} />
        )}
        {hitPacketBack && (
          <DataPacket x1={1255} y1={375} x2={780} y2={510} t={hitResT} label="HIT ✓" color={COLORS.hitSuccess} />
        )}

        {/* Animated Packets: MISS phase */}
        {missP1 && (
          <DataPacket x1={780} y1={510} x2={1255} y2={375} t={missStep1T} label="1. GET" color={COLORS.missFailure} />
        )}
        {missP2Req && (
          <DataPacket x1={780} y1={610} x2={1255} y2={745} t={missStep2ReqT} label="2. QUERY" color={COLORS.databaseNode} />
        )}
        {missP2Res && (
          <DataPacket x1={1255} y1={745} x2={780} y2={610} t={missStep2ResT} label="ROW 101" color={COLORS.databaseNode} />
        )}
        {missP3 && (
          <DataPacket x1={780} y1={510} x2={1255} y2={375} t={missStep3T} label="3. SET" color={COLORS.cacheNode} />
        )}
        {missP4 && (
          <DataPacket x1={495} y1={560} x2={295} y2={560} t={missStep4T} label="4. 200 OK" color={COLORS.hitSuccess} />
        )}

        {/* Animated Packets: Next Request Clean Hit */}
        {nextP1 && (
          <DataPacket x1={780} y1={510} x2={1255} y2={375} t={nextHitT} label="GET" color={COLORS.hitSuccess} />
        )}
        {nextP2 && (
          <DataPacket x1={1255} y1={375} x2={780} y2={510} t={nextHitBackT} label="FAST HIT" color={COLORS.hitSuccess} />
        )}

        {/* Nodes */}
        <ArchNode
          x={185}
          y={560}
          width={210}
          height={130}
          kind="client"
          title="User"
          subtitle="Client"
          drawProgress={diagramDraw}
        />

        {/* Controller Halo around App Node */}
        {controllerSpring > 0.05 && (
          <g transform="translate(640, 560)" opacity={controllerSpring}>
            <circle
              cx={0}
              cy={0}
              r={195}
              fill={`${COLORS.appNode}12`}
              stroke={COLORS.appNode}
              strokeWidth={3}
              strokeDasharray="10 6"
            />
            <rect x={-96} y={-124} width={192} height={34} rx={17} fill={COLORS.appNode} />
            <text
              x={0}
              y={-102}
              textAnchor="middle"
              fill={COLORS.backgroundDeep}
              fontFamily={FONTS.mono}
              fontSize={15}
              fontWeight={900}
            >
              ★ CONTROLLER
            </text>
          </g>
        )}

        <ArchNode
          x={640}
          y={560}
          width={275}
          height={148}
          kind="app"
          title="App Server"
          subtitle="Cache Logic Owner"
          highlight={controllerSpring > 0.2}
          scale={appScale}
          drawProgress={diagramDraw}
        />

        <ArchNode
          x={1405}
          y={365}
          width={290}
          height={146}
          kind="cache"
          title="Redis Cache"
          subtitle="product:101"
          status={redisStatus}
          highlight={isHitPhase || (isMissPhase && reachedAbsSec(frame, fps, s0, 116.4))}
          drawProgress={diagramDraw}
        />

        <ArchNode
          x={1405}
          y={755}
          width={290}
          height={146}
          kind="db"
          title="Database"
          subtitle="products table"
          highlight={isMissPhase && reachedAbsSec(frame, fps, s0, 113.4) && !reachedAbsSec(frame, fps, s0, 116.4)}
          drawProgress={diagramDraw}
        />
      </svg>

      {/* Bottom Dynamic Callout Banner */}
      <div
        style={{
          position: 'absolute',
          bottom: 58,
          left: 72,
          right: 72,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${
              isControllerPhase
                ? COLORS.appNode
                : isMissPhase
                  ? COLORS.missFailure
                  : isHitPhase
                    ? COLORS.hitSuccess
                    : COLORS.borderSubtle
            }`,
            borderRadius: 16,
            padding: '18px 34px',
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            color: COLORS.textPrimary,
          }}
        >
          {isControllerPhase ? (
            <>
              <span style={{ color: COLORS.appNode }}>KEY RULE:</span> Application manages the cache (reads, misses &amp; population)
            </>
          ) : isMissPhase ? (
            <>
              <span style={{ color: COLORS.missFailure }}>CACHE MISS</span> → (1) Check Redis → (2) Query DB → (3) SET product:101 → (4) Return
            </>
          ) : isHitPhase ? (
            <>
              <span style={{ color: COLORS.hitSuccess }}>CACHE HIT</span> → Return immediately from Redis without touching DB
            </>
          ) : (
            <>
              Request arrives for <span style={{ color: COLORS.cyanAccent }}>product:101</span> — App decides whether to hit Redis or DB
            </>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
