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

export const GRPC_FPS = 30;
export const GRPC_WIDTH = 1920;
export const GRPC_HEIGHT = 1080;
export const GRPC_TOTAL_DURATION_SEC = 1396.169433;
export const GRPC_TOTAL_FRAMES = Math.ceil(GRPC_TOTAL_DURATION_SEC * GRPC_FPS); // 41886
export const GRPC_AUDIO_SRC =
  'pc-grpc-podcast/long-en/gRPC_Authentication_with_mTLS_and_Interceptors.m4a';

export const GRPC_FONTS = {
  question: `${jakarta.fontFamily}, system-ui, -apple-system, sans-serif`,
  body: `${inter.fontFamily}, system-ui, -apple-system, sans-serif`,
  mono: `${mono.fontFamily}, ui-monospace, SFMono-Regular, monospace`,
} as const;

export const GRPC_SAFE = {
  /** 7% horizontal margin on 1920px */
  marginX: 134,
  /** 7% vertical margin on 1080px */
  marginY: 76,
  /** Lower fifth starts at 80% height (y = 864) — kept clear for switchable captions */
  captionZoneTopY: 864,
  /** Diagrams and labels must stay within y = 76..840 when captions are active */
  contentMaxY: 840,
  contentWidth: 1920 - 134 * 2, // 1652
} as const;

export const GRPC_COLORS = {
  // Whiteboard world (questions, analogies, club, recap)
  ivoryBg: '#F7F3E9',
  ivorySurface: '#FDFBF5',
  ivoryLine: '#E2DAC7',
  navyInk: '#132238',
  navyMuted: '#3B4E68',

  // Midnight technical world (protocol timelines, mTLS, interceptors, proxy)
  midnightBg: '#091423',
  midnightSurface: '#0F2036',
  midnightElevated: '#162C49',
  midnightGrid: '#19304D',
  midnightBorder: '#2C4970',
  lightInk: '#F8FAFC',
  bodyInk: '#CBD5E1',
  mutedInk: '#94A3B8',

  // Semantic accents — always paired with shape/icon/text reason
  callCyan: '#22D3EE',
  callCyanInk: '#0E7490',
  connBlue: '#3B82F6',
  connBlueLight: '#60A5FA',
  connBlueInk: '#1D4ED8',
  credAmber: '#F59E0B',
  credAmberLight: '#FBBF24',
  credAmberInk: '#B45309',
  allowGreen: '#22C55E',
  allowGreenInk: '#15803D',
  denyRed: '#EF4444',
  denyRedInk: '#B91C1C',
  protoViolet: '#A78BFA',
  protoVioletInk: '#6D28D9',
} as const;
