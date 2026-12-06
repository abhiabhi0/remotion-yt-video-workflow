import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import {
  SceneBackground,
  Particles,
  KineticText,
  GlowingOrb,
  SafeVisualStage,
} from "./Shared";
import { COLORS } from "./constants";

export const Scene13: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Smooth orbital convergence scaled to durationInFrames, then harmonic glow
  const distance = interpolate(frame, [0, durationInFrames * 0.58], [185, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const orbitY = Math.sin(frame * 0.06) * (distance * 0.25);

  const mergeOpacity = interpolate(
    frame,
    [durationInFrames * 0.44, durationInFrames * 0.68],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const twinOpacity = interpolate(
    frame,
    [
      0,
      durationInFrames * 0.1,
      durationInFrames * 0.48,
      durationInFrames * 0.72,
    ],
    [0, 1, 0.9, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const mergedScale = interpolate(
    frame,
    [durationInFrames * 0.52, durationInFrames],
    [0.95, 1.25],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <SceneBackground>
      <Particles count={38} />

      <SafeVisualStage style={{ justifyContent: "space-between", paddingTop: 80, paddingBottom: 30 }}>
        <div
          style={{
            position: "relative",
            width: 560,
            height: 520,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* Inner light orb */}
          <div
            style={{
              position: "absolute",
              transform: `translate(${-distance}px, ${orbitY}px)`,
              opacity: twinOpacity,
            }}
          >
            <GlowingOrb size={185} intensity={1.15} color={COLORS.primary} />
          </div>

          {/* Outer space orb */}
          <div
            style={{
              position: "absolute",
              transform: `translate(${distance}px, ${-orbitY}px)`,
              opacity: twinOpacity,
            }}
          >
            <GlowingOrb size={185} intensity={1.15} color={COLORS.accent} />
          </div>

          {/* Unified merged orb */}
          <div style={{ opacity: mergeOpacity, transform: `scale(${mergedScale})` }}>
            <GlowingOrb size={280} intensity={1.7} color={COLORS.glow} />
          </div>

          {/* Post-merge harmonic ring */}
          <div
            style={{
              position: "absolute",
              width: 300,
              height: 300,
              borderRadius: "50%",
              border: `1.5px solid ${COLORS.primary}`,
              transform: `scale(${interpolate(frame, [durationInFrames * 0.55, durationInFrames], [0.7, 1.7], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
              opacity: interpolate(
                frame,
                [durationInFrames * 0.55, durationInFrames * 0.76, durationInFrames],
                [0, 0.55, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              ),
            }}
          />
        </div>

        <KineticText
          text="Inside = Outside"
          startFrame={Math.round(durationInFrames * 0.34)}
          delayPerWord={3}
          style={{
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: 3,
            textShadow: `0 0 42px ${COLORS.primary}`,
          }}
        />
      </SafeVisualStage>
    </SceneBackground>
  );
};
