import { loadFont as loadPlusJakarta } from '@remotion/google-fonts/PlusJakartaSans';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadJetBrainsMono } from '@remotion/google-fonts/JetBrainsMono';

const jakarta = loadPlusJakarta('normal', {
  weights: ['600', '700', '800'],
  subsets: ['latin'],
});

const inter = loadInter('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

const mono = loadJetBrainsMono('normal', {
  weights: ['500', '600', '700'],
  subsets: ['latin'],
});

export const LRU_FPS = 30;
export const LRU_WIDTH = 1920;
export const LRU_HEIGHT = 1080;
export const LRU_DURATION_SEC = 1160.927333;
export const LRU_TOTAL_FRAMES = Math.ceil(LRU_DURATION_SEC * LRU_FPS); // 34828
export const LRU_AUDIO_SRC = 'pc-lru-cache/long-en/voiceover.wav';
export const LRU_AUDIO_SHA256 =
  'VERIFIED_VOICEOVER_LRU_CACHE_MICHEAL_WAV';

export const LRU_FONTS = {
  heading: `${jakarta.fontFamily}, system-ui, -apple-system, sans-serif`,
  body: `${inter.fontFamily}, system-ui, -apple-system, sans-serif`,
  mono: `${mono.fontFamily}, ui-monospace, SFMono-Regular, monospace`,
} as const;

export const LRU_COLORS = {
  // Deep ink whiteboard surfaces (high-contrast dark boxes, never washed-out grey)
  bgDeep: '#060A14',
  bgInk: '#0A1020',
  surface: '#080D1B',
  surfaceElevated: '#0C1428',
  surfaceCode: '#070C18',
  gridLine: 'rgba(148, 163, 184, 0.07)',
  border: '#2D4168',
  borderBright: '#4B699E',

  // Typography (high contrast on deep ink)
  offWhite: '#FFFFFF',
  bodyInk: '#E2E8F0',
  muted: '#CBD5E1',
  dim: '#94A3B8',

  // Semantic accents (always paired with labels/shapes/arrowheads)
  cyan: '#22D3EE',       // Lookup path, Get hit, pointer read, O(1) target
  cyanDim: 'rgba(6, 78, 99, 0.42)',
  amber: '#F59E0B',      // Active work, scanning, counter increment, current line
  amberDim: 'rgba(120, 53, 15, 0.42)',
  coral: '#FB7185',      // Eviction, victim, delete, miss -1, O(N), data race
  coralDim: 'rgba(136, 19, 55, 0.42)',
  check: '#34D399',      // Confirmed result (✓), return value, mutex lock, O(1) win
  checkDim: 'rgba(6, 78, 59, 0.42)',
  violet: '#A78BFA',     // Structural pointer / node identity highlight
  violetDim: 'rgba(76, 29, 149, 0.42)',

  // Syntax colors (high contrast on #070C18)
  synKeyword: '#D8B4FE',
  synType: '#38BDF8',
  synFunc: '#60A5FA',
  synString: '#4ADE80',
  synNumber: '#FCD34D',
  synComment: '#94A3B8',
  synOp: '#CBD5E1',
  synIdent: '#FFFFFF',
} as const;

export const LRU_SAFE = {
  marginX: 84,
  marginTop: 48,
  headerH: 70,
  stageTop: 124,
  stageBottom: 904,
  captionTop: 918,
  captionBottom: 1044,
  contentWidth: 1920 - 84 * 2, // 1752
} as const;

/** Stable color badge per key identity so nodes stay recognizable as they move */
export const KEY_COLORS: Record<string, string> = {
  A: '#22D3EE',
  B: '#A78BFA',
  C: '#34D399',
  D: '#F59E0B',
  '1': '#22D3EE',
  '2': '#A78BFA',
  '3': '#34D399',
  '4': '#F59E0B',
};
