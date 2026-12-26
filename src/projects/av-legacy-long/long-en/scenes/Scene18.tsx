import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  AtmosphericVideo,
  CinematicImage,
  DocumentaryCaptionBadge,
  VolumetricLightShaft,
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
 * Scene 18 (578.28s–596.84s): Śūnya — The Open Interval.
 * Replaces bleak conceptions of "the void" with expansive, luminous unobstructed openness.
 */
const Scene18: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 20, 24);
  const breath = useBreath(8);

  const valleyOp = clampInterpolate(t, [0.4, 2.8, 12.5, 16.0], [0.2, 0.85, 0.72, 0.35]);
  const moonHaloOp = clampInterpolate(t, [10.0, 13.5, 18.56], [0, 0.55, 0.45]);
  const ringExpand = clampInterpolate(t, [0.5, 16.0], [110, 440], Easing.out(Easing.cubic));

  const badgeSunya = cueWindow(t, 0.4, 7.8, 0.6, 0.6);
  const badgeOpen = cueWindow(t, 8.2, 17.8, 0.7, 0.7);

  return (
    <DocumentaryStage
      scenePrefix="s18"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.8}
      backdrop={
        <>
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/himalayas_misty_lake.jpg"
            opacity={valleyOp}
            scaleFrom={1.12}
            scaleTo={1.0}
            grade="midnight"
            windowSec={[0, 16]}
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/dark_smoke.mp4"
            opacity={0.35 * (1 - clampInterpolate(t, [3, 12], [0, 0.75]))}
            playbackRate={0.6}
            grade="silver-moon"
            mixBlendMode="screen"
          />
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/moon_halo_clouds.jpg"
            opacity={moonHaloOp}
            scaleFrom={1.05}
            scaleTo={1.0}
            grade="silver-moon"
            mixBlendMode="screen"
          />
          <VolumetricLightShaft
            opacity={0.22 + 0.1 * breath}
            angleDeg={0}
            xPercent={50}
            widthPercent={52}
            color={PALETTE.ivory}
          />
        </>
      }
      overlay={
        <>
          <DocumentaryCaptionBadge
            kicker="शून्य · Śūnya"
            headline="Not Nothingness — Radiant Openness"
            opacity={badgeSunya}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Unoccupied Space"
            headline="An Opening Into Consciousness Itself"
            opacity={badgeOpen}
            position="bottom-center"
          />
        </>
      }
    >
      <circle
        cx={CANVAS.centerX}
        cy={CANVAS.centerY}
        r={ringExpand + 18 * breath}
        fill="none"
        stroke={PALETTE.goldSoft}
        strokeWidth={1.3}
        opacity={0.48}
      />
      <circle
        cx={CANVAS.centerX}
        cy={CANVAS.centerY}
        r={ringExpand * 0.55}
        fill="none"
        stroke={PALETTE.ivory}
        strokeWidth={1.0}
        strokeDasharray="6 10"
        opacity={0.32}
      />
    </DocumentaryStage>
  );
};

export default Scene18;
