import React from 'react';
import { BookShort, type AVScriptData, type AVShortProps } from './BookShort';

const EMPTY_SCRIPT: AVScriptData = {
  title: 'Atmanam Viddhi Short',
  aspectRatio: '9:16',
  scenes: [],
};

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <BookShort
    {...(props as unknown as AVShortProps)}
    episode="legacy"
    script={(props.script as AVScriptData) ?? EMPTY_SCRIPT}
    transcript={(props.transcript as string) ?? ''}
    audioDurationSec={(props.audioDurationSec as number) ?? 90.28}
    audioSrc={(props.audioSrc as string) || 'av-legacy-short-hi/short-hi-01/voiceover.wav'}
  />
);

