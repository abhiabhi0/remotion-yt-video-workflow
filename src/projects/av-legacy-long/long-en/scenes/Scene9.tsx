import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  AtmosphericVideo,
  CinematicImage,
  DocumentaryCaptionBadge,
} from './CinematicPrimitives';
import {
  CANVAS,
  DocumentaryStage,
  PALETTE,
  clampInterpolate,
  cueWindow,
  useBreath,
  useSceneFade,
} from './Shared';

/**
 * Scene 9 (212.18s–241.35s): Clouds and Endless Sky.
 * Shifts visual figure-ground perception from passing clouds onto the unobstructed sky.
 */
const Scene9: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 20, 24);
  const breath = useBreath(8);

  const cloudVidOp = clampInterpolate(t, [0, 1.2, 20.0, 23.0], [0, 0.9, 0.85, 0]);
  const haloSkyOp = clampInterpolate(t, [11.2, 14.0, 22.0, 24.5], [0, 0.55, 0.55, 0]);
  const expanseOp = clampInterpolate(t, [20.5, 23.5, 29.17], [0, 0.82, 0.82]);

  // Attention reticle marks shifting focus away from clouds onto sky gap (+11.4s)
  const reticleOp = clampInterpolate(t, [11.4, 13.0, 21.0, 23.0], [0, 0.92, 0.92, 0]);
  const reticleExpand = clampInterpolate(t, [11.4, 19.5], [90, 260], Easing.out(Easing.cubic));

  const cloudsCaption = cueWindow(t, 0.6, 10.6, 0.6, 0.6);
  const skyCaption = cueWindow(t, 11.6, 20.4, 0.6, 0.6);
  const alwaysCaption = cueWindow(t, 21.0, 28.6, 0.6, 0.6);

  return (
    <DocumentaryStage
      scenePrefix="s9"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.75}
      backdrop={
        <>
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/sky_clouds.mp4"
            opacity={cloudVidOp}
            playbackRate={0.75}
            grade="midnight"
          />
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/moon_halo_clouds.jpg"
            opacity={haloSkyOp}
            scaleFrom={1.04}
            scaleTo={1.12}
            grade="silver-moon"
            mixBlendMode="screen"
            windowSec={[11.2, 24.5]}
          />
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/himalayas_misty_lake.jpg"
            opacity={expanseOp}
            scaleFrom={1.08}
            scaleTo={1.01}
            grade="midnight"
            windowSec={[20.5, 29.2]}
          />
        </>
      }
      overlay={
        <>
          <DocumentaryCaptionBadge
            kicker="Visual Metaphor"
            headline="Thoughts Are Passing Clouds"
            opacity={cloudsCaption}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Shift of Attention"
            headline="Notice the Sky Between Them"
            opacity={skyCaption}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Recognition"
            headline="The Sky Was Always There"
            opacity={alwaysCaption}
            position="bottom-center"
          />
        </>
      }
    >
      {reticleOp > 0.01 && (
        <g opacity={reticleOp} transform={`translate(${CANVAS.centerX}, ${CANVAS.centerY})`}>
          <circle
            r={reticleExpand + 12 * breath}
            fill="rgba(212, 175, 55, 0.06)"
            stroke={PALETTE.goldSoft}
            strokeWidth={1.6}
          />
          <circle
            r={reticleExpand * 0.56}
            fill="none"
            stroke={PALETTE.ivory}
            strokeWidth={1.1}
            strokeDasharray="6 10"
            opacity={0.72}
          />
        </g>
      )}
    </DocumentaryStage>
  );
};

export default Scene9;
