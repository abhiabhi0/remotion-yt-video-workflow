import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { CLAMP, COLORS, DEVANAGARI_FONT_FAMILY, SAFE_ZONE } from "./constants";

export interface SceneComponentProps {
  readonly durationInFrames?: number;
}

export const useSceneEnvelope = (
  durationInFrames: number,
  fadeInFrames = 10,
  fadeOutFrames = 10
): number => {
  const frame = useCurrentFrame();
  const fadeOutStart = Math.max(fadeInFrames + 1, durationInFrames - fadeOutFrames);
  const fadeIn = interpolate(frame, [0, fadeInFrames], [0, 1], CLAMP);
  const fadeOut = interpolate(
    frame,
    [fadeOutStart, durationInFrames],
    [1, 0],
    CLAMP
  );
  return fadeIn * fadeOut;
};

export interface CosmicBackgroundProps {
  readonly intensity?: number;
  readonly ringOpacity?: number;
  readonly seedOffset?: number;
}

export const CosmicBackground: React.FC<CosmicBackgroundProps> = ({
  intensity = 1,
  ringOpacity = 0.12,
  seedOffset = 0,
}) => {
  const frame = useCurrentFrame();
  const slowRotate = interpolate(frame, [0, 720], [0, 18], CLAMP);
  const counterRotate = interpolate(frame, [0, 720], [0, -12], CLAMP);
  const pulse = 0.92 + 0.08 * Math.sin((frame + seedOffset * 17) * 0.06);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        overflow: "hidden",
      }}
    >
      {/* Deep cosmic indigo vertical and radial atmospheric depth */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at ${SAFE_ZONE.visualCenterX}px ${SAFE_ZONE.visualCenterY}px, ${COLORS.indigoHalo} 0%, ${COLORS.backgroundMid} 34%, ${COLORS.background} 68%, ${COLORS.backgroundDeep} 100%)`,
          opacity: intensity * pulse,
        }}
      />

      {/* Subtle sacred geometry orbital rings centered in the safe visual stage */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: ringOpacity,
        }}
      >
        <g
          transform={`translate(${SAFE_ZONE.visualCenterX}, ${SAFE_ZONE.visualCenterY}) rotate(${slowRotate})`}
        >
          <circle
            cx={0}
            cy={0}
            r={350}
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={1}
            strokeDasharray="4 14"
          />
          <circle
            cx={0}
            cy={0}
            r={260}
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={0.8}
            strokeOpacity={0.7}
          />
        </g>
        <g
          transform={`translate(${SAFE_ZONE.visualCenterX}, ${SAFE_ZONE.visualCenterY}) rotate(${counterRotate})`}
        >
          <circle
            cx={0}
            cy={0}
            r={415}
            fill="none"
            stroke={COLORS.primary}
            strokeWidth={0.8}
            strokeDasharray="2 22"
            strokeOpacity={0.55}
          />
        </g>
      </svg>

      {/* Soft edge vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(15, 14, 23, 0) 42%, rgba(7, 6, 13, 0.72) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

export interface GoldenDustParticlesProps {
  readonly count?: number;
  readonly seedPrefix?: string;
  readonly mode?: "float" | "inward";
  readonly convergeProgress?: number;
  readonly targetX?: number;
  readonly targetY?: number;
  readonly opacity?: number;
}

export const GoldenDustParticles: React.FC<GoldenDustParticlesProps> = ({
  count = 36,
  seedPrefix = "dust",
  mode = "float",
  convergeProgress = 0,
  targetX = SAFE_ZONE.visualCenterX,
  targetY = SAFE_ZONE.visualCenterY,
  opacity = 0.85,
}) => {
  const frame = useCurrentFrame();

  const particles = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const baseX =
        SAFE_ZONE.left + random(`${seedPrefix}-x-${i}`) * SAFE_ZONE.visualWidth;
      const baseY =
        SAFE_ZONE.visualTop -
        40 +
        random(`${seedPrefix}-y-${i}`) * (SAFE_ZONE.visualHeight + 120);
      const radius = 1.4 + random(`${seedPrefix}-r-${i}`) * 3.1;
      const speedY = 0.35 + random(`${seedPrefix}-sy-${i}`) * 0.85;
      const swayAmp = 6 + random(`${seedPrefix}-sa-${i}`) * 18;
      const swayFreq = 0.025 + random(`${seedPrefix}-sf-${i}`) * 0.04;
      const phase = random(`${seedPrefix}-ph-${i}`) * Math.PI * 2;
      const isSaffron = random(`${seedPrefix}-col-${i}`) > 0.62;
      const baseAlpha = 0.25 + random(`${seedPrefix}-al-${i}`) * 0.6;
      return {
        id: i,
        baseX,
        baseY,
        radius,
        speedY,
        swayAmp,
        swayFreq,
        phase,
        isSaffron,
        baseAlpha,
      };
    });
  }, [count, seedPrefix]);

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
      }}
    >
      {particles.map((p) => {
        const floatX = p.baseX + Math.sin(frame * p.swayFreq + p.phase) * p.swayAmp;
        const floatY = p.baseY - frame * p.speedY;

        const x =
          mode === "inward"
            ? interpolate(convergeProgress, [0, 1], [floatX, targetX], CLAMP)
            : floatX;
        const y =
          mode === "inward"
            ? interpolate(convergeProgress, [0, 1], [floatY, targetY], CLAMP)
            : floatY;

        const twinkle = 0.55 + 0.45 * Math.sin(frame * 0.09 + p.phase);
        const inwardFade =
          mode === "inward"
            ? interpolate(convergeProgress, [0.78, 1], [1, 0.15], CLAMP)
            : 1;

        return (
          <circle
            key={p.id}
            cx={x}
            cy={y}
            r={p.radius}
            fill={p.isSaffron ? COLORS.primary : COLORS.goldBright}
            fillOpacity={p.baseAlpha * twinkle * inwardFade}
          />
        );
      })}
    </svg>
  );
};

export interface RadialAuraProps {
  readonly cx?: number;
  readonly cy?: number;
  readonly size?: number;
  readonly tone?: "gold" | "saffron" | "blended";
  readonly opacity?: number;
  readonly pulseSpeed?: number;
}

export const RadialAura: React.FC<RadialAuraProps> = ({
  cx = SAFE_ZONE.visualCenterX,
  cy = SAFE_ZONE.visualCenterY,
  size = 560,
  tone = "blended",
  opacity = 0.75,
  pulseSpeed = 0.07,
}) => {
  const frame = useCurrentFrame();
  const scale = 0.96 + 0.05 * Math.sin(frame * pulseSpeed);

  const gradient =
    tone === "saffron"
      ? `radial-gradient(circle, ${COLORS.saffronGlow} 0%, ${COLORS.saffronGlowSoft} 40%, rgba(15, 14, 23, 0) 74%)`
      : tone === "gold"
      ? `radial-gradient(circle, ${COLORS.goldGlow} 0%, ${COLORS.goldGlowSoft} 42%, rgba(15, 14, 23, 0) 74%)`
      : `radial-gradient(circle, ${COLORS.saffronGlow} 0%, ${COLORS.goldGlow} 32%, ${COLORS.goldGlowSoft} 55%, rgba(15, 14, 23, 0) 76%)`;

  return (
    <div
      style={{
        position: "absolute",
        left: cx - size / 2,
        top: cy - size / 2,
        width: size,
        height: size,
        borderRadius: "50%",
        background: gradient,
        opacity,
        transform: `scale(${scale})`,
        pointerEvents: "none",
      }}
    />
  );
};

export interface TopTitleBadgeProps {
  readonly label?: string;
  readonly opacity?: number;
}

export const TopTitleBadge: React.FC<TopTitleBadgeProps> = ({
  label = "बीज और वृक्ष",
  opacity = 0.85,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE_ZONE.top,
        left: SAFE_ZONE.left,
        width: SAFE_ZONE.visualWidth,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "8px 22px",
          borderRadius: 999,
          border: `1px solid ${COLORS.borderGold}`,
          backgroundColor: "rgba(15, 14, 23, 0.52)",
          color: COLORS.muted,
          fontFamily: DEVANAGARI_FONT_FAMILY,
          fontSize: 22,
          fontWeight: 500,
          letterSpacing: "0.02em",
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            backgroundColor: COLORS.primary,
            boxShadow: `0 0 10px ${COLORS.primary}`,
          }}
        />
        <span>{label}</span>
      </div>
    </div>
  );
};

export interface AnimatedStrokePathProps {
  readonly d: string;
  readonly length: number;
  readonly progress: number;
  readonly stroke?: string;
  readonly strokeWidth?: number;
  readonly opacity?: number;
  readonly glowColor?: string;
  readonly glowWidth?: number;
  readonly strokeLinecap?: "round" | "butt" | "square";
  readonly strokeLinejoin?: "round" | "miter" | "bevel";
  readonly fill?: string;
  readonly fillOpacity?: number;
}

export const AnimatedStrokePath: React.FC<AnimatedStrokePathProps> = ({
  d,
  length,
  progress,
  stroke = COLORS.gold,
  strokeWidth = 3,
  opacity = 1,
  glowColor,
  glowWidth,
  strokeLinecap = "round",
  strokeLinejoin = "round",
  fill = "none",
  fillOpacity = 0,
}) => {
  const clamped = interpolate(progress, [0, 1], [0, 1], CLAMP);
  const dashOffset = interpolate(clamped, [0, 1], [length, 0], CLAMP);

  if (clamped <= 0.001) {
    return null;
  }

  return (
    <g opacity={opacity}>
      {glowColor ? (
        <path
          d={d}
          fill="none"
          stroke={glowColor}
          strokeWidth={glowWidth ?? strokeWidth * 2.8}
          strokeLinecap={strokeLinecap}
          strokeLinejoin={strokeLinejoin}
          strokeDasharray={length}
          strokeDashoffset={dashOffset}
          strokeOpacity={0.34}
        />
      ) : null}
      <path
        d={d}
        fill={fill}
        fillOpacity={fillOpacity}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap={strokeLinecap}
        strokeLinejoin={strokeLinejoin}
        strokeDasharray={length}
        strokeDashoffset={dashOffset}
      />
    </g>
  );
};

export interface SafeVisualStageProps {
  readonly children: React.ReactNode;
  readonly opacity?: number;
}

/**
 * Keeps all primary SVG artwork strictly inside the upper-middle safe zone:
 * x: [80, 940] (right margin >= 140px), y: [240, 1300] (well above captions at bottom: 380px).
 * Local coordinate space is 860x1060 with center at (430, 530).
 */
export const SafeVisualStage: React.FC<SafeVisualStageProps> = ({
  children,
  opacity = 1,
}) => {
  return (
    <svg
      width={SAFE_ZONE.visualWidth}
      height={SAFE_ZONE.visualHeight}
      viewBox={`0 0 ${SAFE_ZONE.visualWidth} ${SAFE_ZONE.visualHeight}`}
      style={{
        position: "absolute",
        left: SAFE_ZONE.left,
        top: SAFE_ZONE.visualTop,
        overflow: "visible",
        opacity,
      }}
    >
      {children}
    </svg>
  );
};
