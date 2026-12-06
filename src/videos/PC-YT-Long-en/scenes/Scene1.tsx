// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene1.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame } from '../../../design/techTheme';

const SCENE_START_SEC = 0;

export const Scene1: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const entryOpacity = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const stageOpacity = entryOpacity * exitOpacity;

  // Transcript beats: 0:00 (0s), 0:04 (4s), 0:08 (8s), 0:15 (15s)
  const b1 = getBeatFrame(0, SCENE_START_SEC, fps, dur);
  const b2 = getBeatFrame(4, SCENE_START_SEC, fps, dur);
  const b3 = getBeatFrame(8, SCENE_START_SEC, fps, dur);
  const b4 = getBeatFrame(15, SCENE_START_SEC, fps, dur);

  const tableProg = spring({ frame: frame - b1, fps, config: TECH_THEME.springs.smooth });
  const bubbleProg = spring({ frame: frame - b2, fps, config: TECH_THEME.springs.snappy });
  const orbitProg = spring({ frame: frame - b3, fps, config: TECH_THEME.springs.smooth });
  const warnProg = spring({ frame: frame - b4, fps, config: TECH_THEME.springs.impact });

  const zoom = interpolate(frame, [0, dur], [1, 1.045], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const orbiters = [
    { label: 'JAVA', angle: -145, rx: 350, ry: 175, color: TECH_THEME.colors.tradeoff },
    { label: 'C / C++', angle: -35, rx: 350, ry: 175, color: TECH_THEME.colors.textSecondary },
    { label: 'PYTHON', angle: 145, rx: 350, ry: 175, color: TECH_THEME.colors.tradeoff },
    { label: 'OTHERS', angle: 35, rx: 350, ry: 175, color: TECH_THEME.colors.textSecondary },
  ];

  const warnRadius = interpolate(warnProg, [0, 1], [150, 295], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const warnAlpha = interpolate(warnProg, [0, 0.3, 1], [0, 0.85, 0.45], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        <g transform={`translate(960 390) scale(${zoom}) translate(-960 -390)`}>
          {/* Minute 40 context pill */}
          <g opacity={tableProg}>
            <rect x={835} y={44} width={250} height={40} rx={20} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.border} strokeWidth={2} />
            <text x={960} y={71} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={20} fontWeight={600}>
              MIN 40:00 · INTERVIEW
            </text>
          </g>

          {/* Interview table baseline */}
          <line
            x1={960 - 660 * tableProg}
            y1={640}
            x2={960 + 660 * tableProg}
            y2={640}
            stroke={TECH_THEME.colors.border}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <line
            x1={960 - 660 * tableProg}
            y1={640}
            x2={960 + 660 * tableProg}
            y2={640}
            stroke={TECH_THEME.colors.go}
            strokeWidth={12}
            opacity={0.18 * tableProg}
            strokeLinecap="round"
          />

          {/* Left silhouette: Candidate */}
          <g transform={`translate(${interpolate(tableProg, [0, 1], [220, 340])}, 0)`} opacity={tableProg}>
            <circle cx={0} cy={430} r={46} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.go} strokeWidth={3} />
            <path d="M -68 636 C -68 525, 68 525, 68 636 Z" fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.go} strokeWidth={3} />
            <text x={0} y={692} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={24}>
              CANDIDATE
            </text>
          </g>

          {/* Right silhouette: Interviewer */}
          <g transform={`translate(${interpolate(tableProg, [0, 1], [1700, 1580])}, 0)`} opacity={tableProg}>
            <circle cx={0} cy={430} r={46} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.textSecondary} strokeWidth={3} />
            <path d="M -68 636 C -68 525, 68 525, 68 636 Z" fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.textSecondary} strokeWidth={3} />
            <text x={0} y={692} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={24}>
              INTERVIEWER
            </text>
          </g>

          {/* Orbit ring */}
          <ellipse
            cx={960}
            cy={320}
            rx={350}
            ry={175}
            fill="none"
            stroke={TECH_THEME.colors.mutedTrack}
            strokeWidth={2}
            strokeDasharray="10 10"
            opacity={orbitProg}
          />

          {/* Four orbiting language emblems */}
          {orbiters.map((item, idx) => {
            const rad = ((item.angle + frame * 0.25) * Math.PI) / 180;
            const cx = 960 + Math.cos(rad) * item.rx * orbitProg;
            const cy = 320 + Math.sin(rad) * item.ry * orbitProg;
            const pulse = 1 + Math.sin(frame * 0.1 + idx * 1.4) * 0.06;
            return (
              <g key={item.label} transform={`translate(${cx} ${cy}) scale(${pulse * orbitProg})`} opacity={orbitProg}>
                <rect x={-78} y={-32} width={156} height={64} rx={14} fill={TECH_THEME.colors.surface} stroke={item.color} strokeWidth={2.5} />
                <rect x={-78} y={-32} width={156} height={64} rx={14} fill="none" stroke={item.color} strokeWidth={8.5} opacity={0.18} />
                <text x={0} y={9} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={24} fontWeight={600}>
                  {item.label}
                </text>
              </g>
            );
          })}

          {/* Expanding coral warning ring */}
          {frame >= b4 && (
            <g opacity={warnAlpha}>
              <circle cx={960} cy={320} r={warnRadius} fill="none" stroke={accent} strokeWidth={4} strokeDasharray="16 10" />
              <circle cx={960} cy={320} r={warnRadius} fill="none" stroke={accent} strokeWidth={10} opacity={0.18} />
              <text x={960} y={566} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700}>
                NEXT 30s: HIGH-RISK TRAP
              </text>
            </g>
          )}

          {/* Central glowing Go cyan speech-bubble frame */}
          <g transform={`translate(960 320) scale(${bubbleProg}) translate(-960 -320)`} opacity={bubbleProg}>
            <rect
              x={745}
              y={220}
              width={430}
              height={176}
              rx={24}
              fill={TECH_THEME.colors.surface}
              stroke={TECH_THEME.colors.go}
              strokeWidth={3.5}
            />
            <rect
              x={745}
              y={220}
              width={430}
              height={176}
              rx={24}
              fill="none"
              stroke={TECH_THEME.colors.go}
              strokeWidth={9.5}
              opacity={0.18}
            />
            <path d="M 1030 396 L 1075 434 L 1068 396 Z" fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.go} strokeWidth={3} />
            <text x={960} y={294} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.sans} fontSize={44} fontWeight={700}>
              WHY GO?
            </text>
            <text x={960} y={346} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={24}>
              DECEPTIVELY SIMPLE
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
