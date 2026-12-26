import * as THREE from "three";
import { COMMON_GLSL } from "./commonGlsl";

/**
 * Translucent Fresnel shell shader with subtle procedural 3D Voronoi veins
 * for L4 outer cosmic boundary (cool sapphire-violet -> grazed gold on reveal pulse).
 */
export function createVoronoiShellMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uPulseRadius: { value: 1.0 },
      uUnion: { value: 0 },
      uLitL4: { value: 0 },
      uRelapse: { value: 0 },
      uVerifyRadius: { value: 0 },
      uIndigo: { value: new THREE.Color("#142254") },
      uViolet: { value: new THREE.Color("#7254D8") },
      uGold: { value: new THREE.Color("#F5BD55") },
      uCrimson: { value: new THREE.Color("#B83D42") },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vLocalPos;

      uniform float uTime;
      uniform float uOpacity;
      uniform float uPulseRadius;
      uniform float uUnion;
      uniform float uLitL4;
      uniform float uRelapse;
      uniform float uVerifyRadius;
      uniform vec3 uIndigo;
      uniform vec3 uViolet;
      uniform vec3 uGold;
      uniform vec3 uCrimson;

      ${COMMON_GLSL}

      vec3 hash33(vec3 p) {
        p = vec3(
          dot(p, vec3(127.1, 311.7, 74.7)),
          dot(p, vec3(269.5, 183.3, 246.1)),
          dot(p, vec3(113.5, 271.9, 124.6))
        );
        return fract(sin(p) * 43758.5453);
      }

      float voronoiEdge3(vec3 x) {
        vec3 n = floor(x);
        vec3 f = fract(x);
        float f1 = 8.0;
        float f2 = 8.0;
        for (int k = -1; k <= 1; k++) {
          for (int j = -1; j <= 1; j++) {
            for (int i = -1; i <= 1; i++) {
              vec3 g = vec3(float(i), float(j), float(k));
              vec3 o = hash33(n + g);
              vec3 r = g + o - f;
              float d = dot(r, r);
              if (d < f1) {
                f2 = f1;
                f1 = d;
              } else if (d < f2) {
                f2 = d;
              }
            }
          }
        }
        return sqrt(f2) - sqrt(f1);
      }

      void main() {
        if (uOpacity <= 0.002) discard;

        vec3 V = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - abs(dot(normalize(vNormalW), V)), 3.1);

        float edge = voronoiEdge3(normalize(vLocalPos) * 4.2 + vec3(0.0, uTime * 0.018, 0.0));
        float crack = 1.0 - smoothstep(0.012, 0.055, edge);

        float pDist = abs(length(vWorldPos) - uPulseRadius);
        float pulse = exp(-pDist * pDist * 1.4);
        float vDist = abs(length(vWorldPos) - uVerifyRadius);
        float vPulse = uVerifyRadius > 0.1 ? exp(-vDist * vDist * 2.4) : 0.0;

        vec3 baseCol = mixOklab(uIndigo, uViolet, 0.45 + 0.55 * fresnel);
        // Relapse stresses Voronoi fractures crimson-violet; शारीरिक चेतना seals them molten gold!
        vec3 crackUnlit = mixOklab(uViolet * 0.95, uCrimson, uRelapse * (1.0 - uLitL4) * 0.72);
        vec3 crackCol = mixOklab(crackUnlit, uGold, clamp(pulse * 0.72 + uLitL4 * 0.95 + vPulse * 0.85, 0.0, 1.0));
        vec3 col = baseCol * fresnel * 0.65 + crackCol * crack * (0.28 + 0.55 * pulse + 0.62 * uLitL4 + 0.45 * vPulse);

        float alpha = uOpacity * (fresnel * 0.52 + crack * (0.24 + 0.36 * pulse + 0.42 * uLitL4));
        gl_FragColor = vec4(softShoulder(col) * alpha, clamp(alpha, 0.0, 0.76));
      }
    `,
  });
}

/**
 * Restrained luminous core aura — tight warm ivory heart surrounded by silky amber-gold halo.
 * Tuned (v2) to NEVER clip into a blown-out white hole!
 */
export function createCoreGlowMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uRadiance: { value: 1 },
      uAnger: { value: 0 },
      uIvory: { value: new THREE.Color("#FFF1CE") },
      uGold: { value: new THREE.Color("#F5BD55") },
      uViolet: { value: new THREE.Color("#4B35A3") },
      uCrimson: { value: new THREE.Color("#B83D42") },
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
      uniform float uRadiance;
      uniform float uAnger;
      uniform vec3 uIvory;
      uniform vec3 uGold;
      uniform vec3 uViolet;
      uniform vec3 uCrimson;
      ${COMMON_GLSL}

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;

        float theta = atan(p.y, p.x);
        float harmonic = 0.90 + 0.10 * cos(theta * 6.0 - uTime * 0.32);

        float spark = exp(-r * r * 52.0) * 0.55;
        float inner = exp(-r * r * 14.0) * 0.32;
        float mid = exp(-r * r * 4.8) * 0.14 * harmonic;
        float rim = exp(-r * r * 2.2) * 0.08 * smoothstep(1.0, 0.25, r);

        vec3 midCol = mixOklab(uGold, uCrimson, uAnger * 0.42);
        vec3 outerCol = mixOklab(uViolet, midCol, 0.32);
        vec3 col =
          uIvory * spark +
          mixOklab(midCol, uIvory, 0.45) * inner +
          midCol * mid +
          outerCol * rim;
        col = softShoulder(col * uRadiance);

        float alpha = clamp((spark + inner + mid + rim) * 0.95, 0.0, 0.78);
        gl_FragColor = vec4(col * alpha, alpha);
      }
    `,
  });
}

