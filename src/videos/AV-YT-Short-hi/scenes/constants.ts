export const COLORS = {
  background: "#0F0E17",
  backgroundDeep: "#090810",
  backgroundMid: "#19162B",
  primary: "#FF9933",
  gold: "#D4AF37",
  goldBright: "#F3D98B",
  text: "#F5EFE6",
  muted: "rgba(245, 239, 230, 0.65)",
  subtle: "rgba(245, 239, 230, 0.32)",
  goldGlow: "rgba(212, 175, 55, 0.36)",
  goldGlowSoft: "rgba(212, 175, 55, 0.14)",
  saffronGlow: "rgba(255, 153, 51, 0.4)",
  saffronGlowSoft: "rgba(255, 153, 51, 0.16)",
  indigoHalo: "rgba(44, 38, 84, 0.45)",
  borderGold: "rgba(212, 175, 55, 0.28)",
  captionBg: "rgba(15, 14, 23, 0.72)",
} as const;

export const DEVANAGARI_FONT_FAMILY =
  "'Noto Sans Devanagari', 'Tiro Devanagari Hindi', 'Kohinoor Devanagari', sans-serif";

export const SAFE_ZONE = {
  top: 180,
  bottom: 480,
  left: 80,
  right: 140,
  captionBottom: 380,
  captionMaxWidth: 860,
  visualTop: 240,
  visualBottom: 1300,
  visualWidth: 860,
  visualHeight: 1060,
  visualCenterX: 510,
  visualCenterY: 770,
} as const;

export const VIDEO_METRICS = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationSec: 24,
  durationInFrames: 720,
} as const;

export const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};
