import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as loadNotoDevanagari } from "@remotion/google-fonts/NotoSansDevanagari";

const devanagariFont = loadNotoDevanagari("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["devanagari", "latin"],
});

const displayFont = loadCormorant("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

export const COLORS = {
  background: "#0B0F1A",
  primary: "#F4A261",
  text: "#F8F1E3",
  softWhite: "#F8F1E3",
  accent: "#2A9D8F",
  glow: "#E76F51",
  mutedDark: "#141A29",
} as const;

export const FONT_FAMILY = `${displayFont.fontFamily}, ${devanagariFont.fontFamily}, sans-serif`;
export const DEVANAGARI_FONT_FAMILY = `${devanagariFont.fontFamily}, sans-serif`;

/**
 * 9:16 YouTube Shorts safe-zone boundaries (1080x1920):
 * - Bottom 340px reserved for Shorts title/audio bar
 * - Right 140px reserved for like/comment/share buttons
 */
export const SAFE_ZONE = {
  width: 1080,
  height: 1920,
  top: 140,
  left: 70,
  right: 140,
  bottom: 340,
  captionBottom: 380,
  captionMaxWidth: 860,
  titleBottomFloor: 620,
} as const;
