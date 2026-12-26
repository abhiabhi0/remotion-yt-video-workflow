import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import {
  CameraStage,
  ChiaroscuroBackdrop,
  DiyaLamp,
  GradedPhotoLayer,
  MeditatingSilhouette,
  PhilosophicalTitle,
  SafeVisualStage,
  SandstoneArchFrame,
  useAudioSync,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";
import { CLAMP, COLORS, DEVANAGARI_FONT_FAMILY } from "./constants";

/**
 * SCENE 03 (Scene C) — THE ANCIENT TEACHING (10.10s -> 19.60s, 3 beats)
 * "लेकिन हज़ारों साल पहले विज्ञान भैरव तंत्र में भगवान शिव ने एक ऐसा तरीका बताया था,
 *  जो विचारों से लड़े बिना सीधे मन को 'शून्य' में ले जाता है।"
 */
export const Scene03: React.FC<SceneComponentProps> = ({
  durationInFrames,
  sceneStartSec,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 9);
  const { progressBetween } = useAudioSync(sceneStartSec);

  // Beat C1 (10.10 -> 13.45s): Temple sanctum & Kashmiri birch-bark manuscript
  const msIn = progressBetween(10.55, 11.45, Easing.out(Easing.cubic));
  const msOut = progressBetween(13.25, 14.15, Easing.inOut(Easing.sin));
  const msOpacity = msIn * (1 - msOut);

  // Beat C2 (13.40 -> 16.45s): Respectful symbolic Shiva silhouette under arch
  const shivaIn = progressBetween(13.35, 14.25, Easing.out(Easing.sin));
  const shivaOut = progressBetween(16.65, 17.55, Easing.inOut(Easing.sin));
  const shivaOpacity = shivaIn * (1 - 0.65 * shivaOut);

  // Beat C3 (16.45 -> 19.60s): Arch opens toward a quiet doorway of light ('शून्य')
  const portalOpen = progressBetween(16.45, 19.2, Easing.inOut(Easing.cubic));

  const titleC1 = progressBetween(11.6, 12.3, Easing.out(Easing.cubic)) * (1 - msOut);
  const titleC3 = progressBetween(17.2, 18.0, Easing.out(Easing.cubic));

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      <CameraStage
        durationInFrames={durationInFrames}
        startScale={1.0}
        endScale={1.12}
        origin="50% 44%"
      >
        <ChiaroscuroBackdrop
          lampOpacity={0.38 + 0.14 * portalOpen}
          lampY="40%"
          beamOpacity={0.18}
          darkness={0.76}
        />

        {/* Atmospheric Kashmiri stone Shaiva temple interior */}
        <GradedPhotoLayer
          src="shared/images/temples/shaiva_temple_sanctum.jpg"
          durationInFrames={durationInFrames}
          opacity={0.56 - 0.18 * portalOpen}
          startScale={1.02}
          endScale={1.1}
          brightness={0.62}
        />
      </CameraStage>

      {/* Beat C1: Historic Kashmiri birch-bark manuscript frame (cropped cleanly to center folio) */}
      {msOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 165,
            top: 420,
            width: 680,
            height: 440,
            borderRadius: 16,
            overflow: "hidden",
            border: `1.5px solid ${COLORS.borderGold}`,
            boxShadow: "0 24px 60px rgba(10, 6, 5, 0.88)",
            opacity: msOpacity,
            transform: `translateY(${interpolate(msIn, [0, 1], [24, 0], CLAMP)}px) scale(${interpolate(msOut, [0, 1], [1, 0.96], CLAMP)})`,
            pointerEvents: "none",
          }}
        >
          <Img
            src={staticFile("av-legacy-short-hi/short-hi-01/assets/images/kashmir_birch_bark_ms.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              // Focus on left-center folio so bottom-right repository mark is completely outside crop
              objectPosition: "28% 44%",
              transform: "scale(1.18)",
              filter: "sepia(0.32) contrast(1.06) brightness(0.76)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at center, transparent 42%, rgba(23, 16, 13, 0.72) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 18,
              left: 24,
              right: 24,
              textAlign: "center",
              fontFamily: DEVANAGARI_FONT_FAMILY,
              fontSize: 22,
              fontWeight: 600,
              color: COLORS.parchment,
              textShadow: "0 2px 10px rgba(10, 6, 5, 0.95)",
            }}
          >
            कश्मीरी शैव परंपरा • 112 ध्यान विधियाँ
          </div>
        </div>
      ) : null}

      <SafeVisualStage>
        {/* Layered sandstone temple arch that opens in Beat C3 */}
        <SandstoneArchFrame
          opacity={0.78}
          spread={interpolate(portalOpen, [0, 1], [0, 68], CLAMP)}
        />

        {/* Quiet doorway of warm light opening in Beat C3 */}
        {portalOpen > 0.01 ? (
          <g opacity={portalOpen}>
            <rect
              x={425 - interpolate(portalOpen, [0, 1], [8, 72], CLAMP)}
              y={170}
              width={interpolate(portalOpen, [0, 1], [16, 144], CLAMP)}
              height={540}
              rx={72}
              fill="url(#sanctum-light-door)"
            />
            <defs>
              <linearGradient id="sanctum-light-door" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={COLORS.ivory} stopOpacity={0.05} />
                <stop offset="45%" stopColor={COLORS.amber} stopOpacity={0.44} />
                <stop offset="100%" stopColor={COLORS.espresso} stopOpacity={0.0} />
              </linearGradient>
            </defs>
          </g>
        ) : null}

        {/* Beat C2: Respectful symbolic Shiva-inspired meditation silhouette */}
        <MeditatingSilhouette
          cx={425}
          cy={515}
          scale={1.04}
          variant="shiva"
          opacity={shivaOpacity}
          rimOpacity={0.84}
        />

        {/* Two warm temple oil lamps flanking the sanctum */}
        <DiyaLamp cx={185} cy={785} scale={0.82} opacity={0.85} />
        <DiyaLamp cx={665} cy={785} scale={0.82} opacity={0.85} />
      </SafeVisualStage>

      <PhilosophicalTitle
        text="विज्ञान भैरव तंत्र"
        subtext="भगवान शिव की प्राचीन ध्यान-दृष्टि"
        top={238}
        fontSize={56}
        color={COLORS.ivory}
        opacity={titleC1}
      />

      <PhilosophicalTitle
        text="सीधे 'शून्य' की ओर"
        top={246}
        fontSize={52}
        color={COLORS.gold}
        opacity={titleC3}
      />
    </AbsoluteFill>
  );
};
