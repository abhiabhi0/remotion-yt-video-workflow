// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene24.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame, hexToRgba } from '../../../design/techTheme';

const SCENE_START_SEC = 493;

export const Scene24: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 8:13 (493s) Interviews aren't really about which language you love -> nodes appear
  // 8:18 (498s) Distributed system, weigh trade-offs -> edges & packets glide
  // 8:24 (504s) Keep both servers and team running cleanly at scale -> horizon & closing message
  const bNodes = getBeatFrame(493, SCENE_START_SEC, fps, dur);
  const bEdges = getBeatFrame(498, SCENE_START_SEC, fps, dur);
  const bHorizon = getBeatFrame(504, SCENE_START_SEC, fps, dur);

  const nodeProg = spring({ frame: frame - bNodes, fps, config: TECH_THEME.springs.smooth });
  const lineProg = spring({ frame: frame - bEdges, fps, config: TECH_THEME.springs.smooth });
  const horizonProg = spring({ frame: frame - bHorizon, fps, config: TECH_THEME.springs.smooth });

  const zoomOut = interpolate(frame, [0, dur], [1.08, 0.94], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const nodes = [
    { x: 340, y: 310, color: TECH_THEME.colors.go, r: 22 },
    { x: 600, y: 210, color: accent, r: 26 },
    { x: 640, y: 450, color: TECH_THEME.colors.go, r: 24 },
    { x: 960, y: 330, color: TECH_THEME.colors.go, r: 36 },
    { x: 1280, y: 210, color: accent, r: 26 },
    { x: 1320, y: 450, color: TECH_THEME.colors.go, r: 24 },
    { x: 1580, y: 310, color: accent, r: 22 },
  ];

  const edges = [
    [0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [1, 4], [2, 5],
  ];

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        <g transform={`translate(960 390) scale(${zoomOut}) translate(-960 -390)`}>
          {/* Balanced Horizon Line */}
          <line
            x1={220}
            y1={585}
            x2={1700}
            y2={585}
            stroke={TECH_THEME.colors.go}
            strokeWidth={3.5}
            opacity={0.7 * horizonProg}
            strokeLinecap="round"
          />
          <line
            x1={220}
            y1={585}
            x2={1700}
            y2={585}
            stroke={TECH_THEME.colors.go}
            strokeWidth={11}
            opacity={0.18 * horizonProg}
            strokeLinecap="round"
          />

          {/* Constellation Edges + Gliding Packets */}
          {edges.map(([a, b], idx) => {
            const na = nodes[a];
            const nb = nodes[b];
            const t = (frame * 0.015 + idx * 0.13) % 1;
            const px = interpolate(t, [0, 1], [na.x, nb.x]);
            const py = interpolate(t, [0, 1], [na.y, nb.y]);
            return (
              <g key={`${a}-${b}`} opacity={lineProg}>
                <line x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke={hexToRgba(TECH_THEME.colors.go, 0.35)} strokeWidth={2.5} />
                <circle cx={px} cy={py} r={5.5} fill={accent} />
              </g>
            );
          })}

          {/* Constellation Nodes */}
          {nodes.map((n, idx) => {
            const hum = 1 + 0.06 * Math.sin(frame * 0.09 + idx);
            return (
              <g key={idx} transform={`translate(${n.x} ${n.y}) scale(${nodeProg * hum})`} opacity={nodeProg}>
                <circle cx={0} cy={0} r={n.r} fill={TECH_THEME.colors.surface} stroke={n.color} strokeWidth={3.5} />
                <circle cx={0} cy={0} r={n.r} fill="none" stroke={n.color} strokeWidth={9.5} opacity={0.18} />
              </g>
            );
          })}

          <text x={960} y={662} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={40} fontWeight={700} opacity={horizonProg}>
            SCALE WITH ENGINEERING BALANCE
          </text>
          <text x={960} y={704} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={24} opacity={horizonProg}>
            SERVERS &amp; TEAMS RUNNING CLEANLY AT SCALE
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
