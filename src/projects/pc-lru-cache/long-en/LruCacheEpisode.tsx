import React from 'react';
import { Audio } from '@remotion/media';
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { CaptionsOverlay } from './components/CaptionsOverlay';
import { Scene01Concept } from './scenes/Scene01Concept';
import { Scene02MapCounter } from './scenes/Scene02MapCounter';
import { Scene03WhyDllAndMap } from './scenes/Scene03WhyDllAndMap';
import { Scene04OptimalTraceAndPseudo } from './scenes/Scene04OptimalTraceAndPseudo';
import { Scene05GoMapOnly } from './scenes/Scene05GoMapOnly';
import { Scene06GoDll } from './scenes/Scene06GoDll';
import { Scene07TraceCapTwo } from './scenes/Scene07TraceCapTwo';
import { Scene08Complexity } from './scenes/Scene08Complexity';
import { Scene09ConcurrencyAndRecap } from './scenes/Scene09ConcurrencyAndRecap';
import { LRU_AUDIO_SRC, LRU_COLORS } from './theme';
import type { ChapterTiming, LruTimelineData } from './timelineTypes';

export interface LruCacheEpisodeProps {
  timeline?: LruTimelineData;
  enableVoiceover?: boolean;
  voiceoverPath?: string;
  showCaptions?: boolean;
}

const ChapterDispatcher: React.FC<{
  chapter: ChapterTiming;
}> = ({ chapter }) => {
  const localFrame = useCurrentFrame();
  const absFrame = chapter.startFrame + localFrame;

  switch (chapter.chapterNumber) {
    case 1:
      return <Scene01Concept chapter={chapter} absFrame={absFrame} />;
    case 2:
      return <Scene02MapCounter chapter={chapter} absFrame={absFrame} />;
    case 3:
      return <Scene03WhyDllAndMap chapter={chapter} absFrame={absFrame} />;
    case 4:
      return <Scene04OptimalTraceAndPseudo chapter={chapter} absFrame={absFrame} />;
    case 5:
      return <Scene05GoMapOnly chapter={chapter} absFrame={absFrame} />;
    case 6:
      return <Scene06GoDll chapter={chapter} absFrame={absFrame} />;
    case 7:
      return <Scene07TraceCapTwo chapter={chapter} absFrame={absFrame} />;
    case 8:
      return <Scene08Complexity chapter={chapter} absFrame={absFrame} />;
    case 9:
      return <Scene09ConcurrencyAndRecap chapter={chapter} absFrame={absFrame} />;
    default:
      return <Scene01Concept chapter={chapter} absFrame={absFrame} />;
  }
};

export const LruCacheEpisode: React.FC<LruCacheEpisodeProps> = ({
  timeline,
  enableVoiceover = true,
  voiceoverPath = LRU_AUDIO_SRC,
  showCaptions = true,
}) => {
  const absFrame = useCurrentFrame();
  if (!timeline || timeline.chapters.length === 0) {
    throw new Error('Missing public/data/PC-YT-Long-en/lru-cache/timeline.json');
  }

  return (
    <AbsoluteFill style={{ backgroundColor: LRU_COLORS.bgDeep }}>
      {/* Supplied finished voiceover — BGM intentionally disabled */}
      {enableVoiceover && voiceoverPath ? (
        <Audio src={staticFile(voiceoverPath)} />
      ) : null}

      {timeline.chapters.map((chapter) => {
        const dur = Math.max(1, chapter.endFrame - chapter.startFrame);
        return (
          <Sequence
            key={chapter.id}
            name={`Ch${String(chapter.chapterNumber).padStart(2, '0')} · ${chapter.title}`}
            from={chapter.startFrame}
            durationInFrames={dur}
            premountFor={15}
          >
            <ChapterDispatcher chapter={chapter} />
          </Sequence>
        );
      })}

      <CaptionsOverlay
        absFrame={absFrame}
        captions={timeline.captions}
        showCaptions={showCaptions}
      />
    </AbsoluteFill>
  );
};
