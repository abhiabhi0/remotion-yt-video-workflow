import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../utils/fonts";

const OUTER_PETAL_ANGLES = Array.from({ length: 12 }, (_, i) => i * 30);
const INNER_PETAL_ANGLES = Array.from({ length: 8 }, (_, i) => i * 45);
const STAR_RING_ANGLES = Array.from({ length: 24 }, (_, i) => i * 15);

/**
 * Global background layer with deep indigo base, slowly rotating sacred
 * geometry lotus/mandala watermark at 6% opacity, and 4px gold top progress bar.
 */
export const GlobalBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const outerRotation = interpolate(
    frame,
    [0, durationInFrames],
    [0, 54],
    { extrapolateRight: "clamp" },
  );
  const innerRotation = interpolate(
    frame,
    [0, durationInFrames],
    [0, -36],
    { extrapolateRight: "clamp" },
  );
  const progressPercent = interpolate(
    frame,
    [0, Math.max(1, durationInFrames - 1)],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      {/* Subtle ambient indigo radial depth */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, #19162D 0%, #0F0E17 70%)",
        }}
      />

      {/* Slowly rotating sacred geometry lotus/mandala watermark at 6% opacity */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <svg
          width={980}
          height={980}
          viewBox="-490 -490 980 980"
          style={{ opacity: 0.06 }}
        >
          {/* Outer rotating mandala layer */}
          <g transform={`rotate(${outerRotation})`}>
            <circle
              cx={0}
              cy={0}
              r={430}
              fill="none"
              stroke={COLORS.gold}
              strokeWidth={1.5}
              strokeDasharray="6 10"
            />
            <circle
              cx={0}
              cy={0}
              r={380}
              fill="none"
              stroke={COLORS.gold}
              strokeWidth={2}
            />
            <circle
              cx={0}
              cy={0}
              r={315}
              fill="none"
              stroke={COLORS.saffron}
              strokeWidth={1.5}
            />

            {/* 12 outer lotus petals */}
            {OUTER_PETAL_ANGLES.map((deg) => (
              <g key={`outer-${deg}`} transform={`rotate(${deg})`}>
                <path
                  d="M 0,-380 C 48,-310 56,-245 0,-195 C -56,-245 -48,-310 0,-380 Z"
                  fill="none"
                  stroke={COLORS.gold}
                  strokeWidth={2}
                />
                <path
                  d="M 0,-355 C 24,-305 26,-255 0,-215 C -26,-255 -24,-305 0,-355 Z"
                  fill="none"
                  stroke={COLORS.saffron}
                  strokeWidth={1.2}
                />
              </g>
            ))}

            {/* 24 subtle geometric rays */}
            {STAR_RING_ANGLES.map((deg) => (
              <line
                key={`ray-${deg}`}
                x1={0}
                y1={-385}
                x2={0}
                y2={-425}
                stroke={COLORS.gold}
                strokeWidth={1.5}
                transform={`rotate(${deg})`}
              />
            ))}
          </g>

          {/* Counter-rotating inner sacred geometry */}
          <g transform={`rotate(${innerRotation})`}>
            {/* Hexagram / sacred triangles */}
            <polygon
              points="0,-210 182,105 -182,105"
              fill="none"
              stroke={COLORS.gold}
              strokeWidth={2}
            />
            <polygon
              points="0,210 182,-105 -182,-105"
              fill="none"
              stroke={COLORS.gold}
              strokeWidth={2}
            />

            {/* 8 inner lotus petals */}
            {INNER_PETAL_ANGLES.map((deg) => (
              <path
                key={`inner-${deg}`}
                d="M 0,-190 C 32,-145 32,-95 0,-55 C -32,-95 -32,-145 0,-190 Z"
                fill="none"
                stroke={COLORS.saffron}
                strokeWidth={1.8}
                transform={`rotate(${deg})`}
              />
            ))}

            <circle
              cx={0}
              cy={0}
              r={54}
              fill="none"
              stroke={COLORS.gold}
              strokeWidth={2}
            />
            <circle cx={0} cy={0} r={10} fill={COLORS.saffron} />
          </g>
        </svg>
      </AbsoluteFill>

      {/* Top edge 4px gold progress bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          backgroundColor: "rgba(212, 175, 55, 0.14)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progressPercent}%`,
            backgroundColor: COLORS.gold,
            boxShadow: "0 0 12px rgba(212, 175, 55, 0.7)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
