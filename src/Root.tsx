import React from 'react';
import { CalculateMetadataFunction, Composition, staticFile } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import {
  LongComposition,
  LongCompositionProps,
  LongScriptData,
} from './videos/AV-YT-Long-en/LongComposition';
import {
  TechLongComposition,
  TechLongCompositionProps,
} from './videos/PC-YT-Long-en/TechLongComposition';
import {
  BookShort,
  type AVScriptData,
  type AVShortProps,
} from './videos/AV-YT-Short-hi/BookShort';
import type { TechScriptData } from './design/techTheme';

const SHORT_FPS = 30;
const SHORT_FALLBACK_DURATION_SEC = 81.94;
const LONG_FPS = 30;
const TECH_FPS = 30;
const FALLBACK_DURATION_SEC = 480;
const TECH_FALLBACK_DURATION_SEC = 494;
const TECH_VIDEO_SLUG = 'PC-2026-12-05-WhyGoBetterThanOtherLang';

const assetExists = async (
  path: string,
  signal?: AbortSignal
): Promise<boolean> => {
  try {
    const res = await fetch(staticFile(path), { method: 'HEAD', signal });
    return res.ok;
  } catch {
    return false;
  }
};

const calculateShortMetadata: CalculateMetadataFunction<AVShortProps> = async ({
  abortSignal,
}) => {
  const audioSrc = 'audio/AV-YT-Short-hi/voiceover.m4a';
  const bgmPath = 'audio/AV-YT-Short-hi/bgm.mp3';

  const [scriptRes, transcriptRes, audioDurationSec, hasBgm] = await Promise.all([
    fetch(staticFile('data/AV-YT-Short-hi/script.json'), { signal: abortSignal }),
    fetch(staticFile('data/AV-YT-Short-hi/transcript.txt'), { signal: abortSignal }),
    getAudioDurationInSeconds(staticFile(audioSrc)).catch(
      () => SHORT_FALLBACK_DURATION_SEC
    ),
    assetExists(bgmPath, abortSignal),
  ]);

  if (!scriptRes.ok) {
    throw new Error(
      `Failed to fetch public/data/AV-YT-Short-hi/script.json (${scriptRes.status})`
    );
  }
  if (!transcriptRes.ok) {
    throw new Error(
      `Failed to fetch public/data/AV-YT-Short-hi/transcript.txt (${transcriptRes.status})`
    );
  }

  const script = (await scriptRes.json()) as AVScriptData;
  const transcript = await transcriptRes.text();
  const durationInFrames = Math.max(1, Math.ceil(audioDurationSec * SHORT_FPS));

  return {
    durationInFrames,
    fps: SHORT_FPS,
    width: 1080,
    height: 1920,
    props: {
      script,
      transcript,
      audioDurationSec,
      audioSrc,
      hasBgm,
      bgmSrc: bgmPath,
    },
  };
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
        durationInFrames={Math.ceil(SHORT_FALLBACK_DURATION_SEC * SHORT_FPS)}
        fps={SHORT_FPS}
        width={1080}
        height={1920}
        defaultProps={{
          script: {
            title: 'You Are the Source You Have Been Searching For | Vedanta',
            scenes: [],
          },
          transcript: '',
          audioDurationSec: SHORT_FALLBACK_DURATION_SEC,
          audioSrc: 'audio/AV-YT-Short-hi/voiceover.m4a',
          hasBgm: false,
          bgmSrc: 'audio/AV-YT-Short-hi/bgm.mp3',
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
    </>
  );
};