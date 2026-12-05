// src/scenes/Scene18.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

const STARS = Array.from({ length: 32 }).map((_, i) => ({
  x: 240 + ((i * 197) % 1440),
  y: 190 + ((i * 131) % 620),
  r: 2 + (i % 3) * 1.4,
  fadeAt: 0.15 + (i / 32) * 0.7,
}));

export const Scene18: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pullBack = interpolate(progress, [0, 1], [1.08, 0.76]);

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id="s18-horizon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={COLORS.saffron} stopOpacity="0" />
            <stop offset="50%" stopColor={COLORS.saffron} stopOpacity="0.45" />
            <stop offset="100%" stopColor={COLORS.saffron} stopOpacity="0" />
          </linearGradient>
        </defs>

        <g transform={`translate(960, 540) scale(${pullBack}) translate(-960, -540)`}>
          {STARS.map((s, i) => {
            const op = interpolate(progress, [s.fadeAt - 0.12, s.fadeAt + 0.1], [0.85, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={COLORS.gold} opacity={op} />;
          })}

          {/* Two spiral galaxies dimming */}
          {[
            { cx: 580, cy: 360, fade: 0.45 },
            { cx: 1360, cy: 420, fade: 0.65 },
          ].map((g, idx) => {
            const op = interpolate(progress, [0.1, g.fade], [0.75, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <g key={idx} transform={`translate(${g.cx}, ${g.cy}) rotate(${frame * 0.25})`} opacity={op}>
                <ellipse cx={0} cy={0} rx={75} ry={28} fill="none" stroke={COLORS.gold} strokeWidth={1.6} />
                <ellipse cx={0} cy={0} rx={42} ry={16} fill="none" stroke={COLORS.offWhite} strokeWidth={1.2} />
              </g>
            );
          })}
        </g>

        <rect x={200} y={840} width={1520} height={4} fill="url(#s18-horizon)" />
      </svg>
    </AbsoluteFill>
  );
};