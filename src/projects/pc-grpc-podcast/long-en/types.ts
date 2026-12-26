export type GroundKind = 'whiteboard' | 'midnight';

export type GrpcChapterId =
  | 'opening-whiteboard'
  | 'where-grpc-lives'
  | 'http2-and-protobuf'
  | 'browser-and-trailers'
  | 'mtls-trust-and-rotation'
  | 'friday-pitfall'
  | 'user-identity-metadata'
  | 'interceptors-and-club'
  | 'status-codes-and-scale'
  | 'proxy-and-study'
  | 'whiteboard-recap'
  | 'stream-limits-closing';

export interface GrpcChapterMeta {
  id: GrpcChapterId;
  title: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
}

export interface GrpcBeat {
  id: number;
  sceneId: string;
  chapterId: GrpcChapterId;
  chapterTitle: string;
  title: string;
  ground: GroundKind;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
  question?: string;
  spokenCue: string;
  focalElement: string;
  evidenceLabel?: string;
  captionPlacement?: 'bottom' | 'top-right';
}

export interface GrpcCaptionCue {
  id: number;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
  text: string;
  lines: string[];
  speaker?: 'A' | 'B' | 'unknown';
}

export interface GrpcTimelineData {
  title: string;
  subtitle: string;
  fps: number;
  width: number;
  height: number;
  durationSec: number;
  totalFrames: number;
  audioSrc: string;
  audioSha256: string;
  chapters: GrpcChapterMeta[];
  beats: GrpcBeat[];
  captions: GrpcCaptionCue[];
}

export interface GrpcPodcastProps {
  timeline?: GrpcTimelineData;
  audioSrc?: string;
  showCaptions?: boolean;
}

export interface BeatRenderProps {
  beat: GrpcBeat;
  localFrame: number;
  durationInFrames: number;
  absFrame: number;
}
