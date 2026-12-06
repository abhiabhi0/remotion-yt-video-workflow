import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, random } from "remotion";
import {
  SceneBackground,
  Particles,
  KineticText,
  SafeVisualStage,
} from "./Shared";
import { COLORS } from "./constants";

const SPACE_PARTICLES = 28;

export const Scene12: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Outlines appear clearly, then dissolve away leaving pure unbroken space
  const outlineOpacity = interpolate(
    frame,
    [
      0,
      durationInFrames * 0.12,
      durationInFrames * 0.56,
      durationInFrames * 0.8,
    ],
    [0, 0.92, 0.88, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const spaceGlowOpacity = interpolate(
    frame,
    [durationInFrames * 0.14, durationInFrames * 0.48],
    [0.25, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <SceneBackground ambientColor={COLORS.accent}>
      <Particles count={46} color={COLORS.primary} />

      <SafeVisualStage style={{ justifyContent: "center", gap: 90 }}>
        <div
          style={{
            position: "relative",
            width: 720,
            height: 500,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 80,
          }}
        >
          {/* Unified space field permeating inside and outside */}
          <div
            style={{
              position: "absolute",
              inset: -80,
              background: `radial-gradient(circle at 50% 50%, ${COLORS.primary}26 0%, ${COLORS.accent}18 40%, transparent 68%)`,
              opacity: spaceGlowOpacity,
            }}
          />

          {/* Continuous floating space particles across pot, house, and empty sky */}
          {new Array(SPACE_PARTICLES).fill(0).map((_, i) => {
            const x = random(`sp-x-${i}`) * 86 + 7;
            const y = random(`sp-y-${i}`) * 78 + 11;
            const pulse = 0.4 + Math.sin(frame * 0.08 + i) * 0.35;
            const drift = Math.sin(frame * 0.03 + i * 1.3) * 12;

            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: `${x}%`,
                  top: `${y}%`,
                  width: i % 3 === 0 ? 7 : 5,
                  height: i % 3 === 0 ? 7 : 5,
                  borderRadius: "50%",
                  backgroundColor: i % 2 === 0 ? COLORS.primary : COLORS.accent,
                  boxShadow: `0 0 12px ${i % 2 === 0 ? COLORS.primary : COLORS.accent}`,
                  opacity: pulse * spaceGlowOpacity,
                  transform: `translateY(${drift}px)`,
                }}
              />
            );
          })}

          {/* Clay Pot (घड़ा) SVG Outline */}
          <svg
            width="190"
            height="230"
            viewBox="0 0 190 230"
            fill="none"
            style={{ opacity: outlineOpacity, zIndex: 2 }}
          >
            <path
              d="M66 28 L124 28 C128 38 118 48 116 58 C148 76 164 114 156 154 C148 192 124 212 95 212 C66 212 42 192 34 154 C26 114 42 76 74 58 C72 48 62 38 66 28 Z"
              fill={`${COLORS.primary}12`}
              stroke={COLORS.primary}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <ellipse
              cx="95"
              cy="28"
              rx="30"
              ry="7"
              stroke={COLORS.primary}
              strokeWidth="2.5"
            />
          </svg>

          {/* House (मकान) SVG Outline */}
          <svg
            width="210"
            height="220"
            viewBox="0 0 210 220"
            fill="none"
            style={{ opacity: outlineOpacity, zIndex: 2 }}
          >
            <path
              d="M22 96 L105 24 L188 96 L172 96 L172 198 L38 198 L38 96 Z"
              fill={`${COLORS.accent}14`}
              stroke={COLORS.primary}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <rect
              x="86"
              y="132"
              width="38"
              height="66"
              stroke={COLORS.primary}
              strokeWidth="2.2"
              opacity="0.7"
            />
          </svg>

          {/* Subtle shimmer confirming unbroken space after outlines fade */}
          <div
            style={{
              position: "absolute",
              width: 360,
              height: 360,
              borderRadius: "50%",
              border: `1px solid ${COLORS.text}33`,
              transform: `scale(${interpolate(frame, [durationInFrames * 0.58, durationInFrames], [0.7, 1.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
              opacity: interpolate(
                frame,
                [durationInFrames * 0.58, durationInFrames * 0.8, durationInFrames],
                [0, 0.55, 0.25],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              ),
            }}
          />
        </div>

        <KineticText
          text="The pot is not Him. The space is."
          startFrame={Math.round(durationInFrames * 0.2)}
          delayPerWord={3}
          style={{
            fontSize: 46,
            lineHeight: 1.32,
            padding: "0 20px",
            textShadow: `0 0 32px ${COLORS.primary}66`,
          }}
        />
      </SafeVisualStage>
    </SceneBackground>
  );
};
