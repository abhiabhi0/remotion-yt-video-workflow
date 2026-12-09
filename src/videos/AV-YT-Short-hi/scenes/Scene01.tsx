import React from "react";
import {
  AbsoluteFill,
  interpolate,
  random,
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

const LEFT_HAND_PATH =
  "M 278 780 C 266 710, 260 640, 272 566 C 276 538, 286 480, 294 446 C 299 426, 314 426, 314 448 L 310 526 C 314 476, 326 420, 338 408 C 348 398, 360 408, 355 432 L 344 522 C 354 478, 368 432, 380 424 C 392 416, 400 432, 392 458 L 372 544 C 384 514, 398 486, 408 484 C 419 482, 422 500, 412 526 C 396 568, 384 612, 378 654 C 372 698, 362 742, 352 786";

const RIGHT_HAND_PATH =
  "M 582 780 C 594 710, 600 640, 588 566 C 584 538, 574 480, 566 446 C 561 426, 546 426, 546 448 L 550 526 C 546 476, 534 420, 522 408 C 512 398, 500 408, 505 432 L 516 522 C 506 478, 492 432, 480 424 C 468 416, 460 432, 468 458 L 488 544 C 476 514, 462 486, 452 484 C 441 482, 438 500, 448 526 C 464 568, 476 612, 482 654 C 488 698, 498 742, 508 786";

const COSMIC_ARC_LEFT = "M 220 340 Q 320 265, 430 260";
const COSMIC_ARC_RIGHT = "M 640 340 Q 540 265, 430 260";

export const Scene01: React.FC<SceneComponentProps> = ({
  durationInFrames = 60,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const envelope = useSceneEnvelope(durationInFrames, 8, 10);

  // Hands draw upward and reach gently toward the sky
  const drawProgress = interpolate(frame, [0, 24], [0, 1], CLAMP);
  const reachY = interpolate(frame, [0, 34], [28, -14], CLAMP);

  // Golden ripple dissolves the outward search from frame 22 onward
  const rippleProgress = interpolate(frame, [20, 52], [0, 1], CLAMP);
  const handsDissolve = interpolate(frame, [26, 50], [1, 0.14], CLAMP);
  const starPulse = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 16, stiffness: 90, mass: 0.9 },
  });

  const distantStars = React.useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: 110 + random(`s1-star-x-${i}`) * 640,
      y: 120 + random(`s1-star-y-${i}`) * 300,
      r: 1.2 + random(`s1-star-r-${i}`) * 2.2,
      phase: random(`s1-star-p-${i}`) * Math.PI * 2,
    }));
  }, []);

  const ripples = [0, 0.22, 0.44];

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CosmicBackground intensity={1} ringOpacity={0.14} seedOffset={1} />

      <RadialAura
        cx={SAFE_ZONE.visualCenterX}
        cy={SAFE_ZONE.visualTop + 310}
        size={480}
        tone="gold"
        opacity={interpolate(frame, [0, 28, 54], [0.25, 0.62, 0.35], CLAMP)}
      />

      <GoldenDustParticles
        count={28}
        seedPrefix="s1-dust"
        opacity={0.75}
      />

      <TopTitleBadge label="भगवान मिलता नहीं, प्रकट होता है" opacity={0.82} />

      <SafeVisualStage>
        <defs>
          <radialGradient id="s1-ripple-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.primary} stopOpacity={0.85} />
            <stop offset="45%" stopColor={COLORS.gold} stopOpacity={0.35} />
            <stop offset="100%" stopColor={COLORS.gold} stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* Faint cosmic stars above the reaching hands */}
        {distantStars.map((star) => {
          const twinkle = 0.45 + 0.55 * Math.sin(frame * 0.12 + star.phase);
          return (
            <circle
              key={star.id}
              cx={star.x}
              cy={star.y}
              r={star.r}
              fill={COLORS.text}
              fillOpacity={0.45 * twinkle * handsDissolve}
            />
          );
        })}

        {/* Subtle cosmic horizon arcs */}
        <AnimatedStrokePath
          d={COSMIC_ARC_LEFT}
          length={240}
          progress={drawProgress}
          stroke={COLORS.gold}
          strokeWidth={1.4}
          opacity={0.35 * handsDissolve}
        />
        <AnimatedStrokePath
          d={COSMIC_ARC_RIGHT}
          length={240}
          progress={drawProgress}
          stroke={COLORS.gold}
          strokeWidth={1.4}
          opacity={0.35 * handsDissolve}
        />

        {/* Minimalist glowing outline of searching hands reaching upward */}
        <g transform={`translate(0, ${reachY})`} opacity={handsDissolve}>
          <AnimatedStrokePath
            d={LEFT_HAND_PATH}
            length={1220}
            progress={drawProgress}
            stroke={COLORS.gold}
            strokeWidth={3.2}
            glowColor={COLORS.primary}
            glowWidth={9}
          />
          <AnimatedStrokePath
            d={RIGHT_HAND_PATH}
            length={1220}
            progress={drawProgress}
            stroke={COLORS.gold}
            strokeWidth={3.2}
            glowColor={COLORS.primary}
            glowWidth={9}
          />
        </g>

        {/* Distant luminous point that dissolves into golden ripples */}
        <g transform="translate(430, 310)">
          <circle
            cx={0}
            cy={0}
            r={interpolate(starPulse, [0, 1], [4, 24], CLAMP)}
            fill="url(#s1-ripple-core)"
            opacity={interpolate(rippleProgress, [0, 0.85, 1], [0.9, 0.5, 0.1], CLAMP)}
          />
          <circle
            cx={0}
            cy={0}
            r={interpolate(rippleProgress, [0, 1], [4.5, 1.5], CLAMP)}
            fill={COLORS.goldBright}
            opacity={interpolate(rippleProgress, [0, 1], [0.95, 0.25], CLAMP)}
          />

          {ripples.map((delay, idx) => {
            const localP = interpolate(
              rippleProgress,
              [delay, Math.min(1, delay + 0.58)],
              [0, 1],
              CLAMP
            );
            if (localP <= 0.001) {
              return null;
            }
            const radius = interpolate(localP, [0, 1], [18, 340], CLAMP);
            const alpha = interpolate(localP, [0, 0.25, 1], [0, 0.72, 0], CLAMP);
            return (
              <circle
                key={idx}
                cx={0}
                cy={0}
                r={radius}
                fill="none"
                stroke={idx === 0 ? COLORS.primary : COLORS.gold}
                strokeWidth={interpolate(localP, [0, 1], [2.6, 0.8], CLAMP)}
                strokeOpacity={alpha}
              />
            );
          })}
        </g>
      </SafeVisualStage>
    </AbsoluteFill>
  );
};
