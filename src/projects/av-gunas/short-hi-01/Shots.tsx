import {
  ProtagonistSleeping,
  ProtagonistSeatedMat,
  ProtagonistWalkingStairs,
  ProtagonistBackStanding,
  ProtagonistReaching,
  TamasShadowFigure,
} from "../long-en/ProtagonistSVG";
import { EditorialEye } from "../long-en/ApartmentProps";
import { DEVANAGARI_FONT_FAMILY as hindi } from "../../av-legacy-short-hi/short-hi-01/scenes/constants";
import {
  at,
  ease,
  list,
  gold,
  cream,
  ink,
  fire,
  violet,
  Landscape,
  Leaves,
  Lotus,
  Mark,
  Phone,
  Title,
  Wheel,
} from "./Art";

const Sleep = ({ t }: { t: number }) => (
  <>
    <Landscape t={t} sunY={640 - 10 * t} moon />
    <path
      fill={ink}
      fillRule="evenodd"
      d="M0 0H1080V1500H0Z M105 1250V820Q105 490 540 447Q975 490 975 820V1250Z"
    />
    <path
      stroke={gold}
      opacity=".65"
      strokeWidth="4"
      fill="none"
      d="M86 1250V820Q86 470 540 428Q994 470 994 820V1250"
    />
    <path d="M0 1150H1080V1500H0Z" fill="#592e3e" />
    <path d="M0 1150H1080V1500H0Z" fill="url(#weave)" opacity=".45" />
    <g transform={at(465 + 22 * t, 1020, 2.95 - 0.23 * t)}>
      <ProtagonistSleeping
        x={120}
        y={0}
        breath={0.5 + 0.5 * Math.sin(t * 1.85)}
        handRelease={0.3 * ease(t, 1, 3)}
      />
    </g>
    <Leaves t={t} />
    <Title top="गहरी नींद में" big="इतना सुकून क्यों?" p={ease(t, 0, 0.5)} />
  </>
);

const Wake = ({ t }: { t: number }) => {
  const p = ease(t, 1.22, 1.7);
  return (
    <>
      <g opacity={1 - p}>
        <EditorialEye
          cx={520}
          cy={880}
          scale={2.1 + 0.2 * t}
          openAmount={ease(t, 0.15, 0.52)}
          reflectionOpacity={1}
          fullFrameSkin
        />
        <rect
          width="1080"
          height="600"
          fill="url(#shade)"
          transform="translate(0 600) scale(1 -1)"
        />
      </g>
      <g
        transform={at(
          540,
          872,
          p * (1.08 + 0.04 * t),
          -12 * p + 1.6 * Math.sin(21 * t) * ease(t, 1.9, 2.2),
        )}
      >
        <circle r="559" fill="url(#shine)" opacity=".6" />
        <Phone t={t - 1.35} />
      </g>
      <Title
        top="आँख खुलते ही"
        big={t < 1.46 ? "क्या बदला?" : "फ़ोन क्यों?"}
        color={p > 0.5 ? "#ff9a78" : gold}
      />
    </>
  );
};

const Book = ({ t }: { t: number }) => (
  <>
    <g
      transform={at(
        528,
        900,
        1 + ease(t, 0, 4.9) * 0.09,
        -8 + ease(t, 0, 4) * 10,
      )}
    >
      <Wheel t={t} r={454} />
      <rect x="-294" width="606" y="-368" height="786" rx="21" fill="#352436" />
      <rect
        x="-286"
        width="582"
        y="-369"
        height="772"
        rx="16"
        fill="url(#paper)"
      />
      <rect
        x="-304"
        width="582"
        y="-397"
        height="770"
        rx="17"
        fill="#114447"
        stroke={gold}
        strokeWidth="5"
      />
      <path d="M-256 -395V372" stroke={ink} strokeWidth="13" />
      <rect
        x="-231"
        y="-363"
        width="473"
        height="698"
        fill="none"
        stroke={gold}
        strokeWidth="2"
      />
      <g fill={cream} fontFamily="Georgia" textAnchor="middle">
        <text y="-252" fontSize="54" fontStyle="italic">
          The
        </text>
        <text y="-155" fontSize="97">
          Ultimate
        </text>
        <text y="-54" fontSize="97">
          Medicine
        </text>
      </g>
      <g transform={at(0, 135, 1.2)}>
        <Wheel t={-t} r={133} />
        <Lotus open={ease(t, 0.2, 2.5)} />
      </g>
    </g>
    <Title top="एक आध्यात्मिक दृष्टि" big="श्री निसर्गदत्त महाराज" />
  </>
);

