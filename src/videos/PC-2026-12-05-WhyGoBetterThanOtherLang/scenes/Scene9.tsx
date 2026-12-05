// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene9.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame, hexToRgba } from '../../../design/techTheme';

const SCENE_START_SEC = 170;

export const Scene9: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 2:50 (170s) Expect the follow-up -> central Go hub
  // 2:55 (175s) Why not Java? -> JAVA node
  // 2:58 (178s) Why not C or Python? -> C / C++ & PYTHON nodes
  // 3:00 (180s) Keep your scope clear -> dashed scope box draws
  // 3:01 (181s) Typical backend services & systems (not universal dominance) -> NODE.JS & RUST + scope caption
  const bHub = getBeatFrame(170, SCENE_START_SEC, fps, dur);
  const bJava = getBeatFrame(175, SCENE_START_SEC, fps, dur);
  const bCPy = getBeatFrame(178, SCENE_START_SEC, fps, dur);
  const bScope = getBeatFrame(180, SCENE_START_SEC, fps, dur);
  const bRest = getBeatFrame(182, SCENE_START_SEC, fps, dur);

  const hubProg = spring({ frame: frame - bHub, fps, config: TECH_THEME.springs.snappy });
  const boxProg = interpolate(frame, [bScope, bScope + 45], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const perimeter = [
    { label: 'JAVA', x: 420, y: 220, delay: bJava },
    { label: 'C / C++', x: 1500, y: 220, delay: bCPy },
    { label: 'PYTHON', x: 360, y: 540, delay: bCPy + 12 },
    { label: 'NODE.JS', x: 1560, y: 540, delay: bRest },
    { label: 'RUST', x: 960, y: 635, delay: bRest + 12 },
  ];

  const boxPerimeter = 2 * (1520 + 620);

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Dashed Scope Boundary */}
        <rect
          x={200}
          y={80}
          width={1520}
          height={620}
          rx={24}
          fill={hexToRgba(TECH_THEME.colors.surface, 0.35)}
          stroke={TECH_THEME.colors.border}
          strokeWidth={3}
          strokeDasharray="16 12"
          strokeDashoffset={boxPerimeter * (1 - boxProg)}
          opacity={boxProg > 0 ? 1 : 0}
        />
        <text x={960} y={132} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={24} opacity={boxProg}>
          CLEAR SCOPE: BACKEND SERVICES &amp; SYSTEMS (NOT UNIVERSAL DOMINANCE)
        </text>

        {/* Radar beams + perimeter nodes */}
        {perimeter.map((p) => {
          const np = spring({ frame: frame - p.delay, fps, config: TECH_THEME.springs.snappy });
          const ex = interpolate(np, [0, 1], [960, p.x]);
          const ey = interpolate(np, [0, 1], [370, p.y]);
          return (
            <g key={p.label} opacity={np}>
              <line x1={960} y1={370} x2={ex} y2={ey} stroke={hexToRgba(accent, 0.7)} strokeWidth={3} strokeDasharray="8 8" />
              <g transform={`translate(${p.x} ${p.y}) scale(${np})`}>
                <rect x={-110} y={-40} width={220} height={80} rx={16} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3} />
                <rect x={-110} y={-40} width={220} height={80} rx={16} fill="none" stroke={accent} strokeWidth={9} opacity={0.18} />
                <text x={0} y={10} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={28} fontWeight={700}>
                  {p.label}
                </text>
              </g>
            </g>
          );
        })}

        {/* Central Go Hub */}
        <g transform={`translate(960 370) scale(${hubProg})`} opacity={hubProg}>
          <circle cx={0} cy={0} r={96} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.go} strokeWidth={4} />
          <circle cx={0} cy={0} r={96} fill="none" stroke={TECH_THEME.colors.go} strokeWidth={10} opacity={0.18} />
          <text x={0} y={14} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.sans} fontSize={44} fontWeight={700}>
            GO
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
