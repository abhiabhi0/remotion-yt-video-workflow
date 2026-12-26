import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../../pc-circuit-breaker/long-en/scenes/constants';
import {
  CLAMP,
  WB,
  WhiteboardStage,
  interpAbs,
  reachAbs,
  springAbs,
} from './MigrationPrimitives';

const S0 = 276.0;

interface AnswerPillar {
  title: string;
  accent: string;
  startSec: number;
  bullets: { text: string; sec: number }[];
}

const PILLARS: AnswerPillar[] = [
  {
    title: 'Availability Requirements',
    accent: WB.indigo,
    startSec: 279.93,
    bullets: [
      { text: 'Reads & writes both stay up?', sec: 283.92 },
      { text: 'Acceptable latency & errors', sec: 287.06 },
    ],
  },
  {
    title: 'API Compatibility & Rollout',
    accent: WB.cyan,
    startSec: 290.88,
    bullets: [
      { text: 'Preserve contract across versions', sec: 292.1 },
      { text: 'Version breaking changes; migrate first', sec: 298.45 },
      { text: 'Gradual rollout & drain in-flight', sec: 303.71 },
    ],
  },
  {
    title: 'Expand · Migrate · Contract',
    accent: WB.amber,
    startSec: 311.76,
    bullets: [
      { text: 'Add schema + dual-write all writers', sec: 315.46 },
      { text: 'Batch backfill & validate rows', sec: 322.48 },
      { text: 'Gradual read cutover; keep dual-writes', sec: 327.27 },
      { text: 'Drop old schema once unused', sec: 333.07 },
    ],
  },
  {
    title: 'Whole-DB CDC & Cutover',
    accent: WB.emerald,
    startSec: 337.56,
    bullets: [
      { text: 'Consistent snapshot + CDC stream', sec: 339.9 },
      { text: 'Single-writer handoff & catch-up check', sec: 344.52 },
    ],
  },
];

