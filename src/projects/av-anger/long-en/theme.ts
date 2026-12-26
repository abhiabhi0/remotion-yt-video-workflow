import { Easing } from 'remotion';
import { DOC_FONTS } from '../../../utils/docFonts';

export const ANGER_FPS = 30;
export const ANGER_WIDTH = 1920;
export const ANGER_HEIGHT = 1080;

/**
 * Single reversible leading-silence trim offset (confirmed via ffmpeg silencedetect:
 * 0.000–1.748s pure silence at -40 dB; 1.000s trimmed preserving 0.748s natural lead-in).
 * Original unmodified voiceover.mp3 (334.152s) and original timestamps remain preserved on disk.
 */
export const AUDIO_TRIM_START_SEC = 1.0;
export const ANGER_AUDIO_SRC = 'av-anger/long-en/voiceover-trimmed.mp3';
export const ANGER_ORIG_FULL_DURATION_SEC = 334.152;
export const ANGER_FULL_DURATION_SEC = 333.152;
export const ANGER_ORIG_OPENING_END_SEC = 34.482;
export const ANGER_OPENING_END_SEC = ANGER_ORIG_OPENING_END_SEC - AUDIO_TRIM_START_SEC; // 33.482

/** Convert relative/trimmed seconds to frame boundary (first frame >= t). */
export const secToFrame = (sec: number, fps = ANGER_FPS): number =>
  Math.ceil((Math.round(sec * 1000) * fps) / 1000);

/**
 * Convert an ORIGINAL pre-trim timestamp (seconds) into a trimmed composition frame.
 * Applying AUDIO_TRIM_START_SEC inside this single helper prevents double subtraction.
 */
export const origSecToFrame = (origSec: number, fps = ANGER_FPS): number =>
  secToFrame(Math.max(0, origSec - AUDIO_TRIM_START_SEC), fps);

/** Convert transition duration in milliseconds to frames at composition FPS. */
export const msToFrames = (ms: number, fps = ANGER_FPS): number =>
  Math.max(1, Math.round((ms / 1000) * fps));

export const ANGER_OPENING_FRAMES = secToFrame(ANGER_OPENING_END_SEC); // 1005
export const ANGER_FULL_FRAMES = secToFrame(ANGER_FULL_DURATION_SEC); // 9995

export const ANGER_PALETTE = {
  ivory: '#F2E8D5',
  amber: '#C47A38',
  teal: '#17383A',
  charcoal: '#121416',
  gold: '#D6A653',
  crimson: '#8C3028',
  mutedIvory: 'rgba(242, 232, 213, 0.78)',
  mist: '#9AA8AB',
} as const;

export const ANGER_FONTS = {
  serif: DOC_FONTS.serif,
  serifItalic: DOC_FONTS.serifItalic,
  sans: DOC_FONTS.sans,
} as const;

/** Unified documentary color grades so footage from Pixabay/Coverr/Mixkit/Unsplash shares one look. */
export const GRADE_FILTERS = {
  // Soft warm morning daylight — calms bright white wall on REP-01 slightly
  peaceWarm: 'brightness(0.94) saturate(0.91)',
  // Deep natural moody interior light (REP-02 / S01-KIND)
  peaceDeep: 'brightness(0.94) contrast(1.05) saturate(0.90) sepia(0.08)',
  // Cooler tense low-key grade for conflict & anger (S02)
  conflict: 'brightness(0.97) contrast(1.03) saturate(0.86)',
  // Restrained crimson edge tension for clenched fist (REP-04)
  anger: 'brightness(0.96) contrast(1.06) saturate(0.88)',
  // Muted cool teal introspection for regret (S03) & stalled pages (S04.01)
  regret: 'brightness(0.96) contrast(0.98) saturate(0.82)',
  // Clean rich darkness for authentic oil-lamp diya flame (REP-07)
  flame: 'brightness(1.02) contrast(1.12) saturate(1.08)',
  // Lifted warm darkness for hands sheltering candle flame (S17/S29)
  flameShelter: 'brightness(1.38) contrast(1.12) saturate(1.06)',
  // Cool teal shadow silence for S04.03 doubt silhouette
  doubt: 'brightness(0.90) contrast(1.10) saturate(0.68)',
  // Clean warm editorial ivory paper ground for quotes & TRIAD SVGs
  paper: 'brightness(0.95) contrast(1.03) saturate(1.08) sepia(0.08)',
  // Soft warm open daylight for Grace, Union, Integral Yoga & Conclusion
  grace: 'brightness(0.96) contrast(1.06) saturate(0.92) sepia(0.06)',
  // Restrained B&W archival grade for authentic Sri Aurobindo historical photos
  archival: 'grayscale(1) contrast(1.08) brightness(0.96)',
  // Warm low-key desaturated amber for ember/restraint
  ember: 'brightness(0.96) contrast(1.18) saturate(0.95)',
  // Slightly desaturated moody interior for dark wood LOOP canvas
  wood: 'brightness(0.84) contrast(1.10) saturate(0.76)',
} as const;

