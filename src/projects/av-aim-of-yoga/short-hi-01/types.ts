import type { AngerHiCaptionPlan } from "../../av-anger/short-hi-01/types";

export type QualityProfile = "preview" | "final";

export interface QualityConfig {
  readonly profile: QualityProfile;
  readonly particleCount: number;
  readonly ribbonCount: number;
  readonly ribbonSegments: number;
  readonly curlOctaves: number;
  readonly hopfTubeSegments: number;
  readonly lissajousSegments: number;
  readonly torusRoseSegmentsU: number;
  readonly torusRoseSegmentsV: number;
  readonly hypotrochoidSegments: number;
  readonly lotusPetalCount: number;
  readonly lotusSegU: number;
  readonly lotusSegV: number;
  readonly dprCap: number;
}

export interface Vec3Tuple {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export interface CameraState {
  readonly position: readonly [number, number, number];
  readonly target: readonly [number, number, number];
  readonly fov: number;
}

/**
 * Complete deterministic animation state for any single frame t = frame / fps.
 * Zero history dependency: arbitrary frame seeking evaluates the exact same struct.
 */
export interface FilmState {
  readonly frame: number;
  readonly timeSec: number;
  /** 0 = initial controlled agitation, 1 = settled inner calm (शांत f43) */
  readonly peaceSettle: number;
  /** Core Fibonacci / Hopf weave breathing amplitude */
  readonly coreBreath: number;
  /** 0 = swirling particles around center, 1 = formed recognizable Padmasana silhouette */
  readonly meditatorForm: number;
  /** Calm diaphragmatic breathing phase in [-1, 1] */
  readonly meditatorBreath: number;
  /** Curl-noise turbulence magnitude on core/mid filaments */
  readonly curlAmp: number;
  /** Localized anger wave & crimson-amber surge (क्रोध f79 -> समाप्त f87..96) */
  readonly angerIntensity: number;
  /** Expanding radial shockwave radius during क्रोध */
  readonly angerWaveRadius: number;
  /** Competing desire attractors strength (इच्छाओं f110..158 -> converge on नियंत्रण f139) */
  readonly desirePull: number;
  /** 0 = three competing off-axis attractors, 1 = converged to center */
  readonly desireConverge: number;
  /** Three 3D attractor coordinates representing competing desires */
  readonly attractorA: readonly [number, number, number];
  readonly attractorB: readonly [number, number, number];
  readonly attractorC: readonly [number, number, number];
  /** Two equatorial containment rings clamping down on नियंत्रण (f139) */
  readonly containmentLock: number;
  /** Reveal opacity for the 4 giant nested outer shells (M03 pullback f158..227) */
  readonly shellReveal: readonly [number, number, number, number];
  /** Integration illumination [L1 Mind, L2 Heart, L3 Desire, L4 Physical] in [0..1] */
  readonly shellLit: readonly [number, number, number, number];
  /** Regional illumination on meditator [spiritualCrown, mind/head, heart, lower/physical] */
  readonly regionLit: readonly [number, number, number, number];
  /** Z-depth / radial architectural stratum separation (M05 f356..419) */
  readonly shellExplode: number;
  /** Relapse outer turbulence intensity around calm inner figure (M07 f734..971) */
  readonly relapseIntensity: number;
  /** Expanding spherical golden transformation wavefront (M08 f971..1175) */
  readonly waveRadius: number;
  readonly waveStrength: number;
  /** Daily-life tri-stream accents [thought, feeling, action] in M09 */
  readonly triStream: readonly [number, number, number];
  /** Parametric 3D lotus bloom [0..1] and opacity [0..1] in M08->M10 */
  readonly lotusBloom: number;
  readonly lotusOpacity: number;
  /** Perimeter verification sweep radius in S10 ("अछूता न रहे") */
  readonly verifyPulseRadius: number;
  /** Boundary dissolution toward unified cosmos (M10 f1557..1741) */
  readonly dissolve: number;
  /** Smooth convergence back toward M01 Frame 0 opening pose (f1688..1741) */
  readonly loopReturn: number;
  /** Dim illumination sweeping outward from core into inner shell edges during reveal */
  readonly revealPulseRadius: number;
  /** Inward golden spiral convergence toward Bindu (M04 श्री अरविंदो f227 -> पूर्ण एकता f337) */
  readonly unionConvergence: number;
  /** Polar SDF 12-fold mathematical mandala bloom & opacity */
  readonly mandalaBloom: number;
  readonly mandalaOpacity: number;
  /** Overall core luminous energy multiplier (gentle shouldered highlight) */
  readonly coreRadiance: number;
  /** Subtle violet-to-gold harmonic tint shift across M01 -> M10 */
  readonly harmonyTint: number;
  /** Continuous orbital phase angle driving silky rotation without linear resets */
  readonly spinAngle: number;
  /** Current continuous camera pose */
  readonly camera: CameraState;
  /** Active philosophical movement ID for diagnostics only (never rendered on screen) */
  readonly activeMovementId:
    | "M01"
    | "M02"
    | "M03"
    | "M04"
    | "M05"
    | "M06"
    | "M07"
    | "M08"
    | "M09"
    | "M10";
}

export type AimOfYogaCaptionPlan = AngerHiCaptionPlan;

export interface AimOfYogaProps {
  readonly audioSrc: string;
  readonly captionPlan: AimOfYogaCaptionPlan;
  readonly quality?: QualityProfile;
  readonly prototypeOnly?: boolean;
}
