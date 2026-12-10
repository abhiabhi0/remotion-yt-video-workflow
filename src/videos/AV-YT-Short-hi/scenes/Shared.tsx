import React from "react";
import {
  AbsoluteFill,
  Easing,
  OffthreadVideo,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { CLAMP, COLORS, DEVANAGARI_FONT_FAMILY, SAFE_ZONE } from "./constants";

export interface SceneComponentProps {
  readonly durationInFrames?: number;
}

/**
 * Smooth sine-eased scene opacity envelope for calm documentary pacing.
 */
export const useSceneEnvelope = (
  durationInFrames: number,
  fadeInFrames = 9,
  fadeOutFrames = 9,
): number => {
  const frame = useCurrentFrame();
  const fadeOutStart = Math.max(
    fadeInFrames + 1,
    durationInFrames - fadeOutFrames,
  );
  const fadeIn =
    fadeInFrames > 0
      ? interpolate(frame, [0, fadeInFrames], [0, 1], {
          ...CLAMP,
          easing: Easing.out(Easing.sin),
        })
      : 1;
  const fadeOut =
    fadeOutFrames > 0
      ? interpolate(frame, [fadeOutStart, durationInFrames], [1, 0], {
          ...CLAMP,
          easing: Easing.in(Easing.sin),
        })
      : 1;
  return fadeIn * fadeOut;
};

/**
 * Reusable 2.5D camera rig for slow push-ins, pull-backs, pans, and subtle rotation.
 */
export interface CameraRigProps {
  readonly durationInFrames: number;
  readonly startScale?: number;
  readonly endScale?: number;
  readonly startX?: number;
  readonly endX?: number;
  readonly startY?: number;
  readonly endY?: number;
  readonly startRotate?: number;
  readonly endRotate?: number;
  readonly children: React.ReactNode;
}

export const CameraRig: React.FC<CameraRigProps> = ({
  durationInFrames,
  startScale = 1,
  endScale = 1.06,
  startX = 0,
  endX = 0,
  startY = 0,
  endY = 0,
  startRotate = 0,
  endRotate = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.sin),
  });

  const scale = interpolate(t, [0, 1], [startScale, endScale], CLAMP);
  const x = interpolate(t, [0, 1], [startX, endX], CLAMP);
  const y = interpolate(t, [0, 1], [startY, endY], CLAMP);
  const rot = interpolate(t, [0, 1], [startRotate, endRotate], CLAMP);

  return (
    <g
      transform={`translate(${425 + x}, ${440 + y}) scale(${scale}) rotate(${rot}) translate(-425, -440)`}
    >
      {children}
    </g>
  );
};

/**
 * Subtle Pahari/Rajasthani miniature manuscript backdrop with midnight indigo gradient,
 * warm directional glow, delicate antique-gold border arch, and soft vignette.
 */
export interface CosmicBackgroundProps {
  readonly intensity?: number;
  readonly ringOpacity?: number;
  readonly seedOffset?: number;
  readonly showManuscriptFrame?: boolean;
  readonly warmWashOpacity?: number;
}

