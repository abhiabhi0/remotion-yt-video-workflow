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
import { COLORS } from "./constants";

export const Scene07: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 22, stiffness: 80 },
  });

  const beamPulse = 0.55 + Math.sin(frame * 0.08) * 0.15;
  const crownFloat = Math.sin(frame * 0.06) * 3;

  return (
    <SceneBackground ambientColor="#2A3142" vignetteStrength={0.86}>
      <Particles count={16} color="#58637A" speedMultiplier={0.5} />

      <SafeVisualStage style={{ justifyContent: "space-between", paddingTop: 50, paddingBottom: 30 }}>
        {/* Blocked golden light + heavy opaque ego silhouette with small crown */}
        <div
          style={{
            position: "relative",
            width: 460,
            height: 620,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: interpolate(enter, [0, 1], [0, 1]),
          }}
        >
          {/* Golden light descending from top, stopping at barrier */}
          <div
            style={{
              position: "absolute",
              top: 0,
              width: 140,
              height: 175,
              background: `linear-gradient(to bottom, ${COLORS.primary}55, transparent)`,
              filter: "blur(10px)",
              opacity: beamPulse,
            }}
          />

          {/* Blocking barrier arc */}
          <div
            style={{
              position: "absolute",
              top: 150,
              width: 240,
              height: 40,
              borderTop: `2px solid ${COLORS.primary}55`,
              borderRadius: "50% 50% 0 0",
              opacity: beamPulse,
            }}
          />

          {/* Heavy opaque silhouette */}
          <div
            style={{
              position: "relative",
              marginTop: 120,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Small ego crown */}
            <svg
              width="72"
              height="44"
              viewBox="0 0 72 44"
              fill="none"
              style={{
                marginBottom: -6,
                transform: `translateY(${crownFloat}px)`,
              }}
            >
              <path
                d="M8 38 L4 12 L24 24 L36 6 L48 24 L68 12 L64 38 Z"
                fill="#4E586B"
                stroke="#8A95A8"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>

            <HumanSilhouetteSvg
              width={185}
              height={320}
              fill="#171C28"
              stroke="#31394D"
              strokeWidth={3}
            />
          </div>
        </div>

        {/* Cold, distant kinetic caption */}
        <KineticText
          text="Ego blocks the voice of Brahman"
          startFrame={Math.round(durationInFrames * 0.1)}
          delayPerWord={3}
          style={{
            fontSize: 48,
            color: "#9AA3B5",
            lineHeight: 1.3,
            padding: "0 20px",
            textShadow: "0 4px 16px rgba(0, 0, 0, 0.9)",
          }}
        />
      </SafeVisualStage>
    </SceneBackground>
  );
};
