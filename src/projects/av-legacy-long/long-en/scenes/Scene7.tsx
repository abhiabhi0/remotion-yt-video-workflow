import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Video } from '@remotion/media';
import { staticFile } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  AtmosphericVideo,
  DocumentaryCaptionBadge,
  VolumetricLightShaft,
} from './CinematicPrimitives';
import { DOC_FONTS } from '../../../../utils/docFonts';
import { PALETTE, clampInterpolate, cueWindow, useBreath, useSceneFade } from './Shared';

/**
 * Scene 7 (129.87s–174.91s): The Cinema Screen Analogy.
 * Real vintage film projector casting shifting footage (mountains, fire, ocean waves)
 * inside a crisp cinema frame, then stripping the images away to expose the unburned,
 * unwetted screen itself as a metaphor for Consciousness.
 */
const Scene7: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 20, 24);
  const breath = useBreath(8);

  // Beat timings mapped cleanly to narration timestamps
  // 0–8.5s: Projector + mountains/city inside screen
  // 8.5–13.0s: Fire ("does not burn")
  // 13.0–16.7s: Ocean ("does not become wet")
  // 16.7–39.2s: Blank illuminated linen screen ("consciousness is like that screen")
  // 39.2–45.04s: Screen dissolves into inquiry ("how do we recognise the screen?")
  const projVisible = clampInterpolate(t, [0.1, 1.0, 21.0, 24.5], [0, 0.88, 0.88, 0]);
  const mountainOp = clampInterpolate(t, [2.0, 3.0, 5.2, 6.2], [0, 1, 1, 0]);
  const cityOp = clampInterpolate(t, [5.4, 6.2, 8.1, 8.8], [0, 1, 1, 0]);
  const fireOp = clampInterpolate(t, [8.4, 9.1, 12.4, 13.2], [0, 1, 1, 0]);
  const oceanOp = clampInterpolate(t, [12.7, 13.4, 16.2, 17.0], [0, 1, 1, 0]);

  const screenPush = clampInterpolate(
    t,
    [17.0, 28.0],
    [1, 1.14],
    Easing.inOut(Easing.sin),
  );
  const auditoriumFade = clampInterpolate(t, [28.0, 40.0], [1, 0.45]);

  // Screen frame coordinates transition cleanly from right-side theatre view to centered wide hold
  const screenX = interpolate(
    clampInterpolate(t, [18.0, 24.0], [0, 1], Easing.inOut(Easing.sin)),
    [0, 1],
    [450, 310],
  );
  const screenW = interpolate(
    clampInterpolate(t, [18.0, 24.0], [0, 1], Easing.inOut(Easing.sin)),
    [0, 1],
    [1310, 1300],
  );

  const badgeScreen = cueWindow(t, 0.4, 3.2, 0.4, 0.4);
  const badgeFire = cueWindow(t, 8.8, 12.8, 0.4, 0.4);
  const badgeOcean = cueWindow(t, 13.1, 16.4, 0.4, 0.4);
  const badgePure = cueWindow(t, 21.5, 29.0, 0.7, 0.7);
  const badgeForgot = cueWindow(t, 38.8, 44.5, 0.6, 0.6);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bgDeep,
        opacity: fadeOpacity,
        overflow: 'hidden',
      }}
    >
      {/* Left Projector Beam Zone */}
      {projVisible > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 295,
            left: 28,
            width: 390,
            height: 360,
            opacity: projVisible,
            borderRadius: '50%',
            overflow: 'hidden',
          }}
        >
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/film_projector.mp4"
            opacity={1}
            playbackRate={0.9}
            grade="temple-amber"
            vignette={0.92}
          />
        </div>
      )}

      {/* Volumetric projection dust cone */}
      <VolumetricLightShaft
        opacity={0.08 + 0.16 * projVisible + 0.05 * breath}
        angleDeg={-4}
        xPercent={44}
        widthPercent={48}
        color={PALETTE.ivory}
      />

      {/* Luminous Cinema Screen Canvas */}
      <div
        style={{
          position: 'absolute',
          left: screenX,
          top: 155,
          width: screenW,
          height: 730,
          borderRadius: 6,
          overflow: 'hidden',
          border: `2px solid rgba(245, 241, 230, ${0.42 + 0.28 * (1 - fireOp)})`,
          boxShadow: `0 0 90px rgba(245, 241, 230, ${0.12 + 0.1 * auditoriumFade})`,
          background:
            'radial-gradient(circle at 50% 48%, rgba(245, 241, 230, 0.24) 0%, rgba(212, 175, 55, 0.10) 55%, rgba(15, 19, 40, 0.92) 100%)',
          transform: `scale(${screenPush.toFixed(4)})`,
          transformOrigin: 'center center',
        }}
      >
        {/* Inside-Screen Projected Imagery — strictly masked so borders never burn or get wet */}
        {mountainOp > 0.01 && (
          <Video
            src={staticFile('av-legacy-long/long-en/assets/video/snowy_mountain_fog.mp4')}
            muted
            loop
            objectFit="cover"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: mountainOp,
              filter: 'contrast(1.06) brightness(0.86)',
            }}
          />
        )}
        {cityOp > 0.01 && (
          <Video
            src={staticFile('av-legacy-long/long-en/assets/video/city_night.mp4')}
            muted
            loop
            objectFit="cover"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: cityOp,
              filter: 'contrast(1.1) brightness(0.88)',
            }}
          />
        )}
        {fireOp > 0.01 && (
          <Video
            src={staticFile('av-legacy-long/long-en/assets/video/bonfire.mp4')}
            muted
            loop
            objectFit="cover"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: fireOp,
              filter: 'contrast(1.14) saturate(1.08)',
            }}
          />
        )}
        {oceanOp > 0.01 && (
          <Video
            src={staticFile('av-legacy-long/long-en/assets/video/ocean_waves.mp4')}
            muted
            loop
            objectFit="cover"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: oceanOp,
              filter: 'contrast(1.08) brightness(0.86)',
            }}
          />
        )}

        {/* Exposed Pure Canvas Label after imagery disappears */}
        {badgePure > 0.01 && (
          <AbsoluteFill
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: badgePure,
            }}
          >
            <div
              style={{
                fontFamily: DOC_FONTS.sans,
                fontSize: 18,
                letterSpacing: '0.26em',
                color: PALETTE.gold,
                textTransform: 'uppercase',
                marginBottom: 14,
              }}
            >
              Shaiva Insight
            </div>
            <div
              style={{
                fontFamily: DOC_FONTS.serif,
                fontSize: 54,
                color: PALETTE.ivory,
                textShadow: '0 4px 22px rgba(0,0,0,0.8)',
              }}
            >
              Consciousness Is the Screen
            </div>
          </AbsoluteFill>
        )}
      </div>

      {/* Editorial Labels */}
      <DocumentaryCaptionBadge
        headline="Imagine a Cinema Screen"
        opacity={badgeScreen}
        position="bottom-center"
      />
      <DocumentaryCaptionBadge
        headline="A Fire Appears — The Screen Does Not Burn"
        opacity={badgeFire}
        position="bottom-center"
      />
      <DocumentaryCaptionBadge
        headline="An Ocean Appears — The Screen Remains Dry"
        opacity={badgeOcean}
        position="bottom-center"
      />
      <DocumentaryCaptionBadge
        kicker="The Question"
        headline="How Do We Recognise the Screen?"
        opacity={badgeForgot}
        position="bottom-center"
      />
    </AbsoluteFill>
  );
};

export default Scene7;
