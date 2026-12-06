import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import {
  SceneBackground,
  Particles,
  KineticText,
  SafeVisualStage,
} from "./Shared";
import { COLORS } from "./constants";

export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Minimal abstract egg appears, then dissolves into light
  const eggScale = interpolate(
    frame,
    [0, durationInFrames * 0.15, durationInFrames * 0.38, durationInFrames * 0.54],
    [0.75, 1.08, 1.25, 1.45],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const eggOpacity = interpolate(
    frame,
    [0, durationInFrames * 0.1, durationInFrames * 0.32, durationInFrames * 0.52],
    [0, 0.95, 0.85, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Space expands BOTH outward and inward simultaneously
  const innerSpaceOpacity = interpolate(
    frame,
    [durationInFrames * 0.18, durationInFrames * 0.4],
    [0, 0.85],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <SceneBackground ambientColor={COLORS.accent}>
      <Particles count={34} color={COLORS.accent} />

      <SafeVisualStage style={{ justifyContent: "space-between", paddingTop: 70, paddingBottom: 30 }}>
        <div
          style={{
            position: "relative",
            width: 540,
            height: 540,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* Outward expanding space rings */}
          {[0, 1, 2].map((i) => {
            const cycle = (frame + i * 38) % 114;
            const outScale = interpolate(cycle, [0, 114], [0.45, 1.85], {
              extrapolateRight: "clamp",
            });
            const outOpacity = interpolate(cycle, [0, 25, 114], [0, 0.55, 0], {
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={`out-${i}`}
                style={{
                  position: "absolute",
                  width: 280,
                  height: 280,
                  borderRadius: "50%",
                  border: `1.5px solid ${COLORS.primary}`,
                  transform: `scale(${outScale})`,
                  opacity: outOpacity,
                }}
              />
            );
          })}

          {/* Inward contracting space rings (simultaneous inward expansion) */}
          {[0, 1, 2].map((i) => {
            const cycle = (frame + i * 38) % 114;
            const inScale = interpolate(cycle, [0, 114], [1.75, 0.2], {
              extrapolateRight: "clamp",
            });
            const inOpacity = interpolate(cycle, [0, 25, 114], [0, 0.5, 0], {
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={`in-${i}`}
                style={{
                  position: "absolute",
                  width: 280,
                  height: 280,
                  borderRadius: "50%",
                  border: `1.5px dashed ${COLORS.accent}`,
                  transform: `scale(${inScale})`,
                  opacity: inOpacity,
                }}
              />
            );
          })}

          {/* Inner luminous Brahman core */}
          <div
            style={{
              position: "absolute",
              width: 190,
              height: 190,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${COLORS.text}88 0%, ${COLORS.primary}55 40%, transparent 72%)`,
              opacity: innerSpaceOpacity * (0.85 + Math.sin(frame * 0.08) * 0.15),
              transform: `scale(${interpolate(frame, [durationInFrames * 0.18, durationInFrames], [0.6, 1.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
            }}
          />

          {/* Minimal abstract egg shape dissolving */}
          <svg
            width="170"
            height="220"
            viewBox="0 0 170 220"
            fill="none"
            style={{
              transform: `scale(${eggScale})`,
              opacity: eggOpacity,
            }}
          >
            <defs>
              <radialGradient id="eggGlow" cx="50%" cy="48%" r="55%">
                <stop offset="0%" stopColor={COLORS.primary} stopOpacity="0.45" />
                <stop offset="75%" stopColor={COLORS.accent} stopOpacity="0.25" />
                <stop offset="100%" stopColor={COLORS.primary} stopOpacity="0" />
              </radialGradient>
            </defs>
            <path
              d="M85 16 C125 16 150 78 150 132 C150 178 122 206 85 206 C48 206 20 178 20 132 C20 78 45 16 85 16 Z"
              fill="url(#eggGlow)"
              stroke={COLORS.primary}
              strokeWidth="2.5"
            />
          </svg>
        </div>

        <KineticText
          text="Inside and Outside — the same"
          startFrame={Math.round(durationInFrames * 0.22)}
          delayPerWord={4}
          style={{
            fontSize: 48,
            lineHeight: 1.3,
            padding: "0 20px",
            textShadow: `0 0 32px ${COLORS.primary}66`,
          }}
        />
      </SafeVisualStage>
    </SceneBackground>
  );
};
