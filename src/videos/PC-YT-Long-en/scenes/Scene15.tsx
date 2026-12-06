// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene15.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame, hexToRgba } from '../../../design/techTheme';

const SCENE_START_SEC = 300;

export const Scene15: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 5:00 (300s) Picture a triangle with three engineering goals -> triangle outline
  // 5:04 (304s) Performance through native compilation
  // 5:06 (306s) Concurrency through goroutines
  // 5:08 (308s) Simplicity through maintainable code
  // 5:10 (310s) Most languages push toward 1 or 2 corners
  // 5:15 (315s) Go sits right in the equilibrium
  const bTri = getBeatFrame(300, SCENE_START_SEC, fps, dur);
  const bPerf = getBeatFrame(304, SCENE_START_SEC, fps, dur);
  const bConc = getBeatFrame(306, SCENE_START_SEC, fps, dur);
  const bSimp = getBeatFrame(308, SCENE_START_SEC, fps, dur);
  const bEq = getBeatFrame(315, SCENE_START_SEC, fps, dur);

  const triProg = spring({ frame: frame - bTri, fps, config: TECH_THEME.springs.smooth });
  const v1 = spring({ frame: frame - bPerf, fps, config: TECH_THEME.springs.snappy });
  const v2 = spring({ frame: frame - bConc, fps, config: TECH_THEME.springs.snappy });
  const v3 = spring({ frame: frame - bSimp, fps, config: TECH_THEME.springs.snappy });
  const centerProg = spring({ frame: frame - bEq, fps, config: TECH_THEME.springs.smooth });

  const top = { x: 960, y: 120, label: 'PERFORMANCE', sub: 'NATIVE COMPILATION', prog: v1 };
  const left = { x: 540, y: 635, label: 'CONCURRENCY', sub: 'GOROUTINES', prog: v2 };
  const right = { x: 1380, y: 635, label: 'SIMPLICITY', sub: 'MAINTAINABLE CODE', prog: v3 };
  const cx = 960;
  const cy = 463;

  const ringRot = interpolate(frame, [0, dur], [0, 180], { easing: Easing.linear });

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Triangle outline */}
        <polygon
          points={`${top.x},${top.y} ${right.x},${right.y} ${left.x},${left.y}`}
          fill={hexToRgba(accent, 0.06)}
          stroke={accent}
          strokeWidth={4}
          opacity={triProg}
        />
        <polygon
          points={`${top.x},${top.y} ${right.x},${right.y} ${left.x},${left.y}`}
          fill="none"
          stroke={accent}
          strokeWidth={10}
          opacity={0.18 * triProg}
        />

        {/* Energy lines to centroid */}
        {[top, left, right].map((v) => (
          <line
            key={v.label}
            x1={v.x}
            y1={v.y}
            x2={interpolate(centerProg, [0, 1], [v.x, cx])}
            y2={interpolate(centerProg, [0, 1], [v.y, cy])}
            stroke={TECH_THEME.colors.win}
            strokeWidth={3}
            strokeDasharray="10 8"
            opacity={centerProg}
          />
        ))}

        {/* Calibration crosshairs & equilibrium core */}
        <g transform={`translate(${cx} ${cy}) scale(${centerProg})`} opacity={centerProg}>
          <line x1={-120} y1={0} x2={120} y2={0} stroke={TECH_THEME.colors.mutedTrack} strokeWidth={2} />
          <line x1={0} y1={-120} x2={0} y2={120} stroke={TECH_THEME.colors.mutedTrack} strokeWidth={2} />
          <circle cx={0} cy={0} r={88} fill="none" stroke={accent} strokeWidth={3.5} strokeDasharray="24 12" transform={`rotate(${ringRot})`} />
          <circle cx={0} cy={0} r={62} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.win} strokeWidth={4} />
          <circle cx={0} cy={0} r={62} fill="none" stroke={TECH_THEME.colors.win} strokeWidth={10} opacity={0.18} />
          <text x={0} y={14} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.sans} fontSize={40} fontWeight={700}>
            GO
          </text>
        </g>

        {/* Three glowing emerald vertices */}
        {[
          { ...top, tx: 960, ty: 66, align: 'middle' as const },
          { ...left, tx: 375, ty: 635, align: 'end' as const },
          { ...right, tx: 1545, ty: 635, align: 'start' as const },
        ].map((v) => (
          <g key={v.label} opacity={v.prog}>
            <circle cx={v.x} cy={v.y} r={24 * v.prog} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.win} strokeWidth={4} />
            <circle cx={v.x} cy={v.y} r={24 * v.prog} fill="none" stroke={TECH_THEME.colors.win} strokeWidth={10} opacity={0.18} />
            <text x={v.tx} y={v.ty} textAnchor={v.align} fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={32} fontWeight={700}>
              {v.label}
            </text>
            <text x={v.tx} y={v.ty + 32} textAnchor={v.align} fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={20}>
              {v.sub}
            </text>
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
