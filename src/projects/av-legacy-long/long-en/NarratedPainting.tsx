import React from 'react';
import {LivingPainting} from './LivingPainting';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';

const ramp = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const full: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};
const ease = (x: number) => x * x * (3 - 2 * x);

// Each scan line samples the same painting. Displacement is confined to the
// reflected light so the rim of the bowl and the real wick stay registered.
const LampRipple: React.FC = () => {
  const frame = useCurrentFrame();
  const url = staticFile('shared/images/yoga-vasishtha/lamp.jpg');
  const time = (frame - 128) / 30;
  return <AbsoluteFill>
    <LivingPainting art="lamp"/>
    {time > 0 && <svg viewBox="0 0 622 407" preserveAspectRatio="xMidYMid slice" style={fullSvg}>
      <defs>
        <image id="lamp-surface" href={url} width="622" height="407"/>
        <radialGradient id="reflection-edge"><stop offset="45%" stopColor="white"/><stop offset="100%" stopColor="black"/></radialGradient>
        <mask id="reflection-mask"><ellipse cx="312" cy="281" rx="225" ry="49" fill="url(#reflection-edge)"/></mask>
      </defs>
      <g mask="url(#reflection-mask)">{Array.from({length:48}, (_,i) => {
        const y = 235 + i * 2;
        const distance = y - 239 - time * 44;
        const packet = Math.exp(-distance * distance / 530);
        const shift = 14 * packet * Math.sin(distance * 0.29);
        return <svg key={y} x="0" y={y} width="622" height="2.2" viewBox={`0 ${y} 622 2.2`} overflow="hidden">
          <use href="#lamp-surface" x={shift}/>
        </svg>;
      })}</g>
    </svg>}
  </AbsoluteFill>;
};

const fullSvg: React.CSSProperties = {position:'absolute', inset:0, width:'100%', height:'100%'};

const LeafBreeze: React.FC<{closing:boolean}> = ({closing}) => {
  const frame = useCurrentFrame();
  const cue = closing ? 217 : 234;
  const t = Math.max(0,frame-cue)/30;
  const breath = t === 0 ? 0 : Math.sin(t*2.5)*Math.exp(-t*(closing ? 0.95 : 0.36));
  const url = staticFile('shared/images/yoga-vasishtha/leaf.jpg');
  return <AbsoluteFill>
    <Img src={url} style={full}/>
    <svg viewBox="0 0 622 407" preserveAspectRatio="xMidYMid slice" style={fullSvg}>
      <defs>
        <image id="leaf-paint" href={url} width="622" height="408"/>
        <linearGradient id="canopy-edge">
          <stop stopColor="black"/><stop offset=".34" stopColor="black"/>
          <stop offset=".4" stopColor="white"/><stop offset=".79" stopColor="white"/>
          <stop offset=".9" stopColor="black"/>
        </linearGradient>
        <mask id="canopy-motion"><rect width="622" height="408" fill="url(#canopy-edge)"/></mask>
      </defs>
      {breath !== 0 && <g mask="url(#canopy-motion)">
        {Array.from({length:97},(_,i)=>{
          const y=20+i*4;
          const offset=(y-20)*breath*0.12;
          const width=622-22*Math.abs(breath)*(y/408);
          return <svg key={i} x="0" y={y} width="622" height="4.5" viewBox="0 0 622 4.5" overflow="hidden">
            <use href="#leaf-paint" transform={`translate(${offset+(622-width)*0.58} ${-y}) scale(${width/622} 1)`}/>
          </svg>;
        })}
      </g>}
    </svg>
  </AbsoluteFill>;
};

const Bracelet: React.FC = () => {
  const frame = useCurrentFrame();
  // Cue offsets relative to "First, look at a gold bracelet".
  const amount = ease(ramp(frame,337,415));
  const reveal = ease(ramp(frame,245,285))*(1-ease(ramp(frame,530,575)));
  const arc = Math.max(0.001,amount)*2*Math.PI;
  const radius = 1050/arc;
  const points = Array.from({length:101},(_,i)=>{
    const angle = (i/100-0.5)*arc;
    return {x:960+radius*Math.sin(angle),y:540+radius*(Math.cos(angle)-(1+Math.cos(arc/2))/2)};
  });
  const path = points.map(({x,y},i)=>`${i?'L':'M'}${x} ${y}`).join(' ');
  return <AbsoluteFill>
    <LivingPainting art="bracelet"/>
    {reveal>0 && <svg viewBox="0 0 1920 1080" style={{...fullSvg,opacity:reveal}}>
      <defs>
        <radialGradient id="silk"><stop stopColor="#653025"/><stop offset="1" stopColor="#291518"/></radialGradient>
        <linearGradient id="gold-band"><stop stopColor="#9e5d1d"/><stop offset=".18" stopColor="#edba58"/><stop offset=".44" stopColor="#bd802f"/><stop offset=".7" stopColor="#ffda83"/><stop offset="1" stopColor="#ab6a23"/></linearGradient>
        <pattern id="weave" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0L6 6" stroke="#f8b775" strokeOpacity=".09"/></pattern>
      </defs>
      <rect width="1920" height="1080" fill="url(#silk)"/><rect width="1920" height="1080" fill="url(#weave)"/>
      <g fill="none" strokeLinecap="round">
        <path d={path} stroke="#21120c" strokeWidth="56" transform="translate(0 10)"/>
        <path d={path} stroke="#643710" strokeWidth="53"/>
        <path d={path} stroke="url(#gold-band)" strokeWidth="47"/>
        {points.filter((_,i)=>i%4===0).map((p,i)=><g key={i} transform={`translate(${p.x} ${p.y}) rotate(${(0.5-i/25)*arc*180/Math.PI})`}>
          <path d="M-7 7 Q-2 -6 6 -9" stroke="#884b18" strokeWidth="2.5"/><path d="M-5 8 Q0 -5 8 -8" stroke="#f9d88b" strokeWidth="2"/>
        </g>)}
      </g>
    </svg>}
  </AbsoluteFill>;
};

export const NarratedPainting: React.FC<{art:string; closing:boolean}> = ({art,closing}) => {
  if (art==='lamp') return <LampRipple/>;
  if (art==='bracelet') return <Bracelet/>;
  return <LeafBreeze closing={closing}/>;
};
