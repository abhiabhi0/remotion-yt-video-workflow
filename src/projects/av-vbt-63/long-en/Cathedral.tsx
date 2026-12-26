import { interpolate } from "remotion";
import { ease, gold, ink, ivory, range } from "./Illustrations";

const Portal = () => (
  <g stroke={gold} fill={ink}>
    {range(5).map((i) => (
      <path
        key={i}
        transform={`translate(960 890) scale(${1 - i * 0.037})`}
        d="M-358 0V-396 Q-350 -633 0 -804 Q350 -633 358 -396 V0"
        strokeWidth={i === 0 ? 8 : 2}
      />
    ))}
    {[-1, 1].map((side) => (
      <g key={side} transform={`translate(${960 + side * 358} 0)`}>
        <rect y="494" x="-45" width="90" height="395" fill="#583531" />
        {range(7).map((i) => (
          <rect
            key={i}
            x={i * 12 - 40}
            y="494"
            width="8"
            height="395"
            fill="#3d3340"
          />
        ))}
        {[490, 857].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M-66 -40H66L49 37H-49Z" fill="#803d2a" strokeWidth="3" />
            <path d="M-63 -28H63 M-55 25H55" strokeWidth="4" />
            <use href="#flower" transform="scale(.39)" />
          </g>
        ))}
      </g>
    ))}
  </g>
);

export const Cathedral = ({ time }: { time: number }) => {
  const dawn = ease(time, 547.05, 548.8);
  const move = ease(time, 527.5, 529.55);
  const inspect = ease(time, 532, 542);
  const x = 420 + 431 * move + 510 * inspect;
  const y = 630 - 482 * move + 391 * inspect + 28 * Math.sin(time * 1.8);
  const beam = ease(time, 514.5, 517) * (1 - ease(time, 545, 546));
  const zoom = 1.12 + 0.12 * ease(time, 510, 529) - 0.24 * ease(time, 540, 551);
  return (
    <>
      <defs>
        <linearGradient id="shaft" x2="0" y2="1">
          <stop stopColor={ivory} stopOpacity=".77" />
          <stop offset="1" stopColor={gold} stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform={`translate(960 540) scale(${zoom}) translate(-960 -540)`}>
        <rect width="1920" height="1080" fill="#352134" />
        {range(5).map((i) => (
          <g
            key={i}
            transform={`translate(960 707) scale(${2.52 - i * 0.38}) translate(-960 -707)`}
          >
            <Portal />
          </g>
        ))}
        <g transform="translate(960 480)" stroke={gold}>
          <circle r="222" fill="#132e48" strokeWidth="7" />
          <circle r="206" fill="none" strokeDasharray="2 8" strokeWidth="9" />
          {range(16).map((i) => (
            <g key={i} transform={`rotate(${i * 22.5})`}>
              <path
                d="M0 -189Q-66 -137 0 -42Q66 -137 0 -189Z"
                fill={i % 2 ? "#b9452e" : "#28767c"}
                strokeWidth="4"
              />
              <path d="M0 -170L-15 -130L0 -90L15 -130Z" fill={gold} />
              <circle cy="-115" r="8" fill={ivory} />
            </g>
          ))}
          <circle r="66" fill="#992f20" />
          <use href="#flower" />
          <circle r="318" fill="url(#aureole)" opacity={dawn} />
        </g>
        <path
          d="M0 935L790 789H1130L1920 935V1080H0Z"
          fill="#171628"
          stroke={gold}
        />
        {range(31).map((i) => (
          <path
            key={i}
            d={`M${815 + i * 10} 790L${i * 104 - 600} 1080`}
            stroke={gold}
            opacity=".49"
          />
        ))}
        {range(12).map((i) => (
          <path
            key={i}
            d={`M0 ${790 + i * i * 2.4}H1920`}
            stroke={gold}
            opacity=".42"
          />
        ))}
        <g opacity={dawn}>
          {range(7).map((i) => (
            <path
              key={i}
              d={`M${160 + i * 260} 0h60l233 1050h-430Z`}
              fill="url(#shaft)"
            />
          ))}
          <ellipse
            cx="960"
            cy="950"
            rx="860"
            ry="130"
            fill="url(#aureole)"
            opacity=".65"
          />
        </g>
      </g>
      <g opacity={1 - dawn}>
        <radialGradient
          id="spot"
          gradientUnits="userSpaceOnUse"
          cx={x}
          cy={y}
          r="216"
        >
          <stop stopColor={gold} stopOpacity=".08" />
          <stop offset=".6" stopColor="#090b18" stopOpacity=".23" />
          <stop offset="1" stopColor="#040816" stopOpacity=".94" />
        </radialGradient>
        <rect width="1920" height="1080" fill="url(#spot)" />
        <rect
          width="1920"
          height="1080"
          fill="#050817"
          opacity={0.83 * (1 - beam)}
        />
        <path
          d={`M960 1150L${x - 130} ${y}Q${x} ${y - 80} ${x + 130} ${y}Z`}
          opacity={beam * 0.1}
          fill={gold}
        />
      </g>
      <circle
        cx="960"
        cy="468"
        r="1330"
        fill="url(#aureole)"
        opacity={interpolate(time, [546, 547.8, 551], [0, 0.48, 0.08], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />
    </>
  );
};
