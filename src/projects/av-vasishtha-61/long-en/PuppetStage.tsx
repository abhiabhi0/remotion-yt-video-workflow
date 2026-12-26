export const ink='#331b23';
export const brass='#e3ac60';
export const cream='#ffe3a5';
export const smooth=(x:number)=>{const u=Math.max(0,Math.min(1,x));return u*u*(3-2*u);};

export function Lotus({x,y,size=1}:{x:number;y:number;size?:number}){
  return <g transform={`translate(${x} ${y}) scale(${size})`} stroke={brass} strokeWidth="1.4">
    {[-60,-36,0,36,60].map((angle,i)=><path key={angle} transform={`rotate(${angle})`} d="M0 0Q-18 -19 0 -51Q17 -23 0 0Z" fill={i===2?'#c46049':'#883d41'}/>)}
    <path d="M-44 0Q0 16 44 0Q0 5 -44 0" fill={brass}/>
  </g>;
}

export function Stage(){
  return <>
    <defs>
      <radialGradient id="silk" cx=".5" cy=".44" r=".79"><stop stopColor="#804137"/><stop offset=".59" stopColor="#572c31"/><stop offset="1" stopColor="#261b26"/></radialGradient>
      <linearGradient id="metal" x2=".8" y2="1"><stop stopColor="#925723"/><stop offset=".28" stopColor="#e5ab56"/><stop offset=".52" stopColor="#ffe0a0"/><stop offset=".8" stopColor="#c3833b"/><stop offset="1" stopColor="#855121"/></linearGradient>
      <radialGradient id="lamplight"><stop stopColor="#ffc979" stopOpacity=".42"/><stop offset=".48" stopColor="#ed963e" stopOpacity=".16"/><stop offset="1" stopColor="#d57b37" stopOpacity="0"/></radialGradient>
      <pattern id="woven" width="7" height="9" patternUnits="userSpaceOnUse"><path d="M0 1H7M1 0V9" stroke="#ffe2af" opacity=".035" strokeWidth=".7"/></pattern>
      <pattern id="vine" width="52" height="18" patternUnits="userSpaceOnUse"><path d="M0 9Q13 -3 26 9T52 9M9 6Q12 0 18 3Q15 8 9 6M32 13Q38 16 43 10Q37 9 32 13" fill="none" stroke={brass} strokeWidth="1"/><circle cx="26" cy="9" r="1.8" fill={brass}/></pattern>
      <pattern id="brocade" width="16" height="20" patternUnits="userSpaceOnUse"><path d="M8 3Q3 9 8 14Q13 9 8 3ZM6 16H10" fill="none" stroke={brass} strokeWidth="1"/></pattern>
    </defs>
    <rect width="960" height="540" fill="url(#silk)"/><rect width="960" height="540" fill="url(#woven)"/>
    <g opacity=".68"><rect x="13" y="12" width="934" height="516" rx="4" fill="none" stroke={brass}/><rect x="20" y="18" width="920" height="18" fill="url(#vine)"/><rect x="20" y="505" width="920" height="18" fill="url(#vine)"/></g>
  </>;
}

