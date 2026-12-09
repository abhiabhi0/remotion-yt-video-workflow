import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  CLAMP,
  CanvasBackdrop,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(18);

const TAKEAWAY_WORDS = [
  { word: "Don't", startSec: 593.36 },
  { word: 'choose', startSec: 593.6 },
  { word: 'because', startSec: 595.14 },
  { word: "it's", startSec: 595.48 },
  { word: 'popular', startSec: 595.82 },
  { word: '—', startSec: 596.26 },
  { word: 'Choose', startSec: 596.5 },
  { word: 'for', startSec: 597.16 },
  { word: 'your', startSec: 597.64 },
  { word: 'workload.', startSec: 598.16 },
];

const CHECKPOINTS = [
  { num: '01', question: 'Who manages misses?', sub: 'Application vs Cache Layer', color: COLORS.cyanAccent, delay: 599.0 },
  { num: '02', question: 'How do writes propagate?', sub: 'Sync, Async Batch, or Bypass', color: COLORS.cacheNode, delay: 601.08 },
  { num: '03', question: 'How is stale data handled?', sub: 'TTL, Explicit DEL, or Outbox', color: COLORS.missFailure, delay: 602.32 },
  { num: '04', question: 'What if cache fails?', sub: 'Fallback, Durability & Recovery', color: COLORS.hitSuccess, delay: 603.86 },
];

export const Scene18: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // 593.36..598.62: Word-by-word bold opening takeaway
  // 599.00..611.80: 2x2 mental checkpoint grid illuminates card-by-card
  // 612.46..620.53: Grid fades out -> closing quote reveals cleanly -> fade to black at 619.8..620.53s

  const gridFadeOut = interpolateAbs(frame, fps, s0, [611.6, 612.46], [1, 0]);
  const quoteVisible = reachedAbsSec(frame, fps, s0, 612.46);
  const quoteSpring = springAtAbsSec(frame, fps, s0, 612.46, 14, 120);
  const fadeToBlack = interpolateAbs(frame, fps, s0, [619.8, 620.53], [0, 1]);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 6} panY={sec * 4} accentColor={COLORS.hitSuccess} />

      {/* Subtle drifting background particles */}
      <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, opacity: 0.35 }}>
        {[
          { x: 220, y: 260, r: 4, s: 12 },
          { x: 1680, y: 310, r: 5, s: -10 },
          { x: 380, y: 820, r: 3.5, s: 14 },
          { x: 1520, y: 780, r: 4.5, s: -12 },
          { x: 960, y: 180, r: 3, s: 8 },
        ].map((p, idx) => (
          <circle
            key={idx}
            cx={p.x + Math.sin(sec * 0.6 + idx) * 24}
            cy={p.y + sec * p.s * 0.25}
            r={p.r}
            fill={idx % 2 === 0 ? COLORS.cyanAccent : COLORS.hitSuccess}
          />
        ))}
      </svg>

      {/* Opening Takeaway Line + 2x2 Mental Checkpoint Grid (0..23s) */}
      {gridFadeOut > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            paddingTop: 115,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 44,
            opacity: gridFadeOut,
          }}
        >
          {/* Word-by-word Opening Takeaway */}
          <div
            style={{
              maxWidth: 1480,
              textAlign: 'center',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '12px 16px',
            }}
          >
            {TAKEAWAY_WORDS.map((item, idx) => {
              const wOp = interpolateAbs(frame, fps, s0, [item.startSec, item.startSec + 0.35], [0, 1]);
              const wY = interpolateAbs(frame, fps, s0, [item.startSec, item.startSec + 0.35], [22, 0]);
              const isHighlight = idx >= 6;
              return (
                <span
                  key={idx}
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 54,
                    fontWeight: 900,
                    color: isHighlight ? COLORS.cyanAccent : COLORS.textPrimary,
                    opacity: wOp,
                    transform: `translateY(${wY}px)`,
                    display: 'inline-block',
                  }}
                >
                  {item.word}
                </span>
              );
            })}
          </div>

          {/* 2x2 Checkpoint Grid */}
          <div
            style={{
              width: 1380,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 28,
            }}
          >
            {CHECKPOINTS.map((cp) => {
              const sp = springAtAbsSec(frame, fps, s0, cp.delay, 13, 145);
              return (
                <div
                  key={cp.num}
                  style={{
                    backgroundColor: COLORS.surfaceCard,
                    border: `2px solid ${cp.color}`,
                    borderRadius: 20,
                    padding: '28px 34px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 22,
                    opacity: interpolate(sp, [0, 0.35], [0, 1], CLAMP),
                    transform: `translateY(${interpolate(sp, [0, 1], [40, 0], CLAMP)}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 58,
                      height: 58,
                      borderRadius: 14,
                      backgroundColor: `${cp.color}24`,
                      border: `2px solid ${cp.color}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: FONTS.mono,
                      fontSize: 22,
                      fontWeight: 900,
                      color: cp.color,
                      flexShrink: 0,
                    }}
                  >
                    {cp.num}
                  </div>
                  <div>
                    <div style={{ fontFamily: FONTS.heading, fontSize: 28, fontWeight: 800, color: COLORS.textPrimary }}>
                      {cp.question}
                    </div>
                    <div style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.textSecondary, marginTop: 6 }}>
                      {cp.sub}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Centered Kinetic Closing Quote Card (612.46s..620.53s) */}
      {quoteVisible && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            paddingTop: 68,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: interpolate(quoteSpring, [0, 0.4], [0, 1], CLAMP),
            transform: `scale(${interpolate(quoteSpring, [0, 1], [0.94, 1], CLAMP)})`,
          }}
        >
          <div
            style={{
              maxWidth: 1360,
              backgroundColor: COLORS.surfaceCard,
              border: `2px solid ${COLORS.borderBright}`,
              borderRadius: 28,
              padding: '58px 66px',
              display: 'flex',
              gap: 36,
              alignItems: 'stretch',
            }}
          >
            {/* Accent vertical bar */}
            <div
              style={{
                width: 8,
                borderRadius: 999,
                background: `linear-gradient(180deg, ${COLORS.cyanAccent}, ${COLORS.hitSuccess})`,
                flexShrink: 0,
              }}
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  color: COLORS.cyanAccent,
                  letterSpacing: '0.1em',
                }}
              >
                FINAL ENGINEERING PRINCIPLE
              </div>

              <div
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 46,
                  fontWeight: 800,
                  color: COLORS.textPrimary,
                  lineHeight: 1.35,
                }}
              >
                &ldquo;A good backend engineer doesn&apos;t just make a system faster—they make it faster without compromising{' '}
                <span style={{ color: COLORS.hitSuccess }}>correctness</span> and{' '}
                <span style={{ color: COLORS.cyanAccent }}>reliability</span>.&rdquo;
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Clean Fade to Black */}
      {fadeToBlack > 0.001 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#000000',
            opacity: fadeToBlack,
            zIndex: 60,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
