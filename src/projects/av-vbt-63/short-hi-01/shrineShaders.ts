import * as THREE from "three";

/**
 * Custom GLSL shader for the unified consciousness field (Shot 3 instant mandala pulse & Shot 5 Condition 2).
 * Produces smooth, non-strobing concentric harmonic waves in warm gold & deep indigo.
 */
export function createConsciousnessFieldMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0 },
      uColorGold: { value: new THREE.Color("#FFE28A") },
      uColorAmber: { value: new THREE.Color("#D98A3A") },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform float uTime;
      uniform float uIntensity;
      uniform vec3 uColorGold;
      uniform vec3 uColorAmber;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float angle = atan(p.y, p.x);

        // Smooth radial envelope
        float envelope = exp(-r * r * 2.6) * smoothstep(1.0, 0.18, r);

        // Gentle 12-fold lotus-like harmonic modulation (very subtle, meditative)
        float petal = 0.5 + 0.5 * cos(angle * 12.0 + uTime * 0.25);
        float ripples = 0.5 + 0.5 * sin(r * 16.0 - uTime * 1.15);

        float coreGlow = exp(-r * r * 5.2);
        float ringGlow = envelope * (0.55 + 0.25 * ripples + 0.20 * petal * smoothstep(0.15, 0.65, r));

        vec3 col = mix(uColorAmber, uColorGold, clamp(coreGlow * 1.2 + 0.25, 0.0, 1.0));
        float alpha = clamp((coreGlow * 0.55 + ringGlow * 0.45) * uIntensity, 0.0, 0.92);

        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

/**
 * Custom GLSL shader for Shot 4 ignition wavefront — a spherical wave of warm light
 * expanding outward from the diya wick across the 3D chamber on ignition.
 */
export function createIgnitionWaveMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uProgress: { value: 0 },
      uOpacity: { value: 0 },
      uColor: { value: new THREE.Color("#FFD580") },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform float uProgress;
      uniform float uOpacity;
      uniform vec3 uColor;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float waveRadius = uProgress * 0.92;
        float band = exp(-pow((r - waveRadius) * 6.5, 2.0));
        float fill = smoothstep(waveRadius + 0.12, 0.0, r) * 0.22;
        float fadeOut = smoothstep(1.0, 0.15, r);
        float alpha = (band * 0.55 + fill) * fadeOut * uOpacity;
        gl_FragColor = vec4(uColor, clamp(alpha, 0.0, 0.85));
      }
    `,
  });
}

/**
 * Custom GLSL cosmic sky backdrop shader for Shot 6 ("सम्पूर्ण ब्रह्मांड... दिव्य चेतना के प्रकाश से परिपूर्ण").
 * Analytic multi-octave nebula flow transitioning from nocturnal indigo to warm golden dawn.
 */
export function createCosmicSkyMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uPull: { value: 0 },
      uRadiance: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform float uTime;
      uniform float uPull;
      uniform float uRadiance;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float amp = 0.5;
        for (int i = 0; i < 4; i++) {
          v += amp * noise(p);
          p *= 2.03;
          amp *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 p = (vUv - 0.5) * vec2(1.8, 3.2);
        float r = length(p * vec2(1.0, 0.65));

        float n1 = fbm(p * 1.35 + vec2(uTime * 0.015, -uTime * 0.01));
        float n2 = fbm(p * 2.6 - vec2(n1 * 0.6, uTime * 0.02));
        float nebula = smoothstep(0.22, 0.84, n1 * 0.65 + n2 * 0.35);

        vec3 deepSpace = vec3(0.032, 0.042, 0.088);
        vec3 indigoMist = vec3(0.145, 0.205, 0.38);
        vec3 goldenDawn = vec3(0.90, 0.68, 0.34);

        vec3 col = mix(deepSpace, indigoMist, nebula * 0.92);
        float centerAura = exp(-r * r * 1.35);
        col += indigoMist * centerAura * 0.32;
        col = mix(col, goldenDawn, (centerAura * 0.48 + nebula * 0.35) * uRadiance);

        float alpha = smoothstep(0.02, 0.30, uPull) * (0.90 + 0.10 * uRadiance);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}
