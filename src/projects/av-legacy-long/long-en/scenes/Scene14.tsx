import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  AtmosphericVideo,
  CinematicImage,
  DocumentaryCaptionBadge,
} from './CinematicPrimitives';
import {
  DocumentaryStage,
  clampInterpolate,
  cueWindow,
  useSceneFade,
} from './Shared';

/**
 * Scene 14 (392.76s–419.99s): The Railway Station Metaphor.
 * Train glides into nocturnal platform -> speeds away -> sudden quiet hold on empty station
 * demonstrating remaining on the platform without seeking the next train.
 */
const Scene14: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 18, 26);

  // Beat 14A (0–3.8s): Train arrives
  const arrivingOp = clampInterpolate(t, [0, 0.8, 3.4, 4.1], [0.15, 0.92, 0.92, 0]);
  // Beat 14B (3.6–6.8s): Watch it leave
  const leavingOp = clampInterpolate(t, [3.5, 4.1, 6.2, 7.0], [0, 0.92, 0.92, 0]);
  // Beat 14B2 (6.6–9.8s): Mind ordinarily turns toward next approaching train on tracks
  const tracksOp = clampInterpolate(t, [6.5, 7.2, 9.4, 10.4], [0, 0.85, 0.85, 0]);
  // Beat 14C (9.8–27.23s): Sudden peaceful empty station stillness!
  const emptyStationOp = clampInterpolate(
    t,
    [9.8, 11.2, 23.0, 27.23],
    [0, 0.86, 0.84, 0.42],
    Easing.inOut(Easing.sin),
  );

  const badgeArrival = cueWindow(t, 0.4, 3.6, 0.4, 0.4);
  const badgeOpenPlatform = cueWindow(t, 12.6, 17.8, 0.6, 0.6);
  const badgeContrast = cueWindow(t, 18.2, 26.6, 0.6, 0.6);

  return (
    <DocumentaryStage
      scenePrefix="s14"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.62}
      backdrop={
        <>
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/train_arriving.mp4"
            opacity={arrivingOp}
            playbackRate={1.0}
            grade="midnight"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/train_leaving.mp4"
            opacity={leavingOp}
            playbackRate={0.95}
            grade="midnight"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/train_tracks.mp4"
            opacity={tracksOp}
            playbackRate={1.1}
            grade="midnight"
          />
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/night_railway_station.jpg"
            opacity={emptyStationOp}
            scaleFrom={1.07}
            scaleTo={1.0}
            grade="midnight"
            windowSec={[9.8, 27.23]}
          />
        </>
      }
      overlay={
        <>
          <DocumentaryCaptionBadge
            kicker="Metaphor"
            headline="A Railway Station"
            opacity={badgeArrival}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Verse 62 In Motion"
            headline="Remain on the Open Platform"
            opacity={badgeOpenPlatform}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Two Techniques Integrated"
            headline="Do Not Seek the Next Appearance"
            opacity={badgeContrast}
            position="bottom-center"
          />
        </>
      }
    />
  );
};

export default Scene14;
