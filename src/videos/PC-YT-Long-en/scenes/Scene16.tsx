import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, getSceneByNumber } from './constants';
import {
  CLAMP,
  CanvasBackdrop,
  KeywordOverlay,
  SceneHeader,
  interpolateAbs,
  reachedAbsSec,
  springAtAbsSec,
  useLocalSec,
} from './Shared';

const SCENE = getSceneByNumber(16);

const FLOW_STEPS = [
  { label: 'Failure Threshold', sub: 'Crossed → Open', color: COLORS.failureRed, cue: 242.1 },
  { label: 'Recovery Period', sub: 'Cooldown wait', color: COLORS.warningAmber, cue: 247.3 },
  { label: 'Half-Open Probes', sub: 'Limited test calls', color: COLORS.warningAmber, cue: 249.6 },
  { label: 'Traffic Resumes', sub: 'Recovered → Closed', color: COLORS.successGreen, cue: 252.5 },
];

const BENEFITS = [
  { title: 'Failure Isolation', desc: 'Stops blast radius at the boundary', color: COLORS.healthyBlue, cue: 257.7 },
  { title: 'Fast Failure', desc: 'Immediate response instead of waiting', color: COLORS.failureRed, cue: 259.24 },
  { title: 'Lower Resource Usage', desc: 'Frees goroutines, sockets & memory', color: COLORS.requestCyan, cue: 260.6 },
  { title: 'Recovery Time', desc: 'Relieves pressure on unhealthy services', color: COLORS.successGreen, cue: 263.0 },
];

export const Scene16: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useLocalSec();
  const s0 = SCENE.startSeconds;

  const coreDoneOp = interpolateAbs(frame, fps, s0, [265.2, 265.8], [0, 1]);

  return (
    <AbsoluteFill>
      <CanvasBackdrop panX={sec * 5} panY={sec * 3} accentColor={COLORS.healthyBlue} />

      <SceneHeader
        badge="Interview Answer"
        badgeColor={COLORS.healthyBlue}
        title="Lifecycle Flow & Core Benefits"
        subtitle="How recovery transitions work and why the pattern protects distributed systems"
      />

      {/* Lifecycle Flow Strip inside Answer Card */}
      <div
        style={{
          position: 'absolute',
          top: 250,
          left: 110,
          right: 110,
          backgroundColor: COLORS.surfaceCard,
          border: `1.5px solid ${COLORS.borderBright}`,
          borderRadius: 20,
          padding: '26px 32px',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        {FLOW_STEPS.map((step, idx) => {
          const active = reachedAbsSec(frame, fps, s0, step.cue);
          const sp = springAtAbsSec(frame, fps, s0, step.cue, 15, 170);
          return (
            <React.Fragment key={step.label}>
              <div
                style={{
                  flex: 1,
                  padding: '18px 20px',
                  borderRadius: 14,
                  backgroundColor: COLORS.backgroundDeep,
                  border: `2px solid ${active ? step.color : COLORS.borderSubtle}`,
                  opacity: active ? 1 : 0.35,
                  transform: `scale(${interpolate(sp, [0, 1], [0.92, 1], CLAMP)})`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 800, color: step.color }}>
                  STEP 0{idx + 1}
                </span>
                <span style={{ fontFamily: FONTS.heading, fontSize: 21, fontWeight: 800, color: COLORS.textPrimary }}>
                  {step.label}
                </span>
                <span style={{ fontFamily: FONTS.body, fontSize: 16, color: COLORS.textSecondary }}>
                  {step.sub}
                </span>
              </div>
              {idx < FLOW_STEPS.length - 1 && (
                <span style={{ fontFamily: FONTS.mono, fontSize: 24, color: COLORS.textSecondary }}>→</span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* 4 Engineering Benefits Grid */}
      <div
        style={{
          position: 'absolute',
          top: 470,
          left: 110,
          right: 110,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24,
        }}
      >
        {BENEFITS.map((b) => {
          const active = reachedAbsSec(frame, fps, s0, b.cue);
          const sp = springAtAbsSec(frame, fps, s0, b.cue, 14, 180);
          const op = interpolateAbs(frame, fps, s0, [b.cue, b.cue + 0.3], [0.18, 1]);
          return (
            <div
              key={b.title}
              style={{
                backgroundColor: COLORS.surfaceCard,
                border: `2px solid ${active ? b.color : COLORS.borderSubtle}`,
                borderLeft: `7px solid ${b.color}`,
                borderRadius: 18,
                padding: '26px 32px',
                opacity: op,
                transform: `translateY(${interpolate(sp, [0, 1], [14, 0], CLAMP)}px)`,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ fontFamily: FONTS.heading, fontSize: 27, fontWeight: 800, color: COLORS.textPrimary }}>
                {b.title}
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 19, color: COLORS.textSecondary }}>
                {b.desc}
              </div>
            </div>
          );
        })}
      </div>

      <KeywordOverlay
        text="ISOLATION • FAST FAILURE • RECOVERY"
        subtext="Core benefits of the Circuit Breaker Pattern"
        color={COLORS.healthyBlue}
        opacity={coreDoneOp}
      />
    </AbsoluteFill>
  );
};
