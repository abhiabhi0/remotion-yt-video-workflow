import * as THREE from "three";
import { createSeededRandom, fibonacciSpherePoint, GOLDEN_ANGLE } from "../math";
import { sampleMeditatorParticles } from "./meditator";
import type { QualityConfig } from "../types";

/**
 * Builds the deterministic GPU particle BufferGeometry (1 draw call for all layers).
 * Layer breakdown:
 *   - First 10k (PREVIEW) / 24k (FINAL) follow the exact original cosmos allocation:
 *     22% Layer 0 Core, 24% Layer 1 Hopf, 20% Layer 2 Collar, 26% Layer 3 Shells, 8% Layer 4 Dust
 *   - Remaining 3,200 (PREVIEW) / 6,000 (FINAL) form Layer 5: recognizable Padmasana human figure
 *     coalescing gracefully from surrounding golden particles!
 */
export function buildParticleGeometry(
  count: number,
  seed = 20261225,
): THREE.BufferGeometry {
  const rand = createSeededRandom(seed);
  const positions = new Float32Array(count * 3); // dummy placeholder required by Three.js
  const posFib = new Float32Array(count * 3);
  const posShell = new Float32Array(count * 3);
  const posMandala = new Float32Array(count * 3);
  const layer = new Float32Array(count);
  const pSeed = new Float32Array(count);
  const phase = new Float32Array(count);
  const size = new Float32Array(count);
  const shellId = new Float32Array(count);

  const meditatorCount = count > 20000 ? 6000 : count > 11000 ? 3200 : 0;
  const cosmosCount = count - meditatorCount;

  const coreCount = Math.floor(cosmosCount * 0.22);
  const hopfCount = Math.floor(cosmosCount * 0.24);
  const collarCount = Math.floor(cosmosCount * 0.2);
  const shellCount = Math.floor(cosmosCount * 0.26);

  const meditatorPts = meditatorCount > 0 ? sampleMeditatorParticles(meditatorCount, 90517) : null;

  const tmp = new THREE.Vector3();

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const s = rand();
    pSeed[i] = s;
    phase[i] = rand() * Math.PI * 2;

    // Power-law optical particle sizing: 75% crisp dust, 20% mid, 5% hero luminous motes
    const szRoll = rand();
    size[i] =
      szRoll < 0.75
        ? 0.42 + rand() * 0.36
        : szRoll < 0.95
          ? 0.85 + rand() * 0.55
          : 1.45 + rand() * 0.75;

    // Mandala destination point (12-fold rose + golden-angle phyllotaxis rings)
    const arm = Math.floor(rand() * 12);
    const radialT = Math.pow(rand(), 0.65);
    const mRad = 0.28 + radialT * 2.55;
    const mTheta =
      (arm / 12) * Math.PI * 2 +
      (rand() - 0.5) * 0.14 +
      0.16 * Math.cos(mRad * 3.1);
    const roseMod = 1.0 + 0.14 * Math.cos(mTheta * 12.0);
    posMandala[i3] = Math.cos(mTheta) * mRad * roseMod;
    posMandala[i3 + 1] = Math.sin(mTheta) * mRad * roseMod;
    posMandala[i3 + 2] = (rand() - 0.5) * 0.24 * (1 - radialT * 0.5);

    if (i < coreCount) {
      // Layer 0 — Fibonacci golden sphere core
      layer[i] = 0;
      const rCore = 0.78 + (rand() < 0.22 ? rand() * 0.22 : 0.04 * (rand() - 0.5));
      fibonacciSpherePoint(i, coreCount, rCore, tmp);
      posFib[i3] = tmp.x;
      posFib[i3 + 1] = tmp.y;
      posFib[i3 + 2] = tmp.z;
    } else if (i < coreCount + hopfCount) {
      // Layer 1 — Sculpted Hopf/torus filament dust
      layer[i] = 1;
      const localIdx = i - coreCount;
      fibonacciSpherePoint(localIdx, hopfCount, 1.0, tmp);
      posFib[i3] = tmp.x;
      posFib[i3 + 1] = tmp.y;
      posFib[i3 + 2] = tmp.z;
      phase[i] = (localIdx / hopfCount) * Math.PI * 2;
    } else if (i < coreCount + hopfCount + collarCount) {
      // Layer 2 — Equatorial anger/desire collar
      layer[i] = 2;
      const localIdx = i - coreCount - hopfCount;
      fibonacciSpherePoint(localIdx, collarCount, 1.0, tmp);
      posFib[i3] = tmp.x;
      posFib[i3 + 1] = tmp.y;
      posFib[i3 + 2] = tmp.z;
    } else if (i < coreCount + hopfCount + collarCount + shellCount) {
      // Layer 3 — Monumental hidden nested outer shells L1..L4
      layer[i] = 3;
      const localIdx = i - coreCount - hopfCount - collarCount;
      const sId = localIdx % 4;
      shellId[i] = sId;

      if (sId === 0) {
        // L1: Icosahedral/Lissajous Mind sphere (R = 1.98)
        const u = rand() * Math.PI * 2;
        if (rand() < 0.52) {
          posShell[i3] = Math.sin(3 * u + 0.4) * 1.95;
          posShell[i3 + 1] = Math.sin(4 * u) * 1.95;
          posShell[i3 + 2] = Math.sin(5 * u + 0.9) * 1.95;
        } else {
          fibonacciSpherePoint(localIdx, shellCount, 1.98, tmp);
          posShell[i3] = tmp.x;
          posShell[i3 + 1] = tmp.y;
          posShell[i3 + 2] = tmp.z;
        }
      } else if (sId === 1) {
        // L2: Parametric Toroidal Rose Heart (R=2.75)
        const u = rand() * Math.PI * 2;
        const v = rand() * Math.PI * 2;
        const rose = 0.42 + 0.16 * Math.cos(6 * u);
        const rr = 2.65 + rose * Math.cos(v);
        posShell[i3] = rr * Math.cos(u);
        posShell[i3 + 1] = rose * Math.sin(v) * 1.45;
        posShell[i3 + 2] = rr * Math.sin(u);
      } else if (sId === 2) {
        // L3: Tilted Hypotrochoid Orbital Cage (R ≈ 3.65)
        const t = rand() * Math.PI * 2 * 3;
        const bigR = 2.75;
        const smallR = 1.05;
        const d = 1.55;
        const hx = (bigR - smallR) * Math.cos(t) + d * Math.cos(((bigR - smallR) / smallR) * t);
        const hz = (bigR - smallR) * Math.sin(t) - d * Math.sin(((bigR - smallR) / smallR) * t);
        const hy = Math.sin(t * 1.5) * 1.25;
        posShell[i3] = hx * 1.12;
        posShell[i3 + 1] = hy * 1.35 + (rand() - 0.5) * 0.16;
        posShell[i3 + 2] = hz * 1.12;
      } else {
        // L4: Dodecahedral Cosmic Boundary Lattice (R = 4.65, partial arcs)
        fibonacciSpherePoint(localIdx, shellCount, 4.65 + (rand() - 0.5) * 0.12, tmp);
        posShell[i3] = tmp.x;
        posShell[i3 + 1] = tmp.y;
        posShell[i3 + 2] = tmp.z;
      }
      positions[i3] = posShell[i3];
      positions[i3 + 1] = posShell[i3 + 1];
      positions[i3 + 2] = posShell[i3 + 2];
    } else if (i < cosmosCount) {
      // Layer 4 — Distant deep-field ambient dust
      layer[i] = 4;
      const dist = 8.5 + rand() * 14.0;
      const theta = i * GOLDEN_ANGLE;
      const y = (rand() - 0.5) * 18.0;
      posShell[i3] = Math.cos(theta) * dist;
      posShell[i3 + 1] = y;
      posShell[i3 + 2] = Math.sin(theta) * dist - 5.0;
      size[i] *= 0.65;
    } else if (meditatorPts) {
      // Layer 5 — Sculpted 3D Padmasana human figure coalescing from surrounding cloud!
      layer[i] = 5;
      const mi = i - cosmosCount;
      const mi3 = mi * 3;
      const mx = meditatorPts[mi3];
      const my = meditatorPts[mi3 + 1] - 0.04;
      const mz = meditatorPts[mi3 + 2];
      // Target anatomical position stored in aPosShell
      posShell[i3] = mx;
      posShell[i3 + 1] = my;
      posShell[i3 + 2] = mz;
      // Surrounding orbital cloud spawn position stored in aPosFib (gradually converges!)
      const expand = 1.65 + rand() * 1.45;
      const swirlAng = (rand() - 0.5) * 1.35;
      const cs = Math.cos(swirlAng);
      const sn = Math.sin(swirlAng);
      posFib[i3] = (mx * cs - mz * sn) * expand;
      posFib[i3 + 1] = my * (0.9 + 0.3 * rand()) + (rand() - 0.5) * 0.45;
      posFib[i3 + 2] = (mx * sn + mz * cs) * expand;
      // Fine luminous golden spark sizing so human silhouette stays razor-crisp!
      size[i] = 0.48 + Math.pow(rand(), 2.2) * 0.92;
      positions[i3] = mx;
      positions[i3 + 1] = my;
      positions[i3 + 2] = mz;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aPosFib", new THREE.BufferAttribute(posFib, 3));
  geo.setAttribute("aPosShell", new THREE.BufferAttribute(posShell, 3));
  geo.setAttribute("aPosMandala", new THREE.BufferAttribute(posMandala, 3));
  geo.setAttribute("aLayer", new THREE.BufferAttribute(layer, 1));
  geo.setAttribute("aSeed", new THREE.BufferAttribute(pSeed, 1));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
  geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
  geo.setAttribute("aShellId", new THREE.BufferAttribute(shellId, 1));
  // Generous bounding sphere prevents frustum culling during pull-back & vertex morphing!
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 30);
  return geo;
}

