import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  CLAMP,
  CanvasBackdrop,
  SceneHeader,
  absSecToLocalFrame,
  interpolateAbs,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(2);

const WORKLOADS = [
  {
    title: 'Product Catalog',
    tag: 'Read-Heavy',
    color: COLORS.appNode,
    readPct: 95,
    writePct: 5,
    note: 'Millions of reads, occasional updates',
    cueSec: 29.8,
    icon: (
      <svg width="44" height="44" viewBox="0 0 48 48">
        <path
          d="M12 16h24l-2 24H14l-2-24z"
          fill="#3B82F628"
          stroke="#3B82F6"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M18 16v-4a6 6 0 0 1 12 0v4"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: 'Payment Service',
    tag: 'Strict Consistency',
    color: COLORS.missFailure,
    readPct: 50,
    writePct: 50,
    note: 'Zero tolerance for stale balances or data loss',
    cueSec: 31.1,
    icon: (
      <svg width="44" height="44" viewBox="0 0 48 48">
        <rect
          x="6"
          y="12"
          width="36"
          height="24"
          rx="4"
          fill="#EF444428"
          stroke="#EF4444"
          strokeWidth="2.8"
        />
        <line x1="6" y1="20" x2="42" y2="20" stroke="#EF4444" strokeWidth="2.8" />
        <rect x="12" y="26" width="10" height="4" rx="1" fill="#EF4444" />
      </svg>
    ),
  },
  {
    title: 'Analytics System',
    tag: 'High Write Throughput',
    color: COLORS.cacheNode,
    readPct: 12,
    writePct: 88,
    note: 'Massive event stream, eventual consistency OK',
    cueSec: 32.2,
    icon: (
      <svg width="44" height="44" viewBox="0 0 48 48">
        <rect x="8" y="26" width="8" height="14" rx="2" fill="#F59E0B44" stroke="#F59E0B" strokeWidth="2.4" />
        <rect x="20" y="18" width="8" height="22" rx="2" fill="#F59E0B66" stroke="#F59E0B" strokeWidth="2.4" />
        <rect x="32" y="10" width="8" height="30" rx="2" fill="#F59E0B88" stroke="#F59E0B" strokeWidth="2.4" />
      </svg>
    ),
  },
];

const ROADMAP = [
  { num: '1', label: 'Strategies', sub: '5 core patterns', color: COLORS.appNode, startSec: 36.2, endSec: 37.9 },
  { num: '2', label: 'How They Work', sub: 'Read & write flows', color: COLORS.cyanAccent, startSec: 37.9, endSec: 38.8 },
  { num: '3', label: 'When to Use', sub: 'Trade-offs & limits', color: COLORS.cacheNode, startSec: 38.8, endSec: 40.3 },
  { num: '4', label: 'Interview Answer', sub: 'Senior rubric', color: COLORS.hitSuccess, startSec: 40.3, endSec: 44.95 },
];

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  // 00:33.7 abs: red != symbols flash on 'Probably not'
  const mismatchOpacity = interpolateAbs(frame, fps, s0, [33.6, 33.9, 34.8, 35.2], [0, 1, 1, 0]);
  const mismatchPulse = 1 + Math.sin(sec * 16) * 0.08;

  // 00:34.9 abs: Cards collapse upward and roadmap appears
  const cardsScale = interpolateAbs(frame, fps, s0, [34.8, 35.8], [1, 0.78]);
  const cardsY = interpolateAbs(frame, fps, s0, [34.8, 35.8], [0, -110]);
  const cardsOpacity = interpolateAbs(frame, fps, s0, [34.8, 35.8], [1, 0.45]);

  const roadmapSpring = springAtAbsSec(frame, fps, s0, 35.0, 14, 130);
  const roadmapY = interpolate(roadmapSpring, [0, 1], [80, 0], CLAMP);
  const roadmapOpacity = interpolateAbs(frame, fps, s0, [35.0, 35.7], [0, 1]);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 8} accentColor={COLORS.appNode} />

      <SceneHeader
        badge="One Size Does Not Fit All"
        badgeColor={COLORS.highlightAccent}
        title="Different Workloads Need Different Caching"
        subtitle="Would you use the same caching strategy for all three?"
      />

      {/* 3-Column Workload Contrast */}
      <div
        style={{
          position: 'absolute',
          top: 295,
          left: 72,
          right: 72,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 28,
          transform: `translateY(${cardsY}px) scale(${cardsScale})`,
          opacity: cardsOpacity,
        }}
      >
        {WORKLOADS.map((w, idx) => {
          const sp = springAtAbsSec(frame, fps, s0, w.cueSec, 13, 140);
          const op = interpolate(sp, [0, 0.35], [0, 1], CLAMP);
          const ty = interpolate(sp, [0, 1], [50, 0], CLAMP);

          return (
            <React.Fragment key={w.title}>
              <div
                style={{
                  width: 495,
                  backgroundColor: COLORS.surfaceCard,
                  border: `2px solid ${w.color}`,
                  borderRadius: 20,
                  padding: '28px 30px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 18,
                  opacity: op,
                  transform: `translateY(${ty}px)`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 14,
                      backgroundColor: `${w.color}1C`,
                      border: `1.5px solid ${w.color}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {w.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: FONTS.heading,
                        fontSize: 26,
                        fontWeight: 800,
                        color: COLORS.textPrimary,
                      }}
                    >
                      {w.title}
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 15,
                        fontWeight: 700,
                        color: w.color,
                        marginTop: 4,
                      }}
                    >
                      {w.tag}
                    </div>
                  </div>
                </div>

                {/* Read / Write Ratio Bar */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontFamily: FONTS.mono,
                      fontSize: 14,
                      color: COLORS.textSecondary,
                    }}
                  >
                    <span>READ {w.readPct}%</span>
                    <span>WRITE {w.writePct}%</span>
                  </div>
                  <div
                    style={{
                      width: '100%',
                      height: 12,
                      borderRadius: 999,
                      backgroundColor: COLORS.backgroundDeep,
                      overflow: 'hidden',
                      display: 'flex',
                    }}
                  >
                    <div
                      style={{
                        width: `${w.readPct * sp}%`,
                        height: '100%',
                        backgroundColor: COLORS.cyanAccent,
                      }}
                    />
                    <div
                      style={{
                        width: `${w.writePct * sp}%`,
                        height: '100%',
                        backgroundColor: COLORS.cacheNode,
                      }}
                    />
                  </div>
                </div>

                <div
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: 18,
                    color: COLORS.textSecondary,
                    lineHeight: 1.4,
                  }}
                >
                  {w.note}
                </div>
              </div>

              {/* Red != mismatch indicator between cards */}
              {idx < 2 && (
                <div
                  style={{
                    opacity: mismatchOpacity,
                    transform: `scale(${mismatchPulse})`,
                    width: 66,
                    height: 66,
                    borderRadius: '50%',
                    backgroundColor: '#7F1D1D',
                    border: `3px solid ${COLORS.missFailure}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONTS.mono,
                    fontSize: 32,
                    fontWeight: 900,
                    color: '#FECACA',
                    flexShrink: 0,
                  }}
                >
                  ≠
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* 4-Step Horizontal Roadmap (00:34–00:45 -> local 9–20s) */}
      <div
        style={{
          position: 'absolute',
          bottom: 108,
          left: 72,
          right: 72,
          opacity: roadmapOpacity,
          transform: `translateY(${roadmapY}px)`,
          backgroundColor: COLORS.surfaceCard,
          border: `2px solid ${COLORS.borderBright}`,
          borderRadius: 24,
          padding: '32px 40px',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              color: COLORS.cyanAccent,
              letterSpacing: '0.08em',
            }}
          >
            VIDEO ROADMAP
          </span>
          <span
            style={{
              fontFamily: FONTS.body,
              fontSize: 18,
              color: COLORS.textSecondary,
              fontWeight: 600,
            }}
          >
            From core intuition to senior interview structure
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18 }}>
          {ROADMAP.map((step, idx) => {
            const startF = absSecToLocalFrame(step.startSec, s0, fps);
            const endF = absSecToLocalFrame(step.endSec, s0, fps);
            const isActive = frame >= startF && frame < endF;
            return (
              <React.Fragment key={step.num}>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: isActive ? `${step.color}20` : COLORS.backgroundDeep,
                    border: `2px solid ${isActive ? step.color : COLORS.borderSubtle}`,
                    borderRadius: 16,
                    padding: '20px 22px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    transform: `scale(${isActive ? 1.03 : 1})`,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      backgroundColor: step.color,
                      color: COLORS.backgroundDeep,
                      fontFamily: FONTS.mono,
                      fontSize: 22,
                      fontWeight: 900,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {step.num}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: FONTS.heading,
                        fontSize: 22,
                        fontWeight: 800,
                        color: COLORS.textPrimary,
                      }}
                    >
                      {step.label}
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.body,
                        fontSize: 15,
                        color: COLORS.textSecondary,
                      }}
                    >
                      {step.sub}
                    </div>
                  </div>
                </div>
                {idx < ROADMAP.length - 1 && (
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 26,
                      color: COLORS.borderBright,
                      fontWeight: 800,
                    }}
                  >
                    →
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
