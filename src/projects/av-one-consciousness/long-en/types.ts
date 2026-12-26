export interface Word {
  word: string;
  start: number;
  end: number;
}
export interface Beat {
  id: number;
  start: number;
  end: number;
  text: string;
  words: Word[];
}
export interface OneTimeline {
  duration: number;
  fps: number;
  beats: Beat[];
  audioSha256: string;
  scriptSha256: string;
}
