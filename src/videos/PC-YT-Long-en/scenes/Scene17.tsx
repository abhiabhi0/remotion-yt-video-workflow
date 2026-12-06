// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene17.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame } from '../../../design/techTheme';

const SCENE_START_SEC = 347;

export const Scene17: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 5:47 (347s) / 5:52 (352s) 5 myths you must never repeat
  // 5:57 (357s) First: Go is always faster than Java
  // 5:59 (359s) That is simply false -> red strike-through
  // 6:01 (361s) Java's JIT compiler optimizes hot code paths aggressively -> waveforms
  // 6:06 (366s) Real-world speed depends on workload & implementation
  const bIntro = getBeatFrame(347, SCENE_START_SEC, fps, dur);
  const bMyth = getBeatFrame(357, SCENE_START_SEC, fps, dur);
  const bStrike = getBeatFrame(359, SCENE_START_SEC, fps, dur);
  const bWave = getBeatFrame(361, SCENE_START_SEC, fps, dur);
  const bEnd = getBeatFrame(366, SCENE_START_SEC, fps, dur);

  const introProg = spring({ frame: frame - bIntro, fps, config: TECH_THEME.springs.smooth });
  const cardProg = spring({ frame: frame - bMyth, fps, config: TECH_THEME.springs.snappy });
  const strikeProg = spring({ frame: frame - bStrike, fps, config: TECH_THEME.springs.impact });
  const waveProg = interpolate(frame, [bWave, bEnd], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const endProg = spring({ frame: frame - bEnd, fps, config: TECH_THEME.springs.snappy });

  const goPath = 'M 280 540 C 440 440, 760 440, 1620 430';
  const javaPath = 'M 280 620 C 560 610, 780 520, 1040 420 C 1220 340, 1440 315, 1620 305';

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Intro header */}
        <text x={960} y={54} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={22} fontWeight={700} opacity={introProg}>
          5 INTERVIEW-KILLING MYTHS TO AVOID
        </text>

        {/* Myth Card */}
        <g transform={`translate(960 150) scale(${0.85 + 0.15 * cardProg}) translate(-960 -150)`} opacity={Math.max(introProg * 0.25, cardProg)}>
          <rect x={460} y={84} width={1000} height={124} rx={20} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3.5} />
          <rect x={460} y={84} width={1000} height={124} rx={20} fill="none" stroke={accent} strokeWidth={9.5} opacity={0.18} />
          <text x={960} y={160} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={36} fontWeight={700}>
            MYTH 1: ALWAYS FASTER THAN JAVA
          </text>
          {/* Punchy impact strike-through */}
          {frame >= bStrike && (
            <g>
              <line
                x1={500}
                y1={192}
                x2={500 + 920 * strikeProg}
                y2={192 - 96 * strikeProg}
                stroke={accent}
                strokeWidth={9}
                strokeLinecap="round"
              />
              <line
                x1={500}
                y1={192}
                x2={500 + 920 * strikeProg}
                y2={192 - 96 * strikeProg}
                stroke={accent}
                strokeWidth={15}
                opacity={0.18}
                strokeLinecap="round"
              />
            </g>
          )}
        </g>

        {/* Benchmark Waveform Arena */}
        <g opacity={waveProg > 0 ? 1 : 0}>
          <rect x={220} y={260} width={1480} height={410} rx={22} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.border} strokeWidth={3} />
          <line x1={280} y1={635} x2={1640} y2={635} stroke={TECH_THEME.colors.border} strokeWidth={3} />

          {/* Go Curve */}
          <path d={goPath} fill="none" stroke={TECH_THEME.colors.go} strokeWidth={6} strokeDasharray="1450" strokeDashoffset={1450 * (1 - waveProg)} strokeLinecap="round" />
          <path d={goPath} fill="none" stroke={TECH_THEME.colors.go} strokeWidth={12} opacity={0.18} strokeDasharray="1450" strokeDashoffset={1450 * (1 - waveProg)} strokeLinecap="round" />

          {/* Java JIT Curve overtaking */}
          <path d={javaPath} fill="none" stroke={TECH_THEME.colors.tradeoff} strokeWidth={6} strokeDasharray="1520" strokeDashoffset={1520 * (1 - waveProg)} strokeLinecap="round" />
          <path d={javaPath} fill="none" stroke={TECH_THEME.colors.tradeoff} strokeWidth={12} opacity={0.18} strokeDasharray="1520" strokeDashoffset={1520 * (1 - waveProg)} strokeLinecap="round" />

          <text x={1520} y={292} textAnchor="end" fill={TECH_THEME.colors.tradeoff} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700} opacity={waveProg}>
            JAVA JIT (HOT CODE PATHS)
          </text>
          <text x={1520} y={472} textAnchor="end" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700} opacity={waveProg}>
            GO FAST STARTUP
          </text>
          <text x={960} y={718} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={24} opacity={endProg}>
            SPEED DEPENDS ON WORKLOAD &amp; IMPLEMENTATION
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
