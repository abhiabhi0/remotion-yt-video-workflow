// src/scenes/Scene14.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

export const Scene14: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const flameScale = interpolate(frame, [20, durationInFrames * 0.55], [1, 0.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rippleExpand = interpolate(frame, [durationInFrames * 0.2, durationInFrames * 0.95], [40, 380], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <g transform="translate(960, 560)">
          {[0, 0.25, 0.5].map((offset, idx) => {
            const r = Math.max(0, rippleExpand - offset * 140);
            const op = interpolate(r, [40, 380], [0.75, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <circle
                key={idx}
                cx={0}
                cy={0}
                r={r}
                fill="none"
                stroke={COLORS.gold}
                strokeWidth={2}
                opacity={op}
              />
            );
          })}

          <g transform={`scale(${flameScale})`}>
            <path
              d="M 0,-110 C 42,-45 54,18 0,68 C -54,18 -42,-45 0,-110 Z"
              fill={COLORS.saffron}
              opacity={0.9}
            />
            <path
              d="M 0,-58 C 20,-20 26,15 0,42 C -26,15 -20,-20 0,-58 Z"
              fill={COLORS.offWhite}
              opacity={0.85}
            />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};