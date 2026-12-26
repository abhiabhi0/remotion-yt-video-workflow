import * as THREE from "three";
import { createSeededRandom } from "../math";

/**
 * Pure procedural, anatomically proportioned 3D human figure seated in
 * meditative Padmasana (lotus posture) — zero AI images, zero stock, zero external meshes.
 *
 * Coordinate frame:
 *   Total height ~1.46 units: base/crossed knees y ≈ -0.60, crown y ≈ +0.86.
 *   Maximum knee span: x ≈ ±0.56 (classic stable triangular meditation silhouette).
 *   Hands rest gently on knees (Jnana/Chin mudra silhouette) for clear negative
 *   space between waist and arms on small vertical mobile screens.
 */

interface LoftRing {
  readonly cx: number;
  readonly cy: number;
  readonly cz: number;
  readonly rx: number;
  readonly rz: number;
  readonly pinchFront?: number; // subtle anatomical sternum/face contour
}

function buildLoftPositionsAndIndices(
  rings: readonly LoftRing[],
  radialSegs: number,
  outPos: number[],
  outIdx: number[],
  closeBottom = false,
  closeTop = false,
): void {
  const baseVert = outPos.length / 3;
  for (let ri = 0; ri < rings.length; ri++) {
    const r = rings[ri];
    const pf = r.pinchFront ?? 0;
    for (let si = 0; si < radialSegs; si++) {
      const a = (si / radialSegs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      // Slight anterior sculpting (positive Z faces viewer)
      const frontMod = sa > 0 ? 1 + pf * sa * sa : 1 - pf * 0.35 * sa * sa;
      outPos.push(r.cx + ca * r.rx, r.cy, r.cz + sa * r.rz * frontMod);
    }
  }
  for (let ri = 0; ri < rings.length - 1; ri++) {
    for (let si = 0; si < radialSegs; si++) {
      const nextS = (si + 1) % radialSegs;
      const a = baseVert + ri * radialSegs + si;
      const b = baseVert + ri * radialSegs + nextS;
      const c = baseVert + (ri + 1) * radialSegs + si;
      const d = baseVert + (ri + 1) * radialSegs + nextS;
      outIdx.push(a, c, b, b, c, d);
    }
  }
  if (closeBottom) {
    const centerIdx = outPos.length / 3;
    const b0 = rings[0];
    outPos.push(b0.cx, b0.cy - 0.01, b0.cz);
    for (let si = 0; si < radialSegs; si++) {
      const nextS = (si + 1) % radialSegs;
      outIdx.push(centerIdx, baseVert + si, baseVert + nextS);
    }
  }
  if (closeTop) {
    const centerIdx = outPos.length / 3;
    const topRing = rings[rings.length - 1];
    const topBase = baseVert + (rings.length - 1) * radialSegs;
    outPos.push(topRing.cx, topRing.cy + 0.012, topRing.cz);
    for (let si = 0; si < radialSegs; si++) {
      const nextS = (si + 1) % radialSegs;
      outIdx.push(centerIdx, topBase + nextS, topBase + si);
    }
  }
}

/** Appends a tapered tube along a 3D Catmull-Rom curve (for limbs, crossed lotus legs, hands). */
function appendTaperedLimb(
  curve: THREE.CatmullRomCurve3,
  radiusFn: (u: number) => number,
  tubularSegs: number,
  radialSegs: number,
  outPos: number[],
  outIdx: number[],
): void {
  const frames = curve.computeFrenetFrames(tubularSegs, false);
  const baseVert = outPos.length / 3;
  const pt = new THREE.Vector3();
  const n = new THREE.Vector3();
  const b = new THREE.Vector3();

  for (let i = 0; i <= tubularSegs; i++) {
    const u = i / tubularSegs;
    curve.getPointAt(u, pt);
    n.copy(frames.normals[i]);
    b.copy(frames.binormals[i]);
    const r = radiusFn(u);

    for (let j = 0; j < radialSegs; j++) {
      const a = (j / radialSegs) * Math.PI * 2;
      const sin = Math.sin(a);
      const cos = -Math.cos(a);
      outPos.push(
        pt.x + r * (cos * n.x + sin * b.x),
        pt.y + r * (cos * n.y + sin * b.y),
        pt.z + r * (cos * n.z + sin * b.z),
      );
    }
  }

  for (let i = 0; i < tubularSegs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const nj = (j + 1) % radialSegs;
      const a = baseVert + i * radialSegs + j;
      const bIdx = baseVert + (i + 1) * radialSegs + j;
      const c = baseVert + (i + 1) * radialSegs + nj;
      const d = baseVert + i * radialSegs + nj;
      outIdx.push(a, bIdx, d, bIdx, c, d);
    }
  }
}

