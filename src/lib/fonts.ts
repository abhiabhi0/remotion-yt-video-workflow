import { loadFont } from "@remotion/google-fonts/NotoSansDevanagari";

const loaded = loadFont("normal", {
  weights: ["600", "800"],
  subsets: ["devanagari", "latin-ext", "latin"],
});

export const DEVANAGARI_FONT = loaded.fontFamily;

export const COLORS = {
  bg: "#0F0E17",
  bgElevated: "#181626",
  saffron: "#FF9933",
  gold: "#D4AF37",
  cream: "#FAF6EE",
  mutedGold: "rgba(212, 175, 55, 0.35)",
} as const;
