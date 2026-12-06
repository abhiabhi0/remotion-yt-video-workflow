// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene23.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame, hexToRgba } from '../../../design/techTheme';

const SCENE_START_SEC = 475;

export const Scene23: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 7:55 (475s) End with this -> brackets snap in
  // 7:56 (476s) Go is not designed to be the best at everything -> hero card
  // 7:59 (479s) Excellent balance of simplicity, performance, concurrency, maintainability -> 4 staggered pills
  // 8:08 (488s) Say it calmly and stop talking -> calm clarity glow
  const bBrk = getBeatFrame(475, SCENE_START_SEC, fps, dur);
  const bCard = getBeatFrame(476, SCENE_START_SEC, fps, dur);
  const bP1 = getBeatFrame(481, SCENE_START_SEC, fps, dur);
  const bP2 = getBeatFrame(482.5, SCENE_START_SEC, fps, dur);
  const bP3 = getBeatFrame(484, SCENE_START_SEC, fps, dur);
  const bP4 = getBeatFrame(485.5, SCENE_START_SEC, fps, dur);
  const bCalm = getBeatFrame(488, SCENE_START_SEC, fps, dur);

  const bracketProg = spring({ frame: frame - bBrk, fps, config: TECH_THEME.springs.snappy });
  const cardProg = spring({ frame: frame - bCard, fps, config: TECH_THEME.springs.smooth });
  const calmProg = spring({ frame: frame - bCalm, fps, config: TECH_THEME.springs.smooth });

  const breathe = 0.14 + 0.08 * Math.sin(frame * 0.07);
  const spread = interpolate(bracketProg, [0, 1], [60, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pillars = [
    { label: 'SIMPLICITY', delay: bP1 },
    { label: 'PERFORMANCE', delay: bP2 },
    { label: 'CONCURRENCY', delay: bP3 },
    { label: 'MAINTAINABILITY', delay: bP4 },
  ];

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Breathing background balance triangle */}
        <polygon
          points="960,70 1440,695 480,695"
          fill="none"
          stroke={TECH_THEME.colors.go}
          strokeWidth={4}
          opacity={breathe}
        />
        <polygon
          points="960,70 1440,695 480,695"
          fill="none"
          stroke={TECH_THEME.colors.go}
          strokeWidth={12}
          opacity={breathe * 0.6}
        />

        {/* Centered Hero Card */}
        <g opacity={cardProg}>
          <rect
            x={280}
            y={170}
            width={1360}
            height={440}
            rx={24}
            fill={hexToRgba(TECH_THEME.colors.surface, 0.92)}
            stroke={calmProg > 0.5 ? accent : TECH_THEME.colors.border}
            strokeWidth={2.5}
          />
          <text x={960} y={266} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700}>
            THE CLOSING ANCHOR
          </text>
          <text x={960} y={362} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={46} fontWeight={700}>
            DESIGNED FOR BALANCE
          </text>
          <text x={960} y={422} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.sans} fontSize={32}>
            NOT THE BEST AT EVERYTHING
          </text>
        </g>

        {/* Four pillar badges inside card */}
        {pillars.map((p, i) => {
          const pp = spring({ frame: frame - p.delay, fps, config: TECH_THEME.springs.snappy });
          const x = 470 + i * 326;
          return (
            <g key={p.label} transform={`translate(${x} 516) scale(${pp})`} opacity={pp}>
              <rect x={-142} y={-34} width={284} height={68} rx={14} fill={hexToRgba(accent, 0.12)} stroke={accent} strokeWidth={2.5} />
              <text x={0} y={9} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={22} fontWeight={700}>
                {p.label}
              </text>
            </g>
          );
        })}

        {/* Snapping Cyan Corner Brackets */}
        <g stroke={TECH_THEME.colors.go} strokeWidth={5} fill="none" strokeLinecap="round" opacity={bracketProg}>
          <path d={`M ${250 - spread} ${220 - spread} V ${140 - spread} H ${330 - spread}`} />
          <path d={`M ${1670 + spread} ${220 - spread} V ${140 - spread} H ${1590 + spread}`} />
          <path d={`M ${250 - spread} ${560 + spread} V ${640 + spread} H ${330 - spread}`} />
          <path d={`M ${1670 + spread} ${560 + spread} V ${640 + spread} H ${1590 + spread}`} />
        </g>

        <text x={960} y={690} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={22} opacity={calmProg}>
          STOP TALKING · LET CLARITY LAND
        </text>
      </svg>
    </AbsoluteFill>
  );
};