function getTorsoHeadRings(): LoftRing[] {
  // Natural upright seated spinal curve (slight lumbar inward, thoracic gentle swell, poised head)
  return [
    { cx: 0, cy: -0.52, cz: -0.02, rx: 0.24, rz: 0.16, pinchFront: 0.02 }, // seated pelvis base
    { cx: 0, cy: -0.44, cz: -0.01, rx: 0.25, rz: 0.15, pinchFront: 0.03 }, // hips
    { cx: 0, cy: -0.32, cz: 0.005, rx: 0.21, rz: 0.13, pinchFront: 0.05 }, // lower abdomen
    { cx: 0, cy: -0.18, cz: 0.012, rx: 0.175, rz: 0.115, pinchFront: 0.05 }, // tapered waist
    { cx: 0, cy: -0.04, cz: 0.018, rx: 0.20, rz: 0.128, pinchFront: 0.08 }, // lower ribs
    { cx: 0, cy: 0.10, cz: 0.016, rx: 0.238, rz: 0.138, pinchFront: 0.11 }, // chest / heart level
    { cx: 0, cy: 0.21, cz: 0.005, rx: 0.255, rz: 0.128, pinchFront: 0.06 }, // upper chest
    { cx: 0, cy: 0.285, cz: -0.004, rx: 0.195, rz: 0.102, pinchFront: 0.03 }, // collarbone / trapezius
    { cx: 0, cy: 0.335, cz: -0.005, rx: 0.082, rz: 0.078, pinchFront: 0.02 }, // neck base
    { cx: 0, cy: 0.405, cz: 0.0, rx: 0.066, rz: 0.066, pinchFront: 0.02 }, // mid neck
    { cx: 0, cy: 0.465, cz: 0.008, rx: 0.068, rz: 0.072, pinchFront: 0.05 }, // jaw junction
    { cx: 0, cy: 0.50, cz: 0.026, rx: 0.095, rz: 0.112, pinchFront: 0.18 }, // chin
    { cx: 0, cy: 0.57, cz: 0.028, rx: 0.122, rz: 0.135, pinchFront: 0.16 }, // cheeks / serene nose bridge
    { cx: 0, cy: 0.65, cz: 0.020, rx: 0.132, rz: 0.145, pinchFront: 0.10 }, // brow / forehead
    { cx: 0, cy: 0.74, cz: 0.008, rx: 0.118, rz: 0.130, pinchFront: 0.03 }, // upper cranium
    { cx: 0, cy: 0.815, cz: -0.004, rx: 0.068, rz: 0.076, pinchFront: 0.0 }, // crown
    { cx: 0, cy: 0.848, cz: -0.008, rx: 0.018, rz: 0.020, pinchFront: 0.0 }, // crown apex
  ];
}

