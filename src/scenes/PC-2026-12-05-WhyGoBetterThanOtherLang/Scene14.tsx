// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene14.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, hexToRgba } from '../../design/techTheme';

export const Scene14: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const b1 = Math.round(dur * 0.05);
  const b2 = Math.round(dur * 0.35);
  const b3 = Math.round(dur * 0.65);

  const spikeEnter = spring({ frame: frame - b1, fps, config: TECH_THEME.springs.smooth });
  const retract = interpolate(frame, [b2, b3], [1, 0.32], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const coreProg = spring({ frame: frame - b3, fps, config: TECH_THEME.springs.snappy });

  const spikes = [
    { angle: -90, label: 'MAX CONTROL' },
    { angle: 30, label: 'MAX SCRIPTING' },
    { angle: 150, label: 'STRICT VERIFY' },
  ];

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Retracting extreme spikes */}
        {spikes.map((s) => {
          const rad = (s.angle * Math.PI) / 180;
          const len = 310 * spikeEnter * retract;
          const tx = 960 + Math.cos(rad) * len;
          const ty = 390 + Math.sin(rad) * len;
          const lx = 960 + Math.cos(rad) * 330;
          const ly = 390 + Math.sin(rad) * 315;
          return (
            <g key={s.label} opacity={spikeEnter * interpolate(retract, [0.32, 1], [0.35, 0.95])}>
              <line x1={960} y1={390} x2={tx} y2={ty} stroke={TECH_THEME.colors.tradeoff} strokeWidth={5} strokeLinecap="round" />
              <circle cx={tx} cy={ty} r={10} fill={TECH_THEME.colors.tradeoff} />
              <text x={lx} y={ly} textAnchor="middle" fill={TECH_THEME.colors.tradeoff} fontFamily={TECH_THEME.fonts.mono} fontSize={24}>
                {s.label}
              </text>
            </g>
          );
        })}

        {/* Converging concentric cyan ripples */}
        {[240, 180, 125].map((r, i) => {
          const rr = r * (1 - 0.12 * Math.sin(frame * 0.08 + i));
          return (
            <circle
              key={r}
              cx={960}
              cy={390}
              r={rr}
              fill="none"
              stroke={hexToRgba(accent, 0.25 + i * 0.15)}
              strokeWidth={2.5}
              opacity={coreProg}
            />
          );
        })}

        {/* Serene symmetrical Go core */}
        <g transform={`translate(960 390) scale(${coreProg})`} opacity={coreProg}>
          <circle cx={0} cy={0} r={96} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={4} />
          <circle cx={0} cy={0} r={96} fill="none" stroke={accent} strokeWidth={10} opacity={0.18} />
          <text x={0} y={-4} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={34} fontWeight={700}>
            BALANCE
          </text>
          <text x={0} y={32} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
            BY DESIGN
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};