const Climb = ({ t, strings = false }: { t: number; strings?: boolean }) => {
  const pull = strings ? ease(t, 1.55, 4.4) : 0.15;
  const speed = strings ? Math.min(t, 2.05) : t;
  return (
    <>
      <g transform={at(520, 899, 1.37 - 0.39 * pull)}>
        <g transform={at(0, 0, 0.86)}>
          <Wheel t={speed * 7} r={398} />
        </g>
        {list(23).map((i) => (
          <g
            key={i}
            transform={at((i - 11) * 170 - speed * 195, 0)}
            opacity={0.25 + (i % 3) * 0.12}
          >
            <rect
              x="-77"
              y={-130 - (i % 4) * 61}
              width="150"
              height="516"
              fill={ink}
            />
            {list(5).map((j) => (
              <path
                key={j}
                d={`M-48 ${-102 - (i % 4) * 61 + j * 62}h90`}
                stroke={gold}
                strokeWidth="20"
                strokeDasharray="16 15"
              />
            ))}
          </g>
        ))}
        {list(23).map((i) => {
          const x = (i - 10.5) * 128;
          return (
            <path
              key={i}
              transform={at(x, 216 - x * 0.305)}
              d="M-64 0H65V760H-64Z"
              fill="#16213b"
              stroke="#41405a"
              strokeWidth="2"
            />
          );
        })}
        {strings && (
          <g
            opacity={ease(pull, 0.75, 1)}
            stroke={gold}
            strokeWidth="5"
            fill="none"
          >
            {[-1, 0, 1].map((k) => (
              <path
                key={k}
                d={`M${k * 180} -405L${k === -1 ? -79 : k === 1 ? 149 : 13} ${k === 0 ? -265 : k === -1 ? -5 : -134}`}
              />
            ))}
            <path d="M-275 -405H275" strokeWidth="25" strokeLinecap="round" />
          </g>
        )}
        <ProtagonistWalkingStairs
          x={0}
          y={0}
          scale={1.2}
          stridePhase={speed * 1.3}
        />
      </g>
      {!strings &&
        list(5).map((i) => {
          const v = (t * 0.44 + i * 0.21) % 1;
          return (
            <g
              key={i}
              transform={at(
                1140 - v * 1320,
                615 + 420 * v + (i % 2) * 175,
                0.62,
                i * 23 - t * 20,
              )}
            >
              <rect width="190" height="240" fill={cream} />
              <path
                d="M30 50H160M30 90H140M30 130H160"
                stroke="#c28557"
                strokeWidth="10"
              />
              <path
                d="M98 188l21 18 50-52"
                fill="none"
                stroke="#a12b35"
                strokeWidth="11"
              />
            </g>
          );
        })}
      <Title
        top={strings ? "ज़िंदगी की डोर" : "काम और इच्छाएँ"}
        big={strings ? "किसके हाथ में?" : "भागदौड़"}
        color={strings ? gold : "#ffe1a4"}
      />
    </>
  );
};

const Orbit = ({ t, twist = false }: { t: number; twist?: boolean }) => {
  const reveal = twist ? ease(t, 1.6, 2.8) : ease(t, 2, 3.8);
  const zoom = twist ? ease(t, 5.6, 7.7) : 0;
  return (
    <>
      <g transform={at(513, 887, 0.96 + 0.045 * Math.sin(t * 0.9))}>
        <Wheel t={t * 2} r={395} />
        <circle r="347" fill={ink} opacity=".75" />
        <g
          opacity={twist ? ease(reveal, 0.86, 1) : 1}
          transform={at(0, 38, 1 - 0.42 * reveal)}
        >
          {twist ? (
            <ProtagonistBackStanding x={0} y={-60} scale={1.06} />
          ) : (
            <ProtagonistReaching x={-34} y={-50} scale={1.06} />
          )}
        </g>
        {[0, 1, 2].map((k) => {
          const phase = ((k - 1) * 2 * Math.PI) / 3 + t * 0.46;
          const a = twist ? 1 : ease(t, 2.95 + k * 0.41, 3.42 + k * 0.41);
          const x = Math.sin(phase) * 325 * reveal,
            y = Math.cos(phase) * 325 * reveal;
          return (
            <g key={k} opacity={a}>
              {!twist && (
                <path
                  d={`M0 0L${x} ${y}`}
                  stroke={[gold, fire, violet][k]}
                  strokeWidth="4"
                />
              )}
              <g
                transform={at(
                  x,
                  y,
                  (twist && k === 2 ? 2.8 - 1.92 * reveal : 0.88 * a) *
                    (1 - zoom * 0.54),
                )}
                opacity={twist && k !== 2 ? reveal : 1}
              >
                <circle
                  r="129"
                  fill={ink}
                  stroke={[gold, fire, violet][k]}
                  strokeWidth="4"
                />
                <Mark kind={k} t={t} />
              </g>
            </g>
          );
        })}
      </g>
      <Title
        top={twist ? "तो फिर" : "मन का खेल"}
        big={twist ? "आप कौन हैं?" : t < 3.5 ? "कौन चलाता है?" : "तीन गुण"}
      />
    </>
  );
};

