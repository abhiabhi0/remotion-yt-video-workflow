import { Voiceover2 } from './Voiceover2';
import { Voiceover } from './Voiceover';
import React from 'react';
import { CalculateMetadataFunction, Composition, staticFile } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import {
  LongComposition,
  LongCompositionProps,
  LongScriptData,
} from './videos/VBT58-Long-en-Spiritual/LongComposition';
import {
  TechLongComposition,
  TechLongCompositionProps,
} from './videos/PC-2026-12-05-WhyGoBetterThanOtherLang/TechLongComposition';
import { BookShort } from './videos/BookSummaries-Shorts/BookShort';
import { buildCompositionMetadata } from './lib/timing';
import type { BookShortProps } from './types/short';
import type { TechScriptData } from './design/techTheme';

const SHORT_FPS = 30;
const LONG_FPS = 30;
const TECH_FPS = 30;
const FALLBACK_DURATION_SEC = 480;
const TECH_FALLBACK_DURATION_SEC = 494;
const TECH_VIDEO_SLUG = 'PC-2026-12-05-WhyGoBetterThanOtherLang';

const calculateShortMetadata: CalculateMetadataFunction<BookShortProps> = async ({
  abortSignal,
}) => {
  return buildCompositionMetadata({
    scriptUrl: staticFile('data/VBT58-Short-hi/script.json'),
    timestampsUrl: staticFile('data/VBT58-Short-hi/timestamps.json'),
    audioUrl: staticFile('audio/VBT58-Short-hi/voiceover.mp3'),
    fps: SHORT_FPS,
    abortSignal,
  });
};

const calculateLongBookMetadata: CalculateMetadataFunction<LongCompositionProps> = async () => {
  const [scriptResponse, audioDurationSec, bgmAvailable] = await Promise.all([
    fetch(staticFile('data/VBT58-Long-en/script.json')),
    getAudioDurationInSeconds(staticFile('audio/VBT58-Long-en/voiceover.mp3')).catch(
      () => FALLBACK_DURATION_SEC
    ),
    fetch(staticFile('audio/VBT58-Long-en/bgm.mp3'), { method: 'HEAD' })
      .then((res) => res.ok)
      .catch(() => false),
  ]);

  if (!scriptResponse.ok) {
    throw new Error(
      `Failed to load public/data/VBT58-Long-en/script.json (${scriptResponse.status} ${scriptResponse.statusText})`
    );
  }

  const script = (await scriptResponse.json()) as LongScriptData;
  const durationInFrames = Math.max(1, Math.ceil(audioDurationSec * LONG_FPS));

  return {
    durationInFrames,
    fps: LONG_FPS,
    width: 1920,
    height: 1080,
    props: {
      script,
      hasBgm: bgmAvailable,
    },
  };
};

const calculateGolangInterviewMetadata: CalculateMetadataFunction<TechLongCompositionProps> = async () => {
  const [scriptResponse, audioDurationSec, bgmAvailable] = await Promise.all([
    fetch(staticFile(`data/${TECH_VIDEO_SLUG}/script.json`)),
    getAudioDurationInSeconds(
      staticFile(`audio/${TECH_VIDEO_SLUG}/voiceover.mp3`)
    ).catch(() => TECH_FALLBACK_DURATION_SEC),
    fetch(staticFile(`audio/${TECH_VIDEO_SLUG}/bgm.mp3`), { method: 'HEAD' })
      .then((res) => res.ok)
      .catch(() => false),
  ]);

  if (!scriptResponse.ok) {
    throw new Error(
      `Failed to load public/data/${TECH_VIDEO_SLUG}/script.json (${scriptResponse.status} ${scriptResponse.statusText})`
    );
  }

  const script = (await scriptResponse.json()) as TechScriptData;
  const durationInFrames = Math.max(1, Math.ceil(audioDurationSec * TECH_FPS));

  return {
    durationInFrames,
    fps: TECH_FPS,
    width: 1920,
    height: 1080,
    props: {
      script,
      hasBgm: bgmAvailable,
      enableBgm: true,
    },
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 9:16 YouTube Short Composition */}
      <Composition
        id="BookShort"
        component={BookShort}
        durationInFrames={1353}
        fps={SHORT_FPS}
        width={1080}
        height={1920}
        defaultProps={{
          bookTitle: 'Vijñānabhairava Tantra',
          scenes: [],
          captionPages: [],
        }}
        calculateMetadata={calculateShortMetadata}
      />

      {/* 16:9 Widescreen Long-Form Book Composition */}
      <Composition
        id="LongBookVideo"
        component={LongComposition}
        durationInFrames={FALLBACK_DURATION_SEC * LONG_FPS}
        fps={LONG_FPS}
        width={1920}
        height={1080}
        defaultProps={{
          script: {
            title: 'Vijñānabhairava Tantra',
            bookTitle: 'Vijñānabhairava Tantra',
            scenes: [],
          },
          hasBgm: false,
        }}
        calculateMetadata={calculateLongBookMetadata}
      />

      {/* 16:9 Widescreen Tech Interview Composition */}
      <Composition
        id="GolangInterviewVideo"
        component={TechLongComposition}
        durationInFrames={TECH_FALLBACK_DURATION_SEC * TECH_FPS}
        fps={TECH_FPS}
        width={1920}
        height={1080}
        defaultProps={{
          script: {
            title: 'Why Go? How to Ace the Senior Golang Interview Question',
            scenes: [],
          },
          hasBgm: false,
          enableBgm: true,
        }}
        calculateMetadata={calculateGolangInterviewMetadata}
      />
      <Composition
        id="Voiceover"
        component={Voiceover}
        durationInFrames={15244}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Voiceover2"
        component={Voiceover2}
        durationInFrames={15244}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};