import React, { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ARCH_RELIEF_POINTS,
  DIYA_SVG,
  PILLAR_SVG,
  PRACTITIONER_SVG,
  SHIVA_RELIEF_SVG,
  SHRINE_WALL_SVG,
} from "./artworkPaths";
import { SHRINE_PALETTE, VBT63_CUES } from "./constants";
import {
  createBasaltStoneTextures,
  createHammeredBrassTexture,
  createKhadiClothTexture,
  createSeededRandom,
  createSoftHaloTexture,
} from "./proceduralTextures";
import {
  createConsciousnessFieldMaterial,
  createCosmicSkyMaterial,
  createIgnitionWaveMaterial,
} from "./shrineShaders";
import {
  svgPathsToShapes,
  svgToExtrudeGeometry,
  svgToShapeGeometry,
} from "./svgShapes";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

interface CameraRigProps {
  readonly position: readonly [number, number, number];
  readonly target: readonly [number, number, number];
  readonly fov: number;
}

const CameraRig: React.FC<CameraRigProps> = ({ position, target, fov }) => {
  const { camera } = useThree();
  const [px, py, pz] = position;
  const [tx, ty, tz] = target;

  useLayoutEffect(() => {
    camera.position.set(px, py, pz);
    camera.lookAt(tx, ty, tz);
    if (camera instanceof THREE.PerspectiveCamera) {
      if (Math.abs(camera.fov - fov) > 1e-4) {
        camera.fov = fov;
        camera.updateProjectionMatrix();
      }
    }
    camera.updateMatrixWorld();
  }, [camera, px, py, pz, tx, ty, tz, fov]);

  return null;
};

