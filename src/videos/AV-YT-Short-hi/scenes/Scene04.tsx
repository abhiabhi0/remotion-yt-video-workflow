import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CLAMP, COLORS, SAFE_ZONE } from "./constants";
import {
  AnimatedStrokePath,
  CosmicBackground,
  GoldenDustParticles,
  RadialAura,
  SafeVisualStage,
  TopTitleBadge,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";

const TREE_ECHO_PATHS: readonly string[] = [
  "M 430 715 L 430 330",
  "M 430 530 C 365 496, 304 460, 250 404",
  "M 430 530 C 495 496, 556 460, 610 404",
  "M 430 462 C 374 418, 334 362, 304 298",
  "M 430 462 C 486 418, 526 362, 556 298",
];

// Minimalist meditative silhouette in padmasana (centered around x=430, heart at y=535)
const MEDITATOR_HEAD =
  "M 430 288 C 464 288, 486 316, 486 350 C 486 384, 464 412, 430 412 C 396 412, 374 384, 374 350 C 374 316, 396 288, 430 288 Z";
const MEDITATOR_BODY =
  "M 430 426 C 476 428, 522 456, 540 508 L 570 612 C 580 644, 622 666, 658 696 C 684 718, 678 756, 636 764 L 224 764 C 182 756, 176 718, 202 696 C 238 666, 280 644, 290 612 L 320 508 C 338 456, 384 428, 430 426 Z";
const MEDITATOR_LAP_CURVE = "M 262 728 Q 430 680, 598 728";

// Single lotus petal centered vertically above origin (0, 0)
const LOTUS_PETAL_OUTER =
  "M 0 0 C -26 -42, -28 -118, 0 -174 C 28 -118, 26 -42, 0 0 Z";
const LOTUS_PETAL_INNER =
  "M 0 0 C -18 -28, -20 -78, 0 -116 C 20 -78, 18 -28, 0 0 Z";

export const Scene04: React.FC<SceneComponentProps> = ({
  durationInFrames = 120,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const envelope = useSceneEnvelope(durationInFrames, 8, 10);

  // Smooth transition from glowing tree echo into serene meditative silhouette
  const treeFadeOut = interpolate(frame, [0, 34], [0.75, 0], CLAMP);
  const treeScaleOut = interpolate(frame, [0, 34], [1, 0.9], CLAMP);

  const figureDraw = interpolate(frame, [8, 44], [0, 1], CLAMP);
  const figureFillOpacity = interpolate(frame, [26, 56], [0, 0.16], CLAMP);

  // Radiant golden lotus / mandala blooms outward from heart center (430, 535)
  const lotusBloom = spring({
    frame: Math.max(0, frame - 34),
    fps,
    config: { damping: 15, stiffness: 68, mass: 1.1 },
  });
  const mandalaRotate = interpolate(frame, [34, 120], [0, 26], CLAMP);
  const innerRotate = interpolate(frame, [34, 120], [0, -18], CLAMP);
  const heartRadiance = interpolate(frame, [30, 74, 118], [0, 0.95, 0.82], CLAMP);

  const outerAngles = Array.from({ length: 12 }, (_, i) => i * 30);
  const innerAngles = Array.from({ length: 8 }, (_, i) => i * 45 + 22.5);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CosmicBackground intensity={1} ringOpacity={0.14} seedOffset={4} />

      <RadialAura
        cx={SAFE_ZONE.visualCenterX}
        cy={SAFE_ZONE.visualTop + 535}
        size={interpolate(lotusBloom, [0, 1], [280, 680], CLAMP)}
        tone="blended"
        opacity={0.35 + heartRadiance * 0.5}
      />

      <GoldenDustParticles
        count={42}
        seedPrefix="s4-dust"
        opacity={0.82}
      />

      <TopTitleBadge label="भीतर प्रकट होता है" opacity={0.85} />

      <SafeVisualStage>
        <defs>
          <radialGradient id="s4-heart-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.text} stopOpacity={1} />
            <stop offset="30%" stopColor={COLORS.primary} stopOpacity={0.85} />
            <stop offset="68%" stopColor={COLORS.gold} stopOpacity={0.28} />
            <stop offset="100%" stopColor={COLORS.gold} stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* Fading echo of the glowing tree from Scene 3 */}
        {treeFadeOut > 0.001 ? (
          <g
            transform={`translate(430, 535) scale(${treeScaleOut}) translate(-430, -535)`}
            opacity={treeFadeOut}
          >
            {TREE_ECHO_PATHS.map((d, idx) => (
              <path
                key={idx}
                d={d}
                fill="none"
                stroke={COLORS.gold}
                strokeWidth={2.4}
                strokeLinecap="round"
              />
            ))}
          </g>
        ) : null}

        {/* Radiant golden lotus / mandala blooming from the heart center */}
        <g
          transform={`translate(430, 535) scale(${interpolate(
            lotusBloom,
            [0, 1],
            [0.08, 1.15],
            CLAMP
          )})`}
          opacity={heartRadiance}
        >
          {/* Outer sacred mandala ring */}
          <circle
            cx={0}
            cy={0}
            r={196}
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={1.2}
            strokeDasharray="5 12"
            strokeOpacity={0.55}
          />
          <circle
            cx={0}
            cy={0}
            r={148}
            fill="none"
            stroke={COLORS.primary}
            strokeWidth={1}
            strokeOpacity={0.42}
          />

          {/* 12 outer golden lotus petals */}
          <g transform={`rotate(${mandalaRotate})`}>
            {outerAngles.map((angle) => (
              <path
                key={`outer-${angle}`}
                d={LOTUS_PETAL_OUTER}
                transform={`rotate(${angle})`}
                fill={COLORS.gold}
                fillOpacity={0.12}
                stroke={COLORS.goldBright}
                strokeWidth={1.8}
                strokeOpacity={0.86}
              />
            ))}
          </g>

          {/* 8 inner saffron lotus petals */}
          <g transform={`rotate(${innerRotate})`}>
            {innerAngles.map((angle) => (
              <path
                key={`inner-${angle}`}
                d={LOTUS_PETAL_INNER}
                transform={`rotate(${angle})`}
                fill={COLORS.primary}
                fillOpacity={0.22}
                stroke={COLORS.primary}
                strokeWidth={1.8}
                strokeOpacity={0.92}
              />
            ))}
          </g>

          {/* Heart center core glow */}
          <circle cx={0} cy={0} r={54} fill="url(#s4-heart-grad)" />
          <circle cx={0} cy={0} r={9} fill={COLORS.text} fillOpacity={0.95} />
        </g>

        {/* Serene meditative silhouette drawn in luminous antique gold */}
        <g>
          <path
            d={MEDITATOR_BODY}
            fill={COLORS.gold}
            fillOpacity={figureFillOpacity}
          />
          <AnimatedStrokePath
            d={MEDITATOR_HEAD}
            length={400}
            progress={figureDraw}
            stroke={COLORS.goldBright}
            strokeWidth={3.2}
            glowColor={COLORS.gold}
            glowWidth={9}
          />
          <AnimatedStrokePath
            d={MEDITATOR_BODY}
            length={1460}
            progress={figureDraw}
            stroke={COLORS.goldBright}
            strokeWidth={3.4}
            glowColor={COLORS.primary}
            glowWidth={10}
          />
          <AnimatedStrokePath
            d={MEDITATOR_LAP_CURVE}
            length={360}
            progress={interpolate(frame, [24, 52], [0, 1], CLAMP)}
            stroke={COLORS.gold}
            strokeWidth={2}
            opacity={0.7}
          />
        </g>
      </SafeVisualStage>
    </AbsoluteFill>
  );
};
