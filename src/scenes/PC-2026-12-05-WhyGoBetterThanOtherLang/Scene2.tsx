// src/scenes/PC-2026-12-05-WhyGoBetterThanOtherLang/Scene2.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { TECH_THEME, TechSceneProps, getAccentForSceneType, hexToRgba } from '../../design/techTheme';

export const Scene2: React.FC<TechSceneProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = getAccentForSceneType(scene.type);
  const dur = Math.max(30, durationInFrames);

  const stageOpacity =
    interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const b1 = Math.round(dur * 0.05);
  const b2 = Math.round(dur * 0.28);
  const b3 = Math.round(dur * 0.56);
  const b4 = Math.round(dur * 0.80);

  const scaleEnter = spring({ frame: frame - b1, fps, config: TECH_THEME.springs.smooth });
  const slamProg = spring({ frame: frame - b2, fps, config: TECH_THEME.springs.impact });
  const tiltDeg = interpolate(slamProg, [0, 1], [0, -16], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const badges = [
    { label: 'JAVA', x: 1210, y: 245, delay: b3 },
    { label: 'C++', x: 1410, y: 210, delay: b3 + 12 },
    { label: 'PYTHON', x: 1610, y: 175, delay: b3 + 24 },
  ];

  const flicker = frame >= b4 ? 0.55 + 0.45 * Math.abs(Math.sin(frame * 0.45)) : 0;
  const slamDropY = interpolate(slamProg, [0, 1], [-140, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: stageOpacity }}>
      <svg viewBox="0 0 1920 780" width="1920" height="780">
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
          <g transform={`translate(0 ${slamDropY})`}>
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
              OVERLOADED CLAIM
            </text>
          </g>
        </g>

        {/* Opposing amber badges with coral X slashes */}
        {badges.map((b) => {
          const xProg = spring({ frame: frame - b.delay, fps, config: TECH_THEME.springs.impact });
          return (
            <g key={b.label} opacity={scaleEnter}>
              <rect
                x={b.x - 84}
                y={b.y - 44}
                width={168}
                height={88}
                rx={16}
                fill={TECH_THEME.colors.surface}
                stroke={TECH_THEME.colors.tradeoff}
                strokeWidth={3}
              />
              <text x={b.x} y={b.y + 10} textAnchor="middle" fill={TECH_THEME.colors.textPrimary} fontFamily={TECH_THEME.fonts.mono} fontSize={26} fontWeight={700}>
                {b.label}
              </text>
              {frame >= b.delay && (
                <g opacity={xProg}>
                  <line
                    x1={b.x - 62}
                    y1={b.y - 34}
                    x2={b.x - 62 + 124 * xProg}
                    y2={b.y - 34 + 68 * xProg}
                    stroke={accent}
                    strokeWidth={7}
                    strokeLinecap="round"
                  />
                  <line
                    x1={b.x + 62}
                    y1={b.y - 34}
                    x2={b.x + 62 - 124 * xProg}
                    y2={b.y - 34 + 68 * xProg}
                    stroke={accent}
                    strokeWidth={7}
                    strokeLinecap="round"
                  />
                  <line
                    x1={b.x - 62}
                    y1={b.y - 34}
                    x2={b.x - 62 + 124 * xProg}
                    y2={b.y - 34 + 68 * xProg}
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

        {/* Bottom flickering warning strip */}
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
            SIGNAL: BLIND ADVOCACY
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};