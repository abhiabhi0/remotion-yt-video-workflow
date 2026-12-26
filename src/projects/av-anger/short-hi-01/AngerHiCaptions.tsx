import React from "react";
import { loadFont as loadMukta } from "@remotion/google-fonts/Mukta";
import { loadFont as loadNotoDevanagari } from "@remotion/google-fonts/NotoSansDevanagari";
import { loadFont as loadTiroDevanagari } from "@remotion/google-fonts/TiroDevanagariHindi";
import { useCurrentFrame } from "remotion";
import type {
  AngerHiCaptionCue,
  AngerHiCaptionHighlight,
  AngerHiCaptionLine,
  AngerHiCaptionPlan,
  AngerHiCaptionStyleName,
} from "./types";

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

function fontStackFor(styleName: AngerHiCaptionStyleName, familyName: string): string {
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
  const clamped = Math.max(0, Math.min(1, t));
  const r = Math.round(r1 + (r2 - r1) * clamped);
  const g = Math.round(g1 + (g2 - g1) * clamped);
  const b = Math.round(b1 + (b2 - b1) * clamped);
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Cubic ease-out tint curve: 1 - (1 - t)^3 clamped to [startFrame, fullColorFrame].
 * Returns target hex color once fullColorFrame is reached, base ivory before startFrame.
 */
function highlightColorAtFrame(
  frame: number,
  highlight: AngerHiCaptionHighlight,
  ivoryHex: string,
  goldHex: string,
  crimsonHex: string,
): string {
  const targetHex = highlight.color === "crimson" ? crimsonHex : goldHex;
  if (frame < highlight.startFrame) return ivoryHex;
  if (frame >= highlight.endFrameExclusive) return ivoryHex;
  const span = Math.max(1, highlight.fullColorFrame - highlight.startFrame);
  const linear = Math.max(0, Math.min(1, (frame - highlight.startFrame) / span));
  const eased = 1 - (1 - linear) ** 3;
  return mixRgb(ivoryHex, targetHex, eased);
}

interface TokenRun {
  readonly text: string;
  readonly color: string;
}

/**
 * Splits a caption line into whole space-delimited Devanagari words without ever
 * splitting grapheme clusters, matras, conjuncts, or nuktas. Applies highlight tints
 * across matching contiguous whole-word spans.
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
    const color = highlightColorAtFrame(frame, h, ivoryHex, goldHex, crimsonHex);
    for (let start = 0; start <= tokens.length - hTokens.length; start++) {
      let matches = true;
      for (let k = 0; k < hTokens.length; k++) {
        if (tokens[start + k] !== hTokens[k]) {
          matches = false;
          break;
        }
      }
      if (matches) {
        for (let k = 0; k < hTokens.length; k++) {
          tokenColors[start + k] = color;
        }
      }
    }
  }

  // Merge adjacent tokens sharing the same color into clean runs with literal spaces
  // so Devanagari shaping and kerning stay completely natural across multi-word runs.
  const runs: TokenRun[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const word = tokens[i];
    const color = tokenColors[i];
    const prefix = i === 0 ? "" : " ";
    if (runs.length > 0 && runs[runs.length - 1].color === color) {
      const prev = runs[runs.length - 1];
      runs[runs.length - 1] = { text: `${prev.text}${prefix}${word}`, color };
    } else {
      if (prefix) {
        runs.push({ text: prefix, color: ivoryHex });
      }
      runs.push({ text: word, color });
    }
  }
  return runs;
}

/**
 * Estimates feathered scrim strength by visual band so bright footage (morning room,
 * white book page, daylight hands) maintains >= 4.5:1 contrast while dark espresso
 * archive cards stay subtle without dark patches.
 */
function scrimStrengthForCue(cue: AngerHiCaptionCue, frame: number): number {
  if (cue.id === "C01") return 0.76; // Sunlit rug above the split
  if (cue.id === "C02") return 0.78; // Bright sari edge beside shrine palms
  if (cue.id === "C03") return 0.74; // Bright white book page
  if (cue.id === "C13" || cue.id === "C14" || cue.id === "C15") return 0.34; // Archive matte
  if (cue.id === "C16" || cue.id === "C17" || cue.id === "C18") return 0.76; // Defocused light page
  if (cue.id === "C19" || cue.id === "C20") return 0.34; // Archive matte
  if (cue.id === "C24" || cue.id === "C25" || cue.id === "C26") return 0.70; // Bright amber rim below the wick
  if (cue.id === "C29" || cue.id === "C30") return 0.78; // Bright aarti flame behind lower text
  if (cue.id === "C31" || cue.id === "C32" || cue.id === "C33") return 0.76; // Bright meditation room
  if (cue.id === "C36" || cue.id === "C37") return 0.68; // Backlit hands
  if (cue.id === "C38" || cue.id === "C40") return 0.56; // Upper field over stone
  if (frame >= 240 && frame < 409) return 0.76; // Pale curtain behind the bowed profile
  return 0.64;
}

const CaptionLineView: React.FC<{
  readonly line: AngerHiCaptionLine;
  readonly topCenterY: number;
  readonly plan: AngerHiCaptionPlan;
  readonly highlights: readonly AngerHiCaptionHighlight[];
  readonly frame: number;
}> = ({ line, topCenterY, plan, highlights, frame }) => {
  if (frame < line.fromFrame) {
    return null;
  }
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
        fontFamily,
        fontWeight: styleDef.weight,
        fontSize: styleDef.fontSizePx,
        lineHeight: styleDef.lineHeight,
        letterSpacing: plan.layout.letterSpacingPx,
        whiteSpace: "nowrap",
        fontSynthesisWeight: "none",
        textShadow: "0 3px 9px rgba(10, 6, 5, 0.90), 0 1px 22px rgba(10, 6, 5, 0.52)",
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
 * Episode-scoped Hindi caption rail driven strictly by caption-plan.json and global frame.
 * Zero character splitting, zero Shiva/VBT keyword leakage, zero layout shift on row 2 arrival.
 */
export const AngerHiCaptions: React.FC<{
  readonly plan: AngerHiCaptionPlan;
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

  if (!activeCue) {
    return null;
  }

  const twoLines = activeCue.lines.length === 2;
  const halfSpacing = plan.layout.lineCenterSpacingPx / 2;
  const scrimAlpha = scrimStrengthForCue(activeCue, frame);

  // Wide feathered espresso falloff extending ~210 px above and below active line centers
  // (smooth bell stops avoid any visible horizontal band edge on bright footage).
  const bandTop = activeCue.centerY - (twoLines ? halfSpacing : 0) - 210;
  const bandBottom = activeCue.centerY + (twoLines ? halfSpacing : 0) + 210;
  const bandHeight = bandBottom - bandTop;
  // Carry the shadow through the moving split instead of exposing a second
  // bright strip of rug between the caption and the knuckles.
  const gradient = activeCue.id === "C01"
    ? `linear-gradient(180deg, transparent, rgba(16, 11, 9, ${scrimAlpha}) 49%, rgba(16, 11, 9, 0.82) 80%, transparent)`
    : `linear-gradient(180deg, transparent, rgba(16, 11, 9, ${scrimAlpha * 0.42}) 26%, rgba(16, 11, 9, ${scrimAlpha}) 50%, rgba(16, 11, 9, ${scrimAlpha * 0.42}) 74%, transparent)`;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      {/* Feathered espresso gradient for legibility without rectangular edges */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: bandTop,
          height: bandHeight,
          background: gradient,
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
          />
        );
      })}
    </div>
  );
};
