export interface CsCaptionCue {
  id: number;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
  text: string;
  lines: string[];
}

export interface CsBeatMark {
  id: string;
  label: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
}

export interface CsChapter {
  chapterNumber: number;
  id: string;
  title: string;
  subtitle: string;
  mode: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
  beats: CsBeatMark[];
}

export interface CsTimelineData {
  title: string;
  fps: number;
  width: number;
  height: number;
  durationSec: number;
  totalFrames: number;
  audioSrc: string;
  chapters: CsChapter[];
  captions: CsCaptionCue[];
}
