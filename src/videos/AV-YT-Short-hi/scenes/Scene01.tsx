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
  HumanSilhouetteSvg,
} from "./Shared";
import { COLORS } from "./constants";

const SILHOUETTES = [
  { xOffset: -230, yOffset: -50, scale: 0.78, delay: 6 },
  { xOffset: -115, yOffset: 30, scale: 0.92, delay: 12 },
  { xOffset: 0, yOffset: -70, scale: 1.0, delay: 18 },
  { xOffset: 115, yOffset: 30, scale: 0.92, delay: 24 },
  { xOffset: 230, yOffset: -50, scale: 0.78, delay: 30 },
] as const;

export const Scene01: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const orbEnter = spring({
    frame,
    fps,
    config: { damping: 24, stiffness: 55 },
  });

  const lightScale = interpolate(frame, [0, durationInFrames], [0.45, 1.55], {
    extrapolateRight: "clamp",
  });

  const lightOpacity = interpolate(frame, [0, 22], [0, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneBackground>
      <Particles count={38} />

      <SafeVisualStage>
        {/* Expanding golden light */}
        <div
          style={{
            position: "absolute",
            transform: `scale(${lightScale * (0.85 + orbEnter * 0.15)})`,
            opacity: lightOpacity,
          }}
        >
          <GlowingOrb size={340} intensity={1.3} />
        </div>

        {/* Faint human silhouettes appearing & dissolving into light */}
        {SILHOUETTES.map((s, i) => {
          const delay = Math.round((s.delay / 120) * durationInFrames);
          const span = Math.max(30, Math.round(durationInFrames * 0.62));
          const opacity = interpolate(
            frame,
            [delay, delay + span * 0.26, delay + span * 0.65, delay + span],
            [0, 0.42, 0.28, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          const driftY = interpolate(
            frame,
            [delay, delay + span],
            [24, -36],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          const dissolveScale = interpolate(
            frame,
            [delay + span * 0.44, delay + span],
            [1, 1.15],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                transform: `translate(${s.xOffset}px, ${s.yOffset + driftY}px) scale(${s.scale * dissolveScale})`,
                filter: "blur(1.5px)",
              }}
            >
              <HumanSilhouetteSvg
                width={96}
                height={180}
                fill={`${COLORS.primary}55`}
                opacity={opacity}
              />
            </div>
          );
        })}

        {/* Main kinetic title */}
        <div style={{ padding: "0 24px", zIndex: 5 }}>
          <KineticText
            text="We are all manifest in forms"
            startFrame={Math.round(durationInFrames * 0.08)}
            delayPerWord={3}
            style={{
              fontSize: 62,
              lineHeight: 1.22,
              textShadow: `0 0 40px ${COLORS.primary}99, 0 4px 18px rgba(0,0,0,0.8)`,
            }}
          />
        </div>
      </SafeVisualStage>
    </SceneBackground>
  );
};
