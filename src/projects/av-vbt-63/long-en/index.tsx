import React from 'react';
import { VerseEpisode, type VerseWord } from './Episode';

export const VideoComponent: React.FC<Record<string, unknown>> = (props) => (
  <VerseEpisode
    words={(props.verseWords as VerseWord[][]) ?? []}
    showCaptions={props.showCaptions === true}
    bgmVolume={(props.bgmVolume as number) ?? 0.065}
  />
);

