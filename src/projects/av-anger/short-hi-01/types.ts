export type AngerHiShotCropMode =
  | "upper-window"
  | "full-height"
  | "contain-on-matte"
  | "masked-lower-window";

export interface AngerHiVerticalCrop {
  readonly mode: AngerHiShotCropMode;
  readonly fx?: number;
  readonly fy?: number;
  readonly sourceRectPx?: readonly [number, number, number, number];
  readonly destRectPx?: readonly [number, number, number, number];
  readonly maskTopPx?: readonly (readonly [number, number])[];
  readonly frameCenterPx?: readonly [number, number];
  readonly widthStartPx?: number;
  readonly widthEndPx?: number;
}

export interface AngerHiShotOverlay {
  readonly assetId: string;
  readonly path: string;
  readonly type: "image" | "video";
  readonly sourceInSec: number | null;
  readonly sourceOutSecExclusive: number | null;
  readonly trimBeforeAt30Fps: number | null;
  readonly playbackRate: number | null;
  readonly muted: boolean;
  readonly verticalCrop: AngerHiVerticalCrop;
}

export interface AngerHiCaptionTreatment {
  readonly cueId: string;
  readonly centerY: number;
  readonly styles: readonly AngerHiCaptionStyleName[];
  readonly continuesFromPrevious: boolean;
}

export interface AngerHiTransitionIn {
  readonly type: string;
  readonly frame: number;
  readonly overlapFrames: number;
  readonly direction: string;
}

export interface AngerHiShot {
  readonly id: string;
  readonly title: string;
  readonly startFrame: number;
  readonly endFrameExclusive: number;
  readonly startSec: number;
  readonly endSecExclusive: number;
  readonly durationInFrames: number;
  readonly firstWord: number;
  readonly lastWord: number;
  readonly spokenStartSec: number;
  readonly spokenEndSec: number;
  readonly narration: string;
  readonly phraseIds: readonly number[];
  readonly emotionalPurpose: string;
  readonly assetId: string;
  readonly path: string;
  readonly type: "video" | "image";
  readonly sourceInSec: number | null;
  readonly sourceOutSecExclusive: number | null;
  readonly trimBeforeAt30Fps: number | null;
  readonly playbackRate: number | null;
  readonly muted: boolean;
  readonly verticalCrop: AngerHiVerticalCrop;
  readonly focalPoint: string;
  readonly cameraMovement: string;
  readonly animation: string;
  readonly captionTreatment: readonly AngerHiCaptionTreatment[];
  readonly transitionIn: AngerHiTransitionIn;
  readonly retentionPurpose: string;
  readonly implementationNotes: string;
  readonly overlay?: AngerHiShotOverlay;
  readonly preferredAssetId?: string;
  readonly preferredStatus?: string;
  readonly binding?: string;
}

export interface AngerHiAssetProbe {
  readonly width?: number;
  readonly height?: number;
  readonly r_frame_rate?: string;
  readonly avg_frame_rate?: string;
  readonly duration?: string;
  readonly nb_frames?: string;
}

export interface AngerHiAssetLedgerItem {
  readonly assetId: string;
  readonly provider: string;
  readonly creator: string;
  readonly sourceUrl: string;
  readonly license: string;
  readonly attributionRequired: boolean;
  readonly remainingRestrictions: string;
  readonly aiGenerated: boolean;
  readonly path: string;
  readonly originalPath: string;
  readonly sha256: string;
  readonly probe?: AngerHiAssetProbe;
  readonly imageSizePx?: readonly [number, number];
}

export interface AngerHiShotPlan {
  readonly slot: string;
  readonly compositionId: string;
  readonly episode: "anger-hi";
  readonly width: number;
  readonly height: number;
  readonly fps: number;
  readonly durationInFrames: number;
  readonly voiceover: {
    readonly path: string;
    readonly durationSec: number;
    readonly samplesPerChannel: number;
    readonly sampleRate: number;
    readonly volume: number;
    readonly sha256: string;
  };
  readonly script: {
    readonly path: string;
    readonly sha256: string;
  };
  readonly captionFile: string;
  readonly shots: readonly AngerHiShot[];
  readonly assetLedger: readonly AngerHiAssetLedgerItem[];
}

export type AngerHiCaptionStyleName =
  | "body"
  | "opening"
  | "question"
  | "name"
  | "answer"
  | "final";

export type AngerHiHighlightColor = "gold" | "crimson";

export interface AngerHiCaptionStyle {
  readonly fontFamily: string;
  readonly weight: number;
  readonly fontSizePx: number;
  readonly lineHeight: number;
}

export interface AngerHiCaptionLine {
  readonly text: string;
  readonly fromFrame: number;
  readonly style: AngerHiCaptionStyleName;
}

export interface AngerHiCaptionHighlight {
  readonly firstWord: number;
  readonly lastWord: number;
  readonly text: string;
  readonly spokenStartSec: number;
  readonly spokenEndSec: number;
  readonly startFrame: number;
  readonly fullColorFrame: number;
  readonly endFrameExclusive: number;
  readonly color: AngerHiHighlightColor;
  readonly animation: "tint";
}

export interface AngerHiCaptionCue {
  readonly id: string;
  readonly startFrame: number;
  readonly endFrameExclusive: number;
  readonly startSec: number;
  readonly endSecExclusive: number;
  readonly phraseIds: readonly number[];
  readonly firstWord: number;
  readonly lastWord: number;
  readonly centerY: number;
  readonly lines: readonly AngerHiCaptionLine[];
  readonly highlights: readonly AngerHiCaptionHighlight[];
}

export interface AngerHiCaptionPlan {
  readonly slot: string;
  readonly compositionId: string;
  readonly episode: "anger-hi";
  readonly width: number;
  readonly height: number;
  readonly fps: number;
  readonly durationInFrames: number;
  readonly colors: {
    readonly ivory: string;
    readonly gold: string;
    readonly crimson: string;
    readonly matte: string;
  };
  readonly styles: Readonly<Record<AngerHiCaptionStyleName, AngerHiCaptionStyle>>;
  readonly layout: {
    readonly centerX: number;
    readonly maxWidthPx: number;
    readonly topLimit: number;
    readonly bottomLimit: number;
    readonly lineCenterSpacingPx: number;
    readonly language: string;
    readonly fallback: string;
    readonly letterSpacingPx: number;
    readonly primaryColor: string;
  };
  readonly cues: readonly AngerHiCaptionCue[];
}

export interface AngerHiPlans {
  readonly shotPlan: AngerHiShotPlan;
  readonly captionPlan: AngerHiCaptionPlan;
}
