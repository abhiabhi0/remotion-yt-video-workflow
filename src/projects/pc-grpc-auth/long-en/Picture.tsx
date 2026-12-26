import React from 'react';
import { Artwork, c, Tick, ramp, ease, row, type Art } from './Artwork';
import { shots, type Shot } from './score';
import type { Caption } from '@remotion/captions';

const { ink, soft, edge, blue, gold, bg, plate, no } = c;
const mono = 'JetBrains Mono, monospace';
const body = 'Inter, sans-serif';
type Props = { s: Shot; t: number; p: number };
function Label({
  x,
  y,
  size = 46,
  fill = ink,
  center = false,
  code = false,
  children,
  width = 1650,
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  center?: boolean;
  code?: boolean;
  children: string;
  width?: number;
}) {
  if (!children) return null;
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      data-room={width}
      xmlSpace="preserve"
      style={{ whiteSpace: 'pre' }}
      fontWeight={code ? 600 : 700}
      fontFamily={code ? mono : body}
      fontSize={size}
      letterSpacing={code ? 0 : -size * 0.032}
      textAnchor={center ? 'middle' : 'start'}
    >
      {children}
    </text>
  );
}
function Illustration({
  art,
  x,
  y,
  scale,
  t,
}: {
  art: Art;
  x: number;
  y: number;
  scale: number;
  t: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(-250 -220)`}>
      <Artwork art={art} t={t} />
    </g>
  );
}
function Target({ x, y, r, p }: { x: number; y: number; r: number; p: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={edge} fill="none">
      <circle r={r} opacity=".36" strokeWidth="2" />
      <g transform={`rotate(${p * 28})`}>
        {row(48, (i) => (
          <path
            transform={`rotate(${i * 7.5})`}
            stroke={i % 12 === 0 ? blue : edge}
            strokeWidth="3"
            opacity={i % 12 === 0 ? 0.85 : 0.5}
            d={`M0 ${-r - 6}v${i % 4 ? 9 : 18}`}
          />
        ))}
        <circle r={r} stroke={blue} strokeWidth="4" strokeDasharray={`${r * 0.28} ${r * 6.1}`} />
      </g>
    </g>
  );
}
function Hero({ s, t, p }: Props) {
  const lines = (copy: string, len: number) =>
    copy.split(' ').reduce<string[]>((a, w) => {
      const tail = a[a.length - 1];
      if (tail && tail.length + w.length < len) a[a.length - 1] += ' ' + w;
      else a.push(w);
      return a;
    }, []);
  const title = lines(s.title, 17),
    sub = lines(s.sub, 31);
  const y = 441 - ((title.length - 1) * 119 + sub.length * 60) / 2;
  const enter = ease(t / 0.65);
  return (
    <>
      <Target x={1400} y={449} r={338} p={p} />
      <Illustration
        art={s.art!}
        t={t}
        x={1400}
        y={449 + 18 * (1 - enter)}
        scale={1.15 + 0.075 * ease(p)}
      />
      {s.status !== undefined && (
        <g opacity={ease((t - (s.marks[0] ?? 1.3)) / 0.45)}>
          <Tick x={1615} y={713} ok={s.status} r={56} />
        </g>
      )}
      <g transform={`translate(${(enter - 1) * 16} 0)`}>
        <path
          d={`M156 ${y - 114}h${38 + 100 * enter}`}
          stroke={s.status === false ? no : blue}
          strokeWidth="8"
        />
        {title.map((a, i) => (
          <Label key={i} x={150} y={y + i * 119} size={a.length >= 15 ? 87 : 94} width={890}>
            {a}
          </Label>
        ))}
        <g opacity={ease((t - (s.marks[0] ?? 0.48)) / 0.6)}>
          {sub.map((a, i) => (
            <Label
              key={i}
              x={155}
              y={y + title.length * 119 - 16 + i * 60}
              size={48}
              fill={soft}
              width={880}
            >
              {a}
            </Label>
          ))}
        </g>
      </g>
    </>
  );
}
function Line({
  a,
  b,
  y,
  t,
  double = false,
  blocked = false,
  paint = blue,
}: {
  a: number;
  b: number;
  y: number;
  t: number;
  double?: boolean;
  blocked?: boolean;
  paint?: string;
}) {
  const u = ramp(t / 1.65),
    d = Math.sign(b - a),
    x = a + (b - a) * u;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${a} ${y}H${b}`} stroke={edge} strokeWidth="3" strokeDasharray="5 13" />
      {double && (
        <path d={`M${a} ${y - 17}H${x} M${a} ${y + 17}H${x}`} stroke={paint} strokeWidth="3" />
      )}
      <path d={`M${a} ${y}H${x}`} stroke={paint} strokeWidth="6" />
      {u > 0 && (
        <path
          d={`M${x - d * 19} ${y - 13}L${x} ${y}l${-d * 19} 13`}
          stroke={paint}
          strokeWidth="6"
        />
      )}
      {blocked && u === 1 && <path d={`M${b} ${y - 35}v70`} stroke={no} strokeWidth="10" />}
    </g>
  );
}
const icons: Record<string, Art> = {
  Client: 'phone',
  Phone: 'phone',
  Customer: 'phone',
  Warehouse: 'warehouse',
  Stockroom: 'radio',
  Inventory: 'parcel',
  Permission: 'badge',
  Token: 'token',
  'New token': 'token',
  Metadata: 'token',
  'Internal CA': 'cert',
  Certificate: 'cert',
  Issuer: 'cert',
  Order: 'shoe',
  Gateway: 'gate',
  'API Gateway': 'gate',
  Validation: 'lock',
  Interceptor: 'lock',
  Compiler: 'chip',
  'Binary data': 'parcel',
  Messages: 'parcel',
  Stream: 'radio',
  Request: 'document',
  Headers: 'document',
  Trailers: 'document',
  '.proto': 'document',
  'Go call': 'document',
  'Java handler': 'server',
  Unknown: 'badge',
};
function Flow({ s, t, p }: Props) {
  const n = s.items.length,
    x = (i: number) => (n === 2 ? 466 + i * 988 : 359 + i * 602);
  const denied = ['denied', 'reject'].includes(s.tag),
    issuance = s.tag === 'issue',
    reverse = ['contract', 'languages'].includes(s.tag) || issuance;
  // Finish each connection on its spoken destination. The certificate
  // presentation runs right to left, while issuance starts in the center.
  const step = s.tag === 'present' ? 1 : n === 2 ? 1.6 : 1.75;
  const arrival = (i: number) => s.marks[i] ?? (reverse ? step : (i + 1) * step);
  const secure = ['tls', 'verifyServer', 'verifyClient', 'mutual', 'allowed', 'denied'].includes(
    s.tag,
  );
  return (
    <>
      {row(n - 1, (i) => {
        const back = (reverse && i === 0) || s.tag === 'verifyServer' || s.tag === 'present',
          block = denied && i === 0;
        if (denied && i > 0) return null;
        const left = x(i) + 189,
          right = x(i + 1) - 189;
        const leg = s.tag === 'present' ? 1 - i : i;
        const finish = arrival(leg);
        const delay = Math.max(0, finish - 1.5, leg && !reverse ? arrival(leg - 1) : 0);
        return (
          <Line
            a={back ? right : left}
            b={back ? left : right}
            y={450}
            t={(1.65 * (t - delay)) / (finish - delay)}
            double={secure}
            blocked={block}
            paint={block ? no : blue}
          />
        );
      })}
      {s.items.map((name, i) => {
        const order = s.tag === 'present' || s.tag === 'verifyServer' ? n - 1 - i : i;
        const arrive = reverse ? (i === 1 ? 0 : arrival(i / 2)) : order ? arrival(order - 1) : 0;
        const lit = ease((t - arrive) / 0.35);
        return (
          <g key={i} opacity={s.marks.length && arrive ? lit : 0.38 + 0.62 * lit}>
            <Target x={x(i)} y={450} r={154} p={p} />
            <Illustration
              art={icons[name] || 'server'}
              x={x(i)}
              y={450}
              scale={0.49 + lit * 0.055}
              t={t}
            />
            <Label x={x(i)} y={705} size={49} width={532} center fill={lit > 0.4 ? ink : soft}>
              {name}
            </Label>
            {((denied && i === 0) || (s.tag === 'allowed' && i === 1)) && t >= arrival(0) && (
              <Tick x={x(i) + 115} y={560} ok={!denied} />
            )}
          </g>
        );
      })}
    </>
  );
}
function Lanes({ s, t: seconds, p }: Props) {
  const stream = s.items.length === 2;
  // The hosts name three modes in under four seconds. Complete the example
  // before the next mode, even when that leaves just 1.36 seconds.
  const t = Math.max(seconds, p * (stream ? 4.6 : 8.4));
  if (stream) {
    return (
      <>
        <Illustration art="phone" x={342} y={450} scale={0.68} t={t} />
        <Illustration art="server" x={1578} y={450} scale={0.68} t={t} />
        {s.items.map((a, i) => (
          <Label key={a} x={i ? 1578 : 342} center y={705}>
            {a}
          </Label>
        ))}
        {row(2, (i) => {
          const multi = s.sub === 'both' || s.sub === (i ? 'receive' : 'send');
          const delay = i === 0 ? 0 : s.sub === 'both' ? 0.62 : s.sub === 'send' ? 2 : 1.88;
          const start = i ? 1370 : 550,
            end = i ? 550 : 1370,
            y = i ? 521 : 379;
          return (
            <g>
              <Line a={start} b={end} y={y} t={(t - delay) * 2.5} />
              {row(multi ? 12 : 1, (j) => {
                const u =
                  (t - delay - j * (s.sub === 'send' ? 0.42 : 0.8)) /
                  (s.sub === 'send' ? 0.72 : 1.85);
                if (s.sub === 'send' && j > 3) return null;
                return u >= 0 && u <= 1 ? (
                  <rect
                    x={start + (end - start) * u - 32}
                    y={y - 24}
                    rx="10"
                    width="64"
                    height="48"
                    fill={i ? gold : blue}
                    stroke={bg}
                    strokeWidth="4"
                  />
                ) : null;
              })}
            </g>
          );
        })}
      </>
    );
  }
  const wait = s.sub === 'blocked',
    serial = s.sub === 'serial',
    frames = s.sub === 'frames',
    fan = s.sub === 'fan';
  return (
    <>
      {s.items.map((a, i) => {
        const y = 331 + i * 152;
        const start = serial ? i * 1.85 : wait && i ? 5 + i * 0.9 : i * 0.37;
        const length = serial ? 1.8 : wait ? (i ? 0.86 : 5.8) : fan ? 2 + i : [5.7, 2.4, 3.9][i];
        const u = ramp((t - start) / length);
        const left = 558 + start * 132;
        const w = length * 132;
        return (
          <g key={i}>
            <Label x={149} y={y + 15} size={46} width={385}>
              {a}
            </Label>
            <path d={`M553 ${y}H1720`} stroke={edge} strokeDasharray="4 12" strokeWidth="4" />
            {frames ? (
              row(4, (j) => (
                <rect
                  x={560 + (j * 3 + i) * 95}
                  y={y - 29}
                  rx={10}
                  width={78 * ease((t - (j * 3 + i) * 0.4) / 0.48)}
                  height="58"
                  fill={i === 1 ? gold : blue}
                />
              ))
            ) : (
              <>
                <rect
                  x={left}
                  y={y - 28}
                  rx="12"
                  width={w}
                  height="56"
                  fill={plate}
                  stroke={edge}
                  strokeWidth="2"
                />
                <rect
                  x={left}
                  y={y - 28}
                  rx="12"
                  width={w * u}
                  height="56"
                  fill={i === 0 ? gold : blue}
                />
                {u === 1 && <Tick x={left + w + 48} y={y} r={25} />}
              </>
            )}
          </g>
        );
      })}
      <path d="M556 750H1720l-22-14m22 14-22 14" stroke={soft} fill="none" strokeWidth="4" />
      <Label x={150} y={765} fill={soft} size={38}>
        Time
      </Label>
    </>
  );
}
// Keep the topology fixed as the camera follows the same purchase through the services.
function Checkout({ s, t }: Props) {
  const stock = s.tag === 'stock',
    pay = s.tag === 'payment',
    inside = stock || pay;
  const end = stock ? 337 : 642;
  const arrival = s.marks[0] ?? 2.65;
  const u = ease(t / arrival);
  return (
    <>
      <path d="M763 274V803" stroke={edge} strokeWidth={3} strokeDasharray="9 14" />
      <g opacity={inside ? 0.38 : 1}>
        <Illustration art="phone" x={260} y={466} scale={0.5} t={t} />
        <Label x={260} y={662} center>
          Phone
        </Label>
        <Line a={357} b={476} y={467} t={2} />
        <Illustration art="warehouse" x={610} y={466} scale={0.43} t={t} />
        <Label x={610} y={662} center>
          Gateway
        </Label>
        <Line
          a={722}
          b={865}
          y={467}
          t={inside ? 2 : (1.65 * (t - s.marks[0])) / (s.marks[1] - s.marks[0])}
        />
      </g>
      <g opacity={inside ? 1 : ease((t - s.marks[1]) / 0.4)}>
        <Illustration art="shoe" x={1020} y={466} scale={0.54} t={t} />
        <Label x={1020} y={662} center>
          Order
        </Label>
      </g>
      {row(2, (i) => {
        const y = i ? 642 : 337,
          lit = inside && end === y;
        const d = `M1174 466H1220Q1260 466 1260 ${i ? 506 : 426} V${i ? 602 : 377} Q1260 ${y} 1300 ${y}H1432`;
        return (
          <g opacity={lit ? 1 : !inside || (stock && i === 1) ? 0 : 0.32}>
            <path d={d} fill="none" stroke={edge} strokeWidth="5" />
            {lit && (
              <path
                d={d}
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - u}
                strokeWidth="8"
                fill="none"
                stroke={blue}
              />
            )}
            <Illustration art={i ? 'server' : 'parcel'} x={1577} y={y} scale={0.39} t={t} />
            <Label x={1577} y={y + 142} size={43} center>
              {i ? 'Payment' : 'Inventory'}
            </Label>
            {lit && t >= arrival && <Tick x={1452} y={y} r={29} />}
          </g>
        );
      })}
    </>
  );
}

