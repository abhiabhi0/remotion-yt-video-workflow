import React from 'react';
import type { CalculateMetadataFunction } from 'remotion';
import { CinemaShort, cinemaMetadata } from './CinemaShort';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <CinemaShort
    captions={(props.captions as Parameters<typeof CinemaShort>[0]['captions']) ?? []}
    audioSrc={(props.audioSrc as string) || 'av-cinema/short-en-01/voiceover.wav'}
  />
);

export const calculateVideoMetadata: CalculateMetadataFunction<Record<string, unknown>> =
  cinemaMetadata as unknown as CalculateMetadataFunction<Record<string, unknown>>;