/**
 * Traveling luminous filament shader for the sculptural Hopf (3,5) weave tubes.
 * Creates exquisite flowing golden light pulses along crisp curved math geometry!
 */
export function createFilamentTubeMaterial(
  baseHex: string,
  accentHex: string,
  speed: number,
  freq: number,
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0.5 },
      uAnger: { value: 0 },
      uSpeed: { value: speed },
      uFreq: { value: freq },
      uBaseColor: { value: new THREE.Color(baseHex) },
      uAccentColor: { value: new THREE.Color(accentHex) },
      uCrimson: { value: new THREE.Color("#C94246") },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mv.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;

      uniform float uTime;
      uniform float uOpacity;
      uniform float uAnger;
      uniform float uSpeed;
      uniform float uFreq;
      uniform vec3 uBaseColor;
      uniform vec3 uAccentColor;
      uniform vec3 uCrimson;

      ${COMMON_GLSL}

      void main() {
        if (uOpacity <= 0.004) discard;
        // Seamless traveling energy waves around closed curve (u in [0, 1])
        float waveA = pow(0.5 + 0.5 * sin((vUv.x * uFreq - uTime * uSpeed) * TAU), 4.0);
        float waveB = pow(0.5 + 0.5 * sin((vUv.x * (uFreq * 0.5) + uTime * uSpeed * 0.65) * TAU + 1.4), 6.0);
        float energy = 0.28 + 0.95 * waveA + 0.55 * waveB;

        // Cylindrical Fresnel core makes ultra-thin tubes read like spun optical glass!
        float ndv = abs(dot(normalize(vNormalV), normalize(vViewPos)));
        float core = 0.45 + 0.55 * pow(ndv, 1.6);

        vec3 tint = mixOklab(uBaseColor, uCrimson, uAnger * 0.48);
        vec3 col = mixOklab(tint, uAccentColor, clamp(waveA * 0.72 + waveB * 0.4, 0.0, 1.0));
        col = softShoulder(col * energy * core);

        float alpha = clamp(uOpacity * (0.34 + 0.66 * energy) * core, 0.0, 0.95);
        gl_FragColor = vec4(col * alpha, alpha);
      }
    `,
  });
}

/**
 * Precision segmented astronomical/sacred drafting ring shader for नियंत्रण containment!
 * Replaces clunky flat laser bars with delicate graduated gold arcs & cardinal tick nodes.
 */
export function createDraftingRingMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uGold: { value: new THREE.Color("#F5BD55") },
      uIvory: { value: new THREE.Color("#FFF1CE") },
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
      uniform float uOpacity;
      uniform vec3 uGold;
      uniform vec3 uIvory;
      ${COMMON_GLSL}

      void main() {
        if (uOpacity <= 0.004) discard;
        // 12 precision graduated arcs around ring circumference
        float seg = sin((vUv.x * 12.0 + uTime * 0.08) * TAU);
        float dash = smoothstep(-0.35, 0.15, seg);
        float node = pow(max(0.0, cos((vUv.x * 6.0 - uTime * 0.04) * TAU)), 18.0);
        vec3 col = mixOklab(uGold, uIvory, node * 0.85) * (0.55 + 0.95 * node);
        float alpha = uOpacity * (0.28 + 0.58 * dash + 0.45 * node);
        gl_FragColor = vec4(softShoulder(col) * alpha, clamp(alpha, 0.0, 0.9));
      }
    `,
  });
}

