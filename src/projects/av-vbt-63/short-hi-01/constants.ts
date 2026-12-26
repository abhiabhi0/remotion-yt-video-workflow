export const VBT63_SHORT_FPS = 30;
export const VBT63_SHORT_WIDTH = 1080;
export const VBT63_SHORT_HEIGHT = 1920;
export const VBT63_SHORT_DURATION_SEC = 56.03059;
export const VBT63_SHORT_TOTAL_FRAMES = 1681; // Math.ceil(56.03059 * 30)

export const VBT63_SHORT_AUDIO_SRC = "av-vbt-63/short-hi-01/voiceover.mp3";
export const VBT63_SHORT_TIMELINE_SRC =
  "av-vbt-63/short-hi-01/timeline.json";

/**
 * Palette: indigo-black stone, muted ash, antique brass, warm ivory,
 * with brightest gold reserved for the teaching moment.
 */
export const SHRINE_PALETTE = {
  indigoVoid: "#090B14",
  indigoStone: "#171C2E",
  indigoStoneMid: "#222942",
  indigoRecess: "#0D101B",
  mutedAsh: "#9EA4B3",
  ashHighlight: "#C6CBD6",
  antiqueBrass: "#A88140",
  antiqueBrassDark: "#6E5020",
  warmIvory: "#EAE0CF",
  ivoryShadow: "#BCAE99",
  skinWarm: "#C9A587",
  skinShadow: "#7B5B45",
  hairDark: "#141622",
  teachingGold: "#FFE58F",
  teachingGoldWarm: "#FFD262",
  flameOuter: "#FF9F43",
  flameCore: "#FFF4CC",
  captionBg: "rgba(11, 14, 24, 0.86)",
  captionBorder: "rgba(198, 161, 91, 0.36)",
  captionShadow: "rgba(5, 7, 13, 0.92)",
} as const;

/**
 * Exact frame cues derived from WhisperX forced alignment + ffmpeg silencedetect
 * on public/av-vbt-63/short-hi-01/voiceover.mp3 (30 fps).
 */
export const VBT63_CUES = {
  // Shot 1: "क्या ध्यान में गहराई तक जाने के लिए, मन को धीरे-धीरे शांत करना ज़रूरी है?" (0.05s -> 3.76s)
  shot1Start: 0,
  panSidewaysStart: 66, // 2.20s — ease sideways as question finishes
  shot2Start: 128, // 4.27s — "भगवान शिव विज्ञान भैरव तंत्र में..."
  panClearEnd: 192, // 6.40s — lamp rim clears niche, revealing Shiva; hold through mantra/breath

  // Shot 3: "अपनी आँखें बंद कीजिए..." -> "...एक ही क्षण में अनुभव कीजिए।" -> "...अखंड चेतना..."
  shot3Start: 353, // 11.77s
  eyelidCloseStart: 353, // 11.77s — "अपनी आँखें बंद कीजिए।"
  eyelidCloseEnd: 384, // 12.80s
  settleFullEnd: 492, // 16.40s — settled into full seated view before "सिर से पैर तक" (16.74s)
  wholeBodyContourFrame: 566, // 18.87s — single-frame onset on "एक ही क्षण में"
  akhandChetanaHoldEnd: 732, // 24.40s — hold steady through "अखंड चेतना के रूप में अनुभव कीजिए।"

  // Shot 4: "जैसे एक दीपक जलते ही पूरे कक्ष में प्रकाश फैल जाता है।"
  shot4Start: 732, // 24.40s — cut to locked wider room matching knees to diya bowl
  ignitionFrame: 753, // 25.10s — "जलते ही", lift shared light across room together
  shot4End: 904, // 30.13s

  // Shot 5: "पहली... दूसरी... निर्विकल्प मन और युगपत् अनुभव।"
  shot5Start: 904, // 30.13s — return to seated figure
  steadyHighlightEnd: 934, // 31.13s — reflection settles into single steady highlight
  cond2Start: 988, // 32.93s — "दूसरी..."
  unifiedFieldFrame: 1054, // 35.13s — "...बल्कि एक साथ हो" -> figure held in one field of light
  shot5End: 1175, // 39.17s

  // Shot 6: "सम्पूर्ण ब्रह्मांड... तो क्या आप अपने पूरे अस्तित्व को एक साथ अनुभव कर सकते हैं?"
  shot6Start: 1175, // 39.17s — slow pull back; arch points resolve into sparse night sky
  cosmicRadianceStart: 1464, // 48.80s — "सम्पूर्ण ब्रह्मांड दिव्य चेतना के प्रकाश से परिपूर्ण..."
  finalPortraitFrame: 1575, // 52.50s — return to eye-level portrait (eye closed, lamp steady)
  totalFrames: VBT63_SHORT_TOTAL_FRAMES,
} as const;
