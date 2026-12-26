import { Profile } from "./Dialogue";
import { ease, gold, ink, ivory, range, Seeker, Sky } from "./Illustrations";

type Motion = { time: number; progress: number };
const Mark = ({ x, y, r = 11 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 6} fill="url(#aureole)" />
    <circle r={r} fill={ivory} />
  </g>
);

export const PracticeTools = ({ time }: { time: number }) => {
  const methods = time > 110;
  const items = methods
    ? ["Breath", "Sound", "Emotion", "Focus"]
    : [
        "Breath control",
        "Rigid posture",
        "Gradual effort",
        "Chanting",
        "Symbols",
      ];
  const starts = methods
    ? [118.5, 118.94, 119.32, 120.42]
    : [47.78, 49.12, 50.55, 53.74, 56.25];
  const clear = methods ? ease(time, 121.6, 123.15) : ease(time, 57.4, 58.65);
  return (
    <>
      <Sky time={time} />
      <rect width="1920" height="1080" fill={ink} opacity=".5" />
      <Seeker time={time} x={542} scale={0.92} light={clear} />
      {items.map((label, i) => {
        const appear = ease(time, starts[i] - 0.42, starts[i] + 0.34);
        const y = 540 + (i - (items.length - 1) / 2) * 145;
        const x = 1130 + 155 * (1 - appear);
        return (
          <g key={label} opacity={appear * (1 - clear)}>
            <path
              d={`M542 562 Q975 562 ${x - 50} ${y}`}
              fill="none"
              stroke={gold}
              strokeWidth="2"
              opacity=".47"
              strokeDasharray="4 9"
            />
            <g
              transform={`translate(${x} ${y})`}
              fill="none"
              stroke={gold}
              strokeWidth="4"
            >
              {i === 0 ? (
                range(3).map((j) => (
                  <ellipse
                    key={j}
                    rx={20 + j * 11}
                    ry={14 + j * 11 + 7 * Math.sin(time * 3)}
                  />
                ))
              ) : methods && i === 1 ? (
                range(9).map((j) => (
                  <path
                    key={j}
                    d={`M${j * 10 - 40} 0v${34 * Math.sin(time * 6 + j)}`}
                  />
                ))
              ) : methods && i === 2 ? (
                <path d="M0 37C-92 -26 -24 -57 0 -24C24 -57 92 -26 0 37Z" />
              ) : methods ? (
                <Mark x={0} y={0} />
              ) : i === 1 ? (
                <path d="M-43 34H43L0 13V-18M-23 -9H23M0 -19a12 12 0 1 0 -.1 0" />
              ) : i === 2 ? (
                <path d="M-44 36h22v-21h22v-21h22v-21h22" />
              ) : i === 3 ? (
                <path d="M-46 0q12 -54 23 0t23 0t23 0t23 0" />
              ) : (
                <use href="#flower" transform="scale(.69)" />
              )}
            </g>
            <text x={x + 94} y={y + 23} fontSize="72" fill={ivory}>
              {label}
            </text>
            {!methods && (
              <path
                d={`M${x - 51} ${y + 49}l102 -98`}
                stroke="#ff9463"
                strokeWidth="9"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={
                  1 - ease(time, starts[i] + 0.25, starts[i] + 0.85)
                }
              />
            )}
          </g>
        );
      })}
    </>
  );
};

export const Inversion = ({ time, progress }: Motion) => {
  const turn = ease(time, 80.15, 82.98);
  return (
    <>
      <Sky time={time} />
      <g
        transform={`translate(960 540) scale(${1 - 0.27 * Math.sin(turn * Math.PI)}) rotate(${turn * 180})`}
      >
        {range(7).map((i) => (
          <g key={i} transform={`translate(0 ${300 - 96 * i})`}>
            <rect
              x={-590 + 68 * i}
              y="-39"
              width={1180 - 136 * i}
              height="78"
              rx="8"
              fill="url(#silk)"
              stroke={gold}
              strokeWidth="3"
            />
            {[-1, 1].map((side) => (
              <use
                key={side}
                href="#flower"
                transform={`translate(${side * (541 - 68 * i)} 0) scale(.39)`}
              />
            ))}
          </g>
        ))}
        <Mark x={0} y={300 - 96 * 6 * ease(progress, 0, 0.5)} r={25} />
      </g>
    </>
  );
};

