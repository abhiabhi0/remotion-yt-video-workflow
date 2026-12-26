import * as THREE from "three";
import type { CameraState, QualityConfig, QualityProfile } from "./types";

export const AIM_WIDTH = 1080;
export const AIM_HEIGHT = 1920;
export const AIM_FPS = 30;
export const AIM_AUDIO_SRC = "av-aim-of-yoga/short-hi-01/voiceover.wav";
export const AIM_DATA_DIR = "av-aim-of-yoga/short-hi-01";
export const AIM_CAPTION_PLAN_SRC = `${AIM_DATA_DIR}/caption-plan.json`;
export const AIM_FULL_DURATION_SEC = 58.050438;
export const AIM_FULL_FRAMES = 1742; // Math.ceil(58.050438 * 30)

/**
 * Stage 3 opening prototype boundary: end of S02 ("ईश्वर के साथ पूर्ण एकता।"),
 * exact frame 356 (11.866667 s), giving the complete arc:
 * Inner Peace -> Anger & Desire -> First Revelation Pull-Back -> Union Mandala.
 */
export const AIM_PROTOTYPE_FRAMES = 356;

export const PALETTE = {
  indigoVoid: "#060914",
  indigoDeep: "#0B1026",
  gold: "#F5BD55",
  amber: "#DE7C32",
  ivory: "#FFF1CE",
  violet: "#7254D8",
  crimson: "#B83D42",
  crimsonText: "#FF8A8E",
} as const;

export const QUALITY_CONFIGS: Readonly<Record<QualityProfile, QualityConfig>> = {
  preview: {
    profile: "preview",
    particleCount: 13200, // 10,000 cosmos/core/shells + 3,200 dedicated meditator figure
    ribbonCount: 130,
    ribbonSegments: 20,
    curlOctaves: 2,
    hopfTubeSegments: 260,
    lissajousSegments: 220,
    torusRoseSegmentsU: 120,
    torusRoseSegmentsV: 24,
    hypotrochoidSegments: 240,
    lotusPetalCount: 24,
    lotusSegU: 12,
    lotusSegV: 8,
    dprCap: 1.0,
  },
  final: {
    profile: "final",
    particleCount: 30000, // 24,000 cosmos/core/shells + 6,000 dedicated meditator figure
    ribbonCount: 240,
    ribbonSegments: 32,
    curlOctaves: 3,
    hopfTubeSegments: 360,
    lissajousSegments: 320,
    torusRoseSegmentsU: 180,
    torusRoseSegmentsV: 32,
    hypotrochoidSegments: 360,
    lotusPetalCount: 36,
    lotusSegU: 16,
    lotusSegV: 10,
    dprCap: 1.0,
  },
};

/** Deterministic Mulberry32 PRNG — identical sequence across every scrub and worker. */
export function createSeededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/** Interpolate distance/magnification in log-space for constant apparent camera speed. */
export const logLerp = (from: number, to: number, t: number): number =>
  from * Math.pow(to / from, clamp01(t));

export const prog = (t: number, start: number, end: number): number => {
  if (end <= start) return t >= end ? 1 : 0;
  return clamp01((t - start) / (end - start));
};

export const smoothstep = (x: number): number => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};

export const smootherstep = (x: number): number => {
  const t = clamp01(x);
  return t * t * t * (t * (t * 6 - 15) + 10);
};

export const easeOutCubic = (x: number): number => {
  const t = clamp01(x);
  return 1 - (1 - t) ** 3;
};

export const easeInOutCubic = (x: number): number => {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
};

export const easeOutExpo = (x: number): number => {
  const t = clamp01(x);
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
};

/** C2-continuous symmetric acceleration-coast-brake curve (zero velocity/accel corners). */
export function easeC2(t: number, a: number, b: number): number {
  const u = prog(t, a, b);
  const ramp = 0.3;
  const x = Math.min(u, 1 - u);
  const v = x / ramp;
  const d =
    (x < ramp ? ramp * v ** 3 * (1 - v / 2) : x - ramp / 2) / (1 - ramp);
  return u < 0.5 ? d : 1 - d;
}

