import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import {
  SceneBackground,
  Particles,
  KineticText,
  GlowingOrb,
  SafeVisualStage,
} from "./Shared";
import { COLORS } from "./constants";

const RAY_PARTICLES = 20;

export const Scene06: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const orbSpring = spring({
    frame: frame - 3,
    fps,
    config: { damping: 18, stiffness: 65 },
  });

  const continuousExpand = interpolate(
    frame,
    [0, durationInFrames],
    [0.85, 1.55],
    { extrapolateRight: "clamp" },
  );

  return (
    <SceneBackground ambientColor={COLORS.glow}>
      <Particles count={55} color={COLORS.glow} speedMultiplier={1.3} />

      <SafeVisualStage>
        {/* Close-up expanding golden light */}
        <div
          style={{
            position: "absolute",
            transform: `scale(${(0.75 + orbSpring * 0.35) * continuousExpand})`,
          }}
        >
          <GlowingOrb size={380} intensity={1.9} color={COLORS.glow} />
        </div>

        {/* Continuous multi-wave outward rushing particles */}
        {[0, 1].map((wave) =>
          new Array(RAY_PARTICLES).fill(0).map((_, i) => {
            const cycleLen = 78;
            const local = (frame + wave * 39 + i * 2) % cycleLen;
            const angle = ((i + wave * 0.5) / RAY_PARTICLES) * Math.PI * 2;
            const dist = interpolate(local, [0, cycleLen], [20, 420], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const opacity = interpolate(
              local,
              [0, 14, cycleLen - 16, cycleLen],
              [0, 0.85, 0.4, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );

            return (
              <div
                key={`${wave}-${i}`}
                style={{
                  position: "absolute",
                  left: `calc(50% + ${Math.cos(angle) * dist}px)`,
                  top: `calc(50% + ${Math.sin(angle) * dist}px)`,
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: i % 2 === 0 ? COLORS.primary : COLORS.text,
                  boxShadow: `0 0 18px ${COLORS.glow}`,
                  opacity,
                  transform: "translate(-50%, -50%)",
                }}
              />
            );
          }),
        )}

        {/* Powerful centered proclamation */}
        <div style={{ zIndex: 5, padding: "0 20px" }}>
          <KineticText
            text="I am Brahman"
            startFrame={Math.round(durationInFrames * 0.05)}
            delayPerWord={5}
            style={{
              fontSize: 82,
              fontWeight: 700,
              color: COLORS.text,
              textShadow: `0 0 50px ${COLORS.glow}, 0 0 100px ${COLORS.primary}`,
            }}
          />
        </div>
      </SafeVisualStage>
    </SceneBackground>
  );
};
