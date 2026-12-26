export type GunasActId =
  | 'opening'
  | 'inversion'
  | 'misery'
  | 'three-gunas'
  | 'witness'
  | 'sadhana'
  | 'detachment';

export interface GunasEmphasisCue {
  /** Beat index (1-based) this emphasis cue belongs to. */
  beatId: number;
  /** Exact contiguous spoken phrase to display. */
  text: string;
  /** Measured phrase onset in seconds (from voiceover.wav). */
  onsetSec: number;
  /** Exclusive clear time in seconds. */
  endSec: number;
  /** Rounded onset frame at 30 fps. */
  onsetFrame: number;
  /** Exclusive clear frame at 30 fps. */
  endFrame: number;
  /** Placement zone keeping 8% margins and bottom 20% caption zone clear. */
  placement: 'upper' | 'left' | 'right' | 'center' | 'lower-left-safe';
}

export interface GunasBeat {
  /** 1-based beat index (1..79). */
  id: number;
  act: GunasActId;
  /** Beat start in seconds (from voiceover.wav). */
  startSec: number;
  /** Exclusive beat end in seconds (next beat start, or 323.605034 for beat 79). */
  endSec: number;
  /** Rounded absolute start frame at 30 fps. */
  startFrame: number;
  /** Exclusive rounded absolute end frame at 30 fps (9709 for beat 79). */
  endFrame: number;
  /** Visual direction summary from score. */
  direction: string;
  /** Optional spoken emphasis cue bound to this beat. */
  emphasis: GunasEmphasisCue | null;
}

export interface GunasCaptionCue {
  id: number;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
  text: string;
}

export interface GunasWordTiming {
  index: number;
  word: string;
  startSec: number;
  endSec: number;
}

export interface GunasTimelineData {
  title: string;
  bookTitle: string;
  teacher: string;
  editor: string;
  publisher: string;
  fps: number;
  durationSec: number;
  totalFrames: number;
  audioSrc: string;
  audioSha256: string;
  beats: GunasBeat[];
  captions: GunasCaptionCue[];
  words: GunasWordTiming[];
}

export interface GunasEpisodeProps {
  timeline?: GunasTimelineData;
  audioSrc?: string;
  showCaptions?: boolean;
  /** Optional room tone volume (0 = clean voice default). */
  roomToneVolume?: number;
  bgmVolume?: number;
}