export type GradeKey = keyof typeof GRADE_FILTERS;

/** Restrained editorial easing curves — deterministic, zero bounce. */
export const EASE_EDITORIAL = Easing.bezier(0.25, 0.1, 0.25, 1.0);
export const EASE_ARRIVE = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_SETTLE = Easing.inOut(Easing.cubic);

/**
 * Exact verified word/shot boundary cues (all inputs in ORIGINAL pre-trim seconds,
 * shifted ONCE via origSecToFrame() against AUDIO_TRIM_START_SEC = 1.000s).
 */
export const OPENING_CUES = {
  // S01 — Peace (trimmed 0.000 – 10.673s)
  s01Start: 0, // f0
  w01You: origSecToFrame(1.738), // 0.738s
  w02Meditate: origSecToFrame(1.978), // 0.978s
  s0102Read: origSecToFrame(4.202), // 3.202s
  w08Books: origSecToFrame(5.484), // 4.484s
  s0103Kind: origSecToFrame(7.727), // 6.727s
  w14Peaceful: origSecToFrame(8.909), // 7.909s
  w16Compassionate: origSecToFrame(9.63), // 8.630s

  // S02 — Emotional interruption & Anger (trimmed 10.673 – 17.208s)
  s0201Ping: origSecToFrame(11.673), // 10.673s
  w18Someone: origSecToFrame(11.913), // 10.913s
  w22Hurtful: origSecToFrame(12.935), // 11.935s
  s0202Flinch: origSecToFrame(14.577), // 13.577s
  w26Seconds: origSecToFrame(15.258), // 14.258s
  s0203Tap: origSecToFrame(16.22), // 15.220s
  w30Temper: origSecToFrame(16.88), // 15.880s

  // S03 — Regret (trimmed 17.208 – 22.716s)
  s0301Fall: origSecToFrame(18.208), // 17.208s
  w36Subsides: origSecToFrame(19.67), // 18.670s
  s0302Glass: origSecToFrame(21.072), // 20.072s (orig 00:21!)
  w39Arises: origSecToFrame(21.874), // 20.874s

  // S04 — Self-doubt & early answer clue (trimmed 22.716 – 33.482s)
  s0401Stall: origSecToFrame(23.716), // 22.716s
  w46Read: origSecToFrame(25.018), // 24.018s
  s0402Survive: origSecToFrame(26.781), // 25.781s
  w52Still: origSecToFrame(27.522), // 26.522s
  s0403Doubt: origSecToFrame(29.445), // 28.445s
  w55Can: origSecToFrame(29.445), // 28.445s
  w60Spiritual: origSecToFrame(31.468), // 30.468s
  w65Angry: origSecToFrame(33.07), // 32.070s
  s04End: ANGER_OPENING_FRAMES, // 33.482s (f1005)
} as const;

/**
 * Exact verified word/shot boundary cues for Stage 4B/4C (S05–S31).
 * All inputs are ORIGINAL pre-trim seconds shifted ONCE via origSecToFrame().
 */