/**
 * Builds batched triangle-strip ribbon geometry evaluated analytically at `t - u * trailLag`.
 * Single draw call for all silky glowing trails!
 */
export function buildRibbonGeometry(
  ribbonCount: number,
  segments: number,
  seed = 77113,
): THREE.BufferGeometry {
  const rand = createSeededRandom(seed);
  const vertsPerRibbon = (segments + 1) * 2;
  const trisPerRibbon = segments * 2;
  const totalVerts = ribbonCount * vertsPerRibbon;
  const totalIndices = ribbonCount * trisPerRibbon * 3;

  const positions = new Float32Array(totalVerts * 3);
  const aU = new Float32Array(totalVerts);
  const aSide = new Float32Array(totalVerts);
  const aRibbonSeed = new Float32Array(totalVerts);
  const aRibbonType = new Float32Array(totalVerts);
  const aRibbonIdx = new Float32Array(totalVerts);
  const indices = new Uint32Array(totalIndices);

  const hopfCount = Math.floor(ribbonCount * 0.36);
  const turbCount = Math.floor(ribbonCount * 0.40);

  let vi = 0;
  let ii = 0;
  for (let r = 0; r < ribbonCount; r++) {
    const rSeed = rand();
    const rType = r < hopfCount ? 0 : r < hopfCount + turbCount ? 1 : 2;
    const typeTotal =
      rType === 0
        ? hopfCount
        : rType === 1
          ? turbCount
          : Math.max(1, ribbonCount - hopfCount - turbCount);
    const localIdx =
      rType === 0 ? r : rType === 1 ? r - hopfCount : r - hopfCount - turbCount;
    const idxNorm = localIdx / typeTotal;
    const baseV = vi;

    for (let s = 0; s <= segments; s++) {
      const u = s / segments;
      for (const side of [-1, 1]) {
        aU[vi] = u;
        aSide[vi] = side;
        aRibbonSeed[vi] = rSeed;
        aRibbonType[vi] = rType;
        aRibbonIdx[vi] = idxNorm;
        vi++;
      }
    }

    for (let s = 0; s < segments; s++) {
      const i0 = baseV + s * 2;
      const i1 = i0 + 1;
      const i2 = i0 + 2;
      const i3 = i0 + 3;
      indices[ii++] = i0;
      indices[ii++] = i2;
      indices[ii++] = i1;
      indices[ii++] = i1;
      indices[ii++] = i2;
      indices[ii++] = i3;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aU", new THREE.BufferAttribute(aU, 1));
  geo.setAttribute("aSide", new THREE.BufferAttribute(aSide, 1));
  geo.setAttribute("aRibbonSeed", new THREE.BufferAttribute(aRibbonSeed, 1));
  geo.setAttribute("aRibbonType", new THREE.BufferAttribute(aRibbonType, 1));
  geo.setAttribute("aRibbonIdx", new THREE.BufferAttribute(aRibbonIdx, 1));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 25);
  return geo;
}

/**
 * Builds sculptural parametric (p=3, q=5) golden harmonic weave surrounding the core.
 * Gives the opening Frame 0 unmistakable mathematical architecture (never a plain dot ball!).
 */
export function buildHopfWeaveGeometry(
  tubularSegments: number,
): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [];
  const pK = 3;
  const qK = 5;
  for (let i = 0; i <= tubularSegments; i++) {
    const u = (i / tubularSegments) * Math.PI * 2;
    const majorR = 1.16;
    const minorR = 0.34;
    const r = majorR + minorR * Math.cos(qK * u);
    pts.push(
      new THREE.Vector3(
        r * Math.cos(pK * u),
        minorR * Math.sin(qK * u) * 1.15,
        r * Math.sin(pK * u),
      ),
    );
  }
  const curve = new THREE.CatmullRomCurve3(pts, true);
  return new THREE.TubeGeometry(curve, tubularSegments, 0.0062, 7, true);
}

