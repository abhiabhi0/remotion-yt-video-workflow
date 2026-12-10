import { loadFont as loadMukta } from "@remotion/google-fonts/Mukta";
import { loadFont as loadNotoDevanagari } from "@remotion/google-fonts/NotoSansDevanagari";

const mukta = loadMukta("normal", {
  weights: ["600", "700"],
  subsets: ["devanagari", "latin"],
});

const notoDevanagari = loadNotoDevanagari("normal", {
  weights: ["500", "600", "700"],
  subsets: ["devanagari", "latin"],
});

export const DEVANAGARI_FONT_FAMILY = `${mukta.fontFamily}, ${notoDevanagari.fontFamily}, sans-serif`;

/**
 * Cinematic Illustrated Advaita Storytelling — Color Tokens
 */
export const COLORS = {
  background: "#111C35",       // Midnight indigo
  backgroundMid: "#263C57",    // Deep muted blue
  backgroundDeep: "#090F1D",   // Deep shadow
  gold: "#B77B36",             // Antique gold
  goldBright: "#D8B879",       // Muted saffron / luminous gold
  saffron: "#D8B879",          // Muted saffron
  primary: "#D8B879",          // Primary highlight accent
  earth: "#8A563A",            // Earthy brown
  parchment: "#E7D9BC",        // Warm parchment
  text: "#F1E8D7",             // Ivory text
  muted: "rgba(241, 232, 215, 0.72)",
  subtle: "rgba(241, 232, 215, 0.36)",
  goldGlow: "rgba(183, 123, 54, 0.36)",
  goldGlowSoft: "rgba(183, 123, 54, 0.14)",
  saffronGlow: "rgba(216, 184, 121, 0.38)",
  saffronGlowSoft: "rgba(216, 184, 121, 0.14)",
  indigoHalo: "rgba(38, 60, 87, 0.52)",
  borderGold: "rgba(183, 123, 54, 0.42)",
  captionBg: "rgba(9, 15, 29, 0.74)",
  captionShadow: "rgba(9, 15, 29, 0.85)",
} as const;

/**
 * YouTube Shorts 1080x1920 Safe Zone
 * Left: 80px, Right: 150px, Top: 180px, Bottom: 300px
 * Primary caption region: Y = 1120–1480 px
 */
export const SAFE_ZONE = {
  top: 180,
  bottom: 300,
  left: 80,
  right: 150,
  captionTop: 1120,
  captionBottom: 440, // 1920 - 1480 = 440px from bottom => Y in [1120, 1480]
  captionMaxWidth: 850, // 1080 - 80 - 150 = 850px
  visualTop: 220,
  visualBottom: 1100,
  visualWidth: 850,
  visualHeight: 880,
  visualCenterX: 505, // 80 + 850 / 2
  visualCenterY: 660, // 220 + 880 / 2
} as const;

export const VIDEO_METRICS = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationSec: 118.6,
  durationInFrames: 3558,
} as const;

export const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};