export function Puppet({sage=false,x,y,scale=1,t,gesture=1}:{sage?:boolean;x:number;y:number;scale?:number;t:number;gesture?:number}){
  const skin=sage?'#c38457':'#477e83';
  const robe=sage?'#d88645':'#9b4144';
  const motion=Math.sin(t*1.24)*gesture;
  return <g transform={`translate(${x} ${y}) scale(${sage?-scale:scale} ${scale})`} stroke={ink} strokeWidth="2.2" strokeLinejoin="round">
    <ellipse cy="4" rx="102" ry="10" fill="#25151c" opacity=".45" stroke="none"/>
    <path d="M-48 -86Q-82 -55 -78 -24Q-105 6 -63 5Q-29 2 5 -7Q56 10 86 -2Q101 -16 79 -30L15 -60Z" fill={robe}/>
    <path d="M-72 -22Q-29 -45 13 -30T74 -9M-55 -7Q-22 -25 5 -20" fill="none" stroke={brass}/>
    <path d="M-27 -136Q-55 -126 -59 -96L-65 -44Q-24 -23 19 -53L10 -96L3 -130Z" fill={skin}/>
    <path d="M-41 -129Q-50 -83 -15 -50L13 -40L-6 -26Q-45 -40 -63 -63Q-59 -111 -41 -129Z" fill={robe}/>
    <path d="M-41 -129Q-50 -83 -15 -50L13 -40L-6 -26Q-45 -40 -63 -63Q-59 -111 -41 -129Z" fill="url(#brocade)"/>
    <g transform={`rotate(${1.4*motion} -15 -136)`}>
      <path d="M-34 -137Q-45 -149 -43 -177Q-43 -203 -16 -208Q6 -209 16 -192L23 -176L35 -168L24 -164L24 -156L29 -153L21 -150Q22 -137 8 -134L-1 -133L2 -119Q-16 -109 -32 -127Z" fill={skin}/>
      {sage?<><path d="M-45 -169Q-61 -199 -37 -211Q-50 -234 -30 -242Q-6 -250 0 -229Q5 -217 -9 -213Q12 -212 17 -191Q-5 -207 -32 -180Z" fill="#d5bda0"/><path d="M-31 -169Q-10 -141 23 -155Q33 -139 12 -117Q1 -104 -21 -100Q-10 -115 -25 -119Q-41 -133 -31 -169Z" fill="#e0c8a7"/><path d="M-26 -150Q-13 -125 -7 -120M-14 -148Q-1 -136 3 -132" fill="none" stroke="#936f5b"/></>:<><path d="M-37 -147Q-66 -158 -48 -190Q-40 -207 -12 -213L12 -196Q-12 -201 -28 -177Z" fill={ink}/><path d="M-44 -193L-52 -223L-31 -214L-21 -242L-5 -215L9 -230L13 -199Z" fill="url(#metal)"/><path d="M-43 -199Q-18 -212 12 -201" fill="none" stroke={cream} strokeWidth="4"/><path d="M-22 -224l5 6 -5 6 -5 -6Z" fill="#8e393a"/></>}
      <path d="M-3 -183Q6 -190 17 -182M-1 -175Q7 -181 15 -176Q9 -171 -1 -175Z" fill={ink} strokeWidth="1"/><circle cx="11" cy="-176" r="1.4" fill={cream} stroke="none"/>
      <path d="M10 -191L12 -185" stroke="#fcdf9f" strokeWidth="2.7"/><circle cx="-31" cy="-161" r="5" fill="none" stroke={brass} strokeWidth="2.4"/>
    </g>
    <g transform={`rotate(${-5*motion} -25 -103)`}><path d="M-29 -110Q-12 -114 -6 -98L10 -77L41 -89L48 -101L52 -98L51 -89L62 -94Q66 -91 58 -86L45 -78L12 -59Q3 -55 -4 -62L-36 -90Z" fill={skin}/><path d="M32 -85L37 -76" stroke={brass} strokeWidth="4"/></g>
    <path d="M-35 -121Q-20 -98 -1 -116" fill="none" stroke={brass} strokeDasharray={sage?'2 3':undefined} strokeWidth="3"/>
  </g>;
}

export function Pavilion({t}:{t:number}){
  return <g>
    <path d="M85 420V211Q85 160 169 146Q218 85 330 126Q399 83 480 58Q561 83 630 126Q742 85 791 146Q875 160 875 211V420" fill="none" stroke={brass} opacity=".55" strokeWidth="2"/>
    <g fill="none" stroke={brass} opacity=".3">
      <path d="M105 216Q105 168 175 157Q220 100 328 138Q403 98 480 72Q557 98 632 138Q740 100 785 157Q855 168 855 216"/>
      <path d="M369 344V281Q369 267 381 262Q392 245 403 262Q416 267 416 281V344M453 344V272Q453 253 468 248Q480 223 492 248Q507 253 507 272V344M544 344V281Q544 267 557 262Q568 245 579 262Q591 267 591 281V344M347 344H613M339 349H621"/>
    </g>
    {[0,1].map(side=><g key={side} transform={side?'translate(960 0) scale(-1 1)':undefined} stroke={brass} strokeWidth=".9">
      <path d="M22 71Q88 61 174 95Q205 107 246 94" fill="none"/>
      {Array.from({length:12},(_,i)=>{
        const x=34+i*16, y=69+28*Math.sin(i/11*Math.PI*.6);
        return <g key={i} transform={`translate(${x} ${y}) rotate(${(i%2?18:-21)+3*Math.sin(t*1.4+i*.6)})`}>
          <path d="M0 0Q-13 9 -8 28Q10 22 0 0Z" fill={i%3?'#556b50':'#8c7244'}/><path d="M0 0L-7 24" fill="none"/>
        </g>;
      })}
    </g>)}
    {[92,868].map(x=><g key={x} fill="#a36140" stroke={brass}><path d={`M${x-9} 211h18l-4 176h-10Z`}/><rect x={x-15} y="200" width="30" height="13"/><rect x={x-18} y="389" width="36" height="14"/></g>)}
    <path d="M68 418H892M90 426H870" stroke={brass} opacity=".6"/>
    <Puppet x={286} y={409} scale={.98} t={t}/><Puppet sage x={677} y={408} scale={1.03} t={t+.8}/>
    <Lotus x={480} y={409} size={.65}/>
  </g>;
}