export const Present = ({ time, progress }: Motion) => {
  const now = ease(time, 106.95, 109.26);
  return (
    <>
      <Sky time={time} />
      <path d="M150 549H1770" stroke={gold} strokeWidth="3" opacity={1 - now} />
      {range(13).map((i) => (
        <circle
          key={i}
          cx={150 + 135 * i}
          cy="549"
          r="9"
          fill={gold}
          opacity={1 - now}
        />
      ))}
      <Mark x={1635 - 675 * now} y={549} r={24 + progress * 13} />
      <text
        textAnchor="middle"
        x="1635"
        y="451"
        fill={ivory}
        fontSize="70"
        opacity={1 - now}
      >
        Someday
      </text>
      <text
        textAnchor="middle"
        x="960"
        y="412"
        fill={ivory}
        fontSize="120"
        opacity={now}
      >
        Here and now
      </text>
    </>
  );
};

export const BodyShell = ({ time }: { time: number }) => {
  const build = ease(time, 184, 189.1);
  const sink = ease(time, 190.27, 193.7);
  const release = ease(time, 195.25, 199.3);
  const light = ease(time, 195.16, 198.2);
  const fall = 99 * sink * (1 - release);
  return (
    <>
      <Sky time={time} />
      <g transform={`translate(0 ${fall})`}>
        <Seeker time={time} scale={0.94} light={light} />
        {[-1, 1].map((side) => (
          <g
            key={side}
            opacity={build * (1 - release)}
            transform={`translate(${960 + side * release * 520} 552) scale(${side} 1) rotate(${release * 45})`}
          >
            <path
              d="M2 -337C146 -336 115 -172 100 -132L210 -63L252 91L395 221L436 298L370 352H2L42 269L5 177L57 108L9 22L46 -72L3 -145L25 -230Z"
              fill="#4d5364"
              stroke={gold}
              strokeWidth="4"
            />
            <path
              d="M3 -330L89 -208L25 -230L100 -132L46 -72L210 -63L57 108L252 91L42 269L395 221L370 352L42 269"
              fill="#172b40"
              stroke="#aaa39a"
              strokeWidth="3"
            />
            <path
              d="M210 -63L158 129L395 221L252 91ZM42 269L370 352H2Z"
              fill="#95887a"
            />
            <path
              d="M9 22L210 -63M5 177L158 129L370 352"
              stroke={gold}
              strokeWidth="3"
              fill="none"
            />
          </g>
        ))}
      </g>
      {[-1, 1].map((side) => (
        <g
          key={side}
          transform={`translate(${960 + side * 578} ${537 + fall})`}
          opacity={sink * (1 - release)}
        >
          <path
            d="M0 -126V118M-40 76L0 118L40 76"
            fill="none"
            stroke={ivory}
            strokeWidth="7"
          />
        </g>
      ))}
    </>
  );
};

export const Repetition = ({
  time,
  progress,
  repeated,
}: Motion & { repeated: boolean }) => {
  const turns = repeated ? progress : 1 - progress;
  return (
    <>
      <Sky time={time} />
      <Seeker time={time} scale={0.78} light={repeated ? 0.12 : 1 - turns} />
      {range(12).map((i) => {
        const size = 145 + 57 * i;
        return (
          <g
            key={i}
            opacity={ease(turns, i * 0.065, 0.23 + i * 0.065)}
            transform={`translate(960 405) rotate(${(i % 2 ? 1 : -1) * time * 19})`}
          >
            <circle
              r={size}
              fill="none"
              stroke={i % 2 ? gold : ivory}
              strokeWidth={repeated ? 9 : 4}
              strokeDasharray={repeated ? "5 15" : "42 15 9 25"}
              opacity=".51"
            />
            <Mark x={size} y={0} r={7} />
          </g>
        );
      })}
      {repeated && (
        <text
          textAnchor="middle"
          x="960"
          y="952"
          fontSize="82"
          fill={ivory}
          stroke={ink}
          strokeWidth="6"
          paintOrder="stroke"
          opacity={ease(time, 221.75, 222.6)}
        >
          10,000 times
        </text>
      )}
    </>
  );
};

