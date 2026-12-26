import React from "react";
import { AbsoluteFill } from "remotion";
import {
  BOX_FACES,
  H,
  W,
  boxVertices,
  easeInCubic,
  easeInOutCubic,
  easeOutCubic,
  easeOutExpo,
  hash1,
  hash2,
  lerp,
  pointsToSvg,
  prog,
  project3D,
  rotateVec3,
  type Camera3D,
  type Proj2,
} from "./math";
import { hexRgba, mixOklab, PALETTE } from "./palette";

interface Act2Props {
  readonly t: number;
  readonly energy: number;
  readonly fontFamily: string;
}

interface ShardDef {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly w: number;
  readonly h: number;
  readonly d: number;
  readonly vx: number;
  readonly vy: number;
  readonly vz: number;
  readonly rvx: number;
  readonly rvy: number;
  readonly rvz: number;
  readonly delay: number;
  readonly isAccent: boolean;
  readonly stamp?: string;
}

const STAMPS = ["भोजन", "अहं", "प्रतिक्रिया", "भय", "शोर", "तुलना", "आदत", "कल"];

// Build 38 deterministic architectural empire shards radiating around the reactor core
const SHARDS: readonly ShardDef[] = Array.from({ length: 38 }).map((_, i) => {
  const ring = i < 12 ? 0 : i < 26 ? 1 : 2;
  const angle = (i * 2.39996 + ring * 0.7) % (Math.PI * 2);
  const rad = ring === 0 ? 55 + hash1(i) * 55 : ring === 1 ? 125 + hash1(i) * 65 : 195 + hash1(i) * 70;
  return {
    x: Math.cos(angle) * rad,
    y: -145 + Math.sin(angle) * rad * 0.78,
    z: 480 + (hash2(i * 3) - 0.5) * 140,
    w: ring === 0 ? 48 + hash1(i + 2) * 34 : 36 + hash1(i + 4) * 52,
    h: 26 + hash2(i + 7) * 58,
    d: 26 + hash1(i + 11) * 44,
    vx: Math.cos(angle) * (65 + hash1(i + 13) * 115),
    vy: 145 + hash2(i + 17) * 280 + ring * 45,
    vz: (hash1(i + 19) - 0.4) * 190,
    rvx: (hash1(i + 23) - 0.5) * 3.1,
    rvy: (hash2(i + 29) - 0.5) * 3.4,
    rvz: (hash1(i + 31) - 0.5) * 2.9,
    delay: ring * 0.16 + hash1(i + 37) * 0.65,
    isAccent: i % 5 === 0,
    stamp: i % 5 === 0 ? STAMPS[i % STAMPS.length] : undefined,
  };
});

// Fine mineral dust specks revealed as blocks disintegrate
const DUST: readonly { x: number; y: number; r: number; speed: number; delay: number }[] =
  Array.from({ length: 42 }).map((_, i) => ({
    x: 110 + hash1(i * 5 + 3) * 800,
    y: 260 + hash2(i * 7 + 1) * 760,
    r: 1.5 + hash1(i * 11) * 3.8,
    speed: 45 + hash2(i * 13) * 120,
    delay: hash1(i * 17) * 1.4,
  }));

/**
 * ACT 2 (15.50s -> 22.85s):
 * "जिस क्षण तुमने वो भोजन देना बंद कर दिया, उसी क्षण उनका साम्राज्य धीरे-धीरे टूटने लगा।"
 *
 * Beat A (15.50 - 17.95): Razor optical sever cuts the golden attention conduit.
 *                        Power retracts back into the Witness Eye. Vermilion drains to ash.
 * Beat B (17.95 - 22.85): Hypnotic slow-motion collapse of 38 3D monolith blocks revealing
 *                        luminous warm Moonstone Alabaster bleeding through the cracks!
 */
