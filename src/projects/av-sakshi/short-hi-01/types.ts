export interface SakshiWord {
  readonly text: string;
  readonly start: number;
  readonly end: number;
}

export type CaptionMode = "stamp" | "focus" | "slip" | "still" | "home";

export interface SakshiCaptionChunk {
  readonly id: string;
  readonly start: number;
  readonly end: number;
  readonly words: readonly SakshiWord[];
  readonly highlightIndex: number;
  readonly mode: CaptionMode;
  readonly tone: "light-bg" | "dark-bg";
  /** Optional custom vertical center in px (defaults inside safe zone) */
  readonly y?: number;
}

export interface SakshiActRange {
  readonly id: string;
  readonly start: number;
  readonly end: number;
}

export interface SakshiTimeline {
  readonly title: string;
  readonly slug: string;
  readonly fps: number;
  readonly durationSec: number;
  readonly width: number;
  readonly height: number;
  readonly audioSrc: string;
  readonly sfxSrc?: string;
  readonly acts: readonly SakshiActRange[];
  readonly energy: readonly number[];
  readonly words: readonly SakshiWord[];
  readonly chunks: readonly SakshiCaptionChunk[];
}
