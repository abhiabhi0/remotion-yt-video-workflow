import * as THREE from "three";

/** Deterministic Mulberry32 PRNG — guarantees identical textures on every scrub/render. */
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

/**
 * Generates chiselled indigo-basalt temple stone albedo & bump maps.
 */
export function createBasaltStoneTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 256;
  const rand = createSeededRandom(1063);

  const albedoCanvas = document.createElement("canvas");
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const actx = albedoCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext("2d")!;

  // Base deep basalt tone
  actx.fillStyle = "#c8cedc";
  actx.fillRect(0, 0, size, size);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, size, size);

  // Subtle mineral speckles & chiselled striations
  for (let i = 0; i < 3200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.6 + rand() * 2.4;
    const v = rand();
    const shade = v > 0.5 ? 215 : 155;
    const alpha = 0.05 + rand() * 0.1;
    actx.fillStyle = `rgba(${shade}, ${shade + 4}, ${Math.min(255, shade + 12)}, ${alpha})`;
    actx.beginPath();
    actx.arc(x, y, r, 0, Math.PI * 2);
    actx.fill();

    const bVal = Math.floor(90 + v * 90);
    bctx.fillStyle = `rgba(${bVal}, ${bVal}, ${bVal}, 0.22)`;
    bctx.beginPath();
    bctx.arc(x, y, r * 1.1, 0, Math.PI * 2);
    bctx.fill();
  }

  // Fine diagonal hand-chisel tool marks
  for (let i = 0; i < 140; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 8 + rand() * 22;
    const ang = -0.35 + (rand() - 0.5) * 0.25;
    const bVal = rand() > 0.5 ? 185 : 70;
    bctx.strokeStyle = `rgba(${bVal}, ${bVal}, ${bVal}, 0.18)`;
    bctx.lineWidth = 1.1;
    bctx.beginPath();
    bctx.moveTo(x, y);
    bctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    bctx.stroke();
  }

  const map = new THREE.CanvasTexture(albedoCanvas);
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  for (const t of [map, bumpMap]) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2, 2);
    t.needsUpdate = true;
  }
  return { map, bumpMap };
}

/**
 * Generates hammered antique brass patina bump & roughness variation.
 */
export function createHammeredBrassTexture(): THREE.CanvasTexture {
  const size = 256;
  const rand = createSeededRandom(2063);
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#888888";
  ctx.fillRect(0, 0, size, size);

  // Concentric lathe turning rings
  for (let y = 0; y < size; y += 2) {
    const v = 115 + Math.floor(rand() * 35);
    ctx.fillStyle = `rgba(${v}, ${v}, ${v}, 0.25)`;
    ctx.fillRect(0, y, size, 1);
  }

  // Subtle hammered dimples
  for (let i = 0; i < 650; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rad = 2 + rand() * 5;
    const v = Math.floor(95 + rand() * 75);
    ctx.fillStyle = `rgba(${v}, ${v}, ${v}, 0.16)`;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates raw woven cotton (khadi) fabric weave bump map for shawl folds.
 */
export function createKhadiClothTexture(): THREE.CanvasTexture {
  const size = 256;
  const rand = createSeededRandom(3063);
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, size, size);

  // Subtle warp and weft threads
  for (let i = 0; i < size; i += 3) {
    const v1 = 115 + Math.floor(rand() * 32);
    ctx.fillStyle = `rgba(${v1}, ${v1}, ${v1}, 0.26)`;
    ctx.fillRect(i, 0, 1, size);

    const v2 = 112 + Math.floor(rand() * 36);
    ctx.fillStyle = `rgba(${v2}, ${v2}, ${v2}, 0.24)`;
    ctx.fillRect(0, i, size, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates smooth radial falloff halo texture (zero hard disc edge).
 */
export function createSoftHaloTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.02,
    size / 2,
    size / 2,
    size * 0.5,
  );
  grad.addColorStop(0, "rgba(255, 232, 150, 0.96)");
  grad.addColorStop(0.28, "rgba(255, 200, 96, 0.44)");
  grad.addColorStop(0.65, "rgba(255, 170, 68, 0.12)");
  grad.addColorStop(1, "rgba(255, 170, 68, 0.0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
