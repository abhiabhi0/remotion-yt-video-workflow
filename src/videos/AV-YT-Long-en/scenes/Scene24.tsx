// src/scenes/Scene24.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

export const Scene24: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const outerFade = interpolate(frame, [20, durationInFrames * 0.72], [0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const binduGlow = 1 + 0.08 * Math.sin(frame * 0.08);

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="s24-bindu" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.gold} stopOpacity="0.85" />
            <stop offset="40%" stopColor={COLORS.saffron} stopOpacity="0.32" />
            <stop offset="100%" stopColor={COLORS.bg} stopOpacity="0" />
          </radialGradient>
        </defs>

        <g transform="translate(960, 560)">
          {/* Outer elements fading slowly to pure indigo */}
          <circle cx={0} cy={0} r={320} fill="none" stroke={COLORS.gold} strokeWidth={1.6} opacity={outerFade} />
          <circle
            cx={0}
            cy={0}
            r={240}
            fill="none"
            stroke={COLORS.offWhite}
            strokeWidth={1.2}
            strokeDasharray="6 12"
            opacity={outerFade}
          />

          {/* Delicate saffron circle framing central bindu */}
          <circle cx={0} cy={0} r={110} fill="none" stroke={COLORS.saffron} strokeWidth={2.2} opacity={0.85} />
          <circle cx={0} cy={0} r={68 * binduGlow} fill="url(#s24-bindu)" />
          <circle cx={0} cy={0} r={9 * binduGlow} fill={COLORS.gold} />
          <circle cx={0} cy={0} r={3.5} fill={COLORS.offWhite} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};