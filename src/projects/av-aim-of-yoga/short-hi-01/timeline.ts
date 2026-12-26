import {
  clamp01,
  easeC2,
  easeInOutCubic,
  easeOutCubic,
  evaluateSphericalCamera,
  lerp,
  prog,
  smoothPulse,
  smootherstep,
  type CameraKeyframe,
} from "./math";
import type { FilmState } from "./types";

/**
 * Full 1,742-frame (58.050438 s) continuous spherical camera choreography.
 *
 * Frames 0..356 preserve the EXACT APPROVED opening, Padmasana close-medium,
 * anger tilt, containment lock, First Revelation pull-back, and mandala reveal.
 * Frames 356..1741 evolve seamlessly through:
 * - M05 oblique stratum separation (f356..419)
 * - M06 progressive inner illumination orbit (f419..638)
 * - M07 sanctuary close-up -> urgent relapse pull-out (f638..971)
 * - M08 elevated 3/4 golden wavefront climb (f971..1175)
 * - M09 majestic 3D parametric lotus zenith & outer rim inspection (f1175..1557)
 * - M10 boundary dissolution -> smooth asymptotic return toward f0 pose (f1557..1741)
 */
const FULL_CAMERA_KEYS: readonly CameraKeyframe[] = [
  // --- APPROVED OPENING (M01 - M04) ---
  { frame: 0, radius: 5.15, azimuth: -0.24, elevation: 0.26, targetX: 0.05, targetY: -0.58, fov: 41 },
  { frame: 52, radius: 4.80, azimuth: 0.10, elevation: 0.22, targetX: 0.05, targetY: -0.56, fov: 40 },
  { frame: 86, radius: 5.15, azimuth: 0.30, elevation: 0.32, targetX: 0.05, targetY: -0.58, fov: 42 },
  { frame: 146, radius: 4.85, azimuth: 0.46, elevation: 0.24, targetX: 0.05, targetY: -0.56, fov: 40 },
  { frame: 164, radius: 4.92, azimuth: 0.50, elevation: 0.25, targetX: 0.05, targetY: -0.56, fov: 40 },
  { frame: 218, radius: 13.6, azimuth: 0.88, elevation: 0.35, targetX: 0.06, targetY: -1.16, fov: 46 },
  { frame: 248, radius: 12.1, azimuth: 0.56, elevation: 0.28, targetX: 0.06, targetY: -1.04, fov: 45 },
  { frame: 312, radius: 11.2, azimuth: 0.14, elevation: 0.12, targetX: 0.06, targetY: -1.18, fov: 44 },
  { frame: 356, radius: 10.65, azimuth: -0.02, elevation: 0.07, targetX: 0.06, targetY: -1.18, fov: 44 },

  // --- M05: Oblique layer separation ("लेकिन पूर्ण एकता का अर्थ क्या है?") ---
  { frame: 412, radius: 11.8, azimuth: 0.68, elevation: 0.30, targetX: 0.06, targetY: -1.12, fov: 45 },

  // --- M06: Partial realization ("आध्यात्मिक स्तर... मन और हृदय...") ---
  { frame: 495, radius: 7.4, azimuth: 0.42, elevation: 0.24, targetX: 0.05, targetY: -0.78, fov: 42 },
  { frame: 615, radius: 6.9, azimuth: -0.22, elevation: 0.18, targetX: 0.05, targetY: -0.72, fov: 42 },

  // --- M07: Calm meditation interior -> abrupt outer relapse pull-out! ---
  { frame: 706, radius: 4.55, azimuth: -0.08, elevation: 0.14, targetX: 0.04, targetY: -0.46, fov: 40 },
  { frame: 742, radius: 4.70, azimuth: 0.04, elevation: 0.15, targetX: 0.04, targetY: -0.48, fov: 40 },
  { frame: 816, radius: 11.8, azimuth: 0.72, elevation: 0.36, targetX: 0.06, targetY: -1.06, fov: 47 },
  { frame: 928, radius: 13.0, azimuth: 0.96, elevation: 0.28, targetX: 0.06, targetY: -1.12, fov: 46 },

  // --- M08: Integral Yoga golden wave propagation ("विचारों, भावनाओं, इच्छाओं, शारीरिक चेतना") ---
  { frame: 998, radius: 10.6, azimuth: 0.54, elevation: 0.26, targetX: 0.05, targetY: -0.96, fov: 44 },
  { frame: 1076, radius: 9.2, azimuth: -0.08, elevation: 0.28, targetX: 0.05, targetY: -0.84, fov: 43 },
  { frame: 1148, radius: 11.4, azimuth: -0.58, elevation: 0.42, targetX: 0.05, targetY: -1.02, fov: 45 },

  // --- M09: Philosophical Climax — 3D Parametric Lotus & Rim Verification ---
  { frame: 1260, radius: 8.6, azimuth: -0.34, elevation: 0.48, targetX: 0.05, targetY: -0.82, fov: 43 },
  { frame: 1368, radius: 7.4, azimuth: 0.08, elevation: 0.44, targetX: 0.05, targetY: -0.76, fov: 42 },
  { frame: 1468, radius: 9.8, azimuth: 0.44, elevation: 0.34, targetX: 0.05, targetY: -0.94, fov: 44 },
  { frame: 1544, radius: 11.4, azimuth: 0.16, elevation: 0.24, targetX: 0.05, targetY: -1.06, fov: 44 },

  // --- M10: Union with the Divine -> dissolution -> seamless return to Frame 0! ---
  { frame: 1640, radius: 9.8, azimuth: -0.14, elevation: 0.20, targetX: 0.05, targetY: -0.92, fov: 43 },
  { frame: 1704, radius: 6.9, azimuth: -0.22, elevation: 0.24, targetX: 0.05, targetY: -0.70, fov: 42 },
  { frame: 1741, radius: 5.15, azimuth: -0.24, elevation: 0.26, targetX: 0.05, targetY: -0.58, fov: 41 },
];

