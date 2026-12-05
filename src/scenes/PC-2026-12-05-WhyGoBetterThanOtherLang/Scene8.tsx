// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene8.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, hexToRgba } from '../../design/techTheme';

export const Scene8: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const b1 = Math.round(dur * 0.05);
  const b2 = Math.round(dur * 0.34);
  const b3 = Math.round(dur * 0.60);
  const b4 = Math.round(dur * 0.80);

  const blockEnter = spring({ frame: frame - b1, fps, config: TECH_THEME.springs.smooth });
  const fuseProg = interpolate(frame, [b2, b3], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const diamondProg = spring({ frame: frame - b3, fps, config: TECH_THEME.springs.snappy });
  const dropProg = spring({ frame: frame - b4, fps, config: TECH_THEME.springs.smooth });

  const stdBlocks = [
    { label: 'net/http', sx: 460, sy: 180 },
    { label: 'json', sx: 1460, sy: 180 },
    { label: 'sync', sx: 460, sy: 440 },
    { label: 'context', sx: 1460, sy: 440 },
  ];

  const diamondY = interpolate(dropProg, [0, 1], [310, 445], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Abstract cloud grid at bottom */}
        <g opacity={0.55}>
          {[320, 560, 800, 1040, 1280, 1520].map((gx) => (
            <line key={gx} x1={gx} y1={630} x2={gx + 60} y2={710} stroke={TECH_THEME.colors.border} strokeWidth={2.5} />
          ))}
          <line x1={240} y1={660} x2={1680} y2={660} stroke={TECH_THEME.colors.border} strokeWidth={2.5} />
          <line x1={280} y1={700} x2={1640} y2={700} stroke={TECH_THEME.colors.border} strokeWidth={2.5} />
        </g>

        {/* Four converging stdlib blocks */}
        {stdBlocks.map((blk) => {
          const cx = interpolate(fuseProg, [0, 1], [blk.sx, 960]);
          const cy = interpolate(fuseProg, [0, 1], [blk.sy, 310]);
          const op = blockEnter * interpolate(fuseProg, [0.75, 1], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <g key={blk.label} transform={`translate(${cx} ${cy})`} opacity={op}>
              <rect x={-125} y={-44} width={250} height={88} rx={16} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3} />
              <rect x={-125} y={-44} width={250} height={88} rx={16} fill="none" stroke={accent} strokeWidth={9} opacity={0.18} />
              <text x={0} y={10} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700}>
                {blk.label}
              </text>
            </g>
          );
        })}

        {/* Lean emerald container outline */}
        <g opacity={dropProg}>
          <rect
            x={730}
            y={310}
            width={460}
            height={270}
            rx={22}
            fill={hexToRgba(TECH_THEME.colors.win, 0.08)}
            stroke={TECH_THEME.colors.win}
            strokeWidth={3.5}
          />
          <rect x={730} y={310} width={460} height={270} rx={22} fill="none" stroke={TECH_THEME.colors.win} strokeWidth={9.5} opacity={0.18} />
          <text x={960} y={626} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700}>
            LEAN CONTAINER (~15MB)
          </text>
        </g>

        {/* Fused Standalone Binary Diamond */}
        <g transform={`translate(960 ${diamondY}) scale(${diamondProg})`} opacity={diamondProg}>
          <polygon points="0,-105 140,0 0,105 -140,0" fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={4} />
          <polygon points="0,-105 140,0 0,105 -140,0" fill="none" stroke={accent} strokeWidth={10} opacity={0.18} />
          <text x={0} y={-4} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={30} fontWeight={700}>
            BINARY
          </text>
          <text x={0} y={30} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
            ZERO DEPS
          </text>
        </g>

        <text x={960} y={92} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={24} opacity={blockEnter}>
          STDLIB → SINGLE BINARY → CLOUD
        </text>
      </svg>
    </AbsoluteFill>
  );
};