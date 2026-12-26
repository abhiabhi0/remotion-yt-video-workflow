import {brass,cream,ink,Lotus,Pavilion,Puppet,smooth} from './PuppetStage';
import {Illustration,type Figure} from '../../av-legacy-long/long-en/Illustration';

type SceneKind=Figure|'lamp'|'court'|'rama'|'sage'|'boundary'|'names'|'bracelet'|'mirage'|'stillness'|'stone'|'vortex'|'lotus'|'time'|'elements'|'space';
type Beat=[number,SceneKind,string?];
export const story:Beat[]=[
  [0,'lamp'],[206,'court'],[470,'rama'],[548,'mirage'],[739,'sage'],[920,'boundary'],
  [1063,'senses'],[1300,'boundary'],[1467,'rama'],[1642,'mirage'],[1846,'sage'],
  [2074,'senses'],[2291,'orbit'],[2488,'boundary','Both appear in awareness'],
  [2847,'names'],[3203,'prism'],[3577,'boundary','One awareness'],[3809,'court'],
  [3995,'bracelet'],[4379,'bracelet','Gold takes form'],[4724,'sage'],[4933,'boundary'],
  [5101,'tide'],[5390,'tide','Wave and water'],[5559,'sage'],[5765,'tide'],
  [6059,'stillness'],[6293,'air'],[6503,'sage'],[6777,'stillness'],[7029,'air'],[7249,'lamp'],[7455,'embers'],
  [7694,'court'],[7925,'elements'],[8181,'sage'],[8474,'space'],[8723,'air'],[9041,'embers'],[9292,'tide'],[9485,'seed'],
  [9717,'time'],[10002,'time','One continuous duration'],[10369,'stone'],[10572,'stone','Clay and form'],[10699,'seed'],
  [10823,'sage'],[11017,'particles'],[11322,'elements'],[11434,'tide'],[11572,'orbit'],
  [11759,'mirage'],[12203,'rama'],[12406,'mirage'],[12593,'stone'],
  [12891,'vortex'],[13084,'release'],[13352,'vortex'],[13646,'stillness'],[13758,'court'],[13990,'sage'],
  [14147,'rama'],[14367,'court'],[14608,'release'],[14906,'vortex'],[15082,'release'],[15284,'tide'],
  [15424,'orbit'],[15601,'court'],[15732,'lotus'],[15971,'stillness'],[16175,'sage'],[16372,'stillness']
];

function Flame({t}:{t:number}){
  return <g>
    <ellipse cy="-56" rx="94" ry="99" fill="url(#lamplight)"/>
    <path d={`M0 0C-35 -15 -23 -48 -9 -68Q2 -87 ${8*Math.sin(t*3.1)} -111Q19 -88 17 -70C13 -49 41 -20 0 0Z`} fill="#f5ae56" stroke="#f9ce7b" strokeWidth="2"/>
    <path d={`M0 -2Q-18 -22 0 -51Q${7+Math.sin(t*5)*3} -66 6 -74Q25 -28 0 -2Z`} fill="#fff2ae"/>
  </g>;
}

function Reflection({t}:{t:number}){
  return <g>
    <circle cx="480" cy="222" r="167" fill="url(#lamplight)"/>
    <g transform="translate(480 246)"><Flame t={t}/>
      <path d="M-120 -6Q-73 15 0 4Q68 13 120 -6Q102 38 23 45Q3 65 26 72L49 79H-49L-26 72Q-3 65 -23 45Q-101 38 -120 -6Z" fill="url(#metal)" stroke={cream} strokeWidth="2"/>
      <path d="M-110 0Q0 26 110 0M-77 22Q0 51 77 22" fill="none" stroke="#72462e"/>
      {Array.from({length:13},(_,i)=><circle key={i} cx={-72+i*12} cy={19+8*Math.sin(Math.PI*i/12)} r="2" fill="#79402e"/>)}
    </g>
    {Array.from({length:16},(_,i)=>{const y=340+i*6;const dx=Math.sin(i*.75-t*3.3)*(3+16*smooth((t-2)/2));return <g key={i}>
      <path d={`M${180+i*5} ${y}Q365 ${y+4*Math.sin(t+i)} 480 ${y}T${780-i*5} ${y}`} stroke="#ca9e76" opacity={.42-i*.017} fill="none"/>
      <path d={`M${480+dx-30+i*1.55} ${y}h${60-i*3.1}`} stroke={cream} strokeWidth="3" opacity={.9-i*.039}/>
    </g>;})}
  </g>;
}

