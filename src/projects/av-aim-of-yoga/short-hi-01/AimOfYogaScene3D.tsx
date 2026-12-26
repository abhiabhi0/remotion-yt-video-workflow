import React, { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import {
  getRemotionEnvironment,
  useCurrentFrame,
  useCurrentScale,
  useVideoConfig,
} from "remotion";
import {
  buildHopfWeaveGeometry,
  buildNestedShellsGeometries,
  buildParticleGeometry,
  buildRibbonGeometry,
} from "./geometry/builders";
import {
  buildLotusPetalGeometry,
  buildLotusSlots,
} from "./geometry/lotus";
import {
  buildMeditatorFilamentsGeometry,
  buildMeditatorSurfaceGeometry,
} from "./geometry/meditator";
import { QUALITY_CONFIGS } from "./math";
import { createCosmicBackdropMaterial } from "./shaders/backdropShader";
import { createMandalaMaterial } from "./shaders/mandalaShader";
import { createParticleMaterial } from "./shaders/particleShader";
import { createRibbonMaterial } from "./shaders/ribbonShader";
import {
  createAttractorVortexMaterial,
  createCoreGlowMaterial,
  createDraftingRingMaterial,
  createFilamentTubeMaterial,
  createLotusPetalMaterial,
  createMeditatorAuraMaterial,
  createVoronoiShellMaterial,
  createWaveSphereMaterial,
} from "./shaders/shellShader";
import { computeFilmState } from "./timeline";
import type { QualityConfig, QualityProfile } from "./types";

const CameraRig: React.FC<{
  readonly position: readonly [number, number, number];
  readonly target: readonly [number, number, number];
  readonly fov: number;
}> = ({ position, target, fov }) => {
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

/**
 * Single persistent WebGL2 world driven purely by `useCurrentFrame()`.
 * ZERO `useFrame()`, ZERO `requestAnimationFrame()`, ZERO `Math.random()`.
 * Arbitrary frame seeking produces identical output every time.
 */
const IntegralCosmosWorld: React.FC<{
  readonly config: QualityConfig;
  readonly dpr: number;
}> = ({ config, dpr }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const state = computeFilmState(frame, fps);

  const glowRef = useRef<THREE.Mesh>(null);
  const mandalaRef = useRef<THREE.Mesh>(null);
  const lotusRef = useRef<THREE.InstancedMesh>(null);
  const attrRefs = useRef<(THREE.Mesh | null)[]>([null, null, null]);

  // Allocate geometries, shaders, and line objects ONCE per quality profile.
  const assets = useMemo(() => {
    const backdropGeo = new THREE.PlaneGeometry(2, 2);
    const backdropMat = createCosmicBackdropMaterial();
    backdropMat.uniforms.uResolution.value.set(width, height);

    const coreGlowGeo = new THREE.PlaneGeometry(2.9, 2.9);
    const coreGlowMat = createCoreGlowMaterial();

    // Sized 5.75 so ALL 360° of the 12-fold mandala hold clean velvety indigo margin!
    const mandalaGeo = new THREE.PlaneGeometry(5.75, 5.75);
    const mandalaMat = createMandalaMaterial();

    // Instanced sculpted 3D parametric lotus petals (M09 philosophical climax!)
    const lotusGeo = buildLotusPetalGeometry(config.lotusSegU, config.lotusSegV);
    const lotusMat = createLotusPetalMaterial();
    const lotusSlots = buildLotusSlots(config.lotusPetalCount);

    // Expanding golden wavefront sphere (M08 Integral Yoga!)
    const waveGeo = new THREE.SphereGeometry(1, 32, 24);
    const waveMat = createWaveSphereMaterial();

    const particleGeo = buildParticleGeometry(config.particleCount, 20261225);
    const particleMat = createParticleMaterial(config.curlOctaves);

    const ribbonGeo = buildRibbonGeometry(
      config.ribbonCount,
      config.ribbonSegments,
      77113,
    );
    const ribbonMat = createRibbonMaterial(config.curlOctaves);

    const hopfGeo = buildHopfWeaveGeometry(config.hopfTubeSegments);
    // Spun-glass traveling pulse shaders replace flat constant MeshBasicMaterial loops!
    const hopfMatA = createFilamentTubeMaterial("#D99B36", "#FFF1CE", 0.34, 4.0);
    const hopfMatB = createFilamentTubeMaterial("#6448CC", "#F5BD55", 0.26, 3.0);

    const shells = buildNestedShellsGeometries(config);
    const voronoiMat = createVoronoiShellMaterial();

    const matCoreMeridian = new THREE.LineBasicMaterial({
      color: "#F5BD55",
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const matL1Ico = new THREE.LineBasicMaterial({
      color: "#7254D8",
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const matL1Liss = new THREE.LineBasicMaterial({
      color: "#FFF1CE",
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const matL2Rose = new THREE.LineBasicMaterial({
      color: "#F5BD55",
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const matL3HypoA = new THREE.LineBasicMaterial({
      color: "#7254D8",
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const matL3HypoB = new THREE.LineBasicMaterial({
      color: "#B83D42",
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const matL4Dodeca = new THREE.LineBasicMaterial({
      color: "#6C78B8",
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    // Graduated astronomical containment drafting rings (replaces flat yellow laser bars!)
    const matRing = createDraftingRingMaterial();

    // Inner sacred crystalline icosahedron core seed (gives sculptural macro structure on f0!)
    const coreSeedIco = new THREE.IcosahedronGeometry(0.56, 1);
    const coreSeedEdges = new THREE.EdgesGeometry(coreSeedIco, 1);
    coreSeedIco.dispose();
    const matCoreSeed = new THREE.LineBasicMaterial({
      color: "#FFE6A8",
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const objCoreSeed = new THREE.LineSegments(coreSeedEdges, matCoreSeed);

    // Delicate swirling vortex billboards replace clunky solid pink attractor ball!
    const attrHaloGeo = new THREE.PlaneGeometry(1.15, 1.15);
    const attrVortexMat = createAttractorVortexMaterial();

    // Sculpted procedural 3D Padmasana human figure (Fresnel aura + flowing contour filaments)
    const meditatorGeo = buildMeditatorSurfaceGeometry();
    const meditatorAuraMat = createMeditatorAuraMaterial();
    const meditatorFilGeo = buildMeditatorFilamentsGeometry();
    const meditatorFilMat = new THREE.LineBasicMaterial({
      color: "#F5BD55",
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const objMeditatorFil = new THREE.LineSegments(meditatorFilGeo, meditatorFilMat);

    // Pre-build Line / LineSegments objects to avoid R3F SVG `<line>` type conflict
    const objMeridianA = new THREE.Line(shells.innerMeridianA, matCoreMeridian);
    const objMeridianB = new THREE.Line(shells.innerMeridianB, matCoreMeridian);
    const objL1Ico = new THREE.LineSegments(shells.l1IcoEdges, matL1Ico);
    const objL1Liss = new THREE.Line(shells.l1Lissajous, matL1Liss);
    const objL2Rose = new THREE.LineSegments(shells.l2TorusRose, matL2Rose);
    const objL3HypoA = new THREE.Line(shells.l3HypotrochoidA, matL3HypoA);
    const objL3HypoB = new THREE.Line(shells.l3HypotrochoidB, matL3HypoB);
    const objL4Dodeca = new THREE.LineSegments(shells.l4DodecaEdges, matL4Dodeca);

    return {
      backdropGeo,
      backdropMat,
      coreGlowGeo,
      coreGlowMat,
      mandalaGeo,
      mandalaMat,
      lotusGeo,
      lotusMat,
      lotusSlots,
      waveGeo,
      waveMat,
      particleGeo,
      particleMat,
      ribbonGeo,
      ribbonMat,
      hopfGeo,
      hopfMatA,
      hopfMatB,
      shells,
      voronoiMat,
      matCoreMeridian,
      matL1Ico,
      matL1Liss,
      matL2Rose,
      matL3HypoA,
      matL3HypoB,
      matL4Dodeca,
      matRing,
      coreSeedEdges,
      matCoreSeed,
      objCoreSeed,
      attrHaloGeo,
      attrVortexMat,
      meditatorGeo,
      meditatorAuraMat,
      meditatorFilGeo,
      meditatorFilMat,
      objMeditatorFil,
      objMeridianA,
      objMeridianB,
      objL1Ico,
      objL1Liss,
      objL2Rose,
      objL3HypoA,
      objL3HypoB,
      objL4Dodeca,
    };
  }, [config, width, height]);

  // Cleanly release GPU memory on unmount / profile switch (important on 7.35 GB RAM!)
  useEffect(() => {
    return () => {
      assets.backdropGeo.dispose();
      assets.backdropMat.dispose();
      assets.coreGlowGeo.dispose();
      assets.coreGlowMat.dispose();
      assets.mandalaGeo.dispose();
      assets.mandalaMat.dispose();
      assets.lotusGeo.dispose();
      assets.lotusMat.dispose();
      assets.waveGeo.dispose();
      assets.waveMat.dispose();
      assets.particleGeo.dispose();
      assets.particleMat.dispose();
      assets.ribbonGeo.dispose();
      assets.ribbonMat.dispose();
      assets.hopfGeo.dispose();
      assets.hopfMatA.dispose();
      assets.hopfMatB.dispose();
      assets.voronoiMat.dispose();
      assets.matCoreMeridian.dispose();
      assets.matL1Ico.dispose();
      assets.matL1Liss.dispose();
      assets.matL2Rose.dispose();
      assets.matL3HypoA.dispose();
      assets.matL3HypoB.dispose();
      assets.matL4Dodeca.dispose();
      assets.matRing.dispose();
      assets.coreSeedEdges.dispose();
      assets.matCoreSeed.dispose();
      assets.attrHaloGeo.dispose();
      assets.attrVortexMat.dispose();
      assets.meditatorGeo.dispose();
      assets.meditatorAuraMat.dispose();
      assets.meditatorFilGeo.dispose();
      assets.meditatorFilMat.dispose();
      for (const geo of Object.values(assets.shells)) {
        geo.dispose();
      }
    };
  }, [assets]);

  // Synchronously update all uniforms & billboard orientations from FilmState
  useLayoutEffect(() => {
    const t = state.timeSec;

    // Backdrop
    assets.backdropMat.uniforms.uTime.value = t;
    assets.backdropMat.uniforms.uAnger.value = state.angerIntensity;
    assets.backdropMat.uniforms.uRadiance.value = state.coreRadiance;
    assets.backdropMat.uniforms.uMandala.value = state.mandalaOpacity;
    assets.backdropMat.uniforms.uLotus.value = state.lotusOpacity;
    assets.backdropMat.uniforms.uDissolve.value = state.dissolve;
    assets.backdropMat.uniforms.uResolution.value.set(width, height);

    // Core volumetric glow billboard faces active camera (restrained so center never clips!)
    assets.coreGlowMat.uniforms.uTime.value = t;
    assets.coreGlowMat.uniforms.uRadiance.value = state.coreRadiance * 0.68;
    assets.coreGlowMat.uniforms.uAnger.value = state.angerIntensity;
    if (glowRef.current) {
      glowRef.current.lookAt(
        state.camera.position[0],
        state.camera.position[1],
        state.camera.position[2],
      );
    }

    // Polar SDF 12-fold Mandala faces camera gently along golden axis
    assets.mandalaMat.uniforms.uTime.value = t;
    assets.mandalaMat.uniforms.uBloom.value = state.mandalaBloom;
    assets.mandalaMat.uniforms.uOpacity.value = state.mandalaOpacity;
    if (mandalaRef.current) {
      mandalaRef.current.lookAt(
        state.camera.position[0],
        state.camera.position[1],
        state.camera.position[2],
      );
    }

    // GPU Particle System
    const pu = assets.particleMat.uniforms;
    pu.uTime.value = t;
    pu.uSpin.value = state.spinAngle;
    pu.uPixelRatio.value = dpr;
    pu.uPeaceSettle.value = state.peaceSettle;
    pu.uCoreBreath.value = state.coreBreath;
    pu.uCurlAmp.value = state.curlAmp;
    pu.uAnger.value = state.angerIntensity;
    pu.uAngerWaveRadius.value = state.angerWaveRadius;
    pu.uDesirePull.value = state.desirePull;
    pu.uDesireConverge.value = state.desireConverge;
    pu.uAttractorA.value.set(...state.attractorA);
    pu.uAttractorB.value.set(...state.attractorB);
    pu.uAttractorC.value.set(...state.attractorC);
    pu.uContainment.value = state.containmentLock;
    pu.uShellReveal.value.set(...state.shellReveal);
    pu.uShellLit.value.set(...state.shellLit);
    pu.uRegionLit.value.set(...state.regionLit);
    pu.uShellExplode.value = state.shellExplode;
    pu.uRelapse.value = state.relapseIntensity;
    pu.uWaveRadius.value = state.waveRadius;
    pu.uWaveStrength.value = state.waveStrength;
    pu.uVerifyRadius.value = state.verifyPulseRadius;
    pu.uDissolve.value = state.dissolve;
    pu.uLoopReturn.value = state.loopReturn;
    pu.uRevealPulse.value = state.revealPulseRadius;
    pu.uUnion.value = state.unionConvergence;
    pu.uRadiance.value = state.coreRadiance;
    pu.uMeditatorForm.value = state.meditatorForm;
    pu.uMeditatorBreath.value = state.meditatorBreath;

    // Meditating Padmasana aura & meridian filaments (synchronized breathing + regional illumination + dissolution)
    assets.meditatorAuraMat.uniforms.uTime.value = t;
    assets.meditatorAuraMat.uniforms.uOpacity.value = 0.28 + 0.14 * state.meditatorForm + 0.10 * state.unionConvergence;
    assets.meditatorAuraMat.uniforms.uAnger.value = state.angerIntensity * (1 - 0.85 * state.relapseIntensity);
    assets.meditatorAuraMat.uniforms.uBreath.value = state.meditatorBreath;
    assets.meditatorAuraMat.uniforms.uUnion.value = state.unionConvergence;
    assets.meditatorAuraMat.uniforms.uRegionLit.value.set(...state.regionLit);
    assets.meditatorAuraMat.uniforms.uDissolve.value = state.dissolve * (1 - state.loopReturn);
    assets.meditatorFilMat.opacity =
      (0.24 + 0.16 * state.meditatorForm) *
      (0.85 + 0.15 * state.peaceSettle) *
      (1 - 0.62 * state.dissolve * (1 - state.loopReturn));
    assets.meditatorFilMat.color.set(
      state.angerIntensity * (1 - state.relapseIntensity) > 0.35
        ? "#E06D52"
        : state.lotusOpacity > 0.35
          ? "#FFE5A0"
          : "#F5BD55",
    );

    // Time-lagged analytical light ribbons
    const ru = assets.ribbonMat.uniforms;
    ru.uTime.value = t;
    ru.uSpin.value = state.spinAngle;
    ru.uCurlAmp.value = state.curlAmp;
    ru.uAnger.value = state.angerIntensity;
    ru.uDesirePull.value = state.desirePull;
    ru.uDesireConverge.value = state.desireConverge;
    ru.uAttractorA.value.set(...state.attractorA);
    ru.uAttractorB.value.set(...state.attractorB);
    ru.uAttractorC.value.set(...state.attractorC);
    ru.uContainment.value = state.containmentLock;
    ru.uUnion.value = state.unionConvergence;
    ru.uRelapse.value = state.relapseIntensity;
    ru.uShellLitL3.value = state.shellLit[2];
    ru.uTriStream.value.set(...state.triStream);
    ru.uDissolve.value = state.dissolve;

    // Hopf spun-glass traveling pulse shaders & core crystalline seed
    const weaveFade = (1.0 - 0.52 * state.unionConvergence) * (1 - 0.45 * state.dissolve * (1 - state.loopReturn));
    assets.hopfMatA.uniforms.uTime.value = t;
    assets.hopfMatA.uniforms.uOpacity.value = (0.72 + 0.16 * state.peaceSettle) * weaveFade;
    assets.hopfMatA.uniforms.uAnger.value = state.angerIntensity * (1 - 0.85 * state.relapseIntensity);
    assets.hopfMatB.uniforms.uTime.value = t;
    assets.hopfMatB.uniforms.uOpacity.value = (0.56 + 0.12 * state.harmonyTint) * weaveFade;
    assets.hopfMatB.uniforms.uAnger.value = state.angerIntensity * 0.6 * (1 - 0.85 * state.relapseIntensity);
    assets.matCoreSeed.opacity = (0.34 + 0.16 * state.peaceSettle) * (1 - 0.42 * state.unionConvergence) * (1 - 0.55 * state.dissolve * (1 - state.loopReturn));
    assets.matCoreMeridian.opacity = (0.28 + 0.10 * state.peaceSettle) * (1 - 0.45 * state.unionConvergence) * (1 - 0.55 * state.dissolve * (1 - state.loopReturn));

    // Graduated containment drafting rings (नियंत्रण)
    assets.matRing.uniforms.uTime.value = t;
    assets.matRing.uniforms.uOpacity.value = state.containmentLock * 0.78;

    // Outer nested shells reveal + M06/M08 integration illumination!
    const [r1, r2, r3, r4] = state.shellReveal;
    const [l1, l2, l3, l4] = state.shellLit;
    assets.matL1Ico.opacity = r1 * (0.34 + 0.24 * l1);
    assets.matL1Ico.color.set(l1 > 0.3 ? "#D9B4FF" : "#7254D8");
    assets.matL1Liss.opacity = r1 * (0.52 + 0.30 * l1);
    assets.matL1Liss.color.set(l1 > 0.4 ? "#FFE39C" : "#FFF1CE");
    assets.matL2Rose.opacity = r2 * (0.42 + 0.34 * l2);
    assets.matL2Rose.color.set(l2 > 0.4 ? "#F5BD55" : "#9E82D6");
    assets.matL3HypoA.opacity = r3 * (0.40 + 0.32 * l3);
    assets.matL3HypoA.color.set(l3 > 0.45 ? "#F5BD55" : "#7254D8");
    assets.matL3HypoB.opacity = r3 * (0.32 + 0.30 * state.relapseIntensity * (1 - l3));
    assets.matL3HypoB.color.set(l3 > 0.45 ? "#FFE5A0" : "#B83D42");
    assets.matL4Dodeca.opacity = r4 * (0.36 + 0.34 * l4);
    assets.matL4Dodeca.color.set(l4 > 0.45 ? "#F5BD55" : "#6C78B8");

    assets.voronoiMat.uniforms.uTime.value = t;
    assets.voronoiMat.uniforms.uOpacity.value = r4 * (0.50 + 0.24 * l4);
    assets.voronoiMat.uniforms.uPulseRadius.value = state.revealPulseRadius;
    assets.voronoiMat.uniforms.uUnion.value = state.unionConvergence;
    assets.voronoiMat.uniforms.uLitL4.value = l4;
    assets.voronoiMat.uniforms.uRelapse.value = state.relapseIntensity;
    assets.voronoiMat.uniforms.uVerifyRadius.value = state.verifyPulseRadius;

    // Expanding M08 spherical golden wavefront
    assets.waveMat.uniforms.uStrength.value = state.waveStrength;

    // Instanced 3D parametric lotus petals (M09 philosophical climax!)
    assets.lotusMat.uniforms.uTime.value = t;
    assets.lotusMat.uniforms.uOpacity.value = state.lotusOpacity * (1 - 0.55 * state.dissolve * (1 - state.loopReturn));
    assets.lotusMat.uniforms.uBloom.value = state.lotusBloom;
    if (lotusRef.current && state.lotusOpacity > 0.002) {
      const dummy = new THREE.Object3D();
      for (let i = 0; i < assets.lotusSlots.length; i++) {
        const slot = assets.lotusSlots[i];
        const tierLag = Math.max(0, Math.min(1, (state.lotusBloom - slot.tier * 0.14) / 0.72));
        const eased = tierLag * tierLag * (3 - 2 * tierLag);
        const tilt = slot.closedTilt + (slot.openTilt - slot.closedTilt) * eased;
        const rotY = slot.angle + state.spinAngle * (slot.tier % 2 === 0 ? 0.18 : -0.14);
        const rad = slot.radius * (0.85 + 0.24 * eased);
        dummy.position.set(
          Math.sin(rotY) * rad,
          slot.yOffset + 0.04 * state.meditatorBreath,
          Math.cos(rotY) * rad,
        );
        dummy.rotation.set(tilt + 0.04 * Math.sin(t * 0.9 + i), rotY, 0);
        const sc = slot.scale * (0.35 + 0.65 * eased);
        dummy.scale.set(sc, sc, sc);
        dummy.updateMatrix();
        lotusRef.current.setMatrixAt(i, dummy.matrix);
      }
      lotusRef.current.instanceMatrix.needsUpdate = true;
    }

    // Competing desire attractor vortices (camera-billboarded!)
    const attrVis = state.desirePull * (1 - state.desireConverge * 0.85);
    assets.attrVortexMat.uniforms.uTime.value = t;
    assets.attrVortexMat.uniforms.uOpacity.value = attrVis * 0.88;
    for (const mesh of attrRefs.current) {
      if (mesh) {
        mesh.lookAt(
          state.camera.position[0],
          state.camera.position[1],
          state.camera.position[2],
        );
      }
    }
  }, [assets, state, width, height, dpr]);

  const attrNodes = [state.attractorA, state.attractorB, state.attractorC];
  const ringScale = 1.24 - 0.24 * state.containmentLock;

  return (
    <>
      <CameraRig
        position={state.camera.position}
        target={state.camera.target}
        fov={state.camera.fov}
      />

      {/* Fullscreen atmospheric indigo nebula & anti-banding dither */}
      <mesh
        geometry={assets.backdropGeo}
        material={assets.backdropMat}
        frustumCulled={false}
        renderOrder={-10}
      />

      {/* Volumetric inner core aura billboard */}
      <mesh
        ref={glowRef}
        geometry={assets.coreGlowGeo}
        material={assets.coreGlowMat}
        renderOrder={0}
      />

      {/* Polar SDF 12-fold mathematical mandala (blooms in M04!) */}
      <mesh
        ref={mandalaRef}
        geometry={assets.mandalaGeo}
        material={assets.mandalaMat}
        position={[0, 0, -0.35]}
        renderOrder={1}
      />

      {/* Sculpted procedural 3D human figure in meditative Padmasana posture */}
      <group position={[0, -0.04, 0]}>
        <mesh
          geometry={assets.meditatorGeo}
          material={assets.meditatorAuraMat}
          renderOrder={2}
        />
        <group scale={[1, 1 + state.meditatorBreath * 0.012, 1]}>
          <primitive object={assets.objMeditatorFil} />
        </group>
      </group>

      {/* Core macro sacred geometry: counter-rotating Hopf (3,5) weave + crystalline seed + meridians */}
      <group
        scale={1 + state.coreBreath}
        rotation={[
          0.18 * Math.sin(state.timeSec * 0.35),
          state.spinAngle * 0.85,
          0.08 * Math.cos(state.timeSec * 0.28),
        ]}
      >
        <primitive
          object={assets.objCoreSeed}
          rotation={[-state.spinAngle * 0.6, state.spinAngle * 0.9, 0.3]}
        />
        <mesh geometry={assets.hopfGeo} material={assets.hopfMatA} />
        <mesh
          geometry={assets.hopfGeo}
          material={assets.hopfMatB}
          rotation={[Math.PI * 0.5, 0.42, 0.28]}
          scale={1.08}
        />
        <primitive object={assets.objMeridianA} rotation={[0, state.spinAngle * 0.4, 0]} />
        <primitive object={assets.objMeridianB} rotation={[0, -state.spinAngle * 0.32, 0]} />
      </group>

      {/* Two graduated precision drafting rings (नियंत्रण) */}
      <group scale={[ringScale, 1, ringScale]}>
        <mesh
          geometry={assets.shells.containmentRing}
          material={assets.matRing}
          rotation={[Math.PI / 2 + 0.14 * (1 - state.containmentLock), 0, state.spinAngle]}
        />
        <mesh
          geometry={assets.shells.containmentRing}
          material={assets.matRing}
          rotation={[Math.PI / 2 - 0.18 * (1 - state.containmentLock), 0.3, -state.spinAngle * 1.1]}
          scale={1.08}
        />
      </group>

      {/* Three competing off-axis desire attractor vortices (camera-facing swirling gravity wells) */}
      {state.desirePull > 0.01 &&
        attrNodes.map((pos, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              attrRefs.current[idx] = el;
            }}
            position={[pos[0], pos[1], pos[2]]}
            geometry={assets.attrHaloGeo}
            material={assets.attrVortexMat}
          />
        ))}

      {/* Expanding golden spherical transformation wavefront (M08!) */}
      {state.waveStrength > 0.004 && (
        <mesh
          geometry={assets.waveGeo}
          material={assets.waveMat}
          scale={state.waveRadius}
          renderOrder={4}
        />
      )}

      {/* Sculpted instanced 3D parametric lotus blooming around the figure (M09 climax!) */}
      {state.lotusOpacity > 0.004 && (
        <instancedMesh
          ref={lotusRef}
          args={[assets.lotusGeo, assets.lotusMat, assets.lotusSlots.length]}
          frustumCulled={false}
          renderOrder={1}
        />
      )}

      {/* Four monumental nested outer shells revealed during M03 (Z-exploded during M05!) */}
      <group>
        <group
          position={[0, 0, -1.65 * state.shellExplode]}
          rotation={[0.1 * Math.sin(state.timeSec * 0.2), state.spinAngle * 0.35, 0]}
        >
          <primitive object={assets.objL1Ico} />
          <primitive object={assets.objL1Liss} />
        </group>
        <group
          position={[0, 0, -0.55 * state.shellExplode]}
          rotation={[0.14, -state.spinAngle * 0.22, 0.08 * Math.cos(state.timeSec * 0.25)]}
        >
          <primitive object={assets.objL2Rose} />
        </group>
        <group
          position={[0, 0, 0.55 * state.shellExplode]}
          rotation={[0.08 * Math.sin(state.timeSec * 0.18), state.spinAngle * 0.16, 0]}
        >
          <primitive object={assets.objL3HypoA} />
          <primitive object={assets.objL3HypoB} />
        </group>
        <group
          position={[0, 0, 1.65 * state.shellExplode]}
          rotation={[0, -state.spinAngle * 0.08, 0.06]}
        >
          <primitive object={assets.objL4Dodeca} />
          <mesh
            geometry={assets.shells.l4VoronoiSphere}
            material={assets.voronoiMat}
          />
        </group>
      </group>

      {/* Analytical time-lagged luminous ribbon trails (1 draw call) */}
      <mesh
        geometry={assets.ribbonGeo}
        material={assets.ribbonMat}
        frustumCulled={false}
        renderOrder={2}
      />

      {/* Hero GPU luminous particle field (1 draw call: 10k PREVIEW / 24k FINAL) */}
      <points
        geometry={assets.particleGeo}
        material={assets.particleMat}
        frustumCulled={false}
        renderOrder={3}
      />
    </>
  );
};

export const AimOfYogaScene3D: React.FC<{
  readonly quality?: QualityProfile;
}> = ({ quality = "preview" }) => {
  const { width, height } = useVideoConfig();
  const scale = useCurrentScale();
  const isRendering = getRemotionEnvironment().isRendering;
  const config = QUALITY_CONFIGS[quality];
  const dpr = isRendering
    ? config.dprCap
    : Math.max(0.5, Math.min(config.dprCap, scale));

  return (
    <ThreeCanvas
      width={width}
      height={height}
      dpr={dpr}
      camera={{ fov: 41, near: 0.1, far: 120, position: [-1.1, 1.3, 5.4] }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.02,
      }}
      style={{ position: "absolute", inset: 0 }}
    >
      <IntegralCosmosWorld config={config} dpr={dpr} />
    </ThreeCanvas>
  );
};