export const FULL_CUES = {
  // S05–S06 — Unexpected Answer (trimmed 33.482 – 51.038s)
  s0501Folio: origSecToFrame(34.482),
  w69Elements: origSecToFrame(35.523),
  w72Sri: origSecToFrame(37.285),
  s0502Threshold: origSecToFrame(40.227),
  s0503Margin: origSecToFrame(46.413),
  s0601Quote: origSecToFrame(49.436),
  w97Absurd: origSecToFrame(49.716),

  // S07–S11 — Readiness & Inner Aspiration (trimmed 51.038 – 122.562s)
  s0701Wick: origSecToFrame(52.038),
  s0702Unease: origSecToFrame(55.179),
  s0702bQuestion: origSecToFrame(61.201), // trimmed 60.201s ("what exactly makes us ready")
  s0801Book: origSecToFrame(65.963),
  s0801bHorizon: origSecToFrame(70.544), // trimmed 69.544s ("whether they are capable of spiritual realisation")
  s0802Reflect: origSecToFrame(74.886), // trimmed 73.886s (orig 01:15..01:25!)
  s0802bMist: origSecToFrame(80.008), // trimmed 79.008s ("when we have barely begun to understand ourselves?")
  s0901Enter: origSecToFrame(84.651), // trimmed 83.651s ("practice of Yoga itself...")
  s1001Flame: origSecToFrame(90.755), // trimmed 89.755s (orig 01:31..01:46!)
  w186Aspiration: origSecToFrame(94.657),
  s1001bReflect: origSecToFrame(96.398), // Divine — flame to reflection
  s1001cLonging: origSecToFrame(100.241), // trimmed 99.241s ("sincerely longs to discover and experience a deeper reality.")
  s1101Cite: origSecToFrame(106.228),
  w222Happy: origSecToFrame(113.774),
  w223Angry: origSecToFrame(114.735),
  w225Sorrowful: origSecToFrame(115.576),
  s1106Feel: origSecToFrame(116.997),
  w234YouFeelIt: origSecToFrame(121.16),

  // S12–S14 — Repeated Struggle (trimmed 122.562 – 156.758s)
  s1201Lean: origSecToFrame(123.562),
  s1202Resolve: origSecToFrame(127.494),
  s1203Ring: origSecToFrame(132.759),
  s1301Tap: origSecToFrame(137.704),
  s1302Fall: origSecToFrame(139.085),
  s1303Vow: origSecToFrame(141.528),
  s1304Ring2: origSecToFrame(145.852),
  s1305Repeat: origSecToFrame(147.553),
  s1401Tired: origSecToFrame(151.713),

  // S15–S21 — Written Response & Three Aspects (trimmed 156.758 – 219.975s)
  s1501Return: origSecToFrame(157.758),
  s1502Q26: origSecToFrame(163.364),
  w321Fully: origSecToFrame(165.846),
  s1503Q27: origSecToFrame(166.887),
  w328Aspire: origSecToFrame(168.248),
  w330Reject: origSecToFrame(169.129),
  w335Call: origSecToFrame(171.571),
  s1601Triad: origSecToFrame(175.635),
  w345Three: origSecToFrame(175.975),
  s1701Shelter: origSecToFrame(179.84),
  w357Aspiration: origSecToFrame(181.021),
  s1801Reject: origSecToFrame(186.783),
  w368Reject: origSecToFrame(187.964),
  s1901Tense: origSecToFrame(193.646),
  s1902Hover: origSecToFrame(197.048),
  s2001Refuse: origSecToFrame(200.549),
  s2002Ember: origSecToFrame(204.311),
  s2101Ask: origSecToFrame(207.782),
  w418CallHelp: origSecToFrame(208.963),
  s2102Limit: origSecToFrame(212.086),
  s2102bWillpower: origSecToFrame(216.37), // trimmed 215.370s ("accomplish through your own willpower")

  // S22–S26 — Divine Grace, Union & Integral Yoga (trimmed 219.975 – 288.021s)
  s2201Grace: origSecToFrame(220.975),
  w441Divine: origSecToFrame(221.616),
  s2202Edge: origSecToFrame(224.799),
  s2202bStrength: origSecToFrame(228.843), // trimmed 227.843s ("Divine through their own strength alone")
  s2203Receive: origSecToFrame(232.808),
  s2203bGrace: origSecToFrame(235.369), // W468, after the first mention of faith
  s2301Calm: origSecToFrame(240.09),
  s2301bPeaceful: origSecToFrame(244.191), // trimmed 243.191s ("You become peaceful, patient and compassionate")
  s2303Water: origSecToFrame(248.412),
  s2401Frame: origSecToFrame(254.654),
  s2402Folio: origSecToFrame(258.474),
  s2403Union: origSecToFrame(260.827),
  w516Union: origSecToFrame(261.768),
  s2501Open: origSecToFrame(265.717),
  w527Integral: origSecToFrame(266.317),
  s2502Think: origSecToFrame(271.678),
  s2503Soft: origSecToFrame(273.098),
  s2504Want: origSecToFrame(274.339),
  s2505Weight: origSecToFrame(276.639),
  s2601Sky: origSecToFrame(281.76),

  // S27–S31 — Return, Fork, Transformation & Conclusion (trimmed 288.021 – 333.152s)
  s2701Replay: origSecToFrame(289.021),
  s2702Flinch: origSecToFrame(291.262),
  s2703Survive: origSecToFrame(293.21),
  s2704Hold: origSecToFrame(296.872),
  s2801Fork: origSecToFrame(301.113),
  s2803Shade: origSecToFrame(306.055),
  s2901Shelter: origSecToFrame(308.302),
  s2902Refuse: origSecToFrame(311.763),
  s2903Ask: origSecToFrame(314.704),
  s3001Call: origSecToFrame(317.725),
  s3002Listen: origSecToFrame(320.286),
  s3101End: origSecToFrame(326.608),
  w263Angry: origSecToFrame(138.445),
  w289Same: origSecToFrame(149.896),
  w399Refuse: origSecToFrame(200.889),
  w623Act: origSecToFrame(313.204),
  w638Wait: origSecToFrame(318.966),
  w662Itself: origSecToFrame(331.59),
  end: ANGER_FULL_FRAMES, // 333.152s (f9995)
} as const;
