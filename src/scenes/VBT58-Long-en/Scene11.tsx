// src/scenes/Scene11.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

const NODES = [
  { x: 420, y: 360 },
  { x: 760, y: 270 },
  { x: 1140, y: 340 },
  { x: 1480, y: 290 },
  { x: 1340, y: 650 },
  { x: 960, y: 540 },
  { x: 600, y: 690 },
  { x: 380, y: 590 },
];
const EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [1, 5], [2, 5], [0, 5],
];

export const Scene11: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const hopFrames = 24;
  const step = Math.floor(frame / hopFrames);
  const t = (frame % hopFrames) / hopFrames;
  const fromNode = NODES[step % NODES.length];
  const toNode = NODES[(step + 1) % NODES.length];
  const sx = interpolate(t, [0, 1], [fromNode.x, toNode.x]);
  const sy = interpolate(t, [0, 1], [fromNode.y, toNode.y]);

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        {EDGES.map(([a, b], i) => (
          <line
            key={i}
            x1={NODES[a].x}
            y1={NODES[a].y}
            x2={NODES[b].x}
            y2={NODES[b].y}
            stroke={COLORS.gold}
            strokeWidth={2.5}
            strokeOpacity={0.55}
          />
        ))}
        {NODES.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={10} fill="#141222" stroke={COLORS.gold} strokeWidth={2.5} />
        ))}

        {/* Ricochet trail + saffron spark */}
        <line
          x1={fromNode.x}
          y1={fromNode.y}
          x2={sx}
          y2={sy}
          stroke={COLORS.saffron}
          strokeWidth={2.5}
          strokeOpacity={0.7}
        />
        <circle cx={sx} cy={sy} r={22} fill={COLORS.saffron} opacity={0.28} />
        <circle cx={sx} cy={sy} r={10} fill={COLORS.saffron} />
        <circle cx={sx} cy={sy} r={4} fill={COLORS.offWhite} />
      </svg>
    </AbsoluteFill>
  );
};