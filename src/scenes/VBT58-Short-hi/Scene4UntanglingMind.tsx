import React from "react";
import {
  AbsoluteFill,
  interpolate,
  interpolateColors,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../lib/fonts";

const WAVE_ROWS = [-84, -56, -28, 0, 28, 56, 84];
const SAMPLE_STEPS = 48;

/**
 * Builds a smooth SVG path that morphs from chaotic tangled loops
 * (chaos = 1) into calm horizontal sine waves (chaos = 0).
 */
const buildMorphWavePath = (
  rowY: number,
  rowIdx: number,
  chaos: number,
  frame: number,
): string => {
  const xStart = -220;
  const xEnd = 220;
  const points: string[] = [];

  for (let s = 0; s <= SAMPLE_STEPS; s++) {
    const t = s / SAMPLE_STEPS;
    const baseX = xStart + (xEnd - xStart) * t;

    // Chaotic tangled loop component
    const tangleAngle = t * Math.PI * (5 + (rowIdx % 3)) + rowIdx * 1.4 + frame * 0.06;
    const dxChaos = Math.cos(tangleAngle * 1.7) * 34 * chaos;
    const dyChaos =
      (Math.sin(tangleAngle * 2.3) * 44 +
        Math.cos(t * Math.PI * 9 - frame * 0.09 + rowIdx) * 24) *
      chaos;

    // Calm harmonic sine wave component
    const calmAmp = 10 + (1 - chaos) * 4;
    const dyCalm =
      Math.sin(t * Math.PI * 3 - frame * 0.08 + rowIdx * 0.55) * calmAmp;

    const px = baseX + dxChaos;
    const py = rowY + dyChaos + dyCalm;
    points.push(`${s === 0 ? "M" : "L"} ${px.toFixed(1)},${py.toFixed(1)}`);
  }

  return points.join(" ");
};

/**
 * Scene 4 (Metaphor - Untangling Mind): Minimal geometric head silhouette where
 * tangled #FF9933 thought-lines smoothly untangle into calm #D4AF37 sine waves.
 */
export const Scene4UntanglingMind: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Smooth transition from tangled chaos (1) to calm clarity (0)
  const chaos = interpolate(
    frame,
    [16, Math.round(durationInFrames * 0.78)],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const waveColor = interpolateColors(
    1 - chaos,
    [0, 1],
    [COLORS.saffron, COLORS.gold],
  );
  const headGlowOpacity = interpolate(chaos, [0, 1], [0.34, 0.14]);

  // Geometric profile head silhouette centered around (0, 0)
  const headPath =
    "M -95,215 L -95,120 C -145,85 -168,20 -165,-45 C -162,-145 -85,-220 12,-220 C 98,-220 156,-162 162,-85 L 178,-38 C 184,-24 176,-14 162,-12 L 154,12 C 164,22 160,34 150,40 L 148,58 C 155,70 144,88 122,94 L 84,102 L 76,215 Z";

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ width: "100%", height: "100%" }}
      >
        <defs>
          <radialGradient id="s4-head-aura" cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor={COLORS.gold} stopOpacity="0.4" />
            <stop offset="55%" stopColor={COLORS.saffron} stopOpacity="0.14" />
            <stop offset="100%" stopColor={COLORS.bg} stopOpacity="0" />
          </radialGradient>
          <clipPath id="s4-head-clip">
            <path d={headPath} />
          </clipPath>
        </defs>

        <g transform="translate(540, 815)">
          {/* Soft ambient halo */}
          <circle cx={0} cy={-20} r={340} fill="url(#s4-head-aura)" opacity={headGlowOpacity * 2} />

          {/* Outer geometric framing circles */}
          <circle
            cx={0}
            cy={-20}
            r={270}
            fill="none"
            stroke={COLORS.gold}
            strokeOpacity={0.22}
            strokeWidth={1.5}
            strokeDasharray="6 10"
          />

          {/* Head silhouette base */}
          <path d={headPath} fill="#141223" />

          {/* Clipped thought-lines untangling inside the head */}
          <g clipPath="url(#s4-head-clip)">
            {WAVE_ROWS.map((rowY, idx) => (
              <path
                key={`wave-${idx}`}
                d={buildMorphWavePath(rowY - 40, idx, chaos, frame)}
                fill="none"
                stroke={waveColor}
                strokeWidth={2.8}
                strokeOpacity={0.88 - Math.abs(idx - 3) * 0.08}
                strokeLinecap="round"
              />
            ))}
          </g>

          {/* Clean geometric head outline */}
          <path
            d={headPath}
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={3}
            strokeLinejoin="round"
          />

          {/* Subtle third-eye bindu point emerging as thoughts calm */}
          <circle
            cx={126}
            cy={-68}
            r={interpolate(1 - chaos, [0, 1], [2, 6])}
            fill={COLORS.gold}
            opacity={interpolate(1 - chaos, [0.2, 1], [0.1, 0.95], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