function Trust({ s, t }: Props) {
  const both = ['mutual', 'both', 'defense'].includes(s.tag),
    token = s.tag === 'both' || s.tag === 'defense';
  return (
    <>
      <Illustration art="shoe" x={353} y={503} scale={0.78} t={t} />
      <Illustration art="server" x={1567} y={503} scale={0.78} t={t} />
      <Label x={353} y={742} center>
        Order
      </Label>
      <Label x={1567} y={742} center>
        Payment
      </Label>
      <Line a={580} b={1340} y={520} double t={both ? 3 : t} />
      <Label x={960} y={641} size={46} center fill={blue}>
        {both ? 'mTLS connection' : 'TLS connection'}
      </Label>
      {token ? (
        <g opacity={ease((t - (s.marks[0] ?? 0)) / 0.5)}>
          <Illustration
            art="token"
            x={692 + 536 * ramp((t - (s.marks[0] ?? 0)) / 4)}
            y={414}
            scale={0.36}
            t={t}
          />
          <Label x={960} y={318} size={42} center fill={gold}>
            JWT in metadata
          </Label>
        </g>
      ) : (
        <>
          <Illustration art="cert" x={1567} y={311} scale={0.3} t={t} />
          {both && <Illustration art="cert" x={353} y={311} scale={0.3} t={t} />}
          {t > 1 && <Tick x={1660} y={348} r={28} />}
          {both && t > 2 && <Tick x={446} y={348} r={28} />}
        </>
      )}
    </>
  );
}

