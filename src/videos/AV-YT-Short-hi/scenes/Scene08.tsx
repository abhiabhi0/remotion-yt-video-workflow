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
  SafeVisualStage,
  HumanSilhouetteSvg,
} from "./Shared";
import { COLORS, FONT_FAMILY } from "./constants";

const DARK_CLOUDS = [
  { label: "Lust", x: -200, y: -120, dissolveStart: 12 },
  { label: "Anger", x: 200, y: -100, dissolveStart: 28 },
  { label: "Greed", x: -190, y: 65, dissolveStart: 44 },
  { label: "Delusion", x: 195, y: 80, dissolveStart: 60 },
] as const;

export const Scene08: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const innerLight = interpolate(
    frame,
    [durationInFrames * 0.14, durationInFrames * 0.56],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const silhouetteOpacity = interpolate(
    frame,
    [0, durationInFrames * 0.44],
    [0.85, 0.35],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const pulse = 1 + Math.sin(frame * 0.08) * 0.06;

  return (
    <SceneBackground>
      <Particles count={34} />

      <SafeVisualStage style={{ justifyContent: "space-between", paddingTop: 50, paddingBottom: 30 }}>
        <div
          style={{
            position: "relative",
            width: 560,
            height: 600,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* Expanding inner golden radiance */}
          <div
            style={{
              position: "absolute",
              width: 340 * pulse,
              height: 340 * pulse,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${COLORS.primary}aa 0%, ${COLORS.glow}44 42%, transparent 72%)`,
              opacity: innerLight,
              filter: "blur(12px)",
            }}
          />

          {/* Silhouette becoming transparent and filled with golden light */}
          <div style={{ position: "relative", zIndex: 2 }}>
            <HumanSilhouetteSvg
              width={180}
              height={310}
              fill={`rgba(244, 162, 97, ${0.15 + innerLight * 0.45})`}
              stroke={`rgba(248, 241, 227, ${0.25 + innerLight * 0.6})`}
              strokeWidth={2}
              opacity={0.45 + silhouetteOpacity * 0.5}
            />
          </div>

          {/* Dissolving dark clouds (Lust, Anger, Greed, Delusion) */}
          {DARK_CLOUDS.map((cloud, i) => {
            const dissolveStart = durationInFrames * (0.06 + i * 0.08);
            const dissolveDur = durationInFrames * 0.24;
            const dissolveProgress = interpolate(
              frame,
              [dissolveStart, dissolveStart + dissolveDur],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const cloudOpacity = interpolate(
              dissolveProgress,
              [0, 0.4, 1],
              [0.88, 0.55, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const driftX = cloud.x + Math.sign(cloud.x) * dissolveProgress * 95;
            const driftY = cloud.y - dissolveProgress * 55;
            const scale = interpolate(dissolveProgress, [0, 1], [1, 1.35]);

            const appear = spring({
              frame: frame - i * 4,
              fps,
              config: { damping: 20, stiffness: 110 },
            });

            return (
              <div
                key={cloud.label}
                style={{
                  position: "absolute",
                  transform: `translate(${driftX}px, ${driftY}px) scale(${scale * appear})`,
                  opacity: cloudOpacity,
                  padding: "12px 24px",
                  borderRadius: 99,
                  background: "radial-gradient(circle, #1E2434 25%, #0F131D 90%)",
                  border: "1px solid rgba(154, 163, 181, 0.28)",
                  boxShadow: "0 0 28px rgba(0, 0, 0, 0.8)",
                  zIndex: 3,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontSize: 24,
                    fontWeight: 600,
                    color: "#B6C0D1",
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                  }}
                >
                  {cloud.label}
                </span>
              </div>
            );
          })}

          {/* Subtle golden shimmer ring near end */}
          <div
            style={{
              position: "absolute",
              width: 360,
              height: 360,
              borderRadius: "50%",
              border: `1px solid ${COLORS.primary}44`,
              transform: `scale(${interpolate(frame, [durationInFrames * 0.36, durationInFrames], [0.7, 1.3], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
              opacity: interpolate(
                frame,
                [durationInFrames * 0.36, durationInFrames * 0.56, durationInFrames],
                [0, 0.6, 0.15],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              ),
            }}
          />
        </div>

        <KineticText
          text="I am Brahman"
          startFrame={Math.round(durationInFrames * 0.4)}
          delayPerWord={5}
          style={{
            fontSize: 68,
            color: COLORS.primary,
            textShadow: `0 0 42px ${COLORS.glow}, 0 0 80px ${COLORS.primary}66`,
          }}
        />
      </SafeVisualStage>
    </SceneBackground>
  );
};