function getLimbCurves(): {
  readonly curve: THREE.CatmullRomCurve3;
  readonly radiusFn: (u: number) => number;
  readonly isUpper: boolean;
}[] {
  const limbs: {
    curve: THREE.CatmullRomCurve3;
    radiusFn: (u: number) => number;
    isUpper: boolean;
  }[] = [];

  for (const s of [-1, 1]) {
    // Sculpted Padmasana thigh -> knee -> shin -> crossed tucked foot on opposite lap
    limbs.push({
      curve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.14, -0.45, 0.01),
        new THREE.Vector3(s * 0.34, -0.49, 0.09),
        new THREE.Vector3(s * 0.53, -0.52, 0.17), // knee apex (wide crisp base!)
        new THREE.Vector3(s * 0.36, -0.52, 0.25), // folded shin sweeping inward
        new THREE.Vector3(s * 0.08, -0.48, 0.27),
        new THREE.Vector3(-s * 0.15, -0.43, 0.22), // lotus foot tucked over opposite thigh
      ]),
      radiusFn: (u) => {
        if (u < 0.42) return 0.125 - 0.032 * (u / 0.42); // thigh taper
        if (u < 0.54) return 0.092 - 0.012 * Math.sin(((u - 0.42) / 0.12) * Math.PI); // knee
        if (u < 0.86) return 0.084 - 0.034 * ((u - 0.54) / 0.32); // shin -> ankle
        return 0.050 - 0.018 * ((u - 0.86) / 0.14); // tucked foot taper
      },
      isUpper: false,
    });

    // Shoulder -> sloping upper arm -> softly bent elbow -> resting forearm & hand over knee
    limbs.push({
      curve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.235, 0.22, -0.005), // shoulder socket
        new THREE.Vector3(s * 0.315, 0.12, -0.01), // deltoid curve
        new THREE.Vector3(s * 0.345, -0.09, 0.03), // elbow (clean gap from waist!)
        new THREE.Vector3(s * 0.42, -0.27, 0.11), // forearm descending toward knee
        new THREE.Vector3(s * 0.505, -0.405, 0.185), // wrist resting smoothly on knee
        new THREE.Vector3(s * 0.535, -0.435, 0.225), // open relaxed hand
      ]),
      radiusFn: (u) => {
        if (u < 0.15) return 0.086 + 0.008 * Math.sin((u / 0.15) * Math.PI); // rounded shoulder cap
        if (u < 0.5) return 0.072 - 0.014 * ((u - 0.15) / 0.35); // upper arm
        if (u < 0.86) return 0.058 - 0.020 * ((u - 0.5) / 0.36); // forearm -> wrist
        return 0.038 - 0.016 * ((u - 0.86) / 0.14); // relaxed hand taper
      },
      isUpper: true,
    });
  }

  return limbs;
}

/** Builds the translucent 3D Fresnel surface mesh representing the seated human figure. */
export function buildMeditatorSurfaceGeometry(): THREE.BufferGeometry {
  const pos: number[] = [];
  const idx: number[] = [];

  buildLoftPositionsAndIndices(getTorsoHeadRings(), 28, pos, idx, true, true);
  for (const limb of getLimbCurves()) {
    appendTaperedLimb(limb.curve, limb.radiusFn, 28, 12, pos, idx);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.1, 0), 1.4);
  return geo;
}

/**
 * Builds delicate luminous contour/meridian filaments wrapping the lotus figure
 * (spine line, bilateral shoulder-to-knee arcs, harmonic rib rings, lotus leg flow, head halo arc).
 */
export function buildMeditatorFilamentsGeometry(): THREE.BufferGeometry {
  const segs: number[] = [];
  const pushPolyline = (pts: readonly THREE.Vector3[]) => {
    for (let i = 0; i < pts.length - 1; i++) {
      segs.push(
        pts[i].x,
        pts[i].y,
        pts[i].z,
        pts[i + 1].x,
        pts[i + 1].y,
        pts[i + 1].z,
      );
    }
  };

  const rings = getTorsoHeadRings();

  // 8 vertical meridian contours sweeping smoothly from pelvis through heart & crown
  for (let m = 0; m < 8; m++) {
    const a = (m / 8) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const pts: THREE.Vector3[] = [];
    for (const r of rings) {
      const pf = r.pinchFront ?? 0;
      const frontMod = sa > 0 ? 1 + pf * sa * sa : 1 - pf * 0.35 * sa * sa;
      pts.push(new THREE.Vector3(r.cx + ca * r.rx * 1.015, r.cy, r.cz + sa * r.rz * frontMod * 1.015));
    }
    pushPolyline(pts);
  }

  // 6 fine horizontal contour rings (hips, waist, heart, shoulders, neck, brow)
  for (const ri of [1, 3, 5, 7, 9, 13]) {
    const r = rings[ri];
    const pf = r.pinchFront ?? 0;
    const pts: THREE.Vector3[] = [];
    for (let s = 0; s <= 40; s++) {
      const a = (s / 40) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const frontMod = sa > 0 ? 1 + pf * sa * sa : 1 - pf * 0.35 * sa * sa;
      pts.push(new THREE.Vector3(r.cx + ca * r.rx * 1.015, r.cy, r.cz + sa * r.rz * frontMod * 1.015));
    }
    pushPolyline(pts);
  }

  // Flowing contour ribbons along arms, crossed lotus legs, and knees
  for (const limb of getLimbCurves()) {
    const frames = limb.curve.computeFrenetFrames(34, false);
    const pt = new THREE.Vector3();
    for (let k = 0; k < 3; k++) {
      const angle = (k / 3) * Math.PI * 2;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 34; i++) {
        const u = i / 34;
        limb.curve.getPointAt(u, pt);
        const r = limb.radiusFn(u) * 1.02;
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        pts.push(
          new THREE.Vector3(
            pt.x + r * (c * frames.normals[i].x + s * frames.binormals[i].x),
            pt.y + r * (c * frames.normals[i].y + s * frames.binormals[i].y),
            pt.z + r * (c * frames.normals[i].z + s * frames.binormals[i].z),
          ),
        );
      }
      pushPolyline(pts);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(segs, 3));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.1, 0), 1.4);
  return geo;
}

