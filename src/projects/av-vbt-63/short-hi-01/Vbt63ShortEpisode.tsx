import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { SHRINE_PALETTE, VBT63_SHORT_AUDIO_SRC } from "./constants";
import { ShrineScene3D } from "./ShrineScene3D";
import { LotusFilm } from "./LotusFilm";
import { Vbt63ShortCaptions } from "./Vbt63ShortCaptions";
import type { Vbt63ShortTimeline } from "./timelineTypes";

export interface Vbt63ShortEpisodeProps {
  readonly artwork?: "shrine" | "lotus";
  readonly timeline?: Vbt63ShortTimeline;
  readonly audioSrc?: string;
}

/**
 * Vijñāna Bhairava Tantra contemplation Hindi Short.
 * Combines tactile 3D relief, GLSL harmonic shaders, optical cinema vignette,
 * and preserved voice-only narration (vbt63ShortOut.mp3).
 */
export const Vbt63ShortEpisode: React.FC<Vbt63ShortEpisodeProps> = ({
  artwork = "lotus",
  timeline,
  audioSrc = VBT63_SHORT_AUDIO_SRC,
}) => {
  if (!timeline || timeline.chunks.length === 0) {
    throw new Error(
      "Missing public/av-vbt-63/short-hi-01/timeline.json for Vbt63Short",
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: SHRINE_PALETTE.indigoVoid }}>
      {artwork === "lotus" ? <LotusFilm /> : <ShrineScene3D />}

      {/* Optical cinema vignette & subtle dark lower scrim beneath captions */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: 18,
          background: [
            "radial-gradient(ellipse 76% 64% at 50% 44%, rgba(9, 11, 20, 0) 52%, rgba(5, 7, 13, 0.54) 100%)",
            "linear-gradient(180deg, rgba(5,7,13,0.18) 0%, rgba(5,7,13,0) 14%, rgba(5,7,13,0) 64%, rgba(5,7,13,0.48) 100%)",
          ].join(", "),
        }}
      />

      {/* Subtle fine stone/35mm texture grain (static deterministic SVG filter, zero strobe) */}
      <svg
        width="1080"
        height="1920"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.032,
          mixBlendMode: "overlay",
          zIndex: 20,
        }}
      >
        <filter id="vbt63-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.72"
            numOctaves={2}
            seed={63}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1080" height="1920" filter="url(#vbt63-film-grain)" />
      </svg>

      <Vbt63ShortCaptions chunks={timeline.chunks} lotus={artwork === "lotus"} />
      {audioSrc ? <Audio src={staticFile(audioSrc)} volume={1} /> : null}
    </AbsoluteFill>
  );
};