function Band({t,forming}:{t:number;forming:boolean}){
  const bend=forming?smooth((t-2.3)/3.7):1-smooth((t-6.6)/4.5);
  const a=.013+bend*(2*Math.PI-.013);
  const r=666/a;
  const curve=Array.from({length:97},(_,i)=>{const v=a*(i/96-.5);return [480+Math.sin(v)*r,272+(Math.cos(v)-(1+Math.cos(a/2))/2)*r];});
  const d=curve.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ');
  return <g strokeLinecap="round" fill="none"><path d={d} stroke={ink} strokeWidth="40" transform="translate(0 5)"/><path d={d} stroke="url(#metal)" strokeWidth="34"/>
    {curve.filter((_,i)=>i%3===0).map(([x,y],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${(0.5-i/32)*a*180/Math.PI})`}><path d="M-4 5Q0 -4 5 -6" stroke="#a15f33" strokeWidth="2"/><circle cx="0" cy="-8" r="1.5" fill={cream}/></g>)}
  </g>;
}

function Desert({t}:{t:number}){
  const shimmer=smooth((t-2)/9);
  return <g>
    <circle cx="686" cy="165" r="56" fill="#efb46e"/><circle cx="686" cy="165" r="67" fill="none" stroke={brass} opacity=".65"/>
    {[0,1,2,3].map(i=><path key={i} d={`M17 ${315+i*35}Q220 ${194+i*36} 487 ${292+i*23}T943 ${270+i*48}V502H17Z`} fill={['#ac6443','#cf8452','#a65d40','#7c4140'][i]} stroke={brass} strokeWidth="1"/>)}
    <g opacity={1-.93*shimmer}>{Array.from({length:11},(_,i)=><path key={i} d={`M${294+i*8+Math.sin(t*2+i)*8} ${319+i*3}q75 -5 140 0t${162-i*9} 0`} fill="none" stroke={i%3===0?cream:'#90b9ac'} strokeWidth="2.8"/>)}</g>
    <g opacity=".45" fill="none" stroke="#f4c18c" strokeWidth="1">
      {Array.from({length:11},(_,i)=><path key={i} d={`M${340+i*16} ${461+i*2}q91 -31 178 -22t213 -9`}/>)}
    </g>
    <g transform={`translate(${202+Math.min(t*3.5,72)} ${416+Math.sin(t*3.2)*.8})`} stroke={ink} strokeLinejoin="round">
      <ellipse cx="-6" cy="12" rx="25" ry="3" fill="#582b27" stroke="none" opacity=".5"/>
      {[-1,1].map(side=><path key={side} d={`M-5 -13l${side*9*Math.sin(t*2.5)} 15l${side*8*Math.sin(t*2.5+.5)} 9h6`} fill="none" strokeWidth="4.5"/>)}
      <path d="M-12 -62Q-23 -50 -27 -20L-31 -7Q-7 4 11 -8L5 -54Z" fill="#ac6546"/>
      <path d="M-13 -59Q-20 -32 -7 -11L6 -9L9 -14Q-9 -35 -3 -56Z" fill="#d69a5e"/>
      <path d="M-14 -65Q-19 -80 -6 -82Q5 -81 5 -73L10 -68L5 -67L4 -59L-7 -56Z" fill="#bb8052"/>
      <path d="M-18 -71Q-21 -83 -11 -87Q1 -91 7 -79L4 -75Q-8 -81 -18 -71Z" fill="#c88848"/><path d="M-15 -80Q-6 -84 2 -80" fill="none" stroke={brass}/>
      <path d="M-17 -72Q-22 -52 -36 -48Q-42 -43 -47 -43Q-39 -55 -32 -58Q-23 -65 -21 -73Z" fill="#ac6546"/>
      <path d="M-3 -51L10 -38L24 -50" fill="none" strokeWidth="4.5"/><path d="M27 -61L19 9" stroke="#5c382c" strokeWidth="3"/>
    </g>
  </g>;
}

function Leaf({t,closing}:{t:number;closing:boolean}){
  const gust=Math.sin(t*1.9)*(closing?Math.exp(-t*.28):.85);
  return <g><path d="M18 117Q217 243 486 117Q615 58 758 78" fill="none" stroke={ink} strokeWidth="17"/><path d="M18 112Q217 237 486 112Q615 53 758 73" fill="none" stroke={brass} strokeWidth="2"/>
    {[[267,174,.62],[389,155,.85],[511,109,1.23],[645,78,.68]].map(([x,y,s],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${[-17,14,-3,20][i]+gust*(5+i*3)}) scale(${s})`}>
      <path d="M0 0Q0 24 13 34C74 20 101 73 65 115Q34 156 30 199Q15 161 -21 139C-80 99 -64 44 -7 35Q9 37 0 0Z" fill={i%2?'#59776b':'#aa763e'} stroke={brass} strokeWidth="2"/>
      <path d="M7 31Q11 94 30 189M13 72L53 48M16 92L67 70M18 113L54 100M15 88L-32 61M20 122L-33 90" stroke={cream} opacity=".75" fill="none"/>
    </g>)}
  </g>;
}