function lerpVec3(
  t: number,
  a: readonly [number, number, number],
  b: readonly [number, number, number],
): [number, number, number] {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

function easeProgress(
  frame: number,
  startFrame: number,
  endFrame: number,
  easing: (t: number) => number = Easing.inOut(Easing.cubic),
): number {
  return interpolate(
    frame,
    [startFrame, Math.max(startFrame + 1, endFrame)],
    [0, 1],
    {
      ...CLAMP,
      easing,
    },
  );
}

const DUST_COUNT = 85;
const COSMOS_STAR_COUNT = 180;

/**
 * Tactile 3D Indian stone shrine relief with procedural stone/brass/khadi textures,
 * GLSL light-wave & consciousness-field shaders, duality-collapse reflection,
 * and 3D rotating cosmic star-dome. 100% deterministic from useCurrentFrame().
 */
const ShrineWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  // Deterministic procedural textures & shaders (created once, zero per-frame allocations)
  const textures = useMemo(() => {
    const stone = createBasaltStoneTextures();
    const brassBump = createHammeredBrassTexture();
    const khadiBump = createKhadiClothTexture();
    const softHalo = createSoftHaloTexture();
    return { stone, brassBump, khadiBump, softHalo };
  }, []);

  const shaders = useMemo(() => {
    return {
      consciousnessField: createConsciousnessFieldMaterial(),
      ignitionWave: createIgnitionWaveMaterial(),
      cosmicSky: createCosmicSkyMaterial(),
    };
  }, []);

  // Deterministic particle coordinates for suspended temple dust motes & 3D cosmic dome
  const particles = useMemo(() => {
    const randDust = createSeededRandom(4063);
    const dust = Array.from({ length: DUST_COUNT }, () => ({
      x: (randDust() - 0.5) * 3.6,
      y: -0.55 + randDust() * 2.35,
      z: -0.25 + randDust() * 1.10,
      size: 0.0024 + randDust() * 0.0038,
      speed: 0.25 + randDust() * 0.45,
      phase: randDust() * Math.PI * 2,
    }));

    const randStars = createSeededRandom(5063);
    const stars = Array.from({ length: COSMOS_STAR_COUNT }, (_, idx) => {
      // Distribute across upper & side sky hemisphere in front of sky backdrop
      const theta = randStars() * Math.PI * 2;
      const phi = Math.acos(0.15 + randStars() * 0.82); // mostly upper/mid sphere
      const radius = 3.2 + randStars() * 5.8;
      // Keep direct center clear of seated silhouette
      const sx = radius * Math.sin(phi) * Math.cos(theta) * 0.58;
      const sy = radius * Math.cos(phi) * 0.72 + 0.15;
      const sz = -2.2 - randStars() * 3.4;
      return {
        x: sx,
        y: sy,
        z: sz,
        size: idx % 9 === 0 ? 0.019 : 0.008 + randStars() * 0.010,
        phase: randStars() * Math.PI * 2,
      };
    });

    return { dust, stars };
  }, []);

  // Build extruded SVG relief geometries once
  const geos = useMemo(() => {
    const scale = 0.01;
    const contourShapes = svgPathsToShapes(
      PRACTITIONER_SVG.wholeBodyContourRing,
      { scale, curveSegments: 48 },
    );
    const contourPts = contourShapes[0]
      .getSpacedPoints(220)
      .slice(0, -1)
      .map((p) => new THREE.Vector3(p.x, p.y, 0));

    return {
      wallSlab: svgToExtrudeGeometry(SHRINE_WALL_SVG.wallWithArchCutout, {
        depth: 0.24,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.03,
        bevelSegments: 3,
        curveSegments: 32,
        scale,
      }),
      archBevel: svgToExtrudeGeometry(SHRINE_WALL_SVG.archBevelFrame, {
        depth: 0.16,
        bevelEnabled: true,
        bevelThickness: 0.09,
        bevelSize: 0.07,
        bevelSegments: 4,
        curveSegments: 36,
        scale,
      }),
      nicheSill: svgToExtrudeGeometry(SHRINE_WALL_SVG.nicheSill, {
        depth: 0.22,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.03,
        bevelSegments: 3,
        scale,
      }),
      nicheBackplate: svgToShapeGeometry(SHRINE_WALL_SVG.nicheBackplate, {
        scale,
      }),

      shivaHead: svgToExtrudeGeometry(SHIVA_RELIEF_SVG.headAndShoulders, {
        depth: 0.13,
        bevelEnabled: true,
        bevelThickness: 0.048,
        bevelSize: 0.036,
        bevelSegments: 4,
        curveSegments: 36,
        scale,
      }),
      shivaCalmEye: svgToExtrudeGeometry(SHIVA_RELIEF_SVG.calmEyeRidge, {
        depth: 0.016,
        bevelEnabled: true,
        bevelThickness: 0.006,
        bevelSize: 0.005,
        bevelSegments: 2,
        curveSegments: 20,
        scale,
      }),
      shivaJata: svgToExtrudeGeometry(SHIVA_RELIEF_SVG.jataCrown, {
        depth: 0.14,
        bevelEnabled: true,
        bevelThickness: 0.042,
        bevelSize: 0.032,
        bevelSegments: 4,
        curveSegments: 28,
        scale,
      }),
      shivaEar: svgToExtrudeGeometry(SHIVA_RELIEF_SVG.ear, {
        depth: 0.05,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.015,
        bevelSegments: 3,
        curveSegments: 20,
        scale,
      }),
      shivaCrescent: svgToExtrudeGeometry(SHIVA_RELIEF_SVG.crescentMoon, {
        depth: 0.045,
        bevelEnabled: true,
        bevelThickness: 0.018,
        bevelSize: 0.014,
        bevelSegments: 3,
        curveSegments: 24,
        scale,
      }),
      shivaVibhuti: svgToExtrudeGeometry(SHIVA_RELIEF_SVG.vibhutiMarks, {
        depth: 0.025,
        bevelEnabled: true,
        bevelThickness: 0.008,
        bevelSize: 0.006,
        bevelSegments: 2,
        curveSegments: 16,
        scale,
      }),

      pillarBase: svgToExtrudeGeometry(PILLAR_SVG.base, {
        depth: 0.34,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.03,
        bevelSegments: 3,
        scale,
      }),
      pillarShaft: svgToExtrudeGeometry(PILLAR_SVG.shaft, {
        depth: 0.28,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.025,
        bevelSegments: 3,
        scale,
      }),
      pillarFlutes: svgToExtrudeGeometry(PILLAR_SVG.fluteCutout, {
        depth: 0.05,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.01,
        bevelSegments: 2,
        scale,
      }),
      pillarCapital: svgToExtrudeGeometry(PILLAR_SVG.capital, {
        depth: 0.36,
        bevelEnabled: true,
        bevelThickness: 0.045,
        bevelSize: 0.035,
        bevelSegments: 3,
        scale,
      }),

      diyaPedestal: svgToExtrudeGeometry(DIYA_SVG.pedestal, {
        depth: 0.14,
        bevelEnabled: true,
        bevelThickness: 0.035,
        bevelSize: 0.025,
        bevelSegments: 4,
        curveSegments: 24,
        scale,
      }),
      diyaBowl: svgToExtrudeGeometry(DIYA_SVG.bowlBody, {
        depth: 0.18,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.04,
        bevelSegments: 5,
        curveSegments: 36,
        scale,
      }),
      diyaLip: svgToExtrudeGeometry(DIYA_SVG.roundedLip, {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.045,
        bevelSize: 0.038,
        bevelSegments: 6,
        curveSegments: 36,
        scale,
      }),
      diyaOilPool: svgToShapeGeometry(DIYA_SVG.oilPool, {
        curveSegments: 28,
        scale,
      }),
      diyaWick: svgToExtrudeGeometry(DIYA_SVG.wick, {
        depth: 0.03,
        bevelEnabled: true,
        bevelThickness: 0.01,
        bevelSize: 0.008,
        bevelSegments: 2,
        curveSegments: 16,
        scale,
      }),
      flameOuter: svgToShapeGeometry(DIYA_SVG.flameOuter, {
        curveSegments: 28,
        scale,
      }),
      flameInner: svgToShapeGeometry(DIYA_SVG.flameInner, {
        curveSegments: 24,
        scale,
      }),

      plinth: svgToExtrudeGeometry(PRACTITIONER_SVG.plinth, {
        depth: 0.36,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.03,
        bevelSegments: 3,
        scale,
      }),
      rightLegUnder: svgToExtrudeGeometry(PRACTITIONER_SVG.rightLegUnder, {
        depth: 0.15,
        bevelEnabled: true,
        bevelThickness: 0.042,
        bevelSize: 0.032,
        bevelSegments: 4,
        curveSegments: 36,
        scale,
      }),
      leftLegOver: svgToExtrudeGeometry(PRACTITIONER_SVG.leftLegOver, {
        depth: 0.16,
        bevelEnabled: true,
        bevelThickness: 0.044,
        bevelSize: 0.034,
        bevelSegments: 4,
        curveSegments: 36,
        scale,
      }),
      leftFoot: svgToExtrudeGeometry(PRACTITIONER_SVG.leftFoot, {
        depth: 0.07,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.015,
        bevelSegments: 3,
        curveSegments: 24,
        scale,
      }),
      rightFoot: svgToExtrudeGeometry(PRACTITIONER_SVG.rightFoot, {
        depth: 0.07,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.015,
        bevelSegments: 3,
        curveSegments: 24,
        scale,
      }),
      leftForearm: svgToExtrudeGeometry(PRACTITIONER_SVG.leftForearm, {
        depth: 0.09,
        bevelEnabled: true,
        bevelThickness: 0.026,
        bevelSize: 0.02,
        bevelSegments: 3,
        curveSegments: 24,
        scale,
      }),
      rightForearm: svgToExtrudeGeometry(PRACTITIONER_SVG.rightForearm, {
        depth: 0.09,
        bevelEnabled: true,
        bevelThickness: 0.026,
        bevelSize: 0.02,
        bevelSegments: 3,
        curveSegments: 24,
        scale,
      }),
      leftHand: svgToExtrudeGeometry(PRACTITIONER_SVG.leftHand, {
        depth: 0.07,
        bevelEnabled: true,
        bevelThickness: 0.024,
        bevelSize: 0.018,
        bevelSegments: 4,
        curveSegments: 28,
        scale,
      }),
      rightHand: svgToExtrudeGeometry(PRACTITIONER_SVG.rightHand, {
        depth: 0.07,
        bevelEnabled: true,
        bevelThickness: 0.024,
        bevelSize: 0.018,
        bevelSegments: 4,
        curveSegments: 28,
        scale,
      }),
      shawlBack: svgToExtrudeGeometry(PRACTITIONER_SVG.shawlBackLayer, {
        depth: 0.14,
        bevelEnabled: true,
        bevelThickness: 0.036,
        bevelSize: 0.026,
        bevelSegments: 4,
        curveSegments: 32,
        scale,
      }),
      shawlFoldRight: svgToExtrudeGeometry(PRACTITIONER_SVG.shawlFoldRight, {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.032,
        bevelSize: 0.024,
        bevelSegments: 4,
        curveSegments: 32,
        scale,
      }),
      shawlFoldLeft: svgToExtrudeGeometry(PRACTITIONER_SVG.shawlFoldLeft, {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.032,
        bevelSize: 0.024,
        bevelSegments: 4,
        curveSegments: 32,
        scale,
      }),
      shawlCollar: svgToExtrudeGeometry(PRACTITIONER_SVG.shawlCollar, {
        depth: 0.04,
        bevelEnabled: true,
        bevelThickness: 0.018,
        bevelSize: 0.014,
        bevelSegments: 3,
        curveSegments: 24,
        scale,
      }),
      neckAndHead: svgToExtrudeGeometry(PRACTITIONER_SVG.neckAndHead, {
        depth: 0.14,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.03,
        bevelSegments: 4,
        curveSegments: 48,
        scale,
      }),
      cheekPlane: svgToExtrudeGeometry(PRACTITIONER_SVG.cheekPlane, {
        depth: 0.032,
        bevelEnabled: true,
        bevelThickness: 0.018,
        bevelSize: 0.015,
        bevelSegments: 3,
        curveSegments: 36,
        scale,
      }),
      jawPlane: svgToExtrudeGeometry(PRACTITIONER_SVG.jawPlane, {
        depth: 0.024,
        bevelEnabled: true,
        bevelThickness: 0.014,
        bevelSize: 0.012,
        bevelSegments: 3,
        curveSegments: 28,
        scale,
      }),
      hairAndBun: svgToExtrudeGeometry(PRACTITIONER_SVG.hairAndBun, {
        depth: 0.16,
        bevelEnabled: true,
        bevelThickness: 0.035,
        bevelSize: 0.028,
        bevelSegments: 4,
        curveSegments: 40,
        scale,
      }),
      orbitalCrease: svgToExtrudeGeometry(PRACTITIONER_SVG.orbitalCrease, {
        depth: 0.012,
        bevelEnabled: true,
        bevelThickness: 0.005,
        bevelSize: 0.004,
        bevelSegments: 2,
        curveSegments: 24,
        scale,
      }),
      browRidge: svgToExtrudeGeometry(PRACTITIONER_SVG.browRidge, {
        depth: 0.018,
        bevelEnabled: true,
        bevelThickness: 0.007,
        bevelSize: 0.005,
        bevelSegments: 2,
        curveSegments: 24,
        scale,
      }),
      eyeSclera: svgToShapeGeometry(PRACTITIONER_SVG.eyeSclera, {
        curveSegments: 48,
        scale,
      }),
      eyeIris: svgToShapeGeometry(PRACTITIONER_SVG.eyeIris, {
        curveSegments: 40,
        scale,
      }),
      eyePupil: svgToShapeGeometry(PRACTITIONER_SVG.eyePupil, {
        curveSegments: 32,
        scale,
      }),
      eyeFlameReflection: svgToShapeGeometry(
        PRACTITIONER_SVG.eyeFlameReflection,
        { curveSegments: 32, scale },
      ),
      eyelidCover: svgToShapeGeometry(PRACTITIONER_SVG.eyelidLocalCover, {
        curveSegments: 36,
        scale,
      }),
      closedLashLine: svgToShapeGeometry(PRACTITIONER_SVG.closedLashLine, {
        curveSegments: 36,
        scale,
      }),
      wholeBodyContour: new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(contourPts, true),
        220,
        0.011,
        8,
        true,
      ),
    };
  }, []);

  // --- Camera choreography across the 6 shots (cue frames locked) ---
  const eyePortraitPos: readonly [number, number, number] = [0.24, 0.61, 1.92];
  const eyePortraitTarget: readonly [number, number, number] = [0.06, 0.54, 0.72];

  const shot1EndPos: readonly [number, number, number] = [0.36, 0.48, 2.75];
  const shot1EndTarget: readonly [number, number, number] = [0.30, 0.36, 0.15];

  const shot2RevealPos: readonly [number, number, number] = [1.08, 0.44, 3.65];
  const shot2RevealTarget: readonly [number, number, number] = [0.78, 0.42, -0.75];

  const shot3EyePos: readonly [number, number, number] = [0.24, 0.61, 1.92];
  const shot3EyeTarget: readonly [number, number, number] = [0.06, 0.54, 0.72];

  const shot3FullPos: readonly [number, number, number] = [0.0, 0.22, 5.95];
  const shot3FullTarget: readonly [number, number, number] = [0.0, -0.52, 0.45];

  const shot4RoomPos: readonly [number, number, number] = [0.0, 0.28, 7.45];
  const shot4RoomTarget: readonly [number, number, number] = [0.0, -0.58, 0.15];

  const shot5CondPos: readonly [number, number, number] = [0.08, 0.26, 5.05];
  const shot5CondTarget: readonly [number, number, number] = [0.04, -0.42, 0.55];

  const shot6StartPos: readonly [number, number, number] = [0.0, 0.24, 5.45];
  const shot6StartTarget: readonly [number, number, number] = [0.0, -0.48, 0.45];
  const shot6EndPos: readonly [number, number, number] = [0.0, 0.40, 10.6];
  const shot6EndTarget: readonly [number, number, number] = [0.0, -1.05, 0.0];

  const finalPortraitPos: readonly [number, number, number] = [0.28, 0.52, 2.34];
  const finalPortraitTarget: readonly [number, number, number] = [0.10, 0.36, 0.72];

  let camPos: [number, number, number] = [...eyePortraitPos];
  let camTarget: [number, number, number] = [...eyePortraitTarget];

  if (frame < VBT63_CUES.shot2Start) {
    const pan = easeProgress(
      frame,
      VBT63_CUES.panSidewaysStart,
      VBT63_CUES.shot2Start,
      Easing.inOut(Easing.sin),
    );
    camPos = lerpVec3(pan, eyePortraitPos, shot1EndPos);
    camTarget = lerpVec3(pan, eyePortraitTarget, shot1EndTarget);
  } else if (frame < VBT63_CUES.shot3Start) {
    const clear = easeProgress(
      frame,
      VBT63_CUES.shot2Start,
      VBT63_CUES.panClearEnd,
      Easing.out(Easing.cubic),
    );
    camPos = lerpVec3(clear, shot1EndPos, shot2RevealPos);
    camTarget = lerpVec3(clear, shot1EndTarget, shot2RevealTarget);
  } else if (frame < VBT63_CUES.shot4Start) {
    const pull = easeProgress(
      frame,
      VBT63_CUES.eyelidCloseEnd + 2,
      VBT63_CUES.settleFullEnd,
      Easing.inOut(Easing.cubic),
    );
    camPos = lerpVec3(pull, shot3EyePos, shot3FullPos);
    camTarget = lerpVec3(pull, shot3EyeTarget, shot3FullTarget);
  } else if (frame < VBT63_CUES.shot5Start) {
    camPos = [...shot4RoomPos];
    camTarget = [...shot4RoomTarget];
  } else if (frame < VBT63_CUES.shot6Start) {
    const settle = easeProgress(
      frame,
      VBT63_CUES.shot5Start,
      VBT63_CUES.shot5Start + 24,
      Easing.out(Easing.cubic),
    );
    camPos = lerpVec3(settle, shot4RoomPos, shot5CondPos);
    camTarget = lerpVec3(settle, shot4RoomTarget, shot5CondTarget);
  } else if (frame < VBT63_CUES.finalPortraitFrame) {
    const pullBack = easeProgress(
      frame,
      VBT63_CUES.shot6Start,
      VBT63_CUES.finalPortraitFrame - 12,
      Easing.inOut(Easing.sin),
    );
    camPos = lerpVec3(pullBack, shot6StartPos, shot6EndPos);
    camTarget = lerpVec3(pullBack, shot6StartTarget, shot6EndTarget);
  } else {
    camPos = [...finalPortraitPos];
    camTarget = [...finalPortraitTarget];
  }

  // --- Eyelid closure ---
  const eyelidClose =
    frame < VBT63_CUES.eyelidCloseStart
      ? 0
      : easeProgress(
          frame,
          VBT63_CUES.eyelidCloseStart,
          VBT63_CUES.eyelidCloseEnd,
          Easing.inOut(Easing.sin),
        );

  const breathCycle = 0.5 + 0.5 * Math.sin(timeSec * 1.25);
  const shawlBreathScaleY =
    frame >= VBT63_CUES.shot2Start && frame < VBT63_CUES.shot4Start
      ? 1 + breathCycle * 0.008
      : 1 + breathCycle * 0.004;

  // Shot 3 pre-insight subtle cool shift before whole-body onset (avoiding hard pinpoint circles on face)
  const fragmentActive = frame >= 400 && frame < 476;
  const fragmentEnvelope = fragmentActive
    ? interpolate(frame, [400, 414, 462, 476], [0, 1, 1, 0], CLAMP)
    : 0;
  const fragPos: [number, number, number] = [-2.1, 0.9, 1.85];

  // Shot 3 single-frame whole-body illumination (absent at 565, simultaneous at 566)
  const showWholeBodyContour =
    frame >= VBT63_CUES.wholeBodyContourFrame && frame < VBT63_CUES.shot4Start;

  const isShot2 = frame >= VBT63_CUES.shot2Start && frame < VBT63_CUES.shot3Start;
  const isShot4 = frame >= VBT63_CUES.shot4Start && frame < VBT63_CUES.shot5Start;
  const isShot5 = frame >= VBT63_CUES.shot5Start && frame < VBT63_CUES.shot6Start;
  const isShot6Cosmic =
    frame >= VBT63_CUES.shot6Start && frame < VBT63_CUES.finalPortraitFrame;
  const isFinalPortrait = frame >= VBT63_CUES.finalPortraitFrame;

  const shot4Ignition = isShot4
    ? easeProgress(
        frame,
        VBT63_CUES.ignitionFrame,
        VBT63_CUES.ignitionFrame + 12,
        Easing.out(Easing.cubic),
      )
    : 1;

  // Expanding volumetric light wavefront right on Shot 4 ignition (frames 753..782)
  const waveProgress = isShot4
    ? easeProgress(
        frame,
        VBT63_CUES.ignitionFrame,
        VBT63_CUES.ignitionFrame + 28,
        Easing.out(Easing.quad),
      )
    : 0;
  const waveOpacity = isShot4
    ? interpolate(
        frame,
        [
          VBT63_CUES.ignitionFrame,
          VBT63_CUES.ignitionFrame + 6,
          VBT63_CUES.ignitionFrame + 28,
        ],
        [0, 0.85, 0],
        CLAMP,
      )
    : 0;

  // Shot 5 Condition 1: vikalpa (dual phantom ripples) collapses cleanly into single steady flame by frame 934
  const cond1SettleRemaining = isShot5
    ? 1 -
      easeProgress(
        frame,
        VBT63_CUES.shot5Start,
        VBT63_CUES.steadyHighlightEnd,
        Easing.out(Easing.cubic),
      )
    : 0;

  // Shot 5 Condition 2: unified GLSL consciousness field
  const unifiedField = isShot5
    ? easeProgress(
        frame,
        VBT63_CUES.unifiedFieldFrame,
        VBT63_CUES.unifiedFieldFrame + 22,
        Easing.inOut(Easing.sin),
      )
    : 0;

  const cosmicPull = isShot6Cosmic
    ? easeProgress(
        frame,
        VBT63_CUES.shot6Start,
        VBT63_CUES.finalPortraitFrame - 20,
        Easing.inOut(Easing.sin),
      )
    : 0;
  const cosmicRadiance = isShot6Cosmic
    ? easeProgress(
        frame,
        VBT63_CUES.cosmicRadianceStart,
        VBT63_CUES.finalPortraitFrame - 15,
        Easing.inOut(Easing.sin),
      )
    : 0;

  // --- Diya placement & brightness ---
  const diyaPullOut =
    frame >= VBT63_CUES.eyelidCloseEnd && frame < VBT63_CUES.shot4Start
      ? easeProgress(frame, VBT63_CUES.eyelidCloseEnd, VBT63_CUES.settleFullEnd)
      : 0;

  let diyaPos: [number, number, number] = [0.44, 0.08, 1.55];
  let diyaScale = 0.54;
  let showDiyaStand = true;

  if (isShot2) {
    diyaPos = [0.42, -0.22, 1.55];
    diyaScale = 0.50;
  } else if (frame >= VBT63_CUES.eyelidCloseEnd && frame < VBT63_CUES.shot4Start) {
    diyaPos = [0.44 + diyaPullOut * 0.65, -0.18 - diyaPullOut * 0.25, 1.55];
    diyaScale = 0.52;
  } else if (isShot4) {
    diyaPos = [0.0, -0.60, 2.25];
    diyaScale = 0.80;
    showDiyaStand = false;
  } else if (isShot5) {
    diyaPos = [0.46, -0.44, 1.65];
    diyaScale = 0.56;
  } else if (isShot6Cosmic) {
    diyaPos = [0.44, -0.44, 1.65];
    diyaScale = 0.58 * (1 - 0.35 * cosmicPull);
  } else if (isFinalPortrait) {
    diyaPos = [0.26, 0.12, 1.50];
    diyaScale = 0.29;
  }

  const steadyMode =
    (isShot5 && frame >= VBT63_CUES.steadyHighlightEnd) ||
    isShot6Cosmic ||
    isFinalPortrait;
  const microBreathFlame = steadyMode
    ? 0
    : Math.sin(timeSec * 4.2) * 0.03 * (isShot5 ? cond1SettleRemaining : 1);

  const flameIntensity = isShot2
    ? 0.52
    : isShot4
      ? interpolate(shot4Ignition, [0, 1], [0.14, 0.92], CLAMP)
      : isShot5
        ? 0.68
        : isShot6Cosmic
          ? interpolate(cosmicPull, [0, 0.7], [0.75, 0.30], CLAMP)
          : isFinalPortrait
            ? 0.56
            : 0.78;

  const flameScaleY =
    (isShot4 ? interpolate(shot4Ignition, [0, 1], [0.28, 1.0], CLAMP) : 1.0) *
    (1 + microBreathFlame);
  const flameScaleX =
    (isShot4 ? interpolate(shot4Ignition, [0, 1], [0.40, 1.0], CLAMP) : 1.0) *
    (1 - microBreathFlame * 0.4);

  const eyeReflectScale = 1 + Math.sin(timeSec * 4.2) * 0.04;

  // --- Lighting ---
  const ambientIntensity = isShot4
    ? interpolate(shot4Ignition, [0, 1], [0.34, 0.44], CLAMP)
    : isShot6Cosmic
      ? interpolate(cosmicPull, [0, 1], [0.28, 0.16], CLAMP) +
        cosmicRadiance * 0.20
      : 0.30;

  const hemiIntensity = isShot4
    ? interpolate(shot4Ignition, [0, 1], [0.42, 0.56], CLAMP)
    : 0.36;

  const diyaPointIntensity = isShot2
    ? 2.8
    : isShot4
      ? interpolate(shot4Ignition, [0, 1], [0.45, 7.6], CLAMP)
      : isShot5
        ? 4.6 + unifiedField * 2.2
        : isShot6Cosmic
          ? interpolate(cosmicPull, [0, 0.75], [4.4, 1.2], CLAMP)
          : isFinalPortrait
            ? 3.0
            : 4.5;

  const roomBounceIntensity = isShot4
    ? interpolate(shot4Ignition, [0, 1], [0.22, 0.58], CLAMP)
    : isShot6Cosmic
      ? interpolate(cosmicPull, [0, 0.6], [0.28, 0.08], CLAMP)
      : 0.24;

  const coolFillIntensity = isShot4
    ? interpolate(shot4Ignition, [0, 1], [0.72, 0.54], CLAMP)
    : 0.48 + cosmicPull * 0.28;

  const shivaRimIntensity = isShot2
    ? 2.65
    : frame >= VBT63_CUES.shot3Start && frame < VBT63_CUES.shot4Start
      ? 1.15
      : isShot4
        ? interpolate(shot4Ignition, [0, 1], [0.45, 1.65], CLAMP)
        : isShot6Cosmic
          ? interpolate(cosmicPull, [0, 0.65], [0.85, 0.08], CLAMP)
          : 0.95;

  const architectureDim = isShot6Cosmic
    ? interpolate(cosmicPull, [0.15, 0.85], [1, 0.08], CLAMP)
    : 1;

  const shrineWallColor = useMemo(() => {
    const base = new THREE.Color(SHRINE_PALETTE.indigoStone);
    const night = new THREE.Color(SHRINE_PALETTE.indigoVoid);
    return base.clone().lerp(night, 1 - architectureDim);
  }, [architectureDim]);

  // Subtle simultaneous material lift at frame 566 + Shot 5 Condition 2 + Shot 6 radiance
  const figureRimBoost =
    (showWholeBodyContour ? 0.14 : 0) +
    unifiedField * 0.22 +
    cosmicPull * 0.20 +
    cosmicRadiance * 0.22;

  const shawlColor = useMemo(() => {
    const base = new THREE.Color("#DDD0BC");
    const goldTint = new THREE.Color(SHRINE_PALETTE.teachingGold);
    return base.clone().lerp(goldTint, unifiedField * 0.20 + cosmicRadiance * 0.16);
  }, [unifiedField, cosmicRadiance]);

  // --- Update GLSL shader uniforms & InstancedMesh transforms deterministically ---
  const dustRef = useRef<THREE.InstancedMesh>(null);
  const starsRef = useRef<THREE.InstancedMesh>(null);

  const fieldShaderIntensity = showWholeBodyContour
    ? 0.42
    : unifiedField * 0.82 + cosmicRadiance * 0.55;

  useLayoutEffect(() => {
    shaders.consciousnessField.uniforms.uTime.value = timeSec;
    shaders.consciousnessField.uniforms.uIntensity.value = fieldShaderIntensity;

    shaders.ignitionWave.uniforms.uProgress.value = waveProgress;
    shaders.ignitionWave.uniforms.uOpacity.value = waveOpacity;

    shaders.cosmicSky.uniforms.uTime.value = timeSec;
    shaders.cosmicSky.uniforms.uPull.value = cosmicPull;
    shaders.cosmicSky.uniforms.uRadiance.value = cosmicRadiance;

    // Update suspended temple dust motes (keep close-ups & Shiva reveal clean)
    if (dustRef.current) {
      const dummy = new THREE.Object3D();
      const dustScale =
        frame < 475 || frame >= VBT63_CUES.finalPortraitFrame - 10
          ? 0
          : isShot4
            ? interpolate(shot4Ignition, [0, 1], [0.45, 1.15], CLAMP)
            : isShot6Cosmic
              ? 0.85 * (1 - cosmicPull * 0.55)
              : 0.72;

      particles.dust.forEach((d, i) => {
        const driftY = Math.sin(timeSec * d.speed + d.phase) * 0.14;
        const driftX = Math.cos(timeSec * d.speed * 0.7 + d.phase) * 0.08;
        dummy.position.set(d.x + driftX, d.y + driftY, d.z);
        dummy.scale.setScalar(d.size * dustScale);
        dummy.updateMatrix();
        dustRef.current!.setMatrixAt(i, dummy.matrix);
      });
      dustRef.current.instanceMatrix.needsUpdate = true;
    }

    // Update 3D rotating cosmic star dome (Shot 6)
    if (starsRef.current) {
      const dummy = new THREE.Object3D();
      const domeAngle = isShot6Cosmic
        ? (frame - VBT63_CUES.shot6Start) * 0.0014
        : 0;
      const cosA = Math.cos(domeAngle);
      const sinA = Math.sin(domeAngle);
      const starVis = isShot6Cosmic ? Math.min(1, cosmicPull * 1.45) : 0;

      particles.stars.forEach((s, i) => {
        const rx = s.x * cosA - (s.z + 2.5) * sinA;
        const rz = s.x * sinA + (s.z + 2.5) * cosA - 2.5;
        const twinkle =
          0.82 + 0.18 * Math.sin(timeSec * 1.6 + s.phase);
        dummy.position.set(rx, s.y, rz);
        dummy.scale.setScalar(s.size * starVis * twinkle);
        dummy.updateMatrix();
        starsRef.current!.setMatrixAt(i, dummy.matrix);
      });
      starsRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [
    frame,
    timeSec,
    fieldShaderIntensity,
    waveProgress,
    waveOpacity,
    cosmicPull,
    cosmicRadiance,
    isShot4,
    shot4Ignition,
    isShot6Cosmic,
    isFinalPortrait,
    particles,
    shaders,
  ]);

  return (
    <>
      <color attach="background" args={[SHRINE_PALETTE.indigoVoid]} />
      <CameraRig position={camPos} target={camTarget} fov={38} />

      {/* Low cool ambient & hemisphere fill */}
      <ambientLight intensity={ambientIntensity} color="#8BA0CC" />
      <hemisphereLight args={["#435482", "#0D101B", hemiIntensity]} />

      {/* Primary warm brass key light from the diya flame */}
      <pointLight
        position={[diyaPos[0], diyaPos[1] + 0.30 * diyaScale, diyaPos[2] + 0.14]}
        color="#FFBC66"
        intensity={diyaPointIntensity}
        distance={16}
        decay={1.45}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
      />

      {/* Shared chamber bounce light */}
      <directionalLight
        position={[0.3, 2.4, 5.2]}
        color="#FFD699"
        intensity={roomBounceIntensity}
      />

      {/* Restrained ivory grazing rim light along Shiva's crescent, ash marks, and profile */}
      <directionalLight
        position={[-2.6, 1.7, 0.55]}
        color="#F3E6CE"
        intensity={shivaRimIntensity}
      />

      {/* Low cool indigo fill */}
      <directionalLight
        position={[-3.2, 2.5, 2.4]}
        color="#7389BF"
        intensity={coolFillIntensity}
      />

      {/* Shot 3 subtle pre-insight cool wash (soft distance avoids spotlight circles on cheek) */}
      {fragmentEnvelope > 0.01 && (
        <pointLight
          position={fragPos}
          color="#9DB7EA"
          intensity={fragmentEnvelope * 0.65}
          distance={8.5}
          decay={1.2}
        />
      )}

      {/* Shot 5 Condition 2 warm field light */}
      {unifiedField > 0.01 && (
        <pointLight
          position={[0.0, 0.35, 2.1]}
          color={SHRINE_PALETTE.teachingGold}
          intensity={unifiedField * 4.2}
          distance={6.0}
          decay={1.5}
        />
      )}

      {/* ==================== 0. GLSL COSMIC SKY DOME & 3D STARFIELD (SHOT 6) ==================== */}
      {isShot6Cosmic && (
        <mesh position={[0, 0.4, -4.6]} material={shaders.cosmicSky}>
          <planeGeometry args={[14, 22]} />
        </mesh>
      )}
      <instancedMesh
        ref={starsRef}
        args={[undefined, undefined, COSMOS_STAR_COUNT]}
        visible={isShot6Cosmic && cosmicPull > 0.03}
      >
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial
          color={
            cosmicRadiance > 0.25
              ? SHRINE_PALETTE.teachingGold
              : SHRINE_PALETTE.warmIvory
          }
          toneMapped={false}
        />
      </instancedMesh>

      {/* ==================== 1. STONE FLOOR & ARCHITECTURAL TEMPLE SANCTUM ==================== */}
      <group position={[0, -0.78, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[32, 32]} />
          <meshStandardMaterial
            color={shrineWallColor}
            map={textures.stone.map}
            bumpMap={textures.stone.bumpMap}
            bumpScale={0.015}
            roughness={0.92}
            metalness={0.02}
          />
        </mesh>
        {[-2.0, -0.7, 0.6, 1.9, 3.2].map((zLine, i) => (
          <mesh key={`slab-z-${i}`} position={[0, 0.004, zLine]} receiveShadow>
            <boxGeometry args={[12, 0.008, 0.03]} />
            <meshStandardMaterial
              color={SHRINE_PALETTE.indigoVoid}
              roughness={0.95}
              metalness={0.0}
            />
          </mesh>
        ))}
        {[-2.4, -1.2, 1.2, 2.4].map((xLine, i) => (
          <mesh key={`slab-x-${i}`} position={[xLine, 0.004, 0.6]} receiveShadow>
            <boxGeometry args={[0.03, 0.008, 7.5]} />
            <meshStandardMaterial
              color={SHRINE_PALETTE.indigoVoid}
              roughness={0.95}
              metalness={0.0}
            />
          </mesh>
        ))}
      </group>

      {/* Overhead carved stone lintel beam & distant right temple column for true 3D room depth */}
      <group visible={architectureDim > 0.18}>
        <mesh position={[0, 2.48, 0.55]} castShadow receiveShadow>
          <boxGeometry args={[6.4, 0.36, 0.52]} />
          <meshStandardMaterial
            color={shrineWallColor}
            bumpMap={textures.stone.bumpMap}
            bumpScale={0.018}
            roughness={0.84}
            metalness={0.06}
          />
        </mesh>
        <mesh position={[2.22, 0.35, -0.35]} castShadow receiveShadow>
          <boxGeometry args={[0.42, 3.8, 0.42]} />
          <meshStandardMaterial
            color={shrineWallColor}
            bumpMap={textures.stone.bumpMap}
            bumpScale={0.018}
            roughness={0.84}
            metalness={0.06}
          />
        </mesh>
      </group>

      {/* ==================== 2. FAR RECESSED SHRINE WALL & SHIVA NICHE ==================== */}
      <group position={[0.96, 0.44, -1.75]}>
        <mesh
          geometry={geos.wallSlab}
          receiveShadow
          castShadow
          visible={architectureDim > 0.10}
        >
          <meshStandardMaterial
            color={shrineWallColor}
            map={textures.stone.map}
            bumpMap={textures.stone.bumpMap}
            bumpScale={0.02}
            roughness={0.86}
            metalness={0.06}
            transparent={architectureDim < 0.99}
            opacity={architectureDim}
          />
        </mesh>

        <mesh
          geometry={geos.archBevel}
          position={[0, 0, 0.14]}
          castShadow
          receiveShadow
          visible={architectureDim > 0.10}
        >
          <meshStandardMaterial
            color={
              architectureDim < 0.5
                ? shrineWallColor
                : SHRINE_PALETTE.indigoStoneMid
            }
            bumpMap={textures.stone.bumpMap}
            bumpScale={0.02}
            roughness={0.72}
            metalness={0.1}
            transparent={architectureDim < 0.99}
            opacity={architectureDim}
          />
        </mesh>

        <mesh
          geometry={geos.nicheSill}
          position={[0, 0, 0.16]}
          receiveShadow
          visible={architectureDim > 0.10}
        >
          <meshStandardMaterial
            color={shrineWallColor}
            bumpMap={textures.stone.bumpMap}
            bumpScale={0.016}
            roughness={0.78}
            metalness={0.08}
            transparent={architectureDim < 0.99}
            opacity={architectureDim}
          />
        </mesh>

        {/* Dark indigo recess behind Shiva */}
        <mesh
          geometry={geos.nicheBackplate}
          position={[0, 0, -0.18]}
          receiveShadow
          visible={architectureDim > 0.10}
        >
          <meshStandardMaterial
            color="#070912"
            roughness={0.95}
            metalness={0.01}
            transparent={architectureDim < 0.99}
            opacity={architectureDim}
          />
        </mesh>

        {/* Lord Shiva shallow sculptural relief */}
        <group position={[0.18, 0.14, -0.10]} scale={1.16}>
          <mesh geometry={geos.shivaHead} castShadow receiveShadow>
            <meshStandardMaterial
              color="#2A324D"
              bumpMap={textures.stone.bumpMap}
              bumpScale={0.012}
              roughness={0.68}
              metalness={0.10}
              emissive="#241E17"
              emissiveIntensity={architectureDim * 0.20}
            />
          </mesh>
          <mesh geometry={geos.shivaCalmEye} position={[0, 0, 0.145]}>
            <meshStandardMaterial
              color="#151929"
              roughness={0.75}
              metalness={0.05}
            />
          </mesh>
          <mesh
            geometry={geos.shivaJata}
            position={[0, 0, 0.02]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color="#1B2136"
              bumpMap={textures.stone.bumpMap}
              bumpScale={0.014}
              roughness={0.78}
              metalness={0.08}
            />
          </mesh>
          <mesh geometry={geos.shivaEar} position={[0, 0, 0.095]} castShadow>
            <meshStandardMaterial
              color="#2A324D"
              roughness={0.74}
              metalness={0.08}
            />
          </mesh>
          <mesh geometry={geos.shivaCrescent} position={[0, 0, 0.145]} castShadow>
            <meshStandardMaterial
              color={SHRINE_PALETTE.warmIvory}
              roughness={0.40}
              metalness={0.16}
              emissive="#E8D8BC"
              emissiveIntensity={architectureDim * 0.28}
            />
          </mesh>
          <mesh geometry={geos.shivaVibhuti} position={[0, 0, 0.15]}>
            <meshStandardMaterial
              color={SHRINE_PALETTE.ashHighlight}
              roughness={0.80}
              metalness={0.04}
              emissive={SHRINE_PALETTE.mutedAsh}
              emissiveIntensity={architectureDim * 0.22}
            />
          </mesh>
        </group>

        {/* Carved arch relief points -> lift into cosmic dome during Shot 6 */}
        {ARCH_RELIEF_POINTS.map(([ax, ay, radius], idx) => {
          const wx = ax * 0.01;
          const wy = -ay * 0.01;
          const expandX = wx * (1 + cosmicPull * 0.36) - cosmicPull * 0.80;
          const expandY = wy * (1 + cosmicPull * 0.18) + cosmicPull * 0.08;
          const expandZ = 0.34 + cosmicPull * (0.15 + (idx % 4) * 0.1);
          const starRadius =
            radius * 0.0030 * (1 + cosmicPull * 0.25 + cosmicRadiance * 0.15);
          return (
            <mesh
              key={`arch-pt-${idx}`}
              position={[expandX, expandY, expandZ]}
            >
              <sphereGeometry args={[starRadius, 12, 12]} />
              <meshBasicMaterial
                color={
                  cosmicRadiance > 0.15
                    ? SHRINE_PALETTE.teachingGold
                    : SHRINE_PALETTE.warmIvory
                }
                toneMapped={false}
                transparent
                opacity={0.35 + cosmicPull * 0.65}
              />
            </mesh>
          );
        })}
      </group>

      {/* ==================== 3. NEAR FOREGROUND CARVED STONE PILLAR ==================== */}
      <group
        position={[-1.08 - cosmicPull * 1.8, 0.25, 2.08]}
        scale={1.08}
        visible={architectureDim > 0.18}
      >
        <mesh
          geometry={geos.pillarBase}
          position={[0, -0.76, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={shrineWallColor}
            bumpMap={textures.stone.bumpMap}
            bumpScale={0.018}
            roughness={0.82}
            metalness={0.07}
          />
        </mesh>
        <mesh geometry={geos.pillarShaft} position={[0, 0, 0]} castShadow receiveShadow>
          <meshStandardMaterial
            color={
              architectureDim < 0.5
                ? shrineWallColor
                : SHRINE_PALETTE.indigoStoneMid
            }
            bumpMap={textures.stone.bumpMap}
            bumpScale={0.018}
            roughness={0.76}
            metalness={0.08}
          />
        </mesh>
        <mesh
          geometry={geos.pillarFlutes}
          position={[0, 0, 0.28]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={shrineWallColor}
            roughness={0.86}
            metalness={0.05}
          />
        </mesh>
        <mesh geometry={geos.pillarCapital} position={[0, 0, 0]} castShadow receiveShadow>
          <meshStandardMaterial
            color={shrineWallColor}
            bumpMap={textures.stone.bumpMap}
            bumpScale={0.018}
            roughness={0.78}
            metalness={0.08}
          />
        </mesh>
      </group>

      {/* ==================== 4. SUSPENDED TEMPLE DUST MOTES ==================== */}
      <instancedMesh
        ref={dustRef}
        args={[undefined, undefined, DUST_COUNT]}
        visible={frame >= 475 && frame < VBT63_CUES.finalPortraitFrame - 10}
      >
        <sphereGeometry args={[1, 6, 6]} />
        <meshBasicMaterial
          color={isShot4 && shot4Ignition < 0.2 ? "#6B7FA8" : "#FFE0A3"}
          transparent
          opacity={isShot4 && shot4Ignition < 0.2 ? 0.14 : 0.26}
          depthWrite={false}
          toneMapped={false}
        />
      </instancedMesh>

      {/* ==================== 5. MIDDLE DISTANCE — SEATED PRACTITIONER ==================== */}
      <group position={[0, -0.02, 0.56]}>
        {/* GLSL Unified Consciousness Field Shader (Shot 3 instant + Shot 5 Condition 2 + Shot 6 radiance) */}
        {fieldShaderIntensity > 0.01 && (
          <mesh
            position={[0, 0.05, -0.12]}
            material={shaders.consciousnessField}
          >
            <planeGeometry
              args={[3.7 + cosmicRadiance * 1.6, 3.7 + cosmicRadiance * 1.6]}
            />
          </mesh>
        )}

        {/* Delicate sacred-geometry mandala ring appearing on single frame 566 */}
        <mesh position={[0, 0.08, -0.06]} visible={showWholeBodyContour}>
          <ringGeometry args={[0.92, 0.938, 64]} />
          <meshBasicMaterial
            color="#E8C374"
            transparent
            opacity={0.42}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>

        {/* Low stone meditation plinth */}
        <mesh geometry={geos.plinth} position={[0, 0, -0.34]} receiveShadow castShadow>
          <meshStandardMaterial
            color={SHRINE_PALETTE.indigoStoneMid}
            bumpMap={textures.stone.bumpMap}
            bumpScale={0.015}
            roughness={0.86}
            metalness={0.06}
          />
        </mesh>

        {/* Crossed legs with natural right-under / left-over overlap */}
        <mesh
          geometry={geos.rightLegUnder}
          position={[0, 0, 0.01]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#24293B"
            bumpMap={textures.khadiBump}
            bumpScale={0.008}
            roughness={0.84}
            metalness={0.04}
            emissive={SHRINE_PALETTE.teachingGoldWarm}
            emissiveIntensity={figureRimBoost * 0.40}
          />
        </mesh>
        <mesh
          geometry={geos.leftLegOver}
          position={[0, 0, 0.055]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#2C3247"
            bumpMap={textures.khadiBump}
            bumpScale={0.008}
            roughness={0.82}
            metalness={0.04}
            emissive={SHRINE_PALETTE.teachingGoldWarm}
            emissiveIntensity={figureRimBoost * 0.44}
          />
        </mesh>

        {/* Tucked bare feet */}
        <mesh geometry={geos.leftFoot} position={[0, 0, 0.175]} castShadow receiveShadow>
          <meshStandardMaterial
            color={SHRINE_PALETTE.skinWarm}
            roughness={0.76}
            metalness={0.03}
            emissive={SHRINE_PALETTE.teachingGoldWarm}
            emissiveIntensity={figureRimBoost * 0.35}
          />
        </mesh>
        <mesh geometry={geos.rightFoot} position={[0, 0, 0.175]} castShadow receiveShadow>
          <meshStandardMaterial
            color={SHRINE_PALETTE.skinWarm}
            roughness={0.76}
            metalness={0.03}
            emissive={SHRINE_PALETTE.teachingGoldWarm}
            emissiveIntensity={figureRimBoost * 0.35}
          />
        </mesh>

        {/* Forearms tucked smoothly beneath shawl */}
        <mesh geometry={geos.leftForearm} position={[0, 0, 0.06]} castShadow receiveShadow>
          <meshStandardMaterial
            color={SHRINE_PALETTE.skinWarm}
            roughness={0.75}
            metalness={0.03}
            emissive={SHRINE_PALETTE.teachingGoldWarm}
            emissiveIntensity={figureRimBoost * 0.36}
          />
        </mesh>
        <mesh geometry={geos.rightForearm} position={[0, 0, 0.06]} castShadow receiveShadow>
          <meshStandardMaterial
            color={SHRINE_PALETTE.skinWarm}
            roughness={0.74}
            metalness={0.03}
            emissive={SHRINE_PALETTE.teachingGoldWarm}
            emissiveIntensity={figureRimBoost * 0.36}
          />
        </mesh>

        {/* Sculpted hands resting visibly on knees */}
        <mesh geometry={geos.leftHand} position={[0, 0, 0.195]} castShadow receiveShadow>
          <meshStandardMaterial
            color={SHRINE_PALETTE.skinWarm}
            roughness={0.74}
            metalness={0.03}
            emissive={SHRINE_PALETTE.teachingGoldWarm}
            emissiveIntensity={figureRimBoost * 0.40}
          />
        </mesh>
        <mesh geometry={geos.rightHand} position={[0, 0, 0.195]} castShadow receiveShadow>
          <meshStandardMaterial
            color={SHRINE_PALETTE.skinWarm}
            roughness={0.74}
            metalness={0.03}
            emissive={SHRINE_PALETTE.teachingGoldWarm}
            emissiveIntensity={figureRimBoost * 0.40}
          />
        </mesh>

        {/* Broad curved Folded Cotton Shawl with khadi weave bump */}
        <group scale={[1, shawlBreathScaleY, 1]}>
          <mesh geometry={geos.shawlBack} position={[0, 0, 0.01]} castShadow receiveShadow>
            <meshStandardMaterial
              color="#B0A28E"
              bumpMap={textures.khadiBump}
              bumpScale={0.012}
              roughness={0.90}
              metalness={0.02}
              emissive={SHRINE_PALETTE.teachingGoldWarm}
              emissiveIntensity={figureRimBoost * 0.28}
            />
          </mesh>
          <mesh geometry={geos.shawlFoldRight} position={[0, 0, 0.09]} castShadow receiveShadow>
            <meshStandardMaterial
              color={shawlColor}
              bumpMap={textures.khadiBump}
              bumpScale={0.012}
              roughness={0.88}
              metalness={0.02}
              emissive={SHRINE_PALETTE.teachingGoldWarm}
              emissiveIntensity={figureRimBoost * 0.32}
            />
          </mesh>
          <mesh geometry={geos.shawlFoldLeft} position={[0, 0, 0.145]} castShadow receiveShadow>
            <meshStandardMaterial
              color={shawlColor}
              bumpMap={textures.khadiBump}
              bumpScale={0.012}
              roughness={0.88}
              metalness={0.02}
              emissive={SHRINE_PALETTE.teachingGoldWarm}
              emissiveIntensity={figureRimBoost * 0.35}
            />
          </mesh>
          <mesh geometry={geos.shawlCollar} position={[0, 0, 0.178]} castShadow receiveShadow>
            <meshStandardMaterial
              color={shawlColor}
              bumpMap={textures.khadiBump}
              bumpScale={0.01}
              roughness={0.88}
              metalness={0.02}
              emissive={SHRINE_PALETTE.teachingGoldWarm}
              emissiveIntensity={figureRimBoost * 0.30}
            />
          </mesh>
        </group>

        {/* Sculpted Multi-Plane 3/4 Profile Head & Eye Rig */}
        <group position={[0, 0, 0.04]}>
          <mesh geometry={geos.neckAndHead} position={[0, 0, 0]} castShadow receiveShadow>
            <meshStandardMaterial
              color="#AD8669"
              roughness={0.78}
              metalness={0.03}
              emissive={SHRINE_PALETTE.teachingGoldWarm}
              emissiveIntensity={figureRimBoost * 0.26}
            />
          </mesh>
          <mesh geometry={geos.cheekPlane} position={[0, 0, 0.138]} castShadow receiveShadow>
            <meshStandardMaterial
              color={SHRINE_PALETTE.skinWarm}
              roughness={0.74}
              metalness={0.03}
              emissive={SHRINE_PALETTE.teachingGoldWarm}
              emissiveIntensity={figureRimBoost * 0.32}
            />
          </mesh>
          <mesh geometry={geos.jawPlane} position={[0, 0, 0.132]} castShadow receiveShadow>
            <meshStandardMaterial
              color="#B89072"
              roughness={0.76}
              metalness={0.03}
              emissive={SHRINE_PALETTE.teachingGoldWarm}
              emissiveIntensity={figureRimBoost * 0.28}
            />
          </mesh>
          <mesh geometry={geos.hairAndBun} position={[0, 0, 0.015]} castShadow receiveShadow>
            <meshStandardMaterial
              color={SHRINE_PALETTE.hairDark}
              roughness={0.86}
              metalness={0.05}
            />
          </mesh>
          <mesh geometry={geos.orbitalCrease} position={[0, 0, 0.184]}>
            <meshStandardMaterial color="#8A664E" roughness={0.80} />
          </mesh>
          <mesh geometry={geos.browRidge} position={[0, 0, 0.188]}>
            <meshStandardMaterial color={SHRINE_PALETTE.hairDark} roughness={0.78} />
          </mesh>

          <group position={[0, 0, 0.192]}>
            <mesh geometry={geos.eyeSclera}>
              <meshStandardMaterial
                color="#F2EAE0"
                roughness={0.38}
                emissive="#2B211A"
                emissiveIntensity={0.22}
              />
            </mesh>
            <mesh geometry={geos.eyeIris} position={[0, 0, 0.002]}>
              <meshStandardMaterial
                color="#1E171D"
                roughness={0.80}
                metalness={0.04}
              />
            </mesh>
            <mesh geometry={geos.eyePupil} position={[0, 0, 0.004]}>
              <meshBasicMaterial color="#070508" />
            </mesh>
            <group
              position={[0.0935, 0.602, 0.006]}
              scale={[eyeReflectScale, eyeReflectScale, 1]}
            >
              <mesh
                geometry={geos.eyeFlameReflection}
                position={[-0.0935, -0.602, 0]}
              >
                <meshBasicMaterial color="#FFB84D" toneMapped={false} />
              </mesh>
            </group>

            {eyelidClose > 0.005 && (
              <group
                position={[0.090, 0.636, 0.009]}
                scale={[1, eyelidClose, 1]}
              >
                <mesh geometry={geos.eyelidCover}>
                  <meshStandardMaterial
                    color={SHRINE_PALETTE.skinWarm}
                    roughness={0.76}
                    metalness={0.03}
                  />
                </mesh>
              </group>
            )}

            {eyelidClose > 0.65 && (
              <mesh geometry={geos.closedLashLine} position={[0, 0, 0.011]}>
                <meshBasicMaterial color="#1F1612" />
              </mesh>
            )}
          </group>
        </group>

        {/* Slimmed continuous warm golden edge across head, shoulders, hands, and legs (frame >= 566) */}
        <mesh
          geometry={geos.wholeBodyContour}
          position={[0, 0, 0.25]}
          visible={showWholeBodyContour}
        >
          <meshBasicMaterial color="#E8C374" toneMapped={false} />
        </mesh>
      </group>

      {/* ==================== 6. NEAR FOREGROUND — BRASS DIYA ==================== */}
      <group position={diyaPos} scale={diyaScale}>
        {showDiyaStand && (
          <mesh position={[0, -0.92, 0.06]} castShadow receiveShadow>
            <cylinderGeometry args={[0.24, 0.34, 1.35, 24]} />
            <meshStandardMaterial
              color={shrineWallColor}
              bumpMap={textures.stone.bumpMap}
              bumpScale={0.015}
              roughness={0.85}
              metalness={0.05}
            />
          </mesh>
        )}

        <mesh geometry={geos.diyaPedestal} position={[0, 0, 0]} castShadow receiveShadow>
          <meshStandardMaterial
            color={SHRINE_PALETTE.antiqueBrassDark}
            bumpMap={textures.brassBump}
            bumpScale={0.01}
            roughness={0.34}
            metalness={0.84}
          />
        </mesh>

        <mesh geometry={geos.diyaBowl} position={[0, 0, -0.02]} castShadow receiveShadow>
          <meshStandardMaterial
            color={SHRINE_PALETTE.antiqueBrass}
            bumpMap={textures.brassBump}
            bumpScale={0.012}
            roughness={0.28}
            metalness={0.86}
          />
        </mesh>

        <mesh geometry={geos.diyaLip} position={[0, 0, 0.04]} castShadow receiveShadow>
          <meshStandardMaterial
            color="#C9A255"
            bumpMap={textures.brassBump}
            bumpScale={0.01}
            roughness={0.24}
            metalness={0.88}
            emissive="#4A320C"
            emissiveIntensity={0.20 * flameIntensity}
          />
        </mesh>

        <mesh geometry={geos.diyaOilPool} position={[0, 0, 0.08]}>
          <meshStandardMaterial
            color="#1B130B"
            roughness={0.14}
            metalness={0.2}
          />
        </mesh>

        <mesh geometry={geos.diyaWick} position={[0, 0.02, 0.09]}>
          <meshStandardMaterial color="#3A281A" roughness={0.9} />
        </mesh>

        {/* Shot 4 expanding volumetric light wavefront on ignition */}
        {waveOpacity > 0.01 && (
          <mesh position={[0, 0.25, 0.12]} material={shaders.ignitionWave}>
            <planeGeometry args={[7.5, 7.5]} />
          </mesh>
        )}

        {/* Shot 5 Condition 1: dual vikalpa echoes collapsing into single steady flame */}
        {isShot5 && cond1SettleRemaining > 0.02 && (
          <>
            <mesh
              geometry={geos.flameOuter}
              position={[-0.14 * cond1SettleRemaining, -0.01, 0.095]}
            >
              <meshBasicMaterial
                color="#FFC266"
                transparent
                opacity={0.32 * cond1SettleRemaining}
                depthWrite={false}
                toneMapped={false}
              />
            </mesh>
            <mesh
              geometry={geos.flameOuter}
              position={[0.14 * cond1SettleRemaining, -0.01, 0.095]}
            >
              <meshBasicMaterial
                color="#FFC266"
                transparent
                opacity={0.32 * cond1SettleRemaining}
                depthWrite={false}
                toneMapped={false}
              />
            </mesh>
          </>
        )}

        {/* Primary Flame + Smooth radial falloff halo */}
        <group
          position={[0, 0.13, 0.105]}
          scale={[flameScaleX, flameScaleY, 1]}
        >
          <mesh geometry={geos.flameOuter} position={[0, -0.14, 0]}>
            <meshStandardMaterial
              color={SHRINE_PALETTE.flameOuter}
              emissive={SHRINE_PALETTE.flameOuter}
              emissiveIntensity={1.25 * flameIntensity}
              toneMapped={false}
              transparent
              opacity={0.92}
            />
          </mesh>
          <mesh geometry={geos.flameInner} position={[0, -0.14, 0.008]}>
            <meshBasicMaterial
              color={SHRINE_PALETTE.flameCore}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[0, 0.18, -0.01]}>
            <planeGeometry
              args={[1.05 * flameIntensity, 1.05 * flameIntensity]}
            />
            <meshBasicMaterial
              map={textures.softHalo}
              transparent
              opacity={0.34 * flameIntensity}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>
    </>
  );
};

export const ShrineScene3D: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <ThreeCanvas
      width={width}
      height={height}
      shadows
      camera={{ fov: 38, near: 0.02, far: 60, position: [0.24, 0.61, 1.92] }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
      }}
    >
      <ShrineWorld />
    </ThreeCanvas>
  );
};
