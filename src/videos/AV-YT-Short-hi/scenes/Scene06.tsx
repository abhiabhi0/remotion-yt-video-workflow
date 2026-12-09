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

const MEDITATOR_HEAD =
  "M 430 302 C 464 302, 486 330, 486 364 C 486 398, 464 426, 430 426 C 396 426, 374 398, 374 364 C 374 330, 396 302, 430 302 Z";
const MEDITATOR_BODY =
  "M 430 440 C 476 442, 522 470, 540 522 L 570 626 C 580 658, 622 680, 658 710 C 684 732, 678 770, 636 778 L 224 778 C 182 770, 176 732, 202 710 C 238 680, 280 658, 290 626 L 320 522 C 338 470, 384 442, 430 440 Z";

// Tiny brilliant saffron sprout emerging inside the heart (origin around 430, 620)
const SPROUT_STEM = "M 430 626 C 429 594, 430 564, 430 532";
const SPROUT_LEAF_LEFT =
  "M 430 552 C 406 544, 386 524, 384 500 C 408 504, 424 522, 430 552 Z";
const SPROUT_LEAF_RIGHT =
  "M 430 546 C 454 538, 474 518, 476 494 C 452 498, 436 516, 430 546 Z";

export const Scene06: React.FC<SceneComponentProps> = ({
  durationInFrames = 180,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Gentle entrance and calm closing fade over the final ~24 frames
  const envelope = useSceneEnvelope(durationInFrames, 10, 24);

  // Phase 1 (frames 0-60, 18-20s pause): cosmic dust particles drift inward toward the heart
  const convergeProgress = interpolate(frame, [0, 60], [0, 1], CLAMP);
  const sparkIntensity = interpolate(frame, [30, 64, 150], [0.2, 1, 0.88], CLAMP);

  // Phase 2 (frames 60-156, 20-23.2s): tiny brilliant saffron sprout emerges & unfolds inside
  const sproutFrame = Math.max(0, frame - 60);
  const stemProgress = interpolate(sproutFrame, [0, 34], [0, 1], CLAMP);
  const leafBloom = spring({
    frame: Math.max(0, sproutFrame - 24),
    fps,
    config: { damping: 14, stiffness: 76, mass: 0.9 },
  });
  const rippleProgress = interpolate(sproutFrame, [26, 96], [0, 1], CLAMP);

  const heartCenterY = SAFE_ZONE.visualTop + 560;

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CosmicBackground intensity={1} ringOpacity={0.14} seedOffset={6} />

      <RadialAura
        cx={SAFE_ZONE.visualCenterX}
        cy={heartCenterY}
        size={interpolate(frame, [0, 62, 130], [380, 560, 660], CLAMP)}
        tone="saffron"
        opacity={0.38 + sparkIntensity * 0.45}
      />

      {/* During 18-20s pause, cosmic dust drifts inward toward the heart center */}
      <GoldenDustParticles
        count={48}
        seedPrefix="s6-inward"
        mode="inward"
        convergeProgress={convergeProgress}
        targetX={SAFE_ZONE.visualCenterX}
        targetY={heartCenterY}
        opacity={interpolate(frame, [0, 52, 80], [0.9, 0.85, 0.2], CLAMP)}
      />

      {/* Calm ambient dust after convergence */}
      <GoldenDustParticles
        count={24}
        seedPrefix="s6-ambient"
        mode="float"
        opacity={interpolate(frame, [50, 82], [0, 0.65], CLAMP)}
      />

      <TopTitleBadge label="भीतर अंकुरण" opacity={0.85} />

      <SafeVisualStage>
        <defs>
          <radialGradient id="s6-sprout-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.text} stopOpacity={0.95} />
            <stop offset="32%" stopColor={COLORS.primary} stopOpacity={0.82} />
            <stop offset="70%" stopColor={COLORS.gold} stopOpacity={0.25} />
            <stop offset="100%" stopColor={COLORS.gold} stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* Serene glowing meditative silhouette */}
        <g opacity={0.9}>
          <path
            d={MEDITATOR_BODY}
            fill={COLORS.gold}
            fillOpacity={0.09}
            stroke={COLORS.gold}
            strokeWidth={3}
            strokeOpacity={0.78}
            strokeLinejoin="round"
          />
          <path
            d={MEDITATOR_HEAD}
            fill={COLORS.gold}
            fillOpacity={0.09}
            stroke={COLORS.gold}
            strokeWidth={2.8}
            strokeOpacity={0.78}
          />
        </g>

        {/* Gathering heart spark at (430, 560) */}
        <g transform="translate(430, 560)">
          <circle
            cx={0}
            cy={0}
            r={interpolate(frame, [0, 60, 120], [16, 62, 86], CLAMP)}
            fill="url(#s6-sprout-glow)"
            opacity={sparkIntensity * 0.85}
          />
          <circle
            cx={0}
            cy={64}
            r={interpolate(frame, [20, 62], [3, 8.5], CLAMP)}
            fill={COLORS.goldBright}
            fillOpacity={0.92}
          />

          {/* Calm concentric ripples as the inner sprout unfolds */}
          {[0, 0.3].map((delay, idx) => {
            const p = interpolate(
              rippleProgress,
              [delay, Math.min(1, delay + 0.65)],
              [0, 1],
              CLAMP
            );
            if (p <= 0.001) {
              return null;
            }
            return (
              <circle
                key={idx}
                cx={0}
                cy={0}
                r={interpolate(p, [0, 1], [28, 220], CLAMP)}
                fill="none"
                stroke={idx === 0 ? COLORS.primary : COLORS.goldBright}
                strokeWidth={interpolate(p, [0, 1], [2.2, 0.8], CLAMP)}
                strokeOpacity={interpolate(p, [0, 0.25, 1], [0, 0.65, 0], CLAMP)}
              />
            );
          })}
        </g>

        {/* Brilliant saffron sprout emerging and unfolding inside the silhouette */}
        <g>
          <AnimatedStrokePath
            d={SPROUT_STEM}
            length={110}
            progress={stemProgress}
            stroke={COLORS.primary}
            strokeWidth={3.8}
            glowColor={COLORS.primary}
            glowWidth={12}
          />

          {/* Unfolding left saffron leaf */}
          <g
            transform={`translate(430, 552) scale(${leafBloom}) rotate(${interpolate(
              leafBloom,
              [0, 1],
              [28, 0],
              CLAMP
            )}) translate(-430, -552)`}
            opacity={leafBloom}
          >
            <path
              d={SPROUT_LEAF_LEFT}
              fill={COLORS.primary}
              fillOpacity={0.68}
              stroke={COLORS.goldBright}
              strokeWidth={2.4}
              strokeLinejoin="round"
            />
          </g>

          {/* Unfolding right saffron leaf */}
          <g
            transform={`translate(430, 546) scale(${leafBloom}) rotate(${interpolate(
              leafBloom,
              [0, 1],
              [-28, 0],
              CLAMP
            )}) translate(-430, -546)`}
            opacity={leafBloom}
          >
            <path
              d={SPROUT_LEAF_RIGHT}
              fill={COLORS.primary}
              fillOpacity={0.78}
              stroke={COLORS.goldBright}
              strokeWidth={2.4}
              strokeLinejoin="round"
            />
          </g>

          {/* Tiny radiant dew-point at the crown of the sprout */}
          {sproutFrame > 20 ? (
            <circle
              cx={430}
              cy={526}
              r={4.5 * leafBloom}
              fill={COLORS.text}
              fillOpacity={0.95 * leafBloom}
            />
          ) : null}
        </g>
      </SafeVisualStage>
    </AbsoluteFill>
  );
};
