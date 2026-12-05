import React from 'react';
import { CalculateMetadataFunction, Composition, staticFile } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import {
  LongComposition,
  LongCompositionProps,
  LongScriptData,
} from './LongComposition';
import { BookShort } from './BookShort';
import { buildCompositionMetadata } from './lib/timing';
import type { BookShortProps } from './types/short';

const SHORT_FPS = 30;
const LONG_FPS = 30;
const FALLBACK_DURATION_SEC = 480;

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

      {/* 16:9 Widescreen Long-Form Composition */}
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
    </>
  );
};
