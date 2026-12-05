// src/scenes/Scene12.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

const BRANCHES = [
  { x1: 280, y1: 280, x2: 640, y2: 430, dist: 1 },
  { x1: 1640, y1: 290, x2: 1280, y2: 440, dist: 1 },
  { x1: 300, y1: 820, x2: 660, y2: 660, dist: 1 },
  { x1: 1620, y1: 810, x2: 1260, y2: 650, dist: 1 },
  { x1: 640, y1: 430, x2: 960, y2: 560, dist: 0.4 },
  { x1: 1280, y1: 440, x2: 960, y2: 560, dist: 0.4 },
  { x1: 660, y1: 660, x2: 960, y2: 560, dist: 0.4 },
  { x1: 1260, y1: 650, x2: 960, y2: 560, dist: 0.4 },
];

export const Scene12: React.FC<{ durationInFrames: number; scene: any }> = ({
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
  const jitter = interpolate(dissolve, [0, 1], [28, 0]);
  const sparkX = 960 + Math.sin(frame * 0.25) * jitter;
  const sparkY = 560 + Math.cos(frame * 0.31) * jitter * 0.6 + Math.sin(frame * 0.05) * 6;

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        {BRANCHES.map((b, i) => {
          const op = interpolate(dissolve, [0, b.dist === 1 ? 0.55 : 0.95], [0.75, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <line
              key={i}
              x1={b.x1}
              y1={b.y1}
              x2={b.x2}
              y2={b.y2}
              stroke={COLORS.gold}
              strokeWidth={2.4}
              strokeDasharray="8 6"
              opacity={op}
            />
          );
        })}

        <circle cx={sparkX} cy={sparkY} r={34} fill={COLORS.saffron} opacity={0.22} />
        <circle cx={sparkX} cy={sparkY} r={12} fill={COLORS.saffron} />
        <circle cx={sparkX} cy={sparkY} r={4.5} fill={COLORS.offWhite} />
      </svg>
    </AbsoluteFill>
  );
};