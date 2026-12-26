import {
  Ink,
  cos,
  sin,
  tau,
  noise,
  gold,
  cream,
  night,
  dark,
  mint,
  red,
  ease,
  zoom,
} from "./ink";

// Each petal is built along a rib. Its tip, breadth and curl change as it opens.
export function lotus(p: Ink, t: number, bloom: number) {
  for (let layer = 0; layer < 4; layer++) {
    const a = 0.09 * t * (layer % 2 ? 1 : -1);
    const swell = 1 + 0.016 * sin(1.5 * t - layer * 0.7);
    p.group(
      () => {
        if (bloom < 1) petals(p, layer, bloom);
        else {
          const size = 540 - 85 * layer;
          p.plate(
            "corolla" + layer,
            [-size, -size, 2 * size, 2 * size],
            (plate) => petals(plate, layer, 1),
            1.6,
          );
        }
      },
      0,
      0,
      swell,
      a,
    );
  }
  p.disk(0, 0, 98, p.light(0, 0, 98, cream, gold, red, "#6d1022"), cream, 3);
  p.group(
    () =>
      p.plate(
        "seeds",
        [-100, -100, 200, 200],
        (p) => {
          for (let i = 0; i < 115; i++) {
            const a = i * 2.39996,
              r = 8.3 * Math.sqrt(i);
            p.disk(r * sin(a), r * cos(a), 4.8, cream, "#a33d16", 1.6);
          }
        },
        1.6,
      ),
    0,
    0,
    1,
    t * 0.22,
  );
}

function petals(p: Ink, layer: number, bloom: number) {
  const c = p.c;
  const t = 2.35 * bloom;
  const n = 18 - layer * 3;
  p.polar(n, 0, 0.23 * layer, (i) => {
    const u = ease(
      bloom,
      layer * 0.11 + 0.08 * sin(i * 2.4),
      0.66 + layer * 0.11,
    );
    const h =
        (515 - layer * 85) *
        (0.27 + 0.73 * u) *
        (1 + 0.028 * sin(t * 2 + i * 5)),
      w = h * (0.21 + 0.042 * layer) * (0.53 + 0.47 * u);
    const tip = w * (0.76 - 0.64 * u + 0.12 * cos(i * 3 + t));
    // Reuse each engraved petal and articulate it independently along its rib.
    c.transform(w / 120, 0, -tip / 500, h / 500, 0, 0);
    p.plate(
      "petal" + (layer % 2),
      [-128, -505, 256, 512],
      (p) => {
        const w = 120,
          h = 500,
          tip = 0,
          c = p.c;
        const d = `M0 0 C${-w * 1.25} ${-0.45 * h} ${-w} ${-0.67 * h} ${tip} ${-h} C${1.08 * w} ${-0.73 * h} ${1.28 * w} ${-0.36 * h} 0 0Z`;
        const colors =
          layer % 2
            ? ["#ffdc90", "#fe7958", "#cc1845", "#480d32"]
            : ["#ffa469", "#f53a39", "#941338", "#200d2e"];
        p.path(d, p.wash(-h, 0, ...colors), gold, 2.1);
        p.clip(d, () => {
          c.beginPath();
          for (let j = -9; j < 10; j++) {
            const v = (j * w) / 10;
            c.moveTo(0, -22);
            c.bezierCurveTo(
              1.32 * v,
              -h * 0.42,
              1.04 * v,
              -h * 0.75,
              tip + v * 0.14,
              -h - 3,
            );
          }
          p.paint(undefined, "#ffe39660", 1.55);
          p.path(
            `M0 -10 Q${tip * 0.2} ${-h * 0.64} ${tip} ${-h}`,
            undefined,
            "#fff7c890",
            3,
          );
        });
        p.disk(tip * 0.81, -h * 0.89, 4, cream);
      },
      1.55,
    );
  });
}

