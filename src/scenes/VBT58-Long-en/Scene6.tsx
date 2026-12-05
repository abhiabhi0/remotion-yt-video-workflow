// src/scenes/Scene6.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

const PARTICLES = Array.from({ length: 36 }).map((_, i) => {
  const angle = (i / 36) * Math.PI * 2;
  return {
    sx: Math.cos(angle) * (130 + (i % 3) * 28),
    sy: Math.sin(angle) * (150 + (i % 4) * 20),
    delay: (i % 9) * 18,
  };
});

export const Scene6: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const vesselOpacity = interpolate(frame, [20, durationInFrames * 0.72], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const binduPulse = 1 + 0.1 * Math.sin(frame * 0.1);

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="s6-bindu-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.offWhite} stopOpacity="0.95" />
            <stop offset="30%" stopColor={COLORS.saffron} stopOpacity="0.6" />
            <stop offset="100%" stopColor={COLORS.bg} stopOpacity="0" />
          </radialGradient>
        </defs>

        <g transform="translate(960, 560)">
          {/* Delicate golden vessel outline */}
          <path
            d="M -95,-190 L 95,-190 C 80,-145 72,-120 120,-65 C 165,-10 155,130 85,195 L -85,195 C -155,130 -165,-10 -120,-65 C -72,-120 -80,-145 -95,-190 Z"
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={2.8}
            strokeDasharray="10 8"
            opacity={vesselOpacity}
          />

          {/* Dissolving saffron stardust particles merging into center */}
          {PARTICLES.map((p, i) => {
            const t = interpolate(frame, [p.delay, durationInFrames * 0.85], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const x = p.sx * (1 - t);
            const y = p.sy * (1 - t);
            const op = interpolate(t, [0, 0.2, 0.85, 1], [0, 0.9, 0.9, 0]);
            return <circle key={i} cx={x} cy={y} r={3.5} fill={COLORS.saffron} opacity={op} />;
          })}

          {/* Luminous central bindu point */}
          <circle cx={0} cy={0} r={52 * binduPulse} fill="url(#s6-bindu-glow)" />
          <circle cx={0} cy={0} r={7 * binduPulse} fill={COLORS.offWhite} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};