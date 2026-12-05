// src/scenes/Scene4.tsx
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const COLORS = {
  bg: "#0F0E17",
  saffron: "#FF9933",
  gold: "#D4AF37",
  offWhite: "#F5F3EE",
};

export const Scene4: React.FC<{ durationInFrames: number; scene: any }> = ({
  durationInFrames,
  scene,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zoom = interpolate(frame, [0, durationInFrames], [0.94, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const drawProgress = spring({ frame, fps, config: { damping: 24, stiffness: 45 } });
  const sweep = interpolate(frame, [15, durationInFrames * 0.75], [-30, 130], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ width: "100%", height: "100%" }}>
        <g transform={`translate(960, 560) scale(${zoom})`}>
          {/* Sri Yantra-inspired golden frame */}
          {[330, 275, 220].map((r, i) => (
            <circle
              key={r}
              cx={0}
              cy={0}
              r={r}
              fill="none"
              stroke={COLORS.gold}
              strokeWidth={1.8}
              strokeDasharray="1600"
              strokeDashoffset={1600 * (1 - drawProgress)}
              opacity={0.6 - i * 0.12}
            />
          ))}

          {/* Interlocking sacred triangles */}
          {[
            "0,-260 225,130 -225,130",
            "0,260 225,-130 -225,-130",
            "0,-195 170,100 -170,100",
            "0,195 170,-100 -170,-100",
          ].map((pts, i) => (
            <polygon
              key={i}
              points={pts}
              fill="none"
              stroke={COLORS.gold}
              strokeWidth={1.6}
              strokeDasharray="1400"
              strokeDashoffset={1400 * (1 - drawProgress)}
              opacity={0.55}
            />
          ))}

          {/* Subtle saffron lotus petals */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = i * 30;
            return (
              <path
                key={i}
                d="M 0,-275 Q 24,-315 0,-355 Q -24,-315 0,-275 Z"
                fill={COLORS.saffron}
                fillOpacity={0.14 * drawProgress}
                stroke={COLORS.saffron}
                strokeWidth={1.4}
                strokeOpacity={0.55 * drawProgress}
                transform={`rotate(${angle})`}
              />
            );
          })}

          {/* Open ancient manuscript */}
          <g transform="translate(0, -145)" opacity={drawProgress}>
            <path
              d="M -180,-35 Q -90,-55 0,-30 Q 90,-55 180,-35 L 180,55 Q 90,35 0,60 Q -90,35 -180,55 Z"
              fill="#171424"
              stroke={COLORS.gold}
              strokeWidth={2.4}
            />
            <line x1={0} y1={-30} x2={0} y2={60} stroke={COLORS.gold} strokeWidth={1.8} />
          </g>
        </g>
      </svg>

      {scene?.quoteText && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 120 }}>
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              maxWidth: 1120,
              padding: "40px 56px",
              background: "linear-gradient(145deg, rgba(24,21,36,0.95), rgba(15,14,23,0.97))",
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
                fontSize: 34,
                lineHeight: 1.55,
                fontFamily: "Georgia, serif",
                letterSpacing: 0.4,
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