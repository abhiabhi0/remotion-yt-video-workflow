// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene6.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, hexToRgba } from '../../design/techTheme';

export const Scene6: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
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

  const axisProg = spring({ frame: frame - b1, fps, config: TECH_THEME.springs.smooth });
  const extremeProg = spring({ frame: frame - b2, fps, config: TECH_THEME.springs.snappy });
  const goProg = spring({ frame: frame - b3, fps, config: TECH_THEME.springs.snappy });
  const sweetProg = spring({ frame: frame - b4, fps, config: TECH_THEME.springs.smooth });

  const radarAngle = (frame * 2.2) % 360;
  const originX = 340;
  const originY = 660;
  const axisW = 1280 * axisProg;
  const axisH = 560 * axisProg;

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Sweet-spot quadrant */}
        <rect
          x={980}
          y={100}
          width={640}
          height={280}
          rx={18}
          fill={hexToRgba(TECH_THEME.colors.win, 0.1 * sweetProg)}
          stroke={hexToRgba(TECH_THEME.colors.win, 0.55 * sweetProg)}
          strokeWidth={2.5}
          strokeDasharray="10 8"
        />
        <text x={1300} y={145} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={24} fontWeight={700} opacity={sweetProg}>
          SWEET SPOT QUADRANT
        </text>

        {/* Axes */}
        <line x1={originX} y1={originY} x2={originX + axisW} y2={originY} stroke={TECH_THEME.colors.textSecondary} strokeWidth={4} strokeLinecap="round" />
        <line x1={originX} y1={originY} x2={originX} y2={originY - axisH} stroke={TECH_THEME.colors.textSecondary} strokeWidth={4} strokeLinecap="round" />
        <text x={980} y={718} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={30} fontWeight={700} opacity={axisProg}>
          DEVELOPER VELOCITY →
        </text>
        <text x={245} y={380} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={30} fontWeight={700} transform="rotate(-90 245 380)" opacity={axisProg}>
          EXECUTION SPEED →
        </text>

        {/* Converging dotted vectors */}
        <g opacity={goProg}>
          <line x1={520} y1={190} x2={1320} y2={250} stroke={TECH_THEME.colors.mutedTrack} strokeWidth={3} strokeDasharray="8 8" />
          <line x1={1440} y1={560} x2={1320} y2={250} stroke={TECH_THEME.colors.mutedTrack} strokeWidth={3} strokeDasharray="8 8" />
        </g>

        {/* Extreme marker 1: C / C++ */}
        <g transform={`translate(520 190) scale(${extremeProg})`} opacity={extremeProg}>
          <circle cx={0} cy={0} r={22} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.tradeoff} strokeWidth={4} />
          <text x={0} y={-36} textAnchor="middle" fill={TECH_THEME.colors.tradeoff} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700}>
            C / C++
          </text>
          <text x={0} y={54} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
            MANUAL MEMORY
          </text>
        </g>

        {/* Extreme marker 2: Python */}
        <g transform={`translate(1440 560) scale(${extremeProg})`} opacity={extremeProg}>
          <circle cx={0} cy={0} r={22} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.tradeoff} strokeWidth={4} />
          <text x={0} y={-36} textAnchor="middle" fill={TECH_THEME.colors.tradeoff} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700}>
            PYTHON
          </text>
          <text x={0} y={54} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
            INTERPRETED
          </text>
        </g>

        {/* Go Target Beacon + Radar Sweep */}
        <g transform={`translate(1320 250) scale(${goProg})`} opacity={goProg}>
          <circle cx={0} cy={0} r={96} fill="none" stroke={hexToRgba(accent, 0.35)} strokeWidth={2} />
          <circle cx={0} cy={0} r={58} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={4} />
          <circle cx={0} cy={0} r={58} fill="none" stroke={accent} strokeWidth={10} opacity={0.18} />
          <line
            x1={0}
            y1={0}
            x2={Math.cos((radarAngle * Math.PI) / 180) * 94}
            y2={Math.sin((radarAngle * Math.PI) / 180) * 94}
            stroke={TECH_THEME.colors.win}
            strokeWidth={3}
            opacity={0.75}
          />
          <text x={0} y={12} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.sans} fontSize={38} fontWeight={700}>
            GO
          </text>
          <text x={0} y={134} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={24} fontWeight={600}>
            NATIVE + GC
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};