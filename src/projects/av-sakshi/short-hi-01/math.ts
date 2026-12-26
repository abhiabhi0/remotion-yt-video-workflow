/**
 * Pure deterministic math, easing, PRNG, and 3D perspective projection helpers.
 * Zero Date.now() / Math.random() calls anywhere in the render path.
 */

export const W = 1080;
export const H = 1920;
export const CX = 540;
export const CY = 960;

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const prog = (t: number, start: number, end: number): number => {
  if (end <= start) return t >= end ? 1 : 0;
  return clamp01((t - start) / (end - start));
};

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const easeOutCubic = (x: number): number => {
  const t = clamp01(x);
  return 1 - Math.pow(1 - t, 3);
};

export const easeInCubic = (x: number): number => {
  const t = clamp01(x);
  return t * t * t;
};

export const easeInOutCubic = (x: number): number => {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

export const easeOutExpo = (x: number): number => {
  const t = clamp01(x);
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
};

export const easeInExpo = (x: number): number => {
  const t = clamp01(x);
  return t === 0 ? 0 : Math.pow(2, 10 * t - 10);
};

export const easeInOutQuart = (x: number): number => {
  const t = clamp01(x);
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
};

export const easeOutBack = (x: number, overshoot = 1.45): number => {
  const t = clamp01(x);
  const c3 = overshoot + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + overshoot * Math.pow(t - 1, 2);
};

export const smoothstep = (x: number): number => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};

/** Deterministic hash in [0, 1) */
export const hash1 = (n: number): number => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

export const hash2 = (n: number): number => {
  const x = Math.sin(n * 269.5 + 183.3) * 43758.5453123;
  return x - Math.floor(x);
};

/** Continuous pseudo-noise wave suitable for camera micro-tremor */
export const waveNoise = (t: number, seed = 1): number =>
  0.55 * Math.sin(t * 17.3 + seed * 3.1) +
  0.3 * Math.sin(t * 31.7 + seed * 7.9) +
  0.15 * Math.sin(t * 53.1 + seed * 11.4);

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface Proj2 {
  x: number;
  y: number;
  s: number;
  z: number;
}

export interface Camera3D {
  x: number;
  y: number;
  z: number;
  fov: number;
  cx?: number;
  cy?: number;
  pitch?: number;
  yaw?: number;
  roll?: number;
}

export const rotateVec3 = (
  p: Vec3,
  rx: number,
  ry: number,
  rz: number,
): Vec3 => {
  let { x, y, z } = p;
  if (rx !== 0) {
    const c = Math.cos(rx);
    const s = Math.sin(rx);
    const ny = y * c - z * s;
    const nz = y * s + z * c;
    y = ny;
    z = nz;
  }
  if (ry !== 0) {
    const c = Math.cos(ry);
    const s = Math.sin(ry);
    const nx = x * c + z * s;
    const nz = -x * s + z * c;
    x = nx;
    z = nz;
  }
  if (rz !== 0) {
    const c = Math.cos(rz);
    const s = Math.sin(rz);
    const nx = x * c - y * s;
    const ny = x * s + y * c;
    x = nx;
    y = ny;
  }
  return { x, y, z };
};

export const project3D = (p: Vec3, cam: Camera3D): Proj2 | null => {
  let x = p.x - cam.x;
  let y = p.y - cam.y;
  let z = p.z - cam.z;

  if (cam.yaw) {
    const c = Math.cos(-cam.yaw);
    const s = Math.sin(-cam.yaw);
    const nx = x * c + z * s;
    const nz = -x * s + z * c;
    x = nx;
    z = nz;
  }
  if (cam.pitch) {
    const c = Math.cos(-cam.pitch);
    const s = Math.sin(-cam.pitch);
    const ny = y * c - z * s;
    const nz = y * s + z * c;
    y = ny;
    z = nz;
  }
  if (cam.roll) {
    const c = Math.cos(-cam.roll);
    const s = Math.sin(-cam.roll);
    const nx = x * c - y * s;
    const ny = x * s + y * c;
    x = nx;
    y = ny;
  }

  if (z <= 8) return null;
  const s = cam.fov / z;
  return {
    x: (cam.cx ?? CX) + x * s,
    y: (cam.cy ?? CY) + y * s,
    s,
    z,
  };
};

/** 8 vertices of a centered axis-aligned box of full dimensions (w, h, d) */
export const boxVertices = (w: number, h: number, d: number): Vec3[] => {
  const hw = w * 0.5;
  const hh = h * 0.5;
  const hd = d * 0.5;
  return [
    { x: -hw, y: -hh, z: -hd },
    { x: hw, y: -hh, z: -hd },
    { x: hw, y: hh, z: -hd },
    { x: -hw, y: hh, z: -hd },
    { x: -hw, y: -hh, z: hd },
    { x: hw, y: -hh, z: hd },
    { x: hw, y: hh, z: hd },
    { x: -hw, y: hh, z: hd },
  ];
};

/** 6 quad faces ordered outward for painter's sorting */
export const BOX_FACES: readonly { indices: readonly [number, number, number, number]; normal: Vec3; shade: number }[] = [
  { indices: [0, 1, 2, 3], normal: { x: 0, y: 0, z: -1 }, shade: 1.0 }, // front
  { indices: [5, 4, 7, 6], normal: { x: 0, y: 0, z: 1 }, shade: 0.42 }, // back
  { indices: [4, 0, 3, 7], normal: { x: -1, y: 0, z: 0 }, shade: 0.68 }, // left
  { indices: [1, 5, 6, 2], normal: { x: 1, y: 0, z: 0 }, shade: 0.56 }, // right
  { indices: [4, 5, 1, 0], normal: { x: 0, y: -1, z: 0 }, shade: 1.15 }, // top
  { indices: [3, 2, 6, 7], normal: { x: 0, y: 1, z: 0 }, shade: 0.35 }, // bottom
];

export const BOX_EDGES: readonly [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

export const pointsToSvg = (pts: readonly Proj2[]): string =>
  pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

/** Safe energy lookup by fractional second */
export const sampleEnergy = (
  energy: readonly number[],
  sec: number,
  fps: number,
): number => {
  if (energy.length === 0) return 0.3;
  const idx = sec * fps;
  const i0 = Math.max(0, Math.min(energy.length - 1, Math.floor(idx)));
  const i1 = Math.max(0, Math.min(energy.length - 1, i0 + 1));
  const f = idx - Math.floor(idx);
  return lerp(energy[i0], energy[i1], f);
};