export const CosmicBackground: React.FC<CosmicBackgroundProps> = ({
  intensity = 1,
  ringOpacity = 0.14,
  seedOffset = 0,
  showManuscriptFrame = true,
  warmWashOpacity = 0.12,
}) => {
  const frame = useCurrentFrame();
  const slowRotate = interpolate(frame, [0, 900], [0, 16], CLAMP);
  const counterRotate = interpolate(frame, [0, 900], [0, -11], CLAMP);
  const pulse = 0.94 + 0.06 * Math.sin((frame + seedOffset * 19) * 0.045);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.backgroundDeep,
        overflow: "hidden",
      }}
    >
      {/* Midnight indigo to deep muted blue atmospheric gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at ${SAFE_ZONE.visualCenterX}px ${SAFE_ZONE.visualCenterY}px, ${COLORS.indigoHalo} 0%, ${COLORS.backgroundMid} 24%, ${COLORS.background} 58%, ${COLORS.backgroundDeep} 100%)`,
          opacity: intensity * pulse,
        }}
      />

      {/* Warm golden directional light from upper-left */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 22% 18%, rgba(216, 184, 121, ${warmWashOpacity}) 0%, rgba(183, 123, 54, ${warmWashOpacity * 0.35}) 35%, transparent 65%)`,
          pointerEvents: "none",
        }}
      />

      {/* Subtle sacred orbital geometry + Pahari manuscript border */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
        }}
      >
        <g opacity={ringOpacity}>
          <g
            transform={`translate(${SAFE_ZONE.visualCenterX}, ${SAFE_ZONE.visualCenterY}) rotate(${slowRotate})`}
          >
            <circle
              cx={0}
              cy={0}
              r={340}
              fill="none"
              stroke={COLORS.gold}
              strokeWidth={1}
              strokeDasharray="4 14"
            />
            <circle
              cx={0}
              cy={0}
              r={250}
              fill="none"
              stroke={COLORS.saffron}
              strokeWidth={0.8}
              strokeOpacity={0.65}
            />
          </g>
          <g
            transform={`translate(${SAFE_ZONE.visualCenterX}, ${SAFE_ZONE.visualCenterY}) rotate(${counterRotate})`}
          >
            <circle
              cx={0}
              cy={0}
              r={405}
              fill="none"
              stroke={COLORS.gold}
              strokeWidth={0.8}
              strokeDasharray="2 20"
              strokeOpacity={0.5}
            />
          </g>
        </g>

        {showManuscriptFrame ? (
          <g opacity={0.28}>
            {/* Outer antique-gold miniature border */}
            <rect
              x={52}
              y={140}
              width={912}
              height={1480}
              rx={18}
              fill="none"
              stroke={COLORS.gold}
              strokeWidth={1.2}
            />
            <rect
              x={62}
              y={150}
              width={892}
              height={1460}
              rx={14}
              fill="none"
              stroke={COLORS.saffron}
              strokeWidth={0.6}
              strokeDasharray="3 8"
            />
            {/* Corner lotus accents */}
            {[
              [62, 150],
              [954, 150],
              [62, 1610],
              [954, 1610],
            ].map(([cx, cy], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={4}
                fill={COLORS.saffron}
                fillOpacity={0.7}
              />
            ))}
          </g>
        ) : null}
      </svg>

      {/* Restrained vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 48% 42%, rgba(17, 28, 53, 0) 40%, rgba(9, 15, 29, 0.78) 100%)",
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
  count = 28,
  seedPrefix = "dust",
  mode = "float",
  convergeProgress = 0,
  targetX = SAFE_ZONE.visualCenterX,
  targetY = SAFE_ZONE.visualCenterY,
  opacity = 0.72,
}) => {
  const frame = useCurrentFrame();

  const particles = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const baseX =
        SAFE_ZONE.left + random(`${seedPrefix}-x-${i}`) * SAFE_ZONE.visualWidth;
      const baseY =
        SAFE_ZONE.visualTop +
        random(`${seedPrefix}-y-${i}`) * (SAFE_ZONE.visualHeight + 100);
      const radius = 1.2 + random(`${seedPrefix}-r-${i}`) * 2.4;
      const speedY = 0.22 + random(`${seedPrefix}-sy-${i}`) * 0.55;
      const swayAmp = 5 + random(`${seedPrefix}-sa-${i}`) * 14;
      const swayFreq = 0.02 + random(`${seedPrefix}-sf-${i}`) * 0.03;
      const phase = random(`${seedPrefix}-ph-${i}`) * Math.PI * 2;
      const isSaffron = random(`${seedPrefix}-col-${i}`) > 0.55;
      const baseAlpha = 0.2 + random(`${seedPrefix}-al-${i}`) * 0.55;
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
        const floatY = p.baseY - (frame * p.speedY) % (SAFE_ZONE.visualHeight + 100);

        const x =
          mode === "inward"
            ? interpolate(convergeProgress, [0, 1], [floatX, targetX], CLAMP)
            : floatX;
        const y =
          mode === "inward"
            ? interpolate(convergeProgress, [0, 1], [floatY, targetY], CLAMP)
            : floatY;

        const twinkle = 0.5 + 0.5 * Math.sin(frame * 0.07 + p.phase);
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
            fill={p.isSaffron ? COLORS.saffron : COLORS.gold}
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
  size = 540,
  tone = "blended",
  opacity = 0.7,
  pulseSpeed = 0.05,
}) => {
  const frame = useCurrentFrame();
  const scale = 0.96 + 0.04 * Math.sin(frame * pulseSpeed);

  const gradient =
    tone === "saffron"
      ? `radial-gradient(circle, ${COLORS.saffronGlow} 0%, ${COLORS.saffronGlowSoft} 40%, rgba(17, 28, 53, 0) 74%)`
      : tone === "gold"
        ? `radial-gradient(circle, ${COLORS.goldGlow} 0%, ${COLORS.goldGlowSoft} 42%, rgba(17, 28, 53, 0) 74%)`
        : `radial-gradient(circle, ${COLORS.saffronGlow} 0%, ${COLORS.goldGlow} 32%, ${COLORS.goldGlowSoft} 55%, rgba(17, 28, 53, 0) 76%)`;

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
  readonly label: string;
  readonly sublabel?: string;
  readonly opacity?: number;
}

/**
 * Pahari-style antique-gold manuscript cartouche at the top of the safe visual stage.
 */
export const TopTitleBadge: React.FC<TopTitleBadgeProps> = ({
  label,
  sublabel,
  opacity = 0.94,
}) => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 8], [0, 1], CLAMP);

  return (
    <div
      style={{
        position: "absolute",
        top: SAFE_ZONE.top + 8,
        left: SAFE_ZONE.left,
        width: SAFE_ZONE.visualWidth,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        pointerEvents: "none",
        opacity: opacity * fade,
        zIndex: 20,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "8px 24px",
          borderRadius: 999,
          border: `1px solid ${COLORS.borderGold}`,
          backgroundColor: "rgba(9, 15, 29, 0.68)",
          boxShadow: "0 6px 20px rgba(9, 15, 29, 0.55)",
          color: COLORS.saffron,
          fontFamily: DEVANAGARI_FONT_FAMILY,
          fontSize: 24,
          fontWeight: 600,
          letterSpacing: "0.02em",
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: COLORS.saffron,
            boxShadow: `0 0 8px ${COLORS.saffron}`,
          }}
        />
        <span>{label}</span>
      </div>
      {sublabel ? (
        <div
          style={{
            fontFamily: DEVANAGARI_FONT_FAMILY,
            fontSize: 20,
            fontWeight: 600,
            color: COLORS.parchment,
            opacity: 0.82,
          }}
        >
          {sublabel}
        </div>
      ) : null}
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
          strokeOpacity={0.32}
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
 * Primary SVG visual stage inside YouTube Shorts safe area:
 * x: [80, 930] (width 850, right margin 150px), y: [220, 1100] (above Y=1120 caption zone).
 * Local coordinate space is 850x880 with center at (425, 440).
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

/**
 * Reusable Pahari-miniature inspired Maharshi Vasishtha character.
 * Consistent design across Scene 04 and any subsequent reference.
 */
export const VasishthaCharacter: React.FC<{
  readonly x?: number;
  readonly y?: number;
  readonly scale?: number;
  readonly opacity?: number;
  readonly auraOpacity?: number;
}> = ({ x = 235, y = 520, scale = 1, opacity = 1, auraOpacity = 0.65 }) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      {/* Golden sage halo */}
      <circle
        cx={0}
        cy={-110}
        r={72}
        fill={COLORS.saffron}
        fillOpacity={0.14 * auraOpacity}
        stroke={COLORS.gold}
        strokeWidth={1.2}
        strokeOpacity={0.5 * auraOpacity}
      />
      <circle
        cx={0}
        cy={-110}
        r={58}
        fill="none"
        stroke={COLORS.saffron}
        strokeWidth={0.8}
        strokeDasharray="3 7"
        strokeOpacity={0.45 * auraOpacity}
      />

      {/* Kusha grass / deerskin seat */}
      <ellipse
        cx={0}
        cy={68}
        rx={98}
        ry={20}
        fill={COLORS.earth}
        stroke={COLORS.gold}
        strokeWidth={1.5}
      />

      {/* Saffron-ochre dhoti & seated legs in padmasana */}
      <path
        d="M -76 58 C -60 22, -26 12, 0 18 C 26 12, 60 22, 76 58 C 60 72, -60 72, -76 58 Z"
        fill={COLORS.gold}
        stroke={COLORS.saffron}
        strokeWidth={1.5}
      />
      {/* Torso & warm parchment/saffron uttariya shawl */}
      <path
        d="M -38 22 C -38 -30, -28 -68, 0 -72 C 28 -68, 38 -30, 38 22 Z"
        fill={COLORS.parchment}
        fillOpacity={0.92}
        stroke={COLORS.gold}
        strokeWidth={1.5}
      />
      <path
        d="M -36 -58 C -10 -34, 16 -6, 38 14 L 34 26 C 4 8, -20 -18, -38 -42 Z"
        fill={COLORS.gold}
        fillOpacity={0.88}
      />

      {/* Rudraksha mala */}
      <path
        d="M -16 -66 Q 0 -30, 16 -66"
        fill="none"
        stroke={COLORS.earth}
        strokeWidth={2.5}
        strokeDasharray="2 4"
      />

      {/* Teaching right arm & chinmudra hand */}
      <path
        d="M 24 -48 C 52 -42, 68 -52, 78 -68"
        fill="none"
        stroke={COLORS.parchment}
        strokeWidth={10}
        strokeLinecap="round"
      />
      <circle cx={81} cy={-71} r={7} fill={COLORS.parchment} />
      <circle
        cx={81}
        cy={-71}
        r={14}
        fill={COLORS.saffron}
        fillOpacity={0.28 * auraOpacity}
      />

      {/* Head, silver-white jata bun & flowing beard */}
      <circle cx={0} cy={-106} r={24} fill={COLORS.parchment} />
      {/* Jata (topknot) */}
      <path
        d="M -18 -118 C -20 -144, 20 -144, 18 -118 C 12 -128, -12 -128, -18 -118 Z"
        fill="#CBD5E1"
        stroke={COLORS.gold}
        strokeWidth={1}
      />
      <circle cx={0} cy={-136} r={10} fill="#E2E8F0" />
      {/* Silver beard */}
      <path
        d="M -14 -94 C -16 -68, -6 -52, 0 -48 C 6 -52, 16 -68, 14 -94 Z"
        fill="#E2E8F0"
      />
      {/* Tilak */}
      <line
        x1={4}
        y1={-114}
        x2={4}
        y2={-106}
        stroke={COLORS.gold}
        strokeWidth={2}
      />
    </g>
  );
};

/**
 * Reusable Pahari-miniature inspired Prince Rama character.
 * Consistent design across Scene 04 and any subsequent reference.
 */
export const RamaCharacter: React.FC<{
  readonly x?: number;
  readonly y?: number;
  readonly scale?: number;
  readonly opacity?: number;
}> = ({ x = 605, y = 535, scale = 1, opacity = 1 }) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      {/* Woven mat */}
      <ellipse
        cx={0}
        cy={62}
        rx={88}
        ry={18}
        fill={COLORS.backgroundMid}
        stroke={COLORS.gold}
        strokeWidth={1.4}
      />

      {/* Royal dhoti in warm parchment with antique-gold border */}
      <path
        d="M -68 54 C -52 20, -24 12, 0 16 C 24 12, 52 20, 68 54 C 52 66, -52 66, -68 54 Z"
        fill={COLORS.parchment}
        stroke={COLORS.gold}
        strokeWidth={1.6}
      />

      {/* Torso in deep muted indigo-blue & golden angavastram */}
      <path
        d="M -32 20 C -32 -28, -24 -62, 0 -66 C 24 -62, 32 -28, 32 20 Z"
        fill={COLORS.backgroundMid}
        stroke={COLORS.gold}
        strokeWidth={1.4}
      />
      <path
        d="M 28 -52 C 6 -30, -14 -6, -30 14 L -26 24 C -2 6, 18 -18, 32 -38 Z"
        fill={COLORS.saffron}
        fillOpacity={0.85}
      />

      {/* Attentive Anjali (folded hands) */}
      <path
        d="M -22 -28 C -36 -32, -46 -44, -44 -58 C -34 -52, -26 -42, -18 -32 Z"
        fill={COLORS.parchment}
        stroke={COLORS.gold}
        strokeWidth={1}
      />

      {/* Head & Royal Mukut (antique-gold crown) */}
      <circle cx={0} cy={-98} r={21} fill="#8DA4C2" />
      <path
        d="M -18 -112 L -12 -140 L 0 -148 L 12 -140 L 18 -112 Z"
        fill={COLORS.gold}
        stroke={COLORS.saffron}
        strokeWidth={1.2}
      />
      <circle cx={0} cy={-126} r={3.5} fill={COLORS.text} />

      {/* Bow resting respectfully behind */}
      <path
        d="M 48 48 C 72 8, 72 -48, 48 -88"
        fill="none"
        stroke={COLORS.gold}
        strokeWidth={2.5}
      />
      <line
        x1={48}
        y1={48}
        x2={48}
        y2={-88}
        stroke={COLORS.parchment}
        strokeWidth={0.9}
        strokeOpacity={0.6}
      />
    </g>
  );
};

/**
 * Reusable Sacred Geometry Lotus-Yantra motif (Scene 01, 10, 14).
 */
export const SacredGeometryMotif: React.FC<{
  readonly cx?: number;
  readonly cy?: number;
  readonly radius?: number;
  readonly rotation?: number;
  readonly opacity?: number;
}> = ({
  cx = 425,
  cy = 440,
  radius = 170,
  rotation = 0,
  opacity = 1,
}) => {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <g
      transform={`translate(${cx}, ${cy}) rotate(${rotation})`}
      opacity={opacity}
    >
      <circle
        cx={0}
        cy={0}
        r={radius}
        fill="none"
        stroke={COLORS.gold}
        strokeWidth={1.6}
      />
      <circle
        cx={0}
        cy={0}
        r={radius * 0.86}
        fill="none"
        stroke={COLORS.saffron}
        strokeWidth={1}
        strokeDasharray="4 8"
      />
      {petals.map((deg) => (
        <path
          key={`outer-${deg}`}
          d={`M 0 ${-radius * 0.48} C ${-radius * 0.12} ${-radius * 0.68}, ${-radius * 0.1} ${-radius * 0.84}, 0 ${-radius * 0.94} C ${radius * 0.1} ${-radius * 0.84}, ${radius * 0.12} ${-radius * 0.68}, 0 ${-radius * 0.48} Z`}
          fill={COLORS.gold}
          fillOpacity={0.14}
          stroke={COLORS.saffron}
          strokeWidth={1.1}
          transform={`rotate(${deg})`}
        />
      ))}
      {innerPetals.map((deg) => (
        <path
          key={`inner-${deg}`}
          d={`M 0 ${-radius * 0.22} C ${-radius * 0.08} ${-radius * 0.36}, ${-radius * 0.07} ${-radius * 0.46}, 0 ${-radius * 0.54} C ${radius * 0.07} ${-radius * 0.46}, ${radius * 0.08} ${-radius * 0.36}, 0 ${-radius * 0.22} Z`}
          fill={COLORS.saffron}
          fillOpacity={0.2}
          stroke={COLORS.gold}
          strokeWidth={1}
          transform={`rotate(${deg})`}
        />
      ))}
      {/* Interlocking upward & downward triangles */}
      <polygon
        points={`0,${-radius * 0.36} ${radius * 0.31},${radius * 0.18} ${-radius * 0.31},${radius * 0.18}`}
        fill="none"
        stroke={COLORS.saffron}
        strokeWidth={1.4}
      />
      <polygon
        points={`0,${radius * 0.36} ${radius * 0.31},${-radius * 0.18} ${-radius * 0.31},${-radius * 0.18}`}
        fill="none"
        stroke={COLORS.gold}
        strokeWidth={1.4}
      />
      <circle cx={0} cy={0} r={5.5} fill={COLORS.saffron} />
    </g>
  );
};

export interface CinematicBrollLayerProps {
  readonly src: string;
  readonly durationInFrames: number;
  readonly startScale?: number;
  readonly endScale?: number;
  readonly startX?: number;
  readonly endX?: number;
  readonly particlesCount?: number;
  readonly particlesOpacity?: number;
  readonly seedPrefix?: string;
}

/**
 * Full-bleed 9:16 stock B-roll video layer with smooth Ken Burns motion,
 * unified Midnight-Indigo & Antique-Gold color grading, bottom-heavy
 * vignette for caption legibility, and subtle golden dust motes.
 */
export const CinematicBrollLayer: React.FC<CinematicBrollLayerProps> = ({
  src,
  durationInFrames,
  startScale = 1.02,
  endScale = 1.09,
  startX = 0,
  endX = 0,
  particlesCount = 16,
  particlesOpacity = 0.45,
  seedPrefix = "broll-dust",
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.sin),
  });

  const scale = interpolate(progress, [0, 1], [startScale, endScale], CLAMP);
  const translateX = interpolate(progress, [0, 1], [startX, endX], CLAMP);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.backgroundDeep, overflow: "hidden" }}>
      {/* Ken Burns motion container */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translateX(${translateX}px)`,
          transformOrigin: "center center",
        }}
      >
        <OffthreadVideo
          src={staticFile(src)}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "contrast(1.08) saturate(0.88) brightness(0.76)",
          }}
        />
      </AbsoluteFill>

      {/* Subtle antique-gold warm atmospheric glaze */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 30% 24%, rgba(183, 123, 54, 0.16) 0%, transparent 60%)",
          mixBlendMode: "screen",
          pointerEvents: "none",
        }}
      />

      {/* Midnight-indigo color grade + bottom-heavy vignette for caption readability */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(9,15,29,0.55) 0%, rgba(17,28,53,0.18) 38%, rgba(9,15,29,0.72) 78%, rgba(9,15,29,0.92) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle antique-gold manuscript hairline border */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <rect
          x={52}
          y={140}
          width={912}
          height={1480}
          rx={18}
          fill="none"
          stroke={COLORS.gold}
          strokeWidth={1}
          strokeOpacity={0.28}
        />
      </svg>

      {particlesCount > 0 ? (
        <GoldenDustParticles
          count={particlesCount}
          seedPrefix={seedPrefix}
          opacity={particlesOpacity}
        />
      ) : null}
    </AbsoluteFill>
  );
};
