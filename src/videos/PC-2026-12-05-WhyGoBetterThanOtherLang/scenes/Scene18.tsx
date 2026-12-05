// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene18.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame, hexToRgba } from '../../../design/techTheme';

const SCENE_START_SEC = 370;

export const Scene18: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 6:10 (370s) Second myth: Go has no runtime
  // 6:13 (373s) Don't say this -> Impact X
  // 6:14 (374s) Go absolutely has a runtime -> Binary splits open
  // 6:16 (376s) Manages GC, goroutine scheduling, stack growth -> 3 gears spin
  // 6:21 (381s) Avoids requiring a separate JVM-style VM -> bottom note
  const bMyth = getBeatFrame(370, SCENE_START_SEC, fps, dur);
  const bX = getBeatFrame(373, SCENE_START_SEC, fps, dur);
  const bSplit = getBeatFrame(374, SCENE_START_SEC, fps, dur);
  const bGears = getBeatFrame(376, SCENE_START_SEC, fps, dur);
  const bVm = getBeatFrame(381, SCENE_START_SEC, fps, dur);

  const mythProg = spring({ frame: frame - bMyth, fps, config: TECH_THEME.springs.snappy });
  const xProg = spring({ frame: frame - bX, fps, config: TECH_THEME.springs.impact });
  const splitProg = spring({ frame: frame - bSplit, fps, config: TECH_THEME.springs.smooth });
  const innerProg = spring({ frame: frame - bGears, fps, config: TECH_THEME.springs.snappy });
  const vmProg = spring({ frame: frame - bVm, fps, config: TECH_THEME.springs.smooth });

  const splitOffset = interpolate(splitProg, [0, 1], [0, 260], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const gearSpin = frame * 2.2;

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Myth Banner + Impact X */}
        <g opacity={mythProg}>
          <rect x={540} y={76} width={840} height={110} rx={18} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3.5} />
          <text x={960} y={144} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={38} fontWeight={700}>
            MYTH 2: NO RUNTIME
          </text>
          {frame >= bX && (
            <g>
              <line x1={620} y1={96} x2={620 + 680 * xProg} y2={96 + 70 * xProg} stroke={accent} strokeWidth={8} strokeLinecap="round" />
              <line x1={1300} y1={96} x2={1300 - 680 * xProg} y2={96 + 70 * xProg} stroke={accent} strokeWidth={8} strokeLinecap="round" />
            </g>
          )}
        </g>

        {/* Internal Emerald Runtime Engine Revealed */}
        <g opacity={splitProg}>
          <rect x={630} y={285} width={660} height={310} rx={22} fill={hexToRgba(TECH_THEME.colors.win, 0.1)} stroke={TECH_THEME.colors.win} strokeWidth={3.5} />
          <rect x={630} y={285} width={660} height={310} rx={22} fill="none" stroke={TECH_THEME.colors.win} strokeWidth={9.5} opacity={0.18} />
          <text x={960} y={342} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.sans} fontSize={32} fontWeight={700}>
            EMBEDDED GO RUNTIME
          </text>

          {[
            { cx: 770, label: 'GC' },
            { cx: 960, label: 'SCHEDULER' },
            { cx: 1150, label: 'STACKS' },
          ].map((g, i) => (
            <g key={g.label} transform={`translate(${g.cx} 460)`} opacity={innerProg}>
              <circle cx={0} cy={0} r={54} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.win} strokeWidth={4} strokeDasharray="22 10" transform={`rotate(${i % 2 === 0 ? gearSpin : -gearSpin})`} />
              <text x={0} y={8} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={22} fontWeight={700}>
                {g.label}
              </text>
            </g>
          ))}
        </g>

        {/* Outer Cyan Binary Shell Splitting Open */}
        <g transform={`translate(${-splitOffset} 0)`} opacity={mythProg}>
          <path d="M 960 260 L 660 260 Q 620 260 620 300 L 620 580 Q 620 620 660 620 L 960 620 Z" fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.go} strokeWidth={4} />
          <text x={785} y={452} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.mono} fontSize={28} fontWeight={700}>
            BINARY
          </text>
        </g>
        <g transform={`translate(${splitOffset} 0)`} opacity={mythProg}>
          <path d="M 960 260 L 1260 260 Q 1300 260 1300 300 L 1300 580 Q 1300 620 1260 620 L 960 620 Z" fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.go} strokeWidth={4} />
          <text x={1135} y={452} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.mono} fontSize={28} fontWeight={700}>
            SHELL
          </text>
        </g>

        <text x={960} y={696} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={24} opacity={vmProg}>
          AVOIDS SEPARATE JVM-STYLE VIRTUAL MACHINE
        </text>
      </svg>
    </AbsoluteFill>
  );
};