/**
 * Delicate concentric vortex reticle shader for the 3 competing desire attractors (इच्छाओं).
 * Replaces the clunky solid pink sphere with refined swirling crimson-violet gravity wells!
 */
export function createAttractorVortexMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uCrimson: { value: new THREE.Color("#D4434A") },
      uAmber: { value: new THREE.Color("#E28030") },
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
      uniform float uOpacity;
      uniform vec3 uCrimson;
      uniform vec3 uAmber;
      uniform vec3 uViolet;
      ${COMMON_GLSL}

      void main() {
        if (uOpacity <= 0.004) discard;
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float a = atan(p.y, p.x);

        // Swirling logarithmic spiral arms pulling inward!
        float spiral = pow(0.5 + 0.5 * sin(a * 3.0 + r * 11.0 - uTime * 3.4), 5.0);
        float ringA = exp(-pow((r - 0.42) * 14.0, 2.0)) * 0.65;
        float ringB = exp(-pow((r - 0.72) * 18.0, 2.0)) * 0.35;
        float core = exp(-r * r * 70.0) * 0.85;
        float env = smoothstep(1.0, 0.25, r);

        vec3 col = mixOklab(uViolet, uCrimson, smoothstep(0.9, 0.2, r)) * (spiral * 0.55 + ringB);
        col += mixOklab(uCrimson, uAmber, 0.55) * (ringA + core);
        col = softShoulder(col) * env;

        float alpha = clamp((spiral * 0.42 + ringA + ringB + core) * env * uOpacity, 0.0, 0.85);
        gl_FragColor = vec4(col * alpha, alpha);
      }
    `,
  });
}

/**
 * Whisper-soft translucent Fresnel energy silhouette for the seated Padmasana figure.
 * Transparent dark-indigo core keeps the internal particles crisp while golden-ivory rim
 * contours make the human form unmistakably legible from every orbit angle!
 */
export function createMeditatorAuraMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0.42 },
      uAnger: { value: 0 },
      uBreath: { value: 0 },
      uUnion: { value: 0 },
      uRegionLit: { value: new THREE.Vector4(0, 0, 0, 0) },
      uDissolve: { value: 0 },
      uGold: { value: new THREE.Color("#F5BD55") },
      uIvory: { value: new THREE.Color("#FFF1CE") },
      uViolet: { value: new THREE.Color("#7254D8") },
      uCrimson: { value: new THREE.Color("#C94246") },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec3 vLocalPos;
      uniform float uBreath;
      void main() {
        vec3 p = position;
        float chest = smoothstep(-0.35, 0.22, p.y) * smoothstep(0.46, 0.18, p.y);
        p.xz *= (1.0 + uBreath * 0.032 * chest);
        p.y += uBreath * 0.014 * smoothstep(-0.42, 0.55, p.y);
        vLocalPos = p;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vViewPos = -mv.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec3 vLocalPos;

      uniform float uTime;
      uniform float uOpacity;
      uniform float uAnger;
      uniform float uUnion;
      uniform vec4 uRegionLit;
      uniform float uDissolve;
      uniform vec3 uGold;
      uniform vec3 uIvory;
      uniform vec3 uViolet;
      uniform vec3 uCrimson;

      ${COMMON_GLSL}

      void main() {
        float ndv = abs(dot(normalize(vNormalV), normalize(vViewPos)));
        float fresnel = pow(1.0 - ndv, 2.35);

        // Gentle upward harmonic breath shimmer along torso (subtle, non-strobing)
        float flow = 0.78 + 0.22 * sin(vLocalPos.y * 9.5 - uTime * 1.45);
        float angerZone = smoothstep(-0.38, 0.24, vLocalPos.y) * smoothstep(0.70, 0.22, vLocalPos.y);
        float angerMix = clamp(uAnger * (0.45 + 0.55 * angerZone), 0.0, 1.0);

        float wCrown = smoothstep(0.55, 0.78, vLocalPos.y) * uRegionLit.x;
        float wHead = smoothstep(0.28, 0.48, vLocalPos.y) * smoothstep(0.85, 0.58, vLocalPos.y) * uRegionLit.y;
        float wHeart = smoothstep(-0.14, 0.12, vLocalPos.y) * smoothstep(0.36, 0.16, vLocalPos.y) * uRegionLit.z;
        float wLower = smoothstep(0.05, -0.35, vLocalPos.y) * uRegionLit.w;
        float regBoost = clamp(wCrown + wHead + wHeart + wLower, 0.0, 1.0);

        vec3 calmBase = mixOklab(uViolet * 0.9, uGold, clamp(smoothstep(-0.55, 0.65, vLocalPos.y) * 0.65 + regBoost * 0.55, 0.0, 1.0));
        vec3 calmCol = mixOklab(calmBase, uIvory, clamp(fresnel * 0.62 + regBoost * 0.35 + uUnion * 0.22, 0.0, 1.0));
        vec3 col = mixOklab(calmCol, uCrimson, angerMix * 0.72) * (0.28 + 1.05 * fresnel + 0.42 * regBoost) * flow;

        float alpha = clamp(uOpacity * (0.10 + 0.88 * fresnel) * flow * (1.0 - 0.55 * uDissolve), 0.0, 0.72);
        gl_FragColor = vec4(softShoulder(col) * alpha, alpha);
      }
    `,
  });
}

