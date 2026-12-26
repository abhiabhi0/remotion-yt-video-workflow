import React from 'react';
import {AbsoluteFill} from 'remotion';

const fade = (frame:number, start:number, duration:number) =>
  Math.max(0,Math.min(1,(frame-start)/duration));
const gold='#dfb56b';
const ivory='#fff0d0';

const Observer = () => <g fill="none" stroke={gold} strokeWidth="3.5">
  <path d="M-78 0Q0 -84 78 0Q0 84 -78 0Z"/>
  <circle r="23"/><circle r="9" fill={gold} stroke="none"/>
</g>;

const World = () => <g fill="none" stroke={gold} strokeWidth="3.5" strokeLinejoin="round">
  <path d="M-87 39L-37 -34L-16 -5L10 -49L84 39ZM-52 -12L-38 -4L-30 -16M-4 -26L12 -16L20 -29"/>
  <circle cx="59" cy="-38" r="12"/>
</g>;

const Perception:React.FC<{frame:number;unified:boolean}> = ({frame,unified}) => {
  const first=unified?2488:1141;
  const next=unified?2566:1300;
  const enclosure=unified?fade(frame,2595,76):0;
  return <g>
    <g opacity={fade(frame,first,28)} transform="translate(697 533)"><Observer/>
      <text y="120">{unified?'Sense of “I”':'Observer'}</text>
    </g>
    <g opacity={fade(frame,next,28)} transform="translate(1223 533)"><World/>
      <text y="120">{unified?'Sense of the world':'World'}</text>
    </g>
    {unified && <>
      <rect x="436" y="360" width="1048" height="375" rx="185" fill="none" stroke={gold} strokeWidth="3" pathLength="1" strokeDasharray="1" strokeDashoffset={1-enclosure}/>
      <text x="960" y="308" opacity={fade(frame,2667,35)}>Awareness</text>
    </>}
  </g>;
};

const DurationFigure:React.FC<{frame:number}> = ({frame}) => {
  const line=fade(frame,9973,75);
  return <g>
    <text x="960" y="410" opacity={line}>One continuous duration</text>
    <path d="M400 510H1520" fill="none" stroke={gold} strokeWidth="4" pathLength="1" strokeDasharray="1" strokeDashoffset={1-line}/>
    {['Seconds','Minutes','Centuries'].map((label,i)=>{
      const onset=10117+i*15;
      const x=550+i*410;
      return <g key={label} opacity={fade(frame,onset,16)*(1-fade(frame,10208,25))}>
        <path d={`M${x} 496v29`} stroke={gold} strokeWidth="3"/><text x={x} y="593">{label}</text>
      </g>;
    })}
    {[0,1,2,3,4,5,6].map(i=>{
      const phase=fade(frame,10221+i*13,20);
      return <circle key={i} cx={475+160*i} cy="510" r={8+phase*6} fill="#ffe19e" opacity={phase*(.42+.58*Math.sin(phase*Math.PI))}/>;
    })}
    <text x="960" y="620" opacity={fade(frame,10228,24)}>A succession of thoughts</text>
  </g>;
};

export const ConceptFigure:React.FC<{frame:number}> = ({frame}) => {
  const passage=[[1110,1467],[2455,2847],[9940,10369]].find(([start,end])=>frame>=start && frame<end);
  if(!passage) return null;
  const [start,end]=passage;
  return <AbsoluteFill style={{opacity:fade(frame,start,26)*fade(end-frame,0,25),
    background:'radial-gradient(ellipse at center, rgba(36,23,28,.97) 0%, rgba(36,23,28,.92) 47%, rgba(36,23,28,.52) 100%)'}}>
    <svg viewBox="0 0 1920 1080" style={{width:'100%',height:'100%'}} fill={ivory} textAnchor="middle" fontFamily="Georgia, serif" fontSize="48">
      {start===9940?<DurationFigure frame={frame}/>:<Perception frame={frame} unified={start===2455}/>}
    </svg>
  </AbsoluteFill>;
};
