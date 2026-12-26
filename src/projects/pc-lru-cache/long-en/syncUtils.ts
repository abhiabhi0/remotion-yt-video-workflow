import { Easing, interpolate } from 'remotion';

/** Smooth clamped 0..1 ramp over [startFrame, endFrame] */
export function ramp(
  frame: number,
  startFrame: number,
  endFrame: number,
): number {
  if (endFrame <= startFrame) {
    return frame >= startFrame ? 1 : 0;
  }
  return interpolate(frame, [startFrame, endFrame], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}

/** Fast-decelerating entrance curve (most travel in first frames, smooth settle) */
export function settleIn(
  frame: number,
  startFrame: number,
  durationFrames = 14,
): number {
  return interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}

/** Mix two numbers linearly */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Returns index of the latest mark whose startFrame <= absFrame */
export function activeMarkIndex(
  absFrame: number,
  marks: readonly number[],
): number {
  for (let i = marks.length - 1; i >= 0; i--) {
    if (absFrame >= marks[i]) return i;
  }
  return 0;
}

/** Convenience: convert seconds to exact integer frame at 30 fps */
export function secToFrame(sec: number, fps = 30): number {
  return Math.round(sec * fps);
}
