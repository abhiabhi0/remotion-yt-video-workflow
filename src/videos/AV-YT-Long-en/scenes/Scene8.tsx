import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  CANVAS,
  NocturneCanvas,
  PALETTE,
  clampInterpolate,
  seededRandom,
  useBreath,
  useSceneFade,
} from './Shared';

interface StarSpec {
  id: number;
  x: number;
  y: number;
  r: number;
  baseOpacity: number;
  fadeStart: number;
  fadeEnd: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
}

const STARS: StarSpec[] = (() => {
  const list: StarSpec[] = [];
  for (let i = 0; i < 145; i++) {
    const s = 808 + i * 21.37;
    // Spread slightly beyond 1920x1080 so scale pull-back never reveals empty margins
    const x = -260 + seededRandom(s + 1) * 2440;
    const y = -180 + seededRandom(s + 2) * 1440;
    const distFromCenter = Math.hypot(x - CANVAS.cx, y - CANVAS.cy) / 1300;
    const toneVal = seededRandom(s + 3);
    const color =
      toneVal < 0.42
        ? PALETTE.gold
        : toneVal < 0.76
          ? PALETTE.mist
          : PALETTE.saffron;

    // Outer stars dim slightly earlier, inner stars linger longer before vanishing one by one
    const fadeStart = 0.14 + (1 - Math.min(1, distFromCenter)) * 0.32 + seededRandom(s + 4) * 0.34;
    const fadeEnd = Math.min(0.96, fadeStart + 0.14 + seededRandom(s + 5) * 0.1);

    list.push({
      id: i,
      x,
      y,
      r: 0.9 + seededRandom(s + 6) * 2.4,
      baseOpacity: 0.25 + seededRandom(s + 7) * 0.55,
      fadeStart,
      fadeEnd,
      twinkleSpeed: 0.4 + seededRandom(s + 8) * 1.1,
      phase: seededRandom(s + 9) * Math.PI * 2,
      color,
    });
  }
  return list;
})();

function buildLogSpiralPath(
  armIndex: number,
  totalArms: number,
  turns: number,
  a: number,
  b: number
): string {
  const baseAngle = (armIndex / totalArms) * Math.PI * 2;
  const steps = 90;
  const maxTheta = turns * Math.PI * 2;
  const pts: string[] = [];

  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * maxTheta;
    const r = a * Math.exp(b * theta);
    const angle = baseAngle + theta;
    const x = CANVAS.cx + Math.cos(angle) * r * 1.25; // widescreen stretch
    const y = CANVAS.cy + Math.sin(angle) * r * 0.78;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

const SPIRAL_ARMS = [0, 1, 2, 3].map((arm) => ({
  id: arm,
  d: buildLogSpiralPath(arm, 4, 1.35, 36, 0.34),
  fadeStart: 0.22 + arm * 0.11,
  fadeEnd: 0.64 + arm * 0.08,
}));

/**
 * Scene 8: Cosmic Expansion (147.5s–175.0s, 825 frames)
 * Wide deterministic starfield and faint golden (#D4AF37) spiral galaxy arcs
 * slowly pulling back (scale decreasing smoothly) and dimming one by one
 * into vast luminous deep-indigo emptiness.
 */
const Scene8: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 45, 45);
  const breath = useBreath(10);

  // Continuous slow camera pull-back across the 27.5s scene
  const progress = clampInterpolate(
    frame,
    [0, durationInFrames],
    [0, 1],
    Easing.inOut(Easing.sin)
  );
  const cameraScale = clampInterpolate(progress, [0, 1], [1.18, 0.62]);
  const spiralRotation = t * 0.45;

  // Residual vast luminous indigo expanse grows softly as stars vanish
  const emptinessGlow = clampInterpolate(
    progress,
    [0.35, 0.9],
    [0.14, 0.28],
    Easing.inOut(Easing.sin)
  );

  return (
    <NocturneCanvas
      scenePrefix="s8"
      fadeOpacity={fadeOpacity}
      bgGlowCenterY="50%"
      bgGlowRadius="72%"
      defs={
        <>
          <radialGradient id="s8-cosmic-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PALETTE.gold} stopOpacity={0.22} />
            <stop offset="40%" stopColor={PALETTE.mist} stopOpacity={0.08} />
            <stop offset="100%" stopColor={PALETTE.bg} stopOpacity={0} />
          </radialGradient>

          <filter id="s8-spiral-blur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </>
      }
    >
      {/* Vast luminous deep-indigo core glow */}
      <ellipse
        cx={CANVAS.cx}
        cy={CANVAS.cy}
        rx={760 + 35 * breath}
        ry={460 + 20 * breath}
        fill="url(#s8-cosmic-core)"
        opacity={emptinessGlow * (0.9 + 0.1 * breath)}
      />

      {/* Camera pull-back container */}
      <g
        transform={`translate(${CANVAS.cx}, ${CANVAS.cy}) scale(${cameraScale.toFixed(4)}) translate(${-CANVAS.cx}, ${-CANVAS.cy})`}
      >
        {/* Faint golden spiral galaxy arcs dimming one by one */}
        <g
          transform={`rotate(${spiralRotation.toFixed(2)} ${CANVAS.cx} ${CANVAS.cy})`}
          fill="none"
        >
          {SPIRAL_ARMS.map((arm) => {
            const armOpacity = clampInterpolate(
              progress,
              [0, arm.fadeStart, arm.fadeEnd],
              [0.32, 0.28, 0],
              Easing.inOut(Easing.sin)
            );
            return (
              <g key={arm.id} opacity={armOpacity}>
                <path
                  d={arm.d}
                  stroke={PALETTE.gold}
                  strokeWidth={6}
                  strokeOpacity={0.22}
                  filter="url(#s8-spiral-blur)"
                />
                <path
                  d={arm.d}
                  stroke={PALETTE.gold}
                  strokeWidth={1.25}
                  strokeDasharray="6 10"
                />
              </g>
            );
          })}
        </g>

        {/* Wide deterministic starfield dimming one by one */}
        <g>
          {STARS.map((star) => {
            const lifeOpacity = clampInterpolate(
              progress,
              [star.fadeStart, star.fadeEnd],
              [1, 0],
              Easing.inOut(Easing.sin)
            );
            if (lifeOpacity <= 0.002) {
              return null;
            }
            const twinkle = 0.6 + 0.4 * Math.sin(t * star.twinkleSpeed + star.phase);
            return (
              <circle
                key={star.id}
                cx={star.x}
                cy={star.y}
                r={star.r}
                fill={star.color}
                opacity={star.baseOpacity * lifeOpacity * twinkle}
              />
            );
          })}
        </g>
      </g>
    </NocturneCanvas>
  );
};

export default Scene8;
