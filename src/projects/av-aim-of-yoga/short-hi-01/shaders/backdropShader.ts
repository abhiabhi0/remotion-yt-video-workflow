import * as THREE from "three";
import { COMMON_GLSL } from "./commonGlsl";

/**
 * Full-screen velvety deep midnight-indigo cosmic volume (#060914).
 *
 * NOTE (v2 fix): Do NOT call manual linearToSrgb() — Three.js ACESFilmicToneMapping +
 * WebGL sRGB output encoding already handles linear -> sRGB! Removing double-gamma
 * immediately restores deep obsidian-indigo shadow richness with zero brown wash.
 */
export function createCosmicBackdropMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    depthWrite: false,
    depthTest: false,
    uniforms: {
      uTime: { value: 0 },
      uAnger: { value: 0 },
      uRadiance: { value: 1 },
      uMandala: { value: 0 },
      uLotus: { value: 0 },
      uDissolve: { value: 0 },
      uResolution: { value: new THREE.Vector2(1080, 1920) },
      uIndigoVoid: { value: new THREE.Color("#03050D") },
      uIndigoMid: { value: new THREE.Color("#080E22") },
      uRoyalViolet: { value: new THREE.Color("#2D1C66") },
      uSapphire: { value: new THREE.Color("#10204A") },
      uCrimson: { value: new THREE.Color("#5E1120") },
      uGoldScatter: { value: new THREE.Color("#4A2E0B") },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.9999, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      varying vec2 vUv;
      uniform float uTime;
      uniform float uAnger;
      uniform float uRadiance;
      uniform float uMandala;
      uniform float uLotus;
      uniform float uDissolve;
      uniform vec2 uResolution;
      uniform vec3 uIndigoVoid;
      uniform vec3 uIndigoMid;
      uniform vec3 uRoyalViolet;
      uniform vec3 uSapphire;
      uniform vec3 uCrimson;
      uniform vec3 uGoldScatter;

      ${COMMON_GLSL}

      void main() {
        vec2 uv = vUv;
        float aspect = uResolution.x / uResolution.y;
        // Centered directly behind the hero 3D focal axis (~61% up in WebGL UV)
        vec2 p = uv - vec2(0.495, 0.615);
        p.x *= aspect;

        float r = length(p);
        float t = uTime * 0.14;

        // Subtle multi-octave celestial drift (low luminance, never competes with hero!)
        vec3 nCoord = vec3(p * 2.4, t);
        float nebA = 0.5 + 0.5 * organicNoise(nCoord + vec3(0.0, t * 0.5, 0.0));
        float nebB = 0.5 + 0.5 * organicNoise(nCoord * 2.1 - vec3(t * 0.4, 0.0, t * 0.35));
        float neb = mix(nebA, nebB, 0.45);

        // Rich velvety midnight indigo base
        float vignette = smoothstep(0.06, 0.92, r);
        vec3 col = mixOklab(uIndigoMid, uIndigoVoid, vignette);

        // Cool sapphire radial atmosphere behind sacred geometry (gives luminous gold maximum pop!)
        float sapphMask = exp(-r * r * 3.6) * (0.42 + 0.28 * nebA);
        col = mixOklab(col, uSapphire, sapphMask * 0.62);

        // Delicate off-axis royal violet wisps
        vec2 vOff = p - vec2(-0.14 * sin(t * 0.6), 0.12 * cos(t * 0.45));
        float violetMask = exp(-dot(vOff, vOff) * 4.4) * (0.28 + 0.42 * neb);
        col = mixOklab(col, uRoyalViolet, violetMask * (0.48 + 0.22 * uMandala));

        // TIGHT restrained warm golden scatter immediately behind core (expands gracefully during M09/M10!)
        float scatterWidth = mix(18.0, 5.2, clamp(uDissolve * 0.85 + uLotus * 0.32, 0.0, 1.0));
        float coreScatter = exp(-r * r * scatterWidth) * (0.38 + 0.22 * uRadiance + 0.14 * uDissolve);
        col += uGoldScatter * coreScatter * (0.72 + 0.24 * uLotus);

        // Controlled dark-crimson halo during क्रोध disturbance (preserves indigo edges!)
        float angerRing = exp(-pow((r - 0.26) * 5.6, 2.0)) * uAnger;
        col = mixOklab(
          col,
          uCrimson,
          clamp(angerRing * 0.52 + uAnger * exp(-r * r * 6.0) * 0.24, 0.0, 0.62)
        );

        // Quiet darker indigo pocket behind lower Devanagari caption band
        float captionPocket = smoothstep(0.42, 0.10, uv.y);
        col *= mix(1.0, 0.48, captionPocket);

        // Pure linear output (with tiny linear anti-banding dither before ACES/sRGB encoding)
        col = max(vec3(0.0), col + triDither(gl_FragCoord.xy + vec2(uTime * 11.0)) * 0.0018);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}