const Stillness = ({ t }: { t: number }) => {
  const settle = ease(t, 3.75, 5.7);
  const press = ease(t, 8.9, 13.65);
  return (
    <>
      <Landscape t={t} sunY={836 - 104 * settle} />
      <g transform={at(520, 872, 1 + 0.19 * press)}>
        <Wheel t={t} r={371} />
        {list(5).map((i) => (
          <circle
            key={i}
            r={610 - i * 55 - press * 235}
            stroke={gold}
            strokeWidth="3"
            opacity={press * 0.6}
            fill="none"
          />
        ))}
        <g opacity={settle}>
          <ellipse cy="343" rx="535" ry="100" fill={ink} />
          <ProtagonistSeatedMat
            x={0}
            y={-17}
            scale={1.48}
            breath={0.5 + 0.5 * Math.sin(t * 1.9)}
            eyeOpen={ease(t, 11.4, 12)}
            gazeX={press * 2}
          />
        </g>
        <g
          transform={at(0, -30 * settle, 2.1 - 1.76 * settle)}
          opacity={1 - 0.66 * settle}
        >
          <circle r="185" fill="url(#shine)" />
          <Lotus open={ease(t, 0.3, 2.5)} />
        </g>
      </g>
      <Leaves t={t} />
      <Title
        top={t < 2.45 ? "पहला गुण" : "सत्त्वगुण"}
        big={
          t < 2.45
            ? "सत्त्वगुण"
            : t < 6.5
              ? "“मैं हूँ”"
              : t < 9.8
                ? "सन्नाटा"
                : "इतनी बेचैनी क्यों?"
        }
      />
    </>
  );
};

const Force = ({ t, dark = false }: { t: number; dark?: boolean }) => (
  <>
    <g transform={at(525, 879)}>
      <Wheel t={(dark ? -2 : 4) * t} r={412} />
      <circle r="320" fill={ink} opacity=".72" />
      {dark ? (
        <g
          stroke={violet}
          fill="none"
          opacity=".65"
          transform={`rotate(${t * -9})`}
        >
          {list(12).map((i) => (
            <path
              key={i}
              transform={`rotate(${i * 30})`}
              d="M0 0V-500"
              strokeWidth="2"
            />
          ))}
          {list(7).map((i) => (
            <polygon
              key={i}
              points={list(12)
                .map((j) => {
                  const r = 620 - 300 * ease(t, 0.2, 3) - 36 * i;
                  return [
                    Math.cos((j * Math.PI) / 6) * r,
                    Math.sin((j * Math.PI) / 6) * r,
                  ].join(",");
                })
                .join(" ")}
              strokeWidth="3"
            />
          ))}
        </g>
      ) : (
        list(20).map((i) => (
          <path
            key={i}
            transform={`rotate(${i * 18 + t * 36})`}
            d="M0 -214Q78 -290 0 -410"
            stroke={i % 2 ? gold : fire}
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
            opacity={0.7}
          />
        ))
      )}
      <g
        transform={at(
          0,
          0,
          1 + 1.14 * ease(t, 0.42, 1.7) + 0.1 * Math.sin(t * 3),
        )}
      >
        <Mark kind={dark ? 2 : 1} t={t} />
      </g>
    </g>
    <Title
      top={dark ? "तीसरा गुण" : "दूसरा गुण"}
      big={dark ? "तमोगुण" : "रजोगुण"}
      color={dark ? violet : "#ffd095"}
    />
  </>
);

