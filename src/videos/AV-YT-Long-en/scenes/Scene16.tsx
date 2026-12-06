// src/scenes/Scene16.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

export const Scene16: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const waveProgress = (frame % 90) / 90;

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        {/* Minimalist golden room outline */}
        <g stroke={COLORS.gold} strokeWidth={2} fill="none" opacity={0.75}>
          <rect x={360} y={200} width={1200} height={700} />
          <rect x={540} y={300} width={840} height={460} opacity={0.5} />
          <line x1={360} y1={200} x2={540} y2={300} />
          <line x1={1560} y1={200} x2={1380} y2={300} />
          <line x1={360} y1={900} x2={540} y2={760} />
          <line x1={1560} y1={900} x2={1380} y2={760} />
        </g>

        {/* Sound-wave arcs rippling inward from left and right */}
        {[0, 0.33, 0.66].map((offset, i) => {
          const t = (waveProgress + offset) % 1;
          const dist = interpolate(t, [0, 1], [620, 150]);
          const op = interpolate(t, [0, 0.2, 0.9, 1], [0, 0.7, 0.5, 0]);
          return (
            <g key={i} opacity={op}>
              <path
                d={`M ${960 - dist},440 Q ${960 - dist + 35},560 ${960 - dist},680`}
                fill="none"
                stroke={COLORS.offWhite}
                strokeWidth={2}
              />
              <path
                d={`M ${960 + dist},440 Q ${960 + dist - 35},560 ${960 + dist},680`}
                fill="none"
                stroke={COLORS.offWhite}
                strokeWidth={2}
              />
            </g>
          );
        })}

        {/* Seated saffron silhouette */}
        <g transform="translate(960, 610)">
          <circle cx={0} cy={-95} r={28} fill={COLORS.saffron} fillOpacity={0.22} stroke={COLORS.saffron} strokeWidth={2.5} />
          <path
            d="M -20,-65 C -48,-56 -70,-22 -75,24 L -96,80 C -118,90 -126,114 -110,128 C -92,142 -42,140 0,140 C 42,140 92,142 110,128 C 126,114 118,90 96,80 L 75,24 C 70,-22 48,-56 20,-65 Z"
            fill={COLORS.saffron}
            fillOpacity={0.22}
            stroke={COLORS.saffron}
            strokeWidth={2.5}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};