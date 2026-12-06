// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene3.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getBeatFrame, hexToRgba } from '../../../design/techTheme';

const SCENE_START_SEC = 43;

export const Scene3: React.FC<TechSceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 0:43 (43s) Not asking to crown a winner -> beam levels
  // 0:46 (46s) Testing three things -> header appears
  // 0:48 (48s) Why Go was designed + practical advantages in real systems -> Cards 1 & 2
  // 0:53 (53s) Architectural maturity to talk honestly about trade-offs -> Card 3
  const b1 = getBeatFrame(43, SCENE_START_SEC, fps, dur);
  const b2 = getBeatFrame(46, SCENE_START_SEC, fps, dur);
  const b3 = getBeatFrame(48, SCENE_START_SEC, fps, dur);
  const b3b = getBeatFrame(50.5, SCENE_START_SEC, fps, dur);
  const b4 = getBeatFrame(53, SCENE_START_SEC, fps, dur);

  const levelProg = spring({ frame: frame - b1, fps, config: TECH_THEME.springs.smooth });
  const headerProg = spring({ frame: frame - b2, fps, config: TECH_THEME.springs.snappy });
  const beamAngle = interpolate(levelProg, [0, 1], [-12, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cards = [
    { x: 420, title: 'DESIGN INTENT', sub: 'WHY GO EXISTS', color: TECH_THEME.colors.go, beat: b3 },
    { x: 960, title: 'REAL SYSTEMS', sub: 'PRACTICAL GAINS', color: TECH_THEME.colors.win, beat: b3b },
    { x: 1500, title: 'TRADE-OFFS', sub: 'ARCHITECTURAL MATURITY', color: TECH_THEME.colors.tradeoff, beat: b4 },
  ];

  const hexPoints = (cx: number, cy: number, r: number) =>
    Array.from({ length: 6 })
      .map((_, i) => {
        const a = ((60 * i - 30) * Math.PI) / 180;
        return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
      })
      .join(' ');

  const conn1 = spring({ frame: frame - b3b, fps, config: TECH_THEME.springs.snappy });
  const conn2 = spring({ frame: frame - b4, fps, config: TECH_THEME.springs.snappy });

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Leveling baseline */}
        <g transform={`rotate(${beamAngle} 960 660)`} opacity={levelProg}>
          <line x1={220} y1={660} x2={1700} y2={660} stroke={TECH_THEME.colors.border} strokeWidth={5} strokeLinecap="round" />
          <line x1={220} y1={660} x2={1700} y2={660} stroke={TECH_THEME.colors.go} strokeWidth={11} opacity={0.18} strokeLinecap="round" />
          <circle cx={960} cy={660} r={10} fill={TECH_THEME.colors.go} />
        </g>

        {/* Cyan connector rails between hexagons */}
        <line x1={610} y1={350} x2={610 + 160 * conn1} y2={350} stroke={TECH_THEME.colors.go} strokeWidth={4} />
        <line x1={610} y1={350} x2={610 + 160 * conn1} y2={350} stroke={TECH_THEME.colors.go} strokeWidth={10} opacity={0.18} />
        <line x1={1150} y1={350} x2={1150 + 160 * conn2} y2={350} stroke={TECH_THEME.colors.go} strokeWidth={4} />
        <line x1={1150} y1={350} x2={1150 + 160 * conn2} y2={350} stroke={TECH_THEME.colors.go} strokeWidth={10} opacity={0.18} />

        {cards.map((c, idx) => {
          const p = spring({ frame: frame - c.beat, fps, config: TECH_THEME.springs.snappy });
          const dy = interpolate(p, [0, 1], [90, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <g key={c.title} transform={`translate(0 ${dy})`} opacity={p}>
              <polygon
                points={hexPoints(c.x, 350, 195)}
                fill={TECH_THEME.colors.surface}
                stroke={hexToRgba(c.color, 0.7)}
                strokeWidth={3.5}
              />
              <polygon
                points={hexPoints(c.x, 350, 195)}
                fill="none"
                stroke={c.color}
                strokeWidth={9.5}
                opacity={0.18}
              />

              {/* Custom icon per card */}
              {idx === 0 && (
                <g transform={`translate(${c.x} 275)`}>
                  <circle cx={0} cy={0} r={44} fill="none" stroke={c.color} strokeWidth={3} />
                  <polygon points="0,-32 12,0 0,32 -12,0" fill={hexToRgba(c.color, 0.25)} stroke={c.color} strokeWidth={2.5} />
                </g>
              )}
              {idx === 1 && (
                <g transform={`translate(${c.x} 275)`}>
                  <rect x={-48} y={-36} width={96} height={20} rx={5} fill={hexToRgba(c.color, 0.2)} stroke={c.color} strokeWidth={2.5} />
                  <rect x={-48} y={-8} width={96} height={20} rx={5} fill={hexToRgba(c.color, 0.2)} stroke={c.color} strokeWidth={2.5} />
                  <rect x={-48} y={20} width={96} height={20} rx={5} fill={hexToRgba(c.color, 0.2)} stroke={c.color} strokeWidth={2.5} />
                </g>
              )}
              {idx === 2 && (
                <g transform={`translate(${c.x} 275)`}>
                  <line x1={-48} y1={0} x2={48} y2={0} stroke={c.color} strokeWidth={4} strokeLinecap="round" />
                  <polygon points="0,4 -16,32 16,32" fill={hexToRgba(c.color, 0.25)} stroke={c.color} strokeWidth={2.5} />
                  <circle cx={-38} cy={-16} r={10} fill={c.color} />
                  <circle cx={38} cy={-16} r={10} fill={c.color} />
                </g>
              )}

              <text x={c.x} y={388} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={32} fontWeight={700}>
                {c.title}
              </text>
              <text x={c.x} y={428} textAnchor="middle" fill={c.color} fontFamily={TECH_THEME.fonts.mono} fontSize={20} fontWeight={600}>
                {c.sub}
              </text>
            </g>
          );
        })}

        {/* Header */}
        <text x={960} y={82} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={24} opacity={headerProg}>
          TESTING 3 EVALUATION AXES (NOT CROWNING A WINNER)
        </text>
      </svg>
    </AbsoluteFill>
  );
};
