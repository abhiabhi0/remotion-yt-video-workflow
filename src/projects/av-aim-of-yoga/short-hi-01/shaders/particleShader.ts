import * as THREE from "three";
import { COMMON_GLSL } from "./commonGlsl";

/**
 * Hero GPU particle system (1 draw call for 10k PREVIEW / 24k FINAL luminous particles).
 *
 * Layer encoding (attribute `aLayer`):
 *   0.0 = Inner Fibonacci sanctuary core
 *   1.0 = Sculpted Hopf / torus-weave golden filament dust (MACRO/MEDIUM weave)
 *   2.0 = Equatorial collar (reacts strongly to क्रोध vortex & 3 competing इच्छाएँ attractors!)
 *   3.0 = Giant nested outer cosmos shells L1..L4 (hidden close-up, revealed at M03 pullback!)
 *   4.0 = Distant deep-field ambient motes (subtle 3D parallax depth)
 */
export function createParticleMaterial(curlOctaves: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uSpin: { value: 0 },
      uPixelRatio: { value: 1 },
      uOctaves: { value: curlOctaves },
      uPeaceSettle: { value: 0 },
      uCoreBreath: { value: 0 },
      uCurlAmp: { value: 0.5 },
      uAnger: { value: 0 },
      uAngerWaveRadius: { value: 0 },
      uDesirePull: { value: 0 },
      uDesireConverge: { value: 0 },
      uAttractorA: { value: new THREE.Vector3() },
      uAttractorB: { value: new THREE.Vector3() },
      uAttractorC: { value: new THREE.Vector3() },
      uContainment: { value: 0 },
      uShellReveal: { value: new THREE.Vector4(0, 0, 0, 0) },
      uShellLit: { value: new THREE.Vector4(0, 0, 0, 0) },
      uRegionLit: { value: new THREE.Vector4(0, 0, 0, 0) },
      uShellExplode: { value: 0 },
      uRelapse: { value: 0 },
      uWaveRadius: { value: 0 },
      uWaveStrength: { value: 0 },
      uVerifyRadius: { value: 0 },
      uDissolve: { value: 0 },
      uLoopReturn: { value: 0 },
      uRevealPulse: { value: 1 },
      uUnion: { value: 0 },
      uRadiance: { value: 1 },
      uMeditatorForm: { value: 1 },
      uMeditatorBreath: { value: 0 },
      uColorGold: { value: new THREE.Color("#F5BD55") },
      uColorIvory: { value: new THREE.Color("#FFF1CE") },
      uColorViolet: { value: new THREE.Color("#7254D8") },
      uColorCrimson: { value: new THREE.Color("#B83D42") },
      uColorAmber: { value: new THREE.Color("#E27A2B") },
      uColorIndigo: { value: new THREE.Color("#060914") },
    },
    vertexShader: /* glsl */ `
      precision highp float;

      attribute vec3 aPosFib;
      attribute vec3 aPosShell;
      attribute vec3 aPosMandala;
      attribute float aLayer;
      attribute float aSeed;
      attribute float aPhase;
      attribute float aSize;
      attribute float aShellId;

      uniform float uTime;
      uniform float uSpin;
      uniform float uPixelRatio;
      uniform float uOctaves;
      uniform float uPeaceSettle;
      uniform float uCoreBreath;
      uniform float uCurlAmp;
      uniform float uAnger;
      uniform float uAngerWaveRadius;
      uniform float uDesirePull;
      uniform float uDesireConverge;
      uniform vec3 uAttractorA;
      uniform vec3 uAttractorB;
      uniform vec3 uAttractorC;
      uniform float uContainment;
      uniform vec4 uShellReveal;
      uniform vec4 uShellLit;
      uniform vec4 uRegionLit;
      uniform float uShellExplode;
      uniform float uRelapse;
      uniform float uWaveRadius;
      uniform float uWaveStrength;
      uniform float uVerifyRadius;
      uniform float uDissolve;
      uniform float uLoopReturn;
      uniform float uRevealPulse;
      uniform float uUnion;
      uniform float uRadiance;
      uniform float uMeditatorForm;
      uniform float uMeditatorBreath;

      varying float vLayer;
      varying float vSeed;
      varying float vDepth;
      varying float vHot;
      varying float vAlpha;
      varying float vAngerLocal;
      varying float vShellVis;

      ${COMMON_GLSL}

      mat2 rot2(float a) {
        float c = cos(a), s = sin(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        vec3 pos = aPosFib;
        float t = uTime;
        float alpha = 1.0;
        float hot = 0.0;
        float angerLocal = 0.0;
        float shellVis = 1.0;

        if (aLayer < 0.5) {
          // --- LAYER 0: Inner Fibonacci golden sanctuary core ---
          float breathe = 1.0 + uCoreBreath + 0.025 * sin(t * 1.1 + aPhase);
          pos *= breathe;

          // Subtle initial turbulence smoothly dampens on शांत (never hits zero life!)
          vec3 cOff = analyticCurlField(pos * 1.15, t * 0.72, uOctaves);
          pos += cOff * (uCurlAmp * 0.42);

          // Gentle rotation
          pos.xz = rot2(uSpin * 0.85) * pos.xz;
          pos.yz = rot2(0.18 * sin(t * 0.25)) * pos.yz;

          // Anger radial shear wave sweeps across core surface
          float dWave = abs(length(pos) - uAngerWaveRadius);
          float wHit = exp(-dWave * dWave * 5.2) * uAnger;
          pos += normalize(pos + 1e-4) * wHit * 0.34;
          angerLocal = wHit * 0.85;

          // Subtle inward alignment during M04 union mandala lock
          pos = mix(pos, aPosMandala * 0.55, uUnion * 0.38);
          hot = 0.48 + 0.32 * uRadiance + wHit * 0.35;
          alpha = 0.62 + 0.34 * smoothstep(0.1, 0.9, aSeed);
        } else if (aLayer < 1.5) {
          // --- LAYER 1: Sculpted Hopf / torus-weave golden filaments ---
          float flow = uSpin * 1.05 + t * (0.28 + 0.14 * aSeed);
          float pK = 3.0;
          float qK = 5.0;
          float u = aPhase + flow * 0.55;
          float minorR = 0.36 + 0.12 * sin(qK * u * 0.5 + aSeed * TAU) + uCoreBreath * 1.2;
          float majorR = 1.18 + 0.06 * cos(pK * u + t * 0.45);
          float rXY = majorR + minorR * cos(qK * u);
          vec3 knotPos = vec3(
            rXY * cos(pK * u),
            minorR * sin(qK * u) * 1.22,
            rXY * sin(pK * u)
          );
          // Slight strand jitter for organic silky thickness
          knotPos += normalize(aPosFib + 1e-4) * (aSeed - 0.5) * 0.095;

          // Curl perturbation reacts dynamically to शांति / क्रोध
          vec3 cOff = analyticCurlField(knotPos * 0.88, t * 0.85, uOctaves);
          knotPos += cOff * (uCurlAmp * 0.62);

          // Competing desire pull tugs filaments subtly toward 3 off-axis nodes!
          if (uDesirePull > 0.005) {
            float sel = mod(floor(aSeed * 3.0), 3.0);
            vec3 targetAttr = sel < 0.5 ? uAttractorA : (sel < 1.5 ? uAttractorB : uAttractorC);
            vec3 toAttr = targetAttr - knotPos;
            float pullW = uDesirePull * (1.0 - 0.68 * uDesireConverge) * (0.35 + 0.45 * aSeed);
            knotPos += toAttr * pullW * 0.42;
            angerLocal = max(angerLocal, pullW * 0.62);
          }

          // M04: weave smoothly outward into radiant 12-stream mandala corona
          knotPos = mix(knotPos, aPosMandala, uUnion * 0.72);

          pos = knotPos;
          float wHit = exp(-pow(length(pos) - uAngerWaveRadius, 2.0) * 3.8) * uAnger;
          pos += cOff * wHit * 0.48;
          angerLocal = max(angerLocal, wHit * 1.1);
          hot = 0.35 + 0.42 * pow(aSeed, 1.8) + 0.25 * uUnion;
          alpha = 0.68 + 0.28 * aSeed;
        } else if (aLayer < 2.5) {
          // --- LAYER 2: Equatorial collar & competing desire cloud ---
          vec3 collar = aPosFib;
          float orbAng = aPhase + t * (0.45 + 0.25 * aSeed) * (aSeed > 0.5 ? 1.0 : -1.0);
          float rad = 1.62 + 0.42 * aSeed;
          collar = vec3(
            cos(orbAng) * rad,
            (aPosFib.y) * 0.42 + 0.14 * sin(orbAng * 3.0 + t * 0.9),
            sin(orbAng) * rad
          );

          // Strong turbulence in M01 opening & M02 anger flare
          vec3 cOff = analyticCurlField(collar * 0.78, t * 1.08, uOctaves);
          float disp = uCurlAmp * (0.85 + 0.85 * uAnger);
          collar += cOff * disp;

          // Three competing desire attractors split the collar into 3 swirling lobes!
          float sel = mod(floor(aSeed * 3.0), 3.0);
          vec3 attr = sel < 0.5 ? uAttractorA : (sel < 1.5 ? uAttractorB : uAttractorC);
          vec3 swirl = cross(normalize(collar - attr + 1e-4), vec3(0.0, 1.0, 0.0)) * 0.35;
          collar = mix(collar, attr + swirl * (0.4 + 0.7 * aSeed), uDesirePull * 0.58);

          // Containment rings clamp collar tightly onto equatorial torus on नियंत्रण (f139)
          float clampR = 1.55 + (aSeed - 0.5) * 0.10;
          float cAng = atan(collar.z, collar.x);
          vec3 clampedPos = vec3(cos(cAng) * clampR, collar.y * 0.18, sin(cAng) * clampR);
          collar = mix(collar, clampedPos, uContainment * 0.72);

          // Anger crimson-amber illumination peaks cleanly across collar
          angerLocal = clamp(uAnger * (0.75 + 0.55 * aSeed) + uDesirePull * (1.0 - uDesireConverge) * 0.58, 0.0, 1.0);

          // M04: spiral gracefully inward onto outer mandala ring!
          float spAng = aPhase + (1.0 - uUnion) * 2.8 + uSpin * 0.9;
          vec3 spiralTarget = vec3(
            cos(spAng) * (1.1 + 1.25 * aSeed),
            sin(spAng) * (1.1 + 1.25 * aSeed),
            (aSeed - 0.5) * 0.25
          );
          pos = mix(collar, spiralTarget, uUnion * 0.84);
          hot = 0.25 + 0.55 * angerLocal + 0.25 * uUnion;
          alpha = (0.50 + 0.38 * aSeed) * (1.0 - 0.18 * uContainment);
        } else if (aLayer < 3.5) {
          // --- LAYER 3: Monumental hidden outer nested shells L1..L4 ---
          pos = aPosShell;
          float spinDir = mod(aShellId, 2.0) < 0.5 ? 1.0 : -1.0;
          pos.xz = rot2(uSpin * (0.28 + 0.08 * aShellId) * spinDir + aShellId * 0.5) * pos.xz;
          pos.xy = rot2(0.08 * sin(t * 0.24 + aShellId * 1.4)) * pos.xy;

          // Subtle organic drift keeping dormant outer cosmos alive
          pos += analyticCurlField(pos * 0.35, t * 0.22, 2.0) * 0.06;

          float vis = aShellId < 0.5 ? uShellReveal.x
                    : aShellId < 1.5 ? uShellReveal.y
                    : aShellId < 2.5 ? uShellReveal.z
                    : uShellReveal.w;
          float sLit = aShellId < 0.5 ? uShellLit.x
                     : aShellId < 1.5 ? uShellLit.y
                     : aShellId < 2.5 ? uShellLit.z
                     : uShellLit.w;

          // M05 exploded architectural stratum separation
          pos.z += (aShellId - 1.5) * uShellExplode * 1.15;

          // M07 relapse: outer L3 desire particles erupt into fragmented turbulent chaos!
          if (aShellId > 1.5 && aShellId < 2.5 && uRelapse > 0.01) {
            vec3 rCurl = analyticCurlField(pos * 0.72, t * 1.45, uOctaves);
            pos += rCurl * uRelapse * (1.0 - sLit) * 0.78;
            angerLocal = clamp(uRelapse * (1.0 - sLit) * (0.65 + 0.35 * aSeed), 0.0, 1.0);
          }

          // M08 expanding transformation wavefront flares every shell it passes!
          float pLen = length(pos);
          float wDist = abs(pLen - uWaveRadius);
          float waveHit = uWaveStrength > 0.005 ? exp(-wDist * wDist * 4.2) * uWaveStrength : 0.0;
          float vDist = abs(pLen - uVerifyRadius);
          float verifyHit = uVerifyRadius > 0.1 ? exp(-vDist * vDist * 5.0) * 0.65 : 0.0;

          // Radial discovery pulse grazes each shell gently as camera pulls out!
          float pDist = abs(pLen - uRevealPulse);
          float pulseHit = exp(-pDist * pDist * 1.6);

          // M10 boundary dissolution softly expands particles outward into unified cosmos!
          pos *= (1.0 + uDissolve * (0.28 + 0.25 * aSeed) * (1.0 - uLoopReturn));
          if (uLoopReturn > 0.005) {
            pos = mix(pos, aPosFib * 1.35, uLoopReturn * 0.45);
          }

          shellVis = max(vis, uDissolve * 0.65);
          hot = 0.08 + pulseHit * 0.48 + sLit * 0.56 + waveHit * 0.82 + verifyHit + uDissolve * 0.42;
          alpha = shellVis * (0.28 + 0.45 * pulseHit + 0.36 * sLit + 0.38 * waveHit + 0.22 * uUnion) * (0.55 + 0.45 * aSeed);
        } else if (aLayer < 4.5) {
          // --- LAYER 4: Subtle distant atmospheric depth dust ---
          pos = aPosShell;
          pos.xz = rot2(t * 0.018 + aShellId) * pos.xz;
          alpha = (0.14 + 0.18 * aSeed) * (0.65 + 0.35 * sin(t * 0.32 + aPhase));
          hot = 0.12 + 0.20 * aSeed;
        } else {
          // --- LAYER 5: Sculpted 3D Padmasana human figure ---
          // Surrounding golden particles gradually coalesce onto the lotus anatomy!
          float staggered = smoothstep(0.0, 1.0, clamp((uMeditatorForm - aSeed * 0.28) / 0.72, 0.0, 1.0));
          vec3 target = aPosShell;

          // Subtle diaphragmatic chest/shoulder breathing lift (keeps legs grounded!)
          float chestBand = smoothstep(-0.35, 0.22, target.y) * smoothstep(0.46, 0.18, target.y);
          target.xz *= (1.0 + uMeditatorBreath * 0.032 * chestBand);
          target.y += uMeditatorBreath * 0.014 * smoothstep(-0.42, 0.55, target.y);

          // Gentle internal flowing golden drift along the seated body
          vec3 innerFlow = vec3(
            0.009 * sin(t * 1.4 + aPhase + target.y * 5.0),
            0.011 * sin(t * 1.1 + aSeed * TAU),
            0.009 * cos(t * 1.3 + aPhase)
          );
          target += innerFlow * (0.55 + 0.45 * (1.0 - uPeaceSettle));

          // Blend ambient swirling cloud -> exact anatomically proportioned figure
          pos = mix(aPosFib, target, staggered);

          // Regional illumination across M06->M08:
          // crown/spiritual (y>0.6), head/mind (0.35..0.65), heart (0.0..0.32), lower/physical (y<0.0)
          float wCrown = smoothstep(0.55, 0.78, target.y) * uRegionLit.x;
          float wHead = smoothstep(0.28, 0.48, target.y) * smoothstep(0.85, 0.58, target.y) * uRegionLit.y;
          float wHeart = smoothstep(-0.14, 0.12, target.y) * smoothstep(0.36, 0.16, target.y) * uRegionLit.z;
          float wLower = smoothstep(0.05, -0.35, target.y) * uRegionLit.w;
          float regBoost = clamp(wCrown + wHead + wHeart + wLower, 0.0, 1.0);

          // Localized crimson turbulence surges across chest/shoulders during क्रोध (NOT during calm M07 core!)
          float angerZone = smoothstep(-0.38, 0.28, target.y) * smoothstep(0.72, 0.25, target.y);
          float localAnger = uAnger * (1.0 - 0.85 * uRelapse);
          float turb = localAnger * (0.45 + 0.55 * angerZone);
          if (turb > 0.01) {
            vec3 cAnger = analyticCurlField(pos * 2.1, t * 1.65, uOctaves);
            pos += cAnger * turb * 0.18;
            angerLocal = clamp(turb * (0.65 + 0.45 * aSeed), 0.0, 1.0);
          }

          // M08 spherical golden wavefront sweeps across figure!
          float fwDist = abs(length(pos) - uWaveRadius);
          float fWave = uWaveStrength > 0.005 ? exp(-fwDist * fwDist * 7.5) * uWaveStrength : 0.0;

          // M10 boundary dissolution softly releases figure particles into radiant cosmos,
          // then converges gently back toward Frame 0 opening cloud!
          if (uDissolve > 0.01) {
            vec3 relDir = normalize(pos + vec3(0.0001, 0.05, 0.0));
            pos += relDir * uDissolve * (1.0 - uLoopReturn) * (0.35 + 1.15 * aSeed);
            pos += analyticCurlField(pos * 0.9, t * 0.55, 2.0) * uDissolve * (1.0 - uLoopReturn) * 0.28;
            if (uLoopReturn > 0.005) {
              pos = mix(pos, target, uLoopReturn * 0.92);
            }
          }

          // Subtle golden radiance boost on शांत, regional lock, wavefront, and पूर्ण एकता
          hot = 0.54 + 0.24 * uPeaceSettle + 0.22 * uUnion + 0.34 * regBoost + 0.48 * fWave + 0.20 * angerLocal;
          alpha = (0.76 + 0.22 * aSeed) * (0.65 + 0.35 * staggered) * (1.0 - 0.18 * uDissolve * (1.0 - uLoopReturn));
        }

        // Subtle organic twinkle (slow, non-strobing <= 0.35 Hz)
        float twinkle = 0.84 + 0.16 * sin(t * (0.7 + aSeed * 1.4) + aPhase * 3.1);
        alpha *= twinkle;

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        float depth = max(0.8, -mvPosition.z);

        // Distance-attenuated optical sizing with power-law particle variation!
        float basePx = aSize * uPixelRatio;
        float sizeScale = 44.0 / depth;
        float focusBoost = aLayer < 1.5 ? (1.0 + 0.18 * hot) : 1.0;
        gl_PointSize = clamp(basePx * sizeScale * focusBoost, 1.2, 34.0);

        // Suppress far background blur-balls & hide zero-alpha particles off-stage
        if (alpha < 0.012) {
          gl_PointSize = 0.0;
        }

        vLayer = aLayer;
        vSeed = aSeed;
        vDepth = depth;
        vHot = hot;
        vAlpha = clamp(alpha, 0.0, 1.0);
        vAngerLocal = clamp(angerLocal, 0.0, 1.0);
        vShellVis = shellVis;

        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;

      uniform vec3 uColorGold;
      uniform vec3 uColorIvory;
      uniform vec3 uColorViolet;
      uniform vec3 uColorCrimson;
      uniform vec3 uColorAmber;
      uniform vec3 uColorIndigo;
      uniform float uUnion;

      varying float vLayer;
      varying float vSeed;
      varying float vDepth;
      varying float vHot;
      varying float vAlpha;
      varying float vAngerLocal;
      varying float vShellVis;

      ${COMMON_GLSL}

      void main() {
        if (vAlpha <= 0.008) discard;

        vec2 c = gl_PointCoord - 0.5;
        float r2 = dot(c, c);
        if (r2 > 0.25) discard;

        // Dual-falloff optical airy-disk core + silky soft halo (NO flat tutorial circles!)
        float core = exp(-r2 * 44.0);
        float halo = exp(-r2 * 10.5) * 0.48;
        float mask = (core + halo) * smoothstep(0.25, 0.09, r2);

        // Base semantic color palette blended perceptually in OKLab
        vec3 baseCol;
        if (vLayer < 0.5) {
          // Core Fibonacci sphere: warm gold -> radiant ivory
          baseCol = mixOklab(uColorGold, uColorIvory, clamp(vHot * 0.85, 0.0, 1.0));
        } else if (vLayer < 1.5) {
          // Hopf filament weave: gold + whisper violet depth -> ivory sparkles
          vec3 mid = mixOklab(uColorViolet, uColorGold, smoothstep(0.08, 0.62, vSeed));
          baseCol = mixOklab(mid, uColorIvory, clamp(vHot * 0.55, 0.0, 0.88));
        } else if (vLayer < 2.5) {
          // Collar & desire cloud: violet/gold -> crimson/amber under anger & desire tension
          vec3 calmCol = mixOklab(uColorViolet, uColorGold, 0.42 + 0.48 * vSeed);
          vec3 turbCol = mixOklab(uColorCrimson, uColorAmber, clamp(vSeed * 0.85, 0.0, 1.0));
          baseCol = mixOklab(calmCol, turbCol, vAngerLocal);
          // Harmonize back to luminous gold-ivory during M04 union
          baseCol = mixOklab(baseCol, mixOklab(uColorGold, uColorIvory, 0.45), uUnion * 0.78);
        } else if (vLayer < 3.5) {
          // Outer hidden cosmos shells L1..L4: mysterious violet-indigo -> crimson under relapse -> molten gold on integration!
          vec3 dimShell = mixOklab(uColorViolet * 0.78, uColorGold * 0.92, smoothstep(0.18, 0.85, vHot));
          vec3 integrated = mixOklab(dimShell, uColorIvory, clamp((vHot - 0.48) * 1.05, 0.0, 0.72));
          baseCol = mixOklab(integrated, mixOklab(uColorCrimson, uColorAmber, vSeed * 0.75), vAngerLocal * 0.9);
        } else if (vLayer < 4.5) {
          // Deep background atmospheric dust
          baseCol = mixOklab(uColorViolet * 0.65, uColorIvory * 0.62, vSeed * 0.45);
        } else {
          // Sculpted Padmasana figure: luminous gold & warm ivory -> localized crimson turbulence on क्रोध!
          vec3 calmFig = mixOklab(uColorGold, uColorIvory, clamp(0.32 + 0.58 * vHot, 0.0, 1.0));
          vec3 angerFig = mixOklab(uColorCrimson, uColorAmber, clamp(0.35 + 0.55 * vSeed, 0.0, 1.0));
          baseCol = mixOklab(calmFig, angerFig, vAngerLocal * 0.85);
        }

        // Depth-dependent brightness & subtle indigo atmospheric perspective
        float fog = exp(-max(0.0, vDepth - 3.5) * 0.068);
        vec3 col = baseCol * (0.62 + 0.72 * core + 0.42 * vHot);
        col = softShoulder(col) * fog;

        float outAlpha = mask * vAlpha * (0.35 + 0.65 * fog);
        gl_FragColor = vec4(col * outAlpha, outAlpha);
      }
    `,
  });
}