export const Act2SeverAndCollapse: React.FC<Act2Props> = ({ t, fontFamily }) => {
  const eyeCenterX = 505;
  const eyeCenterY = 1020;
  const cutY = 792;

  const sever = easeOutExpo(prog(t, 16.55, 17.05));
  const cutFlash = Math.sin(prog(t, 16.45, 16.95) * Math.PI);
  const bladeSweep = easeOutExpo(prog(t, 16.3, 16.85));
  const powerDrain = easeInOutCubic(prog(t, 16.65, 18.1));
  const collapseT = prog(t, 18.05, 22.6);
  const alabasterReveal = easeInOutCubic(prog(t, 19.6, 22.85));

  // Background drains from deep Obsidian -> Slate Ash -> Radiant Alabaster light leak
  const darkBg = mixOklab(PALETTE.obsidian, "#1C1B19", powerDrain);
  const bg = mixOklab(darkBg, PALETTE.alabaster, alabasterReveal * 0.92);

  // Subtle recoil snap on the exact sever frame
  const recoilY = cutFlash * 10;

  const cam: Camera3D = {
    x: 0,
    y: -95 - collapseT * 25,
    z: -40 - collapseT * 75,
    fov: 820,
    cx: 505,
    cy: 640 + recoilY,
    pitch: -0.02 + collapseT * 0.05,
  };

  // Conduit halves snap back cleanly away from cutY = 792
  const upperEndY = lerp(cutY, 645, sever);
  const lowerStartY = lerp(cutY, 945, sever);

  // Smooth fade-out of the sever wire once blocks explode
  const wireFade = 1 - easeInOutCubic(prog(t, 18.5, 19.7));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bg,
        overflow: "hidden",
      }}
    >
      {/* Radiant Moonstone light pouring through behind the crumbling empire */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse ${(38 + alabasterReveal * 85).toFixed(1)}% ${(30 + alabasterReveal * 75).toFixed(1)}% at 47% 34%, ${hexRgba(PALETTE.alabaster, 0.06 + alabasterReveal * 0.92)} 0%, ${hexRgba(PALETTE.alabasterWarm, alabasterReveal * 0.65)} 50%, rgba(12,11,10,0) 100%)`,
        }}
      />

      {/* Razor Optical Scissor Flash + Severed Conduit (15.5 -> 19.7s) */}
      {wireFade > 0.01 && (
        <svg
          width={W}
          height={H}
          style={{
            position: "absolute",
            inset: 0,
            opacity: wireFade,
            pointerEvents: "none",
          }}
        >
          {/* Upper severed stub going into reactor (drains from bright vermilion to ash) */}
          <line
            x1={eyeCenterX}
            y1={560}
            x2={eyeCenterX}
            y2={upperEndY}
            stroke={mixOklab(PALETTE.vermilionBright, PALETTE.slateAsh, powerDrain)}
            strokeWidth={Math.max(2, 10 * (1 - powerDrain * 0.55))}
            strokeLinecap="round"
          />
          {/* Lower severed stub retracting into the Witness Eye (glows calm pure gold!) */}
          <line
            x1={eyeCenterX}
            y1={lowerStartY}
            x2={eyeCenterX}
            y2={eyeCenterY - 30}
            stroke={PALETTE.goldBright}
            strokeWidth={lerp(10, 5, sever)}
            strokeLinecap="round"
          />
          {/* Receding golden spark returning HOME into the eye */}
          {sever > 0 && sever < 1 && (
            <circle
              cx={eyeCenterX}
              cy={lerp(cutY, eyeCenterY - 12, easeInCubic(sever))}
              r={10 + (1 - sever) * 8}
              fill={PALETTE.creamLight}
            />
          )}

          {/* Crisp optical shutter slice across Y = 792 */}
          {bladeSweep > 0.02 && (
            <g opacity={1 - prog(t, 17.5, 18.6)}>
              <line
                x1={lerp(505, 36, bladeSweep)}
                y1={cutY}
                x2={lerp(505, 974, bladeSweep)}
                y2={cutY}
                stroke={PALETTE.creamLight}
                strokeWidth={Math.max(1.2, 6 * (1 - bladeSweep * 0.65) + cutFlash * 10)}
              />
              {/* Clean ink shock brackets opening left & right */}
              <polygon
                points={`${eyeCenterX - 30 - sever * 210},${cutY} ${eyeCenterX - sever * 150},${cutY - 10} ${eyeCenterX - sever * 150},${cutY + 10}`}
                fill={PALETTE.creamLight}
              />
              <polygon
                points={`${eyeCenterX + 30 + sever * 210},${cutY} ${eyeCenterX + sever * 150},${cutY - 10} ${eyeCenterX + sever * 150},${cutY + 10}`}
                fill={PALETTE.creamLight}
              />
            </g>
          )}
        </svg>
      )}

      {/* Draining Reactor Ring just BEFORE shattering */}
      {collapseT < 0.08 && (
        <svg
          width={W}
          height={H}
          style={{
            position: "absolute",
            inset: 0,
            opacity: 1 - prog(t, 18.0, 18.3),
            pointerEvents: "none",
          }}
        >
          <g transform={`translate(${eyeCenterX} ${515 + recoilY})`}>
            <circle
              r={186}
              fill="none"
              stroke={mixOklab(PALETTE.mineralDust, PALETTE.slateAsh, powerDrain)}
              strokeWidth={2.2}
              strokeDasharray="18 10"
            />
            <circle
              r={148}
              fill="none"
              stroke={mixOklab(PALETTE.vermilion, "#4C4945", powerDrain)}
              strokeWidth={5}
              strokeDasharray="72 28 24 28"
            />
            <circle
              r={112}
              fill={mixOklab(PALETTE.obsidianLift, "#252422", powerDrain)}
              stroke={mixOklab(PALETTE.vermilionBright, PALETTE.slateAsh, powerDrain)}
              strokeWidth={3.5}
            />
            <text
              x={0}
              y={-6}
              fill={mixOklab(PALETTE.creamLight, PALETTE.mineralDust, powerDrain)}
              fontFamily={fontFamily}
              fontSize={44}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="central"
            >
              विचार
            </text>
            <text
              x={0}
              y={42}
              fill={mixOklab(PALETTE.vermilionBright, "#726C65", powerDrain)}
              fontFamily={fontFamily}
              fontSize={24}
              fontWeight={600}
              textAnchor="middle"
              dominantBaseline="central"
            >
              {t >= 17.05 ? "शक्तिहीन" : "साम्राज्य"}
            </text>
          </g>
        </svg>
      )}

      {/* 3D Slow-Motion Architectural Empire Collapse (38 individual rotating blocks!) */}
      {collapseT > 0.01 && (
        <svg
          width={W}
          height={H}
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
          }}
        >
          {/* Mineral dust floating gently away */}
          {DUST.map((d, i) => {
            const p = easeOutCubic(Math.max(0, Math.min(1, (collapseT * 1.4 - d.delay * 0.4))));
            if (p <= 0) return null;
            return (
              <circle
                key={`dust-${i}`}
                cx={d.x + Math.sin(t + i) * 18}
                cy={d.y + p * d.speed}
                r={d.r}
                fill={mixOklab(PALETTE.mineralDust, PALETTE.goldDeep, i % 4 === 0 ? 0.4 : 0)}
                opacity={(1 - p) * 0.65 * (1 - alabasterReveal * 0.7)}
              />
            );
          })}

          {SHARDS.map((s, idx) => {
            // Hypnotic slow-motion curve: rapid initial fracture, weightless drift downward
            const localT = Math.max(0, (t - 18.0 - s.delay * 0.85) / 3.8);
            const u = Math.min(1, localT);
            const fall = Math.pow(u, 1.55);
            const fade = 1 - easeInOutCubic(prog(u, 0.55, 1.0));
            if (fade <= 0.02) return null;

            const cx = s.x + s.vx * easeOutCubic(u) * 1.15;
            const cy = s.y + s.vy * fall * 1.95;
            const cz = s.z + s.vz * u;

            const verts = boxVertices(s.w, s.h, s.d).map((v) => {
              const r = rotateVec3(v, s.rvx * u * 1.4, s.rvy * u * 1.4, s.rvz * u * 1.4);
              return { x: r.x + cx, y: r.y + cy, z: r.z + cz };
            });

            const proj = verts.map((v) => project3D(v, cam));
            if (proj.some((p) => p === null)) return null;
            const pts = proj as Proj2[];
            const avgDepth = pts.reduce((a, b) => a + b.z, 0) / 8;

            const faces = BOX_FACES.map((face, fIdx) => {
              const fPts = face.indices.map((k) => pts[k]);
              const ax = fPts[1].x - fPts[0].x;
              const ay = fPts[1].y - fPts[0].y;
              const bx = fPts[2].x - fPts[0].x;
              const by = fPts[2].y - fPts[0].y;
              const cross = ax * by - ay * bx;
              const fz = fPts.reduce((acc, p) => acc + p.z, 0) / 4;
              return { face, fPts, cross, fz, fIdx };
            })
              .filter((f) => f.cross > 0)
              .sort((a, b) => b.fz - a.fz);

            const center2D = project3D({ x: cx, y: cy, z: cz }, cam);
            return { idx, avgDepth, faces, fade, s, center2D, u };
          })
            .filter((item): item is NonNullable<typeof item> => item !== null)
            .sort((a, b) => b.avgDepth - a.avgDepth)
            .map(({ idx, faces, fade, s, center2D, u }) => (
              <g key={`shard-${idx}`} opacity={fade}>
                {faces.map(({ face, fPts, fIdx }) => {
                  const base = s.isAccent
                    ? mixOklab("#6C2A1E", "#6F6A62", u * 0.88)
                    : face.shade > 0.9
                      ? mixOklab("#3A3632", "#C9C0B1", alabasterReveal * 0.5)
                      : face.shade > 0.58
                        ? "#2A2724"
                        : "#1B1917";
                  return (
                    <polygon
                      key={fIdx}
                      points={pointsToSvg(fPts)}
                      fill={base}
                      stroke={mixOklab("#58524A", "#9E9588", alabasterReveal * 0.6)}
                      strokeWidth={1.15}
                    />
                  );
                })}
                {s.stamp && center2D && u < 0.72 && (
                  <text
                    x={center2D.x}
                    y={center2D.y}
                    fill={PALETTE.creamLight}
                    fontFamily={fontFamily}
                    fontSize={Math.max(15, Math.round(19 * center2D.s))}
                    fontWeight={700}
                    textAnchor="middle"
                    dominantBaseline="central"
                    opacity={Math.max(0, 1 - u * 1.25)}
                    transform={`rotate(${(s.rvz * u * 57.3).toFixed(1)} ${center2D.x.toFixed(1)} ${center2D.y.toFixed(1)})`}
                  >
                    {s.stamp}
                  </text>
                )}
              </g>
            ))}
        </svg>
      )}

      {/* Witness Eye peacefully shrinks & transforms into the quiet golden meridian ring of Act 3 */}
      {(() => {
        const mergeToCenter = easeInOutCubic(prog(t, 19.6, 22.85));
        const ex = eyeCenterX;
        const ey = lerp(eyeCenterY, 645, mergeToCenter);
        const r = lerp(67, 118, mergeToCenter);
        const strokeColor = mixOklab(PALETTE.goldBright, PALETTE.goldDeep, alabasterReveal * 0.55);
        return (
          <svg
            width={W}
            height={H}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <g transform={`translate(${ex} ${ey})`}>
              <circle
                r={r}
                fill={mixOklab(PALETTE.obsidian, PALETTE.alabaster, alabasterReveal)}
                fillOpacity={lerp(1, 0.35, alabasterReveal)}
                stroke={strokeColor}
                strokeWidth={lerp(4.2, 2.2, mergeToCenter)}
              />
              {/* Almond eye gently dissolves into pure open circle of stillness */}
              <path
                d="M-48 0 Q0 -38 48 0 Q0 38 -48 0 Z"
                fill="none"
                stroke={PALETTE.creamLight}
                strokeWidth={3}
                opacity={1 - mergeToCenter}
              />
              <circle
                r={lerp(15, 7, mergeToCenter)}
                fill={strokeColor}
              />
            </g>
          </svg>
        );
      })()}

      {/* Brief crisp optical white-flash frame on the sever moment (1 frame peak, non-strobe) */}
      {cutFlash > 0.15 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.creamLight,
            opacity: cutFlash * 0.32,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