/** Smooth bell pulse rising from 0 -> 1 around peak and easing back to 0. */
export function smoothPulse(
  t: number,
  start: number,
  peak: number,
  end: number,
): number {
  if (t <= start || t >= end) return 0;
  if (t < peak) return smootherstep(prog(t, start, peak));
  return 1 - smootherstep(prog(t, peak, end));
}

export interface CameraKeyframe {
  readonly frame: number;
  /** Spherical orbit around target: radius in log-interpolated world units */
  readonly radius: number;
  /** Azimuth in radians around Y axis */
  readonly azimuth: number;
  /** Elevation in radians from XZ plane */
  readonly elevation: number;
  /** Vertical focal target offset (negative Y moves hero slightly HIGHER on 9:16 frame, away from captions!) */
  readonly targetY: number;
  readonly targetX: number;
  readonly fov: number;
}

/**
 * Evaluates a smooth continuous Catmull-Rom + log-radius camera trajectory.
 * Guarantees continuous position, tangent, and velocity across all beats (zero snaps).
 */
export function evaluateSphericalCamera(
  frame: number,
  keyframes: readonly CameraKeyframe[],
): CameraState {
  if (frame <= keyframes[0].frame) {
    return sphericalToPose(keyframes[0]);
  }
  const last = keyframes[keyframes.length - 1];
  if (frame >= last.frame) {
    return sphericalToPose(last);
  }

  let idx = 0;
  for (let i = 0; i < keyframes.length - 1; i++) {
    if (frame >= keyframes[i].frame && frame <= keyframes[i + 1].frame) {
      idx = i;
      break;
    }
  }

  const k0 = keyframes[Math.max(0, idx - 1)];
  const k1 = keyframes[idx];
  const k2 = keyframes[idx + 1];
  const k3 = keyframes[Math.min(keyframes.length - 1, idx + 2)];

  const rawU = prog(frame, k1.frame, k2.frame);
  // Blend linear progress with gentle smootherstep so segments connect fluidly without stalling at midpoints
  const u = lerp(rawU, smootherstep(rawU), 0.35);

  const catmull = (p0: number, p1: number, p2: number, p3: number, t: number) => {
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      0.5 *
      (2 * p1 +
        (-p0 + p2) * t +
        (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
        (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
    );
  };

  // Interpolate log(radius) via Catmull-Rom so dramatic pull-backs feel truly cinematic & constant-speed
  const logR = catmull(
    Math.log(k0.radius),
    Math.log(k1.radius),
    Math.log(k2.radius),
    Math.log(k3.radius),
    u,
  );
  const radius = Math.exp(logR);
  const azimuth = catmull(k0.azimuth, k1.azimuth, k2.azimuth, k3.azimuth, u);
  const elevation = catmull(
    k0.elevation,
    k1.elevation,
    k2.elevation,
    k3.elevation,
    u,
  );
  const targetY = catmull(k0.targetY, k1.targetY, k2.targetY, k3.targetY, u);
  const targetX = catmull(k0.targetX, k1.targetX, k2.targetX, k3.targetX, u);
  const fov = catmull(k0.fov, k1.fov, k2.fov, k3.fov, u);

  return sphericalToPose({
    frame,
    radius,
    azimuth,
    elevation,
    targetX,
    targetY,
    fov,
  });
}

function sphericalToPose(k: CameraKeyframe): CameraState {
  const cosEl = Math.cos(k.elevation);
  const px = k.targetX + k.radius * cosEl * Math.sin(k.azimuth);
  const py = k.targetY + k.radius * Math.sin(k.elevation);
  const pz = k.radius * cosEl * Math.cos(k.azimuth);
  return {
    position: [px, py, pz],
    target: [k.targetX, k.targetY, 0],
    fov: k.fov,
  };
}

/** Deterministic golden-angle Fibonacci unit sphere coordinate. */
export const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

export function fibonacciSpherePoint(
  index: number,
  total: number,
  radius: number,
  out: THREE.Vector3,
): THREE.Vector3 {
  const y = 1 - (index / Math.max(1, total - 1)) * 2;
  const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = GOLDEN_ANGLE * index;
  return out.set(
    Math.cos(theta) * rAtY * radius,
    y * radius,
    Math.sin(theta) * rAtY * radius,
  );
}
