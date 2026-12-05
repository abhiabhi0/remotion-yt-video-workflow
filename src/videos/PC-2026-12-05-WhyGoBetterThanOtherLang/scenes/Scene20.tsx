// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene20.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame } from '../../../design/techTheme';

const SCENE_START_SEC = 413;

export const Scene20: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 6:53 (413s) / 6:54 (414s) Fourth myth: Go is better than C++ because C++ is difficult
  // 6:58 (418s) Framing power as a flaw makes you look narrow-minded -> Impact X
  // 7:03 (423s) C++ gives low-level control & zero-cost abstractions -> Tools slide in
  // 7:11 (431s) Different tools exist for different constraints -> Exact fit locks
  const bMyth = getBeatFrame(413, SCENE_START_SEC, fps, dur);
  const bX = getBeatFrame(418, SCENE_START_SEC, fps, dur);
  const bTools = getBeatFrame(423, SCENE_START_SEC, fps, dur);
  const bLock = getBeatFrame(431, SCENE_START_SEC, fps, dur);

  const mythProg = spring({ frame: frame - bMyth, fps, config: TECH_THEME.springs.snappy });
  const xProg = spring({ frame: frame - bX, fps, config: TECH_THEME.springs.impact });
  const dismissY = interpolate(frame, [bTools - 10, bTools + 12], [0, -180], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const toolProg = spring({ frame: frame - bTools, fps, config: TECH_THEME.springs.smooth });
  const lockProg = spring({ frame: frame - bLock, fps, config: TECH_THEME.springs.snappy });

  const toolSlideY = interpolate(toolProg, [0, 1], [-120, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Dismissing Myth Banner */}
        <g transform={`translate(0 ${dismissY})`} opacity={mythProg * interpolate(dismissY, [-180, 0], [0, 1])}>
          <rect x={480} y={80} width={960} height={110} rx={18} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3.5} />
          <text x={960} y={148} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={36} fontWeight={700}>
            MYTH 4: C++ IS JUST DIFFICULT
          </text>
          {frame >= bX && (
            <g>
              <line x1={550} y1={100} x2={550 + 820 * xProg} y2={100 + 70 * xProg} stroke={accent} strokeWidth={8} strokeLinecap="round" />
              <line x1={1370} y1={100} x2={1370 - 820 * xProg} y2={100 + 70 * xProg} stroke={accent} strokeWidth={8} strokeLinecap="round" />
            </g>
          )}
        </g>

        {/* Left: Go Streamlined Wrench + Socket */}
        <g opacity={toolProg}>
          <g transform={`translate(560 ${290 + toolSlideY})`}>
            <rect x={-180} y={-24} width={280} height={48} rx={24} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.go} strokeWidth={4} />
            <circle cx={125} cy={0} r={46} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.go} strokeWidth={4} />
            <rect x={115} y={-22} width={58} height={44} fill={TECH_THEME.colors.surface} />
            <text x={-40} y={8} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.mono} fontSize={24} fontWeight={700}>
              GO WRENCH
            </text>
          </g>
          <rect
            x={300}
            y={460}
            width={520}
            height={140}
            rx={20}
            fill={TECH_THEME.colors.surface}
            stroke={lockProg > 0.4 ? TECH_THEME.colors.win : TECH_THEME.colors.go}
            strokeWidth={4}
          />
          <rect x={300} y={460} width={520} height={140} rx={20} fill="none" stroke={TECH_THEME.colors.win} strokeWidth={10} opacity={0.18 * lockProg} />
          <text x={560} y={525} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={32} fontWeight={700}>
            CLOUD SERVICES
          </text>
          <text x={560} y={566} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={22} opacity={lockProg}>
            EXACT FIT
          </text>
        </g>

        {/* Right: C++ Precision Micrometer + Socket */}
        <g opacity={toolProg}>
          <g transform={`translate(1360 ${290 + toolSlideY})`}>
            <path d="M -150 45 A 85 85 0 1 1 -150 -45" fill="none" stroke={TECH_THEME.colors.tradeoff} strokeWidth={12} strokeLinecap="round" />
            <rect x={-95} y={-26} width={250} height={52} rx={10} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.tradeoff} strokeWidth={4} />
            <text x={30} y={8} textAnchor="middle" fill={TECH_THEME.colors.tradeoff} fontFamily={TECH_THEME.fonts.mono} fontSize={24} fontWeight={700}>
              C++ MICROMETER
            </text>
          </g>
          <rect
            x={1100}
            y={460}
            width={520}
            height={140}
            rx={20}
            fill={TECH_THEME.colors.surface}
            stroke={lockProg > 0.4 ? TECH_THEME.colors.win : TECH_THEME.colors.tradeoff}
            strokeWidth={4}
          />
          <rect x={1100} y={460} width={520} height={140} rx={20} fill="none" stroke={TECH_THEME.colors.win} strokeWidth={10} opacity={0.18 * lockProg} />
          <text x={1360} y={525} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={30} fontWeight={700}>
            ZERO-COST CONTROL
          </text>
          <text x={1360} y={566} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={22} opacity={lockProg}>
            EXACT FIT
          </text>
        </g>

        <text x={960} y={692} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={24} fontWeight={700} opacity={lockProg}>
          DIFFERENT TOOLS FOR DIFFERENT CONSTRAINTS
        </text>
      </svg>
    </AbsoluteFill>
  );
};
