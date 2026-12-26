import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { StoryProps } from '../PortraitStory';

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (value: number) => value * value * (3 - 2 * value);
const between = (time: number, start: number, end: number) =>
  ease(interpolate(time, [start, end], [0, 1], clamp));

const Cloud = ({x, y, size, opacity, flip = false}: {
  x: number;
  y: number;
  size: number;
  opacity: number;
  flip?: boolean;
}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -size : size} ${size})`} opacity={opacity}>
    <path d="M-274 76 C-329 75 -348 48 -334 18 C-327 1 -307 -8 -284 -8 C-295 -53 -263 -82 -218 -78 C-206 -136 -147 -162 -99 -130 C-69 -177 4 -171 24 -119 C70 -145 119 -122 124 -82 C169 -88 209 -63 211 -27 C253 -28 285 -1 278 28 C271 61 238 76 194 76 Z" fill="url(#cloudShade)" />
    <path d="M-279 8 C-283 -30 -251 -55 -216 -50 C-203 -100 -147 -128 -100 -98 C-66 -145 -6 -140 16 -95 C59 -116 97 -98 105 -68" fill="none" stroke="#fff5df" strokeWidth="5" strokeLinecap="round" opacity=".6" />
    <path d="M-277 52 Q-190 65 -110 52 T35 54 T218 49" fill="none" stroke="#e6d9cf" strokeWidth="4" opacity=".3" />
  </g>
);

export const PassingClouds = ({captions}: StoryProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const time = frame / fps;
  const cue = captions.find(c => c.startMs <= time * 1000 && c.endMs > time * 1000);
  const opening = between(time, 10.6, 16.4);
  const settle = between(time, 17, 23);
  const drift = time * (1 - .35 * settle);
  const left = -opening * 215;
  const right = opening * 215;
  return (
    <AbsoluteFill style={{overflow: "hidden", background: "#2b5f80"}}>
      <Audio src={staticFile("av-english-shorts/short-en-05/voiceover.wav")} />
      <Audio src={staticFile("av-english-shorts/short-en-05/bgm.mp3")} volume={0.05} />
      <svg viewBox="0 0 1080 1920" style={{position:"absolute", width:"100%", height:"100%"}}>
        <defs>
          <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#203d64"/>
            <stop offset=".52" stopColor="#5994b2"/>
            <stop offset="1" stopColor="#f0c39c"/>
          </linearGradient>
          <linearGradient id="cloudShade" x1="0" x2=".15" y1="0" y2="1">
            <stop stopColor="#fff5e8"/>
            <stop offset=".55" stopColor="#e5dbd7"/>
            <stop offset="1" stopColor="#a5b0c0"/>
          </linearGradient>
          <radialGradient id="light">
            <stop stopColor="#fff4d2" stopOpacity=".8"/>
            <stop offset="1" stopColor="#fff4d2" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#sky)"/>
        <circle cx="540" cy="720" r={330 + opening * 110} fill="url(#light)" opacity={.25 + opening * .3}/>
        <Cloud x={-40 + drift * 7 + left} y={275} size={1.7} opacity={.6} />
        <Cloud x={950 - drift * 4 + right} y={490} size={1.9} opacity={.58} flip />
        <Cloud x={90 + drift * 6 + left} y={745} size={1.55} opacity={.92} />
        <Cloud x={1000 - drift * 5 + right} y={830} size={1.65} opacity={.94} flip />
        <Cloud x={110 + drift * 3 + left * .7} y={1120} size={1.9} opacity={.84} />
        <Cloud x={950 - drift * 4 + right * .7} y={1190} size={1.8} opacity={.78} flip />
        <path d="M0 1550 Q160 1480 300 1545 Q470 1470 620 1540 Q840 1455 1080 1515 L1080 1920 H0Z" fill="#344e5f" opacity=".3"/>
      </svg>
      <AbsoluteFill style={{background:"linear-gradient(transparent 48%, rgba(18,33,52,.7) 77%, rgba(18,33,52,.55))"}}/>
      {cue && (
        <div style={{
          position:"absolute", top:1320, left:80, right:120, minHeight:220,
          display:"flex", alignItems:"center", justifyContent:"center",
          textAlign:"center", font:"72px Georgia, serif", lineHeight:1.13,
          textShadow:"0 3px 14px #13283c, 0 2px 5px #13283c",
          color:"#fffaf0", textWrap:"balance",
        }}>
          <span>{cue.text.split(/\b(clouds?|sky|thoughts?|awareness|attention)\b/gi).map((part,i) =>
            <span key={i} style={{color:i%2 ? "#ffe1ad" : "#fffaf0", fontStyle:i%2 ? "italic" : "normal"}}>{part}</span>
          )}</span>
        </div>
      )}
    </AbsoluteFill>
  );
};
