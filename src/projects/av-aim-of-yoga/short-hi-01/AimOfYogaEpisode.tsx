import React from "react";
import { AbsoluteFill, Html5Audio, staticFile } from "remotion";
import { AimOfYogaCaptions } from "./AimOfYogaCaptions";
import { AimOfYogaScene3D } from "./AimOfYogaScene3D";
import { AIM_AUDIO_SRC, PALETTE } from "./math";
import type { AimOfYogaCaptionPlan, QualityProfile } from "./types";

export interface AimOfYogaEpisodeProps {
  readonly captionPlan: AimOfYogaCaptionPlan;
  readonly audioSrc?: string;
  readonly quality?: QualityProfile;
}

/**
 * Isolated AV-YT-Short-hi episode: aim-of-yoga-hi (1080x1920, 30 fps).
 * Full 1,742-frame (58.050438 s) continuous procedural 3D composition.
 *
 * One continuous unity-gain <Html5Audio> track stays mounted at the root
 * outside the 3D scene so frame seeking never interrupts narration.
 * Zero stock footage, zero AI images, zero BGM/SFX added yet.
 */
export const AimOfYogaEpisode: React.FC<AimOfYogaEpisodeProps> = ({
  captionPlan,
  audioSrc = AIM_AUDIO_SRC,
  quality = "preview",
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.indigoVoid,
        overflow: "hidden",
      }}
    >
      {/* Continuous root-level narration track — cleaned source WAV, unity gain */}
      <Html5Audio
        src={staticFile(audioSrc)}
        volume={1}
        useWebAudioApi
        pauseWhenBuffering={false}
        acceptableTimeShiftInSeconds={0.4}
      />

      {/* Single persistent WebGL2 procedural generative art world */}
      <AimOfYogaScene3D quality={quality} />

      {/* Whisper-subtle optical edge frame for portrait cinema polish */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 84% 72% at 50% 42%, rgba(6,9,20,0) 58%, rgba(6,9,20,0.42) 100%)",
        }}
      />

      {/* Restrained Devanagari caption rail */}
      <AimOfYogaCaptions plan={captionPlan} />
    </AbsoluteFill>
  );
};
