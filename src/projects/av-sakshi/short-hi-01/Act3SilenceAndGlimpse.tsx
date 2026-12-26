import React from "react";
import { AbsoluteFill } from "remotion";
import {
  H,
  W,
  easeInOutCubic,
  easeInOutQuart,
  easeOutCubic,
  lerp,
  prog,
} from "./math";
import { hexRgba, mixOklab, PALETTE } from "./palette";

interface Act3Props {
  readonly t: number;
  readonly energy: number;
  readonly fontFamily: string;
}

const GHOST_SHEETS = [
  {
    id: "sheet-l",
    fromX: -1020,
    fromY: 160,
    rot: -6,
    enterStart: 26.25,
    enterEnd: 26.75,
    exitStart: 28.55,
    exitEnd: 29.25,
    words: ["कल क्या होगा", "उसने क्या कहा", "गलत हो गया", "और मेहनत", "डर लग रहा है", "समय कम है"],
  },
  {
    id: "sheet-r",
    fromX: 1040,
    fromY: 310,
    rot: 5.5,
    enterStart: 26.48,
    enterEnd: 26.95,
    exitStart: 28.7,
    exitEnd: 29.4,
    words: ["अगर हार गए", "लोग क्या कहेंगे", "फिर वही गलती", "अकेलापन", "तुलना", "शोर शोर शोर"],
  },
  {
    id: "sheet-t",
    fromX: -40,
    fromY: -980,
    rot: -2.2,
    enterStart: 26.7,
    enterEnd: 27.18,
    exitStart: 28.85,
    exitEnd: 29.55,
    words: ["सोचना बंद करो", "क्यों हुआ?", "आगे क्या?", "बदलना होगा", "रुक नहीं सकता"],
  },
] as const;

/**
 * ACT 3 (22.00s -> 29.85s):
 * "तब पहली बार तुम्हें उस मौन की झलक मिलेगी, जो हमेशा से तुम्हारे भीतर था,
 *  लेकिन विचारों के शोर में दब गया था।"
 *
 * The radical sensory-deprivation dopamine reset:
 * 80% luminous Moonstone Alabaster negative space, a living acoustic waveform
 * flattening into a PERFECT golden zero-line, then 3 translucent ghost-noise
 * vellum sheets briefly burying it before lifting cleanly away.
 */
