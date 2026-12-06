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
} from "./Shared";
import { COLORS } from "./constants";

export const Scene02: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const flameGrow = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 70 },
  });

  const pulse = 1 + Math.sin(frame * 0.16) * 0.07;
  const sway = Math.sin(frame * 0.11) * 4;
  const flameOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneBackground ambientColor={COLORS.glow}>
      <Particles count={30} color={COLORS.glow} speedMultiplier={1.4} />

      <SafeVisualStage style={{ justifyContent: "space-evenly", paddingTop: 40, paddingBottom: 40 }}>
        {/* Lead-in text */}
        <KineticText
          text="If fire could speak..."
          startFrame={4}
          delayPerWord={4}
          style={{
            fontSize: 48,
            color: COLORS.text,
            opacity: 0.92,
            textShadow: `0 0 24px ${COLORS.glow}66`,
          }}
        />

        {/* Layered abstract warm pulsing flame */}
        <div
          style={{
            position: "relative",
            width: 240,
            height: 320,
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
            opacity: flameOpacity,
            transform: `scale(${0.65 + flameGrow * 0.35}) scaleY(${pulse}) skewX(${sway * 0.4}deg)`,
          }}
        >
          {/* Ambient glow halo */}
          <div
            style={{
              position: "absolute",
              width: 260,
              height: 260,
              bottom: 10,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${COLORS.glow}55 0%, ${COLORS.primary}22 45%, transparent 72%)`,
              filter: "blur(18px)",
            }}
          />

          <svg width="230" height="320" viewBox="0 0 230 320" fill="none">
            <defs>
              <radialGradient id="outerFlame" cx="50%" cy="62%" r="72%">
                <stop offset="0%" stopColor={COLORS.primary} />
                <stop offset="55%" stopColor={COLORS.glow} stopOpacity="0.9" />
                <stop offset="100%" stopColor={COLORS.glow} stopOpacity="0.15" />
              </radialGradient>
              <radialGradient id="innerFlame" cx="50%" cy="70%" r="65%">
                <stop offset="0%" stopColor={COLORS.text} />
                <stop offset="62%" stopColor={COLORS.primary} stopOpacity="0.95" />
                <stop offset="100%" stopColor={COLORS.primary} stopOpacity="0.1" />
              </radialGradient>
            </defs>

            {/* Outer flame tongue */}
            <path
              d="M115 14 C146 86 196 146 188 224 C184 272 152 302 115 302 C78 302 46 272 42 224 C34 146 84 86 115 14 Z"
              fill="url(#outerFlame)"
            />
            {/* Inner luminous flame */}
            <path
              d="M115 96 C138 144 162 184 157 234 C154 268 137 288 115 288 C93 288 76 268 73 234 C68 184 92 144 115 96 Z"
              fill="url(#innerFlame)"
            />
          </svg>
        </div>

        {/* Hero statement */}
        <KineticText
          text="I am the fire"
          startFrame={Math.round(durationInFrames * 0.18)}
          delayPerWord={4}
          style={{
            fontSize: 68,
            color: COLORS.primary,
            transform: `scale(${1 + Math.sin(frame * 0.14) * 0.025})`,
            textShadow: `0 0 42px ${COLORS.glow}, 0 0 80px ${COLORS.primary}55`,
          }}
        />
      </SafeVisualStage>
    </SceneBackground>
  );
};