export const MigrationScene11InterviewAnswer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // WhisperX cues:
  // 276.31 -> 279.27: So here's how I'd answer the original question in the interview.
  // 279.93 -> 290.40: Availability
  // 290.88 -> 311.14: API compatibility & rollout
  // 311.76 -> 337.06: Expand, Migrate, Contract
  // 337.56 -> 354.14: Whole-DB CDC & cutover
  // 354.86 -> 359.97: Before starting, I'd define what we monitor, what makes us pause, and how we recover at each stage.

  const questionOp = interpAbs(frame, fps, S0, [276.2, 277.0], [0, 1]);
  const monitorOp = interpAbs(frame, fps, S0, [354.8, 355.6], [0, 1]);
  const monitorScale = interpolate(
    springAbs(frame, fps, S0, 354.86, { damping: 20, stiffness: 150 }),
    [0, 1],
    [0.95, 1],
    CLAMP
  );

  const monitorItems = [
    { label: 'What to monitor', sec: 355.8, color: WB.cyan },
    { label: 'What makes us pause', sec: 357.1, color: WB.amber },
    { label: 'How we recover at each stage', sec: 358.3, color: WB.emerald },
  ];

  return (
    <AbsoluteFill>
      <WhiteboardStage accent={reachAbs(frame, fps, S0, 354.8) ? WB.emerald : WB.cyan}>
        {/* Original Interview Question Returned at Top */}
        <div
          style={{
            position: 'absolute',
            top: 52,
            left: 88,
            right: 88,
            padding: '20px 32px',
            borderRadius: 18,
            backgroundColor: WB.surface,
            border: `1.5px solid ${WB.borderBright}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
            opacity: questionOp,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                color: WB.cyanBright,
              }}
            >
              INTERVIEW ANSWER BLUEPRINT
            </span>
            <h2
              style={{
                margin: 0,
                fontFamily: FONTS.heading,
                fontSize: 36,
                fontWeight: 700,
                color: WB.text,
                letterSpacing: '-0.02em',
              }}
            >
              How do you design a zero-downtime API and database migration?
            </h2>
          </div>
        </div>

        {/* 4 Progressive Pillars in Exact Spoken Order */}
        <div
          style={{
            position: 'absolute',
            top: 205,
            left: 88,
            right: 88,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 26,
          }}
        >
          {PILLARS.map((pillar, idx) => {
            const visible = reachAbs(frame, fps, S0, pillar.startSec - 0.1);
            const cardOp = interpAbs(frame, fps, S0, [pillar.startSec - 0.1, pillar.startSec + 0.45], [0, 1]);
            const cardScale = interpolate(
              springAbs(frame, fps, S0, pillar.startSec, { damping: 20, stiffness: 145 }),
              [0, 1],
              [0.95, 1],
              CLAMP
            );
            const isCurrent =
              visible &&
              (idx === PILLARS.length - 1
                ? !reachAbs(frame, fps, S0, 354.8)
                : !reachAbs(frame, fps, S0, PILLARS[idx + 1].startSec - 0.1));

            return (
              <div
                key={pillar.title}
                style={{
                  minHeight: 300,
                  padding: '26px 30px',
                  borderRadius: 20,
                  backgroundColor: isCurrent ? WB.surfaceAlt : WB.surface,
                  border: `2px solid ${isCurrent ? pillar.accent : visible ? WB.borderBright : WB.border}`,
                  boxShadow: isCurrent ? `0 20px 50px rgba(0,0,0,0.48)` : 'none',
                  opacity: visible ? cardOp : 0.14,
                  transform: `scale(${visible ? cardScale : 0.97})`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    borderBottom: `1px solid ${WB.border}`,
                    paddingBottom: 12,
                  }}
                >
                  <span
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      backgroundColor: pillar.accent,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: FONTS.heading,
                      fontSize: 28,
                      fontWeight: 700,
                      color: WB.text,
                    }}
                  >
                    {pillar.title}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {pillar.bullets.map((b) => {
                    const bOp = interpAbs(frame, fps, S0, [b.sec - 0.1, b.sec + 0.35], [0, 1]);
                    return (
                      <div
                        key={b.text}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          opacity: bOp,
                          fontFamily: FONTS.body,
                          fontSize: 23,
                          fontWeight: 500,
                          color: WB.textBody,
                          lineHeight: 1.35,
                        }}
                      >
                        <span style={{ color: pillar.accent, fontWeight: 700 }}>•</span>
                        <span>{b.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Anchor: Monitoring, Pause Triggers & Recovery per Stage */}
        <div
          style={{
            position: 'absolute',
            bottom: 54,
            left: 88,
            right: 88,
            padding: '18px 26px',
            borderRadius: 18,
            backgroundColor: '#0D211B',
            border: `2px solid ${WB.emerald}`,
            boxShadow: '0 18px 46px rgba(0,0,0,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 18,
            opacity: monitorOp,
            transform: `scale(${monitorScale})`,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 17,
              fontWeight: 700,
              color: WB.emeraldBright,
              whiteSpace: 'nowrap',
            }}
          >
            BEFORE STARTING → DEFINE:
          </span>

          <div style={{ display: 'flex', gap: 14, flex: 1, justifyContent: 'flex-end' }}>
            {monitorItems.map((m) => {
              const itemOp = interpAbs(frame, fps, S0, [m.sec - 0.1, m.sec + 0.35], [0, 1]);
              return (
                <div
                  key={m.label}
                  style={{
                    padding: '9px 18px',
                    borderRadius: 12,
                    backgroundColor: WB.bgDeep,
                    border: `1.5px solid ${m.color}`,
                    fontFamily: FONTS.heading,
                    fontSize: 19,
                    fontWeight: 700,
                    color: WB.text,
                    opacity: itemOp,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {m.label}
                </div>
              );
            })}
          </div>
        </div>
      </WhiteboardStage>
    </AbsoluteFill>
  );
};
