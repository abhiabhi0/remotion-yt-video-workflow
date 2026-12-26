import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CLAMP, COLORS, DEVANAGARI_FONT_FAMILY, SAFE_ZONE } from "./constants";

export interface SceneComponentProps {
  readonly durationInFrames: number;
  readonly sceneStartSec: number;
}

/**
 * Computes deterministic global audio time (in seconds) inside a Series.Sequence,
 * accounting for the composition's visual lead offset.
 */
export const useAudioSync = (sceneStartSec: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = sceneStartSec + frame / fps;

  const progressBetween = (
    startSec: number,
    endSec: number,
    easing: (t: number) => number = Easing.inOut(Easing.cubic),
  ) =>
    interpolate(timeSec, [startSec, Math.max(startSec + 0.001, endSec)], [0, 1], {
      ...CLAMP,
      easing,
    });

  return { frame, fps, timeSec, progressBetween };
};

/**
 * Smooth sine-eased scene opacity envelope for gentle transitions.
 */
export const useSceneEnvelope = (
  durationInFrames: number,
  fadeInFrames = 8,
  fadeOutFrames = 8,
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
 * Single-intent 2D camera transform (push, pull, or subtle drift).
 */
export const CameraStage: React.FC<{
  readonly durationInFrames: number;
  readonly startScale?: number;
  readonly endScale?: number;
  readonly startX?: number;
  readonly endX?: number;
  readonly startY?: number;
  readonly endY?: number;
  readonly origin?: string;
  readonly children: React.ReactNode;
}> = ({
  durationInFrames,
  startScale = 1,
  endScale = 1.05,
  startX = 0,
  endX = 0,
  startY = 0,
  endY = 0,
  origin = "50% 42%",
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

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${x}px, ${y}px) scale(${scale})`,
        transformOrigin: origin,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * Unified world backdrop: deep espresso, temple charcoal, warm directional
 * oil-lamp glow, subtle volumetric light shaft, and delicate film grain.
 */
export const ChiaroscuroBackdrop: React.FC<{
  readonly lampOpacity?: number;
  readonly lampX?: string;
  readonly lampY?: string;
  readonly beamOpacity?: number;
  readonly darkness?: number;
  readonly grainOpacity?: number;
}> = ({
  lampOpacity = 0.36,
  lampX = "50%",
  lampY = "36%",
  beamOpacity = 0.14,
  darkness = 0.78,
  grainOpacity = 0.04,
}) => {
  const frame = useCurrentFrame();
  const breath = 0.94 + 0.06 * Math.sin(frame * 0.055);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.espressoVoid,
        overflow: "hidden",
      }}
    >
      {/* Warm temple charcoal core wash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 80% 55% at ${lampX} ${lampY}, ${COLORS.charcoal} 0%, ${COLORS.espresso} 58%, ${COLORS.espressoVoid} 100%)`,
        }}
      />

      {/* Directional warm amber oil-lamp pool */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at ${lampX} ${lampY}, rgba(214, 155, 84, ${lampOpacity * breath}) 0%, rgba(198, 161, 91, ${lampOpacity * 0.42 * breath}) 28%, rgba(146, 91, 57, ${lampOpacity * 0.14}) 54%, transparent 76%)`,
          pointerEvents: "none",
        }}
      />

      {/* Soft diagonal volumetric temple beam */}
      {beamOpacity > 0.005 ? (
        <div
          style={{
            position: "absolute",
            left: "8%",
            top: "-10%",
            width: "84%",
            height: "92%",
            background: `linear-gradient(156deg, rgba(232, 215, 181, ${beamOpacity}) 0%, rgba(214, 155, 84, ${beamOpacity * 0.55}) 34%, transparent 72%)`,
            transform: "skewX(-12deg)",
            filter: "blur(24px)",
            pointerEvents: "none",
          }}
        />
      ) : null}

      {/* Chiaroscuro edge vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 47% 40%, transparent 32%, rgba(14, 9, 7, ${darkness}) 100%)`,
          pointerEvents: "none",
        }}
      />

      {/* Subtle archival film grain */}
      {grainOpacity > 0.005 ? (
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{
            position: "absolute",
            inset: 0,
            opacity: grainOpacity,
            mixBlendMode: "overlay",
            pointerEvents: "none",
          }}
        >
          <filter id="cinema-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves={2}
              seed={Math.floor(frame / 2) % 24}
              stitchTiles="stitch"
            />
          </filter>
          <rect width="1080" height="1920" filter="url(#cinema-grain)" />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

/**
 * Warm chiaroscuro-graded photograph layer with Ken Burns motion.
 */
export const GradedPhotoLayer: React.FC<{
  readonly src: string;
  readonly durationInFrames: number;
  readonly opacity?: number;
  readonly startScale?: number;
  readonly endScale?: number;
  readonly startX?: number;
  readonly endX?: number;
  readonly objectPosition?: string;
  readonly brightness?: number;
}> = ({
  src,
  durationInFrames,
  opacity = 0.68,
  startScale = 1.04,
  endScale = 1.12,
  startX = 0,
  endX = 0,
  objectPosition = "50% 42%",
  brightness = 0.68,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.sin),
  });
  const scale = interpolate(t, [0, 1], [startScale, endScale], CLAMP);
  const x = interpolate(t, [0, 1], [startX, endX], CLAMP);

  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden", pointerEvents: "none" }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          transform: `translateX(${x}px) scale(${scale})`,
          transformOrigin: objectPosition,
          filter: `sepia(0.28) contrast(1.08) saturate(0.84) brightness(${brightness})`,
        }}
      />
      {/* Bottom espresso gradient to keep caption zone clean */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(23,16,13,0.48) 0%, rgba(23,16,13,0.14) 36%, rgba(23,16,13,0.74) 72%, rgba(23,16,13,0.95) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Screened silent video texture (e.g., incense smoke or candle flame).
 */
export const AtmosphericVideoLayer: React.FC<{
  readonly src: string;
  readonly opacity?: number;
  readonly scale?: number;
  readonly blendMode?: React.CSSProperties["mixBlendMode"];
}> = ({ src, opacity = 0.24, scale = 1.1, blendMode = "screen" }) => {
  return (
    <AbsoluteFill
      style={{
        opacity,
        mixBlendMode: blendMode,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <OffthreadVideo
        src={staticFile(src)}
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale})`,
          filter: "sepia(0.6) hue-rotate(-14deg) saturate(1.25) contrast(1.15)",
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Primary SVG visual stage inside YouTube Shorts safe zone:
 * x: [80, 930] (width 850), y: [180, 1100] (height 920, strictly above Y=1120 captions).
 * Local coordinate space is 850x920 with center at (425, 460).
 */
export const SafeVisualStage: React.FC<{
  readonly children: React.ReactNode;
  readonly opacity?: number;
}> = ({ children, opacity = 1 }) => {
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
        pointerEvents: "none",
      }}
    >
      {children}
    </svg>
  );
};

/**
 * Layered carved Indian sandstone temple arch framing inside SafeVisualStage.
 * Uses delicate architectural linework and soft outer vignette fade so it
 * blends seamlessly over temple photography without rectangular box edges.
 */
export const SandstoneArchFrame: React.FC<{
  readonly opacity?: number;
  readonly spread?: number;
}> = ({ opacity = 0.72, spread = 0 }) => {
  return (
    <g opacity={opacity}>
      <defs>
        <linearGradient id="arch-stone-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#120C0A" stopOpacity={0.78} />
          <stop offset="65%" stopColor="#120C0A" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#120C0A" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Left carved arch & pillar linework bleeding smoothly past stage edge */}
      <g transform={`translate(${-spread}, 0)`}>
        <path
          d="M -180 960 L -180 -180 L 245 -180 L 210 120 Q 142 212 164 292 Q 108 352 132 452 L 132 920 Z"
          fill="url(#arch-stone-fade)"
        />
        <path
          d="M 210 120 Q 142 212 164 292 Q 108 352 132 452 L 132 820"
          fill="none"
          stroke={COLORS.sandstone}
          strokeOpacity={0.42}
          strokeWidth={1.6}
        />
        <path
          d="M 118 220 L 118 790"
          stroke={COLORS.gold}
          strokeOpacity={0.22}
          strokeWidth={1}
        />
      </g>

      {/* Right carved arch & pillar linework bleeding smoothly past stage edge */}
      <g transform={`translate(${spread}, 0)`}>
        <path
          d="M 1030 960 L 1030 -180 L 605 -180 L 640 120 Q 708 212 686 292 Q 742 352 718 452 L 718 920 Z"
          fill="url(#arch-stone-fade)"
        />
        <path
          d="M 640 120 Q 708 212 686 292 Q 742 352 718 452 L 718 820"
          fill="none"
          stroke={COLORS.sandstone}
          strokeOpacity={0.42}
          strokeWidth={1.6}
        />
        <path
          d="M 732 220 L 732 790"
          stroke={COLORS.gold}
          strokeOpacity={0.22}
          strokeWidth={1}
        />
      </g>

      {/* Cusped Indian temple arch crown */}
      <path
        d="M 120 132 Q 245 118 320 56 Q 378 14 425 12 Q 472 14 530 56 Q 605 118 730 132"
        fill="none"
        stroke={COLORS.gold}
        strokeOpacity={0.34}
        strokeWidth={1.4}
      />
    </g>
  );
};

/**
 * Sculptural Indian meditating silhouette in padmasana with natural human
 * shoulder/knee proportions and subtle chiaroscuro rim lighting.
 */
export const MeditatingSilhouette: React.FC<{
  readonly cx?: number;
  readonly cy?: number;
  readonly scale?: number;
  readonly opacity?: number;
  readonly rimOpacity?: number;
  readonly variant?: "seeker" | "resisting" | "shiva";
  readonly pushEffort?: number;
}> = ({
  cx = 425,
  cy = 520,
  scale = 1,
  opacity = 1,
  rimOpacity = 0.72,
  variant = "seeker",
  pushEffort = 0,
}) => {
  const frame = useCurrentFrame();
  const breath = 1 + 0.007 * Math.sin(frame * 0.06);
  const armPush = interpolate(pushEffort, [0, 1], [0, 26], CLAMP);

  return (
    <g
      transform={`translate(${cx}, ${cy}) scale(${scale * breath})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id="meditator-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={COLORS.amber} stopOpacity={0.18 * rimOpacity} />
          <stop offset="55%" stopColor={COLORS.gold} stopOpacity={0.07 * rimOpacity} />
          <stop offset="100%" stopColor={COLORS.amber} stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Soft diffused antique-gold rim aura behind head and shoulders */}
      <circle cx={0} cy={-44} r={148} fill="url(#meditator-aura)" />

      {/* Ground meditation asana shadow */}
      <ellipse
        cx={0}
        cy={136}
        rx={144}
        ry={18}
        fill="#0D0806"
        stroke={COLORS.copper}
        strokeOpacity={0.28}
        strokeWidth={1.1}
      />

      {/* Seated padmasana silhouette with relaxed human shoulders & folded knees */}
      <path
        d={
          "M -126 124 " +
          "C -122 86, -84 68, -46 58 " +
          "C -58 26, -64 -26, -54 -56 " +
          "C -46 -74, -22 -80, -14 -88 " +
          "L -13 -96 " +
          "L 13 -96 " +
          "L 14 -88 " +
          "C 22 -80, 46 -74, 54 -56 " +
          "C 64 -26, 58 26, 46 58 " +
          "C 84 68, 122 86, 126 124 " +
          "C 88 138, -88 138, -126 124 Z"
        }
        fill="#120C0A"
        stroke={COLORS.gold}
        strokeOpacity={rimOpacity}
        strokeWidth={1.8}
      />

      {/* Subtle folded-arm / dhyana-mudra contour */}
      <path
        d="M -42 -28 C -36 18, -18 46, 0 50 C 18 46, 36 18, 42 -28"
        fill="none"
        stroke={COLORS.sandstone}
        strokeOpacity={rimOpacity * 0.42}
        strokeWidth={1.3}
      />
      <path
        d="M -78 96 Q 0 72 78 96"
        fill="none"
        stroke={COLORS.sandstone}
        strokeOpacity={rimOpacity * 0.34}
        strokeWidth={1.2}
      />

      {/* Head & serene hair/jata */}
      <ellipse
        cx={0}
        cy={-118}
        rx={25}
        ry={28}
        fill="#120C0A"
        stroke={COLORS.amber}
        strokeOpacity={rimOpacity * 0.9}
        strokeWidth={1.6}
      />
      {variant === "shiva" ? (
        <g>
          {/* Jata topknot */}
          <path
            d="M -16 -140 C -19 -168, 19 -168, 16 -140 C 7 -147, -7 -147, -16 -140 Z"
            fill="#120C0A"
            stroke={COLORS.gold}
            strokeOpacity={rimOpacity * 0.95}
            strokeWidth={1.4}
          />
          {/* Subtle antique-gold crescent moon motif */}
          <path
            d="M 14 -158 A 12 12 0 1 0 27 -145 A 9 9 0 1 1 14 -158 Z"
            fill={COLORS.parchment}
            fillOpacity={0.85 * rimOpacity}
          />
          {/* Quiet third-eye bindu */}
          <circle
            cx={0}
            cy={-122}
            r={2.3}
            fill={COLORS.amber}
            fillOpacity={0.85 * rimOpacity}
          />
        </g>
      ) : (
        <circle
          cx={0}
          cy={-148}
          r={10}
          fill="#120C0A"
          stroke={COLORS.gold}
          strokeOpacity={rimOpacity * 0.72}
          strokeWidth={1.2}
        />
      )}

      {/* Outstretched pushing arms when resisting thoughts (Scene B) */}
      {variant === "resisting" ? (
        <g>
          <path
            d={`M -52 -46 Q ${-92 - armPush} -56, ${-124 - armPush} -70`}
            fill="none"
            stroke={COLORS.amber}
            strokeOpacity={rimOpacity}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <path
            d={`M 52 -46 Q ${92 + armPush} -56, ${124 + armPush} -70`}
            fill="none"
            stroke={COLORS.amber}
            strokeOpacity={rimOpacity}
            strokeWidth={4}
            strokeLinecap="round"
          />
        </g>
      ) : null}
    </g>
  );
};

