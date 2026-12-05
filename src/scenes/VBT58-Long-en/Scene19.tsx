// src/scenes/Scene19.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

export const Scene19: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const t = interpolate(frame, [10, durationInFrames * 0.85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const arcOpacity = interpolate(t, [0, 0.2, 0.72, 1], [0, 0.95, 0.6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dashOffset = interpolate(t, [0, 1], [1200, -1200]);

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <path
          d="M 360,780 Q 920,420 1520,250"
          fill="none"
          stroke={COLORS.saffron}
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeDasharray="340 1400"
          strokeDashoffset={dashOffset}
          opacity={arcOpacity}
        />
        <circle
          cx={interpolate(t, [0, 1], [360, 1520])}
          cy={interpolate(t * t, [0, 1], [780, 250]) - Math.sin(t * Math.PI) * 110}
          r={6}
          fill={COLORS.offWhite}
          opacity={arcOpacity}
        />
      </svg>
    </AbsoluteFill>
  );
};