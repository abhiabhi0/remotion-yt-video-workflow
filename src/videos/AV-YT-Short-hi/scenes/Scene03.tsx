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

const ORBIT_COUNT = 10;

export const Scene03: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const orbGrowth = interpolate(frame, [0, durationInFrames], [0.92, 1.24], {
    extrapolateRight: "clamp",
  });

  return (
    <SceneBackground>
      <Particles count={48} />

      <SafeVisualStage style={{ justifyContent: "space-between", paddingTop: 90, paddingBottom: 30 }}>
        {/* Central Brahman Orb + Orbiting Consciousness Points */}
        <div
          style={{
            position: "relative",
            width: 520,
            height: 520,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* Subtle orbital guide ring */}
          <div
            style={{
              position: "absolute",
              width: 390,
              height: 390,
              borderRadius: "50%",
              border: `1px solid ${COLORS.primary}22`,
              transform: `scale(${interpolate(frame, [0, durationInFrames], [1.05, 0.55], { extrapolateRight: "clamp" })})`,
            }}
          />

          <div style={{ transform: `scale(${orbGrowth})` }}>
            <GlowingOrb size={250} intensity={1.45} />
          </div>

          {new Array(ORBIT_COUNT).fill(0).map((_, i) => {
            const baseAngle = (i / ORBIT_COUNT) * Math.PI * 2;
            const angle = baseAngle + frame * 0.036;
            const radius = interpolate(
              frame,
              [0, durationInFrames - 12],
              [220, 18],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            const opacity = interpolate(
              frame,
              [0, 18, durationInFrames - 22, durationInFrames],
              [0, 0.95, 0.85, 0.15],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const size = 10 + (i % 3) * 3;

            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  width: size,
                  height: size,
                  borderRadius: "50%",
                  backgroundColor: i % 2 === 0 ? COLORS.text : COLORS.accent,
                  boxShadow: `0 0 16px ${COLORS.primary}, 0 0 28px ${COLORS.glow}66`,
                  opacity,
                  transform: "translate(-50%, -50%)",
                }}
              />
            );
          })}
        </div>

        {/* Kinetic text cleanly above caption zone */}
        <KineticText
          text="Whatever is conscious... is Me"
          startFrame={Math.round(durationInFrames * 0.08)}
          delayPerWord={4}
          style={{
            fontSize: 54,
            lineHeight: 1.28,
            padding: "0 20px",
            textShadow: `0 0 32px ${COLORS.primary}88`,
          }}
        />
      </SafeVisualStage>
    </SceneBackground>
  );
};
