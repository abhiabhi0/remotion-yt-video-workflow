import type { TikTokPage } from "@remotion/captions";

export type SceneType = "hook" | "book_quote" | "metaphor" | "takeaway";

export type ScriptScene = {
  readonly id: number;
  readonly type: SceneType;
  readonly narration: string;
  readonly onScreenHighlight: string;
  readonly quoteText: string | null;
  readonly visualPrompt: string;
};

export type ScriptData = {
  readonly title: string;
  readonly bookTitle: string;
  readonly estimatedDurationSec: number;
  readonly scenes: readonly ScriptScene[];
};

export type TranscriptWord = {
  readonly text: string;
  readonly start_time: number;
  readonly end_time: number;
};

export type TranscriptSegment = {
  readonly text: string;
  readonly start_time: number;
  readonly end_time: number;
  readonly words: readonly TranscriptWord[];
};

export type TimestampsData = {
  readonly language_code: string;
  readonly segments: readonly TranscriptSegment[];
};

export type TimedScene = ScriptScene & {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly durationInFrames: number;
  readonly speechStartFrame: number;
  readonly speechEndFrame: number;
};

export type BookShortProps = {
  readonly bookTitle: string;
  readonly scenes: readonly TimedScene[];
  readonly captionPages: readonly TikTokPage[];
};
