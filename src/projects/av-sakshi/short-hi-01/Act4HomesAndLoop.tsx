import React from "react";
import { AbsoluteFill } from "remotion";
import {
  BOX_EDGES,
  H,
  W,
  boxVertices,
  easeInCubic,
  easeInExpo,
  easeInOutCubic,
  easeOutCubic,
  easeOutExpo,
  lerp,
  prog,
  project3D,
  type Camera3D,
  type Proj2,
} from "./math";
import { hexRgba, mixOklab, PALETTE } from "./palette";

interface Act4Props {
  readonly t: number;
  readonly energy: number;
  readonly fontFamily: string;
}

const OUTER_SHELLS = [
  { label: "पहचान", w: 340, h: 420, d: 280 },
  { label: "तुलना", w: 470, h: 575, d: 390 },
  { label: "नाम", w: 620, h: 745, d: 520 },
  { label: "दौलत", w: 790, h: 940, d: 680 },
  { label: "अपेक्षा", w: 990, h: 1170, d: 860 },
  { label: "दिखावा", w: 1220, h: 1440, d: 1080 },
  { label: "कल", w: 1490, h: 1750, d: 1340 },
  { label: "सुरक्षा", w: 1810, h: 2120, d: 1650 },
  { label: "छवि", w: 2200, h: 2560, d: 2020 },
  { label: "जीत", w: 2680, h: 3100, d: 2480 },
  { label: "अधिकार", w: 3260, h: 3760, d: 3040 },
  { label: "भीड़", w: 3960, h: 4550, d: 3720 },
] as const;

/**
 * ACT 4 (29.85s -> 40.10s):
 * "वहीं से जीवन वास्तव में शुरू होता है। यही मौन तुम्हारा वास्तविक घर है।
 *  लेकिन तुमने पूरी ज़िंदगी बाहर घर बनाए और भीतर के घर को कभी खोजा ही नहीं।"
 *
 * Beat A (29.85 - 35.10): The zero-line unfolds into a luminous minimal Sanctuary Doorway
 *                         ("वास्तविक घर") glowing warm honey-gold on Moonstone Alabaster.
 * Beat B (35.10 - 37.75): WHIPLASH 3D PULLBACK into Deep Blueprint Indigo (#0A0E17) as
 *                         12 nested wireframe external houses trap the tiny golden home inside!
 * Beat C (37.75 - 40.10): REVERSE INWARD SLINGSHOT straight back into the glowing doorway,
 *                         filling the frame with Bone Paper + Frame-0 crack for a SEAMLESS LOOP!
 */
