// src/scenes/Scene22.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

const OUTER_RINGS = [235, 295, 355];

export const Scene22: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <g transform="translate(960, 560)">
          {/* Outer rotating golden rings at a distance */}
          {OUTER_RINGS.map((r, i) => (
            <g key={r} transform={`rotate(${frame * (i % 2 === 0 ? 0.6 : -0.45)})`}>
              <circle
                cx={0}
                cy={0}
                r={r}
                fill="none"
                stroke={COLORS.gold}
                strokeWidth={2}
                strokeDasharray="28 18"
                opacity={0.7 - i * 0.12}
              />
              <circle cx={r} cy={0} r={5} fill={COLORS.gold} />
            </g>
          ))}

          {/* Completely motionless inner saffron lotus core */}
          {Array.from({ length: 8 }).map((_, i) => (
            <path
              key={i}
              d="M 0,-25 Q 34,-85 0,-135 Q -34,-85 0,-25 Z"
              fill={COLORS.saffron}
              fillOpacity={0.22}
              stroke={COLORS.saffron}
              strokeWidth={2.2}
              transform={`rotate(${i * 45})`}
            />
          ))}
          <circle cx={0} cy={0} r={18} fill={COLORS.saffron} />
          <circle cx={0} cy={0} r={6} fill={COLORS.offWhite} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};