function Inspection({ s, t }: Props) {
  const reject = s.tag === 'reject';
  const arrival = s.marks[0] ?? 2.2;
  const passed = s.marks[1] ?? arrival + 0.9;
  const u = ramp(t / arrival),
    v = reject ? 0 : ramp((t - passed) / 1.6);
  return (
    <>
      <path d="M208 565H1712" stroke={edge} strokeWidth="8" />
      {row(29, (i) => (
        <circle cx={224 + 52 * i} cy={596} r={13} stroke={edge} strokeWidth={4} fill={plate} />
      ))}
      <path
        d="M805 561V323Q805 300 830 300H1090Q1115 300 1115 323V561"
        stroke={soft}
        strokeWidth="11"
        fill="none"
      />
      <Illustration art="server" x={1570} y={431} scale={0.51} t={t} />
      <g opacity={1 - ease((v - 0.6) / 0.4)}>
        <Illustration art="token" x={328 + 632 * u + 608 * v} y={460} scale={0.5} t={t} />
      </g>
      {u === 1 && (
        <path
          d={`M821 ${340 + 176 * ramp(t - arrival)}h278`}
          strokeWidth="7"
          stroke={reject ? no : blue}
        />
      )}
      {t >= (reject ? arrival : passed) && <Tick x={960} y={306} r={35} ok={!reject} />}
      {v === 1 && <Tick x={1680} y={491} r={31} />}
      {['Token', 'Interceptor', 'Handler'].map((a, i) => (
        <Label key={i} x={[328, 960, 1570][i]} center y={719} fill={reject && i === 2 ? soft : ink}>
          {a}
        </Label>
      ))}
    </>
  );
}