/**
 * Exact deterministic FilmState for every frame 0..1741 (30 fps).
 * Key word anchors from verified word-timestamps.json:
 *   S01: शांत f43, क्रोध f79, समाप्त f87, इच्छाओं f127, नियंत्रण f139, अंतिम लक्ष्य f192–208
 *   S02: श्री अरविंदो f229–244, पूर्ण एकता f337–355
 *   S03: अर्थ f400
 *   S04–S05: आध्यात्मिक स्तर f449–469, मन f568, हृदय f581, एक f617
 *   S06–S07: ध्यान f668, उपस्थिति f705, बाहर f751, इच्छाओं f790, भय f806, चिंताओं f824, संपूर्ण अस्तित्व f915–938
 *   S08: श्री अरविंदो f971, पूर्ण योग f994, विचारों f1044, भावनाओं f1059, इच्छाओं f1074, शारीरिक चेतना f1122–1142
 *   S09–S10: सोचते f1194, अनुभव f1223, कर्म f1295, दिव्यता f1348, अभिव्यक्ति f1365, अछूता f1532
 *   S11: केवल ध्यान f1606–1620, संपूर्ण अस्तित्व f1675–1697, दिव्यता f1709, जीना f1723
 */
export function computeFilmState(frame: number, fps: number): FilmState {
  const timeSec = frame / fps;

  // --- M01 - M04 (EXACT APPROVED OPENING) ---
  const peaceSettle = easeC2(frame, 8, 62);
  const coreBreath =
    0.032 * Math.sin(timeSec * 1.45) + 0.012 * Math.sin(timeSec * 2.6 + 0.7);
  const meditatorForm = 0.68 + 0.32 * easeC2(frame, 0, 50);
  const meditatorBreath = Math.sin(timeSec * 1.55);

  // Anger intensity: localized surge in M02a (क्रोध f79) AND outer relapse in M07 (इच्छाओं/भय/चिंताओं f751..940)
  const angerM02 = smoothPulse(frame, 63, 82, 114);
  const relapseIntensity =
    smootherstep(prog(frame, 744, 796)) *
    (1 - smootherstep(prog(frame, 1055, 1110)));
  const angerIntensity = clamp01(angerM02 + relapseIntensity * 0.72);
  const angerWaveRadius =
    frame < 160 ? prog(frame, 65, 116) * 4.2 : lerp(2.1, 4.4, prog(frame, 748, 860));

  // Competing desire attractors: M02b triad + M07 relapse outer agitation
  const desireM02 =
    smoothPulse(frame, 98, 128, 166) * 0.96 +
    smoothPulse(frame, 146, 152, 166) * 0.14;
  const desireM07 =
    smoothPulse(frame, 750, 818, 1095) * 0.88;
  const desirePull = clamp01(Math.max(desireM02, desireM07));
  const desireConverge =
    frame < 360
      ? easeInOutCubic(prog(frame, 134, 158))
      : easeInOutCubic(prog(frame, 1045, 1095));

  const attrSpreadBase =
    frame < 360
      ? lerp(2.05, 0.22, desireConverge) * (0.45 + 0.55 * clamp01(desirePull + 0.1))
      : lerp(3.15, 0.45, desireConverge);
  const attrTheta = timeSec * 1.05 + 0.45;
  const attractorA: [number, number, number] = [
    Math.cos(attrTheta) * attrSpreadBase,
    0.52 * Math.sin(attrTheta * 1.7) * (1 - desireConverge),
    Math.sin(attrTheta) * attrSpreadBase * 0.78,
  ];
  const attractorB: [number, number, number] = [
    Math.cos(attrTheta + (2 * Math.PI) / 3) * attrSpreadBase,
    -0.58 * Math.cos(attrTheta * 1.5 + 0.6) * (1 - desireConverge),
    Math.sin(attrTheta + (2 * Math.PI) / 3) * attrSpreadBase * 0.78,
  ];
  const attractorC: [number, number, number] = [
    Math.cos(attrTheta + (4 * Math.PI) / 3) * attrSpreadBase,
    0.64 * Math.sin(attrTheta * 1.3 + 2.1) * (1 - desireConverge),
    Math.sin(attrTheta + (4 * Math.PI) / 3) * attrSpreadBase * 0.78,
  ];

  // Containment rings clamp on नियंत्रण (f139), soften gently in M04
  const ringIn = easeOutCubic(prog(frame, 128, 152));
  const ringOut = easeInOutCubic(prog(frame, 232, 295));
  const containmentLock = clamp01(ringIn * (1 - 0.88 * ringOut));

  // Curl amplitude stays organically alive across all 58.05s!
  const baseCurl = lerp(0.56, 0.16, peaceSettle);
  const unionM04 = easeInOutCubic(prog(frame, 226, 336));
  const integralCalm = easeInOutCubic(prog(frame, 1020, 1170));
  const curlBase = lerp(
    baseCurl + angerM02 * 0.78 + desireM02 * (1 - desireConverge) * 0.34,
    0.09,
    unionM04 * 0.88,
  );
  const curlAmp = clamp01(
    lerp(
      curlBase + relapseIntensity * 0.62,
      0.075 + 0.04 * easeC2(frame, 1697, 1741),
      integralCalm * 0.9,
    ),
  );

  // Seamless tail return toward M01 opening feel
  const dissolve = easeC2(frame, 1557, 1702);
  const loopReturn = easeC2(frame, 1688, 1741);

  // Outer shells stay visible from M03 through M10 until soft dissolution
  const outerFade = 1 - 0.88 * dissolve;
  const shellReveal: readonly [number, number, number, number] = [
    Math.max(0.06, smootherstep(prog(frame, 150, 188)) * 0.96) * outerFade,
    smootherstep(prog(frame, 158, 198)) * 0.90 * outerFade,
    smootherstep(prog(frame, 166, 208)) * 0.86 * outerFade,
    smootherstep(prog(frame, 174, 220)) * 0.80 * outerFade,
  ];
  const revealPulseRadius = lerp(0.9, 5.2, easeOutCubic(prog(frame, 162, 238)));

  // M05 — Exploded oblique layer separation ("अर्थ क्या है?")
  const shellExplode = smoothPulse(frame, 356, 402, 466) * 1.15;

  // M06 partial illumination -> M07 relapse -> M08 FULL Integral Yoga wave sync!
  const l1Partial = easeC2(frame, 558, 594); // मन
  const l2Partial = easeC2(frame, 574, 614); // हृदय
  const l1Wave = easeC2(frame, 1036, 1068); // विचारों
  const l2Wave = easeC2(frame, 1052, 1084); // भावनाओं
  const l3Wave = easeC2(frame, 1068, 1106); // इच्छाओं (unknots crimson!)
  const l4Wave = easeC2(frame, 1114, 1152); // शारीरिक चेतना (heals Voronoi!)

  const shellLit: readonly [number, number, number, number] = [
    clamp01(Math.max(l1Partial * 0.82, l1Wave)),
    clamp01(Math.max(l2Partial * 0.82, l2Wave)),
    clamp01(l3Wave),
    clamp01(l4Wave),
  ];

  // Meditating figure regional illumination [crown/spiritual, mind/head, heart, lower/physical]
  const crownLit = clamp01(easeC2(frame, 442, 486) * (1 - 0.15 * relapseIntensity) + 0.15 * l1Wave);
  const headLit = clamp01(Math.max(l1Partial * 0.88, l1Wave));
  const heartLit = clamp01(Math.max(l2Partial * 0.90, l2Wave));
  const lowerLit = clamp01(Math.max(l3Wave * 0.52, l4Wave));
  const regionLit: readonly [number, number, number, number] = [
    crownLit,
    headLit,
    heartLit,
    lowerLit,
  ];

  // M08 — Spherical golden wave propagation launching on श्री अरविंदो (f971)
  const waveActive = frame >= 966 && frame <= 1190;
  const waveRadius = waveActive ? lerp(0.18, 5.45, easeOutCubic(prog(frame, 968, 1158))) : 0;
  const waveStrength = waveActive ? smoothPulse(frame, 966, 1018, 1188) : 0;

  // M09 — Daily-life tri-stream accents [सोचते f1194, अनुभव f1223, कर्म f1295]
  const triStream: readonly [number, number, number] = [
    easeC2(frame, 1188, 1218) * (1 - 0.5 * loopReturn),
    easeC2(frame, 1218, 1248) * (1 - 0.5 * loopReturn),
    easeC2(frame, 1288, 1326) * (1 - 0.5 * loopReturn),
  ];

  // M09 — Parametric 3D Lotus blooms gloriously around the meditating figure!
  const lotusBloom = easeC2(frame, 1170, 1372);
  const lotusOpacity =
    clamp01(smootherstep(prog(frame, 1164, 1236))) * (1 - 0.72 * loopReturn);

  // S10 — Perimeter verification pulse ("अछूता न रहे" f1404..1551)
  const verifyPulseRadius =
    frame >= 1404 && frame <= 1567
      ? lerp(1.1, 5.1, easeInOutCubic(prog(frame, 1412, 1547)))
      : 0;

  // M04 union mandala stays refined through M05, softens during M07 relapse,
  // and returns gloriously beneath the 3D lotus in M09!
  const mandalaM04 = easeC2(frame, 232, 344);
  const mandalaRelapseDip = smoothPulse(frame, 735, 810, 1080) * 0.76;
  const mandalaClimax = easeC2(frame, 1180, 1340);
  const mandalaBloom = clamp01(Math.max(mandalaM04, mandalaClimax));
  const mandalaOpacity = clamp01(
    smootherstep(prog(frame, 228, 266)) *
      (1 - mandalaRelapseDip) *
      (1 - 0.78 * dissolve) *
      (0.92 + 0.08 * Math.sin(timeSec * 0.9)),
  );

  // Inward convergence peaks in M04, relaxes slightly in M07, integrates fully in M08–M10
  const unionConvergence = clamp01(
    Math.max(
      easeC2(frame, 226, 338) * (1 - 0.72 * relapseIntensity),
      easeC2(frame, 1030, 1175),
    ) *
      (1 - 0.32 * loopReturn),
  );

  // Core radiance stays warm gold-ivory (never blown-out white!)
  const coreRadiance =
    0.84 +
    0.12 * peaceSettle +
    0.08 * angerM02 +
    0.14 * unionM04 +
    0.12 * lotusBloom * (1 - 0.45 * dissolve) +
    0.03 * Math.sin(timeSec * 1.8);

  const harmonyTint = clamp01(
    0.18 * peaceSettle + 0.52 * unionConvergence + 0.30 * lotusBloom,
  );

  // Continuous smooth angular phase (never jumps or resets)
  const spinAngle =
    timeSec * 0.14 +
    0.06 * Math.sin(timeSec * 0.55) +
    0.18 * unionM04 +
    0.22 * integralCalm;

  const activeMovementId: FilmState["activeMovementId"] =
    frame < 65
      ? "M01"
      : frame < 158
        ? "M02"
        : frame < 227
          ? "M03"
          : frame < 356
            ? "M04"
            : frame < 419
              ? "M05"
              : frame < 638
                ? "M06"
                : frame < 971
                  ? "M07"
                  : frame < 1175
                    ? "M08"
                    : frame < 1557
                      ? "M09"
                      : "M10";

  return {
    frame,
    timeSec,
    peaceSettle,
    coreBreath,
    meditatorForm,
    meditatorBreath,
    curlAmp,
    angerIntensity,
    angerWaveRadius,
    desirePull,
    desireConverge,
    attractorA,
    attractorB,
    attractorC,
    containmentLock,
    shellReveal,
    shellLit,
    regionLit,
    shellExplode,
    relapseIntensity,
    waveRadius,
    waveStrength,
    triStream,
    lotusBloom,
    lotusOpacity,
    verifyPulseRadius,
    dissolve,
    loopReturn,
    revealPulseRadius,
    unionConvergence,
    mandalaBloom,
    mandalaOpacity,
    coreRadiance,
    harmonyTint,
    spinAngle,
    camera: evaluateSphericalCamera(frame, FULL_CAMERA_KEYS),
    activeMovementId,
  };
}
