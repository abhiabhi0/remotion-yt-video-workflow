import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import {
  SceneBackground,
  Particles,
  KineticText,
  SafeVisualStage,
  HumanSilhouetteSvg,
} from "./Shared";
import { COLORS } from "./constants";

const RISING_FORMS = [
  { x: -240, delay: 0, scale: 0.72 },
  { x: -120, delay: 14, scale: 0.88 },
  { x: 0, delay: 6, scale: 0.95 },
  { x: 120, delay: 20, scale: 0.85 },
  { x: 240, delay: 10, scale: 0.74 },
] as const;

export const Scene04: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Slow cinematic push-in
  const cameraScale = interpolate(frame, [0, durationInFrames], [1, 1.14], {
    extrapolateRight: "clamp",
  });

  return (
    <SceneBackground>
      <Particles count={36} />

      <SafeVisualStage>
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            transform: `scale(${cameraScale})`,
          }}
        >
          {/* Translucent rising and dissolving forms */}
          {RISING_FORMS.map((item, i) => {
            const scaledDelay = Math.round((item.delay / 100) * durationInFrames);
            const localFrame = Math.max(0, frame - scaledDelay);
            const cycleDur = Math.max(24, durationInFrames - scaledDelay);
            const y = interpolate(localFrame, [0, cycleDur], [320, -280], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const opacity = interpolate(
              localFrame,
              [0, cycleDur * 0.16, cycleDur * 0.65, cycleDur],
              [0, 0.42, 0.32, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );

            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  transform: `translate(${item.x}px, ${y}px) scale(${item.scale})`,
                  filter: "blur(2px)",
                }}
              >
                <HumanSilhouetteSvg
                  width={88}
                  height={165}
                  fill={`${COLORS.primary}44`}
                  opacity={opacity}
                />
              </div>
            );
          })}

          <div style={{ padding: "0 24px", zIndex: 5 }}>
            <KineticText
              text="From where will Brahma speak?"
              startFrame={Math.round(durationInFrames * 0.08)}
              delayPerWord={4}
              style={{
                fontSize: 60,
                lineHeight: 1.28,
                textShadow: `0 0 42px ${COLORS.primary}88, 0 4px 18px rgba(0,0,0,0.85)`,
              }}
            />
          </div>
        </div>
      </SafeVisualStage>
    </SceneBackground>
  );
};
