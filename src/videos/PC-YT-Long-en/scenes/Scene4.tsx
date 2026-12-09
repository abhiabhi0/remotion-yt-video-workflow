import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  AnimatedArrow,
  ArchNode,
  CLAMP,
  CanvasBackdrop,
  SceneHeader,
  absSecToLocalFrame,
  brightTextForAccent,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(4);

const TRADEOFFS = [
  { label: 'Consistency', sub: 'Stale vs fresh reads', x: 960, y: 270, delay: 71.62, color: COLORS.cacheNode },
  { label: 'Expiration', sub: 'Choosing the right TTL', x: 1295, y: 345, delay: 72.92, color: COLORS.cacheNode },
  { label: 'Invalidation', sub: 'Deleting stale keys on write', x: 960, y: 695, delay: 73.62, color: COLORS.missFailure },
  { label: 'Cache Failure', sub: 'What when Redis goes down?', x: 625, y: 345, delay: 74.6, color: COLORS.missFailure },
];

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // Red flicker on Cache node when 'cache fails' is spoken (75.20s..78.60s)
  const crashStartF = absSecToLocalFrame(75.2, s0, fps);
  const crashEndF = absSecToLocalFrame(78.6, s0, fps);
  const cacheDanger =
    frame >= crashStartF && frame <= crashEndF
      ? 0.5 + 0.5 * Math.sin(((frame - crashStartF) / fps) * 18)
      : 0;

  // 01:19.48–01:26.72: Pills fade out; camera zooms onto Cache <-> DB link
  const pillsFadeOut = interpolateAbs(frame, fps, s0, [78.6, 79.4], [1, 0]);
  const zoomScale = interpolateAbs(frame, fps, s0, [79.2, 80.8], [1, 1.24]);
  const zoomShiftX = interpolateAbs(frame, fps, s0, [79.2, 80.8], [0, -240]);
  const zoomShiftY = interpolateAbs(frame, fps, s0, [79.2, 80.8], [0, -20]);
  const appOpacity = interpolateAbs(frame, fps, s0, [79.2, 80.2], [0.75, 0.18]);

  const isQuestionPhase = reachedAbsSec(frame, fps, s0, 79.48);
  const questionSpring = springAtAbsSec(frame, fps, s0, 79.48, 13, 140);
  const pulseQ = 1 + Math.sin(sec * 6) * 0.08;

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 5} accentColor={COLORS.missFailure} />

      <SceneHeader
        badge="Engineering Reality"
        badgeColor={COLORS.cacheNode}
        title="Caching Introduces Real Trade-Offs"
        subtitle="Speed is never free—every cache adds a second source of state"
      />

      {/* Zoomable SVG Canvas */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${zoomShiftX}px, ${zoomShiftY}px) scale(${zoomScale})`,
          transformOrigin: 'center center',
        }}
      >
        <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
          {/* App <-> Cache dimmed link */}
          <AnimatedArrow
            x1={485}
            y1={490}
            x2={815}
            y2={490}
            color={COLORS.borderBright}
            strokeWidth={3}
            opacity={appOpacity}
            bidirectional
          />

          {/* Spotlight frame around Cache <-> DB boundary */}
          {isQuestionPhase && (
            <rect
              x={790}
              y={370}
              width={940}
              height={240}
              rx={28}
              fill={`${COLORS.highlightAccent}0C`}
              stroke={COLORS.highlightAccent}
              strokeWidth={2.5}
              strokeDasharray="10 8"
              opacity={interpolateAbs(frame, fps, s0, [79.48, 80.5], [0, 1])}
            />
          )}

          {/* Pulsing dotted bidirectional arrow between Cache and DB */}
          <AnimatedArrow
            x1={1108}
            y1={490}
            x2={1432}
            y2={490}
            color={isQuestionPhase ? COLORS.highlightAccent : COLORS.cacheNode}
            strokeWidth={4.5}
            dashed
            dashSpeed={2.2}
            bidirectional
          />

          {/* Glowing '?' badge on Cache <-> DB link */}
          <g
            transform={`translate(1270, 490) scale(${isQuestionPhase ? pulseQ : 1})`}
            opacity={interpolateAbs(frame, fps, s0, [79.0, 80.0], [0.85, 1])}
          >
            <circle cx={0} cy={0} r={36} fill={COLORS.backgroundDeep} stroke={COLORS.highlightAccent} strokeWidth={3.5} />
            <text
              x={0}
              y={13}
              textAnchor="middle"
              fill={COLORS.textPrimary}
              fontFamily={FONTS.heading}
              fontSize={38}
              fontWeight={900}
            >
              ?
            </text>
          </g>

          {/* Nodes */}
          <ArchNode
            x={340}
            y={490}
            width={280}
            height={146}
            kind="app"
            title="App Server"
            subtitle="Requests"
            opacity={appOpacity}
          />

          <ArchNode
            x={960}
            y={490}
            width={286}
            height={146}
            kind="cache"
            title="Cache Layer"
            subtitle="In-Memory State"
            status={cacheDanger > 0.3 ? 'CRASH' : undefined}
            dangerFlash={cacheDanger}
            highlight={isQuestionPhase}
          />

          <ArchNode
            x={1580}
            y={490}
            width={280}
            height={146}
            kind="db"
            title="Database"
            subtitle="Source of Truth"
            highlight={isQuestionPhase}
          />

          {/* 4 Orbiting Trade-off Pills */}
          {TRADEOFFS.map((item) => {
            const sp = springAtAbsSec(frame, fps, s0, item.delay, 12, 160);
            const op = interpolate(sp, [0, 0.35], [0, 1], CLAMP) * pillsFadeOut;
            const sc = interpolate(sp, [0, 1], [0.6, 1], CLAMP);
            return (
              <g
                key={item.label}
                transform={`translate(${item.x}, ${item.y}) scale(${sc})`}
                opacity={op}
              >
                <rect
                  x={-148}
                  y={-36}
                  width={296}
                  height={72}
                  rx={16}
                  fill={COLORS.backgroundDeep}
                  stroke={item.color}
                  strokeWidth={2.6}
                />
                <text
                  x={0}
                  y={-4}
                  textAnchor="middle"
                  fill={brightTextForAccent(item.color)}
                  fontFamily={FONTS.heading}
                  fontSize={21}
                  fontWeight={800}
                >
                  ⚠ {item.label}
                </text>
                <text
                  x={0}
                  y={20}
                  textAnchor="middle"
                  fill={COLORS.textSecondary}
                  fontFamily={FONTS.body}
                  fontSize={15}
                  fontWeight={600}
                >
                  {item.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Core Question Banner (12.8s..20s) */}
      <div
        style={{
          position: 'absolute',
          bottom: 76,
          left: 140,
          right: 140,
          opacity: interpolate(questionSpring, [0, 0.4], [0, 1], CLAMP),
          transform: `translateY(${interpolate(questionSpring, [0, 1], [50, 0], CLAMP)}px)`,
          backgroundColor: COLORS.surfaceCard,
          border: `2.5px solid ${COLORS.highlightAccent}`,
          borderRadius: 20,
          padding: '26px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <span
            style={{
              padding: '8px 16px',
              borderRadius: 10,
              backgroundColor: `${COLORS.highlightAccent}25`,
              color: '#C4B5FD',
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '0.06em',
            }}
          >
            CORE QUESTION
          </span>
          <span
            style={{
              fontFamily: FONTS.heading,
              fontSize: 34,
              fontWeight: 800,
              color: COLORS.textPrimary,
            }}
          >
            How do Cache &amp; Database interact on reads and writes?
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
