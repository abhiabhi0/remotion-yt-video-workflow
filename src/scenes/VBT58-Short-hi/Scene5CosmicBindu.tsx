import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../lib/fonts";

const SACRED_PETALS = Array.from({ length: 12 }, (_, i) => i * 30);

/**
 * Scene 5 (Metaphor - Cosmic Bindu): Single luminous #FF9933 drop descending
 * into a pulsing #D4AF37 cosmic bindu point framed by sacred geometry.
 */
export const Scene5CosmicBindu: React.FC = () => {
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

  const mergeFrame = Math.round(durationInFrames * 0.56);

  // Drop descends smoothly from top to center bindu
  const dropProgress = interpolate(frame, [6, mergeFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dropY = interpolate(dropProgress, [0, 1], [-360, 0]);
  const dropOpacity = interpolate(
    frame,
    [4, 14, mergeFrame - 6, mergeFrame + 4],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Bindu merges & pulses strongly after drop lands
  const mergeSpring = spring({
    frame: Math.max(0, frame - mergeFrame),
    fps,
    config: { damping: 12, stiffness: 110, mass: 0.9 },
  });

  const gentleBreath = 1 + 0.08 * Math.sin(frame * 0.14);
  const binduRadius =
    (14 + mergeSpring * 14) * gentleBreath;

  const geometryRotation = interpolate(frame, [0, durationInFrames], [0, 28]);
  const shockwaveR = interpolate(
    frame,
    [mergeFrame, durationInFrames],
    [20, 390],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const shockwaveOpacity = interpolate(
    frame,
    [mergeFrame, mergeFrame + 10, durationInFrames],
    [0, 0.75, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ width: "100%", height: "100%" }}
      >
        <defs>
          <radialGradient id="s5-bindu-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.cream} stopOpacity="0.95" />
            <stop offset="25%" stopColor={COLORS.gold} stopOpacity="0.7" />
            <stop offset="60%" stopColor={COLORS.saffron} stopOpacity="0.22" />
            <stop offset="100%" stopColor={COLORS.bg} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="s5-drop-trail" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={COLORS.saffron} stopOpacity="0" />
            <stop offset="100%" stopColor={COLORS.saffron} stopOpacity="0.85" />
          </linearGradient>
        </defs>

        <g transform="translate(540, 845)">
          {/* Ambient glow expanding when drop merges */}
          <circle
            cx={0}
            cy={0}
            r={220 + mergeSpring * 150}
            fill="url(#s5-bindu-glow)"
            opacity={0.4 + mergeSpring * 0.4}
          />

          {/* Sacred geometry frame around the cosmic bindu */}
          <g
            transform={`rotate(${geometryRotation}) scale(${0.92 + mergeSpring * 0.08})`}
          >
            <circle
              cx={0}
              cy={0}
              r={295}
              fill="none"
              stroke={COLORS.gold}
              strokeOpacity={0.35 + mergeSpring * 0.35}
              strokeWidth={1.8}
              strokeDasharray="6 8"
            />
            <circle
              cx={0}
              cy={0}
              r={245}
              fill="none"
              stroke={COLORS.gold}
              strokeOpacity={0.55 + mergeSpring * 0.3}
              strokeWidth={2}
            />

            {/* Two rotated squares forming an 8-point sacred star */}
            <rect
              x={-172}
              y={-172}
              width={344}
              height={344}
              fill="none"
              stroke={COLORS.gold}
              strokeOpacity={0.4 + mergeSpring * 0.3}
              strokeWidth={1.6}
            />
            <rect
              x={-172}
              y={-172}
              width={344}
              height={344}
              fill="none"
              stroke={COLORS.gold}
              strokeOpacity={0.4 + mergeSpring * 0.3}
              strokeWidth={1.6}
              transform="rotate(45)"
            />

            {/* Upward & downward Shiva-Shakti triangles */}
            <polygon
              points="0,-195 169,98 -169,98"
              fill="none"
              stroke={COLORS.saffron}
              strokeOpacity={0.45 + mergeSpring * 0.4}
              strokeWidth={2}
            />
            <polygon
              points="0,195 169,-98 -169,-98"
              fill="none"
              stroke={COLORS.gold}
              strokeOpacity={0.55 + mergeSpring * 0.35}
              strokeWidth={2}
            />

            {/* 12 geometric petals */}
            {SACRED_PETALS.map((deg) => (
              <path
                key={`spetal-${deg}`}
                d="M 0,-245 C 18,-212 18,-180 0,-152 C -18,-180 -18,-212 0,-245 Z"
                fill="none"
                stroke={COLORS.gold}
                strokeOpacity={0.35 + mergeSpring * 0.25}
                strokeWidth={1.4}
                transform={`rotate(${deg})`}
              />
            ))}
          </g>

          {/* Expanding shockwave ring upon merge */}
          <circle
            cx={0}
            cy={0}
            r={shockwaveR}
            fill="none"
            stroke={COLORS.saffron}
            strokeWidth={2.5}
            opacity={shockwaveOpacity}
          />
          <circle
            cx={0}
            cy={0}
            r={shockwaveR * 0.72}
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={1.8}
            opacity={shockwaveOpacity * 0.8}
          />

          {/* Descending luminous #FF9933 drop */}
          <g transform={`translate(0, ${dropY})`} opacity={dropOpacity}>
            <line
              x1={0}
              y1={-120}
              x2={0}
              y2={-22}
              stroke="url(#s5-drop-trail)"
              strokeWidth={4}
              strokeLinecap="round"
            />
            <path
              d="M 0,-36 C 14,-10 20,4 20,16 C 20,28 11,36 0,36 C -11,36 -20,28 -20,16 C -20,4 -14,-10 0,-36 Z"
              fill={COLORS.saffron}
              stroke={COLORS.cream}
              strokeWidth={1.5}
            />
            <circle cx={0} cy={14} r={7} fill={COLORS.cream} opacity={0.85} />
          </g>

          {/* Pulsing #D4AF37 cosmic bindu point */}
          <circle
            cx={0}
            cy={0}
            r={binduRadius * 1.9}
            fill={COLORS.saffron}
            opacity={0.22 + mergeSpring * 0.22}
          />
          <circle
            cx={0}
            cy={0}
            r={binduRadius}
            fill={COLORS.gold}
            stroke={COLORS.cream}
            strokeWidth={2}
          />
          <circle
            cx={0}
            cy={0}
            r={binduRadius * 0.42}
            fill={COLORS.cream}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
