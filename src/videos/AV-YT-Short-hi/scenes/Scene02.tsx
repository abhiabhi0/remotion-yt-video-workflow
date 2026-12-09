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

const GHOST_TRUNK = "M 430 470 L 430 330";
const GHOST_BRANCHES: readonly string[] = [
  "M 430 398 Q 375 372, 336 330",
  "M 430 398 Q 485 372, 524 330",
  "M 430 365 Q 388 334, 362 288",
  "M 430 365 Q 472 334, 498 288",
  "M 430 336 Q 412 296, 404 260",
  "M 430 336 Q 448 296, 456 260",
];
const GHOST_CANOPY =
  "M 310 342 C 282 295, 314 235, 368 230 C 392 192, 468 192, 492 230 C 546 235, 578 295, 550 342 C 534 374, 494 394, 430 394 C 366 394, 326 374, 310 342 Z";

const SEED_OUTLINE =
  "M 430 622 C 472 648, 488 708, 468 758 C 456 786, 444 800, 430 806 C 416 800, 404 786, 392 758 C 372 708, 388 648, 430 622 Z";
const SEED_INNER_VEIN = "M 430 644 C 438 692, 438 742, 430 788";

export const Scene02: React.FC<SceneComponentProps> = ({
  durationInFrames = 120,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const envelope = useSceneEnvelope(durationInFrames, 10, 10);

  // Luminous golden seed enters with calm spring weight
  const seedScale = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 85, mass: 1 },
  });
  const seedDraw = interpolate(frame, [0, 26], [0, 1], CLAMP);
  const seedPulse = 0.85 + 0.15 * Math.sin(frame * 0.1);

  // Ghost silhouette of tree hovers separately above, then gently fades out
  const ghostOpacity = interpolate(
    frame,
    [12, 34, 62, 108],
    [0, 0.56, 0.48, 0],
    CLAMP
  );
  const ghostFloatY = interpolate(frame, [12, 110], [8, -42], CLAMP);
  const ghostScale = interpolate(frame, [62, 110], [1, 1.08], CLAMP);

  // Subtle gap indicator line showing separation between external tree and seed
  const separationOpacity = interpolate(
    frame,
    [22, 42, 74, 96],
    [0, 0.35, 0.32, 0],
    CLAMP
  );

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CosmicBackground intensity={1} ringOpacity={0.12} seedOffset={2} />

      <RadialAura
        cx={SAFE_ZONE.visualCenterX}
        cy={SAFE_ZONE.visualTop + 715}
        size={440}
        tone="blended"
        opacity={0.58 * seedPulse}
      />

      <GoldenDustParticles
        count={32}
        seedPrefix="s2-dust"
        opacity={0.78}
      />

      <TopTitleBadge label="बीज और वृक्ष" opacity={0.85} />

      <SafeVisualStage>
        <defs>
          <radialGradient id="s2-seed-fill" cx="50%" cy="42%" r="58%">
            <stop offset="0%" stopColor={COLORS.primary} stopOpacity={0.72} />
            <stop offset="55%" stopColor={COLORS.gold} stopOpacity={0.38} />
            <stop offset="100%" stopColor={COLORS.background} stopOpacity={0.1} />
          </radialGradient>
          <linearGradient id="s2-ghost-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={COLORS.text} stopOpacity={0.7} />
            <stop offset="100%" stopColor={COLORS.gold} stopOpacity={0.15} />
          </linearGradient>
        </defs>

        {/* Faint ghost silhouette of an external tree hovering separately above */}
        <g
          transform={`translate(430, ${340 + ghostFloatY}) scale(${ghostScale}) translate(-430, -340)`}
          opacity={ghostOpacity}
        >
          <path
            d={GHOST_CANOPY}
            fill="url(#s2-ghost-grad)"
            fillOpacity={0.12}
            stroke={COLORS.text}
            strokeWidth={1.8}
            strokeDasharray="6 10"
            strokeOpacity={0.55}
          />
          <path
            d={GHOST_TRUNK}
            fill="none"
            stroke={COLORS.text}
            strokeWidth={2.2}
            strokeDasharray="5 8"
            strokeLinecap="round"
            strokeOpacity={0.55}
          />
          {GHOST_BRANCHES.map((branch, idx) => (
            <path
              key={idx}
              d={branch}
              fill="none"
              stroke={COLORS.text}
              strokeWidth={1.6}
              strokeDasharray="4 8"
              strokeLinecap="round"
              strokeOpacity={0.5}
            />
          ))}
        </g>

        {/* Delicate empty-space divider showing the tree does not descend from outside */}
        <g opacity={separationOpacity}>
          <line
            x1={320}
            y1={542}
            x2={540}
            y2={542}
            stroke={COLORS.muted}
            strokeWidth={1}
            strokeDasharray="3 12"
          />
        </g>

        {/* Luminous golden seed resting grounded at center */}
        <g
          transform={`translate(430, 715) scale(${interpolate(
            seedScale,
            [0, 1],
            [0.86, 1],
            CLAMP
          )}) translate(-430, -715)`}
        >
          {/* Sacred halo rings around the seed */}
          <circle
            cx={430}
            cy={718}
            r={126}
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={1}
            strokeOpacity={0.28 * seedPulse}
            strokeDasharray="4 10"
          />
          <circle
            cx={430}
            cy={718}
            r={104}
            fill="none"
            stroke={COLORS.primary}
            strokeWidth={1}
            strokeOpacity={0.2 * seedPulse}
          />

          {/* Warm luminous seed body */}
          <path
            d={SEED_OUTLINE}
            fill="url(#s2-seed-fill)"
            fillOpacity={interpolate(frame, [0, 30], [0, 1], CLAMP)}
          />
          <AnimatedStrokePath
            d={SEED_OUTLINE}
            length={520}
            progress={seedDraw}
            stroke={COLORS.goldBright}
            strokeWidth={3.4}
            glowColor={COLORS.primary}
            glowWidth={10}
          />
          <AnimatedStrokePath
            d={SEED_INNER_VEIN}
            length={160}
            progress={interpolate(frame, [14, 40], [0, 1], CLAMP)}
            stroke={COLORS.primary}
            strokeWidth={2}
            opacity={0.78}
          />

          {/* Inner potential spark */}
          <circle
            cx={430}
            cy={716}
            r={8 * seedPulse}
            fill={COLORS.primary}
            fillOpacity={0.85}
          />
          <circle
            cx={430}
            cy={716}
            r={3.5}
            fill={COLORS.text}
            fillOpacity={0.95}
          />
        </g>
      </SafeVisualStage>
    </AbsoluteFill>
  );
};
