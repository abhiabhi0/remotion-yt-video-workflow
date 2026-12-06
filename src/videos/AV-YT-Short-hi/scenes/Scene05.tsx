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
  SafeVisualStage,
  HumanSilhouetteSvg,
} from "./Shared";
import { COLORS, FONT_FAMILY } from "./constants";

const VIRTUES = ["Tapas", "Tyaga", "Vairagya"] as const;

export const Scene05: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const beamProgress = spring({
    frame: frame - 6,
    fps,
    config: { damping: 24, stiffness: 60 },
  });

  const beamHeight = interpolate(beamProgress, [0, 1], [0, 480], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const heartGlow = 0.65 + Math.sin(frame * 0.09) * 0.25;

  return (
    <SceneBackground>
      <Particles count={26} />

      <SafeVisualStage style={{ justifyContent: "space-between", paddingTop: 40, paddingBottom: 40 }}>
        {/* Meditating Silhouette + Descending Vertical Golden Light Beam */}
        <div
          style={{
            position: "relative",
            width: 480,
            height: 620,
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
            paddingBottom: 30,
          }}
        >
          {/* Vertical golden beam descending into the heart */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: 8,
              height: beamHeight,
              background: `linear-gradient(to bottom, transparent 0%, ${COLORS.primary}cc 45%, ${COLORS.text} 100%)`,
              boxShadow: `0 0 28px ${COLORS.primary}, 0 0 60px ${COLORS.glow}88`,
              borderRadius: 99,
              opacity: 0.9,
            }}
          />

          {/* Subtle outer beam cone */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: 90,
              height: beamHeight,
              background: `linear-gradient(to bottom, transparent, ${COLORS.primary}22 70%, ${COLORS.glow}11)`,
              filter: "blur(12px)",
            }}
          />

          {/* Meditating silhouette */}
          <div style={{ position: "relative", zIndex: 2 }}>
            <HumanSilhouetteSvg
              width={250}
              height={280}
              meditating
              fill={`${COLORS.primary}38`}
              stroke={`${COLORS.primary}aa`}
              strokeWidth={2}
            />

            {/* Heart center light */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "52%",
                width: 44,
                height: 44,
                borderRadius: "50%",
                transform: "translate(-50%, -50%)",
                background: `radial-gradient(circle, ${COLORS.text} 0%, ${COLORS.primary} 45%, transparent 75%)`,
                boxShadow: `0 0 ${34 * heartGlow}px ${COLORS.primary}, 0 0 ${68 * heartGlow}px ${COLORS.glow}`,
                opacity: interpolate(
                  frame,
                  [durationInFrames * 0.08, durationInFrames * 0.22],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  },
                ),
              }}
            />
          </div>
        </div>

        {/* Tapas • Tyaga • Vairagya */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: 20,
            padding: "0 20px",
          }}
        >
          {VIRTUES.map((word, i) => {
            const delay = Math.round(durationInFrames * (0.14 + i * 0.14));
            const wordSpring = spring({
              frame: frame - delay,
              fps,
              config: { damping: 18, stiffness: 120 },
            });
            const opacity = interpolate(wordSpring, [0, 1], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const y = interpolate(wordSpring, [0, 1], [16, 0]);

            return (
              <React.Fragment key={word}>
                {i > 0 && (
                  <span
                    style={{
                      fontSize: 34,
                      color: COLORS.accent,
                      opacity: opacity * 0.9,
                    }}
                  >
                    •
                  </span>
                )}
                <span
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontSize: 42,
                    fontWeight: 700,
                    color: COLORS.primary,
                    letterSpacing: 3,
                    textTransform: "uppercase",
                    opacity,
                    transform: `translateY(${y}px)`,
                    textShadow: `0 0 24px ${COLORS.primary}55`,
                  }}
                >
                  {word}
                </span>
              </React.Fragment>
            );
          })}
        </div>
      </SafeVisualStage>
    </SceneBackground>
  );
};
