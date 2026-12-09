import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  CANVAS,
  MEDITATOR_PATHS,
  MeditatorLinework,
  NocturneCanvas,
  PALETTE,
  ROOM_CUBE_SEGMENTS,
  clampInterpolate,
  useBreath,
  useSceneFade,
} from './Shared';

interface SoundEmitter {
  id: string;
  cx: number;
  cy: number;
  periodSec: number;
  phaseOffset: number;
  maxRadius: number;
  minRadius: number;
}

// Sound waves enter from left, right, and upper-right edges and fade out
// well before reaching the centered meditator at (960, 560).
const SOUND_EMITTERS: readonly SoundEmitter[] = [
  { id: 'left', cx: -60, cy: 520, periodSec: 7.5, phaseOffset: 0.0, minRadius: 120, maxRadius: 680 },
  { id: 'right', cx: 1980, cy: 490, periodSec: 8.5, phaseOffset: 2.8, minRadius: 120, maxRadius: 680 },
  { id: 'top-left', cx: 240, cy: -80, periodSec: 9.2, phaseOffset: 4.9, minRadius: 100, maxRadius: 560 },
];

/**
 * Scene 5: Awareness of Form (78.0s–107.5s, 885 frames)
 * Clean geometric 3D-perspective room cube in crisp antique gold (#D4AF37)
 * hairlines enclosing the seated saffron (#FF9933) silhouette, with subtle
 * concentric sound-wave arcs entering from the frame edges and fading
 * completely before touching the figure.
 */
const Scene5: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 45, 45);
  const breath = useBreath(8);

  // Room structure settles firmly into grounded presence
  const roomLineOpacity = clampInterpolate(
    frame,
    [0, 90],
    [0.25, 0.58],
    Easing.inOut(Easing.sin)
  );

  // Grounding weight shadow beneath the seated figure
  const groundOpacity = 0.24 + 0.06 * breath;

  return (
    <NocturneCanvas
      scenePrefix="s5"
      fadeOpacity={fadeOpacity}
      bgGlowCenterY="56%"
      bgGlowRadius="58%"
      defs={
        <>
          <radialGradient id="s5-saffron-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PALETTE.saffron} stopOpacity={0.34} />
            <stop offset="55%" stopColor={PALETTE.saffron} stopOpacity={0.1} />
            <stop offset="100%" stopColor={PALETTE.bg} stopOpacity={0} />
          </radialGradient>

          <radialGradient id="s5-floor-anchor" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={PALETTE.gold} stopOpacity={0.35} />
            <stop offset="100%" stopColor={PALETTE.bg} stopOpacity={0} />
          </radialGradient>

          <filter id="s5-saffron-blur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="14" />
          </filter>

          <filter id="s5-line-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </>
      }
    >
      {/* Subtle concentric sound-wave arcs entering from frame edges */}
      <g fill="none">
        {SOUND_EMITTERS.map((emitter) =>
          [0, 1, 2].map((ringIdx) => {
            const localCycle =
              ((t + emitter.phaseOffset + ringIdx * (emitter.periodSec / 3)) %
                emitter.periodSec) /
              emitter.periodSec;
            const r =
              emitter.minRadius +
              localCycle * (emitter.maxRadius - emitter.minRadius);
            // Smooth fade-in near edge and complete dissolve before touching figure
            const ringOpacity = clampInterpolate(
              localCycle,
              [0, 0.22, 0.65, 1],
              [0, 0.22, 0.14, 0],
              Easing.inOut(Easing.sin)
            );

            return (
              <circle
                key={`${emitter.id}-${ringIdx}`}
                cx={emitter.cx}
                cy={emitter.cy}
                r={r}
                stroke={ringIdx === 1 ? PALETTE.gold : PALETTE.mist}
                strokeWidth={1.25}
                strokeOpacity={ringOpacity}
              />
            );
          })
        )}
      </g>

      {/* Clean 3D-perspective room cube in crisp antique gold hairlines */}
      <g>
        {ROOM_CUBE_SEGMENTS.map((seg) => {
          const baseOp =
            seg.group === 'back'
              ? roomLineOpacity
              : seg.group === 'corner'
                ? roomLineOpacity * 0.78
                : roomLineOpacity * 0.42;
          return (
            <line
              key={seg.id}
              x1={seg.x1}
              y1={seg.y1}
              x2={seg.x2}
              y2={seg.y2}
              stroke={PALETTE.gold}
              strokeWidth={seg.weight}
              strokeOpacity={baseOp}
            />
          );
        })}

        {/* Subtle corner anchor joints on the back wall */}
        {[
          [520, 230],
          [1400, 230],
          [520, 740],
          [1400, 740],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={2.5}
            fill={PALETTE.gold}
            opacity={roomLineOpacity * 0.9}
          />
        ))}
      </g>

      {/* Grounded floor presence beneath the seated figure */}
      <ellipse
        cx={CANVAS.cx}
        cy={744}
        rx={225}
        ry={16}
        fill="url(#s5-floor-anchor)"
        opacity={groundOpacity}
      />

      {/* Seated saffron glowing silhouette */}
      <g>
        <circle
          cx={CANVAS.cx}
          cy={580}
          r={220 + 14 * breath}
          fill="url(#s5-saffron-aura)"
          opacity={0.85 + 0.15 * breath}
        />
        <path
          d={MEDITATOR_PATHS.closedBody}
          fill={PALETTE.saffron}
          fillOpacity={0.14 + 0.04 * breath}
          filter="url(#s5-saffron-blur)"
        />
        <MeditatorLinework
          stroke={PALETTE.saffron}
          strokeWidth={2.2}
          opacity={0.78}
          fill={PALETTE.saffron}
          fillOpacity={0.07}
          filter="url(#s5-line-glow)"
        />
      </g>
    </NocturneCanvas>
  );
};

export default Scene5;
