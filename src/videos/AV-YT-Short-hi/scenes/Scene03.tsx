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

const SEED_LEFT_HALF =
  "M 430 618 C 388 644, 372 702, 392 752 C 404 780, 416 794, 430 800";
const SEED_RIGHT_HALF =
  "M 430 618 C 472 644, 488 702, 468 752 C 456 780, 444 794, 430 800";
const SEED_CRACK =
  "M 430 622 L 424 654 L 437 686 L 423 722 L 434 756 L 430 792";

const ROOTS: readonly { readonly d: string; readonly len: number; readonly delay: number }[] = [
  { d: "M 430 740 C 428 795, 426 850, 430 938", len: 210, delay: 0 },
  { d: "M 426 756 C 392 802, 344 832, 294 892", len: 210, delay: 4 },
  { d: "M 434 756 C 468 802, 516 832, 566 892", len: 210, delay: 4 },
  { d: "M 420 784 C 378 824, 368 874, 342 924", len: 190, delay: 9 },
  { d: "M 440 784 C 482 824, 492 874, 518 924", len: 190, delay: 9 },
  { d: "M 366 836 C 334 844, 314 854, 286 856", len: 100, delay: 14 },
  { d: "M 494 836 C 526 844, 546 854, 574 856", len: 100, delay: 14 },
];

const TRUNK_LEFT = "M 422 720 C 418 640, 422 548, 426 420";
const TRUNK_RIGHT = "M 438 720 C 442 640, 438 548, 434 420";
const TRUNK_CORE = "M 430 715 C 430 620, 430 510, 430 315";

const BRANCHES: readonly { readonly d: string; readonly len: number; readonly delay: number }[] = [
  { d: "M 428 536 C 365 504, 304 468, 246 408", len: 260, delay: 10 },
  { d: "M 432 536 C 495 504, 556 468, 614 408", len: 260, delay: 10 },
  { d: "M 428 468 C 368 424, 326 364, 294 294", len: 240, delay: 16 },
  { d: "M 432 468 C 492 424, 534 364, 566 294", len: 240, delay: 16 },
  { d: "M 429 406 C 394 352, 376 292, 366 226", len: 210, delay: 22 },
  { d: "M 431 406 C 466 352, 484 292, 494 226", len: 210, delay: 22 },
  { d: "M 342 486 C 314 452, 296 426, 286 382", len: 130, delay: 24 },
  { d: "M 518 486 C 546 452, 564 426, 574 382", len: 130, delay: 24 },
  { d: "M 368 394 C 344 356, 336 326, 338 286", len: 120, delay: 28 },
  { d: "M 492 394 C 516 356, 524 326, 522 286", len: 120, delay: 28 },
];

const BUD_POINTS: readonly { readonly x: number; readonly y: number; readonly delay: number }[] = [
  { x: 246, y: 408, delay: 30 },
  { x: 614, y: 408, delay: 30 },
  { x: 294, y: 294, delay: 34 },
  { x: 566, y: 294, delay: 34 },
  { x: 366, y: 226, delay: 38 },
  { x: 494, y: 226, delay: 38 },
  { x: 430, y: 315, delay: 36 },
  { x: 286, y: 382, delay: 38 },
  { x: 574, y: 382, delay: 38 },
  { x: 338, y: 286, delay: 40 },
  { x: 522, y: 286, delay: 40 },
];

