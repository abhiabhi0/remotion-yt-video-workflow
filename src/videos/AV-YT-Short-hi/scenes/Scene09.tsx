import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import {
  SceneBackground,
  Particles,
  KineticText,
  GlowingOrb,
  SafeVisualStage,
  HumanSilhouetteSvg,
} from "./Shared";
import { COLORS } from "./constants";

const COSMIC_FORMS = 6;

export const Scene09: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const expand = interpolate(frame, [0, durationInFrames], [0.7, 2.35], {
    extrapolateRight: "clamp",
  });

  return (
    <SceneBackground>
      <Particles count={62} />

      <SafeVisualStage style={{ justifyContent: "space-between", paddingTop: 70, paddingBottom: 30 }}>
        {/* Wide cosmic expansion */}
        <div
          style={{
            position: "relative",
            width: 560,
            height: 560,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div style={{ transform: `scale(${expand})`, opacity: 0.86 }}>
            <GlowingOrb size={280} intensity={1.55} />
          </div>

          {/* Cosmic ripple waves */}
          {[0, 1, 2].map((r) => {
            const cycle = (frame + r * 45) % 135;
            const ringScale = interpolate(cycle, [0, 135], [0.4, 2.1], {
              extrapolateRight: "clamp",
            });
            const ringOpacity = interpolate(cycle, [0, 30, 135], [0, 0.45, 0], {
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={r}
                style={{
                  position: "absolute",
                  width: 300,
                  height: 300,
                  borderRadius: "50%",
                  border: `1.5px solid ${COLORS.primary}`,
                  transform: `scale(${ringScale})`,
                  opacity: ringOpacity,
                }}
              />
            );
          })}

          {/* Forms appearing and dissolving back into light */}
          {new Array(COSMIC_FORMS).fill(0).map((_, i) => {
            const cycle = (frame - i * 16 + 160) % 110;
            const opacity = interpolate(
              cycle,
              [0, 18, 55, 95],
              [0, 0.55, 0.4, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const angle = (i / COSMIC_FORMS) * Math.PI * 2 + frame * 0.008;
            const dist = interpolate(cycle, [0, 95], [220, 95], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: `calc(50% + ${Math.cos(angle) * dist}px)`,
                  top: `calc(50% + ${Math.sin(angle) * dist}px)`,
                  transform: "translate(-50%, -50%)",
                  filter: "blur(1.5px)",
                }}
              >
                <HumanSilhouetteSvg
                  width={54}
                  height={102}
                  fill={`${COLORS.text}66`}
                  opacity={opacity}
                />
              </div>
            );
          })}
        </div>

        <KineticText
          text="Who else is there?"
          startFrame={Math.round(durationInFrames * 0.2)}
          delayPerWord={5}
          style={{
            fontSize: 60,
            padding: "0 20px",
            textShadow: `0 0 40px ${COLORS.primary}aa`,
          }}
        />
      </SafeVisualStage>
    </SceneBackground>
  );
};
