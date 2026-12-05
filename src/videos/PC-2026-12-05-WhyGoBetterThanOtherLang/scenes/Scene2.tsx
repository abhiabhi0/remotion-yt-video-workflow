// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene2.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, getBeatFrame, hexToRgba } from '../../../design/techTheme';

const SCENE_START_SEC = 21;

export const Scene2: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Transcript beats:
  // 0:21 (21s) Here is the trap
  // 0:23 (23s) Courtroom debate
  // 0:26 (26s) Prove Go is objectively better -> giant block slams
  // 0:30 (30s) Call Java bloated, dismiss C as unreadable, write off Python as slow
  // 0:37 (37s) Doesn't sound like expertise
  // 0:40 (40s) Sounds like blind advocacy
  const b1 = getBeatFrame(21, SCENE_START_SEC, fps, dur);
  const b2 = getBeatFrame(23, SCENE_START_SEC, fps, dur);
  const b3 = getBeatFrame(26, SCENE_START_SEC, fps, dur);
  const bJava = getBeatFrame(30, SCENE_START_SEC, fps, dur);
  const bC = getBeatFrame(32.5, SCENE_START_SEC, fps, dur);
  const bPy = getBeatFrame(35, SCENE_START_SEC, fps, dur);
  const b5 = getBeatFrame(37, SCENE_START_SEC, fps, dur);
  const b6 = getBeatFrame(40, SCENE_START_SEC, fps, dur);

  const scaleEnter = spring({ frame: frame - b1, fps, config: TECH_THEME.springs.smooth });
  const debateProg = spring({ frame: frame - b2, fps, config: TECH_THEME.springs.snappy });
  const slamProg = spring({ frame: frame - b3, fps, config: TECH_THEME.springs.impact });
  const tiltDeg = interpolate(slamProg, [0, 1], [0, -16], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const badges = [
    { label: 'JAVA', sub: 'BLOATED', x: 1180, y: 245, delay: bJava },
    { label: 'C / C++', sub: 'UNREADABLE', x: 1410, y: 210, delay: bC },
    { label: 'PYTHON', sub: 'SLOW', x: 1640, y: 175, delay: bPy },
  ];

  const warnProg = spring({ frame: frame - b5, fps, config: TECH_THEME.springs.snappy });
  const flicker = frame >= b6 ? 0.65 + 0.35 * Math.abs(Math.sin(frame * 0.45)) : warnProg * 0.85;
  const slamDropY = interpolate(slamProg, [0, 1], [-140, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
        {/* Top context badge */}
        <g opacity={debateProg}>
          <rect x={770} y={42} width={380} height={44} rx={22} fill={TECH_THEME.colors.surface} stroke={accent} strokeWidth={2} />
          <text x={960} y={71} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={22} fontWeight={700}>
            TRAP: COURTROOM DEBATE
          </text>
        </g>

        {/* Fulcrum base */}
        <g opacity={scaleEnter}>
          <polygon
            points="960,460 895,620 1025,620"
            fill={TECH_THEME.colors.surface}
            stroke={TECH_THEME.colors.border}
            strokeWidth={4}
          />
          <rect x={820} y={620} width={280} height={18} rx={9} fill={TECH_THEME.colors.border} />
        </g>

        {/* Tilting balance beam */}
        <g transform={`rotate(${tiltDeg} 960 460)`} opacity={scaleEnter}>
          <rect x={300} y={448} width={1320} height={22} rx={11} fill={TECH_THEME.colors.surface} stroke={TECH_THEME.colors.textSecondary} strokeWidth={3} />
          <circle cx={960} cy={459} r={18} fill={TECH_THEME.colors.go} />

          {/* Left oversized Go block slamming down */}
          <g transform={`translate(0 ${slamDropY})`} opacity={debateProg}>
            <rect
              x={340}
              y={220}
              width={360}
              height={216}
              rx={22}
              fill={TECH_THEME.colors.surface}
              stroke={TECH_THEME.colors.go}
              strokeWidth={4}
            />
            <rect
              x={340}
              y={220}
              width={360}
              height={216}
              rx={22}
              fill="none"
              stroke={TECH_THEME.colors.go}
              strokeWidth={10}
              opacity={0.18}
            />
            <text x={520} y={322} textAnchor="middle" fill={TECH_THEME.colors.go} fontFamily={TECH_THEME.fonts.sans} fontSize={44} fontWeight={700}>
              GO WINS ALL
            </text>
            <text x={520} y={372} textAnchor="middle" fill={TECH_THEME.colors.textSecondary} fontFamily={TECH_THEME.fonts.mono} fontSize={24}>
              OBJECTIVELY BEST?
            </text>
          </g>
        </g>

        {/* Opposing amber badges with coral X slashes synced to Java, C, Python */}
        {badges.map((b) => {
          const xProg = spring({ frame: frame - b.delay, fps, config: TECH_THEME.springs.impact });
          return (
            <g key={b.label} opacity={debateProg}>
              <rect
                x={b.x - 94}
                y={b.y - 46}
                width={188}
                height={92}
                rx={16}
                fill={TECH_THEME.colors.surface}
                stroke={TECH_THEME.colors.tradeoff}
                strokeWidth={3}
              />
              <text x={b.x} y={b.y + 4} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700}>
                {b.label}
              </text>
              {frame >= b.delay && (
                <g opacity={xProg}>
                  <text x={b.x} y={b.y + 34} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={18} fontWeight={700}>
                    &quot;{b.sub}&quot;
                  </text>
                  <line
                    x1={b.x - 72}
                    y1={b.y - 36}
                    x2={b.x - 72 + 144 * xProg}
                    y2={b.y - 36 + 72 * xProg}
                    stroke={accent}
                    strokeWidth={7}
                    strokeLinecap="round"
                  />
                  <line
                    x1={b.x + 72}
                    y1={b.y - 36}
                    x2={b.x + 72 - 144 * xProg}
                    y2={b.y - 36 + 72 * xProg}
                    stroke={accent}
                    strokeWidth={7}
                    strokeLinecap="round"
                  />
                  <line
                    x1={b.x - 72}
                    y1={b.y - 36}
                    x2={b.x - 72 + 144 * xProg}
                    y2={b.y - 36 + 72 * xProg}
                    stroke={accent}
                    strokeWidth={13}
                    opacity={0.18}
                    strokeLinecap="round"
                  />
                </g>
              )}
            </g>
          );
        })}

        {/* Bottom warning strip */}
        <g opacity={flicker}>
          <rect
            x={260}
            y={672}
            width={1400}
            height={54}
            rx={12}
            fill={hexToRgba(accent, 0.14)}
            stroke={accent}
            strokeWidth={2.5}
          />
          <text x={960} y={708} textAnchor="middle" fill={accent} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700}>
            {frame >= b6 ? 'SIGNAL: BLIND ADVOCACY (NOT EXPERTISE)' : 'TO A HIRING MANAGER: NOT EXPERTISE'}
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