export const Scene03: React.FC<SceneComponentProps> = ({
  durationInFrames = 120,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const envelope = useSceneEnvelope(durationInFrames, 8, 10);

  // Phase 1 (frames 0-60, 6-8s pause): seed swells, cracks open with saffron glow
  const crackProgress = interpolate(frame, [10, 44], [0, 1], CLAMP);
  const splitAmount = spring({
    frame: Math.max(0, frame - 34),
    fps,
    config: { damping: 16, stiffness: 80, mass: 1 },
  });
  const shellShift = interpolate(splitAmount, [0, 1], [0, 16], CLAMP);
  const shellRotate = interpolate(splitAmount, [0, 1], [0, 9], CLAMP);
  const saffronBurst = interpolate(frame, [20, 56, 90], [0.2, 0.95, 0.72], CLAMP);

  // Phase 2 (frames 56-120, 8-10s narration): roots extend down, trunk & branches draw up
  const growthFrame = Math.max(0, frame - 54);
  const trunkProgress = interpolate(growthFrame, [0, 38], [0, 1], CLAMP);
  const seedFade = interpolate(growthFrame, [28, 60], [1, 0.35], CLAMP);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CosmicBackground intensity={1} ringOpacity={0.14} seedOffset={3} />

      <RadialAura
        cx={SAFE_ZONE.visualCenterX}
        cy={SAFE_ZONE.visualTop + 690}
        size={interpolate(frame, [0, 58, 115], [320, 560, 660], CLAMP)}
        tone="saffron"
        opacity={saffronBurst * 0.75}
      />

      <GoldenDustParticles
        count={40}
        seedPrefix="s3-dust"
        opacity={0.85}
      />

      <TopTitleBadge label="बीज से वृक्ष" opacity={0.85} />

      <SafeVisualStage>
        <defs>
          <radialGradient id="s3-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.text} stopOpacity={0.95} />
            <stop offset="35%" stopColor={COLORS.primary} stopOpacity={0.8} />
            <stop offset="100%" stopColor={COLORS.primary} stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* Warm saffron fissure glow inside the opening seed */}
        <circle
          cx={430}
          cy={708}
          r={interpolate(frame, [16, 56, 110], [10, 86, 110], CLAMP)}
          fill="url(#s3-core-glow)"
          opacity={interpolate(frame, [16, 52, 115], [0, 0.88, 0.45], CLAMP)}
        />

        {/* Cracked golden seed halves */}
        <g opacity={seedFade}>
          <g transform={`translate(${-shellShift}, 0) rotate(${-shellRotate}, 430, 780)`}>
            <path
              d={SEED_LEFT_HALF}
              fill="none"
              stroke={COLORS.goldBright}
              strokeWidth={3.4}
              strokeLinecap="round"
            />
          </g>
          <g transform={`translate(${shellShift}, 0) rotate(${shellRotate}, 430, 780)`}>
            <path
              d={SEED_RIGHT_HALF}
              fill="none"
              stroke={COLORS.goldBright}
              strokeWidth={3.4}
              strokeLinecap="round"
            />
          </g>
          <AnimatedStrokePath
            d={SEED_CRACK}
            length={210}
            progress={crackProgress}
            stroke={COLORS.primary}
            strokeWidth={3}
            glowColor={COLORS.primary}
            glowWidth={12}
            opacity={interpolate(growthFrame, [0, 26], [1, 0], CLAMP)}
          />
        </g>

        {/* Glowing roots extending downward via strokeDashoffset */}
        {ROOTS.map((root, idx) => {
          const p = interpolate(
            growthFrame,
            [root.delay, root.delay + 34],
            [0, 1],
            CLAMP
          );
          return (
            <AnimatedStrokePath
              key={`root-${idx}`}
              d={root.d}
              length={root.len}
              progress={p}
              stroke={COLORS.gold}
              strokeWidth={idx === 0 ? 3.2 : 2.2}
              glowColor={COLORS.primary}
              glowWidth={7}
              opacity={0.88}
            />
          );
        })}

        {/* Sacred tree trunk drawing upward */}
        <AnimatedStrokePath
          d={TRUNK_CORE}
          length={410}
          progress={trunkProgress}
          stroke={COLORS.primary}
          strokeWidth={3.2}
          glowColor={COLORS.primary}
          glowWidth={12}
        />
        <AnimatedStrokePath
          d={TRUNK_LEFT}
          length={320}
          progress={trunkProgress}
          stroke={COLORS.goldBright}
          strokeWidth={2.6}
        />
        <AnimatedStrokePath
          d={TRUNK_RIGHT}
          length={320}
          progress={trunkProgress}
          stroke={COLORS.goldBright}
          strokeWidth={2.6}
        />

        {/* Organic sweeping branches drawing upward */}
        {BRANCHES.map((branch, idx) => {
          const p = interpolate(
            growthFrame,
            [branch.delay, branch.delay + 32],
            [0, 1],
            CLAMP
          );
          return (
            <AnimatedStrokePath
              key={`branch-${idx}`}
              d={branch.d}
              length={branch.len}
              progress={p}
              stroke={COLORS.gold}
              strokeWidth={idx < 4 ? 2.6 : 1.9}
              glowColor={COLORS.gold}
              glowWidth={6}
            />
          );
        })}

        {/* Luminous saffron energy buds at branch tips */}
        {BUD_POINTS.map((bud, idx) => {
          const budScale = spring({
            frame: Math.max(0, growthFrame - bud.delay),
            fps,
            config: { damping: 14, stiffness: 120, mass: 0.7 },
          });
          if (growthFrame < bud.delay) {
            return null;
          }
          return (
            <g key={`bud-${idx}`} transform={`translate(${bud.x}, ${bud.y})`}>
              <circle
                cx={0}
                cy={0}
                r={12 * budScale}
                fill={COLORS.primary}
                fillOpacity={0.28}
              />
              <circle
                cx={0}
                cy={0}
                r={4.2 * budScale}
                fill={COLORS.goldBright}
                fillOpacity={0.95}
              />
            </g>
          );
        })}
      </SafeVisualStage>
    </AbsoluteFill>
  );
};
