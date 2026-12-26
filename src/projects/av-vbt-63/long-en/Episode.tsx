import { useMemo } from "react";
import {
  AbsoluteFill,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import {
  DocumentarySubtitles,
  type SubtitleCue,
} from '../../../components/captions/DocumentarySubtitles';
import { ease, ink } from "./Illustrations";
import { Picture } from "./Score";

export const vbtAudio = "av-vbt-63/long-en/voiceover.wav";
export type VerseWord = { start: number; end: number; text: string };

const makeCaptions = (paragraphs: VerseWord[][]) => {
  const cues: SubtitleCue[] = [];
  paragraphs.forEach((words, sceneId) => {
    let first = 0;
    words.forEach(({ text, end }, i) => {
      const line = words
        .slice(first, i + 1)
        .map((word) => word.text)
        .join(" ");
      const remaining = words.length - i - 1;
      if (
        remaining &&
        (remaining < 3 ||
          (line.length < 48 && !(line.length >= 23 && /[,.?!"]$/.test(text))))
      )
        return;
      const start = words[first].start;
      const next = words[i + 1] ?? paragraphs[sceneId + 1]?.[0];
      cues.push({
        sceneId,
        sceneType: "verse",
        text: line,
        start,
        end: Math.min(next?.start ?? Infinity, end + 0.32),
      });
      first = i + 1;
    });
  });
  return cues;
};

export const VerseEpisode = ({
  words,
  showCaptions,
  bgmVolume,
}: {
  words: VerseWord[][];
  showCaptions: boolean;
  bgmVolume: number;
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const time = frame / fps;
  const cues = useMemo(() => makeCaptions(words), [words]);
  const bed =
    ease(time, 0, 5) *
    (1 - ease(frame, durationInFrames - 210, durationInFrames)) *
    (1 - 0.93 * ease(time, 509, 516) + 0.93 * ease(time, 546, 551)) *
    (1 - 0.67 * ease(time, 638, 648));
  return (
    <AbsoluteFill style={{ backgroundColor: ink }}>
      <Audio src={staticFile(vbtAudio)} />
      {bgmVolume > 0 && (
        <Audio
          src={staticFile("av-vbt-63/long-en/bgm/fs-867409.mp3")}
          loop
          volume={bgmVolume * 0.68 * bed}
        />
      )}
      <Picture time={time} />
      {showCaptions && <DocumentarySubtitles cues={cues} />}
    </AbsoluteFill>
  );
};