function World({t,label}:{t:number;label?:string}){
  const p=smooth(t/3);
  return <g fill="none" stroke={brass} strokeWidth="2.8">
    <g transform="translate(342 257)"><path d="M-74 0Q0 -70 74 0Q0 70 -74 0Z"/><circle r="20" fill="#74a297"/></g>
    <g transform="translate(594 257)" opacity={smooth(t/1.1)}><path d="M-90 35L-34 -44L-9 -12L19 -65L91 35ZM-49 -23L-35 -13L-27 -29"/><circle cx="66" cy="-53" r="12"/></g>
    <ellipse cx="480" cy="252" rx="276" ry="132" pathLength="1" strokeDasharray="1" strokeDashoffset={1-p}/>
    {label && <text x="480" y="439" textAnchor="middle" fontSize="30" fill={cream} stroke="none">{label}</text>}
  </g>;
}

function Whirlpool({t}:{t:number}){
  return <g transform="translate(480 265) scale(1 .55)">{Array.from({length:14},(_,i)=>{
    const d=Array.from({length:82},(_,j)=>{const r=14+j*3.85;const a=i*Math.PI/7+j*.035+t*.17;return `${j?'L':'M'}${r*Math.cos(a)} ${r*Math.sin(a)}`;}).join(' ');
    return <path key={i} d={d} stroke={i%3?'#8db0a0':brass} strokeWidth={i%3?2:4} fill="none"/>;
  })}<g transform={`rotate(${t*48}) translate(${220*Math.exp(-.13*t)+26})`}><path d="M-18 0Q-2 -24 23 -3Q5 19 -18 0Z" fill={cream}/></g></g>;
}

