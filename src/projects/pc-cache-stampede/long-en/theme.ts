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

export const CS_FPS = 30;
export const CS_WIDTH = 1920;
export const CS_HEIGHT = 1080;
export const CS_DURATION_SEC = 411.490333;
export const CS_TOTAL_FRAMES = Math.ceil(CS_DURATION_SEC * CS_FPS); // 12345
export const CS_AUDIO_SRC = 'pc-cache-stampede/long-en/voiceover.wav';
export const CS_TIMELINE_SRC = 'pc-cache-stampede/long-en/timeline.json';

export const CS_FONTS = {
  heading: `${jakarta.fontFamily}, system-ui, -apple-system, sans-serif`,
  body: `${inter.fontFamily}, system-ui, -apple-system, sans-serif`,
  mono: `${mono.fontFamily}, ui-monospace, SFMono-Regular, monospace`,
} as const;

export const CS_COLORS = {
  bgDeep: '#060A14',
  bgInk: '#0A1020',
  surface: '#0B1224',
  surfaceElevated: '#101A33',
  surfaceCode: '#070C18',
  gridLine: 'rgba(148, 163, 184, 0.065)',
  border: '#2B4066',
  borderBright: '#4B6B9E',

  white: '#FFFFFF',
  ink: '#E2E8F0',
  muted: '#CBD5E1',
  dim: '#94A3B8',

  cyan: '#22D3EE',
  cyanBg: 'rgba(8, 51, 68, 0.55)',
  green: '#34D399',
  greenBg: 'rgba(6, 78, 59, 0.52)',
  amber: '#F59E0B',
  amberBg: 'rgba(120, 53, 15, 0.52)',
  coral: '#FB7185',
  coralBg: 'rgba(136, 19, 55, 0.52)',
  violet: '#A78BFA',
  violetBg: 'rgba(76, 29, 149, 0.52)',
} as const;

export const CS_SAFE = {
  marginX: 84,
  topHeader: 26,
  stageTop: 112,
  stageHeight: 792,
  stageBottom: 904,
  captionTop: 918,
  contentWidth: 1920 - 84 * 2, // 1752
} as const;
