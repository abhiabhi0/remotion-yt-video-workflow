// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene19.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame, hexToRgba } from '../../../design/techTheme';

const SCENE_START_SEC = 391;

export const Scene19: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 6:31 (391s) / 6:32 (392s) Third myth: Go is completely memory-safe because it has GC
  // 6:35 (395s) Myth strike-through
  // 6:36 (396s) GC prevents manual memory-lifetime bugs -> emerald safety net
  // 6:42 (402s) Data races, broken concurrency logic, unsafe pointer bugs -> right card sparks
  // 6:50 (410s) GC is a safety net, not invincibility
  const bMyth = getBeatFrame(391, SCENE_START_SEC, fps, dur);
  const bStrike = getBeatFrame(395, SCENE_START_SEC, fps, dur);
  const bNet = getBeatFrame(396, SCENE_START_SEC, fps, dur);
  const bRace = getBeatFrame(402, SCENE_START_SEC, fps, dur);
  const bEnd = getBeatFrame(410, SCENE_START_SEC, fps, dur);

  const mythProg = spring({ frame: frame - bMyth, fps, config: TECH_THEME.springs.snappy });
  const strikeProg = spring({ frame: frame - bStrike, fps, config: TECH_THEME.springs.impact });
  const netProg = spring({ frame: frame - bNet, fps, config: TECH_THEME.springs.smooth });
  const raceProg = spring({ frame: frame - bRace, fps, config: TECH_THEME.springs.impact });
  const endProg = spring({ frame: frame - bEnd, fps, config: TECH_THEME.springs.snappy });

  const leakY = interpolate(netProg, [0, 1], [230, 345], {
    easing: Easing.out(Easing.bounce),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sparkScale = raceProg * (0.9 + 0.18 * Math.sin(frame * 0.5));

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Myth Banner */}
        <g opacity={mythProg}>
          <rect x={470} y={70} width={980} height={106} rx={18} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3.5} />
          <text x={960} y={136} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={36} fontWeight={700}>
            MYTH 3: GC = 100% MEMORY SAFE
          </text>
          {frame >= bStrike && (
            <line
              x1={520}
              y1={160}
              x2={520 + 880 * strikeProg}
              y2={160 - 74 * strikeProg}
              stroke={accent}
              strokeWidth={9}
              strokeLinecap="round"
            />
          )}
        </g>

        {/* Left: Emerald GC Safety Net Catching Leaks */}
        <g opacity={netProg}>
          <rect x={220} y={220} width={640} height={420} rx={22} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.win} strokeWidth={3} />
          <rect x={370} y={leakY} width={140} height={60} rx={10} fill={hexToRgba(TECH_THEME.colors.tradeoff, 0.2)} stroke={TECH_THEME.colors.tradeoff} strokeWidth={3} />
          <text x={440} y={leakY + 38} textAnchor="middle" fill={TECH_THEME.colors.tradeoff} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
            USE-AFTER
          </text>
          <rect x={570} y={leakY - 12} width={140} height={60} rx={10} fill={hexToRgba(TECH_THEME.colors.tradeoff, 0.2)} stroke={TECH_THEME.colors.tradeoff} strokeWidth={3} />
          <text x={640} y={leakY + 26} textAnchor="middle" fill={TECH_THEME.colors.tradeoff} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
            DANGLING
          </text>

          {/* GC Safety Net */}
          <path d="M 270 435 Q 540 500 810 435" fill="none" stroke={TECH_THEME.colors.win} strokeWidth={7} strokeLinecap="round" />
          <path d="M 270 435 Q 540 500 810 435" fill="none" stroke={TECH_THEME.colors.win} strokeWidth={13} opacity={0.18} strokeLinecap="round" />
          <text x={540} y={560} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.sans} fontSize={30} fontWeight={700}>
            GC SAFETY NET
          </text>
        </g>

        {/* Right: Data Race Collision + unsafe.Pointer */}
        <g opacity={raceProg}>
          <rect x={960} y={220} width={740} height={420} rx={22} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3} />
          <rect x={1150} y={320} width={220} height={130} rx={16} fill={hexToRgba(accent, 0.14)} stroke={accent} strokeWidth={3} />
          <text x={1260} y={394} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={24} fontWeight={700}>
            SHARED MEM
          </text>

          {/* Colliding arrows */}
          <line x1={1010} y1={385} x2={1150} y2={385} stroke={accent} strokeWidth={6} strokeLinecap="round" />
          <line x1={1510} y1={385} x2={1370} y2={385} stroke={accent} strokeWidth={6} strokeLinecap="round" />

          {/* Collision spark */}
          <polygon
            points="0,-32 8,-10 30,-10 12,4 18,28 0,14 -18,28 -12,4 -30,-10 -8,-10"
            fill={accent}
            transform={`translate(1260 320) scale(${sparkScale})`}
          />

          {/* Unsafe pointer triangle */}
          <g transform="translate(1585 385)">
            <polygon points="0,-50 52,42 -52,42" fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.tradeoff} strokeWidth={4} />
            <text x={0} y={24} textAnchor="middle" fill={TECH_THEME.colors.tradeoff} fontFamily={TECH_THEME.fonts.sans} fontSize={36} fontWeight={700}>
              !
            </text>
          </g>

          <text x={1330} y={560} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700}>
            DATA RACES &amp; UNSAFE.POINTER
          </text>
        </g>

        <text x={960} y={708} textAnchor="middle" fill={endProg > 0.5 ? TECH_THEME.colors.win : TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700} opacity={endProg}>
          SAFETY NET, NOT INVINCIBILITY
        </text>
      </svg>
    </AbsoluteFill>
  );
};