export function Tableau({beat,t}:{beat:Beat;t:number}){
  const [start,kind,label]=beat;
  switch(kind){
    case 'court':return <Pavilion t={t}/>;
    case 'rama':case 'sage':return <g>
      <circle cx={kind==='sage'?530:427} cy="223" r="138" fill="url(#lamplight)"/>
      <path d="M82 425H878M138 433H822" stroke={brass} opacity=".55"/>
      <Puppet sage={kind==='sage'} x={kind==='sage'?552:400} y={421} scale={1.38} t={t} gesture={1.65}/>
      <Lotus x={kind==='sage'?345:619} y={419} size={.72}/>
    </g>;
    case 'lamp':return <Reflection t={t}/>;
    case 'bracelet':return <Band t={t} forming={!!label}/>;
    case 'mirage':return <Desert t={t}/>;
    case 'stillness':return <Leaf t={t} closing={start>=16372}/>;
    case 'boundary':return <World t={t} label={label}/>;
    case 'space':return <g>
      <circle cx="480" cy="253" r="200" fill="url(#lamplight)"/>
      {Array.from({length:31},(_,i)=>{const angle=i*2.39996;const radius=32+19*Math.sqrt(i)*(1+.05*t);return <circle key={i} cx={480+Math.cos(angle)*radius*1.65} cy={250+Math.sin(angle)*radius} r={i%4===0?2.1:1.2} fill={cream} opacity={smooth(t*.65+i*.05)*(.65+.25*Math.sin(t+i))}/>;})}
    </g>;
    case 'tide':return <g><Illustration kind="tide" t={t}/>
      {label && <g opacity={smooth(t/1.2)}><path d="M426 145L390 189" stroke={brass}/><text x="438" y="141" fontSize="23" fill={cream}>Wave</text><text x="644" y="424" fontSize="23" fill={cream}>Water</text></g>}
    </g>;
    case 'vortex':return <Whirlpool t={t}/>;
    case 'lotus':return <g transform={`translate(480 334) scale(${1.8+.4*smooth(t/3)})`}><Lotus x={0} y={0} size={1.6}/></g>;
    case 'names':return <g>{['Chair','River','Body'].map((name,i)=><g key={name} transform={`translate(${270+i*210} 247)`} opacity={smooth((start+30*t-[2900,2932,2953][i])/9)}>
      <path d={['M-33 -47V34M-32 3H34V37M-30 -17H9','M-68 -11Q-40 -28 -8 -9T66 -10M-58 9Q-27 -9 0 8T57 8','M-30 32Q-32 -13 0 -12Q33 -13 31 32ZM-3 -18A16 16 0 1 1 0 -18'][i]} stroke={brass} strokeWidth="4" fill="none"/><text y="98" textAnchor="middle" fill={cream} fontSize="30" opacity={1-smooth((t-7)/2)}>{name}</text></g>)}</g>;
    case 'time':return <g><path d="M130 278H830" stroke={brass} strokeWidth="3" pathLength="1" strokeDasharray="1" strokeDashoffset={1-smooth((t+.2)/1.8)}/>{Array.from({length:9},(_,i)=><g key={i} opacity={smooth((t-i*.44)/.8)}><circle cx={160+i*80} cy="278" r={5+4*Math.sin(t*1.6-i)**2} fill={cream}/></g>)}<text x="480" y="202" textAnchor="middle" fill={cream} fontSize="32">{!label && start+30*t>=9733 ? 'Time' : ''}</text></g>;
    case 'stone':return <g><path d="M310 369L290 192L375 128L613 155L671 226L637 379Z" fill={label?'#a86643':'#8e796d'} stroke={brass} strokeWidth="3"/><g opacity={smooth(t/2.5)}><path d="M404 337Q400 297 442 273Q410 242 430 207Q450 172 492 182Q538 196 524 241Q519 262 503 273Q558 289 567 337Z" fill="none" stroke={cream} strokeWidth="4" pathLength="1" strokeDasharray="1" strokeDashoffset={1-smooth(t/2.6)}/><path d="M444 223Q453 217 461 224M483 224Q492 217 500 223M461 250Q472 255 483 249" fill="none" stroke={cream} strokeWidth="2"/></g></g>;
    case 'elements':return <g>{['Space','Air','Fire','Water','Earth'].map((word,i)=><g key={word} transform={`translate(${176+i*152} 260)`} opacity={smooth((t-i*.5+.4)/1.1)}><circle r="48" fill="none" stroke={brass}/><path d={['M-14 0A14 14 0 1 0 14 0A14 14 0 1 0 -14 0','M-25 7Q-8 -10 5 0T25 -6','M0 18Q-19 9 -6 -9L2 -25Q24 7 0 18Z','M0 -22Q-28 10 -8 19Q17 30 18 8Z','M-20 14L-8 -10L2 0L11 -14L23 14Z'][i]} stroke={cream} strokeWidth="2" fill="none"/><text y="87" textAnchor="middle" fill={cream} fontSize="23">{word}</text></g>)}</g>;
    default:return <Illustration kind={kind} t={t}/>;
  }
}
