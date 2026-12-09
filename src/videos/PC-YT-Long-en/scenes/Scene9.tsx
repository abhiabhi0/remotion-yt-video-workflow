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

const SCENE = getSceneByNumber(9);

export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // 224.79..229.2: Chapter card 'Write-Focused Caching Strategies'
  const chapterCardOpacity = interpolateAbs(frame, fps, s0, [224.8, 225.3, 228.5, 229.3], [0, 1, 1, 0]);
  const diagramOpacity = interpolateAbs(frame, fps, s0, [228.8, 229.6], [0, 1]);

  // 231.22: UPDATE user_profile pill
  const opPillSpring = springAtAbsSec(frame, fps, s0, 231.22, 13, 150);

  // 235.3..246.2: Synchronous write flow App -> Cache -> DB -> ACK back to App
  const step1T = interpolateAbs(frame, fps, s0, [235.3, 238.2], [0, 1]); // App -> Cache
  const step2T = interpolateAbs(frame, fps, s0, [238.6, 242.1], [0, 1]); // Cache -> DB (SYNC)
  const ackDbToCache = interpolateAbs(frame, fps, s0, [242.5, 244.4], [0, 1]);
  const ackCacheToApp = interpolateAbs(frame, fps, s0, [244.4, 246.2], [0, 1]);

  const ackArrowProg = interpolateAbs(frame, fps, s0, [242.5, 246.2], [0, 1]);

  const showStep1 = reachedAbsSec(frame, fps, s0, 235.3) && !reachedAbsSec(frame, fps, s0, 238.3);
  const showStep2 = reachedAbsSec(frame, fps, s0, 238.6) && !reachedAbsSec(frame, fps, s0, 242.2);
  const showAck1 = reachedAbsSec(frame, fps, s0, 242.5) && !reachedAbsSec(frame, fps, s0, 244.5);
  const showAck2 = reachedAbsSec(frame, fps, s0, 244.4) && !reachedAbsSec(frame, fps, s0, 246.3);

  const isWaitingForDb = reachedAbsSec(frame, fps, s0, 235.3) && !reachedAbsSec(frame, fps, s0, 246.2);
  const spinnerAngle = frame * 12;

  // 246.3..257.28: Both Cache & DB show matching v2 + FRESH
  const isFreshPhase = reachedAbsSec(frame, fps, s0, 246.3);
  const cacheSyncReached = reachedAbsSec(frame, fps, s0, 238.2);
  const dbSyncReached = reachedAbsSec(frame, fps, s0, 241.8);
  const benefitSpring = springAtAbsSec(frame, fps, s0, 246.5, 13, 140);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 5} accentColor={COLORS.cacheNode} />

      {/* Opening Chapter Card (0..7s) */}
      {chapterCardOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 25,
            backgroundColor: COLORS.background,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 22,
            opacity: chapterCardOpacity,
          }}
        >
          <div
            style={{
              padding: '8px 22px',
              borderRadius: 999,
              backgroundColor: `${COLORS.cacheNode}22`,
              border: `2px solid ${COLORS.cacheNode}`,
              color: COLORS.cacheNode,
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.1em',
            }}
          >
            PART 2 • WRITE PATTERNS
          </div>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 68,
              fontWeight: 900,
              color: COLORS.textPrimary,
              letterSpacing: '-0.02em',
            }}
          >
            Write-Focused Caching Strategies
          </div>
          <div
            style={{
              fontFamily: FONTS.body,
              fontSize: 26,
              color: COLORS.textSecondary,
            }}
          >
            Write-Through • Write-Behind • Write-Around
          </div>
        </div>
      )}

      {/* Main Write-Through Scene (7s..33s) */}
      <div style={{ position: 'absolute', inset: 0, opacity: diagramOpacity }}>
        <SceneHeader
          badge="Strategy 3 • Write Pattern"
          badgeColor={COLORS.cacheNode}
          title="3. Write-Through Caching"
          subtitle="Synchronous write: update Cache and Database together before confirming to the client"
        />

        {/* Operation Pill */}
        <div
          style={{
            position: 'absolute',
            top: 112,
            right: 72,
            opacity: interpolate(opPillSpring, [0, 0.4], [0, 1], CLAMP),
            transform: `translateY(${interpolate(opPillSpring, [0, 1], [-18, 0], CLAMP)}px)`,
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${COLORS.cacheNode}`,
            borderRadius: 14,
            padding: '12px 22px',
            fontFamily: FONTS.mono,
            fontSize: 19,
            fontWeight: 700,
            color: COLORS.textPrimary,
          }}
        >
          <span style={{ color: COLORS.cacheNode }}>UPDATE</span> user_profile (name: &apos;Updated&apos;)
        </div>

        <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
          {/* Step 1: App -> Cache */}
          <AnimatedArrow
            x1={475}
            y1={490}
            x2={815}
            y2={490}
            color={COLORS.appNode}
            strokeWidth={4}
            stepNumber={1}
            label="Write to Cache"
            labelOffsetY={-28}
          />

          {/* Step 2: Cache -> DB (SYNC) */}
          <AnimatedArrow
            x1={1105}
            y1={490}
            x2={1445}
            y2={490}
            color={COLORS.highlightAccent}
            strokeWidth={4}
            stepNumber={2}
            label="Sync Write to DB"
            labelOffsetY={-28}
          />

          {/* Step 3: Return ACK arc */}
          <AnimatedArrow
            x1={1445}
            y1={565}
            x2={475}
            y2={565}
            cx={960}
            cy={695}
            color={COLORS.hitSuccess}
            strokeWidth={3.5}
            progress={ackArrowProg}
            stepNumber={3}
            label="ACK (Both Persisted)"
            labelOffsetY={24}
          />

          {/* SYNC Lock badge between Cache and DB */}
          <g transform="translate(1275, 535)">
            <rect
              x={-54}
              y={-18}
              width={108}
              height={36}
              rx={18}
              fill="#3B0764"
              stroke={COLORS.highlightAccent}
              strokeWidth={2}
            />
            <text
              x={0}
              y={6}
              textAnchor="middle"
              fill="#DDD6FE"
              fontFamily={FONTS.mono}
              fontSize={14}
              fontWeight={800}
            >
              🔒 SYNC
            </text>
          </g>

          {/* Animated Data Packets */}
          {showStep1 && (
            <DataPacket x1={475} y1={490} x2={815} y2={490} t={step1T} label="v2 profile" color={COLORS.appNode} />
          )}
          {showStep2 && (
            <DataPacket x1={1105} y1={490} x2={1445} y2={490} t={step2T} label="COMMIT v2" color={COLORS.highlightAccent} />
          )}
          {showAck1 && (
            <DataPacket x1={1445} y1={565} x2={960} y2={630} t={ackDbToCache} label="OK" color={COLORS.hitSuccess} />
          )}
          {showAck2 && (
            <DataPacket x1={960} y1={630} x2={475} y2={565} t={ackCacheToApp} label="ACK ✓" color={COLORS.hitSuccess} />
          )}

          {/* Nodes */}
          <ArchNode
            x={335}
            y={510}
            width={275}
            height={150}
            kind="app"
            title="App Server"
            subtitle={isWaitingForDb ? 'Waiting for DB...' : 'Write Confirmed'}
            highlight={isWaitingForDb}
          />

          {/* Waiting spinner next to App */}
          {isWaitingForDb && (
            <g transform={`translate(430, 452) rotate(${spinnerAngle})`}>
              <circle cx={0} cy={0} r={12} fill="none" stroke={COLORS.cacheNode} strokeWidth={3} strokeDasharray="48 24" />
            </g>
          )}

          <ArchNode
            x={960}
            y={510}
            width={285}
            height={150}
            kind="cache"
            title="Redis Cache"
            subtitle={isFreshPhase ? "name: 'Updated'" : 'Updating...'}
            versionTag={isFreshPhase ? 'v2' : 'v1'}
            status={isFreshPhase ? 'FRESH' : cacheSyncReached ? 'SYNC' : undefined}
            highlight={isFreshPhase}
          />

          <ArchNode
            x={1585}
            y={510}
            width={275}
            height={150}
            kind="db"
            title="Database"
            subtitle={isFreshPhase ? "name: 'Updated'" : 'Persisting...'}
            versionTag={isFreshPhase ? 'v2' : 'v1'}
            status={isFreshPhase ? 'FRESH' : dbSyncReached ? 'SYNC' : undefined}
            highlight={isFreshPhase}
          />
        </svg>

        {/* Bottom Benefit Banner */}
        <div
          style={{
            position: 'absolute',
            bottom: 66,
            left: 180,
            right: 180,
            opacity: interpolate(benefitSpring, [0, 0.35], [0, 1], CLAMP),
            transform: `translateY(${interpolate(benefitSpring, [0, 1], [35, 0], CLAMP)}px)`,
            backgroundColor: '#052E16',
            border: `2px solid ${COLORS.hitSuccess}`,
            borderRadius: 18,
            padding: '20px 36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 18,
          }}
        >
          <span style={{ fontSize: 28, color: COLORS.hitSuccess }}>✓</span>
          <span style={{ fontFamily: FONTS.heading, fontSize: 26, fontWeight: 800, color: COLORS.textPrimary }}>
            Benefit: Cache stays fresh &amp; consistent with the database on every write
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
