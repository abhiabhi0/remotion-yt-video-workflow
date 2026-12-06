// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene21.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame, hexToRgba } from '../../../design/techTheme';

const SCENE_START_SEC = 434;

export const Scene21: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 7:14 (434s) Fifth myth: goroutines mean we don't need synchronization
  // 7:18 (438s) Nothing exposes a junior mental model faster -> strike-through
  // 7:21 (441s) Race conditions, deadlocks, silent goroutine leaks -> knot pulses
  // 7:30 (450s) Synchronization, context cancellation, clean lifecycle -> emerald gates descend
  const bMyth = getBeatFrame(434, SCENE_START_SEC, fps, dur);
  const bStrike = getBeatFrame(438, SCENE_START_SEC, fps, dur);
  const bKnot = getBeatFrame(441, SCENE_START_SEC, fps, dur);
  const bGates = getBeatFrame(450, SCENE_START_SEC, fps, dur);

  const mythProg = spring({ frame: frame - bMyth, fps, config: TECH_THEME.springs.snappy });
  const strikeProg = spring({ frame: frame - bStrike, fps, config: TECH_THEME.springs.impact });
  const knotProg = spring({ frame: frame - bKnot, fps, config: TECH_THEME.springs.snappy });
  const gateProg = spring({ frame: frame - bGates, fps, config: TECH_THEME.springs.snappy });

  const knotOpacity = knotProg * interpolate(gateProg, [0, 0.7], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const gateY = interpolate(gateProg, [0, 1], [-120, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const knotPulse = 1 + 0.08 * Math.sin(frame * 0.35);

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Myth Banner */}
        <g opacity={mythProg}>
          <rect x={460} y={66} width={1000} height={106} rx={18} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3.5} />
          <text x={960} y={132} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={36} fontWeight={700}>
            MYTH 5: NO SYNCHRONIZATION NEEDED
          </text>
          {frame >= bStrike && (
            <line
              x1={510}
              y1={156}
              x2={510 + 900 * strikeProg}
              y2={156 - 76 * strikeProg}
              stroke={accent}
              strokeWidth={9}
              strokeLinecap="round"
            />
          )}
        </g>

        {/* Horizontal Goroutine Lanes */}
        {[310, 430, 550].map((ly, i) => {
          const speed = gateProg > 0.5 ? 9 : 0;
          const dotX = gateProg > 0.5 ? 240 + ((frame * speed + i * 210) % 1440) : 870 + i * 20;
          return (
            <g key={ly} opacity={mythProg}>
              <line x1={220} y1={ly} x2={1700} y2={ly} stroke={hexToRgba(TECH_THEME.colors.go, 0.45)} strokeWidth={5} />
              <circle cx={dotX} cy={ly} r={11} fill={TECH_THEME.colors.go} />
              <circle cx={dotX} cy={ly} r={17} fill="none" stroke={TECH_THEME.colors.go} strokeWidth={6} opacity={0.18} />
            </g>
          );
        })}

        {/* Deadlock Knot (Before Gates) */}
        <g transform={`translate(960 430) scale(${knotPulse})`} opacity={knotOpacity}>
          <circle cx={0} cy={0} r={118} fill={hexToRgba(accent, 0.16)} stroke={accent} strokeWidth={5} strokeDasharray="18 10" />
          <path d="M -70 -50 C 40 -70, -40 70, 70 50 M -70 50 C 40 70, -40 -70, 70 -50" fill="none" stroke={accent} strokeWidth={6} />
          <text x={0} y={162} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700}>
            RACES · DEADLOCKS · LEAKS
          </text>
        </g>

        {/* Emerald Mutex & Context Gates Descending */}
        <g transform={`translate(0 ${gateY})`} opacity={gateProg}>
          {[
            { x: 640, label: 'sync.Mutex' },
            { x: 1280, label: 'ctx.Done()' },
          ].map((g) => (
            <g key={g.label}>
              <rect x={g.x - 110} y={245} width={220} height={365} rx={18} fill={hexToRgba(TECH_THEME.colors.win, 0.1)} stroke={TECH_THEME.colors.win} strokeWidth={3.5} />
              <rect x={g.x - 110} y={245} width={220} height={365} rx={18} fill="none" stroke={TECH_THEME.colors.win} strokeWidth={9.5} opacity={0.18} />
              <text x={g.x} y={286} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={24} fontWeight={700}>
                {g.label}
              </text>
            </g>
          ))}
        </g>

        <text x={960} y={694} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700} opacity={gateProg}>
          SYNCHRONIZATION · CONTEXT · LIFECYCLE
        </text>
      </svg>
    </AbsoluteFill>
  );
};
