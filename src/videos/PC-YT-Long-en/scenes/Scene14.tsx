// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene14.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame, hexToRgba } from '../../../design/techTheme';

const SCENE_START_SEC = 284;

export const Scene14: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 4:44 (284s) Notice a pattern across every comparison?
  // 4:47 (287s) Rarely wins by being the most extreme language
  // 4:50 (290s) Doesn't out-control C, out-script Python, or out-verify Rust
  // 4:56 (296s) Wins through deliberate architectural balance
  const b1 = getBeatFrame(284, SCENE_START_SEC, fps, dur);
  const bC = getBeatFrame(290, SCENE_START_SEC, fps, dur);
  const bPy = getBeatFrame(292, SCENE_START_SEC, fps, dur);
  const bRust = getBeatFrame(294, SCENE_START_SEC, fps, dur);
  const bBalance = getBeatFrame(296, SCENE_START_SEC, fps, dur);

  const spikeEnter = spring({ frame: frame - b1, fps, config: TECH_THEME.springs.smooth });
  const retract = interpolate(frame, [bC, bBalance], [1, 0.34], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const coreProg = spring({ frame: frame - bBalance, fps, config: TECH_THEME.springs.snappy });

  const spikes = [
    { angle: -90, label: 'OUT-CONTROL C++', beat: bC },
    { angle: 30, label: 'OUT-SCRIPT PYTHON', beat: bPy },
    { angle: 150, label: 'OUT-VERIFY RUST', beat: bRust },
  ];

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Top pattern prompt */}
        <text x={960} y={54} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={22} opacity={spikeEnter}>
          THE PATTERN ACROSS EVERY COMPARISON
        </text>

        {/* Retracting extreme spikes */}
        {spikes.map((s) => {
          const rad = (s.angle * Math.PI) / 180;
          const len = 300 * spikeEnter * retract;
          const tx = 960 + Math.cos(rad) * len;
          const ty = 400 + Math.sin(rad) * len;
          const lx = 960 + Math.cos(rad) * 355;
          const ly = 400 + Math.sin(rad) * 320;
          const isMentioned = frame >= s.beat;
          return (
            <g key={s.label} opacity={spikeEnter * interpolate(retract, [0.34, 1], [0.4, 0.95])}>
              <line x1={960} y1={400} x2={tx} y2={ty} stroke={TECH_THEME.colors.tradeoff} strokeWidth={5} strokeLinecap="round" />
              <circle cx={tx} cy={ty} r={10} fill={TECH_THEME.colors.tradeoff} />
              <text x={lx} y={ly} textAnchor="middle" fill={isMentioned ? TECH_THEME.colors.tradeoff : TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={24} fontWeight={isMentioned ? 700 : 500}>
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
              cy={400}
              r={rr}
              fill="none"
              stroke={hexToRgba(accent, 0.25 + i * 0.15)}
              strokeWidth={2.5}
              opacity={coreProg}
            />
          );
        })}

        {/* Serene symmetrical Go core */}
        <g transform={`translate(960 400) scale(${coreProg})`} opacity={coreProg}>
          <circle cx={0} cy={0} r={104} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={4} />
          <circle cx={0} cy={0} r={104} fill="none" stroke={accent} strokeWidth={10} opacity={0.18} />
          <text x={0} y={-4} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={34} fontWeight={700}>
            BALANCE
          </text>
          <text x={0} y={32} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={20}>
            ARCHITECTURAL
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
