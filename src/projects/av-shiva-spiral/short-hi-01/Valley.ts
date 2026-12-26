import {
  Ink,
  sin,
  cos,
  noise,
  cream,
  gold,
  dark,
  mint,
  night,
  ease,
} from "./ink";

function pine(
  p: Ink,
  x: number,
  y: number,
  h: number,
  front: boolean,
  t: number,
) {
  p.group(
    () => {
      const c = p.c,
        col = front ? "#051e2c" : "#0b4148";
      c.transform(1, 0, 0.013 * sin(t + x), 1, 0, 0);
      p.plate(
        "pine" + front + (x % 5),
        [-89, -300, 178, 310],
        (p) => {
          p.path("M-6 0 L0 -288 L8 0Z", col, gold, 1.3);
          for (let j = 0; j < 18; j++) {
            const w = 8 + j * 3.4,
              top = -285 + 12 * j;
            for (const sign of [1, -1]) {
              const a = sign * w * (0.68 + 0.5 * noise(j * sign + (x % 5)));
              p.path(
                `M0 ${top} Q${a * 0.36} ${top + 31} ${a} ${top + 43} L${a * 0.64} ${top + 42} L${a * 0.87} ${top + 51} Q${a * 0.32} ${top + 47} 0 ${top + 37}`,
                col,
                front ? "#52a289" : "#2d7870",
                1.6,
              );
            }
          }
        },
        front ? 1.6 : 0.65,
      );
    },
    x,
    y,
    h / 288,
  );
}

export function valley(p: Ink, t: number, trees = 1) {
  const { c } = p;
  p.plate(
    "valley-sky",
    [-1300, -1500, 2600, 3000],
    (p) => {
      const c = p.c;
      c.fillStyle = p.wash(
        -930,
        400,
        "#03152c",
        "#0b5366",
        "#f17b46",
        "#ffe696",
        "#d67e41",
      );
      c.fillRect(-1300, -1500, 2600, 3000);
    },
    0.22,
  );
  p.group(
    () => {
      p.group(
        () =>
          p.plate(
            "valley-sun",
            [-460, -460, 920, 920],
            (p) => {
              p.disk(
                0,
                0,
                455,
                p.light(0, 0, 455, "#fff3ae", "#ffc74b80", "#ffce5800"),
              );
              p.halo(235, 0);
              p.disk(
                0,
                0,
                220,
                p.wash(-200, 200, "#fffad4", "#ffca55", "#ff8b35"),
                cream,
                4,
              );
            },
            1.3,
          ),
        0,
        0,
        1,
        0.02 * t,
      );
      p.thread(219, 2.5, t * 0.43, 3, 0, 1, "#ce5522");
    },
    0,
    -246 - 20 * sin(t * 0.8),
  );
  for (let i = 0; i < 31; i++) {
    const x = ((noise(i) * 2000 + t * 8 + i * 19) % 2000) - 1000,
      y = noise(i * 77) * 660 - 722;
    p.path(
      `M${x} ${y} q45 -5 50 -18 q16 -41 56 -11 q20 -4 34 15 l126 12Z`,
      "#ffedaa33",
      "#ffe6a299",
      1.7,
    );
  }
  // Jagged contours, faceted snow and alternating ink cuts.
  for (let layer = 0; layer < 3; layer++) {
    const base = 151 + layer * 77;
    const xs = [
      -1200, -660, -462, -308, -165, -45, 92, 261, 389, 503, 703, 1200,
    ];
    const ys = [
      [-340, -153, -286, -197, -371, -213, -101, -316, -180, -217, -143, -380],
      [-255, -104, -4, -98, -9, 90, -33, -86, 27, -161, -12, -300],
      [-90, -12, 108, 49, 154, 190, 155, 91, 101, -38, -108, -224],
    ][layer];
    const ridge = (x: number) => {
      const i = Math.max(
        1,
        xs.findIndex((v) => v >= x),
      );
      return (
        ys[i - 1] +
        ((ys[i] - ys[i - 1]) * (x - xs[i - 1])) / (xs[i] - xs[i - 1]) +
        9 * sin(x * 0.11) +
        6 * sin(x * 0.59) +
        5 * sin(x * 2.31)
      );
    };
    p.group(
      () =>
        p.plate(
          "mountain" + layer,
          [-1010, -420, 2020, 940],
          (p) => {
            const c = p.c;
            let d = "M-1000 500";
            for (let x = -1000; x <= 1000; x += 4)
              d += " L" + x + " " + ridge(x);
            d += " L1000 500Z";
            p.path(
              d,
              p.wash(
                -320,
                base,
                ["#4c657f", "#16465f", "#083344"][layer],
                ["#aab3a5", "#438985", "#16525a"][layer],
              ),
              cream,
              2.1,
            );
            p.clip(d, () => {
              for (let i = 1; i < xs.length - 1; i++) {
                const x = xs[i],
                  y = ys[i];
                p.path(
                  `M${x} ${y - 26} l-21 95 31 -15 -87 150 36 -10 -148 145 -17 -209Z`,
                  layer === 0 ? "#d3ddd2" : "#7ab29f60",
                );
                if (!layer)
                  p.path(
                    `M${x} ${y - 13} l94 158 -69 -87 -3 25 -31 -44 -49 79 13 -54 -85 80 18 -62Z`,
                    cream,
                  );
              }
              c.beginPath();
              for (let x = -950; x < 950; x += 7) {
                const y = ridge(x),
                  l = 20 + noise(x) * 170;
                c.moveTo(x, y);
                c.lineTo(x - l * 0.47, y + l * 0.68);
                c.lineTo(x - l * 0.3, y + l * 0.52);
                c.lineTo(x - l * 0.6, y + l);
              }
              p.paint(undefined, "#0534516b", 1.8);
            });
          },
          1.35,
        ),
      (layer + 1) * 13 * sin(t * 0.36),
    );
  }
  c.fillStyle = p.wash(202, 1090, "#68b2a4", "#0a656c", "#03304b", dark);
  c.fillRect(-1200, 202, 2400, 1300);
  for (let i = 0; i < 215; i++) {
    const y = 204 + noise(i * 13) * 780,
      x = noise(i) * 1760 - 880 + 19 * sin(i + t * 0.9);
    p.path(
      `M${x} ${y} h${12 + noise(i - 1) * 130}`,
      undefined,
      i % 4 ? "#92e0bd79" : "#fff8a8aa",
      1 + noise(i - 3) * 2,
    );
  }
  for (let i = 0; i < 114; i++) {
    const u = i / 114,
      x = sin(7 * u + t * 0.52) * 180 * u + sin(u * 16) * 55 + noise(i) * 32;
    const w = (20 + noise(i * 89) * 71) * (0.6 + u),
      y = 204 + u * 520;
    p.path(
      `M${x - w} ${y} q${w} ${6 * cos(t + i)} ${2 * w} 0`,
      undefined,
      i % 3 ? gold : cream,
      4.3,
    );
  }
  for (const side of [-1, 1])
    p.group(
      () => {
        c.scale(side, 1);
        p.path(
          "M1100 79 Q589 80 212 273 Q300 295 518 314 Q352 369 254 445 Q544 447 692 569 L1200 851Z",
          night,
          mint,
          3,
        );
        for (let i = 0; i < 30; i++)
          pine(
            p,
            233 + i * 15,
            271 - i * 3,
            42 + noise(i * side) * 114,
            false,
            t,
          );
        for (let i = 0; i < 6; i++) {
          const h = 156 + i * 76 + noise(i * side) * 64;
          pine(p, 325 + i * 52, 430 - i * 7, h * (0.16 + 0.9 * trees), true, t);
        }
      },
      (1 - trees) * side * 145,
      0,
    );
}