function Stage({ s, t, p }: Props) {
  if (s.mode === 'hero') return <Hero s={s} t={t} p={p} />;
  if (s.mode === 'focus')
    return (
      <>
        <path
          d={`M${960 - 745 * ease(t / 0.8)} 477H${960 + 745 * ease(t / 0.8)}`}
          stroke={blue}
          strokeWidth="5"
        />
        <Label center x={960} y={414} size={s.title.length > 29 ? 78 : 95}>
          {s.title}
        </Label>
        <g opacity={ease((t - (s.marks[0] ?? 1.45)) / 0.6)}>
          <Label center x={960} y={596} size={55} fill={soft}>
            {s.sub}
          </Label>
        </g>
      </>
    );
  const code = s.tag === 'unauthenticated' || s.tag === 'forbidden';
  return (
    <>
      <Label
        x={147}
        y={164}
        size={s.title.length > 33 ? 68 : 77}
        code={code}
        fill={code ? gold : ink}
      >
        {s.title}
      </Label>
      <path d="M150 218H1770" stroke={edge} strokeWidth="2" />
      <path d={`M150 218h${60 + 140 * ease(t / 0.7)}`} stroke={blue} strokeWidth="7" />
      {['gateway', 'stock', 'payment'].includes(s.tag) ? (
        <Checkout s={s} t={t} p={p} />
      ) : ['tls', 'mutual', 'both', 'defense'].includes(s.tag) ? (
        <Trust s={s} t={t} p={p} />
      ) : ['inspect', 'reject', 'validate'].includes(s.tag) ? (
        <Inspection s={s} t={t} p={p} />
      ) : s.mode === 'flow' ? (
        <Flow s={s} t={t} p={p} />
      ) : s.mode === 'lanes' ? (
        <Lanes s={s} t={t} p={p} />
      ) : s.mode === 'compare' ? (
        <>
          <path d="M960 300v446" stroke={edge} strokeWidth={2} strokeDasharray="5 11" />
          {row(2, (i) => (
            <g opacity={ease((t - i * (s.marks[0] ?? 1.45)) / 0.35)}>
              <Illustration
                art={s.items[i * 2] as Art}
                x={548 + i * 824}
                y={465}
                scale={0.85 + 0.065 * ease(p)}
                t={t}
              />
              <Label x={548 + i * 824} y={758} size={51} width={740} center fill={i ? gold : blue}>
                {s.items[i * 2 + 1]}
              </Label>
            </g>
          ))}
        </>
      ) : (
        <>
          {s.items.map((a, i) => {
            const at = s.marks[i] ?? 0;
            const y = 542 - (s.items.length - 1) * 62 + i * 124;
            const v = ease((t - at) / 0.5);
            return (
              <g key={i} opacity={v} transform={`translate(0 ${14 * (1 - v)})`}>
                <path d={`M195 ${y - 14}h58`} strokeWidth="7" stroke={i % 2 ? blue : gold} />
                <Label x={309} y={y} size={55} width={1440} code>
                  {a}
                </Label>
              </g>
            );
          })}
        </>
      )}
    </>
  );
}
export const Picture: React.FC<{ frame: number; captions: Caption[] }> = ({ frame, captions }) => {
  const sec = frame / 30;
  const next = shots.findIndex((s) => s.startFrame > frame);
  const s = shots[next === -1 ? shots.length - 1 : next - 1];
  const t = (frame - s.startFrame) / 30,
    p = (frame - s.startFrame) / ((shots[next]?.startFrame ?? 42285) - s.startFrame);
  const cue = captions.find((k) => sec * 1000 >= k.startMs && sec * 1000 < k.endMs);
  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ backgroundColor: bg, display: 'block' }}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <pattern id="dotAuth" width="36" height="36" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.4" fill={edge} />
        </pattern>
      </defs>
      <rect width="1920" height="842" fill="url(#dotAuth)" opacity=".28" />
      <g opacity={s.tag === 'opening' ? 1 : 0.35 + 0.65 * ease(t / 0.27)}>
        <Stage s={s} p={p} t={t} />
      </g>
      {cue && (
        <g>
          {cue.text.split('\n').map((a, i) => (
            <Label
              key={i}
              x={960}
              y={(cue.text.includes('\n') ? 922 : 953) + i * 61}
              size={49}
              center
            >
              {a}
            </Label>
          ))}
        </g>
      )}
    </svg>
  );
};
