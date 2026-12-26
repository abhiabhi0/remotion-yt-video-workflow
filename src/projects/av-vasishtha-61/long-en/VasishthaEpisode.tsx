import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {Stage, cream, smooth} from './PuppetStage';
import {SpokenEmphasis} from './SpokenEmphasis';
import {story,Tableau} from './PhilosophyFigures';

type EpisodeProps={
  captions:{start:number;text:string}[];
  showCaptions:boolean;
  droneVolume:number;
  bgmVolume:number;
};

export const VasishthaEpisode:React.FC<EpisodeProps> = ({captions,showCaptions,droneVolume,bgmVolume})=>{
  const frame=useCurrentFrame();
  const active=Math.max(0,story.filter(([start])=>start<=frame).length-1);
  const age=frame-story[active][0];
  const incoming=smooth(age/25);
  const cue=showCaptions?captions.filter(c=>c.start<=frame).at(-1):undefined;
  const title=smooth((frame-205)/27)*smooth((460-frame)/34);
  const question=smooth((frame-9)/18)*smooth((204-frame)/21);
  const second=smooth((frame-107)/21);
  return <AbsoluteFill style={{background:'#381f26',fontFamily:'Georgia,serif'}}>
    <Audio src={staticFile('av-vasishtha-61/long-en/voiceover.wav')}/>
    <Audio src={staticFile('av-vasishtha-61/long-en/assets/drone.mp3')} volume={droneVolume}/>
    <Audio
      src={staticFile('av-vasishtha-61/long-en/assets/philosophy-score.mp3')}
      volume={bgmVolume}
    />
    <svg viewBox="0 0 960 540" width="100%" height="100%">
      <Stage/>
      {active>0 && incoming<1 && <g opacity={1-incoming}><Tableau beat={story[active-1]} t={(frame-story[active-1][0])/30}/></g>}
      <g opacity={active===0?1:incoming}><Tableau beat={story[active]} t={age/30}/></g>
      <g textAnchor="middle" fill={cream} opacity={question} fontSize="28">
        <text x="480" y="88" opacity={1-second}>If truth is unchanging…</text>
        <text x="480" y="88" opacity={second}>How can an illusion appear?</text>
      </g>
      <g textAnchor="middle" fill={cream} opacity={title}>
        <text x="480" y="458" fontSize="23">On the Nature of the World</text>
        <text x="480" y="480" fontSize="11" letterSpacing="2.1">YOGA VASISHTHA · BOOK III · CHAPTER 61</text>
      </g>
      <SpokenEmphasis frame={frame}/>
    </svg>
    {cue && <div style={{position:'absolute',bottom:18,alignSelf:'center',background:'#291821ee',color:'#fff1d6',fontSize:38,padding:'8px 24px',borderRadius:5,maxWidth:'90%',textAlign:'center'}}>{cue.text}</div>}
  </AbsoluteFill>;
};
