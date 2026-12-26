import React, {useId} from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

type Motion = 'flame'|'foliage'|'water'|'nod'|'light'|'swirl'|'cloth'|'cloud';
type Region = [Motion, number, number, number, number];
// Positions and radii are measured in thousandths of the uncropped painting.
const regions: Record<string, Region[]> = {
  lamp: [['flame',505,247,54,157],['light',503,735,65,77]],
  court: [['foliage',417,60,123,82],['foliage',653,93,101,106],['foliage',352,224,61,81],
    ['nod',539,386,12,18],['nod',582,409,12,24],['flame',491,584,13,42],['water',490,848,81,17]],
  sage: [['foliage',176,96,132,82],['foliage',502,102,157,99],['foliage',677,372,78,90]],
  gem: [['light',452,496,160,155],['light',422,671,124,66]],
  bracelet: [['light',545,598,72,33]],
  ocean: [['water',500,720,520,200],['light',520,643,79,100]],
  water: [['water',560,540,98,150],['water',403,733,279,89]],
  whirlpool: [['swirl',530,538,315,176],['water',675,323,181,63]],
  rope: [['water',222,592,120,90],['water',783,122,196,93]],
  pilgrim: [['cloth',417,468,109,108],['cloud',799,215,175,88]],
  wind: [['foliage',206,127,220,148],['cloth',475,472,55,65],['cloth',591,299,35,38]],
  fire: [['flame',485,526,144,266],['light',489,755,196,63]],
  sky: [['cloud',257,352,279,178],['cloud',735,278,259,132]],
  stone: [['light',369,544,142,222]],
  earth: [['light',549,233,176,95]],
  ember: [['light',502,575,194,116]],
};

const dimensions:Record<string,[number,number]> = {
  court:[1672,941],lamp:[622,407],bracelet:[622,408],fire:[623,408],gem:[623,407],
};

// Follow one fallen leaf into the current during "spinning endlessly".
const DriftingLeaf: React.FC<{frame:number}> = ({frame}) => {
  const time = frame / 30;
  const angle = -2.6 + time * 1.22;
  const radius = 310 * Math.exp(-time * .17);
  const x = 511 + radius * Math.cos(angle);
  const y = 548 + radius * .37 * Math.sin(angle);
  const opacity = Math.min(1, time * 2) * Math.min(1, Math.max(0, (9.5-time)*1.2));
  return <g transform={`translate(${x} ${y}) rotate(${angle*180/Math.PI+62})`} opacity={opacity}>
    <ellipse rx="14" ry="4" cy="4" fill="#182b2c" opacity=".45"/>
    <path d="M-13 1Q-4 -12 13 -3Q6 9 -13 1Z" fill="#c99144" stroke="#7c552a"/>
    <path d="M-15 2L9 -3" stroke="#e6bd73" fill="none"/>
  </g>;
};

export const LivingPainting: React.FC<{art:string}> = ({art}) => {
  const frame=useCurrentFrame();
  const prefix=useId().replace(/[^a-zA-Z0-9_-]/g,'');
  const url=staticFile(`shared/images/yoga-vasishtha/${art}.jpg`);
  const [w,h]=dimensions[art]??[619,410];
  return <AbsoluteFill>
    <Img src={url} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" style={{position:'absolute',width:'100%',height:'100%'}}>
      <svg width={w} height={h} viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <defs>
          <image id={prefix+'paint'} href={url} width="1000" height="1000" preserveAspectRatio="none"/>
          <radialGradient id={prefix+'falloff'}><stop offset=".54" stopColor="white"/><stop offset="1" stopColor="black"/></radialGradient>
        </defs>
        {(regions[art]??[]).map(([kind,x,y,rx,ry],i)=>{
          const t=frame/30;
          const breeze=Math.sin(t*1.32+i)*.7+Math.sin(t*2.17+i*.7)*.3;
          const flicker=.52*Math.sin(6.7*t)+.31*Math.sin(10.1*t+.8)+.17*Math.sin(16.3*t);
          const pivot=y+ry*.72;
          let transform='';
          if(kind==='flame') transform=`translate(${x} ${pivot}) skewX(${5*flicker}) scale(${1-.07*flicker} ${1+.11*flicker}) translate(${-x} ${-pivot})`;
          if(kind==='foliage'||kind==='cloth') transform=`rotate(${(kind==='cloth'?5:2.6)*breeze} ${x+rx*.25} ${y-ry*.74})`;
          if(kind==='nod') transform=`rotate(${6*Math.sin(t*1.6+i)*Math.pow(.5+.5*Math.cos(t*.68+i),3)} ${x-5} ${pivot})`;
          if(kind==='water') transform=`translate(${4*Math.sin(t*1.9+i)} ${2.3*Math.sin(t*2.3+i)})`;
          if(kind==='swirl') transform=`translate(${x} ${y}) scale(1 .56) rotate(${9*Math.sin(t*.87)}) scale(1 ${1/.56}) translate(${-x} ${-y})`;
          if(kind==='cloud') transform=`translate(${8*Math.sin(t*.28+i)} ${2*Math.sin(t*.46)})`;
          const mask=prefix+'region'+i;
          return <g key={mask}>
            <defs><mask id={mask} maskUnits="userSpaceOnUse" x={x-rx} y={y-ry} width={2*rx} height={2*ry}>
              <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${prefix}falloff)`}/>
            </mask></defs>
            <g mask={`url(#${mask})`}>
              {kind!=='light' && <use href={'#'+prefix+'paint'} transform={transform}/>}
              {(kind==='light'||kind==='flame') && <ellipse cx={x+rx*.3*Math.sin(t*1.1)} cy={y} rx={rx*.64} ry={ry} fill="#ffd27a" opacity={kind==='flame'?.06+.045*flicker:.055+.05*Math.sin(t*1.57+i)}/>}
            </g>
          </g>;
        })}
        {art==='whirlpool' && <DriftingLeaf frame={frame}/>}
      </svg>
    </svg>
  </AbsoluteFill>;
};
