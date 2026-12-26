import React from "react";
import { Img, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import type { AngerHiAssetLedgerItem, AngerHiShot } from "./types";
import { repoPathToStaticFile } from "./validation";

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

/** Looks up source dimensions for exact subpixel full-height placement. */
function getSourceSize(
  assetId: string,
  ledgerMap: ReadonlyMap<string, AngerHiAssetLedgerItem>,
): { readonly width: number; readonly height: number } {
  const entry = ledgerMap.get(assetId);
  if (!entry) {
    throw new Error(`[anger-hi] Missing ledger entry for assetId: ${assetId}`);
  }
  if (entry.imageSizePx) {
    return { width: entry.imageSizePx[0], height: entry.imageSizePx[1] };
  }
  if (entry.probe?.width && entry.probe?.height) {
    return { width: entry.probe.width, height: entry.probe.height };
  }
  throw new Error(`[anger-hi] Missing dimensions for assetId: ${assetId}`);
}

/** Subtle mood-aligned CSS color grade per visual-style-guide.md (no harsh HDR or crushed skin). */
function colorFilterForShot(shotId: string, role: "main" | "overlay" = "main"): string {
  if (shotId === "H01" && role === "overlay") {
    return "brightness(0.92) contrast(1.06) saturate(0.95)";
  }
  switch (shotId) {
    case "H01":
    case "H15":
      // Deepen bright morning room softly without flattening skin
      return "brightness(0.90) contrast(1.08) saturate(0.94) sepia(0.05)";
    case "H02":
    case "H14":
      // Authentic devotional warmth preserving orange fire edges
      return "brightness(0.94) contrast(1.06) saturate(1.04)";
    case "H03":
      return "brightness(0.92) contrast(1.05) saturate(0.92)";
    case "H04":
      // Subtle cool shift when phone enters
      return "brightness(0.92) contrast(1.08) saturate(0.84) hue-rotate(-5deg)";
    case "H05":
    case "H16":
      // Natural fist tone — save crimson exclusively for spoken words
      return "brightness(0.94) contrast(1.06) saturate(0.96)";
    case "H06":
      // Muted cool regret without washing out brow/hand contact
      return "brightness(0.88) contrast(1.05) saturate(0.76)";
    case "H07":
    case "H09":
      // Archival monochrome — never colorize
      return "grayscale(1) contrast(1.04) brightness(0.97)";
    case "H08":
      // Output-space 7 px defocus so book copy stays soft & unreadable
      return "blur(7px) brightness(0.91) contrast(1.04) saturate(0.88)";
    case "H10":
    case "H12":
    case "H13":
      return "brightness(0.91) contrast(1.07) saturate(0.88)";
    case "H11":
      // Pure natural flame on black
      return "brightness(1) contrast(1.04) saturate(1.02)";
    case "H17":
      // Backlit opening fingers
      return "brightness(0.95) contrast(1.06) saturate(1.02)";
    case "H18":
      // Natural green plant & clear cracked stone fissure
      return "brightness(0.92) contrast(1.07) saturate(1.05)";
    default:
      return "none";
  }
}

interface PlacedMediaProps {
  readonly type: "video" | "image";
  readonly src: string;
  readonly trimBeforeAt30Fps: number | null;
  readonly playbackRate: number | null;
  readonly style: React.CSSProperties;
}

const PlacedMedia: React.FC<PlacedMediaProps> = ({
  type,
  src,
  trimBeforeAt30Fps,
  playbackRate,
  style,
}) => {
  if (type === "image") {
    return <Img src={staticFile(src)} style={style} />;
  }
  return (
    <OffthreadVideo
      src={staticFile(src)}
      muted
      volume={0}
      trimBefore={trimBeforeAt30Fps ?? 0}
      playbackRate={playbackRate ?? 1}
      style={style}
    />
  );
};

export const AngerHiShotView: React.FC<{
  readonly shot: AngerHiShot;
  readonly ledgerMap: ReadonlyMap<string, AngerHiAssetLedgerItem>;
}> = ({ shot, ledgerMap }) => {
  // Inside <Sequence>, useCurrentFrame() is local (0..durationInFrames-1);
  // derive global frame once so all blueprint keyframes match verbatim.
  const localFrame = useCurrentFrame();
  const globalFrame = shot.startFrame + localFrame;
  const src = repoPathToStaticFile(shot.path);
  const { width: srcW, height: srcH } = getSourceSize(shot.assetId, ledgerMap);
  const crop = shot.verticalCrop;
  const filter = colorFilterForShot(shot.id, "main");

  // --- Mode 1: Split opening upper window + animated lower fist mask (H01) ---
  if (crop.mode === "upper-window" && crop.sourceRectPx && crop.destRectPx) {
    const [sx, sy, sw, sh] = crop.sourceRectPx;
    const [dx, dy, dw, dh] = crop.destRectPx;
    const scaleX = dw / sw;
    const scaleY = dh / sh;

    const overlay = shot.overlay;
    let overlayNode: React.ReactNode = null;
    let seamY = 1080;

    if (
      overlay &&
      overlay.verticalCrop.sourceRectPx &&
      overlay.verticalCrop.destRectPx
    ) {
      const [osx, osy, osw, osh] = overlay.verticalCrop.sourceRectPx;
      const [odx, ody, odw, odh] = overlay.verticalCrop.destRectPx;
      const oScaleX = odw / osw;
      const oScaleY = odh / osh;
      const oSize = getSourceSize(overlay.assetId, ledgerMap);

      // Ease horizontal split boundary from y=1080 -> y=1000 over global f26..f34
      const t = smoothstep((globalFrame - 26) / (34 - 26));
      seamY = 1080 + (1000 - 1080) * t;
      const clipTop = Math.max(0, seamY - ody);

      overlayNode = (
        <div
          style={{
            position: "absolute",
            left: odx,
            top: ody,
            width: odw,
            height: odh,
            overflow: "hidden",
            clipPath: `inset(${clipTop}px 0px 0px 0px)`,
          }}
        >
          <PlacedMedia
            type={overlay.type}
            src={repoPathToStaticFile(overlay.path)}
            trimBeforeAt30Fps={overlay.trimBeforeAt30Fps}
            playbackRate={overlay.playbackRate}
            style={{
              position: "absolute",
              left: -osx * oScaleX,
              top: -osy * oScaleY,
              width: oSize.width * oScaleX,
              height: oSize.height * oScaleY,
              maxWidth: "none",
              maxHeight: "none",
              filter: colorFilterForShot(shot.id, "overlay"),
            }}
          />
        </div>
      );
    }

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#100B09",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: dx,
            top: dy,
            width: dw,
            height: dh,
            overflow: "hidden",
          }}
        >
          <PlacedMedia
            type={shot.type}
            src={src}
            trimBeforeAt30Fps={shot.trimBeforeAt30Fps}
            playbackRate={shot.playbackRate}
            style={{
              position: "absolute",
              left: -sx * scaleX,
              top: -sy * scaleY,
              width: srcW * scaleX,
              height: srcH * scaleY,
              maxWidth: "none",
              maxHeight: "none",
              filter,
            }}
          />
        </div>

        {overlayNode}

        {/* Subtle soft seam feather where the two photographic planes meet */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: seamY - 26,
            height: 52,
            background:
              "linear-gradient(180deg, rgba(16, 11, 9, 0) 0%, rgba(16, 11, 9, 0.55) 50%, rgba(16, 11, 9, 0) 100%)",
            pointerEvents: "none",
          }}
        />
      </div>
    );
  }

  // --- Mode 2: Full-frame archival monochrome portrait on espresso matte (H07, H09) ---
  if (crop.mode === "contain-on-matte") {
    const [cx, cy] = crop.frameCenterPx ?? [505, 660];
    const wStart = crop.widthStartPx ?? 840;
    const wEnd = crop.widthEndPx ?? wStart;

    let photoWidth = wStart;
    if (shot.id === "H07") {
      // Single restrained smoothstep push 842 -> 888 px over f409..f490, then hold
      const t = smoothstep((globalFrame - 409) / (490 - 409));
      photoWidth = wStart + (wEnd - wStart) * t;
    }
    const photoHeight = photoWidth * (srcH / srcW);

    // Single 2 px antique gold rule at y=1050, centered at x=505 (x365..x645 = 280 px)
    let ruleWidth = 280;
    if (shot.id === "H09") {
      // Retract rule symmetrically to zero over f617..f623 on "बेतुका है।"
      const t = smoothstep((globalFrame - 617) / (623 - 617));
      ruleWidth = 280 * (1 - t);
    }

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 90% 70% at 47% 36%, #1C1410 0%, #17100D 52%, #100B09 100%)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: cx - photoWidth / 2,
            top: cy - photoHeight / 2,
            width: photoWidth,
            height: photoHeight,
            boxShadow: "0 20px 64px rgba(0, 0, 0, 0.55)",
            overflow: "hidden",
          }}
        >
          <Img
            src={staticFile(src)}
            style={{
              width: "100%",
              height: "100%",
              display: "block",
              filter,
            }}
          />
        </div>

        {/* Single 2 px antique gold matte rule at y=1050 */}
        {ruleWidth > 0.5 ? (
          <div
            style={{
              position: "absolute",
              left: 505 - ruleWidth / 2,
              top: 1050,
              width: ruleWidth,
              height: 2,
              backgroundColor: "#C6A15B",
              opacity: 0.9,
            }}
          />
        ) : null}
      </div>
    );
  }

  // --- Mode 3: Exact subpixel full-height 9:16 crop (zero extra zoom on moving footage) ---
  const fx = crop.fx ?? 0.5;
  const scale = 1920 / srcH;
  const activeSrcWidth = srcH * (9 / 16);
  const srcLeft = clamp(fx * srcW - activeSrcWidth / 2, 0, Math.max(0, srcW - activeSrcWidth));
  // Slight 1.04 overscan ONLY on H08 so CSS blur(7px) never shows dark border bleed
  const blurPadScale = shot.id === "H08" ? 1.04 : 1.0;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#100B09",
        overflow: "hidden",
      }}
    >
      <PlacedMedia
        type={shot.type}
        src={src}
        trimBeforeAt30Fps={shot.trimBeforeAt30Fps}
        playbackRate={shot.playbackRate}
        style={{
          position: "absolute",
          left: -srcLeft * scale,
          top: 0,
          width: srcW * scale,
          height: 1920,
          maxWidth: "none",
          maxHeight: "none",
          transform: blurPadScale !== 1 ? `scale(${blurPadScale})` : undefined,
          transformOrigin: "center center",
          filter,
        }}
      />

      {/* Subtle localized dark gradient under top/bottom edges on bright growth clip */}
      {shot.id === "H18" ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: 620,
            background:
              "linear-gradient(180deg, rgba(16, 11, 9, 0.58) 0%, rgba(16, 11, 9, 0.34) 55%, rgba(16, 11, 9, 0) 100%)",
            pointerEvents: "none",
          }}
        />
      ) : null}
    </div>
  );
};
