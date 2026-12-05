// src/scenes/Scene5.tsx
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

const DOTS = Array.from({ length: 112 }).map((_, i) => {
  const angle = i * 0.45;
  const radius = 55 + i * 2.9;
  return {
    id: i + 1,
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
  };
});

export const Scene5: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
  scene,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const expand = interpolate(frame, [30, durationInFrames * 0.6], [8, 360], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 1 + 0.12 * Math.sin(frame * 0.12);
  const sweep = interpolate(frame, [20, durationInFrames * 0.78], [-30, 130], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const targetDot = DOTS[34]; // 35th dot

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <g transform="translate(960, 560)">
          {DOTS.map((d) => {
            const is35 = d.id === 35;
            return (
              <circle
                key={d.id}
                cx={d.x}
                cy={d.y}
                r={is35 ? 8 * pulse : 3.4}
                fill={is35 ? COLORS.saffron : COLORS.gold}
                opacity={is35 ? 1 : 0.45}
              />
            );
          })}

          {/* Expanding serene cosmic circle from 35th node */}
          <circle
            cx={targetDot.x * interpolate(expand, [8, 360], [1, 0], { extrapolateRight: "clamp" })}
            cy={targetDot.y * interpolate(expand, [8, 360], [1, 0], { extrapolateRight: "clamp" })}
            r={expand}
            fill={COLORS.bg}
            fillOpacity={0.78}
            stroke={COLORS.gold}
            strokeWidth={2.5}
          />
          <circle
            cx={0}
            cy={0}
            r={expand * 0.96}
            fill="none"
            stroke={COLORS.saffron}
            strokeWidth={1.4}
            strokeOpacity={0.45}
          />
        </g>
      </svg>

      {scene?.quoteText && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              maxWidth: 1080,
              padding: "42px 54px",
              background: "linear-gradient(145deg, rgba(24,21,36,0.94), rgba(15,14,23,0.96))",
              border: `2px solid ${COLORS.gold}`,
              borderRadius: 16,
              boxShadow: "0 24px 64px rgba(0,0,0,0.65)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `linear-gradient(110deg, transparent ${sweep - 18}%, rgba(255,153,51,0.22) ${sweep}%, transparent ${sweep + 18}%)`,
                pointerEvents: "none",
              }}
            />
            <p
              style={{
                margin: 0,
                color: COLORS.offWhite,
                fontSize: 33,
                lineHeight: 1.55,
                fontFamily: "Georgia, serif",
              }}
            >
              “{scene.quoteText}”
            </p>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};