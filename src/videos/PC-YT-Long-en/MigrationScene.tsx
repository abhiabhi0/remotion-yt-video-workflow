import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type MigrationBeat = {
  scene_title: string;
  chapter: string;
  flow: string[];
  detail: string;
  duration_seconds: number;
};

const mint = '#9df7d1';
const ink = '#102820';
const mono = 'Consolas, monospace';

export const MigrationScene: React.FC<{beat: MigrationBeat}> = ({beat}) => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, frame / (beat.duration_seconds * 30));
  const row = beat.detail.includes('|');
  const columns = row ? [beat.flow, beat.detail.split('|')] : [];
  const entrance = interpolate(frame, [0, 12], [16, 0], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: '#0e211d', color: '#f5fff7', fontFamily: 'Segoe UI, sans-serif', padding: '76px 108px'}}>
    <div style={{display:'flex', justifyContent:'space-between', font: '28px ' + mono, color: mint}}>
      <span>SYSTEM DESIGN INTERVIEW</span><span>{beat.chapter.toUpperCase()}</span>
    </div>
    <h1 style={{fontSize: 82, letterSpacing: -3, margin:'95px 0 70px', fontWeight:650, transform:'translateY('+entrance+'px)'}}>{beat.scene_title}</h1>
    {row ? <div style={{background:'#eff8ed', color:ink, padding:'28px 52px', borderRadius:14}}>
      { [['COLUMN','VALUE','STATE'], ...columns].map((cells,i)=><div key={i} style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', padding:'22px 0', borderBottom:'2px solid #cadaCE', fontFamily:mono, fontSize:i ? 42 : 23, color:i===0?'#4a6255':ink}}>{cells.map((cell,j)=><span key={j}>{cell}</span>)}</div>)}
    </div> : <>
      <div style={{display:'flex',alignItems:'stretch',gap:16}}>
        {beat.flow.map((label,i)=><React.Fragment key={label}>{i>0 && <div style={{alignSelf:'center',color:mint,fontSize:48}}>→</div>}
          <div style={{flex:1,minHeight:174,display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',padding:'12px 20px',borderRadius:12,background:progress>=i/3?mint:'#253f36',color:progress>=i/3?ink:'#e3f4e8',fontWeight:600,fontSize:42}}>{label}</div>
        </React.Fragment>)}
      </div>
      <div style={{marginTop:65,fontSize:43,lineHeight:1.35,maxWidth:1560,color:'#e2ede0'}}>{beat.detail}</div>
    </>}
    <div style={{position:'absolute',left:108,right:108,bottom:84,height:3,background:'#375146'}}><div style={{width:progress*100+'%',height:3,background:mint}}/></div>
  </AbsoluteFill>;
};
