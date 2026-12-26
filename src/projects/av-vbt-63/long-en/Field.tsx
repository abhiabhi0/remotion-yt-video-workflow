import { random } from "remotion";
import { ease, gold, ink, ivory, range, Seeker, Sky } from "./Illustrations";

type Motion = { time: number; progress: number };

const stars = range(340).map((i) => {
  const r = 38 + random(i + 340) * 666;
  const angle =
    r * 0.0068 + (Math.PI * (i % 3) * 2) / 3 + (random(i) - 0.5) * 0.94;
  return {
    x: r * Math.cos(angle),
    y: r * Math.sin(angle),
    radius: 1 + random(i + 680) * 4.2,
  };
});

const Galaxy = ({ time }: { time: number }) => (
  <g transform={`rotate(${time * 3.7})`}>
    <circle r="492" fill="url(#aureole)" opacity=".67" />
    {stars.map(({ x, y, radius }, i) => (
      <circle
        key={i}
        cx={x}
        cy={y}
        r={radius}
        opacity={0.76 + 0.24 * Math.sin(time + i)}
        fill={i % 4 ? ivory : gold}
      />
    ))}
    <circle r="104" fill="url(#aureole)" />
    <circle r="12" fill={ivory} />
  </g>
);

export const Cosmos = ({ time, progress }: Motion) => {
  const dissolve = ease(time, 178.7, 181.44);
  return (
    <>
      <Sky time={time} />
      <Seeker time={time} light={1} />
      {range(18).map((i) => (
        <g
          key={i}
          transform={`translate(960 538) rotate(${20 * i}) translate(0 ${-680 * dissolve}) rotate(${progress * 12})`}
          opacity={1 - dissolve}
        >
          <path
            d="M-65 -382L-79 -461L79 -461L65 -382Z"
            fill="url(#silk)"
            stroke={gold}
            strokeWidth="3"
          />
          <use href="#flower" transform="translate(0 -422) scale(.46)" />
        </g>
      ))}
    </>
  );
};

export const SequenceTrap = ({ time, progress }: Motion) => {
  return (
    <>
      <Sky time={time} />
      <g transform="translate(1440 538)">
        {range(12).map((i) => {
          const phase = ease(progress * 13, i, i + 1);
          const active = phase * (1 - ease(progress * 13, i + 1, i + 2));
          return (
            <g key={i} transform={`rotate(${i * 30}) translate(0 -308)`}>
              <circle
                r={40 + active * 15}
                stroke={gold}
                strokeWidth="3"
                fill={ink}
              />
              <circle r="34" fill={ivory} opacity={active * 0.9} />
              <use
                href="#flower"
                transform="scale(.48)"
                opacity={0.4 + 0.6 * phase}
              />
            </g>
          );
        })}
        <circle
          r="267"
          fill={ink}
          stroke={gold}
          strokeWidth="3"
          strokeDasharray="2 8"
        />
        <circle r="174" fill="url(#aureole)" opacity={1 - progress} />
      </g>
    </>
  );
};

// Points on the hands, forehead, centre of the body and horizon share a
// single phase. Their rhythm continues after the boundary disappears.
const points = [
  [712, 725],
  [1208, 725],
  [960, 368],
  [960, 569],
  [960, 785],
  [295, 284],
  [1596, 182],
  [1549, 751],
  [344, 799],
  [1450, 448],
  [495, 497],
];
export const Field = ({
  time,
  progress,
  view,
}: Motion & {
  view: "awakening" | "void" | "radiance" | "field";
}) => {
  const closing = view === "field";
  const dark = view === "void" || view === "radiance";
  const open = dark
    ? ease(time, 594.4, 598.8)
    : closing
      ? ease(time, 614.6, 620.5)
      : ease(progress, 0.03, 0.46);
  const pulse = (Math.sin(time * 2.3) + 1) / 2;
  const boundary = closing ? 1 - open : 0;
  return (
    <>
      <Sky time={time} />
      <rect
        width="1920"
        height="1080"
        fill="#050c1c"
        opacity={dark ? 0.93 - 0.55 * open : 0.38}
      />
      {dark && (
        <circle
          cx="960"
          cy="540"
          r={85 + 230 * ease(time, 591.38, 594.4)}
          fill="url(#aureole)"
          opacity={0.53 * (1 - open)}
        />
      )}
      <g
        opacity={open * 0.82}
        transform={`translate(960 538) rotate(-18) scale(${1.45 + 0.12 * pulse} 1.05)`}
      >
        <Galaxy time={time} />
      </g>
      <g opacity={dark ? open : 1}>
        <Seeker time={time} scale={0.87} light={1} />
      </g>
      <circle
        cx="960"
        cy="539"
        r="411"
        fill="none"
        stroke={gold}
        strokeWidth="4"
        opacity={boundary}
      />
      {points.map(([x, y], i) => {
        const body = i < 5;
        const alpha = body && !dark ? 1 : open;
        return (
          <g key={i} opacity={alpha}>
            {!body && (
              <path
                d={`M960 569L${x} ${y}`}
                stroke={gold}
                strokeWidth="2"
                opacity={0.26 * open}
              />
            )}
            <g transform={`translate(${x} ${y})`}>
              <circle r={71 + pulse * 53} fill="url(#aureole)" />
              <path
                d="M0 -37Q3 -4 28 0Q3 4 0 37Q-3 4 -28 0Q-3 -4 0 -37"
                fill={ivory}
                transform={`scale(${0.58 + 0.46 * pulse})`}
              />
            </g>
          </g>
        );
      })}
      {closing &&
        range(9).map((i) => {
          const delta = (i - 4) * 77;
          const amplitude = 59 * Math.sin(time * 2.3 + i * 0.2);
          return (
            <path
              key={i}
              opacity={ease(time, 621.2, 624.3) * 0.63}
              stroke={ivory}
              strokeWidth="2"
              fill="none"
              d={`M0 ${540 + delta}q240 ${amplitude} 480 0t480 0t480 0t480 0`}
            />
          );
        })}
    </>
  );
};
