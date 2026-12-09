import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  CANVAS,
  NocturneCanvas,
  PALETTE,
  clampInterpolate,
  generateParticles,
  useBreath,
  useSceneFade,
} from './Shared';

const STARDUST = generateParticles(46, 404, {
  xMin: 120,
  xMax: 1800,
  yMin: 80,
  yMax: 1000,
});

interface TriangleSpec {
  id: string;
  points: string;
  perimeter: number;
  delay: number;
}

function makeTriangle(
  id: string,
  topX: number,
  topY: number,
  baseY: number,
  halfWidth: number,
  delay: number
): TriangleSpec {
  const x1 = topX;
  const y1 = topY;
  const x2 = topX - halfWidth;
  const y2 = baseY;
  const x3 = topX + halfWidth;
  const y3 = baseY;

  const side = Math.hypot(halfWidth, baseY - topY);
  const perimeter = side * 2 + halfWidth * 2;
  const points = `${x1},${y1} ${x2},${y2} ${x3},${y3}`;
  return { id, points, perimeter, delay };
}

// 9 interlocking Sri Yantra triangles (4 upward Shiva, 5 downward Shakti)
// centered at (960, 540), proportioned to frame a spacious open center.
const SRI_YANTRA_TRIANGLES: readonly TriangleSpec[] = [
  // Upward (Shiva)
  makeTriangle('up-1', 960, 224, 706, 286, 0.0),
  makeTriangle('up-2', 960, 280, 682, 232, 0.08),
  makeTriangle('up-3', 960, 336, 652, 180, 0.16),
  makeTriangle('up-4', 960, 392, 622, 132, 0.24),
  // Downward (Shakti)
  makeTriangle('dn-1', 960, 856, 374, 286, 0.04),
  makeTriangle('dn-2', 960, 796, 398, 236, 0.12),
  makeTriangle('dn-3', 960, 738, 424, 188, 0.2),
  makeTriangle('dn-4', 960, 682, 452, 140, 0.28),
  makeTriangle('dn-5', 960, 628, 480, 96, 0.34),
];

function buildLotusRingPaths(
  count: number,
  innerR: number,
  outerR: number
): string[] {
  const paths: string[] = [];
  const step = (Math.PI * 2) / count;
  for (let i = 0; i < count; i++) {
    const a0 = i * step - Math.PI / 2;
    const aMid = a0 + step / 2;
    const a1 = a0 + step;

    const x0 = CANVAS.cx + Math.cos(a0) * innerR;
    const y0 = CANVAS.cy + Math.sin(a0) * innerR;
    const xTip = CANVAS.cx + Math.cos(aMid) * outerR;
    const yTip = CANVAS.cy + Math.sin(aMid) * outerR;
    const x1 = CANVAS.cx + Math.cos(a1) * innerR;
    const y1 = CANVAS.cy + Math.sin(a1) * innerR;

    const cR = (innerR + outerR) * 0.56;
    const cx0 = CANVAS.cx + Math.cos(a0 + step * 0.24) * cR;
    const cy0 = CANVAS.cy + Math.sin(a0 + step * 0.24) * cR;
    const cx1 = CANVAS.cx + Math.cos(a1 - step * 0.24) * cR;
    const cy1 = CANVAS.cy + Math.sin(a1 - step * 0.24) * cR;

    paths.push(
      `M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${cx0.toFixed(1)} ${cy0.toFixed(1)} ${xTip.toFixed(1)} ${yTip.toFixed(1)} Q ${cx1.toFixed(1)} ${cy1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`
    );
  }
  return paths;
}

const LOTUS_8 = buildLotusRingPaths(8, 316, 368);
const LOTUS_16 = buildLotusRingPaths(16, 372, 418);

/**
 * Scene 4: Sacred Context (46.5s–78.0s, 945 frames)
 * Low-opacity (25%) Sri Yantra sacred geometry tracing itself slowly via
 * strokeDashoffset around an open dark center, expanding outward past the
 * frame edges while gently displaying scene.quoteText and drifting saffron
 * stardust.
 */
