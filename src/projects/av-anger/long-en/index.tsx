import React from 'react';
import { staticFile, type CalculateMetadataFunction } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import { AngerEpisode } from './AngerEpisode';
import {
  ANGER_AUDIO_SRC,
  ANGER_FPS,
  ANGER_FULL_DURATION_SEC,
  ANGER_FULL_FRAMES,
  ANGER_OPENING_FRAMES,
} from './theme';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <AngerEpisode
    audioSrc={(props.audioSrc as string) || ANGER_AUDIO_SRC}
    hasBgm={props.hasBgm !== false}
    bgmSrc={(props.bgmSrc as string) || 'av-anger/long-en/score.wav'}
    openingOnly={props.openingOnly === true}
  />
);

export const calculateVideoMetadata: CalculateMetadataFunction<Record<string, unknown>> = async ({
  props,
}) => {
  const effectiveAudio = (props.audioSrc as string) || ANGER_AUDIO_SRC;
  let durationSec = ANGER_FULL_DURATION_SEC;
  try {
    durationSec = await getAudioDurationInSeconds(staticFile(effectiveAudio));
  } catch {
    // Fall back to ffprobe-verified durationSec
  }
  return {
    fps: ANGER_FPS,
    durationInFrames:
      props.openingOnly === true ? ANGER_OPENING_FRAMES : Math.ceil(durationSec * ANGER_FPS) || ANGER_FULL_FRAMES,
    props: {
      ...props,
      audioSrc: effectiveAudio,
    },
  };
};