/**
 * Builds the 4 monumental nested sacred-geometry shells revealed during M03 pull-back.
 * Pure mathematical line/edge constructions — zero external assets.
 */
export function buildNestedShellsGeometries(cfg: QualityConfig): {
  readonly l1IcoEdges: THREE.EdgesGeometry;
  readonly l1Lissajous: THREE.BufferGeometry;
  readonly l2TorusRose: THREE.BufferGeometry;
  readonly l3HypotrochoidA: THREE.BufferGeometry;
  readonly l3HypotrochoidB: THREE.BufferGeometry;
  readonly l4DodecaEdges: THREE.EdgesGeometry;
  readonly l4VoronoiSphere: THREE.SphereGeometry;
  readonly innerMeridianA: THREE.BufferGeometry;
  readonly innerMeridianB: THREE.BufferGeometry;
  readonly containmentRing: THREE.TorusGeometry;
} {
  // L1: Geodesic Icosahedron (Mind) + 3D Lissajous (3:4:5) nodal curve
  const ico = new THREE.IcosahedronGeometry(1.98, 1);
  const l1IcoEdges = new THREE.EdgesGeometry(ico, 1);
  ico.dispose();

  const lissPts: THREE.Vector3[] = [];
  for (let i = 0; i <= cfg.lissajousSegments; i++) {
    const u = (i / cfg.lissajousSegments) * Math.PI * 2;
    lissPts.push(
      new THREE.Vector3(
        Math.sin(3 * u + 0.4) * 1.92,
        Math.sin(4 * u) * 1.92,
        Math.sin(5 * u + 0.9) * 1.92,
      ),
    );
  }
  const l1Lissajous = new THREE.BufferGeometry().setFromPoints(lissPts);

  // L2: Parametric Toroidal Rose (Heart) — delicate intersecting meridian/latitude line pairs
  const rosePts: THREE.Vector3[] = [];
  const uCount = cfg.torusRoseSegmentsU;
  const vCount = 8; // 8 sculpted golden-rose meridian bands
  for (let band = 0; band < vCount; band++) {
    const v = (band / vCount) * Math.PI * 2;
    for (let i = 0; i < uCount; i++) {
      const u0 = (i / uCount) * Math.PI * 2;
      const u1 = ((i + 1) / uCount) * Math.PI * 2;
      // Leave graceful intentional arc gaps (incomplete state!)
      if ((i + band * 7) % 24 > 19) continue;
      for (const u of [u0, u1]) {
        const rose = 0.42 + 0.16 * Math.cos(6 * u);
        const rr = 2.68 + rose * Math.cos(v);
        rosePts.push(
          new THREE.Vector3(
            rr * Math.cos(u),
            rose * Math.sin(v) * 1.48,
            rr * Math.sin(u),
          ),
        );
      }
    }
  }
  const l2TorusRose = new THREE.BufferGeometry().setFromPoints(rosePts);

  // L3: Tilted Hypotrochoid twin orbital cages (Desire / Vital)
  const makeHypo = (tilt: number, d: number) => {
    const pts: THREE.Vector3[] = [];
    const bigR = 2.75;
    const smallR = 1.05;
    for (let i = 0; i <= cfg.hypotrochoidSegments; i++) {
      const t = (i / cfg.hypotrochoidSegments) * Math.PI * 2 * 3;
      const hx =
        (bigR - smallR) * Math.cos(t) +
        d * Math.cos(((bigR - smallR) / smallR) * t);
      const hz =
        (bigR - smallR) * Math.sin(t) -
        d * Math.sin(((bigR - smallR) / smallR) * t);
      const hy = Math.sin(t * 1.5) * 1.15;
      const v = new THREE.Vector3(hx * 1.12, hy * 1.32, hz * 1.12);
      v.applyAxisAngle(new THREE.Vector3(1, 0, 0.35).normalize(), tilt);
      pts.push(v);
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  };
  const l3HypotrochoidA = makeHypo(0.42, 1.55);
  const l3HypotrochoidB = makeHypo(-0.62, 1.28);

  // L4: Dodecahedral cosmic cage + translucent Voronoi-veined sphere
  const dodeca = new THREE.DodecahedronGeometry(4.65, 1);
  const l4DodecaEdges = new THREE.EdgesGeometry(dodeca, 1);
  dodeca.dispose();
  const l4VoronoiSphere = new THREE.SphereGeometry(4.58, 36, 28);

  // Opening core hairline meridian rings (gives immediate astronomical depth on Frame 0)
  const mkRing = (r: number, segs: number, tiltX: number, tiltZ: number) => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const v = new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r);
      v.applyEuler(new THREE.Euler(tiltX, 0, tiltZ));
      pts.push(v);
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  };
  const innerMeridianA = mkRing(1.52, 140, 0.38, 0.16);
  const innerMeridianB = mkRing(1.68, 140, -0.52, 0.34);

  const containmentRing = new THREE.TorusGeometry(1.58, 0.0055, 8, 160);

  return {
    l1IcoEdges,
    l1Lissajous,
    l2TorusRose,
    l3HypotrochoidA,
    l3HypotrochoidB,
    l4DodecaEdges,
    l4VoronoiSphere,
    innerMeridianA,
    innerMeridianB,
    containmentRing,
  };
}
