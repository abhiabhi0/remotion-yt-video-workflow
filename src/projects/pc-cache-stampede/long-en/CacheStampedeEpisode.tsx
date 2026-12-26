import React from 'react';
import { Audio } from '@remotion/media';
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { CaptionsOverlay } from './components/CaptionsOverlay';
import { Stage } from './components/Stage';
import { Scene01Question } from './scenes/Scene01Question';
import { Scene02HitMiss } from './scenes/Scene02HitMiss';
import { Scene03Stampede } from './scenes/Scene03Stampede';
import { Scene04Coalescing } from './scenes/Scene04Coalescing';
import { Scene05MultiServer } from './scenes/Scene05MultiServer';
import { Scene06LockSafety } from './scenes/Scene06LockSafety';
import { Scene07TtlJitter } from './scenes/Scene07TtlJitter';
import { Scene08Recap } from './scenes/Scene08Recap';
import { Scene09FinalQuestion } from './scenes/Scene09FinalQuestion';
import { CS_AUDIO_SRC, CS_COLORS } from './theme';
import type { CsChapter, CsTimelineData } from './timelineTypes';

export interface CacheStampedeEpisodeProps {
  timeline?: CsTimelineData;
  enableVoiceover?: boolean;
  voiceoverPath?: string;
  showCaptions?: boolean;
}

const ChapterScene: React.FC<{ chapter: CsChapter }> = ({ chapter }) => {
  const localFrame = useCurrentFrame();
  const absFrame = chapter.startFrame + localFrame;

  const content = (() => {
    switch (chapter.chapterNumber) {
      case 1:
        return <Scene01Question chapter={chapter} absFrame={absFrame} />;
      case 2:
        return <Scene02HitMiss chapter={chapter} absFrame={absFrame} />;
      case 3:
        return <Scene03Stampede chapter={chapter} absFrame={absFrame} />;
      case 4:
        return <Scene04Coalescing chapter={chapter} absFrame={absFrame} />;
      case 5:
        return <Scene05MultiServer chapter={chapter} absFrame={absFrame} />;
      case 6:
        return <Scene06LockSafety chapter={chapter} absFrame={absFrame} />;
      case 7:
        return <Scene07TtlJitter chapter={chapter} absFrame={absFrame} />;
      case 8:
        return <Scene08Recap chapter={chapter} absFrame={absFrame} />;
      case 9:
        return <Scene09FinalQuestion chapter={chapter} absFrame={absFrame} />;
      default:
        return <Scene01Question chapter={chapter} absFrame={absFrame} />;
    }
  })();

  return (
    <Stage
      absFrame={absFrame}
      chapterNumber={chapter.chapterNumber}
      title={chapter.title}
      subtitle={chapter.subtitle}
      mode={chapter.mode}
    >
      {content}
    </Stage>
  );
};

export const CacheStampedeEpisode: React.FC<CacheStampedeEpisodeProps> = ({
  timeline,
  enableVoiceover = true,
  voiceoverPath = CS_AUDIO_SRC,
  showCaptions = true,
}) => {
  const absFrame = useCurrentFrame();
  if (!timeline || timeline.chapters.length === 0) {
    throw new Error('Missing public/pc-cache-stampede/long-en/timeline.json');
  }

  return (
    <AbsoluteFill style={{ backgroundColor: CS_COLORS.bgDeep }}>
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
            <ChapterScene chapter={chapter} />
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
