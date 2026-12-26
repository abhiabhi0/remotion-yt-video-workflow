import React from 'react';
import { Easing, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SceneComponentProps } from '../LongComposition';
import {
  AtmosphericVideo,
  CinematicImage,
  DocumentaryCaptionBadge,
  ScripturePlate,
  VolumetricLightShaft,
} from './CinematicPrimitives';
import {
  DocumentaryStage,
  PALETTE,
  clampInterpolate,
  cueWindow,
  useSceneFade,
} from './Shared';

/**
 * Scene 4 (45.18s–71.84s): Vijñāna Bhairava Tantra & Shiva.
 * Features bespoke Kashmiri Shaiva sanctum artwork, Martand stone ruins, and genuine birch-bark manuscript.
 */
const Scene4: React.FC<SceneComponentProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const fadeOpacity = useSceneFade(durationInFrames, 20, 24);

  // Beat 4A (0.0–7.5s): Ancient stone temple sanctum + volumetric light beam
  const sanctumOp = clampInterpolate(t, [0, 1.2, 6.8, 8.4], [0, 0.96, 0.96, 0]);
  // Beat 4B (7.2–14.8s): Martand architectural stone doorway
  const martandOp = clampInterpolate(t, [6.8, 8.2, 13.8, 15.2], [0, 0.86, 0.86, 0]);
  // Beat 4C (14.5–21.8s): Birch-bark MS + sanctuary diya flame + Verses 61 & 62
  const msOp = clampInterpolate(t, [14.2, 15.6, 20.6, 22.0], [0, 0.78, 0.78, 0]);
  const lampOp = clampInterpolate(t, [14.2, 15.6, 23.0, 25.5], [0, 0.36, 0.32, 0]);
  // Beat 4D (21.6–26.66s): Turn toward restless human mind
  const cityPrepOp = clampInterpolate(t, [21.6, 23.6, 26.66], [0, 0.65, 0.78]);

  const sanctumPlate = cueWindow(t, 0.6, 6.8, 0.7, 0.6);
  const doorwayBadge = cueWindow(t, 7.6, 13.8, 0.7, 0.6);
  const verseBadge = cueWindow(t, 14.8, 21.0, 0.7, 0.6);
  const mindTurnBadge = cueWindow(t, 21.8, 26.3, 0.6, 0.5);

  return (
    <DocumentaryStage
      scenePrefix="s4"
      fadeOpacity={fadeOpacity}
      bgGlowOpacity={0.75}
      backdrop={
        <>
          <CinematicImage
            src="shared/images/temples/shaiva_temple_sanctum.jpg"
            opacity={sanctumOp}
            scaleFrom={1.01}
            scaleTo={1.09}
            grade="temple-amber"
            windowSec={[0, 8.4]}
          />
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/martand_temple_kashmir.jpg"
            opacity={martandOp}
            scaleFrom={1.03}
            scaleTo={1.09}
            panX={[-24, 24]}
            grade="midnight"
            windowSec={[6.8, 15.2]}
          />
          <CinematicImage
            src="av-legacy-long/long-en/assets/images/kashmir_birch_bark_ms.jpg"
            opacity={msOp}
            scaleFrom={1.12}
            scaleTo={1.18}
            panX={[-15, 20]}
            panY={[-12, -12]}
            objectPosition="45% 42%"
            grade="temple-amber"
            windowSec={[14.2, 22]}
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/candle_flame.mp4"
            opacity={lampOp}
            playbackRate={0.7}
            grade="temple-amber"
            mixBlendMode="screen"
          />
          <AtmosphericVideo
            src="av-legacy-long/long-en/assets/video/city_night.mp4"
            opacity={cityPrepOp}
            playbackRate={0.85}
            grade="midnight"
            windowSec={[21.6, 26.66]}
          />
          <VolumetricLightShaft
            opacity={clampInterpolate(t, [0.5, 4, 15, 22], [0.22, 0.34, 0.25, 0.08], Easing.inOut(Easing.sin))}
            angleDeg={-24}
            xPercent={48}
            widthPercent={38}
            color={PALETTE.goldSoft}
          />
        </>
      }
      defs={
        <radialGradient id="s4-tri-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={PALETTE.goldSoft} stopOpacity={0.5} />
          <stop offset="100%" stopColor={PALETTE.bgDeep} stopOpacity={0} />
        </radialGradient>
      }
      overlay={
        <>
          <ScripturePlate
            reference="Kashmiri Shaiva Tradition"
            devanagari="विज्ञान भैरव तन्त्र"
            transliteration="Vijñāna Bhairava Tantra"
            translation="One hundred and twelve doorways into boundless awareness."
            opacity={sanctumPlate}
            align="bottom"
            maxWidth={920}
          />
          <DocumentaryCaptionBadge
            kicker="The Gateway"
            headline="A Doorway to the Recognition of Your True Nature"
            opacity={doorwayBadge}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="Sacred Dialogue of Śiva & Devī"
            headline="Verses 61 & 62 — Two Techniques for Discovering the Interval"
            opacity={verseBadge}
            position="bottom-center"
          />
          <DocumentaryCaptionBadge
            kicker="First Step"
            headline="Understanding Our Own Mind"
            opacity={mindTurnBadge}
            position="bottom-center"
          />
        </>
      }
    >
      {/* Respectful geometric crescent / sacred threshold symbol */}
      {msOp > 0.05 && (
        <g transform="translate(960, 290)" opacity={msOp * 0.72}>
          <circle r={118} fill="url(#s4-tri-glow)" />
          <circle
            r={82}
            fill="none"
            stroke={PALETTE.gold}
            strokeWidth={1.4}
            strokeDasharray="5 7"
          />
          <path
            d="M -32 -8 C -16 14 16 14 32 -8 C 18 4 -18 4 -32 -8 Z"
            fill={PALETTE.ivory}
            opacity={0.92}
          />
          <circle cy={-26} r={5} fill={PALETTE.saffron} />
        </g>
      )}
    </DocumentaryStage>
  );
};

export default Scene4;
