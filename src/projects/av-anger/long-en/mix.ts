import { ANGER_FPS, ANGER_FULL_DURATION_SEC } from './theme';

// dB relative to the trimmed narration and the levelled Sound stem, respectively.
export const angerMix = {
  voiceDb: 2.1,
  scoreDb: -12,
  duckDb: 2.5,
  releaseSec: 0.62,
  attackSec: 0.48,
  fadeInSec: 3.4,
  fadeOutSec: 3.8,
};

// Trimmed seconds, relative dB. Ease between beats rather than following syllables.
const beats = [
  [0, -2], [10.673, -2], [15.22, 0], [22.716, -1.5],
  [51.038, -0.5], [83.651, 0], [122.562, -1], [150.713, -0.5],
  [162.364, -1.5], [184.062, -0.5], [206.782, 1], [219.975, 1.5],
  [239.09, 0], [253.654, 0.5], [264.717, 1.6], [280.76, 1.8],
  [288.021, -1], [306.196, -0.5], [316.725, 0.4], [325.608, 1.4],
  [ANGER_FULL_DURATION_SEC, 1.4],
];

// Longer rests in word-timestamps-trimmed.json. Keep the duck through short breaths.
const rests = [
  [4.844, 6.727], [63.362, 64.963], [81.91, 83.651], [95.979, 97.78],
  [103.804, 105.228], [120.921, 122.562], [172.913, 174.635],
  [177.197, 178.84], [184.062, 185.783], [209.785, 211.086],
  [218.293, 219.975], [237.649, 239.09], [252.113, 253.654],
  [315.445, 316.725], [324.408, 325.608],
];

const gain = (db: number) => 10 ** (db / 20);
const ease = (x: number) => (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, x)))) / 2;
export const voiceVolume = gain(angerMix.voiceDb);

export const scoreVolume = (frame: number) => {
  const t = frame / ANGER_FPS;
  const { scoreDb, duckDb, releaseSec, attackSec, fadeInSec, fadeOutSec } = angerMix;
  const remaining = ANGER_FULL_DURATION_SEC - t;
  if (t <= 0 || remaining <= 0) return 0;
  const i = beats.findIndex(([at]) => at >= t);
  const [start, from] = beats[i - 1];
  const [end, to] = beats[i];
  const level = from + (to - from) * ease((t - start) / (end - start));
  const rest = rests.find(([a, b]) => t >= a && t <= b);
  const lift = rest
    ? ease((t - rest[0]) / releaseSec) * ease((rest[1] - t) / attackSec)
    : 0;
  const fade = ease(t / fadeInSec) * ease(remaining / fadeOutSec);
  return fade * gain(scoreDb + level - duckDb * (1 - lift));
};
