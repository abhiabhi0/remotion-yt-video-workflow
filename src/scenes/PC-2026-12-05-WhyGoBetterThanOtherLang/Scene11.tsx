// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene11.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, hexToRgba } from '../../design/techTheme';

export const Scene11: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const b1 = Math.round(dur * 0.05);
  const b2 = Math.round(dur * 0.30);
  const b3 = Math.round(dur * 0.58);
  const b4 = Math.round(dur * 0.80);

  const leftProg = spring({ frame: frame - b1, fps, config: TECH_THEME.springs.smooth });
  const gearProg = spring({ frame: frame - b2, fps, config: TECH_THEME.springs.snappy });
  const rightProg = spring({ frame: frame - b3, fps, config: TECH_THEME.springs.smooth });
  const traceProg = interpolate(frame, [b3, b4], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const spin = frame * 2.4;

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        <line x1={960} y1={90} x2={960} y2={690} stroke={TECH_THEME.colors.border} strokeWidth={3} strokeDasharray="10 10" />

        {/* Left: Go Automated GC + Productive Engine */}
        <g opacity={leftProg}>
          <text x={520} y={110} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.sans} fontSize={40} fontWeight={700}>
            GO PRODUCTIVITY
          </text>
          <g transform="translate(520 385)">
            <circle cx={0} cy={0} r={175} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.go} strokeWidth={4} strokeDasharray="48 18" transform={`rotate(${spin})`} />
            <circle cx={0} cy={0} r={175} fill="none" stroke={TECH_THEME.colors.go} strokeWidth={10} opacity={0.18} />
            <circle cx={0} cy={0} r={92} fill={hexToRgba(TECH_THEME.colors.go, 0.14)} stroke={TECH_THEME.colors.go} strokeWidth={3} />
            <text x={0} y={-6} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={30} fontWeight={700}>
              AUTO GC
            </text>
            <text x={0} y={28} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={22} opacity={gearProg}>
              FAST BUILDS
            </text>
          </g>
          <text x={520} y={640} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={24} opacity={gearProg}>
            FOCUS ON BUSINESS LOGIC
          </text>
        </g>

        {/* Right: C++ Precision Microchip & Memory Grid */}
        <g opacity={rightProg}>
          <text x={1400} y={110} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.sans} fontSize={40} fontWeight={700}>
            C++ CONTROL
          </text>
          <g transform="translate(1400 385)">
            {/* Pins */}
            {[-120, -60, 0, 60, 120].map((offset) => (
              <g key={offset}>
                <line x1={offset} y1={-175} x2={offset} y2={-135} stroke={accent} strokeWidth={5} />
                <line x1={offset} y1={135} x2={offset} y2={175} stroke={accent} strokeWidth={5} />
                <line x1={-195} y1={offset * 0.8} x2={-155} y2={offset * 0.8} stroke={accent} strokeWidth={5} />
                <line x1={155} y1={offset * 0.8} x2={195} y2={offset * 0.8} stroke={accent} strokeWidth={5} />
              </g>
            ))}
            <rect x={-155} y={-135} width={310} height={270} rx={20} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3.5} />
            <rect x={-155} y={-135} width={310} height={270} rx={20} fill="none" stroke={accent} strokeWidth={9.5} opacity={0.18} />
            <path
              d="M -110 -65 H 110 M -110 0 H 110 M -110 65 H 110"
              stroke={hexToRgba(accent, 0.45)}
              strokeWidth={2.5}
              strokeDasharray="220"
              strokeDashoffset={220 * (1 - traceProg)}
            />
            <text x={0} y={-12} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={28} fontWeight={700}>
              0x7FFE_A0
            </text>
            <text x={0} y={32} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
              ZERO-COST HW
            </text>
          </g>
          <text x={1400} y={640} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={24}>
            ENGINES · EMBEDDED · OS
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};