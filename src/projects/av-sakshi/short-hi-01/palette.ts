/**
 * Perceptual 5-Act Palette for « साक्षी · The Inverted Mind »
 *
 * Breaks the generic dark-temple spiritual Short mold with a stark architectural arc:
 *  Act 0–1a: Raw Bone Paper (#EFE9DC) + Obsidian Ink (#141210) + Signal Vermilion (#D63F26)
 *  Act 1b:   Architectural Obsidian (#0C0B0A) + Molten Attention Gold (#E5AD44) + Vermilion (#E0452A)
 *  Act 2:    Muted Mineral Ash (#1A1B1D -> #3A3835) as reaction fuel drains away
 *  Act 3:    Moonstone Alabaster (#F6F1E7) — 80% breathable negative-space dopamine reset
 *  Act 4:    Deep Blueprint Indigo (#0A0E17) enclosing a warm Sanctuary Amber Core (#F7C86A)
 *
 * Color interpolations use CIE Oklab internally so transitions never turn muddy gray.
 */

export const PALETTE = {
  bonePaper: "#EFE9DC",
  paperShadow: "#DED5C3",
  ink: "#141210",
  inkSoft: "#2C2824",
  obsidian: "#0C0B0A",
  obsidianLift: "#181614",
  slateAsh: "#3E3C38",
  mineralDust: "#B6AFA2",
  vermilion: "#D63F26",
  vermilionBright: "#F05336",
  vermilionDark: "#8B2415",
  gold: "#E0A43B",
  goldBright: "#F7C86A",
  goldDeep: "#9B6D1B",
  alabaster: "#F6F1E7",
  alabasterWarm: "#EDE5D4",
  indigoNight: "#0A0E17",
  indigoBlueprint: "#151F31",
  blueprintLine: "#7C97BE",
  creamLight: "#FFF8EA",
} as const;

type RGB = [number, number, number];
type OKLab = [number, number, number];

const hexToRgb = (hex: string): RGB => {
  const clean = hex.replace("#", "");
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const srgbToLinear = (c: number): number => {
  const x = c / 255;
  return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
};

const linearToSrgb = (x: number): number => {
  const clamped = Math.max(0, Math.min(1, x));
  const v =
    clamped <= 0.0031308
      ? 12.92 * clamped
      : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
  return Math.round(v * 255);
};

const rgbToOklab = ([r, g, b]: RGB): OKLab => {
  const lr = srgbToLinear(r);
  const lg = srgbToLinear(g);
  const lb = srgbToLinear(b);
  const l = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb;
  const m = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb;
  const s = 0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb;
  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);
  return [
    0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
    1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
    0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_,
  ];
};

const oklabToRgb = ([L, a, b]: OKLab): RGB => {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;
  const r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const bl = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
  return [linearToSrgb(r), linearToSrgb(g), linearToSrgb(bl)];
};

const toHex = (v: number): string => v.toString(16).padStart(2, "0");

/** Perceptually uniform Oklab interpolation between two hex colors. */
export const mixOklab = (hexA: string, hexB: string, t: number): string => {
  const u = Math.max(0, Math.min(1, t));
  if (u <= 0) return hexA;
  if (u >= 1) return hexB;
  const a = rgbToOklab(hexToRgb(hexA));
  const b = rgbToOklab(hexToRgb(hexB));
  const [r, g, bl] = oklabToRgb([
    a[0] + (b[0] - a[0]) * u,
    a[1] + (b[1] - a[1]) * u,
    a[2] + (b[2] - a[2]) * u,
  ]);
  return `#${toHex(r)}${toHex(g)}${toHex(bl)}`;
};

export const hexRgba = (hex: string, alpha: number): string => {
  const [r, g, b] = hexToRgb(hex);
  const a = Math.max(0, Math.min(1, alpha));
  return `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
};