const Restless = ({ t }: { t: number }) => {
  const rush = ease(t, 1.3, 4.85);
  return (
    <>
      <Landscape t={t} sunY={745} />
      <g transform={at(524, 880, 1.44)}>
        <ProtagonistSeatedMat
          x={0}
          y={0}
          breath={0.55 + 0.35 * Math.sin(t * 4)}
          eyeOpen={ease(t, 1.15, 1.6)}
          gazeX={3 * rush}
        />
      </g>
      {list(5).map((i) => (
        <path
          key={i}
          d={`M-90 ${752 + i * 93} Q482 ${1260 + i * 48} 1160 ${480 + i * 103}`}
          fill="none"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - ease(t, 0.68 + i * 0.36, 2.56 + i * 0.36)}
          stroke={i % 2 ? gold : fire}
          strokeWidth={7 + i * 6}
          opacity=".83"
        />
      ))}
      <g transform={at(795, 670 + Math.sin(t * 3) * 24, 1.45 * rush)}>
        <circle r="123" fill={ink} />
        <Mark kind={1} t={t} />
      </g>
      <Title
        top={t < 2.5 ? "सन्नाटे से" : "मन पर हावी"}
        big={t < 2.5 ? "बचना है?" : "रजोगुण"}
      />
    </>
  );
};

const Ledger = ({ t }: { t: number }) => {
  const hit = ease(t, 4.84, 5.16),
    close = ease(t, 6.94, 8.05);
  return (
    <>
      <g
        transform={at(522, 914 - 130 * close, 1 + 0.3 * close, -6 + 7 * close)}
      >
        <TamasShadowFigure
          x={165}
          y={-43}
          lean={hit}
          reachDrop={hit}
          scale={1.9}
          opacity={ease(t, 2, 3.4) * (1 - close)}
        />
        <g
          transform={at(
            0,
            129 - 240 * ease(t, 0, 0.63) + 212 * ease(t, 2, 3.6),
          )}
        >
          <rect
            x="-332"
            y="-317"
            width="695"
            height="685"
            rx="20"
            fill="#4e292c"
          />
          <rect
            x="-347"
            y="-343"
            width="695"
            height="683"
            rx="20"
            fill={cream}
            stroke="#edc491"
            strokeWidth="8"
          />
          <path d="M-185 -343V340" stroke="#da8d7b" strokeWidth="4" />
          {list(3).map((i) => (
            <g key={i} transform={at(-252, -227 + i * 118)}>
              <rect
                x="-31"
                y="-30"
                width="62"
                height="62"
                stroke="#99765c"
                strokeWidth="6"
                fill="none"
              />
              <path
                d="M-27 -12L3 20L50 -51"
                fill="none"
                stroke="#19706c"
                strokeWidth="15"
                strokeLinecap="round"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - ease(t, 0.56 + i * 0.46, 0.94 + i * 0.46)}
              />
              <path
                d={`M130 -12h${380 - i * 65} M130 20h${210 + i * 50}`}
                stroke="#836657"
                strokeWidth="12"
                strokeLinecap="round"
              />
            </g>
          ))}
          <g transform={at(0, 162, 1, -10)} opacity={hit}>
            <rect
              x="-265"
              y="-82"
              width="530"
              height="164"
              rx="15"
              fill="none"
              stroke="#9f2935"
              strokeWidth="11"
            />
            <text
              textAnchor="middle"
              y="35"
              fontFamily={hindi}
              fontWeight="700"
              fontSize="92"
              fill="#9f2935"
            >
              {t < 9 ? "मैंने किया" : "मैं करता हूँ"}
            </text>
          </g>
          <g
            transform={at(
              440 * (1 - ease(t, 3.24, 4.6)),
              162 - 215 * (1 - hit) - 430 * ease(t, 5.2, 6.35),
              1.75 - 0.7 * hit,
              -8,
            )}
            opacity={ease(t, 3.16, 3.7) * (1 - ease(t, 5.25, 5.94))}
          >
            <rect
              x="-241"
              y="-92"
              width="482"
              height="184"
              rx="18"
              fill="#371931"
              stroke={violet}
              strokeWidth="6"
            />
            <path
              d="M-83 10L-52 -90Q-140 -223 0 -225Q140 -223 52 -90L83 10Z"
              fill="#8d3b34"
              stroke="#c67755"
              strokeWidth="8"
            />
          </g>
        </g>
      </g>
      <Title
        top={t < 2.25 ? "रजोगुण" : "तमोगुण"}
        big={t < 2.25 ? "काम किसने किया?" : "श्रेय किसने लिया?"}
        color={t < 2.25 ? gold : violet}
      />
    </>
  );
};

