import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../lib/fonts";

const HORIZON_RINGS = [150, 230, 310, 390, 470];

/**
 * Scene 6 (Takeaway): Meditating yogi vector silhouette seated in stillness
 * at the center of an expanding #D4AF37 circular horizon with a soft #FF9933
 * inner aura.
 */
export const Scene6MeditatingYogi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const entrance = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 90, mass: 1 },
  });

  const horizonExpand = interpolate(frame, [0, durationInFrames], [0.78, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const breath = 1 + 0.06 * Math.sin(frame * 0.1);

  return (
    <AbsoluteFill style={{ opacity: fadeIn }}>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ width: "100%", height: "100%" }}
      >
        <defs>
          <radialGradient id="s6-inner-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.saffron} stopOpacity="0.65" />
            <stop offset="45%" stopColor={COLORS.saffron} stopOpacity="0.22" />
            <stop offset="78%" stopColor={COLORS.gold} stopOpacity="0.08" />
            <stop offset="100%" stopColor={COLORS.bg} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="s6-horizon-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={COLORS.gold} stopOpacity="0" />
            <stop offset="20%" stopColor={COLORS.gold} stopOpacity="0.8" />
            <stop offset="80%" stopColor={COLORS.gold} stopOpacity="0.8" />
            <stop offset="100%" stopColor={COLORS.gold} stopOpacity="0" />
          </linearGradient>
        </defs>

        <g transform="translate(540, 840)">
          {/* Expanding #D4AF37 circular horizon rings */}
          {HORIZON_RINGS.map((baseR, idx) => {
            const r = baseR * horizonExpand;
            const ringOpacity = interpolate(
              idx,
              [0, HORIZON_RINGS.length - 1],
              [0.72, 0.18],
            );
            return (
              <circle
                key={`hring-${idx}`}
                cx={0}
                cy={-20}
                r={r}
                fill="none"
                stroke={COLORS.gold}
                strokeWidth={idx === 0 ? 2.4 : 1.5}
                strokeOpacity={ringOpacity * entrance}
                strokeDasharray={idx % 2 === 1 ? "8 10" : undefined}
              />
            );
          })}

          {/* Calm horizontal horizon line */}
          <line
            x1={-460}
            y1={142}
            x2={460}
            y2={142}
            stroke="url(#s6-horizon-line)"
            strokeWidth={2}
          />

          {/* Soft #FF9933 inner aura behind & within yogi */}
          <circle
            cx={0}
            cy={-20}
            r={195 * breath}
            fill="url(#s6-inner-aura)"
          />

          {/* Meditating Yogi Silhouette in Padmasana (lotus pose) */}
          <g transform={`scale(${0.95 + entrance * 0.05})`}>
            {/* Crown / Halo behind head */}
            <circle
              cx={0}
              cy={-118}
              r={58 * breath}
              fill="none"
              stroke={COLORS.saffron}
              strokeOpacity={0.5}
              strokeWidth={1.8}
            />

            {/* Head & serene jata topknot */}
            <circle
              cx={0}
              cy={-158}
              r={11}
              fill="#121020"
              stroke={COLORS.gold}
              strokeWidth={2.4}
            />
            <circle
              cx={0}
              cy={-118}
              r={32}
              fill="#121020"
              stroke={COLORS.gold}
              strokeWidth={2.6}
            />

            {/* Torso, shoulders, and seated arms in meditation */}
            <path
              d="M -24,-86
                 C -56,-76 -78,-42 -84,8
                 L -108,68
                 C -136,80 -146,104 -132,124
                 C -116,144 -54,142 0,142
                 C 54,142 116,144 132,124
                 C 146,104 136,80 108,68
                 L 84,8
                 C 78,-42 56,-76 24,-86 Z"
              fill="#121020"
              stroke={COLORS.gold}
              strokeWidth={2.8}
              strokeLinejoin="round"
            />

            {/* Folded lotus legs detail lines */}
            <path
              d="M -86,108 C -42,88 0,104 38,118 M 86,108 C 42,88 0,104 -38,118"
              fill="none"
              stroke={COLORS.saffron}
              strokeOpacity={0.7}
              strokeWidth={2}
              strokeLinecap="round"
            />

            {/* Arms resting symmetrically on knees in Dhyana mudra */}
            <path
              d="M -68,-44 C -74,10 -94,54 -116,86"
              fill="none"
              stroke={COLORS.gold}
              strokeOpacity={0.6}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
            <path
              d="M 68,-44 C 74,10 94,54 116,86"
              fill="none"
              stroke={COLORS.gold}
              strokeOpacity={0.6}
              strokeWidth={2.2}
              strokeLinecap="round"
            />

            {/* Soft #FF9933 heart-center inner glow */}
            <circle
              cx={0}
              cy={-12}
              r={26 * breath}
              fill={COLORS.saffron}
              opacity={0.28}
            />
            <circle
              cx={0}
              cy={-12}
              r={8 * breath}
              fill={COLORS.saffron}
              opacity={0.9}
            />
            <circle cx={0} cy={-12} r={3.5} fill={COLORS.cream} />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
