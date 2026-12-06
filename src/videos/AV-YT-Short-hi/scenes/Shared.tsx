import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  random,
} from "remotion";
import { COLORS, FONT_FAMILY, SAFE_ZONE } from "./constants";

/**
 * Soft floating cosmic particles with continuous vertical and opacity oscillation.
 */
export const Particles: React.FC<{
  count?: number;
  color?: string;
  speedMultiplier?: number;
}> = ({ count = 40, color = COLORS.primary, speedMultiplier = 1 }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {new Array(count).fill(0).map((_, i) => {
        const x = random(`x-${i}`) * 88 + 4;
        const baseY = random(`y-${i}`) * 100;
        const size = random(`s-${i}`) * 3.5 + 1.5;
        const speed = (random(`sp-${i}`) * 0.32 + 0.12) * speedMultiplier;
        const driftY = ((baseY - frame * speed * 0.12) % 100 + 100) % 100;
        const opacity = interpolate(
          (frame * speed * 2 + i * 23) % 120,
          [0, 60, 120],
          [0.12, 0.68, 0.12],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${x}%`,
              top: `${driftY}%`,
              width: size,
              height: size,
              borderRadius: "50%",
              backgroundColor: color,
              opacity,
              transform: `translateX(${Math.sin(frame * 0.025 + i) * 14}px)`,
              boxShadow: `0 0 ${size * 3.5}px ${color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * Breathing luminous orb representing Brahman / pure consciousness.
 */
export const GlowingOrb: React.FC<{
  size?: number;
  intensity?: number;
  color?: string;
  coreColor?: string;
}> = ({
  size = 280,
  intensity = 1,
  color = COLORS.primary,
  coreColor = COLORS.text,
}) => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.065) * 0.07 + 1;
  const scaled = size * pulse;
  const outerSize = scaled * (1.5 + intensity * 0.25);

  return (
    <div
      style={{
        position: "relative",
        width: scaled,
        height: scaled,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Outer wide atmospheric halo */}
      <div
        style={{
          position: "absolute",
          width: outerSize,
          height: outerSize,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color}55 0%, ${color}24 38%, ${color}08 62%, transparent 74%)`,
          filter: `blur(${16 * intensity}px)`,
          opacity: 0.9,
          pointerEvents: "none",
        }}
      />
      {/* Inner core orb */}
      <div
        style={{
          width: scaled,
          height: scaled,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${coreColor}dd 0%, ${color}cc 28%, ${color}44 56%, transparent 74%)`,
          opacity: 0.94,
        }}
      />
    </div>
  );
};

/**
 * Word-by-word spring-animated kinetic typography constrained inside the 9:16 safe area.
 */
export const KineticText: React.FC<{
  text: string;
  startFrame?: number;
  style?: React.CSSProperties;
  delayPerWord?: number;
}> = ({ text, startFrame = 0, style = {}, delayPerWord = 4 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0.28em",
        fontFamily: FONT_FAMILY,
        fontWeight: 700,
        color: COLORS.text,
        textAlign: "center",
        letterSpacing: "0.01em",
        ...style,
      }}
    >
      {words.map((word, i) => {
        const delay = startFrame + i * delayPerWord;
        const progress = spring({
          frame: frame - delay,
          fps,
          config: { damping: 18, stiffness: 140, mass: 0.8 },
        });

        const opacity = interpolate(progress, [0, 1], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const y = interpolate(progress, [0, 1], [22, 0]);
        const scale = interpolate(progress, [0, 1], [0.88, 1]);

        return (
          <span
            key={i}
            style={{
              opacity,
              transform: `translateY(${y}px) scale(${scale})`,
              display: "inline-block",
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

/**
 * Safe-area frame wrapper for visual content (keeps right 140px and bottom 340px clear).
 */
export const SafeVisualStage: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE_ZONE.top,
        left: SAFE_ZONE.left,
        right: SAFE_ZONE.right,
        bottom: SAFE_ZONE.titleBottomFloor,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Stylized human silhouette SVG used across manifestation and meditation scenes.
 */
export const HumanSilhouetteSvg: React.FC<{
  width?: number;
  height?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
  meditating?: boolean;
  style?: React.CSSProperties;
}> = ({
  width = 120,
  height = 200,
  fill = `${COLORS.primary}44`,
  stroke = "none",
  strokeWidth = 0,
  opacity = 1,
  meditating = false,
  style,
}) => {
  if (meditating) {
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 180 200"
        fill="none"
        style={{ opacity, ...style }}
      >
        {/* Head */}
        <circle cx="90" cy="38" r="22" fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
        {/* Torso + Lotus Base */}
        <path
          d="M90 66 C66 66 52 92 48 124 L26 154 C18 166 26 178 44 178 L136 178 C154 178 162 166 154 154 L132 124 C128 92 114 66 90 66 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 120 220"
      fill="none"
      style={{ opacity, ...style }}
    >
      <circle cx="60" cy="34" r="21" fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
      <path
        d="M60 62 C34 62 22 86 22 122 L28 198 C29 208 38 212 60 212 C82 212 91 208 92 198 L98 122 C98 86 86 62 60 62 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * Mystical Kinetic Minimal base background with subtle ambient breathing gradient.
 */
export const SceneBackground: React.FC<{
  children?: React.ReactNode;
  ambientColor?: string;
  vignetteStrength?: number;
}> = ({ children, ambientColor = COLORS.primary, vignetteStrength = 0.65 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const breath = Math.sin(frame * 0.04) * 0.05 + 1;
  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 8), durationInFrames],
    [1, 0.92],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        overflow: "hidden",
        opacity: fadeOut,
      }}
    >
      {/* Subtle mystical deep nebula wash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 47% 40%, ${ambientColor}18 0%, #0B0F1A00 62%)`,
          transform: `scale(${breath})`,
        }}
      />
      {/* Radial vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at center, transparent 34%, rgba(4, 6, 12, ${vignetteStrength}) 100%)`,
        }}
      />
      {children}
    </AbsoluteFill>
  );
};
