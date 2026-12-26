import * as THREE from "three";
import { COMMON_GLSL } from "./commonGlsl";

/**
 * Infinite-resolution 12-fold Polar Signed Distance Field (SDF) mathematical mandala.
 * Refined (v2): cleaner balanced core luminosity (zero white blowout!), delicate sapphire-violet
 * outer lace transitioning into crisp luminous gold geometry & warm ivory star points.
 */
export function createMandalaMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uBloom: { value: 0 },
      uOpacity: { value: 0 },
      uGold: { value: new THREE.Color("#F5BD55") },
      uIvory: { value: new THREE.Color("#FFF1CE") },
      uViolet: { value: new THREE.Color("#7254D8") },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      varying vec2 vUv;
      uniform float uTime;
      uniform float uBloom;
      uniform float uOpacity;
      uniform vec3 uGold;
      uniform vec3 uIvory;
      uniform vec3 uViolet;

      ${COMMON_GLSL}

      float sdfStroke(float d, float width, float haloWidth) {
        float ad = abs(d);
        float aa = max(0.0012, fwidth(ad) * 1.25);
        float crisp = 1.0 - smoothstep(width, width + aa, ad);
        float halo = exp(-ad * ad / max(1e-6, haloWidth * haloWidth)) * 0.28;
        return crisp + halo;
      }

      float starRadius(float theta, float n, float rOuter, float sharpness) {
        float sector = TAU / n;
        float a = mod(theta + sector * 0.5, sector) - sector * 0.5;
        return rOuter * cos(PI / n) / max(0.28, cos(a * sharpness));
      }

      void main() {
        if (uOpacity <= 0.002) discard;

        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.02) discard;

        float theta = atan(p.y, p.x);
        float rotSlow = uTime * 0.07;
        float bloom = clamp(uBloom, 0.0, 1.0);

        float radialMask = smoothstep(bloom * 1.06 + 0.08, max(0.0, bloom * 1.06 - 0.18), r);
        float outerEdge = smoothstep(0.99, 0.88, r);

        // 1) Restrained central Bindu + delicate concentric rings (zero blowout!)
        float bindu = exp(-r * r * 190.0) * 0.42;
        float innerRing = sdfStroke(r - 0.145 * (0.65 + 0.35 * bloom), 0.0036, 0.015);
        float secondRing = sdfStroke(r - 0.275 * (0.55 + 0.45 * bloom), 0.0028, 0.013);

        // 2) Crisp 6-fold twin-triangle sacred star
        float starA = starRadius(theta + rotSlow * 1.15, 3.0, 0.34 * bloom, 0.98);
        float starB = starRadius(theta + rotSlow * 1.15 + PI / 3.0, 3.0, 0.34 * bloom, 0.98);
        float starLines = sdfStroke(r - starA, 0.0030, 0.013) + sdfStroke(r - starB, 0.0030, 0.013);

        // 3) 12-fold Fourier lotus rose petals
        float petalInner = 0.45 + 0.095 * abs(cos((theta - rotSlow) * 6.0));
        float petalOuter = 0.625 + 0.115 * cos((theta + rotSlow * 0.6) * 12.0) * smoothstep(0.18, 0.72, bloom);
        float lotus1 = sdfStroke(r - petalInner * bloom, 0.0034, 0.019);
        float lotus2 = sdfStroke(r - petalOuter * bloom, 0.0032, 0.020);

        // 4) Fine 24-petal outer lace + enclosing gold ring + 12 cardinal ticks
        float laceR = 0.775 + 0.036 * sin((theta - rotSlow * 0.35) * 24.0);
        float lace = sdfStroke(r - laceR * bloom, 0.0020, 0.012) * 0.78;
        float outerRing = sdfStroke(r - 0.855 * bloom, 0.0035, 0.018);

        float tickAngular = abs(sin((theta + rotSlow * 0.25) * 6.0));
        float tickBand = smoothstep(0.82, 0.855, r / max(0.01, bloom)) * smoothstep(0.92, 0.88, r / max(0.01, bloom));
        float ticks = (1.0 - smoothstep(0.014, 0.034, tickAngular)) * tickBand * 0.90;

        float spokes = (1.0 - smoothstep(0.010, 0.026, abs(sin((theta - rotSlow * 0.45) * 6.0))))
                     * smoothstep(0.15, 0.28, r) * smoothstep(0.68, 0.42, r) * 0.24;

        vec3 col = vec3(0.0);
        col += mixOklab(uGold, uIvory, 0.75) * bindu;
        col += mixOklab(uGold, uIvory, 0.38) * (innerRing + secondRing) * 0.76;
        col += mixOklab(uGold, uIvory, 0.30) * starLines * 0.68;
        col += mixOklab(uViolet * 1.18, uGold, smoothstep(0.68, 0.22, r)) * (lotus1 * 0.88 + lotus2 * 0.82);
        col += mixOklab(uViolet * 1.1, uGold, 0.52) * (lace + ticks + spokes) * 0.74;
        col += uGold * outerRing * 0.84;

        // Whisper translucent radial tint — keeps deep indigo visible right behind petals!
        float wash = exp(-r * r * 5.2) * 0.11 * bloom;
        col += mixOklab(uViolet * 0.48, uGold * 0.36, smoothstep(0.75, 0.12, r)) * wash;

        col = softShoulder(col) * radialMask * outerEdge * uOpacity;
        float alpha = clamp(max(max(col.r, col.g), col.b) * 1.25, 0.0, 0.92);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}