export const Act4HomesAndLoop: React.FC<Act4Props> = ({ t, fontFamily }) => {
  const cx = 505;
  const cy = 645;

  // Beat A: Doorway unfolds cleanly out of the golden meridian line
  const doorOpen = easeOutCubic(prog(t, 29.85, 31.6));
  const glowBloom = easeInOutCubic(prog(t, 31.4, 34.4));

  // Beat B: Exponential pullback into blueprint indigo shells
  const pullback = easeInOutCubic(prog(t, 35.05, 37.65));

  // Beat C: Reverse slingshot straight back into the inner doorway
  const slingshot = easeInExpo(prog(t, 37.72, 39.88));
  const loopSeam = prog(t, 39.68, 40.1);

  // Camera Z pulls far OUT (0 -> -2950), then slingshots IN (-2950 -> +260)
  const pullbackZ = lerp(-430, -2980, pullback);
  const camZ = slingshot > 0 ? lerp(pullbackZ, -60, slingshot) : pullbackZ;

  // World polarity shifts: Moonstone Alabaster -> Deep Blueprint Indigo -> Warm Bone-Paper Loop!
  const bgA = mixOklab(PALETTE.alabaster, PALETTE.indigoNight, easeInOutCubic(prog(t, 34.9, 36.1)));
  const bg = mixOklab(bgA, PALETTE.bonePaper, easeInCubic(prog(t, 39.25, 39.92)));

  // Doorway size scales dramatically with camera depth
  const coreScale = (430 / Math.max(60, -camZ)) * lerp(1, 3.6, slingshot);
  const doorWidth = 178 * doorOpen * coreScale;
  const doorHeight = 296 * doorOpen * coreScale;

  const cam: Camera3D = {
    x: 0,
    y: -15 * pullback * (1 - slingshot),
    z: camZ,
    fov: 820,
    cx,
    cy,
    pitch: -0.04 * pullback * (1 - slingshot),
    roll: 0.025 * Math.sin(pullback * Math.PI) * (1 - slingshot),
  };

  // Visibility of wireframe shells during Beat B & C
  const shellsAlpha =
    easeOutCubic(prog(t, 35.05, 35.8)) * (1 - easeInCubic(prog(t, 39.15, 39.75)));

  // Ink color adapts dynamically so lines stay crisp on both alabaster and indigo
  const isDark = pullback > 0.35 && loopSeam < 0.35;

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      {/* Soft warm sanctuary radiance pouring out of the real home */}
      <AbsoluteFill
        style={{
          background: isDark
            ? `radial-gradient(circle at ${((cx / W) * 100).toFixed(1)}% ${((cy / H) * 100).toFixed(1)}%, ${hexRgba(PALETTE.goldBright, 0.42 + slingshot * 0.5)} 0%, ${hexRgba(PALETTE.gold, 0.14)} ${(18 + slingshot * 45).toFixed(1)}%, rgba(10,14,23,0) 64%)`
            : `radial-gradient(ellipse 68% 52% at 47% 34%, ${hexRgba(PALETTE.creamLight, 0.96)} 0%, ${hexRgba(PALETTE.goldBright, 0.16 + glowBloom * 0.24)} 45%, rgba(246,241,231,0) 80%)`,
        }}
      />

      {/* Subtle blueprint radial speed grid when zooming out/in */}
      {shellsAlpha > 0.02 && (
        <svg
          width={W}
          height={H}
          style={{
            position: "absolute",
            inset: 0,
            opacity: shellsAlpha * 0.26,
            pointerEvents: "none",
          }}
        >
          {Array.from({ length: 12 }).map((_, i) => {
            const ang = (i * 30 * Math.PI) / 180;
            return (
              <line
                key={`ray-${i}`}
                x1={cx}
                y1={cy}
                x2={cx + Math.cos(ang) * 1200}
                y2={cy + Math.sin(ang) * 1200}
                stroke={PALETTE.blueprintLine}
                strokeWidth={1}
                strokeDasharray="6 14"
              />
            );
          })}
        </svg>
      )}

      {/* ================================================================
          12 NESTED 3D WIREFRAME "OUTSIDE HOUSES" (बनाए गए बाहरी घर)
          Every outer box encloses the tiny golden doorway deeper inside!
          ================================================================ */}
      {shellsAlpha > 0.02 && (
        <svg
          width={W}
          height={H}
          style={{
            position: "absolute",
            inset: 0,
            opacity: shellsAlpha,
            pointerEvents: "none",
          }}
        >
          {OUTER_SHELLS.map((sh, idx) => {
            // Stagger appearance as camera pulls past each shell threshold
            const spawn = easeOutExpo(
              prog(t, 35.12 + idx * 0.16, 35.42 + idx * 0.16),
            );
            if (spawn <= 0.02) return null;

            const verts = boxVertices(sh.w, sh.h, sh.d).map((v) =>
              project3D({ x: v.x, y: v.y, z: v.z }, cam),
            );
            if (verts.some((p) => p === null)) return null;
            const pts = verts as Proj2[];

            // Compute top-front label anchor on roof ridge
            const roofAnchor = project3D(
              { x: 0, y: -sh.h * 0.52, z: -sh.d * 0.5 },
              cam,
            );

            // Fade far outer edges gracefully so frame stays architectural, never muddy
            const frontW = Math.abs(pts[1].x - pts[0].x);
            if (frontW < 28 || frontW > 4600) return null;
            const emphasis =
              frontW > 180 && frontW < 1100 ? 0.92 : 0.42;

            // Triangular pitched roof peak (universal symbol of a "घर")
            const peak = project3D(
              { x: 0, y: -sh.h * 0.68, z: -sh.d * 0.5 },
              cam,
            );
            const peakBack = project3D(
              { x: 0, y: -sh.h * 0.68, z: sh.d * 0.5 },
              cam,
            );

            const lineColor =
              idx % 3 === 0 ? PALETTE.gold : PALETTE.blueprintLine;

            return (
              <g key={`shell-${idx}`} opacity={spawn * emphasis}>
                {/* 12 box wireframe edges */}
                {BOX_EDGES.map(([a, b], eIdx) => (
                  <line
                    key={eIdx}
                    x1={pts[a].x}
                    y1={pts[a].y}
                    x2={pts[b].x}
                    y2={pts[b].y}
                    stroke={lineColor}
                    strokeWidth={idx % 3 === 0 ? 2.0 : 1.35}
                  />
                ))}
                {/* Minimal gabled roof wireframe */}
                {peak && peakBack && (
                  <g stroke={lineColor} strokeWidth={idx % 3 === 0 ? 2.0 : 1.25} fill="none">
                    <line x1={pts[0].x} y1={pts[0].y} x2={peak.x} y2={peak.y} />
                    <line x1={pts[1].x} y1={pts[1].y} x2={peak.x} y2={peak.y} />
                    <line x1={pts[4].x} y1={pts[4].y} x2={peakBack.x} y2={peakBack.y} />
                    <line x1={pts[5].x} y1={pts[5].y} x2={peakBack.x} y2={peakBack.y} />
                    <line x1={peak.x} y1={peak.y} x2={peakBack.x} y2={peakBack.y} />
                  </g>
                )}
                {/* Crisp architectural label stamped along alternate roof beams so labels never collide */}
                {roofAnchor && frontW > 180 && frontW < 1180 && idx % 2 === 0 && (
                  <text
                    x={roofAnchor.x + (idx % 4 === 0 ? -frontW * 0.14 : frontW * 0.14)}
                    y={roofAnchor.y - 20}
                    fill={idx % 3 === 0 ? PALETTE.goldBright : PALETTE.creamLight}
                    fontFamily={fontFamily}
                    fontSize={Math.max(22, Math.min(34, Math.round(frontW * 0.056)))}
                    fontWeight={600}
                    textAnchor="middle"
                    opacity={0.9}
                  >
                    {sh.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      )}

      {/* ================================================================
          THE SANCTUARY DOORWAY (असली घर — The Inner Home)
          Grows directly out of Act 3's horizontal golden zero-line!
          ================================================================ */}
      <svg
        width={W}
        height={H}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
        }}
      >
        <defs>
          <linearGradient id="home-portal" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor={PALETTE.goldBright} />
            <stop offset="45%" stopColor={PALETTE.creamLight} />
            <stop offset="100%" stopColor={PALETTE.bonePaper} />
          </linearGradient>
        </defs>

        {/* Horizontal golden meridian floor line (continuous match from Act 3!) */}
        <line
          x1={0}
          y1={cy + doorHeight * 0.5}
          x2={W}
          y2={cy + doorHeight * 0.5}
          stroke={isDark ? hexRgba(PALETTE.gold, 0.45) : hexRgba(PALETTE.goldDeep, 0.45)}
          strokeWidth={1.8}
          opacity={1 - loopSeam}
        />

        {/* Light spill trapezoid + 2 minimalist architectural steps */}
        {doorOpen > 0.15 && (
          <g opacity={doorOpen * (1 - loopSeam)}>
            <polygon
              points={`${cx - doorWidth * 0.5},${cy + doorHeight * 0.5} ${cx + doorWidth * 0.5},${cy + doorHeight * 0.5} ${cx + doorWidth * 1.45},${cy + doorHeight * 0.5 + 165 * coreScale} ${cx - doorWidth * 1.45},${cy + doorHeight * 0.5 + 165 * coreScale}`}
              fill={hexRgba(PALETTE.goldBright, 0.2 + glowBloom * 0.18)}
            />
            <line
              x1={cx - doorWidth * 0.68}
              y1={cy + doorHeight * 0.5 + 22 * coreScale}
              x2={cx + doorWidth * 0.68}
              y2={cy + doorHeight * 0.5 + 22 * coreScale}
              stroke={isDark ? hexRgba(PALETTE.gold, 0.5) : hexRgba(PALETTE.goldDeep, 0.4)}
              strokeWidth={1.6}
            />
            <line
              x1={cx - doorWidth * 0.92}
              y1={cy + doorHeight * 0.5 + 48 * coreScale}
              x2={cx + doorWidth * 0.92}
              y2={cy + doorHeight * 0.5 + 48 * coreScale}
              stroke={isDark ? hexRgba(PALETTE.gold, 0.35) : hexRgba(PALETTE.goldDeep, 0.28)}
              strokeWidth={1.4}
            />
          </g>
        )}

        {/* Glowing interior portal rect + rounded arch top */}
        {(() => {
          const hw = doorWidth * 0.5;
          const hh = doorHeight * 0.5;
          const topY = cy - hh;
          const botY = cy + hh;
          const archR = Math.min(hw, doorHeight * 0.34);
          const d = `M ${cx - hw} ${botY} L ${cx - hw} ${topY + archR} A ${hw} ${archR} 0 0 1 ${cx + hw} ${topY + archR} L ${cx + hw} ${botY} Z`;
          return (
            <g>
              <path
                d={d}
                fill="url(#home-portal)"
                stroke={mixOklab(PALETTE.goldDeep, PALETTE.goldBright, isDark ? 0.85 : 0.25)}
                strokeWidth={Math.max(2, 4 * Math.min(2, coreScale))}
              />
              {/* Subtle minimalist stepped gable outline framing the home (Beat A only) */}
              {doorOpen > 0.3 && pullback < 0.7 && (
                <polyline
                  points={`${cx - hw - 42 * coreScale},${topY + archR * 0.9} ${cx},${topY - 72 * coreScale} ${cx + hw + 42 * coreScale},${topY + archR * 0.9}`}
                  fill="none"
                  stroke={isDark ? PALETTE.goldBright : PALETTE.ink}
                  strokeWidth={2.5}
                  opacity={prog(t, 31.4, 32.6) * (1 - pullback)}
                />
              )}
              {/* Label gently beneath the sanctuary steps during serene Beat A */}
              {glowBloom > 0.1 && pullback < 0.55 && (
                <text
                  x={cx}
                  y={cy + hh + 96}
                  fill={PALETTE.ink}
                  fontFamily={fontFamily}
                  fontSize={30}
                  fontWeight={700}
                  textAnchor="middle"
                  letterSpacing="0.08em"
                  opacity={glowBloom * (1 - pullback * 1.8)}
                >
                  वास्तविक घर
                </text>
              )}
            </g>
          );
        })()}

        {/* SEAMLESS LOOP SEAM (39.65 -> 40.10s):
            Exact Bone-Paper flood + Frame 0 center crack strikes cleanly so
            YouTube's auto-replay drops the viewer straight back into Act 1! */}
        {loopSeam > 0.02 && (
          <g opacity={easeOutCubic(loopSeam)}>
            <rect width={W} height={H} fill={PALETTE.bonePaper} />
            <g opacity={0.22}>
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={`lgx-${i}`}
                  x1={i * 96}
                  y1={0}
                  x2={i * 96}
                  y2={H}
                  stroke={PALETTE.ink}
                  strokeWidth={i % 3 === 0 ? 1.6 : 0.7}
                />
              ))}
              {Array.from({ length: 20 }).map((_, i) => (
                <line
                  key={`lgy-${i}`}
                  x1={0}
                  y1={i * 96}
                  x2={W}
                  y2={i * 96}
                  stroke={PALETTE.ink}
                  strokeWidth={i % 3 === 0 ? 1.6 : 0.7}
                />
              ))}
            </g>
            <g
              stroke={PALETTE.ink}
              strokeWidth={2.4}
              fill="none"
              strokeLinecap="round"
            >
              <path d="M505 700 L410 535 L345 470 L280 280" opacity={0.42} />
              <path d="M505 700 L615 550 L740 435 L910 295" opacity={0.38} />
              <path d="M505 700 L380 820 L210 925 L75 1120" opacity={0.36} />
              <path d="M505 700 L635 835 L770 980 L940 1160" opacity={0.34} />
            </g>
            {/* Witness Eye locked at the EXACT Frame-0 coordinates (505, 700) */}
            <g transform="translate(505 700)">
              <circle
                r={78}
                fill={PALETTE.bonePaper}
                stroke={PALETTE.ink}
                strokeWidth={5}
              />
              <path
                d="M-56 0 Q0 -44 56 0 Q0 44 -56 0 Z"
                fill="none"
                stroke={PALETTE.ink}
                strokeWidth={3.5}
              />
              <circle r={17} fill={PALETTE.ink} />
              <circle r={6} fill={PALETTE.bonePaper} />
            </g>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
