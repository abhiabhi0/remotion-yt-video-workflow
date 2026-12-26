import * as THREE from "three";

/**
 * Pure deterministic parametric 3D lotus petal BufferGeometry.
 * Local origin sits at the petal base pivot (y=0); petal extends along +Y,
 * cups gently around +Z, and curls outward as tier angle opens.
 */
export function buildLotusPetalGeometry(
  segU = 16,
  segV = 10,
): THREE.BufferGeometry {
  const vertsX = segV + 1;
  const vertsY = segU + 1;
  const positions = new Float32Array(vertsX * vertsY * 3);
  const uvs = new Float32Array(vertsX * vertsY * 2);
  const indices: number[] = [];

  let pi = 0;
  let ui = 0;
  for (let iu = 0; iu <= segU; iu++) {
    const u = iu / segU; // 0 = base, 1 = lotus tip
    // Classic sacred lotus width envelope: broad sculpted belly, poised pointed tip
    const width = 0.44 * Math.sin(Math.PI * Math.pow(u, 0.70)) * (1.0 - 0.16 * u);
    const length = u * 1.48;
    // Graceful longitudinal S-curve arch (subtle cup near base, soft outward reflex near tip)
    const spineZ = 0.24 * Math.sin(u * Math.PI * 0.92) - 0.14 * Math.pow(u, 2.8);

    for (let iv = 0; iv <= segV; iv++) {
      const vNorm = iv / segV;
      const v = vNorm * 2 - 1; // -1 .. +1 across breadth
      // Transverse cupping + delicate central lotus midrib crease
      const cup = 0.14 * v * v * Math.sin(u * Math.PI);
      const midrib = -0.022 * Math.exp(-v * v * 14.0) * Math.sin(u * Math.PI);

      positions[pi++] = v * width;
      positions[pi++] = length;
      positions[pi++] = spineZ + cup + midrib;

      uvs[ui++] = vNorm;
      uvs[ui++] = u;
    }
  }

  for (let iu = 0; iu < segU; iu++) {
    for (let iv = 0; iv < segV; iv++) {
      const a = iu * vertsX + iv;
      const b = a + 1;
      const c = a + vertsX;
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.74, 0.1), 1.1);
  return geo;
}

export interface LotusPetalSlot {
  readonly tier: number;
  readonly angle: number;
  readonly radius: number;
  readonly yOffset: number;
  readonly closedTilt: number;
  readonly openTilt: number;
  readonly scale: number;
}

/**
 * Generates deterministic 3-tier Fibonacci-staggered petal placements:
 * - Tier 0 (inner chalice): 8 upright ivory-gold petals cradling the meditating figure
 * - Tier 1 (middle corolla): 12 balanced blooming petals
 * - Tier 2 (outer crown): 16 wide radiant petals opening toward the cosmos
 */
export function buildLotusSlots(totalPetals: number): LotusPetalSlot[] {
  const counts =
    totalPetals >= 36 ? [8, 12, 16] : totalPetals >= 24 ? [6, 8, 10] : [6, 6, 8];
  const slots: LotusPetalSlot[] = [];

  const tierCfg = [
    { radius: 0.42, y: -0.66, closed: 0.16, open: 0.66, scale: 0.86 },
    { radius: 0.62, y: -0.71, closed: 0.30, open: 1.08, scale: 1.16 },
    { radius: 0.84, y: -0.76, closed: 0.46, open: 1.38, scale: 1.48 },
  ];

  counts.forEach((n, tier) => {
    const cfg = tierCfg[tier];
    const phaseOff = tier * (Math.PI / n) + tier * 0.21;
    for (let i = 0; i < n; i++) {
      slots.push({
        tier,
        angle: (i / n) * Math.PI * 2 + phaseOff,
        radius: cfg.radius,
        yOffset: cfg.y,
        closedTilt: cfg.closed,
        openTilt: cfg.open,
        scale: cfg.scale,
      });
    }
  });

  return slots;
}
