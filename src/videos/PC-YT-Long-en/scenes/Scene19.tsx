import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  CLAMP,
  CanvasBackdrop,
  SceneHeader,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(19);

const LAYERS = [
  {
    num: '01',
    name: 'Timeouts',
    role: 'Bound maximum wait per call so threads never hang indefinitely.',
    color: COLORS.requestCyan,
    cue: 301.2,
  },
  {
    num: '02',
    name: 'Controlled Retries',
    role: 'Retry only transient errors with backoff + jitter and strict caps.',
    color: COLORS.warningAmber,
    cue: 302.7,
  },
  {
    num: '03',
    name: 'Circuit Breaker',
    role: 'Stop sending requests altogether once failure rate crosses threshold.',
    color: COLORS.failureRed,
    cue: 299.8,
  },
  {
    num: '04',
    name: 'Bulkheads',
    role: 'Isolate connection pools per dependency so one failure stays contained.',
    color: COLORS.databaseNode,
    cue: 304.0,
  },
];

export const Scene19: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 5} panY={sec * 3} accentColor={COLORS.databaseNode} />

      <SceneHeader
        badge="Defense in Depth"
        badgeColor={COLORS.databaseNode}
        title="Complementary Resilience Mechanisms"
        subtitle="Circuit breakers work best alongside timeouts, controlled retries, and bulkheads"
      />

      <div
        style={{
          position: 'absolute',
          top: 290,
          left: 110,
          right: 110,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
        }}
      >
        {LAYERS.map((layer) => {
          const active = reachedAbsSec(frame, fps, s0, layer.cue);
          const sp = springAtAbsSec(frame, fps, s0, layer.cue, 14, 190);
          const op = interpolateAbs(frame, fps, s0, [layer.cue, layer.cue + 0.25], [0.25, 1]);
          return (
            <div
              key={layer.name}
              style={{
                backgroundColor: COLORS.surfaceCard,
                border: `2px solid ${active ? layer.color : COLORS.borderSubtle}`,
                borderTop: `6px solid ${layer.color}`,
                borderRadius: 20,
                padding: '32px 34px',
                opacity: op,
                transform: `scale(${interpolate(sp, [0, 1], [0.92, 1], CLAMP)})`,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 800, color: layer.color }}>
                  LAYER {layer.num}
                </span>
                <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: layer.color }} />
              </div>
              <div style={{ fontFamily: FONTS.heading, fontSize: 32, fontWeight: 800, color: COLORS.textPrimary }}>
                {layer.name}
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 20, color: COLORS.textSecondary, lineHeight: 1.45 }}>
                {layer.role}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
