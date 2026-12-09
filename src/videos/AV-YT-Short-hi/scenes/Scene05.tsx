import React from "react";
import {
  AbsoluteFill,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CLAMP, COLORS, DEVANAGARI_FONT_FAMILY, SAFE_ZONE } from "./constants";
import {
  CosmicBackground,
  GoldenDustParticles,
  RadialAura,
  SafeVisualStage,
  TopTitleBadge,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";

const MEDITATOR_HEAD =
  "M 430 436 C 460 436, 480 460, 480 490 C 480 520, 460 544, 430 544 C 400 544, 380 520, 380 490 C 380 460, 400 436, 430 436 Z";
const MEDITATOR_BODY =
  "M 430 556 C 470 558, 510 582, 526 628 L 552 716 C 562 744, 598 764, 628 790 C 650 810, 644 842, 608 848 L 252 848 C 216 842, 210 810, 232 790 C 262 764, 298 744, 308 716 L 334 628 C 350 582, 390 558, 430 556 Z";

const GRASPING_HAND_OUTLINE =
  "M 378 278 C 378 240, 386 210, 396 196 C 402 188, 412 192, 410 208 L 408 242 C 414 214, 424 190, 432 188 C 440 186, 446 196, 442 214 L 438 244 C 446 218, 456 198, 464 200 C 472 202, 474 214, 468 234 L 458 264 C 466 248, 476 238, 484 242 C 490 246, 488 260, 478 274 C 464 294, 448 308, 430 310 C 404 312, 378 298, 378 278 Z";

export const Scene05: React.FC<SceneComponentProps> = ({
  durationInFrames = 120,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const envelope = useSceneEnvelope(durationInFrames, 8, 10);

  // "होना" (being) illuminates steadily in golden-saffron radiance
  const honaEntry = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 18, stiffness: 80, mass: 1 },
  });
  const steadyBreath = 0.92 + 0.08 * Math.sin(frame * 0.08);

  // "पाना" (grasping outward) appears then dissolves into drifting dust particles
  const dissolveProgress = interpolate(frame, [46, 98], [0, 1], CLAMP);
  const panaOpacity = interpolate(frame, [10, 26, 48, 86], [0, 0.85, 0.85, 0], CLAMP);
  const panaDriftY = interpolate(dissolveProgress, [0, 1], [0, -36], CLAMP);

  // Deterministic dust fragments emitted when "पाना" dissolves
  const dissolveParticles = React.useMemo(() => {
    return Array.from({ length: 34 }, (_, i) => {
      const startX = 320 + random(`s5-px-${i}`) * 220;
      const startY = 175 + random(`s5-py-${i}`) * 140;
      const dx = (random(`s5-dx-${i}`) - 0.5) * 260;
      const dy = -45 - random(`s5-dy-${i}`) * 145;
      const radius = 1.6 + random(`s5-pr-${i}`) * 3.2;
      const delay = random(`s5-pd-${i}`) * 0.25;
      const isSaffron = random(`s5-pc-${i}`) > 0.65;
      return { id: i, startX, startY, dx, dy, radius, delay, isSaffron };
    });
  }, []);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CosmicBackground intensity={1} ringOpacity={0.13} seedOffset={5} />

      {/* Steady golden-saffron radiance behind the meditative silhouette */}
      <RadialAura
        cx={SAFE_ZONE.visualCenterX}
        cy={SAFE_ZONE.visualTop + 675}
        size={600}
        tone="blended"
        opacity={0.78 * steadyBreath * interpolate(honaEntry, [0, 1], [0.4, 1], CLAMP)}
      />

      <GoldenDustParticles
        count={34}
        seedPrefix="s5-dust"
        opacity={0.72}
      />

      <TopTitleBadge label="होना बनाम पाना" opacity={0.85} />

      <SafeVisualStage>
        <defs>
          <radialGradient id="s5-being-fill" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor={COLORS.primary} stopOpacity={0.48} />
            <stop offset="55%" stopColor={COLORS.gold} stopOpacity={0.22} />
            <stop offset="100%" stopColor={COLORS.background} stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* Upper zone: 'पाना' (grasping) dissolving into drifting dust */}
        <g transform={`translate(0, ${panaDriftY})`} opacity={panaOpacity}>
          <path
            d={GRASPING_HAND_OUTLINE}
            fill="none"
            stroke={COLORS.muted}
            strokeWidth={2.2}
            strokeDasharray="6 6"
          />
          <text
            x={430}
            y={156}
            textAnchor="middle"
            fill={COLORS.muted}
            fontFamily={DEVANAGARI_FONT_FAMILY}
            fontSize={44}
            fontWeight={500}
            letterSpacing="0.04em"
          >
            पाना
          </text>
          {/* Subtle strikethrough dissolve line */}
          <line
            x1={356}
            y1={144}
            x2={interpolate(frame, [42, 68], [356, 504], CLAMP)}
            y2={144}
            stroke={COLORS.primary}
            strokeWidth={2.2}
            strokeOpacity={0.65}
          />
        </g>

        {/* Deterministic drifting dust particles from dissolving 'पाना' */}
        {dissolveProgress > 0.001
          ? dissolveParticles.map((p) => {
              const localP = interpolate(
                dissolveProgress,
                [p.delay, Math.min(1, p.delay + 0.72)],
                [0, 1],
                CLAMP
              );
              const x = p.startX + p.dx * localP;
              const y = p.startY + p.dy * localP;
              const alpha = interpolate(localP, [0, 0.2, 1], [0, 0.85, 0], CLAMP);
              return (
                <circle
                  key={p.id}
                  cx={x}
                  cy={y}
                  r={p.radius * (1 - localP * 0.4)}
                  fill={p.isSaffron ? COLORS.primary : COLORS.goldBright}
                  fillOpacity={alpha}
                />
              );
            })
          : null}

        {/* Center-lower safe zone: 'होना' illuminating the meditative silhouette */}
        <g
          transform={`translate(430, 675) scale(${interpolate(
            honaEntry,
            [0, 1],
            [0.94, 1],
            CLAMP
          )}) translate(-430, -675)`}
        >
          {/* Concentric steady radiance rings */}
          <circle
            cx={430}
            cy={665}
            r={238 * steadyBreath}
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={1.3}
            strokeOpacity={0.34}
          />
          <circle
            cx={430}
            cy={665}
            r={186 * steadyBreath}
            fill="none"
            stroke={COLORS.primary}
            strokeWidth={1.5}
            strokeOpacity={0.42}
          />

          {/* Meditative silhouette glowing from within */}
          <path d={MEDITATOR_BODY} fill="url(#s5-being-fill)" />
          <path
            d={MEDITATOR_HEAD}
            fill="url(#s5-being-fill)"
            stroke={COLORS.goldBright}
            strokeWidth={3.4}
          />
          <path
            d={MEDITATOR_BODY}
            fill="none"
            stroke={COLORS.goldBright}
            strokeWidth={3.6}
            strokeLinejoin="round"
          />

          {/* Steady heart flame */}
          <circle
            cx={430}
            cy={662}
            r={24 * steadyBreath}
            fill={COLORS.primary}
            fillOpacity={0.45}
          />
          <circle
            cx={430}
            cy={662}
            r={9}
            fill={COLORS.text}
            fillOpacity={0.95}
          />

          {/* Luminous 'होना' label */}
          <text
            x={430}
            y={392}
            textAnchor="middle"
            fill={COLORS.goldBright}
            fontFamily={DEVANAGARI_FONT_FAMILY}
            fontSize={52}
            fontWeight={700}
            letterSpacing="0.03em"
          >
            होना
          </text>
        </g>
      </SafeVisualStage>
    </AbsoluteFill>
  );
};
