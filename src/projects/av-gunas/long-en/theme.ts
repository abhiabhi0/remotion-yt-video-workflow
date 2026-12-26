import { Easing, interpolate } from 'remotion';
import { DOC_FONTS } from '../../../utils/docFonts';
import { NV_PALETTE } from './NeoVedantaDefs';

/**
 * Harmonized 9-colour Neo-Vedanta psychological palette (plus tonal shading steps),
 * matching the approved Phase 1 Style Board while retaining semantic keys.
 */
export const GUNAS_PALETTE = {
  // Core 9-colour system from NeoVedantaDefs
  indigo: NV_PALETTE.indigo, // #182139 Midnight Indigo
  indigoDeep: NV_PALETTE.indigoDeep, // #0F1526
  indigoSoft: '#233252',
  indigoMist: '#4B6182',
  paper: NV_PALETTE.ivory, // #F2E6CE Antique Ivory
  paperLight: NV_PALETTE.ivoryLight, // #F9F2E4
  paperShadow: NV_PALETTE.sand, // #D8BE93 Soft Sand
  paperLine: '#C6B08A',
  turmeric: NV_PALETTE.gold, // #C6A15B Antique Gold (selective highlights)
  turmericSoft: '#EBD3A5',
  saffron: NV_PALETTE.saffron, // #C87532 Burnt Saffron
  vermilion: NV_PALETTE.vermilion, // #A63D32 Indian Vermilion
  vermilionDark: '#7B2B22',
  teal: NV_PALETTE.teal, // #356B68 Muted Teal
  tealSoft: NV_PALETTE.tealSoft, // #5A8D89
  charcoal: NV_PALETTE.charcoal, // #292523 Warm Charcoal
  charcoalInk: '#1A1615',
  charcoalSoft: '#5A4D46',
  earth: NV_PALETTE.earth, // #79513D Earth Brown
  earthLight: NV_PALETTE.earthLight, // #A87458
  ink: '#3D271E', // Soft warm sepia fountain-pen contour
} as const;

export const GUNAS_FONTS = {
  serif: DOC_FONTS.serif,
  serifItalic: DOC_FONTS.serifItalic,
  sans: DOC_FONTS.sans,
  devanagari: DOC_FONTS.devanagari,
} as const;

/**
 * 1920x1080 canvas and safe-area geometry (8% outer margins, bottom 20% caption zone).
 */
export const GUNAS_FRAME = {
  width: 1920,
  height: 1080,
  fps: 30,
  totalFrames: 9709,
  marginX: 154, // 8% of 1920
  marginY: 86, // 8% of 1080
  captionTopY: 864, // top of bottom 20% band
  safeRightX: 1766,
  safeBottomY: 994,
} as const;

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const ramp = (
  value: number,
  inStart: number,
  inEnd: number,
  outStart = 0,
  outEnd = 1,
  easing: (t: number) => number = Easing.inOut(Easing.cubic),
): number => {
  if (Math.abs(inEnd - inStart) < 1e-6) {
    return value >= inEnd ? outEnd : outStart;
  }
  return interpolate(value, [inStart, inEnd], [outStart, outEnd], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
};

export const smoothstep = (t: number): number => {
  const u = clamp01(t);
  return u * u * (3 - 2 * u);
};

export const seeded = (seed: number): number => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453123;
  return x - Math.floor(x);
};
