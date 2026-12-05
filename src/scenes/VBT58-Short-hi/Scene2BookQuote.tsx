import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, DEVANAGARI_FONT } from "../../lib/fonts";

type Scene2BookQuoteProps = {
  readonly bookTitle: string;
  readonly quoteText: string;
};

const LOTUS_ANGLES = [-52, -26, 0, 26, 52];

/**
 * Scene 2 (Book Quote): Ornate dark-parchment card displaying bookTitle and
 * Sanskrit quoteText with an animated #FF9933 brush-highlighter sweep.
 */
export const Scene2BookQuote: React.FC<Scene2BookQuoteProps> = ({
  bookTitle,
  quoteText,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const cardEntrance = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });
  const cardScale = interpolate(cardEntrance, [0, 1], [0.92, 1]);
  const floatY = Math.sin(frame * 0.05) * 6;

  // Split Sanskrit quote cleanly at space into 2 balanced lines
  const words = quoteText.trim().split(/\s+/);
  const splitIdx = Math.ceil(words.length / 2);
  const line1 = words.slice(0, splitIdx).join(" ");
  const line2 = words.slice(splitIdx).join(" ");

  // Animated #FF9933 brush-highlighter sweep across both lines
  const sweep1 = interpolate(
    frame,
    [Math.round(durationInFrames * 0.25), Math.round(durationInFrames * 0.55)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const sweep2 = interpolate(
    frame,
    [Math.round(durationInFrames * 0.52), Math.round(durationInFrames * 0.85)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      {/* Ornate SVG dark-parchment backdrop & lotus */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <radialGradient id="s2-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.saffron} stopOpacity="0.22" />
            <stop offset="55%" stopColor={COLORS.gold} stopOpacity="0.08" />
            <stop offset="100%" stopColor={COLORS.bg} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="s2-parchment" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#231E34" />
            <stop offset="50%" stopColor="#191628" />
            <stop offset="100%" stopColor="#141120" />
          </linearGradient>
        </defs>

        {/* Radiant backdrop aura */}
        <circle cx={540} cy={800} r={430} fill="url(#s2-aura)" />

        {/* Subtle geometric lotus petals supporting the manuscript card */}
        <g transform={`translate(540, 1110) translate(0, ${floatY * 0.5})`}>
          {LOTUS_ANGLES.map((deg, idx) => (
            <path
              key={`lotus-${idx}`}
              d="M 0,0 C 32,-56 32,-112 0,-148 C -32,-112 -32,-56 0,0 Z"
              fill="rgba(212, 175, 55, 0.08)"
              stroke={COLORS.gold}
              strokeOpacity={0.55}
              strokeWidth={1.6}
              transform={`rotate(${deg})`}
            />
          ))}
          <ellipse
            cx={0}
            cy={10}
            rx={180}
            ry={14}
            fill="none"
            stroke={COLORS.saffron}
            strokeOpacity={0.45}
            strokeWidth={1.5}
          />
        </g>

        {/* Ornate dark-parchment card frame */}
        <g
          transform={`translate(540, ${790 + floatY}) scale(${cardScale}) translate(-540, -790)`}
        >
          {/* Outer card shadow + fill */}
          <rect
            x={96}
            y={525}
            width={888}
            height={530}
            rx={28}
            fill="url(#s2-parchment)"
            stroke={COLORS.gold}
            strokeWidth={2.5}
          />
          {/* Inner filigree border */}
          <rect
            x={116}
            y={545}
            width={848}
            height={490}
            rx={20}
            fill="none"
            stroke={COLORS.gold}
            strokeOpacity={0.45}
            strokeWidth={1.4}
            strokeDasharray="10 6"
          />

          {/* Four ornate gold corner brackets */}
          {[
            { tx: 116, ty: 545, sx: 1, sy: 1 },
            { tx: 964, ty: 545, sx: -1, sy: 1 },
            { tx: 116, ty: 1035, sx: 1, sy: -1 },
            { tx: 964, ty: 1035, sx: -1, sy: -1 },
          ].map((c, idx) => (
            <g
              key={`corner-${idx}`}
              transform={`translate(${c.tx}, ${c.ty}) scale(${c.sx}, ${c.sy})`}
            >
              <path
                d="M 8,48 L 8,8 L 48,8 M 18,32 L 18,18 L 32,18"
                fill="none"
                stroke={COLORS.saffron}
                strokeWidth={2.5}
                strokeLinecap="round"
              />
              <circle cx={18} cy={18} r={3.5} fill={COLORS.gold} />
            </g>
          ))}

          {/* Top sacred crest medallion */}
          <g transform="translate(540, 525)">
            <circle
              cx={0}
              cy={0}
              r={26}
              fill="#191628"
              stroke={COLORS.gold}
              strokeWidth={2}
            />
            <polygon points="0,-13 13,0 0,13 -13,0" fill={COLORS.saffron} />
            <circle cx={0} cy={0} r={4} fill={COLORS.cream} />
          </g>
        </g>
      </svg>

      {/* Card Typography & Brush Highlighter Sweep */}
      <div
        style={{
          position: "absolute",
          top: 525 + floatY,
          left: 126,
          width: 828,
          height: 530,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "48px 44px",
          boxSizing: "border-box",
          scale: `${cardScale}`,
        }}
      >
        {/* Book Title Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 26,
          }}
        >
          <div
            style={{
              width: 56,
              height: 1.5,
              background:
                "linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.85))",
            }}
          />
          <span
            style={{
              fontFamily: DEVANAGARI_FONT,
              fontWeight: 600,
              fontSize: 30,
              color: COLORS.gold,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {bookTitle}
          </span>
          <div
            style={{
              width: 56,
              height: 1.5,
              background:
                "linear-gradient(270deg, transparent, rgba(212, 175, 55, 0.85))",
            }}
          />
        </div>

        {/* Sanskrit Shloka Lines with Animated #FF9933 Brush-Highlighter Sweep */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          {[
            { text: line1, progress: sweep1 },
            { text: line2, progress: sweep2 },
          ].map((row, idx) => (
            <div
              key={`shloka-${idx}`}
              style={{
                position: "relative",
                display: "inline-block",
                padding: "8px 22px",
              }}
            >
              {/* Animated organic brush-stroke highlighter behind text */}
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 600 84"
                preserveAspectRatio="none"
                style={{
                  position: "absolute",
                  inset: 0,
                  overflow: "visible",
                  pointerEvents: "none",
                }}
              >
                <defs>
                  <clipPath id={`s2-brush-clip-${idx}`}>
                    <rect
                      x={0}
                      y={0}
                      width={600 * row.progress}
                      height={84}
                    />
                  </clipPath>
                </defs>
                <path
                  d="M 10,20 Q 160,12 310,17 T 588,15 L 594,66 Q 430,72 280,67 T 6,69 Z"
                  fill={COLORS.saffron}
                  fillOpacity={0.34}
                  clipPath={`url(#s2-brush-clip-${idx})`}
                />
                <path
                  d="M 14,66 Q 210,72 410,66 T 586,68"
                  fill="none"
                  stroke={COLORS.saffron}
                  strokeOpacity={0.85}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  clipPath={`url(#s2-brush-clip-${idx})`}
                />
              </svg>

              <span
                style={{
                  position: "relative",
                  fontFamily: DEVANAGARI_FONT,
                  fontWeight: 800,
                  fontSize: 48,
                  lineHeight: 1.38,
                  color: COLORS.cream,
                  textShadow: "0 4px 14px rgba(0, 0, 0, 0.7)",
                }}
              >
                {row.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
