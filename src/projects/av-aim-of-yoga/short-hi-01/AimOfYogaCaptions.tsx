import React from "react";
import { loadFont as loadMukta } from "@remotion/google-fonts/Mukta";
import { loadFont as loadNotoDevanagari } from "@remotion/google-fonts/NotoSansDevanagari";
import { loadFont as loadTiroDevanagari } from "@remotion/google-fonts/TiroDevanagariHindi";
import { useCurrentFrame } from "remotion";
import type {
  AngerHiCaptionHighlight,
  AngerHiCaptionLine,
  AngerHiCaptionStyleName,
} from "../../av-anger/short-hi-01/types";
import type { AimOfYogaCaptionPlan } from "./types";

const mukta = loadMukta("normal", {
  weights: ["600", "700"],
  subsets: ["devanagari", "latin"],
});

const notoDevanagari = loadNotoDevanagari("normal", {
  weights: ["600"],
  subsets: ["devanagari", "latin"],
});

const tiroDevanagari = loadTiroDevanagari("normal", {
  weights: ["400"],
  subsets: ["devanagari"],
});

function fontStackFor(
  styleName: AngerHiCaptionStyleName,
  familyName: string,
): string {
  if (styleName === "answer" || familyName === "Tiro Devanagari Hindi") {
    return `"${tiroDevanagari.fontFamily}", "${notoDevanagari.fontFamily}", sans-serif`;
  }
  if (styleName === "name" || familyName === "Noto Sans Devanagari") {
    return `"${notoDevanagari.fontFamily}", "${mukta.fontFamily}", sans-serif`;
  }
  return `"${mukta.fontFamily}", "${notoDevanagari.fontFamily}", sans-serif`;
}

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function mixRgb(fromHex: string, toHex: string, t: number): string {
  const [r1, g1, b1] = parseHexRgb(fromHex);
  const [r2, g2, b2] = parseHexRgb(toHex);
  const c = Math.max(0, Math.min(1, t));
  return `rgb(${Math.round(r1 + (r2 - r1) * c)}, ${Math.round(g1 + (g2 - g1) * c)}, ${Math.round(b1 + (b2 - b1) * c)})`;
}

function highlightColorAtFrame(
  frame: number,
  highlight: AngerHiCaptionHighlight,
  ivoryHex: string,
  goldHex: string,
  crimsonHex: string,
): string {
  const targetHex = highlight.color === "crimson" ? crimsonHex : goldHex;
  if (frame < highlight.startFrame || frame >= highlight.endFrameExclusive) {
    return ivoryHex;
  }
  const span = Math.max(1, highlight.fullColorFrame - highlight.startFrame);
  const linear = Math.max(
    0,
    Math.min(1, (frame - highlight.startFrame) / span),
  );
  const eased = 1 - (1 - linear) ** 3;
  return mixRgb(ivoryHex, targetHex, eased);
}

interface TokenRun {
  readonly text: string;
  readonly color: string;
}

/**
 * Splits strictly on ASCII space so Devanagari matras, conjuncts, chandrabindus,
 * and nuktas always shape cleanly across contiguous runs.
 */
function buildLineRuns(
  lineText: string,
  highlights: readonly AngerHiCaptionHighlight[],
  frame: number,
  ivoryHex: string,
  goldHex: string,
  crimsonHex: string,
): TokenRun[] {
  const tokens = lineText.split(" ");
  const tokenColors = tokens.map(() => ivoryHex);

  for (const h of highlights) {
    const hTokens = h.text.split(" ");
    const color = highlightColorAtFrame(
      frame,
      h,
      ivoryHex,
      goldHex,
      crimsonHex,
    );
    for (let start = 0; start <= tokens.length - hTokens.length; start++) {
      let ok = true;
      for (let k = 0; k < hTokens.length; k++) {
        if (tokens[start + k] !== hTokens[k]) {
          ok = false;
          break;
        }
      }
      if (ok) {
        for (let k = 0; k < hTokens.length; k++) {
          tokenColors[start + k] = color;
        }
      }
    }
  }

  const runs: TokenRun[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const word = tokens[i];
    const color = tokenColors[i];
    const prefix = i === 0 ? "" : " ";
    if (runs.length > 0 && runs[runs.length - 1].color === color) {
      const prev = runs[runs.length - 1];
      runs[runs.length - 1] = { text: `${prev.text}${prefix}${word}`, color };
    } else {
      if (prefix) runs.push({ text: prefix, color: ivoryHex });
      runs.push({ text: word, color });
    }
  }
  return runs;
}

