import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../../lib/fonts";

const PLANETARY_RINGS = [
  { rx: 380, ry: 215, rot: -14, speed: 0.022, planetPhase: 0.4, delay: 0 },
  { rx: 325, ry: 185, rot: 12, speed: -0.028, planetPhase: 2.1, delay: 12 },
  { rx: 270, ry: 155, rot: -26, speed: 0.034, planetPhase: 4.0, delay: 24 },
  { rx: 215, ry: 125, rot: 22, speed: -0.04, planetPhase: 1.2, delay: 36 },
  { rx: 160, ry: 95, rot: -8, speed: 0.048, planetPhase: 3.4, delay: 48 },
] as const;

const RIPPLE_COUNT = 4;

const VOID_STARS = Array.from({ length: 24 }, (_, i) => {
  const angle = (i / 24) * Math.PI * 2;
  const dist = 210 + (i % 4) * 62;
  return {
    id: i,
    angle,
    dist,
    r: 1.8 + (i % 3) * 1.1,
  };
});

/**
 * Scene 3 (Metaphor - Cosmic Void): Concentric #D4AF37 golden planetary rings
 * slowly contracting and fading into a serene dark void at the center with
 * subtle #FF9933 ripples.
 */
export const Scene3CosmicVoid: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const globalContract = interpolate(frame, [0, durationInFrames], [1, 0.42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ width: "100%", height: "100%" }}
      >
        <defs>
          <radialGradient id="s3-void-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#07060C" stopOpacity="1" />
            <stop offset="55%" stopColor="#0F0E17" stopOpacity="0.96" />
            <stop offset="82%" stopColor={COLORS.saffron} stopOpacity="0.16" />
            <stop offset="100%" stopColor={COLORS.bg} stopOpacity="0" />
          </radialGradient>
        </defs>

        <g transform="translate(540, 810)">
          {/* Drifting outer stars pulled gently inward */}
          {VOID_STARS.map((star) => {
            const pull = interpolate(frame, [0, durationInFrames], [1, 0.48], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const sx = Math.cos(star.angle + frame * 0.004) * star.dist * pull;
            const sy = Math.sin(star.angle + frame * 0.004) * star.dist * pull;
            const starOpacity = interpolate(pull, [0.48, 0.7, 1], [0.08, 0.55, 0.75]);
            return (
              <circle
                key={`vstar-${star.id}`}
                cx={sx}
                cy={sy}
                r={star.r}
                fill={star.id % 2 === 0 ? COLORS.gold : COLORS.cream}
                opacity={starOpacity}
              />
            );
          })}

          {/* Concentric #D4AF37 golden planetary rings contracting inward */}
          {PLANETARY_RINGS.map((ring, idx) => {
            const localContract = interpolate(
              frame - ring.delay,
              [0, durationInFrames],
              [1.06, 0.16],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const ringScale = (localContract + globalContract) * 0.5;
            const ringOpacity = interpolate(
              ringScale,
              [0.18, 0.45, 1],
              [0.05, 0.65, 0.85],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const theta = ring.planetPhase + frame * ring.speed;
            const px = Math.cos(theta) * ring.rx * ringScale;
            const py = Math.sin(theta) * ring.ry * ringScale;

            return (
              <g
                key={`pring-${idx}`}
                transform={`rotate(${ring.rot})`}
                opacity={ringOpacity}
              >
                <ellipse
                  cx={0}
                  cy={0}
                  rx={ring.rx * ringScale}
                  ry={ring.ry * ringScale}
                  fill="none"
                  stroke={COLORS.gold}
                  strokeWidth={2}
                  strokeDasharray={idx % 2 === 1 ? "10 8" : undefined}
                />
                {/* Orbiting celestial orb */}
                <circle
                  cx={px}
                  cy={py}
                  r={5.5 * Math.max(0.45, ringScale)}
                  fill={COLORS.saffron}
                />
              </g>
            );
          })}

          {/* Serene dark void at center */}
          <circle cx={0} cy={0} r={145} fill="url(#s3-void-core)" />

          {/* Subtle #FF9933 energy ripples */}
          {Array.from({ length: RIPPLE_COUNT }, (_, idx) => {
            const cycle = ((frame + idx * 24) % 96) / 96;
            const rippleR = interpolate(cycle, [0, 1], [34, 210]);
            const rippleOpacity = interpolate(
              cycle,
              [0, 0.2, 0.8, 1],
              [0, 0.55, 0.22, 0],
            );
            return (
              <circle
                key={`ripple-${idx}`}
                cx={0}
                cy={0}
                r={rippleR}
                fill="none"
                stroke={COLORS.saffron}
                strokeWidth={1.8}
                opacity={rippleOpacity}
              />
            );
          })}

          {/* Quiet center horizon ring */}
          <circle
            cx={0}
            cy={0}
            r={38}
            fill="#090810"
            stroke={COLORS.gold}
            strokeOpacity={0.35}
            strokeWidth={1.2}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
