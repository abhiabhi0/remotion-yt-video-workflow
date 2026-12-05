// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene22.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, hexToRgba } from '../../design/techTheme';

export const Scene22: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const b1 = Math.round(dur * 0.05);
  const b2 = Math.round(dur * 0.25);
  const b3 = Math.round(dur * 0.72);

  const roomProg = spring({ frame: frame - b1, fps, config: TECH_THEME.springs.smooth });
  const bridgeProg = spring({ frame: frame - b3, fps, config: TECH_THEME.springs.smooth });

  const checks = [
    { label: '5 PILLARS', x: 520, delay: b2 },
    { label: 'TRADE-OFFS', x: 740, delay: b2 + 12 },
    { label: 'BALANCE', x: 960, delay: b2 + 24 },
    { label: 'SYSTEMS', x: 1180, delay: b2 + 36 },
    { label: 'NO MYTHS', x: 1400, delay: b2 + 48 },
  ];

  const zoom = interpolate(frame, [0, dur], [1.04, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        <g transform={`translate(960 390) scale(${zoom}) translate(-960 -390)`}>
          {/* Table baseline */}
          <line x1={260} y1={630} x2={1660} y2={630} stroke={TECH_THEME.colors.border} strokeWidth={6} strokeLinecap="round" opacity={roomProg} />

          {/* Steady cyan horizontal light bridge */}
          <line
            x1={420}
            y1={465}
            x2={420 + 1080 * bridgeProg}
            y2={465}
            stroke={TECH_THEME.colors.go}
            strokeWidth={6}
            strokeLinecap="round"
            opacity={bridgeProg}
          />
          <line
            x1={420}
            y1={465}
            x2={420 + 1080 * bridgeProg}
            y2={465}
            stroke={TECH_THEME.colors.go}
            strokeWidth={14}
            opacity={0.18 * bridgeProg}
            strokeLinecap="round"
          />

          {/* Left silhouette: Senior Candidate */}
          <g transform="translate(340 0)" opacity={roomProg}>
            <circle cx={0} cy={425} r={46} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.go} strokeWidth={3.5} />
            <path d="M -68 626 C -68 518, 68 518, 68 626 Z" fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.go} strokeWidth={3.5} />
            <text x={0} y={684} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.mono} fontSize={24}>
              SENIOR SIGNAL
            </text>
          </g>

          {/* Right silhouette: Interviewer */}
          <g transform="translate(1580 0)" opacity={roomProg}>
            <circle cx={0} cy={425} r={46} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3.5} />
            <path d="M -68 626 C -68 518, 68 518, 68 626 Z" fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3.5} />
            <text x={0} y={684} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={24}>
              STRONG HIRE
            </text>
          </g>

          {/* Five cascading emerald checkmarks */}
          {checks.map((c) => {
            const cp = spring({ frame: frame - c.delay, fps, config: TECH_THEME.springs.snappy });
            return (
              <g key={c.label} transform={`translate(${c.x} ${245 - (1 - cp) * 40}) scale(${cp})`} opacity={cp}>
                <circle cx={0} cy={0} r={44} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3.5} />
                <circle cx={0} cy={0} r={44} fill="none" stroke={accent} strokeWidth={9.5} opacity={0.18} />
                <path d="M -18 2 L -5 15 L 20 -14" fill="none" stroke={accent} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
                <text x={0} y={82} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={22} fontWeight={600}>
                  {c.label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};