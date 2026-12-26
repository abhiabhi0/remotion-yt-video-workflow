import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import {
  AtmosphericVideoLayer,
  CameraStage,
  ChiaroscuroBackdrop,
  MeditatingSilhouette,
  PhilosophicalTitle,
  SafeVisualStage,
  SandstoneArchFrame,
  ThoughtRibbon,
  useAudioSync,
  useSceneEnvelope,
} from "./Shared";
import type { SceneComponentProps } from "./Shared";
import { CLAMP, COLORS } from "./constants";

/**
 * SCENE 10 (Scene J) — THE ETERNAL WITNESS (73.30s -> 78.75s)
 * "आप विचारों के कैदी नहीं, बल्कि उनके पीछे छिपे शाश्वत साक्षी बन जाते हैं।"
 */
export const Scene10: React.FC<SceneComponentProps> = ({
  durationInFrames,
  sceneStartSec,
}) => {
  const envelope = useSceneEnvelope(durationInFrames, 8, 10);
  const { timeSec, progressBetween } = useAudioSync(sceneStartSec);

  const flow = progressBetween(73.3, 78.7, Easing.linear);
  const titleIn = progressBetween(76.1, 77.1, Easing.out(Easing.cubic));

  const bgShift = interpolate(flow, [0, 1], [-22, 22], CLAMP);
  const fgShift = interpolate(flow, [0, 1], [-180, 220], CLAMP);

  return (
    <AbsoluteFill style={{ opacity: envelope }}>
      {/* BACKGROUND PLANE (0.25x parallax) */}
      <CameraStage
        durationInFrames={durationInFrames}
        startScale={1.0}
        endScale={1.04}
        startX={-12}
        endX={12}
        origin="50% 48%"
      >
        <ChiaroscuroBackdrop
          lampOpacity={0.3}
          lampY="46%"
          beamOpacity={0.12}
          darkness={0.82}
        />
        <AtmosphericVideoLayer
          src="av-legacy-short-hi/short-hi-01/assets/video/dark_smoke.mp4"
          opacity={0.12}
          scale={1.08}
        />
      </CameraStage>

      {/* BACKGROUND + MIDGROUND SVG STAGE */}
      <SafeVisualStage>
        <g transform={`translate(${bgShift * 0.4}, 0)`} opacity={0.42}>
          <SandstoneArchFrame opacity={0.55} spread={48} />
          {/* Distant subtle background thoughts */}
          <ThoughtRibbon
            d={`M ${60 + bgShift} 310 C 260 270, 540 340, ${790 + bgShift} 295`}
            strokeWidth={1.6}
            color={COLORS.sandstone}
            glowColor={COLORS.copper}
            opacity={0.4}
          />
          <ThoughtRibbon
            d={`M ${80 - bgShift} 640 C 310 610, 560 665, ${770 - bgShift} 625`}
            strokeWidth={1.4}
            color={COLORS.copper}
            glowColor={COLORS.copper}
            opacity={0.35}
          />
        </g>

        {/* MIDGROUND (steady, unchanging witnessing presence) */}
        <MeditatingSilhouette
          cx={425}
          cy={525}
          scale={1.06}
          variant="seeker"
          rimOpacity={0.88}
        />
      </SafeVisualStage>

      {/* FOREGROUND PLANE (1.25x speed, softly defocused translucent ribbons passing by) */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 180,
          width: 850,
          height: 920,
          overflow: "hidden",
          filter: "blur(2.4px)",
          opacity: 0.42,
          pointerEvents: "none",
        }}
      >
        <svg width={850} height={920} viewBox="0 0 850 920">
          <g transform={`translate(${fgShift}, 0)`}>
            <ThoughtRibbon
              d={`M -160 ${360 + Math.sin(timeSec * 1.4) * 16} C 80 315, 290 395, 510 345`}
              strokeWidth={4.5}
              color={COLORS.amber}
              glowColor={COLORS.copper}
              opacity={0.7}
            />
          </g>
          <g transform={`translate(${-fgShift * 0.85}, 0)`}>
            <ThoughtRibbon
              d={`M 340 ${690 - Math.cos(timeSec * 1.2) * 14} C 560 650, 760 720, 1020 675`}
              strokeWidth={4}
              color={COLORS.copper}
              glowColor={COLORS.copper}
              opacity={0.62}
            />
          </g>
        </svg>
      </div>

      <PhilosophicalTitle
        text="शाश्वत साक्षी"
        subtext="विचारों से परे अचल दृष्टा"
        top={238}
        fontSize={62}
        color={COLORS.ivory}
        opacity={titleIn}
        translateY={interpolate(titleIn, [0, 1], [12, 0], CLAMP)}
      />
    </AbsoluteFill>
  );
};
