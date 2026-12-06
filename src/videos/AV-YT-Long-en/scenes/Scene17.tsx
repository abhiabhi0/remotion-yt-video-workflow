// src/scenes/Scene17.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

const SPECKS = Array.from({ length: 28 }).map((_, i) => ({
  x: 340 + (i * 47) % 1240,
  startY: 740 - (i % 4) * 110,
  speed: 0.7 + (i % 3) * 0.35,
}));

export const Scene17: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dissolve = interpolate(frame, [20, durationInFrames * 0.78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floatY = Math.sin(frame * 0.04) * 12;

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        {/* Room boundaries turning dashed and fading */}
        <g
          stroke={COLORS.gold}
          strokeWidth={2}
          fill="none"
          strokeDasharray="10 14"
          opacity={1 - dissolve * 0.9}
        >
          <rect x={360} y={200} width={1200} height={700} />
          <line x1={360} y1={900} x2={540} y2={760} />
          <line x1={1560} y1={900} x2={1380} y2={760} />
          <line x1={540} y1={760} x2={1380} y2={760} />
        </g>

        {/* Tiny luminous specks drifting upward */}
        {SPECKS.map((s, i) => {
          const y = s.startY - frame * s.speed * 0.9;
          const op = interpolate(y, [160, 260, 740], [0, 0.85, 0.85], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return <circle key={i} cx={s.x} cy={y} r={3} fill={COLORS.gold} opacity={op * dissolve} />;
        })}

        {/* Floating saffron silhouette */}
        <g transform={`translate(960, ${580 + floatY})`}>
          <circle cx={0} cy={-95} r={28} fill={COLORS.saffron} fillOpacity={0.28} stroke={COLORS.saffron} strokeWidth={2.6} />
          <path
            d="M -20,-65 C -48,-56 -70,-22 -75,24 L -96,80 C -118,90 -126,114 -110,128 C -92,142 -42,140 0,140 C 42,140 92,142 110,128 C 126,114 118,90 96,80 L 75,24 C 70,-22 48,-56 20,-65 Z"
            fill={COLORS.saffron}
            fillOpacity={0.28}
            stroke={COLORS.saffron}
            strokeWidth={2.6}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};