export function iris(p: Ink, t: number, r: number, inner?: () => void) {
  p.group(
    () => {
      p.disk(
        0,
        0,
        210,
        p.light(0, 0, 210, dark, "#073342", "#249a97", "#043345"),
        dark,
        10,
      );
      p.lens(206, () => {
        p.group(
          () =>
            p.plate(
              "iris-fibres",
              [-216, -216, 432, 432],
              (p) => {
                const c = p.c;
                for (let j = 0; j < 4; j++) {
                  c.beginPath();
                  for (let i = 0; i < 108; i++) {
                    const a = ((i + j * 0.25) * tau) / 108,
                      l = 140 + noise(i + j * 37) * 72;
                    c.moveTo(74 * sin(a), 74 * cos(a));
                    c.quadraticCurveTo(
                      132 * sin(a + 0.21),
                      132 * cos(a + 0.21),
                      l * sin(a),
                      l * cos(a),
                    );
                  }
                  p.paint(
                    undefined,
                    ["#ffe7a093", "#4fdbbf99", "#043042bb", "#fff5b460"][j],
                    j === 1 ? 3 : 1.4,
                  );
                }
              },
              1.6,
            ),
          0,
          0,
          1,
          0.22 * t,
        );
        p.group(
          () =>
            p.plate(
              "iris-spiral",
              [-216, -216, 432, 432],
              (p) => {
                for (let i = 0; i < 6; i++)
                  p.thread(
                    254,
                    2.48,
                    i * 0.03,
                    i === 0 ? 5 : 1,
                    0,
                    1,
                    i === 0 ? cream : gold,
                  );
              },
              1.6,
            ),
          0,
          0,
          1,
          t * 0.82,
        );
        p.disk(0, 0, 94, dark, gold, 4);
        if (inner) p.lens(91, inner);
        else {
          p.thread(95, 1.35, t * 0.82 + 0.82, 2.6, 0, 1, gold);
          p.disk(0, 0, 15, red);
          p.disk(0, 0, 7, cream);
        }
      });
      p.disk(0, 0, 197, undefined, mint, 3);
      p.path("M-132 -54 Q-120 -152 -8 -153 Q-92 -131 -132 -54", cream);
      p.ray(-89, -113, 14);
      p.disk(-63, -97, 6, cream);
    },
    0,
    0,
    r / 210,
  );
}
export function eye(p: Ink, t: number, open: number, inner?: () => void) {
  const c = p.c,
    h = open * 241;
  const contour = `M-480 10 C-295 ${-h * 1.14} -40 ${-h * 1.53} 248 ${-h * 0.79} Q354 ${-h * 0.46} 480 -17 C175 ${h * 1.18} -130 ${h * 1.13} -480 10Z`;
  for (const side of [-1, 1]) {
    c.beginPath();
    for (let i = 0; i < 44; i++) {
      const y = (0.87 * h + 32 + i * 10) * side;
      const w = 497 + i * 11;
      c.moveTo(-w, 22 + i * side);
      c.bezierCurveTo(
        -w * 0.25,
        y * 1.41,
        w * 0.37,
        y * 1.28,
        w,
        -14 + i * side,
      );
    }
    p.paint(undefined, "#6dd1c041", 1.9);
  }
  p.path(contour, p.light(0, -50, 474, cream, "#fce0a3", "#e58042"), gold, 14);
  p.clip(contour, () => {
    p.group(() => iris(p, t, 211, inner), 0, -21 * open);
    c.fillStyle = p.wash(-h, -h * 0.19, "#010c24b0", "#00142600");
    c.fillRect(-500, -h * 1.25, 1000, h * 1.05);
  });
  p.path(contour, undefined, night, 8);
  p.path(
    `M-506 27 Q-54 ${-h * 2.4 - 101} 504 -34 C217 ${-h * 1.07} -64 ${-h * 1.87} -506 27`,
    night,
    gold,
    3,
  );
  c.beginPath();
  for (let i = -27; i <= 27; i++) {
    const a = i / 28,
      x = a * 466,
      y = -(h + 31) * (1 - a * a) - a * 16;
    c.moveTo(x, y);
    c.quadraticCurveTo(x + a * 62, y - 41, x + a * 88, y - 80 + 36 * noise(i));
  }
  p.paint(undefined, gold, 3);
  p.path(
    `M-493 7 Q12 ${h * 1.97 + 42} 493 -16 Q24 ${h * 1.84 + 21} -493 7`,
    gold,
  );
}

export function cosmos(p: Ink, t: number) {
  p.plate(
    "night-sky",
    [-600, -830, 1200, 2020],
    (p) => p.sky("#0f6365", "#082d40", "#031224", dark),
    0.3,
  );
  p.group(
    () =>
      p.plate(
        "stars",
        [-1100, -1100, 2200, 2200],
        (p) => {
          for (let i = 0; i < 112; i++) {
            const a = i * 2.4,
              r = 366 + noise(i) * 720;
            p.ray(
              r * sin(a),
              r * cos(a),
              (1 + 4 * noise(i + 6)) * (1 + 0.32 * cos(i)),
              i % 4 ? gold : cream,
            );
          }
        },
        0.7,
      ),
    0,
    0,
    1,
    t * 0.032,
  );
  for (let i = 0; i < 3; i++) {
    p.thread(1180, 1.8, t * 0.12 + i * 2.094, 2, 0.29, 1, "#efb96767");
  }
}
export function opening(p: Ink, t: number) {
  cosmos(p, t);
  const separate = ease(t, 0.68, 3.06);
  const dive = ease(t, 3.06, 5.05);
  const scale = zoom(1.06, 0.525, separate) * zoom(1, 2.2, dive);
  p.group(
    () => {
      p.halo(458, t);
      p.polar(24, 560, 0.05 * t, (i) => {
        p.path(
          "M0 -152 C-44 -84 -81 -34 0 18 C81 -34 44 -84 0 -152Z",
          i % 3 ? "#086068" : "#972333",
          gold,
          2,
        );
        p.path("M0 10 Q-31 -34 0 -129 Q31 -34 0 10", undefined, gold, 2);
        p.ray(0, -54, 10);
      });
      for (let i = 0; i < 16; i++) {
        const u = ease(t, 0.86 + i * 0.042, 2.87 + i * 0.042);
        if (!u) continue;
        const r = (695 + i * 46) * u,
          a = i * 2.39996 + 0.17 * t + 1.36 + 0.44 * u;
        p.group(
          () => {
            p.disk(0, 0, 477, p.light(0, 0, 477, "#127172", night), gold, 6);
            p.plate(
              "satellite-eye",
              [-480, -480, 960, 960],
              (p) => p.lens(474, () => eye(p, 2.5, 0.95)),
              0.45,
            );
          },
          r * cos(a),
          r * sin(a),
          0.48 * u,
          a + Math.PI / 2,
          u,
        );
      }
      p.disk(
        0,
        0,
        452,
        p.light(0, 0, 452, "#096669", "#073447", "#051a2b"),
        gold,
        3,
      );
      eye(p, t, 1 - 0.21 * ease(t, 0, 0.31) + 0.21 * ease(t, 0.31, 0.79));
    },
    0,
    0,
    scale,
    0.055 * sin(t * 1.5) * (1 - dive),
  );
}
