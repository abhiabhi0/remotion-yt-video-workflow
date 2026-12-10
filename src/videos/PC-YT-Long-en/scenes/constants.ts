import { loadFont as loadPlusJakarta } from '@remotion/google-fonts/PlusJakartaSans';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadJetBrainsMono } from '@remotion/google-fonts/JetBrainsMono';
import scriptData from '../../../../public/data/PC-YT-Long-en/script.json';

const jakartaFont = loadPlusJakarta('normal', {
  weights: ['600', '700', '800'],
  subsets: ['latin'],
});

const interFont = loadInter('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

const monoFont = loadJetBrainsMono('normal', {
  weights: ['500', '600', '700', '800'],
  subsets: ['latin'],
});

export const FPS = scriptData.video_metadata.fps;
export const VIDEO_WIDTH = scriptData.video_metadata.resolution.width;
export const VIDEO_HEIGHT = scriptData.video_metadata.resolution.height;
export const TOTAL_DURATION_SECONDS = scriptData.video_metadata.total_duration_seconds;
export const TOTAL_DURATION_FRAMES = Math.ceil(TOTAL_DURATION_SECONDS * FPS);

export const COMPOSITION_ID = 'GolangInterviewVideo';
export const VIDEO_SLUG = 'PC-YT-Long-en';
export const AUDIO_SRC = scriptData.video_metadata.audio_path;

export const COLORS = {
  background: '#0F172A',
  backgroundDeep: '#090F1E',
  surfaceCard: '#0D1526',
  surfaceElevated: '#162033',
  borderSubtle: '#334155',
  borderBright: '#475569',
  textPrimary: '#F8FAFC',
  textBody: '#E2E8F0',
  textSecondary: '#94A3B8',
  textMuted: '#94A3B8',
  healthyBlue: '#3B82F6',
  requestCyan: '#06B6D4',
  successGreen: '#22C55E',
  failureRed: '#EF4444',
  warningAmber: '#F59E0B',
  conceptPurple: '#8B5CF6',
  // Semantic aliases matching existing conventions
  appNode: '#3B82F6',
  cyanAccent: '#06B6D4',
  hitSuccess: '#22C55E',
  databaseNode: '#10B981',
  missFailure: '#EF4444',
  cacheNode: '#F59E0B',
  highlightAccent: '#8B5CF6',
} as const;

export const FONTS = {
  heading: `${jakartaFont.fontFamily}, system-ui, -apple-system, sans-serif`,
  body: `${interFont.fontFamily}, system-ui, -apple-system, sans-serif`,
  mono: `${monoFont.fontFamily}, ui-monospace, SFMono-Regular, monospace`,
} as const;

export type ChapterName =
  | 'Introduction'
  | 'The Production Problem'
  | 'Circuit Breaker Concept'
  | 'Three States'
  | 'Interview Answer'
  | 'Retries & Resilience'
  | 'Summary';

export const CHAPTERS: readonly ChapterName[] = [
  'Introduction',
  'The Production Problem',
  'Circuit Breaker Concept',
  'Three States',
  'Interview Answer',
  'Retries & Resilience',
  'Summary',
] as const;

export const CHAPTER_COLORS: Record<ChapterName, string> = {
  Introduction: COLORS.conceptPurple,
  'The Production Problem': COLORS.failureRed,
  'Circuit Breaker Concept': COLORS.requestCyan,
  'Three States': COLORS.warningAmber,
  'Interview Answer': COLORS.healthyBlue,
  'Retries & Resilience': COLORS.databaseNode,
  Summary: COLORS.successGreen,
};

export interface SceneMeta {
  sceneNumber: number;
  sceneId: string;
  sceneTitle: string;
  chapter: ChapterName;
  startTime: string;
  endTime: string;
  startSeconds: number;
  endSeconds: number;
  durationSeconds: number;
  startFrame: number;
  durationInFrames: number;
}

const rawScenes = scriptData.scenes;
const sceneStartFrames = rawScenes.map((scene, index) =>
  index === 0 ? 0 : Math.round(scene.start_seconds * FPS)
);

export const SCENES: readonly SceneMeta[] = rawScenes.map((scene, index) => {
  const startFrame = sceneStartFrames[index];
  const nextStartFrame =
    index === rawScenes.length - 1
      ? TOTAL_DURATION_FRAMES
      : sceneStartFrames[index + 1];

  return {
    sceneNumber: scene.scene_number,
    sceneId: scene.scene_id,
    sceneTitle: scene.scene_title,
    chapter: scene.chapter as ChapterName,
    startTime: scene.start_time,
    endTime: scene.end_time,
    startSeconds: scene.start_seconds,
    endSeconds: scene.end_seconds,
    durationSeconds: scene.duration_seconds,
    startFrame,
    durationInFrames: nextStartFrame - startFrame,
  };
});

export function getSceneByNumber(sceneNumber: number): SceneMeta {
  const found = SCENES.find((s) => s.sceneNumber === sceneNumber);
  if (!found) {
    throw new Error(`Scene ${sceneNumber} not found in script.json`);
  }
  return found;
}

export function getSceneAtFrame(frame: number): SceneMeta {
  const clamped = Math.max(0, Math.min(TOTAL_DURATION_FRAMES - 1, frame));
  for (let i = SCENES.length - 1; i >= 0; i--) {
    if (clamped >= SCENES[i].startFrame) {
      return SCENES[i];
    }
  }
  return SCENES[0];
}
