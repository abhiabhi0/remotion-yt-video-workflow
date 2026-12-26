export type ChannelId = 'av' | 'pc';
export type VideoFormat = 'long' | 'short';
export type VideoLanguage = 'en' | 'hi';

export interface VideoTtsConfig {
  readonly model?: 'kokoro' | 'supertonic' | 'elevenlabs';
  readonly voice?: string;
  readonly speed?: number;
  readonly language?: VideoLanguage;
  readonly steps?: number;
  readonly silenceDuration?: number;
  readonly paragraphPause?: number;
  readonly sentencePause?: number;
  readonly phonemizer?: 'espeak' | 'misaki';
  readonly v10Processing?: boolean;
  readonly voiceId?: string;
}

export interface VideoConfig {
  readonly id: string;
  readonly title: string;
  readonly channel: ChannelId;
  readonly format: VideoFormat;
  readonly language: VideoLanguage;
  readonly width: number;
  readonly height: number;
  readonly fps: number;
  readonly durationInFrames?: number;
  readonly durationSec?: number;
  readonly voiceover?: string;
  readonly bgm?: string;
  readonly script?: string;
  readonly timestamps?: string;
  readonly scenes?: string;
  readonly timeline?: string;
  readonly thumbnail?: string;
  readonly credits?: string;
  readonly composition?: string;
  readonly tts?: VideoTtsConfig;
}

export interface TemplateVideoProps {
  readonly project: string;
  readonly video: string;
  readonly config: VideoConfig;
  readonly voiceoverSrc?: string;
  readonly bgmSrc?: string;
  readonly scriptText?: string;
  readonly captions?: readonly {
    readonly text: string;
    readonly start: number;
    readonly end: number;
  }[];
  readonly [key: string]: unknown;
}

