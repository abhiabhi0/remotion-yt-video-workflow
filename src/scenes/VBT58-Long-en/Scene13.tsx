// src/scenes/Scene13.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

export const Scene13: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const flatten = interpolate(frame, [25, durationInFrames * 0.82], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        {/* Shimmering wavy golden mirage lines flattening into a single horizon */}
        {Array.from({ length: 6 }).map((_, row) => {
          const yCenter = 560 + (row - 2.5) * 28 * flatten;
          const amp = 18 * flatten;
          const d = Array.from({ length: 40 })
            .map((__, i) => {
              const x = 260 + i * 36;
              const y = yCenter + Math.sin(i * 0.5 + frame * 0.1 + row) * amp;
              return `${i === 0 ? "M" : "L"} ${x},${y}`;
            })
            .join(" ");
          return (
            <path
              key={row}
              d={d}
              fill="none"
              stroke={COLORS.gold}
              strokeWidth={row === 2 ? 2.6 : 1.6}
              strokeOpacity={row === 2 ? 0.9 : 0.5 * flatten + 0.1}
            />
          );
        })}

        {/* Still saffron figure watching the horizon */}
        <g transform="translate(460, 740)">
          <circle cx={0} cy={-110} r={16} fill={COLORS.saffron} />
          <path
            d="M -14,-90 L 14,-90 L 18,0 L 6,0 L 4,-42 L -4,-42 L -6,0 L -18,0 Z"
            fill={COLORS.saffron}
            opacity={0.9}
          />
          <line x1={-120} y1={0} x2={120} y2={0} stroke={COLORS.offWhite} strokeWidth={1.5} strokeOpacity={0.35} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};