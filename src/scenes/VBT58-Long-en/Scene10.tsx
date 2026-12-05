// src/scenes/Scene10.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

const BOULDERS = [
  { x: 520, startY: 320, endY: 640, pts: "-95,-45 -30,-95 75,-75 105,20 40,85 -70,70" },
  { x: 960, startY: 280, endY: 625, pts: "-120,-35 -45,-110 85,-85 130,15 65,95 -85,80" },
  { x: 1400, startY: 340, endY: 645, pts: "-85,-50 -15,-90 80,-65 95,25 30,80 -75,65" },
];

export const Scene10: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const press = interpolate(frame, [20, durationInFrames * 0.78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const waveAmp = interpolate(press, [0, 1], [48, 4]);
  const wavePath = Array.from({ length: 48 })
    .map((_, i) => {
      const x = 220 + i * 31.5;
      const y = 780 + Math.sin(i * 0.45 + frame * 0.08) * waveAmp;
      return `${i === 0 ? "M" : "L"} ${x},${y}`;
    })
    .join(" ");

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        {BOULDERS.map((b, i) => {
          const y = interpolate(press, [0, 1], [b.startY, b.endY]);
          return (
            <g key={i} transform={`translate(${b.x}, ${y})`}>
              <polygon points={b.pts} fill="#181524" stroke={COLORS.gold} strokeWidth={3} />
              <line x1={0} y1={-125} x2={0} y2={-95} stroke={COLORS.gold} strokeWidth={2} strokeOpacity={0.5} />
            </g>
          );
        })}

        <path d={wavePath} fill="none" stroke={COLORS.saffron} strokeWidth={3.5} strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};