export const Act3SilenceAndGlimpse: React.FC<Act3Props> = ({
  t,
  fontFamily,
}) => {
  const cx = 505;
  const cy = 645;

  const enter = easeOutCubic(prog(t, 21.8, 22.9));
  // Waveform flattens from subtle vibration -> mathematically calm horizontal line right on "मौन"
  const flatten = easeInOutQuart(prog(t, 22.1, 23.65));
  const breathe = 0.5 + 0.5 * Math.sin((t - 22.5) * 1.65);

  // Subtle fade into golden doorway prep at end of Act 3
  const foldPrep = easeInOutCubic(prog(t, 29.35, 29.95));

  // Build SVG acoustic waveform path stretching full width
  const wavePath = React.useMemo(() => {
    const pts: string[] = [];
    const amp = (1 - flatten) * 44;
    const steps = 84;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = u * W;
      // Envelop taper near screen edges and gentle central hush
      const env = Math.sin(u * Math.PI);
      const val =
        Math.sin(u * 26 + t * 5.2) * 0.55 +
        Math.sin(u * 48 - t * 3.8) * 0.3 +
        Math.sin(u * 13 + t * 2.1) * 0.15;
      const y = cy + val * amp * env;
      pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  }, [cy, flatten, t]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.alabaster,
        overflow: "hidden",
      }}
    >
      {/* Ultra-soft warm museum skylight radial (never flat white) */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 72% 52% at 47% 34%, rgba(255,252,244,0.92) 0%, rgba(246,241,231,0.4) 55%, rgba(226,216,198,0.42) 100%)`,
        }}
      />

      {/* Barely visible architectural meridian crosshairs (Swiss gallery serenity) */}
      <svg
        width={W}
        height={H}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: enter * (1 - foldPrep * 0.4),
        }}
      >
        <line
          x1={cx}
          y1={170}
          x2={cx}
          y2={1120}
          stroke={hexRgba(PALETTE.ink, 0.08)}
          strokeWidth={1.2}
        />
        <line
          x1={76}
          y1={cy}
          x2={934}
          y2={cy}
          stroke={hexRgba(PALETTE.goldDeep, 0.12)}
          strokeWidth={1}
          strokeDasharray="4 14"
        />

        {/* Subtle outer concentric harmonic ripples (breath-paced, zero glitter) */}
        {[1, 2, 3].map((k) => {
          const r = 118 + k * 64 + breathe * k * 14;
          return (
            <circle
              key={`rip-${k}`}
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke={hexRgba(PALETTE.goldDeep, (0.24 / k) * enter)}
              strokeWidth={1.1}
            />
          );
        })}

        {/* Primary Golden Meridian Circle */}
        <circle
          cx={cx}
          cy={cy}
          r={118 + breathe * 6}
          fill={hexRgba(PALETTE.goldBright, 0.08 + breathe * 0.05)}
          stroke={mixOklab(PALETTE.goldDeep, PALETTE.gold, 0.45)}
          strokeWidth={2.4}
        />

        {/* Inner quiet Witness Dot */}
        <circle
          cx={cx}
          cy={cy}
          r={7 + breathe * 2}
          fill={PALETTE.goldDeep}
        />

        {/* Living Acoustic Silence Line flattening into a PERFECT zero-line */}
        <path
          d={wavePath}
          fill="none"
          stroke={mixOklab(PALETTE.inkSoft, PALETTE.goldDeep, flatten)}
          strokeWidth={lerp(2.6, 2.0, flatten)}
          opacity={0.82}
        />

        {/* Tiny gallery inscription right beneath the ring */}
        <text
          x={cx}
          y={cy + 178}
          fill={hexRgba(PALETTE.ink, 0.62 * prog(t, 23.1, 24.1) * (1 - prog(t, 26.2, 26.7)))}
          fontFamily={fontFamily}
          fontSize={28}
          fontWeight={600}
          textAnchor="middle"
          letterSpacing="0.16em"
        >
          मौन · ०
        </text>
      </svg>

      {/* Translucent Torn-Vellum Thought Sheets that briefly BURY the golden silence
          ("लेकिन विचारों के शोर में दब गया था") then peel gracefully upward */}
      {GHOST_SHEETS.map((sheet, idx) => {
        const pIn = easeOutCubic(prog(t, sheet.enterStart, sheet.enterEnd));
        const pOut = easeInOutCubic(prog(t, sheet.exitStart, sheet.exitEnd));
        if (pIn <= 0.001 || pOut >= 0.999) return null;

        const x = lerp(sheet.fromX, 55 + idx * 36, pIn) + lerp(0, (idx - 1) * 70, pOut);
        const y = lerp(sheet.fromY, 275 + idx * 172, pIn) + lerp(0, -1180, pOut);
        const opacity = Math.min(1, pIn * 1.1) * (1 - pOut * 0.95) * 0.92;

        return (
          <div
            key={sheet.id}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 820,
              padding: "26px 32px",
              backgroundColor: idx === 1 ? "rgba(26,23,20,0.88)" : "rgba(232,223,205,0.92)",
              border: `2.5px solid ${idx === 1 ? PALETTE.vermilion : PALETTE.ink}`,
              boxShadow: "12px 18px 40px rgba(20,18,16,0.22)",
              transform: `rotate(${(sheet.rot + pOut * -4).toFixed(2)}deg)`,
              opacity,
              display: "flex",
              flexWrap: "wrap",
              gap: "14px 24px",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            {sheet.words.map((w, wi) => (
              <span
                key={`${sheet.id}-${wi}`}
                style={{
                  fontFamily,
                  fontSize: wi % 2 === 0 ? 34 : 28,
                  fontWeight: 700,
                  color:
                    idx === 1
                      ? wi === 5
                        ? PALETTE.vermilionBright
                        : PALETTE.creamLight
                      : PALETTE.inkSoft,
                  opacity: wi % 3 === 0 ? 0.95 : 0.65,
                }}
              >
                {w}
              </span>
            ))}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
