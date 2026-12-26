export type Figure = 'prism'|'tide'|'air'|'seed'|'orbit'|'release'|'embers'|'senses'|'particles';
const gold='#e7b769';
const light='#ffe5a3';
const teal='#77c0b4';
const progress=(x:number)=>Math.max(0,Math.min(1,x));

export function Illustration({kind,t}:{kind:Figure;t:number}) {
  const p=progress(t/3.6);
  if(kind==='tide'||kind==='air'){
    const water=kind==='tide';
    return <g>{Array.from({length:water?17:10},(_,i)=>{
      const y=(water?243:135)+i*(water?8:21);
      const pts=Array.from({length:121},(_,j)=>{
        const x=j*8;
        const envelope=Math.sin(Math.PI*j/120)**2;
        const lift=water?60*Math.exp(-((x-(300+55*t))**2)/5600):0;
        const amplitude=water?13:31;
        const swing=amplitude*Math.sin(x/88-t*2.1+i*.16)*envelope;
        return `${j?'L':'M'}${x} ${y+swing-lift*Math.exp(-i*.1)}`;
      }).join(' ');
      return <path key={i} d={pts} fill="none" stroke={i===0?light:i%4===0?gold:teal} opacity={.94-i*.025} strokeWidth={i===0?3:1.4}/>;
    })}</g>;
  }
  if(kind==='prism')return <g strokeLinejoin="round">
    <path d="M0 275L411 271" stroke={light} strokeWidth="3" strokeDasharray="411" strokeDashoffset={411*(1-progress(t/.75))}/>
    <g transform={`translate(480 267) rotate(${-8+6*Math.sin(t*.75)})`} stroke={gold} strokeWidth="2">
      <path d="M-99 -29L-47 -87H53L104 -21L19 96H-22Z" fill="#154f48"/>
      <path d="M-99 -29L-43 -19L-22 96M-47 -87L-43 -19L31 22L104 -21M53 -87L31 22L19 96" fill="#236b5d"/>
      <path d="M-43 -19L53 -87L31 22Z" fill="#60a18a"/>
    </g>{['#eaa656','#e89079','#af9fdf',teal].map((c,i)=><path key={c} d={`M568 268Q735 ${260+i*18} 960 ${135+i*79}`} stroke={c} strokeWidth="4" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1-progress((t-.65)/1.45)}/>)}
  </g>;
  if(kind==='seed')return <g strokeLinecap="round" fill="none">
    <path d="M120 361Q331 353 480 360T840 360" stroke={gold}/><ellipse cx="480" cy="360" rx="20" ry="10" fill="#b67a3a"/>
    {['M480 358Q452 296 491 186','M472 293Q438 260 396 251','M476 266Q519 236 551 215','M480 361Q498 393 476 425'].map((d,i)=><path key={d} d={d} stroke={i===3?gold:teal} strokeWidth={5-i*.6} pathLength="1" strokeDasharray="1" strokeDashoffset={1-progress((t-i*.23)/2.1)}/>)}
    {[[392,249,-20],[546,216,-42],[489,194,-60]].map(([x,y,r],i)=><g key={x} transform={`translate(${x} ${y}) rotate(${r}) scale(${progress((t-1-i*.16)/1.2)})`}><path d="M0 0Q-29 -36 -65 -19Q-42 8 0 0" fill="#65a18c" stroke={gold}/></g>)}
  </g>;
  if(kind==='particles'){
    return <g>{Array.from({length:18},(_,i)=>{
      const row=Math.floor(i/6);
      const col=i%6;
      const step=t*(1.5+row*.3)+col*1.8;
      const x=229+col*98+Math.sin(step)*38;
      const y=195+row*78+Math.cos(step+i)*25;
      return <g key={i}><path d={`M${x-15*Math.cos(step)} ${y+11*Math.sin(step+i)}L${x} ${y}`} stroke={gold} opacity=".45"/><circle cx={x} cy={y} r={7+row} fill={i%3===0?teal:gold}/></g>;
    })}</g>;
  }
  if(kind==='orbit')return <g transform="translate(480 271) rotate(-14)">
    {[92,163,238].map((r,i)=>{const a=t*(.93-i*.17)+i*2;return <g key={r}><ellipse rx={r} ry={r*.49} fill="none" stroke={i===1?teal:gold} strokeWidth="1.6"/><circle cx={r*Math.cos(a)} cy={r*.49*Math.sin(a)} r={8+i*2} fill={i===1?teal:light}/></g>;})}<circle r="22" fill={gold}/><circle r="29" fill="none" stroke={gold} opacity=".48"/>
  </g>;
  if(kind==='release')return <g>{Array.from({length:6},(_,i)=>{
    const d=Array.from({length:151},(_,j)=>{const x=j/150;const a=x*Math.PI*4;
      const curl=(1-p)*80*Math.sin(Math.PI*x);return `${j?'L':'M'}${80+800*x+curl*Math.sin(a)} ${255+i*7+curl*Math.cos(a)+11*Math.sin(x*9+t)*p}`;}).join(' ');
    return <path key={i} d={d} stroke={i%2?gold:teal} opacity={.95-i*.08} strokeWidth="2" fill="none"/>;})}</g>;
  if(kind==='embers')return <g transform="translate(480 320)">
    {Array.from({length:16},(_,i)=>{const a=i*Math.PI/8;const r=92+24*Math.sin(t*2+i*.12);return <path key={i} d={`M${70*Math.cos(a)} ${70*Math.sin(a)-45}l${(r-32)*Math.cos(a)} ${(r-32)*Math.sin(a)}`} stroke={gold} opacity=".6"/>;})}
    <path d={`M0 8Q-59 -9 -28 -66Q-9 -93 ${7*Math.sin(t*4)} -126Q4 -88 27 -66Q58 -5 0 8Z`} fill="#d88542"/><path d="M0 5Q-22 -10 -1 -57Q24 -13 0 5Z" fill={light}/>
  </g>;
  return <g transform="translate(480 271)" fill="none" stroke={gold} strokeWidth="3">
    <path d="M-150 0Q0 -125 150 0Q0 125 -150 0Z" pathLength="1" strokeDasharray="1" strokeDashoffset={1-progress(t/.9)}/>
    <circle r="41"/><circle cx={11*Math.sin(t)} r="16" fill={teal}/>
    {[0,1,2].map(i=><ellipse key={i} rx={182+36*i} ry={80+19*i} strokeWidth="1.5" opacity={progress((t-.5-i*.4)/.8)*(.74-i*.16)}/>)}
  </g>;
}

