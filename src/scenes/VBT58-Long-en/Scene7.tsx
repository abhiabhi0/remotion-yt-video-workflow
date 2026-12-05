// src/scenes/Scene7.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

export const Scene7: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dissolve = interpolate(frame, [30, durationInFrames * 0.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        {/* Left: Rigid grid fracturing and dissolving */}
        <g opacity={1 - dissolve * 0.82}>
          {Array.from({ length: 8 }).map((_, col) => {
            const x = 220 + col * 88 + dissolve * col * 18;
            return (
              <line
                key={`v-${col}`}
                x1={x}
                y1={210 + dissolve * (col % 2 === 0 ? -25 : 25)}
                x2={x}
                y2={910 - dissolve * (col % 2 === 0 ? 25 : -25)}
                stroke="#9E9682"
                strokeWidth={1.6}
                strokeDasharray={dissolve > 0.2 ? "14 14" : undefined}
              />
            );
          })}
          {Array.from({ length: 8 }).map((_, row) => {
            const y = 210 + row * 100;
            return (
              <line
                key={`h-${row}`}
                x1={220}
                y1={y}
                x2={836 + dissolve * 120}
                y2={y + dissolve * ((row % 3) - 1) * 28}
                stroke="#9E9682"
                strokeWidth={1.6}
                strokeDasharray={dissolve > 0.2 ? "18 12" : undefined}
              />
            );
          })}
        </g>

        {/* Right: Expansive warm saffron atmospheric waves */}
        <g>
          {Array.from({ length: 9 }).map((_, i) => {
            const yBase = 240 + i * 76;
            const phase = frame * 0.045 + i * 0.7;
            const amp = 26 + Math.sin(phase) * 10;
            const startX = 960 - dissolve * 560;
            const d = `M ${startX},${yBase} C ${startX + 240},${yBase - amp} ${1380},${yBase + amp} 1740,${yBase}`;
            return (
              <path
                key={i}
                d={d}
                fill="none"
                stroke={i % 2 === 0 ? COLORS.saffron : COLORS.gold}
                strokeWidth={i % 3 === 0 ? 2.6 : 1.8}
                strokeOpacity={0.35 + dissolve * 0.5}
              />
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};