/**
 * Deterministic area-weighted point cloud sampled directly on the sculpted Padmasana
 * anatomy (plus a delicate vertical central luminous axis stream inside the figure).
 * Integrates directly into the single GPU `THREE.Points` buffer (`aLayer = 5.0`)!
 */
export function sampleMeditatorParticles(
  count: number,
  seed = 90517,
): Float32Array {
  const rand = createSeededRandom(seed);
  const out = new Float32Array(count * 3);

  const rings = getTorsoHeadRings();
  const limbs = getLimbCurves();

  // Compute subtle triangle-weighted distribution on surface mesh for uniform density!
  const torsoFrac = 0.44;
  const limbsFrac = 0.46;
  const torsoCount = Math.floor(count * torsoFrac);
  const limbsCount = Math.floor(count * limbsFrac);

  const pt = new THREE.Vector3();
  const tmpFrames = limbs.map((l) => ({
    curve: l.curve,
    radiusFn: l.radiusFn,
    frames: l.curve.computeFrenetFrames(48, false),
  }));

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    if (i < torsoCount) {
      // Sample smoothly along torso, neck, and sculpted head
      // Bias slightly higher density onto chest, shoulders, & serene head silhouette
      const uRaw = rand();
      const u =
        uRaw < 0.28
          ? 0.56 + rand() * 0.44 // extra crisp head & crown!
          : rand();
      const fIdx = u * (rings.length - 1);
      const r0 = rings[Math.floor(fIdx)];
      const r1 = rings[Math.min(rings.length - 1, Math.ceil(fIdx))];
      const t = fIdx - Math.floor(fIdx);

      const cx = r0.cx + (r1.cx - r0.cx) * t;
      const cy = r0.cy + (r1.cy - r0.cy) * t;
      const cz = r0.cz + (r1.cz - r0.cz) * t;
      const rx = r0.rx + (r1.rx - r0.rx) * t;
      const rz = r0.rz + (r1.rz - r0.rz) * t;
      const pf = (r0.pinchFront ?? 0) + ((r1.pinchFront ?? 0) - (r0.pinchFront ?? 0)) * t;

      const a = rand() * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const frontMod = sa > 0 ? 1 + pf * sa * sa : 1 - pf * 0.35 * sa * sa;
      // Subtle shell thickness so figure glows volumetrically, not razor-flat
      const shell = 0.90 + rand() * 0.14;
      out[i3] = cx + ca * rx * shell;
      out[i3 + 1] = cy;
      out[i3 + 2] = cz + sa * rz * frontMod * shell;
    } else if (i < torsoCount + limbsCount) {
      // Sample across crossed lotus legs, knees, arms, and resting hands
      const lIdx = i % tmpFrames.length;
      const limb = tmpFrames[lIdx];
      const u = rand();
      const fi = Math.min(48, Math.floor(u * 48));
      limb.curve.getPointAt(u, pt);
      const rad = limb.radiusFn(u) * (0.86 + rand() * 0.22);
      const a = rand() * Math.PI * 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      out[i3] = pt.x + rad * (c * limb.frames.normals[fi].x + s * limb.frames.binormals[fi].x);
      out[i3 + 1] = pt.y + rad * (c * limb.frames.normals[fi].y + s * limb.frames.binormals[fi].y);
      out[i3 + 2] = pt.z + rad * (c * limb.frames.normals[fi].z + s * limb.frames.binormals[fi].z);
    } else {
      // Internal serene flowing luminous core axis from base -> crown
      const u = rand();
      const y = -0.50 + u * 1.28;
      const a = rand() * Math.PI * 2;
      const r = (0.02 + 0.08 * Math.sin(u * Math.PI)) * Math.sqrt(rand());
      out[i3] = Math.cos(a) * r;
      out[i3 + 1] = y;
      out[i3 + 2] = Math.sin(a) * r + 0.008;
    }
  }

  return out;
}
