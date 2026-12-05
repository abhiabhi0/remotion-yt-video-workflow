import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../lib/fonts";

const STAR_PARTICLES = Array.from({ length: 36 }, (_, i) => {
  const col = i % 9;
  const row = Math.floor(i / 9);
  return {
    id: i,
    baseX: 545 + col * 44 + ((i * 17) % 23) - 11,
    baseY: 640 + row * 58 + ((i * 29) % 31) - 15,
    driftX: 35 + ((i * 19) % 75),
    driftY: -(90 + ((i * 37) % 180)),
    size: 2.5 + (i % 4) * 1.4,
    delay: (i % 12) * 3.5,
    isStar: i % 3 === 0,
  };
});

const MIRAGE_BUILDINGS = [
  { x: 555, w: 46, h: 170, spire: true, delay: 0 },
  { x: 608, w: 62, h: 245, spire: false, delay: 8 },
  { x: 676, w: 54, h: 300, spire: true, delay: 14 },
  { x: 738, w: 70, h: 220, spire: false, delay: 20 },
  { x: 814, w: 48, h: 270, spire: true, delay: 26 },
  { x: 868, w: 42, h: 155, spire: false, delay: 32 },
] as const;

/**
 * Scene 1 (Hook): Running human silhouette moving toward a glowing #D4AF37
 * geometric city mirage that dissolves into drifting #FF9933 star particles.
 */
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const runProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const runnerX = interpolate(runProgress, [0, 1], [190, 415]);

  // Articulated running stride cycle
  const stride = frame * 0.34;
  const frontLegAngle = Math.sin(stride) * 34;
  const backLegAngle = Math.sin(stride + Math.PI) * 34;
  const frontKneeAngle = Math.max(8, 36 + Math.cos(stride) * 28);
  const backKneeAngle = Math.max(8, 36 + Math.cos(stride + Math.PI) * 28);
  const frontArmAngle = Math.sin(stride + Math.PI) * 38;
  const backArmAngle = Math.sin(stride) * 38;
  const bodyBob = Math.abs(Math.sin(stride)) * -9;

  // Mirage city builds quickly then dissolves from frame 45 onward
  const cityBuild = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 90 },
  });
  const dissolveProgress = interpolate(
    frame,
    [42, durationInFrames - 10],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const groundY = 960;

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ width: "100%", height: "100%" }}
      >
        <defs>
          <radialGradient id="s1-mirage-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COLORS.gold} stopOpacity="0.45" />
            <stop offset="55%" stopColor={COLORS.saffron} stopOpacity="0.14" />
            <stop offset="100%" stopColor={COLORS.bg} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="s1-tower-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={COLORS.gold} stopOpacity="0.85" />
            <stop offset="65%" stopColor={COLORS.saffron} stopOpacity="0.32" />
            <stop offset="100%" stopColor={COLORS.bg} stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="s1-ground-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={COLORS.gold} stopOpacity="0" />
            <stop offset="30%" stopColor={COLORS.gold} stopOpacity="0.7" />
            <stop offset="75%" stopColor={COLORS.saffron} stopOpacity="0.55" />
            <stop offset="100%" stopColor={COLORS.gold} stopOpacity="0" />
          </linearGradient>
          <clipPath id="s1-dissolve-clip">
            {/* Shrinks downward/leftward as mirage dissolves */}
            <rect
              x={520}
              y={540 + dissolveProgress * 390}
              width={440}
              height={430}
            />
          </clipPath>
        </defs>

        {/* Ambient golden mirage halo */}
        <ellipse
          cx={735}
          cy={820}
          rx={280}
          ry={240}
          fill="url(#s1-mirage-glow)"
          opacity={interpolate(dissolveProgress, [0, 1], [1, 0.28])}
        />

        {/* Subtle geometric horizon & perspective rays */}
        <line
          x1={110}
          y1={groundY}
          x2={970}
          y2={groundY}
          stroke="url(#s1-ground-grad)"
          strokeWidth={2.5}
        />
        {[-120, -60, 0, 60, 120].map((offset, idx) => (
          <line
            key={`persp-${idx}`}
            x1={735}
            y1={groundY}
            x2={540 + offset * 3.1}
            y2={1130}
            stroke={COLORS.gold}
            strokeOpacity={0.14}
            strokeWidth={1.2}
          />
        ))}

        {/* Glowing #D4AF37 geometric city mirage */}
        <g
          clipPath="url(#s1-dissolve-clip)"
          opacity={interpolate(dissolveProgress, [0, 0.85, 1], [1, 0.35, 0.05])}
          transform={`translate(0, ${(1 - cityBuild) * 40})`}
        >
          {MIRAGE_BUILDINGS.map((b, idx) => {
            const topY = groundY - b.h;
            const localFlicker =
              0.78 + 0.22 * Math.sin(frame * 0.14 + idx * 1.1);
            return (
              <g key={`bldg-${idx}`} opacity={localFlicker}>
                <rect
                  x={b.x}
                  y={topY}
                  width={b.w}
                  height={b.h}
                  fill="url(#s1-tower-grad)"
                  stroke={COLORS.gold}
                  strokeWidth={1.8}
                />
                {b.spire ? (
                  <>
                    <polygon
                      points={`${b.x + 6},${topY} ${b.x + b.w / 2},${topY - 48} ${b.x + b.w - 6},${topY}`}
                      fill="none"
                      stroke={COLORS.gold}
                      strokeWidth={1.8}
                    />
                    <circle
                      cx={b.x + b.w / 2}
                      cy={topY - 56}
                      r={4}
                      fill={COLORS.saffron}
                    />
                  </>
                ) : (
                  <path
                    d={`M ${b.x + 6},${topY} Q ${b.x + b.w / 2},${topY - 34} ${b.x + b.w - 6},${topY}`}
                    fill="none"
                    stroke={COLORS.gold}
                    strokeWidth={1.8}
                  />
                )}
                {/* Geometric window slits */}
                {[0.25, 0.45, 0.65].map((ratio, wIdx) => (
                  <line
                    key={`win-${idx}-${wIdx}`}
                    x1={b.x + 12}
                    y1={topY + b.h * ratio}
                    x2={b.x + b.w - 12}
                    y2={topY + b.h * ratio}
                    stroke={COLORS.gold}
                    strokeOpacity={0.6}
                    strokeWidth={1.5}
                  />
                ))}
              </g>
            );
          })}
        </g>

        {/* Dissolving #FF9933 star & dust particles */}
        <g>
          {STAR_PARTICLES.map((p) => {
            const particleT = interpolate(
              frame - p.delay,
              [18, durationInFrames - 8],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const px = p.baseX + p.driftX * particleT;
            const py = p.baseY + p.driftY * particleT;
            const pOpacity = interpolate(
              particleT,
              [0, 0.2, 0.75, 1],
              [0, 0.95, 0.7, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const pulse = 0.8 + 0.3 * Math.sin(frame * 0.18 + p.id);

            if (p.isStar) {
              const s = p.size * 1.9 * pulse;
              return (
                <path
                  key={`star-${p.id}`}
                  d={`M ${px},${py - s} L ${px + s * 0.28},${py - s * 0.28} L ${px + s},${py} L ${px + s * 0.28},${py + s * 0.28} L ${px},${py + s} L ${px - s * 0.28},${py + s * 0.28} L ${px - s},${py} L ${px - s * 0.28},${py - s * 0.28} Z`}
                  fill={p.id % 2 === 0 ? COLORS.saffron : COLORS.gold}
                  opacity={pOpacity}
                />
              );
            }

            return (
              <circle
                key={`dust-${p.id}`}
                cx={px}
                cy={py}
                r={p.size * pulse}
                fill={COLORS.saffron}
                opacity={pOpacity}
              />
            );
          })}
        </g>

        {/* Running human figure silhouette */}
        <g transform={`translate(${runnerX}, ${groundY - 120 + bodyBob})`}>
          {/* Ground shadow */}
          <ellipse
            cx={0}
            cy={120 - bodyBob}
            rx={36}
            ry={6}
            fill={COLORS.saffron}
            opacity={0.22}
          />

          {/* Motion trail lines */}
          {[0, 1, 2].map((lineIdx) => (
            <line
              key={`trail-${lineIdx}`}
              x1={-46 - lineIdx * 20}
              y1={-15 + lineIdx * 28}
              x2={-95 - lineIdx * 26}
              y2={-15 + lineIdx * 28}
              stroke={COLORS.saffron}
              strokeOpacity={0.35 - lineIdx * 0.08}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          ))}

          {/* Back leg */}
          <g transform={`translate(-4, 24) rotate(${backLegAngle})`}>
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={46}
              stroke="#1E1B33"
              strokeWidth={13}
              strokeLinecap="round"
            />
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={46}
              stroke={COLORS.saffron}
              strokeOpacity={0.75}
              strokeWidth={2}
              strokeLinecap="round"
            />
            <g transform={`translate(0, 46) rotate(${backKneeAngle})`}>
              <line
                x1={0}
                y1={0}
                x2={0}
                y2={46}
                stroke="#1E1B33"
                strokeWidth={11}
                strokeLinecap="round"
              />
              <line
                x1={0}
                y1={0}
                x2={0}
                y2={46}
                stroke={COLORS.saffron}
                strokeOpacity={0.75}
                strokeWidth={2}
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Back arm */}
          <g transform={`translate(4, -22) rotate(${backArmAngle})`}>
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={36}
              stroke="#1E1B33"
              strokeWidth={10}
              strokeLinecap="round"
            />
            <g transform="translate(0, 36) rotate(-42)">
              <line
                x1={0}
                y1={0}
                x2={0}
                y2={30}
                stroke="#1E1B33"
                strokeWidth={8}
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Torso (forward lean) */}
          <g transform="rotate(14)">
            <path
              d="M -11,-28 L 12,-28 L 8,28 L -10,28 Z"
              fill="#121020"
              stroke={COLORS.saffron}
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
            {/* Head */}
            <circle
              cx={5}
              cy={-48}
              r={15}
              fill="#121020"
              stroke={COLORS.saffron}
              strokeWidth={2.5}
            />
          </g>

          {/* Front leg */}
          <g transform={`translate(4, 24) rotate(${frontLegAngle})`}>
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={46}
              stroke="#121020"
              strokeWidth={13}
              strokeLinecap="round"
            />
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={46}
              stroke={COLORS.gold}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
            <g transform={`translate(0, 46) rotate(${frontKneeAngle})`}>
              <line
                x1={0}
                y1={0}
                x2={0}
                y2={46}
                stroke="#121020"
                strokeWidth={11}
                strokeLinecap="round"
              />
              <line
                x1={0}
                y1={0}
                x2={0}
                y2={46}
                stroke={COLORS.gold}
                strokeWidth={2.2}
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Front arm */}
          <g transform={`translate(8, -22) rotate(${frontArmAngle})`}>
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={36}
              stroke="#121020"
              strokeWidth={10}
              strokeLinecap="round"
            />
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={36}
              stroke={COLORS.gold}
              strokeWidth={2}
              strokeLinecap="round"
            />
            <g transform="translate(0, 36) rotate(-46)">
              <line
                x1={0}
                y1={0}
                x2={0}
                y2={30}
                stroke="#121020"
                strokeWidth={8}
                strokeLinecap="round"
              />
              <line
                x1={0}
                y1={0}
                x2={0}
                y2={30}
                stroke={COLORS.gold}
                strokeWidth={2}
                strokeLinecap="round"
              />
            </g>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