const CaptionLineView: React.FC<{
  readonly line: AngerHiCaptionLine;
  readonly topCenterY: number;
  readonly plan: AimOfYogaCaptionPlan;
  readonly highlights: readonly AngerHiCaptionHighlight[];
  readonly frame: number;
  readonly cueStart: number;
}> = ({ line, topCenterY, plan, highlights, frame, cueStart }) => {
  if (frame < line.fromFrame) return null;

  const styleDef = plan.styles[line.style];
  const fontFamily = fontStackFor(line.style, styleDef.fontFamily);
  const runs = buildLineRuns(
    line.text,
    highlights,
    frame,
    plan.colors.ivory,
    plan.colors.gold,
    plan.colors.crimson,
  );

  // Subtle luminous emergence over 5 frames (Frame 0 already crisp & fully readable!)
  const age = Math.max(0, frame - line.fromFrame);
  const opacity = cueStart === 0 && line.fromFrame === 0
    ? 1
    : 1 - (1 - Math.min(1, age / 5)) ** 3;

  return (
    <div
      lang={plan.layout.language}
      style={{
        position: "absolute",
        left: plan.layout.centerX - plan.layout.maxWidthPx / 2,
        width: plan.layout.maxWidthPx,
        top: topCenterY,
        transform: "translateY(-50%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        opacity,
        fontFamily,
        fontWeight: styleDef.weight,
        fontSize: styleDef.fontSizePx,
        lineHeight: styleDef.lineHeight,
        letterSpacing: plan.layout.letterSpacingPx,
        whiteSpace: "nowrap",
        fontSynthesisWeight: "none",
        textShadow:
          "0 3px 12px rgba(6, 9, 20, 0.96), 0 0 28px rgba(6, 9, 20, 0.72), 0 0 18px rgba(245, 189, 85, 0.14)",
      }}
    >
      <span>
        {runs.map((run, idx) => (
          <span key={idx} style={{ color: run.color }}>
            {run.text}
          </span>
        ))}
      </span>
    </div>
  );
};

/**
 * Restrained indigo-and-gold Devanagari caption rail driven strictly by caption-plan.json.
 * Anchored in the safe lower pocket (y ≈ 1290 px) with a wide feathered #060914 falloff
 * so the 3D mathematical sculpture remains completely unobstructed above.
 */
export const AimOfYogaCaptions: React.FC<{
  readonly plan: AimOfYogaCaptionPlan;
}> = ({ plan }) => {
  const frame = useCurrentFrame();

  const activeCue = React.useMemo(() => {
    for (let i = 0; i < plan.cues.length; i++) {
      const cue = plan.cues[i];
      if (frame >= cue.startFrame && frame < cue.endFrameExclusive) {
        return cue;
      }
    }
    return null;
  }, [plan.cues, frame]);

  if (!activeCue) return null;

  const twoLines = activeCue.lines.length === 2;
  const halfSpacing = plan.layout.lineCenterSpacingPx / 2;
  const bandTop = activeCue.centerY - (twoLines ? halfSpacing : 0) - 210;
  const bandBottom = activeCue.centerY + (twoLines ? halfSpacing : 0) + 210;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: bandTop,
          height: bandBottom - bandTop,
          background:
            "linear-gradient(180deg, transparent, rgba(6, 9, 20, 0.34) 26%, rgba(6, 9, 20, 0.72) 52%, rgba(6, 9, 20, 0.34) 78%, transparent)",
        }}
      />

      {activeCue.lines.map((line, index) => {
        const lineCenterY = twoLines
          ? activeCue.centerY + (index === 0 ? -halfSpacing : halfSpacing)
          : activeCue.centerY;
        return (
          <CaptionLineView
            key={`${activeCue.id}-L${index}`}
            line={line}
            topCenterY={lineCenterY}
            plan={plan}
            highlights={activeCue.highlights}
            frame={frame}
            cueStart={activeCue.startFrame}
          />
        );
      })}
    </div>
  );
};
