export interface Vbt63TimedWord {
  readonly text: string;
  readonly start: number;
  readonly end: number;
}

export interface Vbt63CaptionChunk {
  readonly id: number;
  readonly start: number;
  readonly end: number;
  readonly text: string;
  readonly highlights: readonly string[];
  readonly nowrap: readonly string[];
  readonly words: readonly Vbt63TimedWord[];
}

export interface Vbt63ShortTimeline {
  readonly id: string;
  readonly title: string;
  readonly fps: number;
  readonly durationSec: number;
  readonly durationInFrames: number;
  readonly audioSrc: string;
  readonly chunks: readonly Vbt63CaptionChunk[];
  readonly words: readonly Vbt63TimedWord[];
}
