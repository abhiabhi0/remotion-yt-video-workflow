import React from 'react';

export const c = {
  bg: '#0B1422',
  plate: '#142438',
  edge: '#465B73',
  ink: '#F2F5F9',
  soft: '#BDCAD9',
  blue: '#57D9EA',
  gold: '#FFD078',
  yes: '#70E3AA',
  no: '#FF857A',
};
const { bg, plate, edge, ink, soft, blue, gold, yes, no } = c;
export const ramp = (n: number) => Math.min(1, Math.max(0, n));
export const ease = (n: number) => 1 - (1 - ramp(n)) ** 3;
export const row = (n: number, fn: (i: number) => React.ReactNode) =>
  Array.from({ length: n }, (_, i) => <React.Fragment key={i}>{fn(i)}</React.Fragment>);
export const Tick = ({
  x,
  y,
  ok = true,
  r = 36,
}: {
  x: number;
  y: number;
  ok?: boolean;
  r?: number;
}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 36})`} stroke={ok ? yes : no} strokeWidth={6}>
    <circle r="36" fill={bg} />
    <path d={ok ? 'M-16 1l11 11 22-24' : 'M-13 -13L13 13M-13 13L13 -13'} fill="none" />
  </g>
);

function Parcel() {
  return (
    <g stroke={gold} fill={plate}>
      <path d="M0 30L61 0 124 30V103L62 136 0 103Z" />
      <path
        d="M0 30L62 61 124 30M62 61V136M29 16L92 46V73L105 66V40L42 10Z"
        fill={gold}
        fillOpacity=".18"
      />
      <path d="M14 83l29 15m-29-2 17 9" />
    </g>
  );
}
function Shoe() {
  return (
    <g stroke={ink} fill={plate} strokeWidth="5">
      <path d="M5 100Q14 87 12 40Q13 12 31 19Q74 65 111 6Q122-9 141 13L202 63Q207 68 264 79Q287 84 282 112L266 125H19Z" />
      <path
        d="M6 98Q88 105 123 97Q183 110 281 98L285 118Q279 131 241 132H16Q0 130 6 98Z"
        fill={ink}
      />
      <path d="M18 51Q60 55 88 97M89 86L157 43 170 55 129 88Z" fill={blue} stroke={blue} />
      <path d="M119 29l19-11m-3 26 19-11m-2 24 17-10m1 22 15-9" stroke={gold} strokeWidth="8" />
      <path d="M25 113h74m29 2h74" stroke={plate} />
    </g>
  );
}
function Radio({ t }: { t: number }) {
  return (
    <g stroke={ink} fill={plate}>
      <rect x="135" y="34" width="21" height="151" rx="10" />
      <rect x="230" y="124" width="48" height="39" rx="8" fill={gold} />
      <rect x="110" y="155" width="201" height="246" rx="31" />
      <rect x="138" y="185" width="145" height="65" rx="9" fill={bg} />
      {row(11, (i) => (
        <path
          stroke={blue}
          strokeWidth="6"
          d={`M${151 + i * 12} 217v${Math.sin(i * 0.9 + t * 7) * 18}`}
        />
      ))}
      {row(4, (i) => (
        <path stroke={soft} d={`M150 ${282 + i * 18}h115`} />
      ))}
      <circle cx="210" cy="373" r="9" fill={gold} />
      {row(3, (i) => (
        <path
          d={`M${182 + i * 42} 19q${36 + i * 9} 40 0 85`}
          fill="none"
          stroke={blue}
          strokeWidth="7"
          opacity={0.5 + 0.45 * Math.sin(t * 4 - i)}
        />
      ))}
    </g>
  );
}
function Depot({ t, truck, gate }: { t: number; truck: boolean; gate: boolean }) {
  const x = gate ? 30 + 135 * ease((t - 2.5) / 3) : 12 + 18 * ease(t / 3);
  return (
    <g>
      <path d="M10 371H493M55 396h334" stroke={edge} />
      <path fill={plate} d="M42 350V131L232 26 450 131V350Z" />
      <path stroke={blue} strokeWidth="8" d="M21 141L232 24 472 141" />
      <path d="M69 147H420M227 59V134M152 101v31m156-32v32" stroke={edge} />
      {row(3, (i) => (
        <rect x={169 + i * 47} y="110" width="31" height="13" fill={blue} stroke="none" />
      ))}
      <rect x="80" y="177" width="222" height="173" fill={bg} />
      {row(3, (i) => (
        <path d={`M85 ${187 + i * 10}h212`} stroke={edge} />
      ))}
      <path d="M335 349V203H412V349M337 263h74" />
      <path fill={blue} fillOpacity=".3" d="M350 219h47v32h-47z" />
      {truck ? (
        <g transform={`translate(${x} 240)`}>
          <path fill={bg} d="M0 0H178V98H0Z" />
          <path d="M14 14h150v66H14z" stroke={gold} fill={gold} fillOpacity=".1" />
          <path d="M51 47h74m-20-17 20 17-20 17" stroke={gold} strokeWidth="7" />
          <path d="M178 29H228L264 73V99H178Z" fill={blue} stroke={blue} />
          <path d="M197 41h26l21 27h-47z" fill={bg} stroke={bg} />
          {[48, 215].map((k) => (
            <g key={k}>
              <circle cx={k} cy="106" r="23" fill={bg} />
              <circle cx={k} cy="106" r="8" fill={soft} />
            </g>
          ))}
        </g>
      ) : (
        <>
          {[0, 1, 2].map((i) => (
            <g transform={`translate(${96 + 62 * i} 282) scale(.48)`} key={i}>
              <Parcel />
            </g>
          ))}
          <g transform="translate(158 216) scale(.48)">
            <Parcel />
          </g>
        </>
      )}
      {gate && (
        <g>
          <rect x="453" y="265" width="28" height="104" fill={plate} />
          <path
            transform={`rotate(${77 * ease((t - 1.4) / 1.5)} 467 280)`}
            d="M467 280H296"
            stroke={gold}
            strokeWidth="13"
          />
          <circle cx="467" cy="280" r="8" fill={bg} />
        </g>
      )}
    </g>
  );
}
function Cup({ t }: { t: number }) {
  return (
    <g>
      <g transform="rotate(-14 230 200)" stroke={edge}>
        <path d="M48 79h325v301H48z" fill={plate} />
        {row(8, (i) => (
          <path d={`M72 ${110 + i * 32}h270`} strokeDasharray="2 9" />
        ))}
      </g>
      <g transform={`translate(0 ${-12 * ease(t / 3)})`}>
        <circle cx="233" cy="221" r="153" fill={bg} stroke={soft} />
        <circle cx="233" cy="221" r="141" stroke={edge} />
        <g transform="rotate(28 233 221)">
          <rect x="328" y="197" width="89" height="46" rx="22" stroke={ink} strokeWidth="14" />
        </g>
        <circle cx="233" cy="221" r="111" fill={ink} />
        <circle cx="233" cy="221" r="95" stroke={bg} fill={bg} />
        <circle cx="233" cy="221" r="86" stroke={gold} fill={gold} fillOpacity=".16" />
        <path stroke={gold} strokeWidth="7" d="M161 218Q166 166 218 151" />
        {row(5, (i) => (
          <circle
            stroke={gold}
            strokeWidth="2"
            cx={253 + Math.sin(i * 0.8) * 28}
            cy={280 - i * 9}
            r={2 + (i % 3)}
          />
        ))}
      </g>
      <g transform="rotate(16 438 247)">
        <path d="M430 104h17v222l-8 26-9-26Z" stroke={blue} fill={blue} />
        <path d="M430 134h17m-17 182h17" stroke={bg} />
      </g>
    </g>
  );
}
function Identity({ cert = false }: { cert?: boolean }) {
  return (
    <g>
      <path d="M170 104L114 14M326 104L387 14" stroke={edge} strokeWidth="18" />
      <rect
        x="52"
        y="93"
        width="396"
        height="267"
        rx="28"
        fill={plate}
        stroke={cert ? blue : gold}
      />
      <path d="M212 120h76" strokeWidth="12" stroke={bg} />
      {cert ? (
        <>
          <path d="M98 170h224m-224 37h304m-304 37h130" />
          <path d="M103 305q65-85 41 0q70-40 89-6" stroke={blue} />
          <path d="M307 304l-12 90 37-25 21 24 22-94" fill={plate} stroke={blue} />
          <circle cx="344" cy="275" r="52" fill={bg} stroke={blue} />
          <path d="M324 274l15 15 26-32" stroke={blue} strokeWidth="7" />
        </>
      ) : (
        <>
          <rect x="88" y="161" width="126" height="154" rx="12" fill={bg} stroke={edge} />
          <circle cx="151" cy="212" r="31" fill={gold} stroke="none" />
          <path d="M103 298q0-92 96 0Z" fill={gold} stroke="none" />
          <path d="M254 186h142m-142 35h94" stroke={ink} strokeWidth="8" />
          {row(16, (i) => (
            <path stroke={gold} d={`M${256 + i * 9} 260v43`} strokeWidth={(i % 3) + 3} />
          ))}
        </>
      )}
    </g>
  );
}

export type Art =
  | 'coffee'
  | 'phone'
  | 'shoe'
  | 'radio'
  | 'warehouse'
  | 'truck'
  | 'gate'
  | 'parcel'
  | 'badge'
  | 'cert'
  | 'lock'
  | 'server'
  | 'clock'
  | 'token'
  | 'document'
  | 'chip';
export function Artwork({ art, t }: { art: Art; t: number }) {
  const k = t * 1.8;
  const pictures: Record<Art, () => React.ReactNode> = {
    coffee: () => <Cup t={t} />,
    radio: () => <Radio t={t} />,
    warehouse: () => <Depot t={t} truck={false} gate={false} />,
    truck: () => <Depot t={t} truck gate={false} />,
    gate: () => <Depot t={t} truck gate />,
    parcel: () => (
      <g transform="translate(90 40) scale(2.5)">
        <Parcel />
      </g>
    ),
    shoe: () => (
      <g transform="translate(25 117) scale(1.55)">
        <Shoe />
      </g>
    ),
    phone: () => (
      <g>
        <rect x="115" y="10" width="270" height="414" rx="37" fill={plate} />
        <path d="M213 33h74M220 401h60" strokeWidth="8" />
        <g transform="translate(143 110) scale(.76)">
          <Shoe />
        </g>
        <rect
          x="147"
          y="300"
          width="206"
          height="62"
          rx="14"
          stroke={blue}
          fill={blue}
          fillOpacity=".18"
        />
        <path d="M227 332h46m-13-14 14 14-14 14" stroke={blue} strokeWidth="7" />
        <circle
          cx="251"
          cy="331"
          r={24 + (42 * (t % 2)) / 2}
          stroke={blue}
          opacity={1 - (t % 2) / 2}
        />
      </g>
    ),
    cert: () => <Identity cert />,
    badge: () => <Identity />,
    lock: () => (
      <g>
        <path d="M151 205V129a99 99 0 1 1 198 0v76" stroke={blue} strokeWidth="24" />
        <rect x="81" y="176" width="338" height="210" rx="30" fill={plate} />
        <circle cx="250" cy="265" r="32" fill={gold} stroke="none" />
        <path stroke={gold} strokeWidth="21" d="M250 266v61" />
      </g>
    ),
    server: () => (
      <g>
        {row(3, (i) => (
          <g transform={`translate(58 ${50 + i * 113})`}>
            <rect width="384" height="98" rx="16" fill={plate} />
            <circle
              cx="49"
              cy="50"
              r="12"
              fill={blue}
              stroke="none"
              opacity={0.7 + 0.3 * Math.sin(k * 2 + i)}
            />
            {row(6, (j) => (
              <path stroke={soft} d={`M${241 + 18 * j} 34v30`} strokeWidth="7" />
            ))}
          </g>
        ))}
      </g>
    ),
    clock: () => (
      <g>
        <circle cx="250" cy="218" r="181" fill={plate} />
        {row(12, (i) => (
          <path d="M250 55v16" transform={`rotate(${i * 30} 250 218)`} />
        ))}
        <path d="M250 128V218l72 38" strokeWidth="13" />
        <path stroke={gold} d="M250 84v164" transform={`rotate(${t * 24} 250 218)`} />
        <circle cx="250" cy="218" r="10" fill={gold} />
      </g>
    ),
    token: () => (
      <g transform="rotate(-9 250 220)" stroke={gold}>
        <path d="M37 104H463V184a36 36 0 0 0 0 72V336H37V256a36 36 0 0 0 0-72Z" fill={plate} />
        <path d="M332 107V333" strokeDasharray="7 11" />
        <circle cx="145" cy="218" r="35" strokeWidth="11" />
        <path d="M183 218h92m-13 0v29m-25-29v18" strokeWidth="11" />
        {row(8, (i) => (
          <path d={`M362 ${140 + i * 22}h44`} strokeWidth={4 + (i % 3)} />
        ))}
      </g>
    ),
    document: () => (
      <g>
        <path d="M107 24h206l82 82v295H107Z" fill={plate} />
        <path d="M313 24v82h82" />
        {row(6, (i) => (
          <path
            d={`M${150 + (i % 3) * 19} ${141 + i * 37}H${[294, 332, 262][i % 3]}`}
            stroke={i % 2 ? blue : soft}
            strokeWidth="10"
          />
        ))}
      </g>
    ),
    chip: () => (
      <g>
        {row(4, (i) => (
          <g transform={`rotate(${i * 90} 250 220)`}>
            {row(7, (j) => (
              <path d={`M${148 + j * 34} 32v52`} stroke={blue} strokeWidth="10" />
            ))}
          </g>
        ))}
        <rect x="103" y="73" width="294" height="294" rx="22" fill={plate} />
        {row(16, (i) => (
          <rect
            x={143 + (i % 4) * 57}
            y={113 + Math.floor(i / 4) * 57}
            width="43"
            height="43"
            rx="5"
            stroke="none"
            fill={blue}
            opacity={0.5 + 0.38 * Math.sin(k + i)}
          />
        ))}
      </g>
    ),
  };
  return (
    <g stroke={ink} fill="none" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      {pictures[art]()}
    </g>
  );
}
