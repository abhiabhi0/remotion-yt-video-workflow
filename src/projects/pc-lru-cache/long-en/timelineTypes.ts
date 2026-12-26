import type { LruCaptionCue } from './components/CaptionsOverlay';

export interface WordCue {
  word: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
}

export interface ShotCueMark {
  id: string;
  anchorText: string;
  startSec: number;
  startFrame: number;
  beforeState: string;
  afterState: string;
  codeRange?: string;
}

export interface ChapterTiming {
  chapterNumber: number;
  id: string;
  title: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
  cues: readonly ShotCueMark[];
}

export interface LruTimelineData {
  title: string;
  fps: number;
  width: number;
  height: number;
  durationSec: number;
  totalFrames: number;
  audioSrc: string;
  chapters: readonly ChapterTiming[];
  captions: readonly LruCaptionCue[];
}
