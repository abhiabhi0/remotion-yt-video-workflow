import React from 'react';
import {LivingPainting} from './LivingPainting';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';

const progress = (f:number,a:number,b:number) => interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
const imageUrl = (art:string) => staticFile(`shared/images/yoga-vasishtha/${art}.jpg`);
const fill:React.CSSProperties = {position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'};

const Wave:React.FC = () => {
  const f=useCurrentFrame();
  const rise=progress(f,67,100);
  const fall=progress(f,109,144);
  const lift=rise*(1-fall);
  return <AbsoluteFill>
    <LivingPainting art="ocean"/>
    <svg viewBox="0 0 622 408" preserveAspectRatio="xMidYMid slice" style={{...fill,opacity:1-progress(f,129,178)}}>
      <defs><image id="painted-breaker" href={imageUrl('wave')} width="622" height="408"/></defs>
      {Array.from({length:104},(_,i)=>{
        const y=i*4;
        const crest=Math.exp(-((y-130)**2)/9600);
        const shift=crest*(34*rise+18*fall);
        const height=4*(1+0.12*lift);
        const top=y-15*lift*crest;
        return <svg key={i} x="0" y={top} width="622" height={height+1.8} viewBox={`${-shift+40} ${y} 546 4`} preserveAspectRatio="none" overflow="hidden">
          <use href="#painted-breaker"/>
        </svg>;
      })}
    </svg>
  </AbsoluteFill>;
};

const Mirage:React.FC<{reprise:boolean}> = ({reprise}) => {
  const f=useCurrentFrame();
  const reveal=progress(f,reprise?70:324,reprise?180:414);
  return <AbsoluteFill><Img src={imageUrl('mirage')} style={fill}/>
    <svg viewBox="0 0 619 410" preserveAspectRatio="xMidYMid slice" style={fill}>
      <defs><image id="desert-paint" href={imageUrl('mirage')} width="619" height="410"/></defs>
      {Array.from({length:50},(_,i)=>{
        const y=151+2*i;
        const edge=Math.sin(Math.PI*i/50);
        const shift=edge*Math.sin(i*0.32+f/9)*(1.8+6*reveal);
        return <svg key={i} y={y} width="619" height="2.2" viewBox={`0 ${y} 619 2.2`} overflow="hidden">
          <use href="#desert-paint" x={shift}/>
          <use href="#desert-paint" transform="translate(-310 -424) scale(2)" opacity={edge*reveal}/>
        </svg>;
      })}
    </svg></AbsoluteFill>;
};

const Elements:React.FC<{art:string;length:number}> = ({art,length}) => {
  const f=useCurrentFrame();
  const emergence=progress(f,0,45);
  const trail=progress(f,10,length-5);
  const curl=`M -80 620 C 280 410 490 770 810 510 S 1280 290 1530 480 S 1820 630 2040 390`;
  const color = art==='ember'?'#ffc368':art==='water'?'#c0dfce':'#f6dea3';
  return <AbsoluteFill><LivingPainting art={art}/>
    <svg viewBox="0 0 1920 1080" style={fill}>
      {art==='wind' && [0,1,2].map(i=><path key={i} d={curl} transform={`translate(0 ${i*15})`} pathLength="1" fill="none" stroke={color} strokeWidth={2+i} strokeLinecap="round" strokeDasharray=".16 1.84" strokeDashoffset={0.16-trail*1.18+i*0.016} opacity={0.6-i*.1}/>)}
      {art==='ember' && Array.from({length:18},(_,i)=>{
        const t=((f/120+i*0.137)%1);
        return <circle key={i} cx={940+Math.sin(i*73)*114+Math.sin(t*4+i)*45} cy={600-t*310} r={2+2*Math.sin(t*Math.PI)} fill={color} opacity={Math.sin(t*Math.PI)*emergence}/>;
      })}
      {art==='water' && [0,1,2].map(i=>{
        const t=(f/85+i/3)%1;
        return <ellipse key={i} cx="1000" cy="720" rx={40+300*t} ry={8+48*t} fill="none" stroke={color} strokeWidth="3" opacity={Math.sin(t*Math.PI)*0.46*emergence}/>;
      })}
      {art==='earth' && <path d="M742 40 Q777 137 866 224 T1005 390 Q1047 451 1104 470" pathLength="1" fill="none" stroke="#db9b58" strokeWidth="5" strokeLinecap="round" strokeDasharray="1" strokeDashoffset={1-trail} opacity=".4"/>}
    </svg></AbsoluteFill>;
};

export const MetaphorMotion:React.FC<{art:string;start:number;length:number}> = ({art,start,length}) => {
  if(art==='wave') return <Wave/>;
  if(art==='mirage') return <Mirage reprise={start>12100}/>;
  return <Elements art={art} length={length}/>;
};
