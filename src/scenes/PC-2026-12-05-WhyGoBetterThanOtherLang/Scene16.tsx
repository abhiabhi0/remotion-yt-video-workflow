// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene16.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, hexToRgba } from '../../design/techTheme';

export const Scene16: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const b1 = Math.round(dur * 0.05);
  const b2 = Math.round(dur * 0.28);
  const b3 = Math.round(dur * 0.54);
  const b4 = Math.round(dur * 0.78);

  const meshProg = spring({ frame: frame - b1, fps, config: TECH_THEME.springs.smooth });
  const protoProg = spring({ frame: frame - b2, fps, config: TECH_THEME.springs.snappy });
  const targetProg = spring({ frame: frame - b3, fps, config: TECH_THEME.springs.snappy });
  const meterProg = spring({ frame: frame - b4, fps, config: TECH_THEME.springs.smooth });

  const targets = [
    { y: 170, proto: 'HTTP', label: 'MEDIA STREAMS' },
    { y: 335, proto: 'gRPC', label: 'DVR STORAGE' },
    { y: 500, proto: 'BROKER', label: 'EDGE CACHE' },
  ];

  const steadyCpu = 42 + Math.sin(frame * 0.08) * 2.5;
  const steadyMem = 34 + Math.cos(frame * 0.06) * 2;

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Left: User traffic dots */}
        <g opacity={meshProg}>
          <rect x={160} y={200} width={220} height={270} rx={20} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.border} strokeWidth={3} />
          <text x={270} y={256} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={28} fontWeight={700}>
            10K+ USERS
          </text>
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 380 + ((frame * 8 + i * 55) % 210);
            const y = 240 + i * 48;
            return (
              <g key={i}>
                <line x1={380} y1={y} x2={590} y2={y} stroke={hexToRgba(accent, 0.35)} strokeWidth={2.5} />
                <circle cx={x} cy={y} r={6} fill={accent} />
              </g>
            );
          })}
        </g>

        {/* Center: Go Microservice Mesh */}
        <g opacity={meshProg}>
          <rect x={590} y={140} width={350} height={390} rx={24} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={4} />
          <rect x={590} y={140} width={350} height={390} rx={24} fill="none" stroke={accent} strokeWidth={10} opacity={0.18} />
          <text x={765} y={204} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.sans} fontSize={32} fontWeight={700}>
            GO MESH
          </text>
          {['API GATEWAY', 'STREAM SVC', 'WORKER POOL'].map((svc, i) => (
            <g key={svc}>
              <rect x={630} y={235 + i * 90} width={270} height={68} rx={12} fill={hexToRgba(accent, 0.12)} stroke={accent} strokeWidth={2} />
              <text x={765} y={278 + i * 90} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={23}>
                {svc}
              </text>
            </g>
          ))}
        </g>

        {/* Protocol Bridges & Emerald Target Nodes */}
        {targets.map((t, i) => {
          const px = 940 + ((frame * 7 + i * 110) % 410);
          return (
            <g key={t.label} opacity={targetProg}>
              <line x1={940} y1={t.y} x2={1360} y2={t.y} stroke={hexToRgba(TECH_THEME.colors.win, 0.55)} strokeWidth={3.5} />
              <circle cx={px} cy={t.y} r={7} fill={TECH_THEME.colors.win} />
              <rect x={1085} y={t.y - 24} width={130} height={44} rx={10} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={2} opacity={protoProg} />
              <text x={1150} y={t.y + 6} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={22} fontWeight={700} opacity={protoProg}>
                {t.proto}
              </text>

              <rect x={1360} y={t.y - 52} width={360} height={104} rx={18} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.win} strokeWidth={3.5} />
              <rect x={1360} y={t.y - 52} width={360} height={104} rx={18} fill="none" stroke={TECH_THEME.colors.win} strokeWidth={9.5} opacity={0.18} />
              <text x={1540} y={t.y + 10} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={28} fontWeight={700}>
                {t.label}
              </text>
            </g>
          );
        })}

        {/* Steady Resource Bars Underneath */}
        <g opacity={meterProg}>
          <rect x={360} y={615} width={560} height={74} rx={14} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.border} strokeWidth={2.5} />
          <text x={400} y={660} fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={24}>CPU</text>
          <rect x={480} y={640} width={390} height={24} rx={12} fill={TECH_THEME.colors.border} />
          <rect x={480} y={640} width={3.9 * steadyCpu} height={24} rx={12} fill={TECH_THEME.colors.win} />

          <rect x={1000} y={615} width={560} height={74} rx={14} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.border} strokeWidth={2.5} />
          <text x={1040} y={660} fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={24}>RAM</text>
          <rect x={1120} y={640} width={390} height={24} rx={12} fill={TECH_THEME.colors.border} />
          <rect x={1120} y={640} width={3.9 * steadyMem} height={24} rx={12} fill={accent} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};