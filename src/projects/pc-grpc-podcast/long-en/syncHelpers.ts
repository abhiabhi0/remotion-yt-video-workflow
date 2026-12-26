import { Easing, interpolate, spring } from 'remotion';

export const CLAMP = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

export function progressSec(
  absSec: number,
  startSec: number,
  endSec: number,
  easing: (t: number) => number = Easing.out(Easing.cubic),
): number {
  if (endSec <= startSec) return absSec >= startSec ? 1 : 0;
  return interpolate(absSec, [startSec, endSec], [0, 1], {
    ...CLAMP,
    easing,
  });
}

export function springAtSec(
  absFrame: number,
  fps: number,
  cueSec: number,
  damping = 20,
  stiffness = 170,
): number {
  const startFrame = Math.round(cueSec * fps);
  if (absFrame < startFrame) return 0;
  return spring({
    frame: absFrame - startFrame,
    fps,
    config: { damping, stiffness, mass: 0.9 },
  });
}

export function fadeInOutSec(
  absSec: number,
  inStart: number,
  inEnd: number,
  outStart: number,
  outEnd: number,
): number {
  const fin = progressSec(absSec, inStart, inEnd);
  const fout = 1 - progressSec(absSec, outStart, outEnd, Easing.in(Easing.cubic));
  return Math.min(fin, fout);
}
