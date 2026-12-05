// src/scenes/Scene8.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

export const Scene8: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const interiorZoom = interpolate(frame, [0, durationInFrames], [1, 1.32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glowPulse = 1 + 0.06 * Math.sin(frame * 0.08);

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="s8-pot-glow" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor={COLORS.saffron} stopOpacity="0.72" />
            <stop offset="60%" stopColor={COLORS.saffron} stopOpacity="0.24" />
            <stop offset="100%" stopColor={COLORS.bg} stopOpacity="0" />
          </radialGradient>
        </defs>

        <g transform="translate(960, 560)">
          {/* Zooming hollow interior */}
          <g transform={`scale(${interiorZoom})`}>
            <ellipse cx={0} cy={45} rx={170 * glowPulse} ry={175 * glowPulse} fill="url(#s8-pot-glow)" />
            <path
              d="M -72,-155 C -58,-125 -54,-105 -125,-45 C -195,20 -185,175 -85,225 L 85,225 C 185,175 195,20 125,-45 C 54,-105 58,-125 72,-155 Z"
              fill={COLORS.saffron}
              fillOpacity={0.14}
            />
          </g>

          {/* Outer golden clay pot cross-section */}
          <path
            d="M -112,-185 L -80,-185 C -68,-138 -65,-112 -140,-45 C -222,28 -212,202 -95,255 L 95,255 C 212,202 222,28 140,-45 C 65,-112 68,-138 80,-185 L 112,-185"
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ellipse cx={0} cy={-185} rx={96} ry={18} fill="none" stroke={COLORS.gold} strokeWidth={2.5} />
          <line x1={-260} y1={255} x2={260} y2={255} stroke={COLORS.offWhite} strokeWidth={1.6} strokeOpacity={0.35} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};