// src/scenes/Scene9.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

export const Scene9: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const potOutlineOpacity = interpolate(frame, [20, durationInFrames * 0.65], [0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floatY = Math.sin(frame * 0.05) * 10;

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="s9-space-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.saffron} stopOpacity="0.65" />
            <stop offset="65%" stopColor={COLORS.saffron} stopOpacity="0.2" />
            <stop offset="100%" stopColor={COLORS.bg} stopOpacity="0" />
          </radialGradient>
        </defs>

        <g transform={`translate(960, ${560 + floatY})`}>
          <circle cx={0} cy={35} r={240} fill="url(#s9-space-glow)" />

          {/* Luminous empty space shape inside */}
          <path
            d="M -76,-160 C -60,-125 -55,-105 -128,-42 C -198,22 -188,180 -86,230 L 86,230 C 188,180 198,22 128,-42 C 55,-105 60,-125 76,-160 Z"
            fill={COLORS.saffron}
            fillOpacity={0.28}
            stroke={COLORS.saffron}
            strokeWidth={2.5}
          />

          {/* Outer clay outline fading away */}
          <path
            d="M -112,-185 L -80,-185 C -68,-138 -65,-112 -140,-45 C -222,28 -212,202 -95,255 L 95,255 C 212,202 222,28 140,-45 C 65,-112 68,-138 80,-185 L 112,-185"
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={4}
            opacity={potOutlineOpacity}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};