import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import {
  SceneBackground,
  Particles,
  KineticText,
  GlowingOrb,
  SafeVisualStage,
} from "./Shared";
import { COLORS, FONT_FAMILY } from "./constants";

export const Scene14: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const orbSpring = spring({
    frame: Math.max(0, frame - 1),
    fps,
    config: { damping: 20, stiffness: 55 },
  });

  const gentleGrowth = interpolate(frame, [0, durationInFrames], [0.95, 1.28], {
    extrapolateRight: "clamp",
  });

  const subOpacity = interpolate(
    frame,
    [durationInFrames * 0.32, durationInFrames * 0.62],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const subY = interpolate(
    frame,
    [durationInFrames * 0.32, durationInFrames * 0.62],
    [18, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const titleScale = interpolate(
    frame,
    [durationInFrames * 0.08, durationInFrames],
    [0.96, 1.06],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <SceneBackground ambientColor={COLORS.glow} vignetteStrength={0.45}>
      <Particles count={56} color={COLORS.primary} speedMultiplier={0.85} />

      {/* Full screen soft golden light */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          background: `radial-gradient(circle at 47% 42%, ${COLORS.primary}38 0%, ${COLORS.glow}18 38%, transparent 72%)`,
        }}
      >
        <div style={{ transform: `scale(${(0.88 + orbSpring * 0.28) * gentleGrowth})` }}>
          <GlowingOrb size={460} intensity={2.1} color={COLORS.primary} />
        </div>
      </AbsoluteFill>

      <SafeVisualStage style={{ gap: 28 }}>
        <div style={{ transform: `scale(${titleScale})` }}>
          <KineticText
            text="You are the Source"
            startFrame={Math.round(durationInFrames * 0.08)}
            delayPerWord={3}
            style={{
              fontSize: 74,
              fontWeight: 700,
              color: COLORS.text,
              lineHeight: 1.2,
              textShadow: `
                0 0 36px ${COLORS.glow},
                0 0 76px ${COLORS.primary},
                0 0 120px ${COLORS.primary}66
              `,
            }}
          />
        </div>

        <div
          style={{
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
            fontFamily: FONT_FAMILY,
            fontSize: 38,
            color: COLORS.softWhite,
            fontWeight: 600,
            letterSpacing: 1.5,
            textAlign: "center",
            textShadow: `0 2px 18px rgba(0, 0, 0, 0.75), 0 0 28px ${COLORS.primary}55`,
          }}
        >
          You have been searching for
        </div>
      </SafeVisualStage>
    </SceneBackground>
  );
};
