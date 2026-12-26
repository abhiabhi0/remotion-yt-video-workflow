import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { ANGER_PALETTE, EASE_SETTLE, GRADE_FILTERS, type GradeKey } from './theme';

export interface KenBurnsProps {
  src: string;
  grade: GradeKey;
  durationInFrames: number;
  /** Starting scale (>= 1.0). Clamped upward internally if shift needs extra overscan. */
  startScale?: number;
  /** Ending scale (>= 1.0). Clamped upward internally if shift needs extra overscan. */
  endScale?: number;
  /** Horizontal shift in percent of frame width at start (+right, -left). */
  startX?: number;
  /** Horizontal shift in percent of frame width at end (+right, -left). */
  endX?: number;
  /** Vertical shift in percent of frame height at start (+down, -up). */
  startY?: number;
  /** Vertical shift in percent of frame height at end (+down, -up). */
  endY?: number;
  /** Focal origin in % of element box (e.g. { x: 48, y: 40 }). */
  focalPoint?: { x: number; y: number };
  /** Minimum overscan safety multiplier (default 1.02 to guarantee zero edge leak). */
  overscan?: number;
  /** Optional custom easing function (defaults to linear). */
  easing?: (t: number) => number;
  /** Optional local frame where push/pull accelerates meaningfully (e.g. spoken keyword). */
  emphasisFrame?: number;
  /** Share of motion completed by emphasisFrame (default 0.28). */
  emphasisProgress?: number;
  /** Optional multiply color tint overlay. */
  tintColor?: string;
}

/**
 * Reusable, deterministic, edge-safe Ken Burns still-image component.
 * Mathematically clamps translation against transformOrigin & scale so background
 * pixels can never appear at frame edges during any scale/pan/diagonal move.
 */
export const KenBurnsImage: React.FC<KenBurnsProps> = ({
  src,
  grade,
  durationInFrames,
  startScale = 1.02,
  endScale = 1.08,
  startX = 0,
  endX = 0,
  startY = 0,
  endY = 0,
  focalPoint = { x: 50, y: 50 },
  overscan = 1.02,
  easing = (t) => t,
  emphasisFrame,
  emphasisProgress = 0.28,
  tintColor,
}) => {
  const frame = useCurrentFrame();
  const last = Math.max(1, durationInFrames - 1);
  const u = Math.min(1, Math.max(0, frame / last));
  // One continuous velocity curve. Do not ease to a stop halfway through a push.
  const beat = emphasisFrame === undefined ? 0 : emphasisFrame / last;
  const power = beat > 0 && beat < 1 ? Math.log(emphasisProgress) / Math.log(beat) : 1;
  const rawProgress = emphasisFrame === undefined ? easing(u) : u ** power;

  const fx = Math.max(0, Math.min(100, focalPoint.x)) / 100;
  const fy = Math.max(0, Math.min(100, focalPoint.y)) / 100;

  const baseScale = interpolate(rawProgress, [0, 1], [startScale, endScale]);
  const rawTx = interpolate(rawProgress, [0, 1], [startX, endX]);
  const rawTy = interpolate(rawProgress, [0, 1], [startY, endY]);

  // Compute exact minimum scale required so translating (rawTx%, rawTy%) around (fx, fy)
  // never exposes any edge of the 1920x1080 container (with 0.4% breathing margin).
  const reqLeft = rawTx > 0 && fx > 0.01 ? 1 + (rawTx / 100 + 0.004) / fx : 1;
  const reqRight = rawTx < 0 && fx < 0.99 ? 1 + (-rawTx / 100 + 0.004) / (1 - fx) : 1;
  const reqTop = rawTy > 0 && fy > 0.01 ? 1 + (rawTy / 100 + 0.004) / fy : 1;
  const reqBottom = rawTy < 0 && fy < 0.99 ? 1 + (-rawTy / 100 + 0.004) / (1 - fy) : 1;

  const safeScale = Math.max(baseScale, overscan, reqLeft, reqRight, reqTop, reqBottom);

  return (
    <AbsoluteFill style={{ backgroundColor: ANGER_PALETTE.charcoal, overflow: 'hidden' }}>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: `${focalPoint.x}% ${focalPoint.y}%`,
          filter: GRADE_FILTERS[grade],
          transform: `translate3d(${rawTx.toFixed(3)}%, ${rawTy.toFixed(3)}%, 0) scale(${safeScale.toFixed(4)})`,
          transformOrigin: `${focalPoint.x}% ${focalPoint.y}%`,
          willChange: 'transform',
        }}
      />
      {tintColor ? (
        <AbsoluteFill
          style={{
            backgroundColor: tintColor,
            mixBlendMode: 'multiply',
            pointerEvents: 'none',
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

export type TransitionMode = 'hard' | 'dissolve' | 'luminance' | 'focus';

interface ShotTransitionProps {
  mode: TransitionMode;
  /** Entrance transition length in frames (ignored for 'hard'). */
  durationFrames?: number;
  children: React.ReactNode;
}

/**
 * Deterministic storytelling transition wrapper placed INSIDE the incoming <Sequence>.
 * Pair overlapping modes ('dissolve', 'luminance', 'focus') by extending the outgoing
 * sibling's Sequence durationInFrames by +durationFrames underneath so there is
 * zero charcoal/black dip and zero timeline drift.
 */
export const ShotTransition: React.FC<ShotTransitionProps> = ({
  mode,
  durationFrames = 14,
  children,
}) => {
  const frame = useCurrentFrame();

  if (mode === 'hard' || durationFrames <= 0) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }

  // Incoming opacity over a fully opaque outgoing plate preserves luminance.
  // Short optical joins for inserts, longer light matches for near-identical exposures.
  const length = Math.min(durationFrames, mode === 'luminance' ? 19 : mode === 'focus' ? 8 : 14);
  const p = interpolate(frame, [0, Math.max(1, length - 1)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_SETTLE,
  });
  return <AbsoluteFill style={{ opacity: p }}>{children}</AbsoluteFill>;
};
