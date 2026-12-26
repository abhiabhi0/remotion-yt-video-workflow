import { Easing, interpolate } from 'remotion';

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function ramp(frame: number, startFrame: number, endFrame: number): number {
  if (endFrame <= startFrame) return frame >= startFrame ? 1 : 0;
  return interpolate(frame, [startFrame, endFrame], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}

export function settleIn(frame: number, startFrame: number, durationFrames = 18): number {
  return interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}

export function fadeOut(frame: number, startFrame: number, durationFrames = 14): number {
  return 1 - ramp(frame, startFrame, startFrame + durationFrames);
}

/** Visible window: fades in smoothly, optionally fades out cleanly. */
export function beatOpacity(
  frame: number,
  inStart: number,
  outStart?: number,
  fadeInFrames = 14,
  fadeOutFrames = 14,
): number {
  const enter = settleIn(frame, inStart, fadeInFrames);
  if (outStart === undefined) return enter;
  return enter * fadeOut(frame, outStart, fadeOutFrames);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Deterministic pseudo-random in [0, 1) */
export function seeded(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function loopProgress(frame: number, startFrame: number, periodFrames: number): number {
  if (frame < startFrame || periodFrames <= 0) return 0;
  return ((frame - startFrame) % periodFrames) / periodFrames;
}
