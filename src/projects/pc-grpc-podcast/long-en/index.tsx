import React from 'react';
import { GrpcPodcastEpisode } from './GrpcPodcastEpisode';
import type { GrpcPodcastProps } from './types';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <GrpcPodcastEpisode
    timeline={props.timeline as GrpcPodcastProps['timeline']}
    audioSrc={props.audioSrc as string | undefined}
    showCaptions={props.showCaptions !== false}
  />
);

