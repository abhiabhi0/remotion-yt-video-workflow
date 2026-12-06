// src/scenes/Scene23.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

const CLOUDS = [
  { startX: 160, y: 420, scale: 1.0, speed: 1.15 },
  { startX: -80, y: 580, scale: 1.25, speed: 0.9 },
  { startX: 340, y: 710, scale: 0.85, speed: 1.35 },
];

export const Scene23: React.FC<{ durationInFrames: number; scene: any }> = ({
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
        {/* Translucent golden clouds drifting left to right */}
        {CLOUDS.map((c, idx) => {
          const x = c.startX + frame * c.speed * 1.45;
          const op = interpolate(x, [180, 420, 1500, 1740], [0, 0.48, 0.48, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <g key={idx} transform={`translate(${x}, ${c.y}) scale(${c.scale})`} opacity={op}>
              <path
                d="M -110,20 C -110,-10 -80,-30 -50,-25 C -35,-55 15,-65 45,-35 C 75,-40 110,-15 105,20 Z"
                fill={COLORS.gold}
                fillOpacity={0.18}
                stroke={COLORS.gold}
                strokeWidth={2}
              />
            </g>
          );
        })}

        {/* Serene saffron geometric portal at center */}
        <g transform="translate(960, 560)">
          <polygon points="0,-290 250,0 0,290 -250,0" fill="none" stroke={COLORS.saffron} strokeWidth={3} />
          <circle cx={0} cy={0} r={195} fill="none" stroke={COLORS.saffron} strokeWidth={2} strokeOpacity={0.75} />
          <circle cx={0} cy={0} r={240} fill="none" stroke={COLORS.offWhite} strokeWidth={1.2} strokeOpacity={0.35} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};