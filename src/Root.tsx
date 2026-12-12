import React from 'react';
import { Composition, staticFile } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import { CinemaShort, cinemaMetadata } from './videos/AV-YT-Short-en/CinemaShort';
import { EnglishShorts } from './videos/AV-YT-Short-en/EnglishShorts';
import {
  BookShort,
  type AVScriptData,
  type AVShortProps,
} from './videos/AV-YT-Short-hi/BookShort';
import type { TimedWord } from './videos/AV-YT-Short-hi/ShortCaptions';
import {
  LONG_AUDIO_SRC,
  LONG_COMPOSITION_DURATION_IN_FRAMES,
  LONG_COMPOSITION_FPS,
  LONG_COMPOSITION_ID,
  LongComposition,
  type LongCompositionProps,
  type ScriptData,
} from './videos/AV-YT-Long-en/LongComposition';
import type { SubtitleCue } from './videos/AV-YT-Long-en/DocumentarySubtitles';
import { TechLongComposition } from './videos/PC-YT-Long-en/TechLongComposition';
import {
  COMPOSITION_ID,
  FPS,
  TOTAL_DURATION_FRAMES,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from './videos/PC-YT-Long-en/scenes/constants';

const SHORT_FPS = 30;
const SHORT_AUDIO_SRC = 'audio/AV-YT-Short-hi/voiceover.wav';
const SHORT_BGM_SRC = 'audio/AV-YT-Short-hi/tanpura-drone.mp3';

const EMPTY_SCRIPT: AVScriptData = {
  title: 'दो विचारों के बीच का मौन — शिव का शून्य ध्यान',
  aspectRatio: '9:16',
  scenes: [],
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AV-YT-Short-en"
        component={CinemaShort}
        fps={SHORT_FPS}
        width={1080}
        height={1920}
        durationInFrames={1260}
        defaultProps={{captions: [], audioSrc: ''}}
        calculateMetadata={cinemaMetadata}
      />
      <EnglishShorts />
      <Composition
        id="BookShort"
        component={BookShort as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={2709}
        fps={SHORT_FPS}
        width={1080}
        height={1920}
        defaultProps={
          {
            script: EMPTY_SCRIPT,
            transcript: '',
            audioDurationSec: 90.278231,
            audioSrc: SHORT_AUDIO_SRC,
            hasBgm: true,
            bgmSrc: SHORT_BGM_SRC,
          } satisfies AVShortProps
        }
        calculateMetadata={async ({ props }) => {
          const typedProps = props as unknown as AVShortProps;
          const [scriptRes, transcriptRes, wordsRes] = await Promise.all([
            fetch(staticFile('data/AV-YT-Short-hi/script.json')),
            fetch(staticFile('data/AV-YT-Short-hi/transcript.txt')),
            fetch(staticFile('data/AV-YT-Short-hi/word-timestamps.json')),
          ]);

          const script = (await scriptRes.json()) as AVScriptData;
          const transcript = await transcriptRes.text();
          const wordTimestamps = (await wordsRes.json()) as TimedWord[];

          let audioDurationSec =
            script.scenes.length > 0
              ? script.scenes[script.scenes.length - 1].end
              : 90.28;

          try {
            audioDurationSec = await getAudioDurationInSeconds(
              staticFile(typedProps.audioSrc),
            );
          } catch {
            // Fall back to script end time if audio metadata cannot be read
          }

          return {
            durationInFrames: Math.max(
              1,
              Math.ceil(audioDurationSec * SHORT_FPS),
            ),
            props: {
              ...props,
              script,
              transcript,
              wordTimestamps,
              audioDurationSec,
            },
          };
        }}
      />

      <Composition
        id={LONG_COMPOSITION_ID}
        component={LongComposition as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={LONG_COMPOSITION_DURATION_IN_FRAMES}
        fps={LONG_COMPOSITION_FPS}
        width={1920}
        height={1080}
        defaultProps={
          {
            audioSrc: LONG_AUDIO_SRC,
            hasBgm: false,
            bgmSrc: 'audio/AV-YT-Long-en/bgm.mp3',
            showSubtitles: false,
          } satisfies LongCompositionProps
        }
        calculateMetadata={async ({ props }) => {
          const typedProps = props as unknown as LongCompositionProps;
          const [scriptRes, timestampsRes] = await Promise.all([
            fetch(staticFile('data/AV-YT-Long-en/script.json')),
            fetch(staticFile('data/AV-YT-Long-en/timestamps.json')),
          ]);

          const script = (await scriptRes.json()) as ScriptData;
          const timestamps = (await timestampsRes.json()) as SubtitleCue[];

          let audioDurationSec = script.totalDurationSec || 707.68;
          try {
            audioDurationSec = await getAudioDurationInSeconds(
              staticFile(typedProps.audioSrc || LONG_AUDIO_SRC),
            );
          } catch {
            // Fall back to verified script totalDurationSec if audio metadata cannot be read
          }

          return {
            durationInFrames: Math.max(
              1,
              Math.ceil(audioDurationSec * LONG_COMPOSITION_FPS),
            ),
            props: {
              ...props,
              script,
              timestamps,
            },
          };
        }}
      />

      <Composition
        id={COMPOSITION_ID}
        component={TechLongComposition}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          enableVoiceover: true,
          voiceoverPath: 'audio/PC-YT-Long-en/voiceover.mp3',
          enableBgm: false,
          bgmPath: 'audio/PC-YT-Long-en/bgm.mp3',
          bgmVolume: 0.08,
        }}
      />
    </>
  );
};
