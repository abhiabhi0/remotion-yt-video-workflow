import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  CANVAS,
  NocturneCanvas,
  PALETTE,
  clampInterpolate,
  useBreath,
  useSceneFade,
} from './Shared';

interface CubicBezierSpec {
  id: string;
  p0: [number, number];
  p1: [number, number];
  p2: [number, number];
  p3: [number, number];
  startSec: number;
  endSec: number;
  tailSpan: number; // fraction of curve length visible at once
}

// Two spaced, graceful left-to-right Bézier paths gliding through vast open sky
const THOUGHT_ARCS: readonly CubicBezierSpec[] = [
  {
    id: 'arc-1',
    p0: [-80, 620],
    p1: [540, 340],
    p2: [1280, 460],
    p3: [2000, 390],
    startSec: 2.8,
    endSec: 15.2,
    tailSpan: 0.19,
  },
  {
    id: 'arc-2',
    p0: [-80, 440],
    p1: [620, 680],
    p2: [1320, 500],
    p3: [2000, 585],
    startSec: 16.8,
    endSec: 29.6,
    tailSpan: 0.17,
  },
];

function evalCubicBezier(
  spec: CubicBezierSpec,
  u: number
): [number, number] {
  const t = Math.max(0, Math.min(1, u));
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  const x =
    mt2 * mt * spec.p0[0] +
    3 * mt2 * t * spec.p1[0] +
    3 * mt * t2 * spec.p2[0] +
    t2 * t * spec.p3[0];
  const y =
    mt2 * mt * spec.p0[1] +
    3 * mt2 * t * spec.p1[1] +
    3 * mt * t2 * spec.p2[1] +
    t2 * t * spec.p3[1];
  return [x, y];
}

function buildPartialArcPath(
  spec: CubicBezierSpec,
  uStart: number,
  uEnd: number,
  samples = 36
): string {
  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const u = uStart + (uEnd - uStart) * (i / samples);
    const [x, y] = evalCubicBezier(spec, u);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

/**
 * Scene 10: Observing Thoughts (207.5s–240.0s, 975 frames)
 * Vast empty deep-indigo (#080912) sky with two spaced, slender saffron
 * (#FF9933) luminous arcs gliding smoothly from left to right along graceful
 * Bézier paths and dissolving completely without leaving a trace.
 */
const Scene10: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 45, 45);
  const breath = useBreath(10);

  return (
    <NocturneCanvas
      scenePrefix="s10"
      fadeOpacity={fadeOpacity}
      bgGlowCenterY="50%"
      bgGlowRadius="68%"
      bgGlowOpacity={0.65 + 0.12 * breath}
      defs={
        <>
          <linearGradient id="s10-arc-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={PALETTE.saffron} stopOpacity={0} />
            <stop offset="45%" stopColor={PALETTE.saffron} stopOpacity={0.55} />
            <stop offset="85%" stopColor={PALETTE.gold} stopOpacity={0.85} />
            <stop offset="100%" stopColor={PALETTE.saffron} stopOpacity={0} />
          </linearGradient>

          <linearGradient id="s10-arc-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={PALETTE.saffron} stopOpacity={0} />
            <stop offset="50%" stopColor={PALETTE.saffron} stopOpacity={0.5} />
            <stop offset="88%" stopColor={PALETTE.gold} stopOpacity={0.8} />
            <stop offset="100%" stopColor={PALETTE.saffron} stopOpacity={0} />
          </linearGradient>

          <filter id="s10-arc-glow" x="-30%" y="-80%" width="160%" height="260%">
            <feGaussianBlur stdDeviation="10" />
          </filter>

          <filter id="s10-head-glow" x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </>
      }
    >
      {/* Vast tranquil open sky: barely perceptible horizon-less breath depth */}
      <ellipse
        cx={CANVAS.cx}
        cy={CANVAS.cy}
        rx={820 + 40 * breath}
        ry={420 + 20 * breath}
        fill={PALETTE.bgGlow}
        opacity={0.35 + 0.1 * breath}
      />

      {/* Two spaced slender saffron luminous arcs passing through without a trace */}
      {THOUGHT_ARCS.map((arc, idx) => {
        const progress = clampInterpolate(
          t,
          [arc.startSec, arc.endSec],
          [0, 1],
          Easing.inOut(Easing.sin)
        );
        if (progress <= 0.001 || progress >= 0.999) {
          return null;
        }

        // Smooth envelope so each arc emerges softly and dissolves completely
        const arcOpacity = clampInterpolate(
          progress,
          [0, 0.16, 0.78, 1],
          [0, 0.92, 0.85, 0],
          Easing.inOut(Easing.sin)
        );

        const headU = progress;
        const tailU = Math.max(0, progress - arc.tailSpan);
        const d = buildPartialArcPath(arc, tailU, headU, 36);
        const [headX, headY] = evalCubicBezier(arc, headU);
        const gradId = idx === 0 ? 'url(#s10-arc-grad-1)' : 'url(#s10-arc-grad-2)';

        return (
          <g key={arc.id} opacity={arcOpacity}>
            {/* Soft saffron aura trail */}
            <path
              d={d}
              fill="none"
              stroke={PALETTE.saffron}
              strokeWidth={11}
              strokeLinecap="round"
              strokeOpacity={0.38}
              filter="url(#s10-arc-glow)"
            />
            {/* Slender crisp luminous core */}
            <path
              d={d}
              fill="none"
              stroke={gradId}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
            {/* Delicate glowing leading point */}
            <circle
              cx={headX}
              cy={headY}
              r={8}
              fill={PALETTE.saffron}
              opacity={0.45}
              filter="url(#s10-head-glow)"
            />
            <circle
              cx={headX}
              cy={headY}
              r={2.6}
              fill={PALETTE.gold}
              opacity={0.88}
            />
          </g>
        );
      })}
    </NocturneCanvas>
  );
};

export default Scene10;
