import React from "react";
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { DEVANAGARI_FONT_FAMILY } from "../../av-legacy-short-hi/short-hi-01/scenes/constants";
import { Act1NoiseAndSlip } from "./Act1NoiseAndSlip";
import { Act2SeverAndCollapse } from "./Act2SeverAndCollapse";
import { Act3SilenceAndGlimpse } from "./Act3SilenceAndGlimpse";
import { Act4HomesAndLoop } from "./Act4HomesAndLoop";
import { SakshiCaptions } from "./SakshiCaptions";
import { easeInOutCubic, prog, sampleEnergy } from "./math";
import { PALETTE } from "./palette";
import type { SakshiTimeline } from "./types";

export interface SakshiFilmProps {
  readonly timeline?: SakshiTimeline;
  readonly audioSrc?: string;
  readonly sfxSrc?: string;
  readonly hasSfx?: boolean;
}

/**
 * « साक्षी · The Inverted Mind »
 *
 * A one-of-one 40.10s architectural/psychological Hindi YouTube Short designed
 * specifically to hijack low-attention-span viewers through stark figure-ground
 * reversals, true 3D perspective physics, an unprecedented sensory-deprivation
 * silence drop, and a seamless Frame-40s -> Frame-0 infinite loop.
 *
 * All timing derives deterministically from WhisperX-aligned audio timestamps.
 * Original voiceover.wav is preserved untouched.
 */
export const SakshiFilm: React.FC<SakshiFilmProps> = ({
  timeline,
  audioSrc = "av-sakshi/short-hi-01/voiceover.wav",
  sfxSrc,
  hasSfx = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  if (!timeline || timeline.chunks.length === 0) {
    throw new Error(
      "Missing public/av-sakshi/short-hi-01/timeline.json for SakshiFilm",
    );
  }

  const energy = sampleEnergy(timeline.energy, t, fps);

  // Seamless overlapping act cross-windows (no dead fade-to-black slides!)
  // Act 1 owns 0.00 -> 15.65 (optical sever blade bridges directly into Act 2)
  // Act 2 owns 15.55 -> 22.90 (alabaster flood bridges directly into Act 3)
  // Act 3 owns 21.85 -> 29.95 (golden zero-line unfolds directly into Act 4)
  // Act 4 owns 29.85 -> 40.10 (Bone-Paper + crack snaps directly into Frame 0!)
  const showAct1 = t < 15.66;
  const showAct2 = t >= 15.54 && t < 22.92;
  const showAct3 = t >= 21.85 && t < 29.98;
  const showAct4 = t >= 29.85;

  const act2Alpha = easeInOutCubic(prog(t, 15.54, 15.68));
  const act3Alpha = easeInOutCubic(prog(t, 21.85, 22.75));
  const act4Alpha = easeInOutCubic(prog(t, 29.85, 30.15));

  const effectiveSfx = sfxSrc ?? timeline.sfxSrc;

  // Determine subtle global paper/film grain intensity (lighter on alabaster, tactile on ink)
  const grainOpacity = t > 22.5 && t < 35.0 ? 0.042 : 0.055;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bonePaper, overflow: "hidden" }}>
      {/* ACT 1: Glass Feed Trap -> Witness Pullback -> Slipping Monoliths -> Attention Siphon */}
      {showAct1 && (
        <AbsoluteFill style={{ zIndex: 1 }}>
          <Act1NoiseAndSlip
            t={t}
            energy={energy}
            fontFamily={DEVANAGARI_FONT_FAMILY}
          />
        </AbsoluteFill>
      )}

      {/* ACT 2: Razor Optical Sever -> 3D Slow-Motion Empire Collapse -> Alabaster Bleed */}
      {showAct2 && (
        <AbsoluteFill style={{ zIndex: 2, opacity: act2Alpha }}>
          <Act2SeverAndCollapse
            t={t}
            energy={energy}
            fontFamily={DEVANAGARI_FONT_FAMILY}
          />
        </AbsoluteFill>
      )}

      {/* ACT 3: Moonstone Alabaster Silence Reset -> Ghost Noise Sheets Lifting Off */}
      {showAct3 && (
        <AbsoluteFill style={{ zIndex: 3, opacity: act3Alpha }}>
          <Act3SilenceAndGlimpse
            t={t}
            energy={energy}
            fontFamily={DEVANAGARI_FONT_FAMILY}
          />
        </AbsoluteFill>
      )}

      {/* ACT 4: Unfolding Sanctuary Home -> 12 Nested Blueprint Houses -> Inward Slingshot Loop */}
      {showAct4 && (
        <AbsoluteFill style={{ zIndex: 4, opacity: act4Alpha }}>
          <Act4HomesAndLoop
            t={t}
            energy={energy}
            fontFamily={DEVANAGARI_FONT_FAMILY}
          />
        </AbsoluteFill>
      )}

      {/* Subtle architectural tactile paper/35mm grain (deterministic SVG noise, zero strobe) */}
      <svg
        width="1080"
        height="1920"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: grainOpacity,
          mixBlendMode: "overlay",
          zIndex: 30,
        }}
      >
        <filter id="sakshi-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves={2}
            seed={108}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1080" height="1920" filter="url(#sakshi-paper-grain)" />
      </svg>

      {/* Subtle edge framing vignette (protects top/bottom caption legibility) */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: 31,
          background:
            t > 22.4 && t < 35.0
              ? "radial-gradient(ellipse 84% 72% at 48% 44%, rgba(246,241,231,0) 64%, rgba(168,154,132,0.18) 100%)"
              : "radial-gradient(ellipse 84% 74% at 48% 44%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.28) 100%)",
        }}
      />

      {/* Semantic Kinetic Devanagari Captions */}
      <SakshiCaptions
        chunks={timeline.chunks}
        t={t}
        fontFamily={DEVANAGARI_FONT_FAMILY}
      />

      {/* Preserved authoritative voiceover — NEVER modified */}
      {audioSrc ? <Audio src={staticFile(audioSrc)} volume={1} /> : null}

      {/* Ultra-subtle frame-locked psychoacoustic foley stem (silent during Mauna!) */}
      {hasSfx && effectiveSfx ? (
        <Audio src={staticFile(effectiveSfx)} volume={0.58} />
      ) : null}
    </AbsoluteFill>
  );
};
