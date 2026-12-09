import React from 'react';
import { Composition, staticFile } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import {
  BookShort,
  type AVScriptData,
  type AVShortProps,
} from './videos/AV-YT-Short-hi/BookShort';
import type { TimedWord } from './videos/AV-YT-Short-hi/ShortCaptions';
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
const SHORT_BGM_SRC = 'audio/AV-YT-Short-hi/bgm.mp3';

const EMPTY_SCRIPT: AVScriptData = {
  title: 'भगवान मिलता नहीं, प्रकट होता है',
  aspectRatio: '9:16',
  scenes: [],
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BookShort"
        component={BookShort}
        durationInFrames={24 * SHORT_FPS}
        fps={SHORT_FPS}
        width={1080}
        height={1920}
        defaultProps={
          {
            script: EMPTY_SCRIPT,
            transcript: '',
            audioDurationSec: 24,
            audioSrc: SHORT_AUDIO_SRC,
            hasBgm: false,
            bgmSrc: SHORT_BGM_SRC,
          } satisfies AVShortProps
        }
        calculateMetadata={async ({ props }) => {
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
              : 24;

          try {
            audioDurationSec = await getAudioDurationInSeconds(
              staticFile(props.audioSrc),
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
        id={COMPOSITION_ID}
        component={TechLongComposition}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          enableVoiceover: true,
          voiceoverPath: 'audio/PC-YT-Long-en/voiceover.wav',
          enableBgm: false,
          bgmPath: 'audio/PC-YT-Long-en/bgm.mp3',
          bgmVolume: 0.08,
        }}
      />
    </>
  );
};