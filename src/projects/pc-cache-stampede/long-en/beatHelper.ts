import type { CsBeatMark, CsChapter } from './timelineTypes';

export function getBeat(
  chapter: CsChapter,
  id: string,
  fallbackStartFrac = 0,
  fallbackEndFrac = 1,
): CsBeatMark {
  const found = chapter.beats.find((b) => b.id === id);
  if (found) return found;
  const span = Math.max(1, chapter.endFrame - chapter.startFrame);
  const startFrame = Math.round(chapter.startFrame + span * fallbackStartFrac);
  const endFrame = Math.round(chapter.startFrame + span * fallbackEndFrac);
  return {
    id,
    label: id,
    startSec: startFrame / 30,
    endSec: endFrame / 30,
    startFrame,
    endFrame,
  };
}
