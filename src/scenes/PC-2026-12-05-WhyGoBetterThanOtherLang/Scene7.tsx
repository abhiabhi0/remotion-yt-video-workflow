// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene7.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, hexToRgba } from '../../design/techTheme';

export const Scene7: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const b1 = Math.round(dur * 0.05);
  const b2 = Math.round(dur * 0.30);
  const b3 = Math.round(dur * 0.56);
  const b4 = Math.round(dur * 0.78);

  const trackProg = interpolate(frame, [b1, b4], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const checkProg = spring({ frame: frame - b4, fps, config: TECH_THEME.springs.snappy });

  const nodes = [
    { x: 340, cmd: 'gofmt', sub: 'AUTO FORMAT', beat: b1 },
    { x: 760, cmd: 'go test', sub: 'BUILT-IN TESTS', beat: b2 },
    { x: 1180, cmd: 'go build', sub: 'FAST COMPILE', beat: b3 },
  ];

  const stopwatchCirc = 2 * Math.PI * 76;
  const stopwatchOffset = stopwatchCirc * (1 - trackProg);
  const pulseX = interpolate(trackProg, [0, 1], [220, 1580]);

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Background track */}
        <line x1={220} y1={420} x2={1580} y2={420} stroke={TECH_THEME.colors.border} strokeWidth={8} strokeLinecap="round" />
        {/* Active progress track */}
        <line x1={220} y1={420} x2={pulseX} y2={420} stroke={accent} strokeWidth={8} strokeLinecap="round" />
        <line x1={220} y1={420} x2={pulseX} y2={420} stroke={accent} strokeWidth={14} opacity={0.18} strokeLinecap="round" />

        {/* Luminous traveling pulse */}
        <circle cx={pulseX} cy={420} r={14} fill={TECH_THEME.colors.win} />
        <circle cx={pulseX} cy={420} r={22} fill="none" stroke={TECH_THEME.colors.win} strokeWidth={6} opacity={0.18} />

        {/* Three terminal pill nodes */}
        {nodes.map((n) => {
          const lit = spring({ frame: frame - n.beat, fps, config: TECH_THEME.springs.snappy });
          const color = lit > 0.5 ? TECH_THEME.colors.win : accent;
          return (
            <g key={n.cmd} transform={`translate(${n.x} 420) scale(${0.92 + 0.08 * lit})`}>
              <rect x={-145} y={-68} width={290} height={136} rx={28} fill={TECH_THEME.colors.surface} stroke={color} strokeWidth={3.5} />
              <rect x={-145} y={-68} width={290} height={136} rx={28} fill="none" stroke={color} strokeWidth={9.5} opacity={0.18} />
              <text x={0} y={-4} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={34} fontWeight={700}>
                {n.cmd}
              </text>
              <text x={0} y={38} textAnchor="middle" fill={color} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
                {n.sub}
              </text>
            </g>
          );
        })}

        {/* CI/CD Green Checkmark Circle */}
        <g transform={`translate(1600 420) scale(${0.85 + 0.15 * checkProg})`}>
          <circle cx={0} cy={0} r={84} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.win} strokeWidth={4} />
          <circle cx={0} cy={0} r={84} fill="none" stroke={TECH_THEME.colors.win} strokeWidth={10} opacity={0.18 * checkProg} />
          <path d="M -32 4 L -8 28 L 36 -24" fill="none" stroke={TECH_THEME.colors.win} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={checkProg} />
          <text x={0} y={128} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={24} fontWeight={700}>
            CI/CD READY
          </text>
        </g>

        {/* Minimalist Stopwatch Arc above */}
        <g transform="translate(960 175)">
          <circle cx={0} cy={0} r={76} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.border} strokeWidth={6} />
          <circle
            cx={0}
            cy={0}
            r={76}
            fill="none"
            stroke={accent}
            strokeWidth={7}
            strokeDasharray={stopwatchCirc}
            strokeDashoffset={stopwatchOffset}
            strokeLinecap="round"
            transform="rotate(-90)"
          />
          <text x={0} y={10} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={30} fontWeight={700}>
            {(trackProg * 1.4).toFixed(1)}s
          </text>
          <text x={0} y={114} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
            FAST FEEDBACK LOOP
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};