// The viewer stays on the left, looking out across the water. The sun and
// its reflection carry the spiral through the pullback into the iris.
export function observer(p: Ink, t: number) {
  const enter = ease(t, 13.94, 16.06);
  const breath = ease(t, 16.15, 18.8);
  const outline =
    "M-1610 -790 L-990 -790 C-530 -807 -184 -561 -157 -313 Q-128 -196 -151 -106 Q-140 -66 -62 42 Q-38 79 -142 84 Q-158 93 -121 122 Q-106 136 -142 145 Q-101 168 -144 182 Q-160 191 -149 226 Q-121 312 -282 299 Q-367 451 -180 625 L-1530 1450Z";
  p.group(
    () => {
      p.plate("observer", [-1250, -820, 1250, 2110], (p) => {
        p.path(outline, p.wash(-500, 590, night, "#09646e", night), gold, 6);
        p.clip(outline, () => {
          for (let i = 1; i < 18; i++)
            p.group(
              () => p.path(outline, undefined, "#ffc16457", 2),
              -i * 13,
              i * 3,
            );
          p.path("M-360 -126 Q-316 -103 -216 -78 Q-288 -33 -360 -126", cream);
          p.path("M-370 -121 Q-310 -60 -215 -77", undefined, dark, 12);
          p.path("M-402 -145 Q-318 -210 -204 -116 Q-321 -184 -402 -145", dark);
          p.disk(-453, 137, 38, undefined, gold, 6);
          p.disk(-453, 137, 29, undefined, cream, 1.4);
        });
      });
      p.group(
        () => {
          p.disk(0, 0, 122, p.light(0, 0, 122, "#ffda859e", "#ff761600"));
          p.disk(0, 0, 36, cream, gold, 2);
          p.thread(35, 1.8, t * 0.75, 3, 0, 1, "#db4b27");
        },
        -214,
        -222,
        0.18 + 0.82 * breath,
        0,
        breath,
      );
    },
    -645 * (1 - enter) + 48 * enter,
    -11 * breath,
    1,
    -0.024 * breath,
    enter,
  );
}
