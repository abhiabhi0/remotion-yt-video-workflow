import React from 'react';
import { staticFile, type CalculateMetadataFunction } from 'remotion';
import { ObserverShort } from './ObserverShort';
import type { StoryProps } from '../../av-english-shorts/PortraitStory';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <ObserverShort captions={(props.captions as StoryProps['captions']) ?? []} />
);

export const calculateVideoMetadata: CalculateMetadataFunction<Record<string, unknown>> = async () => {
  const response = await fetch(staticFile('av-observer/short-en-01/script.json'));
  if (!response.ok) {
    throw new Error('Missing av-observer/short-en-01/script.json');
  }
  const { captions } = (await response.json()) as StoryProps;
  return { props: { captions } };
};

