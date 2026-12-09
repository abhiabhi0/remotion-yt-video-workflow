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
  TTLCountdown,
  absSecToLocalFrame,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(16);
const RELIABILITY_BADGES = [
  { label: 'Retries', cueSec: 509.94 },
  { label: 'Reliable Events', cueSec: 510.6 },
  { label: 'Outbox Pattern', cueSec: 512.54 },
];

export const Scene16: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // Phase 1 (454.32..474.5): ₹1000 cached -> DB updates to ₹800 at 470.72s -> Redis stuck at ₹1000 (STALE!)
  const dbUpdated = reachedAbsSec(frame, fps, s0, 470.72);
  const ttlRefreshed = reachedAbsSec(frame, fps, s0, 485.8);
  const stalePulseStartF = absSecToLocalFrame(470.72, s0, fps);
  const stalePulse =
    dbUpdated && !ttlRefreshed
      ? 0.65 + 0.35 * Math.sin(((frame - stalePulseStartF) / fps) * 12)
      : 0;

  // Phase 2 (475.08..491.2): Left panel TTL accelerates 5:00 -> 00:00 (478.3..484.4s), refreshes Redis to ₹800 (485.8s)
  const approachesSpring = springAtAbsSec(frame, fps, s0, 475.08, 13, 140);
  const ttlPanelActive = reachedAbsSec(frame, fps, s0, 475.08) && !reachedAbsSec(frame, fps, s0, 491.56);
  const ttlRatio = interpolateAbs(frame, fps, s0, [478.3, 484.4], [1, 0]);

  // Phase 3 (491.56..505.5): Right panel Explicit Invalidation fires DEL product:101 (495.9..498.4s)
  const explicitActive = reachedAbsSec(frame, fps, s0, 491.56);
  const showDelPacket =
    explicitActive &&
    !reachedAbsSec(frame, fps, s0, 506.04) &&
    reachedAbsSec(frame, fps, s0, 495.9) &&
    !reachedAbsSec(frame, fps, s0, 498.6);
  const delPacketT = interpolateAbs(frame, fps, s0, [495.9, 498.4], [0, 1]);
  const explicitRefreshed = reachedAbsSec(frame, fps, s0, 498.4);

  // Phase 4 (506.04..521.13): Failure bolt splits DB write & Cache delete -> 3 reliability badges + quote
  const isFailurePhase = reachedAbsSec(frame, fps, s0, 506.04);
  const boltSpring = springAtAbsSec(frame, fps, s0, 506.04, 10, 200);
  const quoteSpring = springAtAbsSec(frame, fps, s0, 515.74, 13, 140);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 4} accentColor={COLORS.missFailure} />

      <SceneHeader
        badge="Invalidation"
        badgeColor={COLORS.missFailure}
        title="Cache Invalidation, TTL & Distributed Failures"
        subtitle="Keeping cached values aligned when the underlying database changes"
      />

      {/* Top Price Mismatch Strip (Always visible as anchor, updates as strategies resolve it) */}
      <div
        style={{
          position: 'absolute',
          top: 244,
          left: 72,
          right: 72,
          height: 152,
          backgroundColor: COLORS.surfaceCard,
          border: `2px solid ${dbUpdated && !ttlRefreshed ? COLORS.missFailure : COLORS.borderBright}`,
          borderRadius: 20,
          padding: '20px 36px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              padding: '10px 18px',
              borderRadius: 12,
              backgroundColor: COLORS.backgroundDeep,
              border: `1.5px solid ${COLORS.cyanAccent}`,
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 800,
              color: COLORS.cyanAccent,
            }}
          >
            product:101
          </div>
          <div style={{ fontFamily: FONTS.heading, fontSize: 24, fontWeight: 700, color: COLORS.textSecondary }}>
            Price Update Scenario
          </div>
        </div>

        {/* Database Price Box */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            backgroundColor: '#052E16',
            border: `2px solid ${COLORS.databaseNode}`,
            borderRadius: 14,
            padding: '14px 26px',
          }}
        >
          <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: '#86EFAC', fontWeight: 700 }}>DB PRICE:</span>
          <span style={{ fontFamily: FONTS.mono, fontSize: 30, fontWeight: 900, color: COLORS.textPrimary }}>
            {dbUpdated ? '₹1000 → ₹800' : '₹1000'}
          </span>
        </div>

        {/* Redis Cache Price Box */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            backgroundColor: dbUpdated && !ttlRefreshed ? '#450A0A' : '#291D0A',
            border: `2.5px solid ${dbUpdated && !ttlRefreshed ? COLORS.missFailure : COLORS.cacheNode}`,
            borderRadius: 14,
            padding: '14px 26px',
          }}
        >
          <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: COLORS.cacheNode, fontWeight: 700 }}>
            REDIS CACHE:
          </span>
          <span style={{ fontFamily: FONTS.mono, fontSize: 30, fontWeight: 900, color: COLORS.textPrimary }}>
            {ttlRefreshed ? '₹800' : '₹1000'}
          </span>
          {dbUpdated && !ttlRefreshed && (
            <span
              style={{
                backgroundColor: COLORS.missFailure,
                color: COLORS.textPrimary,
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 900,
                padding: '5px 12px',
                borderRadius: 8,
                opacity: 0.5 + stalePulse * 0.5,
              }}
            >
              STALE!
            </span>
          )}
          {ttlRefreshed && (
            <span
              style={{
                backgroundColor: COLORS.hitSuccess,
                color: COLORS.backgroundDeep,
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 900,
                padding: '5px 12px',
                borderRadius: 8,
              }}
            >
              FRESH
            </span>
          )}
        </div>
      </div>

      {/* Middle 2-Column Comparison: Approach 1 (TTL) vs Approach 2 (Explicit DEL) */}
      <div
        style={{
          position: 'absolute',
          top: 422,
          left: 72,
          right: 72,
          height: 390,
          display: 'flex',
          gap: 32,
          opacity: interpolate(approachesSpring, [0, 0.35], [0, 1], CLAMP),
          transform: `translateY(${interpolate(approachesSpring, [0, 1], [40, 0], CLAMP)}px)`,
        }}
      >
        {/* Left Panel: Approach 1 - TTL */}
        <div
          style={{
            flex: 1,
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${ttlPanelActive ? COLORS.cacheNode : COLORS.borderSubtle}`,
            borderRadius: 22,
            padding: '24px 28px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ fontFamily: FONTS.heading, fontSize: 25, fontWeight: 800, color: COLORS.cacheNode }}>
            Approach 1: TTL (Time-To-Live)
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.textSecondary, marginTop: 6 }}>
            Set expiry (e.g., 5 mins) — simple, acceptable when slight staleness is OK
          </div>

          <svg width="820" height="270" style={{ marginTop: 14 }}>
            <ArchNode
              x={160}
              y={140}
              width={230}
              height={128}
              kind="cache"
              title="Redis"
              subtitle={ttlRefreshed ? '₹800 (Refreshed)' : '₹1000 (Stale)'}
              status={ttlRefreshed ? 'FRESH' : 'STALE'}
            />
            <TTLCountdown
              x={410}
              y={140}
              radius={50}
              remainingRatio={ttlRatio}
              totalSeconds={300}
              label="TTL"
            />
            <AnimatedArrow
              x1={485}
              y1={140}
              x2={565}
              y2={140}
              color={ttlRefreshed ? COLORS.hitSuccess : COLORS.borderBright}
              strokeWidth={3.5}
              label={ttlRefreshed ? 'Refetch' : 'Wait'}
              labelOffsetY={-22}
            />
            <ArchNode x={690} y={140} width={220} height={128} kind="db" title="Database" subtitle="₹800" />
          </svg>
        </div>

        {/* Right Panel: Approach 2 - Explicit Invalidation + Failure Bolt */}
        <div
          style={{
            flex: 1,
            backgroundColor: COLORS.surfaceCard,
            border: `2px solid ${
              isFailurePhase
                ? COLORS.missFailure
                : explicitActive
                  ? COLORS.cyanAccent
                  : COLORS.borderSubtle
            }`,
            borderRadius: 22,
            padding: '24px 28px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ fontFamily: FONTS.heading, fontSize: 25, fontWeight: 800, color: COLORS.cyanAccent }}>
            Approach 2: Explicit Invalidation
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.textSecondary, marginTop: 6 }}>
            Delete key on DB update (<code style={{ fontFamily: FONTS.mono, color: COLORS.textPrimary }}>DEL product:101</code>); next read pulls fresh ₹800
          </div>

          <svg width="820" height="270" style={{ marginTop: 14 }}>
            <ArchNode x={145} y={140} width={210} height={128} kind="db" title="DB Update" subtitle="₹800 committed" />
            <AnimatedArrow
              x1={260}
              y1={140}
              x2={545}
              y2={140}
              color={isFailurePhase ? COLORS.missFailure : COLORS.cyanAccent}
              strokeWidth={4}
              dashed={isFailurePhase}
              label="DEL product:101"
              labelOffsetY={-54}
            />

            {showDelPacket && (
              <DataPacket x1={260} y1={140} x2={545} y2={140} t={delPacketT} label="DEL" color={COLORS.cyanAccent} />
            )}

            {/* Failure Lightning Bolt splitting DB write & Cache delete at 506.04s */}
            {isFailurePhase && (
              <g transform={`translate(402, 140) scale(${interpolate(boltSpring, [0, 1], [1.8, 1], CLAMP)})`}>
                <circle cx={0} cy={0} r={34} fill="#7F1D1D" stroke={COLORS.missFailure} strokeWidth={3} />
                <text x={0} y={11} textAnchor="middle" fontSize={32}>
                  ⚡
                </text>
                <text
                  x={0}
                  y={58}
                  textAnchor="middle"
                  fill="#FCA5A5"
                  fontFamily={FONTS.mono}
                  fontSize={14}
                  fontWeight={800}
                >
                  NETWORK / DELETE FAILURE!
                </text>
              </g>
            )}

            <ArchNode
              x={675}
              y={140}
              width={230}
              height={128}
              kind="cache"
              title="Redis"
              subtitle={isFailurePhase ? 'Missed DEL!' : explicitRefreshed ? 'Next read → ₹800' : '₹1000'}
              status={isFailurePhase ? 'STALE' : explicitRefreshed ? 'FRESH' : undefined}
              dangerFlash={isFailurePhase ? 0.7 : 0}
            />
          </svg>
        </div>
      </div>

      {/* Bottom Distributed Reliability Badges + Quote (51s..68s) */}
      <div
        style={{
          position: 'absolute',
          bottom: 52,
          left: 72,
          right: 72,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          {isFailurePhase && (
            <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 800, color: COLORS.textSecondary }}>
              DISTRIBUTED SAFEGUARDS:
            </span>
          )}
          {RELIABILITY_BADGES.map((b) => {
            const sp = springAtAbsSec(frame, fps, s0, b.cueSec, 12, 160);
            return (
              <PillBadge
                key={b.label}
                text={b.label}
                icon="⚙"
                color={COLORS.hitSuccess}
                opacity={interpolate(sp, [0, 0.35], [0, 1], CLAMP)}
                scale={interpolate(sp, [0, 1], [0.8, 1], CLAMP)}
              />
            );
          })}
        </div>

        <div
          style={{
            opacity: interpolate(quoteSpring, [0, 0.4], [0, 1], CLAMP),
            transform: `translateY(${interpolate(quoteSpring, [0, 1], [22, 0], CLAMP)}px)`,
            fontFamily: FONTS.heading,
            fontSize: 26,
            fontWeight: 800,
            color: COLORS.textPrimary,
            backgroundColor: COLORS.backgroundDeep,
            border: `2px solid ${COLORS.highlightAccent}`,
            padding: '12px 34px',
            borderRadius: 999,
          }}
        >
          &ldquo;Invalidation is part of the design, not an afterthought.&rdquo;
        </div>
      </div>
    </AbsoluteFill>
  );
};