const Witness = ({ t }: { t: number }) => (
  <>
    <EditorialEye
      cx={520}
      cy={878}
      scale={2.12 + 0.09 * t}
      openAmount={1 - 0.95 * ease(t, 5.45, 6.1)}
      reflectionOpacity={0.7}
      fullFrameSkin
    />
    <rect
      width="1080"
      height="600"
      fill="url(#shade)"
      transform="translate(0 600) scale(1 -1)"
    />
    <g
      transform={at(
        520,
        878,
        0.94 * ease(t, 0.25, 1.04) * (1 - ease(t, 4.83, 5.65)),
      )}
    >
      <Lotus open={ease(t, 0.8, 2.7)} />
    </g>
    <Title top="“मैं हूँ” भी" big="एक अनुभव" />
  </>
);

const Dawn = ({ t }: { t: number }) => {
  const release = ease(t, 5.3, 10.85),
    end = ease(t, 13.8, 16.3);
  return (
    <>
      <Landscape t={t} sunY={936 - 310 * release - 56 * end} />
      <path d="M0 1270Q645 1150 1080 1280V1520H0Z" fill={ink} />
      <g transform={at(518, 1231, 0.96 - 0.09 * release)}>
        <ProtagonistBackStanding x={0} y={-270} />
      </g>
      {[0, 1, 2].map((k) => (
        <g
          key={k}
          transform={at(
            523 + (k - 1) * (278 + 190 * release),
            581 + Math.abs(k - 1) * 127 - 64 * release + 13 * Math.sin(t + k),
            0.94 - 0.57 * release,
          )}
          opacity={1 - ease(t, 7 + k * 0.58, 9.2 + k * 0.58)}
        >
          <circle
            r="126"
            fill={ink}
            stroke={[gold, fire, violet][k]}
            strokeWidth="4"
          />
          <Mark kind={k} t={t} />
        </g>
      ))}
      {t > 11 && t < 13.65 && (
        <g
          transform={at(
            820,
            1620 - 735 * ease(t, 11, 11.75) + 765 * ease(t, 12.63, 13.55),
            0.62,
            11,
          )}
        >
          <Phone t={t - 11} off={ease(t, 12.05, 12.53)} />
        </g>
      )}
      {list(5).map((i) => (
        <g
          key={i}
          transform={at(
            125 + (t - 9) * 94 + i * 67,
            850 - (t - 9) * 44 + 70 * Math.sin(i * 3.5),
            0.6 + 0.1 * i,
          )}
          opacity={ease(t, 9.5, 11.2)}
        >
          <path
            d={`M-43 ${23 * Math.sin(5 * t + i)} Q-20 -12 0 7Q20 -12 43 ${23 * Math.sin(5 * t + i)}Q16 -5 0 17Q-16 -5 -43 ${23 * Math.sin(5 * t + i)}`}
            fill={ink}
          />
        </g>
      ))}
      <Leaves t={t} />
      <Title
        top={t < 11.7 ? "तीनों से अलग" : t < 14.95 ? "मन को अब" : "पूरी तरह"}
        big={t < 11.7 ? "साक्षी" : t < 14.95 ? "क्या चाहिए?" : "आज़ाद"}
      />
    </>
  );
};

export const Shot = ({
  id,
  t,
  elapsed,
}: {
  id: number;
  t: number;
  elapsed: number;
}) => {
  const bg =
    id === 3 || id === 6 || id === 7
      ? "jade"
      : id === 4 || id === 8 || id === 9
        ? "ember"
        : id >= 10 && id <= 13
          ? "shadow"
          : id >= 15
            ? "dawn"
            : "night";
  return (
    <>
      <rect width="1080" height="1920" fill={`url(#${bg})`} />
      {id === 1 ? (
        <Sleep t={t} />
      ) : id === 2 ? (
        <Wake t={t} />
      ) : id === 3 ? (
        <Book t={t} />
      ) : id === 4 ? (
        <Climb t={t} strings />
      ) : id === 5 ? (
        <Orbit t={t} />
      ) : id <= 7 ? (
        <Stillness t={elapsed} />
      ) : id === 8 ? (
        t < 2.82 ? (
          <Force t={t} />
        ) : (
          <Restless t={t - 2.82} />
        )
      ) : id === 9 ? (
        <Climb t={t} />
      ) : id === 10 ? (
        <Force t={t} dark />
      ) : id <= 12 ? (
        <Ledger t={elapsed} />
      ) : id === 13 ? (
        <Orbit t={t} twist />
      ) : id === 14 ? (
        <Witness t={t} />
      ) : (
        <Dawn t={elapsed} />
      )}
      <rect y="1100" width="1080" height="820" fill="url(#shade)" />
    </>
  );
};
