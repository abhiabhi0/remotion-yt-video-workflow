// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene22.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame } from '../../../design/techTheme';

const SCENE_START_SEC = 457;

export const Scene22: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 7:37 (457s) Bring yourself back into that interview room -> room silhouettes
  // 7:39 (459s) 5 pillars, Java/C/Python, Node/Rust, microservices, avoided every rookie trap -> 5 checks cascade
  // 7:51 (471s) Crisp closing line that lands the argument -> horizontal cyan bridge stabilizes
  const bRoom = getBeatFrame(457, SCENE_START_SEC, fps, dur);
  const c1 = getBeatFrame(459, SCENE_START_SEC, fps, dur);
  const c2 = getBeatFrame(462, SCENE_START_SEC, fps, dur);
  const c3 = getBeatFrame(464.5, SCENE_START_SEC, fps, dur);
  const c4 = getBeatFrame(467, SCENE_START_SEC, fps, dur);
  const c5 = getBeatFrame(469, SCENE_START_SEC, fps, dur);
  const bBridge = getBeatFrame(471, SCENE_START_SEC, fps, dur);

  const roomProg = spring({ frame: frame - bRoom, fps, config: TECH_THEME.springs.smooth });
  const bridgeProg = spring({ frame: frame - bBridge, fps, config: TECH_THEME.springs.smooth });

  const checks = [
    { label: '5 PILLARS', x: 520, delay: c1 },
    { label: 'JAVA/C/PY', x: 740, delay: c2 },
    { label: 'NODE/RUST', x: 960, delay: c3 },
    { label: 'MICROSVCS', x: 1180, delay: c4 },
    { label: 'NO TRAPS', x: 1400, delay: c5 },
  ];

  const zoom = interpolate(frame, [0, dur], [1.04, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        <g transform={`translate(960 390) scale(${zoom}) translate(-960 -390)`}>
          {/* Table baseline */}
          <line x1={260} y1={630} x2={1660} y2={630} stroke={TECH_THEME.colors.border} strokeWidth={6} strokeLinecap="round" opacity={roomProg} />

          {/* Steady cyan horizontal light bridge */}
          <line
            x1={420}
            y1={465}
            x2={420 + 1080 * bridgeProg}
            y2={465}
            stroke={TECH_THEME.colors.go}
            strokeWidth={6}
            strokeLinecap="round"
            opacity={bridgeProg}
          />
          <line
            x1={420}
            y1={465}
            x2={420 + 1080 * bridgeProg}
            y2={465}
            stroke={TECH_THEME.colors.go}
            strokeWidth={14}
            opacity={0.18 * bridgeProg}
            strokeLinecap="round"
          />

          {/* Left silhouette: Senior Candidate */}
          <g transform="translate(340 0)" opacity={roomProg}>
            <circle cx={0} cy={425} r={46} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.go} strokeWidth={3.5} />
            <path d="M -68 626 C -68 518, 68 518, 68 626 Z" fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.go} strokeWidth={3.5} />
            <text x={0} y={684} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.mono} fontSize={24}>
              SENIOR SIGNAL
            </text>
          </g>

          {/* Right silhouette: Interviewer */}
          <g transform="translate(1580 0)" opacity={roomProg}>
            <circle cx={0} cy={425} r={46} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3.5} />
            <path d="M -68 626 C -68 518, 68 518, 68 626 Z" fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3.5} />
            <text x={0} y={684} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={24}>
              STRONG HIRE
            </text>
          </g>

          {/* Five cascading emerald checkmarks */}
          {checks.map((c) => {
            const cp = spring({ frame: frame - c.delay, fps, config: TECH_THEME.springs.snappy });
            return (
              <g key={c.label} transform={`translate(${c.x} ${245 - (1 - cp) * 40}) scale(${cp})`} opacity={cp}>
                <circle cx={0} cy={0} r={44} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3.5} />
                <circle cx={0} cy={0} r={44} fill="none" stroke={accent} strokeWidth={9.5} opacity={0.18} />
                <path d="M -18 2 L -5 15 L 20 -14" fill="none" stroke={accent} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
                <text x={0} y={82} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={21} fontWeight={600}>
                  {c.label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
