import React from 'react';
import { LongComposition, type ScriptData } from './LongComposition';
import type { SubtitleCue } from '../../../components/captions/DocumentarySubtitles';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <LongComposition
    script={props.script as ScriptData | undefined}
    timestamps={props.timestamps as SubtitleCue[] | undefined}
    audioSrc={props.audioSrc as string | undefined}
  />
);

