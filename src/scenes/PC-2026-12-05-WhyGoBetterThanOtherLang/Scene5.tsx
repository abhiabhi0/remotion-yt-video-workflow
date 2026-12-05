// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene5.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, hexToRgba } from '../../design/techTheme';

export const Scene5: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const b1 = Math.round(dur * 0.05);
  const b2 = Math.round(dur * 0.28);
  const b3 = Math.round(dur * 0.56);
  const b4 = Math.round(dur * 0.80);

  const gProg = spring({ frame: frame - b1, fps, config: TECH_THEME.springs.smooth });
  const schedProg = spring({ frame: frame - b2, fps, config: TECH_THEME.springs.snappy });
  const threadProg = spring({ frame: frame - b3, fps, config: TECH_THEME.springs.snappy });
  const chanProg = spring({ frame: frame - b4, fps, config: TECH_THEME.springs.smooth });

  const goroutineXs = [260, 400, 540, 680, 820, 960, 1100, 1240, 1380, 1520, 1660];
  const osLanes = [
    { x: 360, label: 'OS THREAD 1' },
    { x: 760, label: 'OS THREAD 2' },
    { x: 1160, label: 'OS THREAD 3' },
    { x: 1560, label: 'OS THREAD 4' },
  ];

  const hexPts = '960,265 1135,320 1135,430 960,485 785,430 785,320';

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Top title */}
        <text x={960} y={84} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.sans} fontSize={36} fontWeight={700} opacity={gProg}>
          THOUSANDS OF GOROUTINES
        </text>

        {/* Top goroutine streams funneling to scheduler */}
        {goroutineXs.map((gx, i) => {
          const t = ((frame * 0.035 + i * 0.19) % 1);
          const px = interpolate(t, [0, 1], [gx, 960], { easing: Easing.inOut(Easing.quad) });
          const py = interpolate(t, [0, 1], [125, 345], { easing: Easing.inOut(Easing.quad) });
          return (
            <g key={gx} opacity={gProg}>
              <path d={`M ${gx} 125 Q ${gx} 230 960 345`} fill="none" stroke={hexToRgba(accent, 0.35)} strokeWidth={2.5} />
              <circle cx={px} cy={py} r={6} fill={accent} />
              <circle cx={px} cy={py} r={11} fill="none" stroke={accent} strokeWidth={4} opacity={0.18} />
            </g>
          );
        })}

        {/* Horizontal channel pipes */}
        <g opacity={chanProg}>
          <rect x={220} y={358} width={520} height={34} rx={17} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={2.5} />
          <rect x={1180} y={358} width={520} height={34} rx={17} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={2.5} />
          <circle cx={260 + ((frame * 8) % 440)} cy={375} r={8} fill={TECH_THEME.colors.win} />
          <circle cx={1220 + ((frame * 8 + 180) % 440)} cy={375} r={8} fill={TECH_THEME.colors.win} />
          <text x={480} y={342} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
            chan&lt;- WORK
          </text>
          <text x={1440} y={342} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
            &lt;-chan RESULTS
          </text>
        </g>

        {/* Bottom OS thread lanes */}
        {osLanes.map((lane, i) => {
          const p = ((frame * 0.028 + i * 0.25) % 1);
          const py = interpolate(p, [0, 1], [470, 620]);
          const px = interpolate(p, [0, 1], [960, lane.x]);
          return (
            <g key={lane.label} opacity={threadProg}>
              <path d={`M 960 470 Q ${lane.x} 530 ${lane.x} 620`} fill="none" stroke={hexToRgba(TECH_THEME.colors.win, 0.55)} strokeWidth={4} />
              <circle cx={px} cy={py} r={7} fill={TECH_THEME.colors.win} />
              <rect x={lane.x - 145} y={620} width={290} height={74} rx={14} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.win} strokeWidth={3} />
              <rect x={lane.x - 145} y={620} width={290} height={74} rx={14} fill="none" stroke={TECH_THEME.colors.win} strokeWidth={9} opacity={0.18} />
              <text x={lane.x} y={666} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={24} fontWeight={700}>
                {lane.label}
              </text>
            </g>
          );
        })}

        {/* Central Hexagonal Go Runtime Scheduler */}
        <g transform={`translate(960 375) scale(${schedProg}) translate(-960 -375)`} opacity={schedProg}>
          <polygon points={hexPts} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={4} />
          <polygon points={hexPts} fill="none" stroke={accent} strokeWidth={10} opacity={0.18} />
          <text x={960} y={366} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={32} fontWeight={700}>
            GO RUNTIME
          </text>
          <text x={960} y={406} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={24}>
            M:N SCHEDULER
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};