const Scene4: React.FC<SceneComponentProps> = ({ durationInFrames, scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 45, 45);
  const breath = useBreath(9);

  // Phase 1 (0–45%): Slow sacred geometry trace-in
  const traceProgress = clampInterpolate(
    frame,
    [20, Math.round(durationInFrames * 0.44)],
    [0, 1],
    Easing.inOut(Easing.sin)
  );

  // Phase 2 (58%–95%): Geometry expands outward past the edges of the frame
  const expandProgress = clampInterpolate(
    frame,
    [Math.round(durationInFrames * 0.58), Math.round(durationInFrames * 0.94)],
    [0, 1],
    Easing.inOut(Easing.cubic)
  );
  const geometryScale = 1 + expandProgress * 1.85 + breath * 0.015;
  const geometryOpacity =
    0.25 *
    clampInterpolate(expandProgress, [0, 0.55, 1], [1, 0.72, 0], Easing.inOut(Easing.sin));
  const slowRotation = t * 0.55;

  // Center quote opacity (gently appears once geometry frames the center, dissolves cleanly)
  const quoteFadeIn = clampInterpolate(
    frame,
    [Math.round(durationInFrames * 0.14), Math.round(durationInFrames * 0.26)],
    [0, 1],
    Easing.inOut(Easing.sin)
  );
  const quoteFadeOut = clampInterpolate(
    frame,
    [Math.round(durationInFrames * 0.72), Math.round(durationInFrames * 0.88)],
    [1, 0],
    Easing.inOut(Easing.sin)
  );
  const quoteOpacity = Math.min(quoteFadeIn, quoteFadeOut) * (0.9 + 0.1 * breath);

  // Outer circle circumferences for strokeDashoffset
  const innerCircleC = 2 * Math.PI * 316;
  const outerCircleC = 2 * Math.PI * 422;
  const centerRingC = 2 * Math.PI * 165;

  return (
    <NocturneCanvas
      scenePrefix="s4"
      fadeOpacity={fadeOpacity}
      bgGlowCenterY="50%"
      bgGlowRadius="58%"
      defs={
        <>
          <radialGradient id="s4-center-void" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PALETTE.bg} stopOpacity={0.96} />
            <stop offset="72%" stopColor={PALETTE.bg} stopOpacity={0.82} />
            <stop offset="100%" stopColor={PALETTE.bg} stopOpacity={0} />
          </radialGradient>

          <filter id="s4-quote-glow" x="-25%" y="-60%" width="150%" height="220%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="s4-dust-blur" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </>
      }
    >
      {/* Faint drifting saffron stardust */}
      <g>
        {STARDUST.map((p) => {
          const px = p.x + Math.sin(t * 0.22 * p.speed + p.phase) * 28;
          const py = ((p.y + t * p.driftY * 0.32 + 1080) % 1080);
          const twinkle = 0.45 + 0.55 * Math.sin(t * 0.7 * p.speed + p.phase);
          return (
            <circle
              key={p.id}
              cx={px}
              cy={py}
              r={p.r * 0.85}
              fill={PALETTE.saffron}
              opacity={p.opacity * 0.52 * twinkle}
              filter={p.id % 3 === 0 ? 'url(#s4-dust-blur)' : undefined}
            />
          );
        })}
      </g>

      {/* Low-opacity (25%) Sri Yantra sacred geometry */}
      <g
        transform={`translate(${CANVAS.cx}, ${CANVAS.cy}) scale(${geometryScale}) rotate(${slowRotation}) translate(${-CANVAS.cx}, ${-CANVAS.cy})`}
        opacity={geometryOpacity}
        fill="none"
        stroke={PALETTE.gold}
      >
        {/* Outer Bhupura subtle sacred square */}
        <rect
          x={CANVAS.cx - 454}
          y={CANVAS.cy - 454}
          width={908}
          height={908}
          strokeWidth={1.3}
          strokeDasharray={3632}
          strokeDashoffset={3632 * (1 - traceProgress)}
        />
        <rect
          x={CANVAS.cx - 438}
          y={CANVAS.cy - 438}
          width={876}
          height={876}
          strokeWidth={0.9}
          strokeDasharray={3504}
          strokeDashoffset={3504 * (1 - traceProgress)}
        />

        {/* Concentric lotus boundary circles */}
        <circle
          cx={CANVAS.cx}
          cy={CANVAS.cy}
          r={422}
          strokeWidth={1.3}
          strokeDasharray={outerCircleC}
          strokeDashoffset={outerCircleC * (1 - traceProgress)}
        />
        <circle
          cx={CANVAS.cx}
          cy={CANVAS.cy}
          r={316}
          strokeWidth={1.2}
          strokeDasharray={innerCircleC}
          strokeDashoffset={innerCircleC * (1 - traceProgress)}
        />

        {/* 16-petal & 8-petal lotus rings */}
        {LOTUS_16.map((d, i) => (
          <path
            key={`l16-${i}`}
            d={d}
            strokeWidth={1.1}
            strokeDasharray={220}
            strokeDashoffset={
              220 *
              (1 -
                clampInterpolate(traceProgress, [0.15, 0.85], [0, 1], Easing.inOut(Easing.sin)))
            }
          />
        ))}
        {LOTUS_8.map((d, i) => (
          <path
            key={`l8-${i}`}
            d={d}
            strokeWidth={1.2}
            strokeDasharray={260}
            strokeDashoffset={
              260 *
              (1 -
                clampInterpolate(traceProgress, [0.1, 0.78], [0, 1], Easing.inOut(Easing.sin)))
            }
          />
        ))}

        {/* 9 interlocking triangles tracing sequentially */}
        {SRI_YANTRA_TRIANGLES.map((tri) => {
          const localTrace = clampInterpolate(
            traceProgress,
            [tri.delay, Math.min(1, tri.delay + 0.58)],
            [0, 1],
            Easing.inOut(Easing.sin)
          );
          return (
            <polygon
              key={tri.id}
              points={tri.points}
              strokeWidth={1.35}
              strokeDasharray={tri.perimeter}
              strokeDashoffset={tri.perimeter * (1 - localTrace)}
            />
          );
        })}
      </g>

      {/* Vast open dark circular sanctuary at center */}
      <circle
        cx={CANVAS.cx}
        cy={CANVAS.cy}
        r={245 + expandProgress * 90}
        fill="url(#s4-center-void)"
      />
      <circle
        cx={CANVAS.cx}
        cy={CANVAS.cy}
        r={165 + expandProgress * 120 + breath * 4}
        fill="none"
        stroke={PALETTE.gold}
        strokeWidth={1.1}
        strokeOpacity={0.28 * (1 - expandProgress * 0.4)}
        strokeDasharray={centerRingC}
        strokeDashoffset={centerRingC * (1 - traceProgress)}
      />

      {/* Refined gold Sanskrit quoteText (only displayed in Scene 4 if present) */}
      {scene.quoteText ? (
        <g opacity={quoteOpacity}>
          <text
            x={CANVAS.cx}
            y={CANVAS.cy + 10}
            textAnchor="middle"
            fill={PALETTE.gold}
            fontSize={38}
            fontWeight={400}
            letterSpacing="0.04em"
            fontFamily='"Noto Serif Devanagari", "Cormorant Garamond", "Georgia", serif'
            filter="url(#s4-quote-glow)"
          >
            {scene.quoteText}
          </text>
          <line
            x1={CANVAS.cx - 110}
            y1={CANVAS.cy + 42}
            x2={CANVAS.cx + 110}
            y2={CANVAS.cy + 42}
            stroke={PALETTE.gold}
            strokeWidth={0.9}
            strokeOpacity={0.42}
          />
        </g>
      ) : null}
    </NocturneCanvas>
  );
};

export default Scene4;
