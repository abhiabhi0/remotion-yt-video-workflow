import { loadFont as loadMukta } from "@remotion/google-fonts/Mukta";
import { loadFont as loadNotoDevanagari } from "@remotion/google-fonts/NotoSansDevanagari";

const mukta = loadMukta("normal", {
  weights: ["500", "600", "700"],
  subsets: ["devanagari", "latin"],
});

const notoDevanagari = loadNotoDevanagari("normal", {
  weights: ["500", "600", "700"],
  subsets: ["devanagari", "latin"],
});

export const DEVANAGARI_FONT_FAMILY = `${mukta.fontFamily}, ${notoDevanagari.fontFamily}, sans-serif`;

/**
 * Ancient Indian Philosophical Cinema — The Inner Stillness
 * Warm chiaroscuro palette: deep espresso, temple charcoal, antique gold,
 * warm amber, sandstone, aged parchment, soft ivory, and muted copper.
 */
export const COLORS = {
  espresso: "#17100D",
  espressoVoid: "#100B09",
  charcoal: "#211A16",
  gold: "#C6A15B",
  amber: "#D69B54",
  sandstone: "#A47755",
  parchment: "#E8D7B5",
  ivory: "#F4E9D8",
  copper: "#925B39",

  // Semantic tokens
  backgroundDeep: "#17100D",
  backgroundMid: "#211A16",
  primary: "#C6A15B",
  saffron: "#D69B54",
  text: "#F4E9D8",
  muted: "rgba(232, 215, 181, 0.74)",
  subtle: "rgba(232, 215, 181, 0.36)",
  goldGlow: "rgba(198, 161, 91, 0.34)",
  goldGlowSoft: "rgba(198, 161, 91, 0.12)",
  amberGlow: "rgba(214, 155, 84, 0.38)",
  amberGlowSoft: "rgba(214, 155, 84, 0.14)",
  copperGlow: "rgba(146, 91, 57, 0.36)",
  borderGold: "rgba(198, 161, 91, 0.36)",
  captionBg: "rgba(23, 16, 13, 0.80)",
  captionShadow: "rgba(10, 6, 5, 0.90)",
} as const;

/**
 * YouTube Shorts 1080x1920 Safe Zone
 * Left: 80px, Right: 150px (clears right-side engagement buttons),
 * Top: 180px, Bottom: 300px (clears player UI).
 * Primary caption region: Y = 1120–1480 px.
 */
export const SAFE_ZONE = {
  top: 180,
  bottom: 300,
  left: 80,
  right: 150,
  captionTop: 1120,
  captionBottom: 440,
  captionMaxWidth: 850,
  visualTop: 180,
  visualBottom: 1100,
  visualWidth: 850,
  visualHeight: 920,
  visualCenterX: 505,
  visualCenterY: 640,
} as const;

export const VIDEO_METRICS = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationSec: 90.278231,
  durationInFrames: 2709,
} as const;

export const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};
