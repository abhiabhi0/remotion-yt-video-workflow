import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  AtmosphericVideo,
  DocumentaryCaptionBadge,
} from './CinematicPrimitives';
import {
  DocumentaryStage,
  clampInterpolate,
  cueWindow,
  useSceneFade,
} from './Shared';

/**
 * Scene 19 (596.84s–641.17s): Practice in Everyday Life.
 * Grounded real-world transitions: mountain cave contrast -> phone message -> conversation ->
 * fading notebook memory -> finishing laptop work -> sunlit autumn wind.
 */
const Scene19: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 18, 22);

  // Crisp storytelling rhythm synced to exact spoken everyday moments:
  // 0.0–5.0s: Snowy mountain ("Himalayan cave")
  const mtnOp = clampInterpolate(t, [0, 0.8, 4.4, 5.4], [0.2, 0.88, 0.88, 0]);
  // 4.8–7.9s: Ordinary study/desk ("ordinary life")
  const deskIntroOp = clampInterpolate(t, [4.6, 5.4, 7.5, 8.2], [0, 0.88, 0.88, 0]);
  // 7.8–12.5s: Phone message ("When you finish reading a message")
  const phoneOp = clampInterpolate(t, [7.7, 8.3, 11.9, 12.7], [0, 0.9, 0.9, 0]);
  // 12.2–17.2s: Dusk conversation quiet ("When a conversation ends")
  const convoOp = clampInterpolate(t, [12.1, 12.8, 16.7, 17.5], [0, 0.88, 0.88, 0]);
  // 17.0–22.0s: Memory fading ("When a memory fades")
  const memoryOp = clampInterpolate(t, [16.9, 17.6, 21.4, 22.2], [0, 0.86, 0.86, 0]);
  // 21.8–27.5s: Finishing task ("When you finish one task")
  const laptopOp = clampInterpolate(t, [21.7, 22.4, 27.0, 28.0], [0, 0.88, 0.88, 0]);
  // 27.4–44.33s: Warm tranquil natural autumn wind ("Gently · Naturally · Without tension")
  const foliageOp = clampInterpolate(t, [27.3, 28.8, 43.0, 44.33], [0, 0.82, 0.78, 0.55]);

  const cCave = cueWindow(t, 0.5, 7.6, 0.5, 0.5);
  const cMsg = cueWindow(t, 8.0, 12.2, 0.4, 0.4);
  const cSpeak = cueWindow(t, 12.6, 17.0, 0.4, 0.4);
  const cMem = cueWindow(t, 17.4, 21.8, 0.4, 0.4);
  const cTask = cueWindow(t, 22.2, 27.0, 0.4, 0.4);
  const cGentle = cueWindow(t, 35.0, 43.8, 0.6, 0.6);

  return (
    <DocumentaryStage
      scenePrefix="s19"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.68}
      backdrop={
        <>
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/snowy_mountain_fog.mp4"
            opacity={mtnOp}
            playbackRate={0.85}
            grade="midnight"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/writing_notebook.mp4"
            opacity={deskIntroOp + memoryOp}
            playbackRate={0.85}
            grade="temple-amber"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/phone_night.mp4"
            opacity={phoneOp}
            playbackRate={0.85}
            grade="midnight"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/silhouette_dusk.mp4"
            opacity={convoOp}
            playbackRate={0.8}
            grade="midnight"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/man_typing_laptop.mp4"
            opacity={laptopOp}
            playbackRate={0.9}
            grade="natural-muted"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/autumn_leaves.mp4"
            opacity={foliageOp}
            playbackRate={0.75}
            grade="temple-amber"
          />
        </>
      }
      overlay={
        <>
          <DocumentaryCaptionBadge
            kicker="Everyday Life"
            headline="No Himalayan Cave Required"
            opacity={cCave}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Micro-Transition · 1"
            headline="Pause Before Opening the Next Message"
            opacity={cMsg}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Micro-Transition · 2"
            headline="Notice Silence When Conversation Ends"
            opacity={cSpeak}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Micro-Transition · 3"
            headline="Notice the Space As a Memory Fades"
            opacity={cMem}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Micro-Transition · 4"
            headline="Rest Brief Moments Between Finished Tasks"
            opacity={cTask}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Effortless Approach"
            headline="Gently · Naturally · Without Tension"
            opacity={cGentle}
            position="bottom-center"
          />
        </>
      }
    />
  );
};

export default Scene19;
