/**
 * Shared deterministic GLSL math library:
 * - Perceptual OKLab <-> linear sRGB color mixing (prevents muddy indigo->gold midpoints!)
 * - Soft highlight rolloff (prevents additive chalk-white clipping!)
 * - Triangular hash dithering (eliminates 8-bit JPEG/H.264 banding in dark indigo)
 * - Closed-form divergence-free analytic curl-noise field (zero finite-difference loops)
 */
export const COMMON_GLSL = /* glsl */ `
const float PI = 3.14159265359;
const float TAU = 6.28318530718;

// Hash in [0, 1) without platform-sensitive trig precision blowup
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Triangular noise in [-1, 1] for subtle anti-banding dithering
float triDither(vec2 p) {
  return (hash12(p) + hash12(p + 17.31) - 1.0);
}

// sRGB -> linear
vec3 srgbToLinear(vec3 c) {
  return pow(max(c, vec3(0.0)), vec3(2.2));
}

// linear -> sRGB
vec3 linearToSrgb(vec3 c) {
  return pow(max(c, vec3(0.0)), vec3(1.0 / 2.2));
}

// Björn Ottosson OKLab conversion (compact, GPU-fast, zero gray mud between blue & gold!)
vec3 linearToOklab(vec3 c) {
  float l = 0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b;
  float m = 0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b;
  float s = 0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b;

  float l_ = pow(max(l, 0.0), 1.0 / 3.0);
  float m_ = pow(max(m, 0.0), 1.0 / 3.0);
  float s_ = pow(max(s, 0.0), 1.0 / 3.0);

  return vec3(
    0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_,
    1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_,
    0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_
  );
}

vec3 oklabToLinear(vec3 c) {
  float l_ = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m_ = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s_ = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;

  float l = l_ * l_ * l_;
  float m = m_ * m_ * m_;
  float s = s_ * s_ * s_;

  return max(vec3(
    +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), vec3(0.0));
}

// Perceptual mix in OKLab given linear RGB endpoints
vec3 mixOklab(vec3 aLin, vec3 bLin, float t) {
  return oklabToLinear(mix(linearToOklab(aLin), linearToOklab(bLin), clamp(t, 0.0, 1.0)));
}

// Smooth highlight rolloff to preserve warm gold/ivory saturation under additive overlap
vec3 softShoulder(vec3 c) {
  return c / (vec3(1.0) + c * 0.42);
}

// Analytical divergence-free curl-noise potential field (2 or 3 harmonic octaves).
// Guaranteed div(v) = 0 everywhere — looks fluid, laminar, and intelligent!
vec3 analyticCurlOctave(vec3 p, float t, float freq, float phase) {
  vec3 q = p * freq + vec3(phase, phase * 1.37, phase * 0.73);
  float tx = t * 0.65;
  float ty = t * 0.53;
  float tz = t * 0.71;

  // Potential Psi = (sin(qy)*cos(qz), sin(qz)*cos(qx), sin(qx)*cos(qy))
  float sx = sin(q.x + tx), cx = cos(q.x + tx);
  float sy = sin(q.y + ty), cy = cos(q.y + ty);
  float sz = sin(q.z + tz), cz = cos(q.z + tz);

  // Exact analytical partial derivatives of Psi!
  float dPsiZ_dy = -sx * sy;
  float dPsiY_dz =  cz * cx;
  float dPsiX_dz = -sy * sz;
  float dPsiZ_dx =  cx * cy;
  float dPsiY_dx = -sz * sx;
  float dPsiX_dy =  cy * cz;

  return vec3(
    dPsiZ_dy - dPsiY_dz,
    dPsiX_dz - dPsiZ_dx,
    dPsiY_dx - dPsiX_dy
  );
}

vec3 analyticCurlField(vec3 p, float t, float octaves) {
  vec3 v = analyticCurlOctave(p, t, 1.15, 0.4) * 0.62;
  v += analyticCurlOctave(p, t * 1.35 + 2.1, 2.35, 1.9) * 0.28;
  if (octaves > 2.5) {
    v += analyticCurlOctave(p, t * 1.85 + 4.3, 4.4, 3.7) * 0.14;
  }
  return v;
}

// Smooth 3D pseudo-organic scalar noise for subtle breathing & color drift
float organicNoise(vec3 p) {
  return (
    sin(p.x * 1.7 + sin(p.y * 1.3 + p.z * 0.9)) +
    cos(p.y * 1.9 + sin(p.z * 1.5 - p.x * 1.1)) +
    sin(p.z * 1.4 - cos(p.x * 1.6 + p.y * 1.2))
  ) / 3.0;
}
`;
