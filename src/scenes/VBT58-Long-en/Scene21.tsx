// src/scenes/Scene21.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

const WORLD_FRAMES = [
  { x: 280, y: 260, w: 220, h: 160 },
  { x: 1420, y: 260, w: 220, h: 160 },
  { x: 260, y: 680, w: 240, h: 170 },
  { x: 1420, y: 680, w: 240, h: 170 },
];

export const Scene21: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const worldOpacity = interpolate(frame, [20, durationInFrames * 0.7], [0, 0.78], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        {/* Cleanly spaced golden geometric world reappearing */}
        <g opacity={worldOpacity}>
          {WORLD_FRAMES.map((box, i) => (
            <g key={i}>
              <rect x={box.x} y={box.y} width={box.w} height={box.h} rx={10} fill="none" stroke={COLORS.gold} strokeWidth={2} />
              <line
                x1={box.x + 24}
                y1={box.y + 44}
                x2={box.x + box.w - 24}
                y2={box.y + 44}
                stroke={COLORS.gold}
                strokeWidth={1.4}
                opacity={0.5}
              />
            </g>
          ))}
          <circle cx={960} cy={560} r={300} fill="none" stroke={COLORS.gold} strokeWidth={1.4} strokeDasharray="8 12" opacity={0.45} />
        </g>

        {/* Central meditating silhouette */}
        <g transform="translate(960, 560)">
          <circle cx={0} cy={-95} r={30} fill="#121020" stroke={COLORS.offWhite} strokeWidth={2.4} />
          <path
            d="M -22,-65 C -52,-56 -74,-22 -80,26 L -102,84 C -126,94 -134,118 -118,134 C -100,148 -46,146 0,146 C 46,146 100,148 118,134 C 134,118 126,94 102,84 L 80,26 C 74,-22 52,-56 22,-65 Z"
            fill="#121020"
            stroke={COLORS.offWhite}
            strokeWidth={2.5}
          />
          <circle cx={0} cy={0} r={10} fill={COLORS.saffron} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};