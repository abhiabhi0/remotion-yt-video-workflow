// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene13.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame, hexToRgba } from '../../../design/techTheme';

const SCENE_START_SEC = 261;

export const Scene13: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 4:21 (261s) Asked about Node.js or Rust
  // 4:24 (264s) Node.js single event loop vs Go multithreaded goroutines
  // 4:33 (273s) Rust steep curve (ownership & lifetimes) vs Go gentle learning curve
  // 4:38 (278s) Rust strict compile-time memory safety padlock
  const bIntro = getBeatFrame(261, SCENE_START_SEC, fps, dur);
  const bNode = getBeatFrame(264, SCENE_START_SEC, fps, dur);
  const bRust = getBeatFrame(273, SCENE_START_SEC, fps, dur);
  const bLock = getBeatFrame(278, SCENE_START_SEC, fps, dur);

  const introProg = spring({ frame: frame - bIntro, fps, config: TECH_THEME.springs.smooth });
  const topProg = spring({ frame: frame - bNode, fps, config: TECH_THEME.springs.snappy });
  const botProg = spring({ frame: frame - bRust, fps, config: TECH_THEME.springs.snappy });
  const curveProg = interpolate(frame, [bRust, bLock + 20], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lockProg = spring({ frame: frame - bLock, fps, config: TECH_THEME.springs.snappy });

  const loopRad = ((frame * 5) * Math.PI) / 180;

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Top Strip: Node.js Event Loop vs Go Parallel Lanes */}
        <g opacity={0.2 + 0.8 * Math.max(introProg * 0.3, topProg)}>
          <rect x={160} y={70} width={1600} height={290} rx={22} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.border} strokeWidth={3} />
          <text x={450} y={128} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.sans} fontSize={32} fontWeight={700}>
            NODE.JS EVENT LOOP
          </text>
          <circle cx={450} cy={240} r={74} fill="none" stroke={accent} strokeWidth={5} strokeDasharray="24 10" />
          <circle cx={450 + Math.cos(loopRad) * 74} cy={240 + Math.sin(loopRad) * 74} r={10} fill={accent} />
          <text x={450} y={248} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
            1 LOOP
          </text>

          <line x1={840} y1={115} x2={840} y2={325} stroke={TECH_THEME.colors.border} strokeWidth={2.5} strokeDasharray="8 8" />

          <text x={1300} y={128} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.sans} fontSize={32} fontWeight={700}>
            GO MULTITHREADED GOROUTINES
          </text>
          {[185, 235, 285].map((ly, i) => (
            <g key={ly}>
              <line x1={940} y1={ly} x2={1660} y2={ly} stroke={hexToRgba(TECH_THEME.colors.go, 0.45)} strokeWidth={4} />
              <circle cx={960 + ((frame * 10 + i * 160) % 680)} cy={ly} r={9} fill={TECH_THEME.colors.go} />
              <circle cx={960 + ((frame * 10 + i * 160) % 680)} cy={ly} r={15} fill="none" stroke={TECH_THEME.colors.go} strokeWidth={5} opacity={0.18} />
            </g>
          ))}
        </g>

        {/* Bottom Strip: Rust Steep Curve + Safety Lock vs Go Gentle Ramp */}
        <g opacity={botProg}>
          <rect x={160} y={420} width={1600} height={290} rx={22} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.border} strokeWidth={3} />

          {/* Rust side */}
          <text x={500} y={476} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.sans} fontSize={32} fontWeight={700}>
            RUST: STRICT SAFETY
          </text>
          <path
            d="M 240 660 Q 430 655 560 515"
            fill="none"
            stroke={accent}
            strokeWidth={6}
            strokeDasharray="420"
            strokeDashoffset={420 * (1 - curveProg)}
            strokeLinecap="round"
          />
          {/* Padlock */}
          <g transform="translate(650 545)" opacity={lockProg}>
            <path d="M -22 0 V -20 A 22 22 0 0 1 22 -20 V 0" fill="none" stroke={TECH_THEME.colors.win} strokeWidth={5} />
            <rect x={-32} y={0} width={64} height={52} rx={10} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.win} strokeWidth={3.5} />
            <text x={0} y={82} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={20}>
              OWNERSHIP &amp;
            </text>
            <text x={0} y={106} textAnchor="middle" fill={TECH_THEME.colors.win} fontFamily={TECH_THEME.fonts.mono} fontSize={20}>
              LIFETIMES
            </text>
          </g>

          <line x1={840} y1={465} x2={840} y2={675} stroke={TECH_THEME.colors.border} strokeWidth={2.5} strokeDasharray="8 8" />

          {/* Go side */}
          <text x={1300} y={476} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.sans} fontSize={32} fontWeight={700}>
            GO: FAST ONBOARDING
          </text>
          <path
            d="M 940 660 L 1640 570"
            fill="none"
            stroke={TECH_THEME.colors.go}
            strokeWidth={6}
            strokeDasharray="720"
            strokeDashoffset={720 * (1 - curveProg)}
            strokeLinecap="round"
          />
          <path
            d="M 940 660 L 1640 570"
            fill="none"
            stroke={TECH_THEME.colors.go}
            strokeWidth={12}
            opacity={0.18 * curveProg}
            strokeLinecap="round"
          />
          <text x={1300} y={664} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={22}>
            GENTLE LEARNING CURVE
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
