// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene4.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame } from '../../../design/techTheme';

const SCENE_START_SEC = 58;

export const Scene4: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 0:58 (58s) Core intent: efficient, reliable, maintainable systems without unnecessary complexity
  // 1:07 (67s) First advantage: simplicity and maintainability -> tree dissolves, right side activates
  // 1:12 (72s) Small spec, implicit interfaces, composition -> blocks snap in sequentially
  // 1:17 (77s) Large teams read & maintain effortlessly -> confirmation glow
  const b1 = getBeatFrame(58, SCENE_START_SEC, fps, dur);
  const b2 = getBeatFrame(67, SCENE_START_SEC, fps, dur);
  const b3a = getBeatFrame(72, SCENE_START_SEC, fps, dur);
  const b3b = getBeatFrame(73.5, SCENE_START_SEC, fps, dur);
  const b3c = getBeatFrame(75, SCENE_START_SEC, fps, dur);
  const b4 = getBeatFrame(77, SCENE_START_SEC, fps, dur);

  const leftEnter = spring({ frame: frame - b1, fps, config: TECH_THEME.springs.smooth });
  const dissolve = interpolate(frame, [b2, b3a], [1, 0.22], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const socketProg = spring({ frame: frame - b2, fps, config: TECH_THEME.springs.snappy });
  const block1 = spring({ frame: frame - b3a, fps, config: TECH_THEME.springs.snappy });
  const block2 = spring({ frame: frame - b3b, fps, config: TECH_THEME.springs.snappy });
  const block3 = spring({ frame: frame - b3c, fps, config: TECH_THEME.springs.snappy });
  const glowProg = spring({ frame: frame - b4, fps, config: TECH_THEME.springs.smooth });

  const treeNodes = [
    { x: 470, y: 185, label: 'Base' },
    { x: 310, y: 315, label: 'AbstractA' },
    { x: 630, y: 315, label: 'AbstractB' },
    { x: 240, y: 465, label: 'Impl1' },
    { x: 470, y: 465, label: 'MixinC' },
    { x: 700, y: 465, label: 'Impl2' },
  ];

  const blocks = [
    { y: 215, label: 'Small Spec', prog: block1 },
    { y: 345, label: 'Implicit Iface', prog: block2 },
    { y: 475, label: 'Composition', prog: block3 },
  ];

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Core Intent Banner */}
        <g opacity={leftEnter}>
          <text x={960} y={48} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
            CORE INTENT: EFFICIENT · RELIABLE · MAINTAINABLE
          </text>
        </g>

        {/* Divider */}
        <line x1={960} y1={110} x2={960} y2={670} stroke={TECH_THEME.colors.border} strokeWidth={3} strokeDasharray="10 10" />

        {/* Left panel: Tangled Inheritance */}
        <g opacity={leftEnter * dissolve}>
          <text x={470} y={108} textAnchor="middle" fill={TECH_THEME.colors.danger} fontFamily={TECH_THEME.fonts.sans} fontSize={36} fontWeight={700}>
            TANGLED INHERITANCE
          </text>
          <path d="M 470 218 L 310 282 M 470 218 L 630 282 M 310 348 L 240 432 M 310 348 L 470 432 M 630 348 L 470 432 M 630 348 L 700 432 M 240 465 L 630 315 M 700 465 L 310 315" stroke={TECH_THEME.colors.danger} strokeWidth={3} opacity={0.75} />
          {treeNodes.map((n) => (
            <g key={n.label}>
              <rect x={n.x - 86} y={n.y - 32} width={172} height={64} rx={12} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.danger} strokeWidth={2.5} />
              <text x={n.x} y={n.y + 8} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
                {n.label}
              </text>
            </g>
          ))}
          <text x={470} y={620} textAnchor="middle" fill={TECH_THEME.colors.danger} fontFamily={TECH_THEME.fonts.mono} fontSize={24}>
            UNNECESSARY COMPLEXITY
          </text>
        </g>

        {/* Right panel: Go Composition & Implicit Interfaces */}
        <g opacity={0.25 + 0.75 * socketProg}>
          <text x={1410} y={108} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.sans} fontSize={36} fontWeight={700}>
            SIMPLICITY &amp; COMPOSITION
          </text>

          {/* Interface socket */}
          <rect
            x={1520}
            y={180}
            width={220}
            height={390}
            rx={20}
            fill={TECH_THEME.colors.surface}
            stroke={glowProg > 0.2 ? TECH_THEME.colors.win : accent}
            strokeWidth={3.5}
          />
          <rect
            x={1520}
            y={180}
            width={220}
            height={390}
            rx={20}
            fill="none"
            stroke={TECH_THEME.colors.win}
            strokeWidth={10}
            opacity={0.18 * glowProg}
          />
          <text x={1630} y={365} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700}>
            INTERFACE
          </text>
          <text x={1630} y={405} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
            IMPLICIT FIT
          </text>

          {/* Modular snapping blocks */}
          {blocks.map((blk) => {
            const xPos = interpolate(blk.prog, [0, 1], [1030, 1210], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <g key={blk.label} opacity={blk.prog}>
                <rect x={xPos} y={blk.y} width={250} height={84} rx={14} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3} />
                <rect x={xPos} y={blk.y} width={250} height={84} rx={14} fill="none" stroke={accent} strokeWidth={9} opacity={0.18} />
                <line x1={xPos + 250} y1={blk.y + 42} x2={1520} y2={blk.y + 42} stroke={TECH_THEME.colors.win} strokeWidth={4} opacity={glowProg} />
                <circle cx={1520} cy={blk.y + 42} r={8} fill={TECH_THEME.colors.win} opacity={glowProg} />
                <text x={xPos + 125} y={blk.y + 50} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={24} fontWeight={600}>
                  {blk.label}
                </text>
              </g>
            );
          })}

          <text x={1410} y={640} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={24} opacity={glowProg}>
            READABLE AT TEAM SCALE
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
