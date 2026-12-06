// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene6.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame, hexToRgba } from '../../../design/techTheme';

const SCENE_START_SEC = 103;

export const Scene6: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 1:43 (103s) Sweet spot between raw performance & developer productivity -> axes
  // 1:49 (109s) Statically typed + native machine code vs interpreted Python
  // 1:57 (117s) Automatic GC removes manual memory burden of C/C++
  // 2:00 (120s) Converging into the Go sweet spot
  const b1 = getBeatFrame(103, SCENE_START_SEC, fps, dur);
  const b2 = getBeatFrame(109, SCENE_START_SEC, fps, dur);
  const b3 = getBeatFrame(117, SCENE_START_SEC, fps, dur);
  const b4 = getBeatFrame(120, SCENE_START_SEC, fps, dur);

  const axisProg = spring({ frame: frame - b1, fps, config: TECH_THEME.springs.smooth });
  const pythonProg = spring({ frame: frame - b2, fps, config: TECH_THEME.springs.snappy });
  const cppProg = spring({ frame: frame - b3, fps, config: TECH_THEME.springs.snappy });
  const goProg = spring({ frame: frame - b4, fps, config: TECH_THEME.springs.snappy });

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
          fill={hexToRgba(TECH_THEME.colors.win, 0.1 * goProg)}
          stroke={hexToRgba(TECH_THEME.colors.win, 0.55 * goProg)}
          strokeWidth={2.5}
          strokeDasharray="10 8"
        />
        <text x={1300} y={145} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={24} fontWeight={700} opacity={goProg}>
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
        <g transform={`translate(520 190) scale(${cppProg})`} opacity={cppProg}>
          <circle cx={0} cy={0} r={22} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.tradeoff} strokeWidth={4} />
          <text x={0} y={-36} textAnchor="middle" fill={TECH_THEME.colors.tradeoff} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700}>
            C / C++
          </text>
          <text x={0} y={54} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
            MANUAL MEMORY
          </text>
        </g>

        {/* Extreme marker 2: Python */}
        <g transform={`translate(1440 560) scale(${pythonProg})`} opacity={pythonProg}>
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
          <text x={0} y={134} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={22} fontWeight={600}>
            STATIC + NATIVE + GC
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