/**
 * Calligraphic luminous ink/smoke thought ribbon (recurring metaphor).
 * Never a cartoon speech bubble — sculpted bezier wave with soft glow.
 */
export const ThoughtRibbon: React.FC<{
  readonly d: string;
  readonly strokeWidth?: number;
  readonly color?: string;
  readonly glowColor?: string;
  readonly opacity?: number;
  readonly dashArray?: string;
  readonly dashOffset?: number;
}> = ({
  d,
  strokeWidth = 3,
  color = COLORS.amber,
  glowColor = COLORS.copper,
  opacity = 0.8,
  dashArray,
  dashOffset = 0,
}) => {
  if (opacity <= 0.005) return null;
  return (
    <g opacity={opacity}>
      <path
        d={d}
        fill="none"
        stroke={glowColor}
        strokeWidth={strokeWidth * 3.4}
        strokeLinecap="round"
        strokeOpacity={0.28}
        strokeDasharray={dashArray}
        strokeDashoffset={dashOffset}
      />
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashArray}
        strokeDashoffset={dashOffset}
      />
    </g>
  );
};

/**
 * Hand-crafted antique bronze earthen diya with subtle deterministic flicker.
 */
export const DiyaLamp: React.FC<{
  readonly cx?: number;
  readonly cy?: number;
  readonly scale?: number;
  readonly opacity?: number;
}> = ({ cx = 425, cy = 720, scale = 1, opacity = 1 }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame * 0.14) * 2.2 + Math.cos(frame * 0.23) * 1.1;
  const glowScale = 0.94 + 0.08 * Math.sin(frame * 0.11);

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`} opacity={opacity}>
      <defs>
        <radialGradient id="diya-soft-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={COLORS.ivory} stopOpacity={0.35} />
          <stop offset="32%" stopColor={COLORS.amber} stopOpacity={0.22} />
          <stop offset="68%" stopColor={COLORS.copper} stopOpacity={0.08} />
          <stop offset="100%" stopColor={COLORS.amber} stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* Smooth gradient oil-lamp halo (zero hard circle edges) */}
      <circle
        cx={0}
        cy={-26}
        r={96 * glowScale}
        fill="url(#diya-soft-halo)"
      />
      {/* Flame outer */}
      <path
        d={`M 0 -6 C -16 -20, -11 -44, ${sway} -62 C 11 -44, 16 -20, 0 -6 Z`}
        fill={COLORS.amber}
      />
      {/* Flame bright core */}
      <path
        d={`M 0 -10 C -7 -20, -4 -34, ${sway * 0.6} -45 C 4 -34, 7 -20, 0 -10 Z`}
        fill={COLORS.ivory}
      />
      {/* Brass/copper bowl */}
      <path
        d="M -38 -6 Q 0 6, 38 -6 Q 28 22, 0 24 Q -28 22, -38 -6 Z"
        fill={COLORS.copper}
        stroke={COLORS.gold}
        strokeWidth={1.4}
      />
      <path
        d="M -18 24 L 18 24 L 24 32 L -24 32 Z"
        fill="#5D3822"
        stroke={COLORS.gold}
        strokeWidth={1}
      />
    </g>
  );
};

/**
 * Deterministic subtle golden ember motes (used sparingly, never noisy sparkles).
 */
export const SubtleEmberMotes: React.FC<{
  readonly count?: number;
  readonly seed?: string;
  readonly opacity?: number;
  readonly cx?: number;
  readonly cy?: number;
  readonly spreadX?: number;
  readonly spreadY?: number;
}> = ({
  count = 12,
  seed = "ember",
  opacity = 0.45,
  cx = 425,
  cy = 460,
  spreadX = 320,
  spreadY = 300,
}) => {
  const frame = useCurrentFrame();
  const motes = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      x: cx + (random(`${seed}-x-${i}`) - 0.5) * 2 * spreadX,
      y: cy + (random(`${seed}-y-${i}`) - 0.5) * 2 * spreadY,
      r: 1.3 + random(`${seed}-r-${i}`) * 2.1,
      speed: 0.25 + random(`${seed}-s-${i}`) * 0.45,
      phase: random(`${seed}-p-${i}`) * Math.PI * 2,
      alpha: 0.25 + random(`${seed}-a-${i}`) * 0.5,
    }));
  }, [count, seed, cx, cy, spreadX, spreadY]);

  return (
    <g opacity={opacity}>
      {motes.map((m, i) => {
        const y = m.y - ((frame * m.speed) % 120);
        const x = m.x + Math.sin(frame * 0.03 + m.phase) * 10;
        const pulse = 0.5 + 0.5 * Math.sin(frame * 0.06 + m.phase);
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={m.r}
            fill={i % 2 === 0 ? COLORS.amber : COLORS.gold}
            fillOpacity={m.alpha * pulse}
          />
        );
      })}
    </g>
  );
};

/**
 * Clean Devanagari philosophical typography anchored inside SafeVisualStage.
 * Never a deck card or pinned corner chrome.
 */
export const PhilosophicalTitle: React.FC<{
  readonly text: string;
  readonly subtext?: string;
  readonly top?: number;
  readonly fontSize?: number;
  readonly color?: string;
  readonly opacity?: number;
  readonly translateY?: number;
  readonly scale?: number;
  readonly align?: "center" | "left" | "right";
}> = ({
  text,
  subtext,
  top = 240,
  fontSize = 54,
  color = COLORS.ivory,
  opacity = 1,
  translateY = 0,
  scale = 1,
  align = "center",
}) => {
  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: SAFE_ZONE.left + 20,
        width: SAFE_ZONE.visualWidth - 40,
        textAlign: align,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformOrigin: "center center",
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      <div
        style={{
          fontFamily: DEVANAGARI_FONT_FAMILY,
          fontSize,
          fontWeight: 700,
          lineHeight: 1.24,
          color,
          textShadow: `0 6px 28px rgba(10, 6, 5, 0.92), 0 0 24px rgba(214, 155, 84, 0.22)`,
          letterSpacing: "0.01em",
        }}
      >
        {text}
      </div>
      {subtext ? (
        <div
          style={{
            marginTop: 10,
            fontFamily: DEVANAGARI_FONT_FAMILY,
            fontSize: Math.round(fontSize * 0.48),
            fontWeight: 500,
            lineHeight: 1.35,
            color: COLORS.parchment,
            opacity: 0.86,
            textShadow: "0 4px 18px rgba(10, 6, 5, 0.9)",
          }}
        >
          {subtext}
        </div>
      ) : null}
    </div>
  );
};
