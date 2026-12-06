// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene12.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame, hexToRgba } from '../../../design/techTheme';

const SCENE_START_SEC = 237;

export const Scene12: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 3:57 (237s) / 3:58 (238s) Python shines at scripting, automation, data science, AI
  // 4:03 (243s) In backend services, Go brings static type checking catching bugs before runtime
  // 4:08 (248s) Native compilation, goroutines, frictionless binary deployment
  // 4:15 (255s) Respect Python's AI dominance while defending Go for network services
  const bPy = getBeatFrame(238, SCENE_START_SEC, fps, dur);
  const bShield = getBeatFrame(243, SCENE_START_SEC, fps, dur);
  const bRouter = getBeatFrame(248, SCENE_START_SEC, fps, dur);
  const bWin = getBeatFrame(255, SCENE_START_SEC, fps, dur);

  const rightProg = spring({ frame: frame - bPy, fps, config: TECH_THEME.springs.smooth });
  const shieldProg = spring({ frame: frame - bShield, fps, config: TECH_THEME.springs.snappy });
  const routerProg = spring({ frame: frame - bRouter, fps, config: TECH_THEME.springs.snappy });
  const winProg = spring({ frame: frame - bWin, fps, config: TECH_THEME.springs.smooth });

  const bugT = (frame % 45) / 45;
  const bugX = bugT < 0.5 ? interpolate(bugT, [0, 0.5], [190, 395]) : interpolate(bugT, [0.5, 1], [395, 230]);
  const bugY = bugT < 0.5 ? 370 : interpolate(bugT, [0.5, 1], [370, 520], { easing: Easing.out(Easing.quad) });

  const nnNodes = [
    { x: 1180, y: 260 }, { x: 1180, y: 390 }, { x: 1180, y: 520 },
    { x: 1400, y: 295 }, { x: 1400, y: 485 },
    { x: 1620, y: 390 },
  ];

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        <line x1={960} y1={90} x2={960} y2={690} stroke={TECH_THEME.colors.border} strokeWidth={3} strokeDasharray="10 10" />

        {/* Left: Go High-Throughput Router + Static Type Shield */}
        <g opacity={shieldProg}>
          <text x={520} y={110} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.sans} fontSize={40} fontWeight={700}>
            GO NETWORK SERVICES
          </text>

          {/* Compile-time static type shield */}
          <path
            d="M 415 245 L 485 270 L 485 430 Q 485 495 415 535 Q 345 495 345 430 L 345 270 Z"
            fill={TECH_THEME.colors.surface}
            stroke={TECH_THEME.colors.go}
            strokeWidth={3.5}
          />
          <path
            d="M 415 245 L 485 270 L 485 430 Q 485 495 415 535 Q 345 495 345 430 L 345 270 Z"
            fill="none"
            stroke={TECH_THEME.colors.go}
            strokeWidth={9.5}
            opacity={0.18}
          />
          <text x={415} y={396} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.mono} fontSize={22} fontWeight={700}>
            TYPES
          </text>

          {/* Deflected red bug dot */}
          <circle cx={bugX} cy={bugY} r={12} fill={TECH_THEME.colors.danger} />
          <text x={240} y={328} textAnchor="middle" fill={TECH_THEME.colors.danger} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
            BUG BLOCKED
          </text>

          {/* Router & emerald packets */}
          <g opacity={routerProg}>
            <rect x={580} y={295} width={260} height={190} rx={20} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.go} strokeWidth={3.5} />
            <text x={710} y={385} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.sans} fontSize={28} fontWeight={700}>
              NET ROUTER
            </text>
            <text x={710} y={424} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
              NATIVE + BINARY
            </text>
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={495 + ((frame * 7 + i * 90) % 340)} cy={355 + i * 32} r={6} fill={TECH_THEME.colors.win} />
            ))}
          </g>
          <text x={520} y={640} textAnchor="middle" fill={winProg > 0.5 ? TECH_THEME.colors.win : TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={24}>
            STATIC TYPES + GOROUTINES
          </text>
        </g>

        {/* Right: Python AI / Neural Network */}
        <g opacity={rightProg}>
          <text x={1400} y={110} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.sans} fontSize={40} fontWeight={700}>
            PYTHON AI &amp; ML
          </text>

          {/* Connections */}
          {[0, 1, 2].map((i) =>
            [3, 4].map((j) => (
              <line
                key={`${i}-${j}`}
                x1={nnNodes[i].x}
                y1={nnNodes[i].y}
                x2={nnNodes[j].x}
                y2={nnNodes[j].y}
                stroke={hexToRgba(accent, 0.45)}
                strokeWidth={2.5}
              />
            )),
          )}
          {[3, 4].map((i) => (
            <line key={i} x1={nnNodes[i].x} y1={nnNodes[i].y} x2={nnNodes[5].x} y2={nnNodes[5].y} stroke={hexToRgba(accent, 0.55)} strokeWidth={2.5} />
          ))}

          {nnNodes.map((n, idx) => {
            const pulse = 1 + 0.12 * Math.sin(frame * 0.12 + idx);
            return (
              <g key={idx} transform={`translate(${n.x} ${n.y}) scale(${pulse})`}>
                <circle cx={0} cy={0} r={24} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={3.5} />
                <circle cx={0} cy={0} r={24} fill="none" stroke={accent} strokeWidth={9.5} opacity={0.18} />
              </g>
            );
          })}
          <text x={1400} y={640} textAnchor="middle" fill={winProg > 0.5 ? accent : TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={24}>
            SCRIPTING · DATA SCIENCE · AI
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
