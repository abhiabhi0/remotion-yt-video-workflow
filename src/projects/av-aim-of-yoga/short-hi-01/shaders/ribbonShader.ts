import * as THREE from "three";
import { COMMON_GLSL } from "./commonGlsl";

/**
 * Silky analytical time-lagged curved light trails (1 draw call for 130 PREVIEW / 240 FINAL ribbons).
 *
 * Every vertex along ribbon length `u in [0, 1]` evaluates the trajectory at `t - u * trailLag`
 * directly inside the vertex shader! Zero framebuffer feedback, 100% deterministic frame seeking.
 */
export function createRibbonMaterial(curlOctaves: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uSpin: { value: 0 },
      uOctaves: { value: curlOctaves },
      uCurlAmp: { value: 0.4 },
      uAnger: { value: 0 },
      uDesirePull: { value: 0 },
      uDesireConverge: { value: 0 },
      uAttractorA: { value: new THREE.Vector3() },
      uAttractorB: { value: new THREE.Vector3() },
      uAttractorC: { value: new THREE.Vector3() },
      uContainment: { value: 0 },
      uUnion: { value: 0 },
      uRelapse: { value: 0 },
      uShellLitL3: { value: 0 },
      uTriStream: { value: new THREE.Vector3(0, 0, 0) },
      uDissolve: { value: 0 },
      uColorGold: { value: new THREE.Color("#F5BD55") },
      uColorIvory: { value: new THREE.Color("#FFF1CE") },
      uColorViolet: { value: new THREE.Color("#7254D8") },
      uColorCrimson: { value: new THREE.Color("#B83D42") },
      uColorAmber: { value: new THREE.Color("#E27A2B") },
    },
    vertexShader: /* glsl */ `
      precision highp float;

      attribute float aU;          // 0 (head) -> 1 (tail)
      attribute float aSide;       // -1 or +1 across width
      attribute float aRibbonSeed; // 0..1 unique seed per ribbon
      attribute float aRibbonType; // 0 = Hopf weave stream, 1 = Anger/Desire outer stream, 2 = M04 golden spiral
      attribute float aRibbonIdx;  // 0..1 normalized ribbon index

      uniform float uTime;
      uniform float uSpin;
      uniform float uOctaves;
      uniform float uCurlAmp;
      uniform float uAnger;
      uniform float uDesirePull;
      uniform float uDesireConverge;
      uniform vec3 uAttractorA;
      uniform vec3 uAttractorB;
      uniform vec3 uAttractorC;
      uniform float uContainment;
      uniform float uUnion;
      uniform float uRelapse;
      uniform float uShellLitL3;
      uniform vec3 uTriStream;
      uniform float uDissolve;

      varying float vU;
      varying float vSide;
      varying float vSeed;
      varying float vType;
      varying float vCrimson;
      varying float vAlpha;

      ${COMMON_GLSL}

      vec3 evalPath(float sampleT, float seed, float type, float idxNorm) {
        float phase = idxNorm * TAU;

        if (type < 0.5) {
          // Interlocking toroidal-knot (p=3, q=5) luminous filaments wrapping core
          float u = phase + sampleT * 0.62 + uSpin * 0.6;
          float pK = 3.0;
          float qK = 5.0;
          float minorR = 0.34 + 0.14 * sin(seed * TAU + sampleT * 0.8);
          float majorR = 1.15 + 0.14 * cos(seed * 12.0 + sampleT * 0.45);
          float rXY = majorR + minorR * cos(qK * u);
          vec3 p = vec3(
            rXY * cos(pK * u),
            minorR * sin(qK * u) * 1.18,
            rXY * sin(pK * u)
          );
          p += analyticCurlField(p * 0.9, sampleT * 0.72, uOctaves) * (uCurlAmp * 0.54);
          return p;
        } else if (type < 1.5) {
          // Outer anger & competing desire currents
          float ang = phase + sampleT * (0.95 + 0.45 * seed) * (seed > 0.5 ? 1.0 : -1.0);
          float rad = 1.48 + 0.58 * seed + 0.28 * sin(sampleT * 1.4 + phase * 2.0);
          vec3 p = vec3(
            cos(ang) * rad,
            0.55 * sin(ang * 2.0 + seed * TAU) + 0.18 * cos(sampleT * 1.1 + phase),
            sin(ang) * rad
          );
          // Intense localized curl flares during क्रोध
          p += analyticCurlField(p * 0.82, sampleT * 1.15, uOctaves) * (uCurlAmp * (0.9 + 0.75 * uAnger));

          // Tug toward 3 competing desire attractors!
          float sel = mod(floor(idxNorm * 3.0), 3.0);
          vec3 attr = sel < 0.5 ? uAttractorA : (sel < 1.5 ? uAttractorB : uAttractorC);
          p = mix(p, attr + (p - attr) * 0.38, uDesirePull * 0.62);

          // Equatorial ring clamp on नियंत्रण
          float cAng = atan(p.z, p.x);
          vec3 clamped = vec3(cos(cAng) * 1.56, p.y * 0.16, sin(cAng) * 1.56);
          p = mix(p, clamped, uContainment * 0.68);
          return p;
        } else {
          // 12 majestic logarithmic golden spirals & daily-life tri-streams (M04 + M09!)
          float arm = floor(idxNorm * 12.0);
          float armBase = (arm / 12.0) * TAU;
          float frac = fract(sampleT * 0.22 + seed);
          float radius = mix(4.65, 0.32, smoothstep(0.0, 1.0, frac * uUnion + (1.0 - uUnion) * 0.25));
          float spiralTheta = armBase + (1.0 - radius / 4.65) * 2.6 + uSpin * 0.8;
          vec3 p = vec3(
            cos(spiralTheta) * radius,
            sin(spiralTheta) * radius,
            (seed - 0.5) * 0.45 * (1.0 - uUnion * 0.75)
          );
          // Rotate slightly into 3D before axial mandala lock
          p.yz *= (0.45 + 0.55 * uUnion);
          // In M09, weave the 3 harmonic streams vertically around the lotus & meditating figure!
          float triGroup = mod(arm, 3.0);
          float triOn = triGroup < 0.5 ? uTriStream.x : (triGroup < 1.5 ? uTriStream.y : uTriStream.z);
          if (triOn > 0.01) {
            float elev = (triGroup - 1.0) * 0.65 * sin(spiralTheta * 2.0 + sampleT * 0.7);
            p.y = mix(p.y, p.y * 0.82 + elev, triOn * 0.65);
          }
          return p;
        }
      }

      void main() {
        float trailLag = aRibbonType > 1.5 ? 0.55 : (0.34 + 0.22 * aRibbonSeed);
        float sampleT = uTime - aU * trailLag;
        float dt = 0.025;

        vec3 p = evalPath(sampleT, aRibbonSeed, aRibbonType, aRibbonIdx);
        vec3 pNext = evalPath(sampleT - dt, aRibbonSeed, aRibbonType, aRibbonIdx);
        vec3 tangent = normalize(p - pNext + vec3(0.0001, 0.0, 0.0));

        // Billboarding side vector perpendicular to view ray & tangent
        vec3 viewDir = normalize(cameraPosition - p);
        vec3 sideVec = normalize(cross(tangent, viewDir) + vec3(0.0, 0.0001, 0.0));

        // Tapered silk width: crisp luminous head fading gracefully into fine thread tail
        float taper = pow(1.0 - aU, 1.15) * smoothstep(0.0, 0.07, aU);
        float baseW = aRibbonType > 1.5 ? 0.024 : (aRibbonType > 0.5 ? 0.022 : 0.017);
        float widthBoost = 1.0 + 0.45 * (aRibbonType > 0.5 && aRibbonType < 1.5 ? uAnger : 0.0);
        p += sideVec * aSide * baseW * widthBoost * taper;

        // Alpha & semantic color state
        float vis = 1.0;
        float crimsonMix = 0.0;
        if (aRibbonType < 0.5) {
          vis = (0.42 + 0.26 * aRibbonSeed) * (1.0 - 0.28 * uUnion);
          crimsonMix = uAnger * (1.0 - 0.75 * uRelapse) * 0.32;
        } else if (aRibbonType < 1.5) {
          float turbActive = clamp(uAnger + uRelapse * (1.0 - uShellLitL3), 0.0, 1.0);
          vis = clamp(0.18 + 0.62 * turbActive + 0.48 * uDesirePull + 0.22 * (1.0 - uUnion), 0.0, 0.88) * (1.0 - uShellLitL3 * 0.65);
          crimsonMix = clamp((uAnger * 0.88 + uRelapse * 0.95 + uDesirePull * (1.0 - uDesireConverge) * 0.68) * (1.0 - uShellLitL3), 0.0, 1.0);
        } else {
          float triBoost = max(max(uTriStream.x, uTriStream.y), uTriStream.z);
          vis = smoothstep(0.02, 0.42, uUnion) * (0.46 + 0.34 * aRibbonSeed + 0.16 * triBoost) * (1.0 - 0.35 * uDissolve);
          crimsonMix = 0.0;
        }

        vU = aU;
        vSide = aSide;
        vSeed = aRibbonSeed;
        vType = aRibbonType;
        vCrimson = crimsonMix;
        vAlpha = vis;

        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;

      uniform vec3 uColorGold;
      uniform vec3 uColorIvory;
      uniform vec3 uColorViolet;
      uniform vec3 uColorCrimson;
      uniform vec3 uColorAmber;

      varying float vU;
      varying float vSide;
      varying float vSeed;
      varying float vType;
      varying float vCrimson;
      varying float vAlpha;

      ${COMMON_GLSL}

      void main() {
        if (vAlpha <= 0.008) discard;

        // Soft gaussian ribbon cross-section (silky core thread, never harsh rectangle!)
        float across = exp(-vSide * vSide * 5.2);
        float along = pow(1.0 - vU, 1.45) * smoothstep(0.0, 0.08, vU);
        float headGlow = exp(-vU * vU * 26.0) * 0.75;

        vec3 calmCol = vType > 1.5
          ? mixOklab(uColorGold, uColorIvory, headGlow * 0.85 + 0.18 * vSeed)
          : mixOklab(uColorViolet, uColorGold, 0.55 + 0.40 * vSeed);
        vec3 angerCol = mixOklab(uColorCrimson, uColorAmber, clamp(vSeed * 0.85 + headGlow * 0.4, 0.0, 1.0));
        vec3 col = mixOklab(calmCol, angerCol, vCrimson);

        col = softShoulder(col * (0.78 + headGlow * 0.95));
        float alpha = across * along * vAlpha;
        gl_FragColor = vec4(col * alpha, alpha);
      }
    `,
  });
}
