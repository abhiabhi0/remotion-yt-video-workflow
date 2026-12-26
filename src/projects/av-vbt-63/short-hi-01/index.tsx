import React from 'react';
import { Vbt63ShortEpisode } from './Vbt63ShortEpisode';
import type { Vbt63ShortTimeline } from './timelineTypes';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <Vbt63ShortEpisode
    artwork={(props.artwork as 'shrine' | 'lotus') ?? 'shrine'}
    timeline={props.vbt63Timeline as Vbt63ShortTimeline | undefined}
    audioSrc={props.audioSrc as string | undefined}
  />
);
