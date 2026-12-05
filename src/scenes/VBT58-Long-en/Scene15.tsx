// src/scenes/Scene15.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

export const Scene15: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 4s expand, 4s contract (8s = 240 frames at 30fps)
  const breath = 0.85 + 0.15 * (0.5 - 0.5 * Math.cos((frame / 240) * Math.PI * 2));

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="s15-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.saffron} stopOpacity="0.52" />
            <stop offset="60%" stopColor={COLORS.saffron} stopOpacity="0.14" />
            <stop offset="100%" stopColor={COLORS.bg} stopOpacity="0" />
          </radialGradient>
        </defs>

        <g transform="translate(960, 560)">
          <circle cx={0} cy={0} r={260 * breath} fill="url(#s15-aura)" />
          <circle cx={0} cy={0} r={300 * breath} fill="none" stroke={COLORS.gold} strokeWidth={2.5} opacity={0.8} />
          <circle
            cx={0}
            cy={0}
            r={345 * breath}
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={1.2}
            strokeDasharray="8 10"
            opacity={0.45}
          />

          <circle cx={0} cy={-95} r={30} fill="#121020" stroke={COLORS.offWhite} strokeWidth={2.4} />
          <path
            d="M -22,-65 C -52,-56 -74,-22 -80,26 L -102,84 C -126,94 -134,118 -118,134 C -100,148 -46,146 0,146 C 46,146 100,148 118,134 C 134,118 126,94 102,84 L 80,26 C 74,-22 52,-56 22,-65 Z"
            fill="#121020"
            stroke={COLORS.offWhite}
            strokeWidth={2.5}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};