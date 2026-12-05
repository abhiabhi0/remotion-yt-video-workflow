// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene10.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame } from '../../../design/techTheme';

const SCENE_START_SEC = 189;

export const Scene10: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 3:09 (189s) / 3:10 (190s) Start with Java -> mature, battle-tested, massive ecosystem
  // 3:14 (194s) Go's practical edge: simpler model, goroutines, native vs JVM, single binary
  // 3:27 (207s) Acknowledge modern Java including virtual threads
  const bJava = getBeatFrame(190, SCENE_START_SEC, fps, dur);
  const bGo = getBeatFrame(194, SCENE_START_SEC, fps, dur);
  const bJvm = getBeatFrame(201, SCENE_START_SEC, fps, dur);
  const bVt = getBeatFrame(207, SCENE_START_SEC, fps, dur);

  const javaProg = spring({ frame: frame - bJava, fps, config: TECH_THEME.springs.smooth });
  const goDrop = spring({ frame: frame - bGo, fps, config: TECH_THEME.springs.snappy });
  const jvmProg = spring({ frame: frame - bJvm, fps, config: TECH_THEME.springs.snappy });
  const vtProg = spring({ frame: frame - bVt, fps, config: TECH_THEME.springs.smooth });

  const binaryY = interpolate(goDrop, [0, 1], [180, 360], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        <line x1={960} y1={90} x2={960} y2={690} stroke={TECH_THEME.colors.border} strokeWidth={3} strokeDasharray="10 10" />

        {/* Left: Go Single Binary */}
        <g opacity={goDrop}>
          <text x={520} y={110} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.sans} fontSize={40} fontWeight={700}>
            GO NATIVE
          </text>
          <g transform={`translate(0 ${binaryY - 360})`}>
            <rect x={300} y={360} width={440} height={140} rx={20} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.go} strokeWidth={3.5} />
            <rect x={300} y={360} width={440} height={140} rx={20} fill="none" stroke={TECH_THEME.colors.go} strokeWidth={9.5} opacity={0.18} />
            <text x={520} y={424} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={32} fontWeight={700}>
              SINGLE BINARY
            </text>
            <text x={520} y={464} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
              SIMPLE · GOROUTINES · NO JVM
            </text>
          </g>
          <rect x={260} y={560} width={520} height={84} rx={14} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.border} strokeWidth={3} />
          <text x={520} y={612} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={26}>
            OS / HARDWARE
          </text>
        </g>

        {/* Right: Java Ecosystem + JVM + Virtual Threads */}
        <g opacity={javaProg}>
          <text x={1400} y={110} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.sans} fontSize={40} fontWeight={700}>
            MODERN JAVA
          </text>

          {/* App + Virtual threads */}
          <rect x={1140} y={180} width={520} height={132} rx={18} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3} />
          <text x={1400} y={232} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={28} fontWeight={700}>
            MATURE ECOSYSTEM
          </text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} opacity={vtProg}>
              <line x1={1185} y1={264 + i * 11} x2={1615} y2={264 + i * 11} stroke={TECH_THEME.colors.win} strokeWidth={3} />
              <circle cx={1195 + ((frame * 6 + i * 85) % 410)} cy={264 + i * 11} r={4.5} fill={TECH_THEME.colors.win} />
            </g>
          ))}
          <text x={1400} y={348} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={22} opacity={vtProg}>
            VIRTUAL THREADS (NUANCE)
          </text>

          {/* JVM + JIT Layer */}
          <g opacity={jvmProg}>
            <rect x={1140} y={376} width={520} height={134} rx={18} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3.5} />
            <rect x={1140} y={376} width={520} height={134} rx={18} fill="none" stroke={accent} strokeWidth={9.5} opacity={0.18} />
            <text x={1400} y={438} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.sans} fontSize={32} fontWeight={700}>
              JVM + JIT ENGINE
            </text>
            <text x={1400} y={476} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
              SEPARATE RUNTIME LAYER
            </text>
          </g>

          <rect x={1140} y={560} width={520} height={84} rx={14} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.border} strokeWidth={3} />
          <text x={1400} y={612} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={26}>
            OS / HARDWARE
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
