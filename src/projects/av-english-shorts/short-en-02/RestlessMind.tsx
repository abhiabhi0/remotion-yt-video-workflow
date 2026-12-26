import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { StoryProps } from '../PortraitStory';

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const fade = (t: number, a: number, b: number) =>
  interpolate(t, [a, a + 0.6, b - 0.6, b], [0, 1, 1, 0], clamp);

const Glyph = ({kind}: {kind: number}) => {
  const paths = [
    <><rect x="-38" y="-24" width="76" height="48" rx="7"/><path d="M-16 -24v-12h32v12 M-38 -3h76 M-5 -3v8h10v-8"/></>,
    <><rect x="-30" y="-36" width="60" height="74" rx="6"/><path d="M-15 -14h30 M-15 0h30 M-15 14h19"/></>,
    <><circle cx="-17" cy="-12" r="13"/><circle cx="18" cy="-12" r="13"/><path d="M-40 30c1-21 12-27 23-27s22 6 23 27 M0 30c2-21 8-27 18-27s22 6 23 27"/></>,
    <><circle r="32"/><path d="M0 -20v22l15 9"/></>,
    <><path d="M-29 -28h58v58h-58z M-29 -12h58 M-15 -38v18 M15 -38v18 M-15 3h8 M5 3h8 M-15 16h8"/></>,
  ];
  return <g fill="none" stroke="#f7d6a8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{paths[kind]}</g>;
};

export const RestlessMind = ({captions}: StoryProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cue = captions.find(c => c.startMs <= t*1000 && c.endMs > t*1000);
  const pause = interpolate(t, [36, 41, 46], [1, .35, .18], clamp);
  const orb = t < 15.8 ? Math.min(4, Math.floor(Math.max(0, t - 4.1)/1.5)) : Math.floor((t - 15.8)/3.3)%5;
  const thoughtOpacity = fade(t, 3.9, 40.5);
  const halo = interpolate(t, [37, 44, 52], [.15, .6, 1], clamp);
  return <AbsoluteFill style={{background:"#101a29", overflow:"hidden", color:"#f6eee1"}}>
    <Audio src={staticFile("av-english-shorts/short-en-02/voiceover.wav")} />
    <Audio src={staticFile("av-english-shorts/short-en-02/bgm.mp3")} volume={0.05} />
    <AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 40%, #253d4d 0%, #152838 42%, #0c1522 100%)"}}/>
    <svg viewBox="0 0 1080 1920" style={{position:"absolute",width:"100%",height:"100%"}}>
      <defs>
        <radialGradient id="warm"><stop stopColor="#e4ad70" stopOpacity=".32"/><stop offset="1" stopColor="#e4ad70" stopOpacity="0"/></radialGradient>
        <linearGradient id="figure" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c5a79a"/><stop offset="1" stopColor="#685c69"/></linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="10"/></filter>
      </defs>
      <circle cx="540" cy="720" r={360+10*Math.sin(t*.7)} fill="url(#warm)" opacity={.45+halo*.55}/>
      <g opacity={thoughtOpacity}>
        {[0,1,2,3,4].map((i)=>{
          const angle=(t*.48*pause+i*Math.PI*2/5)-Math.PI/2;
          const x=540+Math.cos(angle)*320, y=655+Math.sin(angle)*225;
          const active=orb===i;
          return <g key={i} transform={`translate(${x} ${y})`} opacity={active?1:.38}>
            <circle r={active?64:49} fill={active?"#aa7955":"#314656"} stroke="#ddbc95" strokeWidth="2"/>
            <g transform="scale(.72)"><Glyph kind={i}/></g>
          </g>
        })}
        <ellipse cx="540" cy="655" rx="320" ry="225" fill="none" stroke="#ddbc95" strokeWidth="2" strokeDasharray="3 14" opacity=".38"/>
      </g>
      <g transform={`translate(540 970) translate(0 ${Math.sin(t*1.2)*2})`}>
        <ellipse cy="242" rx="270" ry="26" fill="#060e18" opacity=".45"/>
        <path d="M-205 220 Q-205 130 -133 106 L-67 83 Q-48 73 -46 38 L46 38 Q48 73 67 83 L133 106 Q205 130 205 220Z" fill="url(#figure)"/>
        <path d="M-90 162 Q-33 196 0 164 Q33 196 90 162 L139 220 H-139Z" fill="#314e59"/>
        <path d="M-74 -73 Q-77 -166 0 -169 Q77 -166 74 -73 Q72 -6 45 32 Q22 59 0 61 Q-22 59 -45 32 Q-72 -6 -74 -73Z" fill="#d2ab92"/>
        <path d="M-74 -73 Q-95 -164 -38 -184 Q18 -209 60 -167 Q87 -135 74 -66 Q57 -112 48 -125 Q-5 -110 -60 -128Z" fill="#1a2531"/>
        <path d="M-45 -52 Q-31 -46 -18 -52 M18 -52 Q31 -46 45 -52 M-11 6 Q0 11 11 6" stroke="#68565a" strokeWidth="4" fill="none" strokeLinecap="round"/>
      </g>
      <g opacity={halo} transform="translate(540 640)">
        <circle r={145+5*Math.sin(t)} fill="none" stroke="#e6c58e" strokeWidth="2" opacity=".55"/>
        <circle r="14" fill="#f8dfb2" filter="url(#glow)"/>
        <circle r="5" fill="#fff4d4"/>
      </g>
    </svg>
    {cue && <div style={{position:"absolute",top:1370,left:90,right:120,minHeight:200,display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",font:"72px Georgia, serif",lineHeight:1.13,textShadow:"0 3px 14px #07111b",color:"#fff8eb",textWrap:"balance"}}>{cue.text}</div>}
  </AbsoluteFill>;
};
