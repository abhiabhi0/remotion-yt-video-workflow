import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { AngerHiCaptions } from "./AngerHiCaptions";
import { AngerHiShotView } from "./AngerHiShot";
import type {
  AngerHiAssetLedgerItem,
  AngerHiPlans,
  AngerHiShotPlan,
} from "./types";
import { ANGER_HI_AUDIO_SRC } from "./validation";

export interface AngerHiEpisodeProps {
  readonly plans: AngerHiPlans;
  readonly audioSrc?: string;
  readonly bgmSrc?: string;
}

const PictureTrack: React.FC<{ shotPlan: AngerHiShotPlan }> = ({
  shotPlan,
}) => {
  const frame = useCurrentFrame();

  const ledgerMap = React.useMemo(() => {
    const map = new Map<string, AngerHiAssetLedgerItem>();
    for (const item of shotPlan.assetLedger) {
      map.set(item.assetId, item);
    }
    return map;
  }, [shotPlan.assetLedger]);

  // Reuse the timeline entries between cuts. Studio retains dormant children,
  // so replace each finished sequence with an empty entry to stop its decoder.
  const tracks = React.useMemo(
    () =>
      shotPlan.shots.map((shot) => {
        const lead = shot.type === "video" ? 24 : 12;
        const timing = {
          name: `${shot.id} · ${shot.title}`,
          from: shot.startFrame,
          durationInFrames: shot.durationInFrames,
          premountFor: lead,
        };
        return {
          start: shot.startFrame - lead,
          end: shot.endFrameExclusive,
          active: (
            <Sequence key={shot.id} {...timing}>
              <AngerHiShotView shot={shot} ledgerMap={ledgerMap} />
            </Sequence>
          ),
          idle: (
            <Sequence key={`${shot.id}-idle`} {...timing}>
              {null}
            </Sequence>
          ),
        };
      }),
    [shotPlan.shots, ledgerMap],
  );

  return tracks.map(({ start, end, active, idle }) =>
    frame >= start && frame < end ? active : idle,
  );
};

/**
 * Isolated AV-YT-Short-hi episode: anger-hi (1080x1920, 30 fps, 1193 frames).
 *
 * Keeps one continuous unity-gain <Html5Audio> track mounted outside all visual
 * <Sequence> boundaries so hard cuts and video decodes never interrupt narration.
 * The score is independently levelled. Stock video tracks are strictly muted.
 */
export const AngerHiEpisode: React.FC<AngerHiEpisodeProps> = ({
  plans,
  audioSrc = ANGER_HI_AUDIO_SRC,
  bgmSrc,
}) => {
  const { shotPlan, captionPlan } = plans;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#100B09",
        overflow: "hidden",
      }}
    >
      {/* Continuous root-level narration track — untouched source WAV, unity gain, 1x */}
      <Html5Audio
        src={staticFile(audioSrc)}
        volume={1}
        useWebAudioApi
        pauseWhenBuffering={false}
        acceptableTimeShiftInSeconds={0.4}
      />

      {/* The music file already carries the fades and speech dips. */}
      {bgmSrc ? (
        <Html5Audio
          src={staticFile(bgmSrc)}
          volume={1}
          useWebAudioApi
          pauseWhenBuffering={false}
        />
      ) : null}

      <PictureTrack shotPlan={shotPlan} />

      {/* Continuous episode-scoped Hindi caption rail driven by global frame */}
      <AngerHiCaptions plan={captionPlan} />
    </AbsoluteFill>
  );
};
