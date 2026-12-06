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

const RAYS = 12;

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const titleScale = interpolate(frame, [10, durationInFrames], [0.96, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneBackground>
      <Particles count={48} />

      <SafeVisualStage>
        {/* All-directional light rays */}
        <div
          style={{
            position: "absolute",
            width: 720,
            height: 720,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: interpolate(frame, [0, 30], [0.25, 0.75], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {new Array(RAYS).fill(0).map((_, i) => {
            const angle = (i / RAYS) * 360 + frame * 0.25;
            const rayLen = 290 + Math.sin(frame * 0.07 + i) * 55;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  width: 3,
                  height: rayLen,
                  background: `linear-gradient(to top, ${COLORS.primary}55, transparent)`,
                  transformOrigin: "bottom center",
                  transform: `translateY(-50%) rotate(${angle}deg)`,
                  opacity: 0.45,
                }}
              />
            );
          })}
        </div>

        {/* Central radiant core */}
        <div style={{ position: "absolute" }}>
          <GlowingOrb size={260} intensity={1.45} />
        </div>

        {/* Continuously morphing shapes */}
        {[0, 1, 2, 3, 4].map((i) => {
          const scale = 1 + Math.sin(frame * 0.065 + i * 1.1) * 0.28;
          const rot = frame * (0.35 + i * 0.08) + i * 36;
          const radius = 32 + Math.sin(frame * 0.05 + i) * 18;
          const opacity = 0.28 + Math.sin(frame * 0.06 + i * 1.4) * 0.16;
          const color = i % 2 === 0 ? COLORS.primary : COLORS.accent;

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                width: 210 + i * 48,
                height: 210 + i * 48,
                border: `1.5px solid ${color}`,
                borderRadius: `${radius}%`,
                transform: `scale(${scale}) rotate(${rot}deg)`,
                opacity,
              }}
            />
          );
        })}

        {/* Main kinetic title */}
        <div style={{ zIndex: 5, transform: `scale(${titleScale})`, padding: "0 20px" }}>
          <KineticText
            text="I am all-pervasive"
            startFrame={Math.round(durationInFrames * 0.06)}
            delayPerWord={5}
            style={{
              fontSize: 66,
              fontWeight: 700,
              textShadow: `0 0 48px ${COLORS.primary}bb, 0 4px 16px rgba(0,0,0,0.85)`,
            }}
          />
        </div>
      </SafeVisualStage>
    </SceneBackground>
  );
};
