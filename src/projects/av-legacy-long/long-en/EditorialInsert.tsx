import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {LivingPainting} from './LivingPainting';

import {Illustration, type Figure} from './Illustration';
export type Insert = {start:number; end:number; art:string} | {start:number; end:number; figure:Figure; paper:string};
const painting = (start:number,end:number,art:string):Insert => ({start,end,art});
const diagram = (start:number,end:number,figure:Figure,paper:string):Insert => ({start,end,figure,paper});

// Enter on the spoken idea. Group a metaphor into one development so it
// can resolve before returning to the conversation.
export const inserts:Insert[] = [
  painting(470,739,'mirage'), diagram(920,1063,'senses','court'),
  painting(1556,1744,'mirage'), diagram(2074,2291,'senses','sage'),
  painting(2291,2380,'stone'), painting(2847,3068,'water'),
  diagram(3383,3739,'prism','gem'), painting(3930,4159,'bracelet'),
  painting(4724,4933,'court'), diagram(5320,5629,'tide','ocean'),
  painting(5629,5840,'court'), diagram(6777,6969,'air','wind'),
  painting(7029,7249,'leaf'), diagram(7439,7694,'embers','fire'),
  painting(8000,8181,'earth'), painting(8240,8474,'sage'),
  diagram(8918,9041,'air','wind'), painting(9775,9940,'court'),
  diagram(10670,10823,'seed','earth'), painting(10823,11017,'court'),
  diagram(11017,11322,'particles','earth'), painting(11322,11434,'stone'),
  diagram(11572,11759,'orbit','sky'), painting(12331,12500,'pilgrim'),
  painting(12593,12811,'stone'), painting(12997,13084,'mirage'),
  diagram(13600,13758,'release','whirlpool'), painting(13846,13990,'pilgrim'),
  painting(14367,14608,'wind'), diagram(14723,14906,'release','rope'),
  painting(15178,15284,'wave'), diagram(15424,15550,'orbit','sky'),
  painting(15601,15864,'sage'), diagram(15910,16086,'release','ocean'),
];

export const EditorialInsert:React.FC<{cut:Insert}> = ({cut}) => {
  const age=useCurrentFrame();
  if ('art' in cut) return <LivingPainting art={cut.art}/>;
  // Let the drawing emerge from the same material as the narrated example.
  const veil=Math.min(1,age/38);
  return <AbsoluteFill>
    <LivingPainting art={cut.paper}/>
    <AbsoluteFill style={{background:`radial-gradient(ellipse at center,rgba(37,26,25,${.78*veil}),rgba(42,28,23,${.88*veil}))`}}/>
    <svg viewBox="0 0 960 540" style={{position:'absolute',width:'100%',height:'100%',opacity:Math.min(1,age/26)}}>
      <Illustration kind={cut.figure} t={age/30}/>
    </svg>
  </AbsoluteFill>;
};
