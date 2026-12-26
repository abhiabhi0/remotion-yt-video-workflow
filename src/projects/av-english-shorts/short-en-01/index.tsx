import React from 'react';
import { staticFile, type CalculateMetadataFunction } from 'remotion';
import { BetweenThoughts } from './BetweenThoughts';
import type { StoryProps } from '../PortraitStory';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <BetweenThoughts captions={(props.captions as StoryProps['captions']) ?? []} />
);

export const calculateVideoMetadata: CalculateMetadataFunction<Record<string, unknown>> = async () => {
  try {
    const response = await fetch(staticFile('av-english-shorts/short-en-01/script.json'));
    if (response.ok) {
      const { captions } = (await response.json()) as StoryProps;
      return { props: { captions } };
    }
  } catch {
    // Fall back to empty captions if script.json is not on disk
  }
  return { props: { captions: [] } };
};
