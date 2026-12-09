import scriptData from '../../../../public/data/PC-YT-Long-en/script.json';

export const FPS = scriptData.video_metadata.fps;
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const TOTAL_DURATION_SECONDS = scriptData.video_metadata.total_duration_seconds;
export const TOTAL_DURATION_FRAMES = Math.ceil(TOTAL_DURATION_SECONDS * FPS);

export const COMPOSITION_ID = 'GolangInterviewVideo';
export const VIDEO_SLUG = 'PC-YT-Long-en';

export const COLORS = {
  background: '#0F172A',
  backgroundDeep: '#090F1E',
  surfaceCard: '#0D1526',
  surfaceElevated: '#162033',
  borderSubtle: '#334155',
  borderBright: '#475569',
  textPrimary: '#FFFFFF',
  textSecondary: '#E2E8F0',
  textMuted: '#94A3B8',
  appNode: '#3B82F6',
  cacheNode: '#F59E0B',
  databaseNode: '#10B981',
  hitSuccess: '#22C55E',
  missFailure: '#EF4444',
  highlightAccent: '#8B5CF6',
  cyanAccent: '#06B6D4',
} as const;

export const FONTS = {
  heading: "'Plus Jakarta Sans', 'Space Grotesk', 'Inter', system-ui, -apple-system, sans-serif",
  body: "'Inter', system-ui, -apple-system, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
} as const;

export type ChapterName =
  | 'Introduction'
  | 'Fundamentals'
  | 'Read Strategies'
  | 'Write Strategies'
  | 'Decision Matrix'
  | 'Invalidation'
  | 'Interview Framework';

export const CHAPTERS: readonly ChapterName[] = [
  'Introduction',
  'Fundamentals',
  'Read Strategies',
  'Write Strategies',
  'Decision Matrix',
  'Invalidation',
  'Interview Framework',
] as const;

export const CHAPTER_COLORS: Record<ChapterName, string> = {
  Introduction: COLORS.highlightAccent,
  Fundamentals: COLORS.appNode,
  'Read Strategies': COLORS.cyanAccent,
  'Write Strategies': COLORS.cacheNode,
  'Decision Matrix': COLORS.databaseNode,
  Invalidation: COLORS.missFailure,
  'Interview Framework': COLORS.hitSuccess,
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