/**
 * Translucent sculptural 3D lotus petal shader (M09 philosophical climax).
 * Deep sapphire-violet inner base -> luminous gold midrib & rim -> warm ivory translucent tip!
 */
export function createLotusPetalMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uBloom: { value: 0 },
      uViolet: { value: new THREE.Color("#4A349E") },
      uGold: { value: new THREE.Color("#F5BD55") },
      uIvory: { value: new THREE.Color("#FFF1CE") },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 localPos = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          localPos = instanceMatrix * localPos;
        #endif
        vec4 mv = modelViewMatrix * localPos;
        vViewPos = -mv.xyz;
        mat3 nMat = normalMatrix;
        #ifdef USE_INSTANCING
          nMat = mat3(viewMatrix) * mat3(modelMatrix) * mat3(instanceMatrix);
        #endif
        vNormalV = normalize(nMat * normal);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewPos;

      uniform float uTime;
      uniform float uOpacity;
      uniform float uBloom;
      uniform vec3 uViolet;
      uniform vec3 uGold;
      uniform vec3 uIvory;

      ${COMMON_GLSL}

      void main() {
        if (uOpacity <= 0.004) discard;
        float ndv = abs(dot(normalize(vNormalV), normalize(vViewPos)));
        float fresnel = pow(1.0 - ndv, 2.2);

        // Edge vein & central midrib illumination
        float edge = smoothstep(0.14, 0.0, vUv.x) + smoothstep(0.86, 1.0, vUv.x);
        float tip = smoothstep(0.65, 1.0, vUv.y);
        float midrib = exp(-pow((vUv.x - 0.5) * 14.0, 2.0)) * smoothstep(0.0, 0.2, vUv.y);
        float pulse = 0.85 + 0.15 * sin(vUv.y * 8.0 - uTime * 1.15);

        vec3 base = mixOklab(uViolet, uGold, smoothstep(0.08, 0.78, vUv.y));
        vec3 col = mixOklab(base, uIvory, clamp(edge * 0.65 + tip * 0.55 + fresnel * 0.45, 0.0, 1.0));
        col *= (0.34 + 0.85 * fresnel + 0.55 * edge + 0.42 * midrib) * pulse * (0.55 + 0.45 * uBloom);

        float alpha = clamp(uOpacity * (0.14 + 0.52 * fresnel + 0.36 * edge + 0.25 * midrib) * smoothstep(0.0, 0.08, vUv.y), 0.0, 0.76);
        gl_FragColor = vec4(softShoulder(col) * alpha, alpha);
      }
    `,
  });
}

/** Expanding spherical golden wave propagation shader (M08 Integral Yoga!). */
export function createWaveSphereMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uStrength: { value: 0 },
      uGold: { value: new THREE.Color("#F5BD55") },
      uIvory: { value: new THREE.Color("#FFF1CE") },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mv.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      uniform float uStrength;
      uniform vec3 uGold;
      uniform vec3 uIvory;
      ${COMMON_GLSL}
      void main() {
        if (uStrength <= 0.004) discard;
        float ndv = abs(dot(normalize(vNormalV), normalize(vViewPos)));
        float rim = pow(1.0 - ndv, 3.0);
        vec3 col = mixOklab(uGold, uIvory, rim * 0.85) * (0.18 + 1.25 * rim);
        float alpha = clamp(uStrength * (0.04 + 0.65 * rim), 0.0, 0.72);
        gl_FragColor = vec4(softShoulder(col) * alpha, alpha);
      }
    `,
  });
}