export const ExitDoor = ({ time }: { time: number }) => {
  const open = ease(time, 332.93, 334.53);
  const drain = ease(time, 334.8, 340.4);
  return (
    <>
      <Sky time={time} />
      <Seeker time={time} x={410} scale={0.78} light={1 - drain} />
      <g transform="translate(942 529)">
        <path
          d="M-146 301V-161Q-146 -270 0 -332Q146 -270 146 -161V301Z"
          fill={ink}
          stroke={gold}
          strokeWidth="5"
        />
        <path
          d="M-124 286V-155Q-124 -245 0 -304Q124 -245 124 -155V286Z"
          fill={gold}
          opacity={0.76 * open}
        />
        <g
          transform={`translate(-124 0) scale(${1 - 0.8 * open} 1) skewY(${-19 * open})`}
        >
          <path
            d="M0 286V-155Q0 -245 124 -304Q248 -245 248 -155V286Z"
            fill="url(#silk)"
            stroke={gold}
            strokeWidth="3"
          />
          <use href="#flower" transform="translate(124 -70) scale(1.34)" />
          <circle cx="203" cy="72" r="12" fill={ivory} />
        </g>
      </g>
      {["Is it working?", "Am I doing this right?", "What if…"].map(
        (label, i) => {
          const end = 292 + i * 254;
          const start = 334.6 + i * 0.64;
          return (
            <g key={label}>
              <path
                d={`M410 562C670 562 1080 ${end} 1290 ${end}`}
                pathLength="1"
                strokeDasharray=".013 .016"
                strokeDashoffset={-(time - start) * 0.13}
                strokeWidth="5"
                stroke={ivory}
                fill="none"
                opacity={ease(time, start, start + 1.6) * 0.5}
              />
              {range(9).map((j) => {
                const p = ease(time, start + j * 0.38, start + 2.7 + j * 0.38);
                return (
                  <g key={j} opacity={Math.sin(Math.PI * p)}>
                    <Mark
                      x={410 + 880 * p}
                      y={562 + (end - 562) * p * p * (3 - 2 * p)}
                      r={10}
                    />
                  </g>
                );
              })}
              <text
                x="1310"
                y={end + 16}
                fill={ivory}
                fontSize="56"
                opacity={ease(time, start + 2.05, start + 2.8)}
              >
                {label}
              </text>
            </g>
          );
        },
      )}
    </>
  );
};

export const Struggle = ({ time }: { time: number }) => {
  const grip = ease(time, 370.8, 373.6);
  return (
    <>
      <Sky time={time} />
      <g transform="translate(566 558) scale(1.09)">
        <Profile time={time} clench={grip} />
      </g>
      {range(8).map((i) => {
        const phase = time * 2 + i * 1.3;
        const y = 345 + 48 * i;
        return (
          <path
            key={i}
            d={`M925 ${y}C1160 ${y + 200 * Math.sin(phase)} 1230 ${y - 344 * grip} 1370 520S${1580 + 130 * Math.sin(phase)} ${y + 440 * grip} 1810 ${y}`}
            stroke={i % 2 ? gold : ivory}
            strokeWidth={3 + 2 * grip}
            fill="none"
            opacity=".81"
          />
        );
      })}
      {[-1, 1].map((side) => (
        <path
          key={side}
          d="M-110 -50L0 0L110 -50"
          stroke={gold}
          strokeWidth="10"
          fill="none"
          transform={`translate(1370 ${520 - side * (335 - 208 * grip)}) scale(1 ${side})`}
          opacity={grip}
        />
      ))}
    </>
  );
};

export const Doubt = ({ time, progress }: Motion) => {
  const faith = time > 400;
  return (
    <>
      <Sky time={time} />
      <Seeker time={time} x={550} light={faith ? 1 : 0} />
      <g transform="translate(1380 529)" textAnchor="middle" fill={ivory}>
        {faith ? (
          ["A metaphor", "A wish", "A fact"].map((label, i) => {
            const at = [406.42, 408.37, 410.25][i];
            return (
              <text
                key={label}
                fontSize={i === 2 ? 121 : 90}
                y={i * 173 - 146}
                opacity={
                  ease(time, at, at + 0.48) *
                  (i === 2 ? 1 : 1 - 0.85 * ease(time, at + 1, at + 1.82))
                }
              >
                {label}
              </text>
            );
          })
        ) : (
          <>
            <text
              fontSize="418"
              y="110"
              opacity={1 - ease(progress, 0.63, 0.99)}
            >
              ?
            </text>
            <path
              d="M-244 -200L-244 220M244 -200V220"
              stroke={gold}
              strokeWidth="4"
              strokeDasharray="8 10"
              opacity={1 - progress}
              transform={`scale(${1 - progress * 0.8} 1)`}
            />
          </>
        )}
      </g>
    </>
  );
};
