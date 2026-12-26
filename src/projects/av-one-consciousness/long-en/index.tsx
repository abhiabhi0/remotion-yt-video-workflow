import React from 'react';
import { staticFile, type CalculateMetadataFunction } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import { ONE_AUDIO, ONE_TIMELINE, OneConsciousnessEpisode } from './Episode';
import type { OneTimeline } from './types';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => {
  const oneTimeline = props.oneTimeline as OneTimeline | undefined;
  if (!oneTimeline) {
    throw new Error('Missing av-one-consciousness/long-en/timeline.json');
  }
  return (
    <OneConsciousnessEpisode
      timeline={oneTimeline}
      audioSrc={(props.audioSrc as string) || ONE_AUDIO}
      showSubtitles={props.showCaptions === true}
    />
  );
};

export const calculateVideoMetadata: CalculateMetadataFunction<Record<string, unknown>> = async ({
  props,
}) => {
  const response = await fetch(staticFile(ONE_TIMELINE));
  if (!response.ok) throw new Error(`Missing ${ONE_TIMELINE}`);
  const oneTimeline = (await response.json()) as OneTimeline;
  let duration = oneTimeline.duration;
  try {
    duration = await getAudioDurationInSeconds(staticFile((props.audioSrc as string) || ONE_AUDIO));
  } catch {
    // Fall back to verified timeline.duration if voiceover.wav is not on disk
  }
  return {
    durationInFrames: Math.ceil(duration * 30),
    props: { ...props, oneTimeline },
  };
};

