import {
  Ink,
  cos,
  sin,
  tau,
  cream,
  gold,
  dark,
  night,
  red,
  ease,
  reveal,
  zoom,
} from "./ink";
import { eye, opening, cosmos, lotus } from "./Gaze";
import { portrait } from "./Portrait";
import { valley, observer } from "./Valley";

function landscape(p: Ink, t: number) {
  const rise = ease(t, 7.33, 11.82),
    river = ease(t, 10.75, 13.45),
    trees = ease(t, 12.27, 14.76),
    settle = ease(t, 13.71, 16.67);
  p.group(
    () => valley(p, t, trees),
    94 * rise - 83 * river + 129 * settle,
    228 - 306 * river + 90 * trees + 34 * settle,
    zoom(1.33, 1.09, rise) * zoom(1, 1 / 1.09, trees),
  );
  if (settle > 0) observer(p, t);
}

function reflected(p: Ink, t: number) {
  // Continue the same camera curve down to the final pupil size.
  const shrink = ease(t, 17.71, 22.55);
  const close = ease(t, 23.68, 24.88);
  const zoom = 1 + 0.12 * ease(t, 21.86, 24.39);
  const radius = 1320 * Math.pow(91 / 1320, shrink);
  if (radius < 1255) {
    cosmos(p, t);
    p.group(
      () => {
        p.halo(450, t);
        eye(p, t, 1 - close);
      },
      0,
      21 * zoom,
      zoom,
    );
  }
  p.group(
    () => {
      p.lens(radius, () =>
        p.group(
          () => {
            // Capture the reflection at one fixed instant, then carry the whole
            // image into the pupil together. This is independent of seek order.
            if (t < 18.8) landscape(p, t);
            else
              p.plate(
                "reflection",
                [-1160, -1140, 2320, 2340],
                (layer) => landscape(layer, 18.8),
                0.9,
              );
          },
          0,
          0,
          Math.pow(radius / 1320, 0.76),
        ),
      );
      p.disk(0, 0, radius, undefined, gold, 5 - 2 * shrink);
    },
    0,
    0,
    zoom,
    0,
    1 - ease(t, 23.36, 23.89),
  );
  p.group(() => p.sky(dark, dark), 0, 0, 1, 0, ease(t, 23.98, 24.86));
  p.group(
    () => p.ray(0, 0, 12, cream),
    0,
    0,
    1,
    0,
    close * (1 - ease(t, 24.75, 25.18)),
  );
}

// A slow pan across the distant lake keeps the foreground motion distinct.
function lake(p: Ink) {
  p.plate("lake", [-625, -900, 1250, 2310], (layer) => valley(layer, 27.5));
}

let budLayer: HTMLCanvasElement | undefined;
function blossom(p: Ink, t: number) {
  const bud = ease(t, 25.9, 28.08);
  const turn = ease(t, 27.1, 30.35);
  const open = ease(t, 29.86, 32.95);
  const push = ease(t, 31.81, 34.91);
  const overhead = ease(t, 27.15, 28.83);
  if (overhead < 1) {
    p.group(() => lake(p), 0, -228 + 13 * sin(t * 0.9), 1);
    // Draw once, then sample the reflection in moving horizontal strips.
    if (!budLayer) {
      budLayer = document.createElement("canvas");
      budLayer.width = 800;
      budLayer.height = 600;
    }
    const flower = budLayer.getContext("2d")!;
    flower.clearRect(0, 0, 800, 600);
    flower.save();
    flower.translate(400, 460);
    flower.lineJoin = flower.lineCap = "round";
    budFlower(new Ink(flower), bud);
    flower.restore();
    const c = p.c;
    for (let i = 0; i < 24; i++) {
      const y = i * 18;
      c.save();
      c.beginPath();
      c.rect(-650, y + 125, 1300, 14);
      c.clip();
      c.translate(15 * sin(t * 2 + i * 0.67), 220);
      c.scale(1, -0.76);
      c.globalAlpha = 0.46;
      c.drawImage(budLayer, -400, -460);
      c.restore();
    }
    c.drawImage(budLayer, -400, -460);
  }
  reveal(p, overhead, (p) => {
    cosmos(p, t);
    p.group(() => p.halo(442, t), 0, 0, 1, 0, 1 - ease(t, 32.9, 34.91));
    p.group(
      () => {
        lotus(p, t - 28, turn);
        if (open > 0)
          p.group(
            () => {
              p.disk(0, 0, 420, p.light(0, 0, 420, "#0b6567", night), gold, 6);
              eye(p, t, open, () =>
                p.group(() => lotus(p, t - 28, 1), 0, 0, 0.163),
              );
            },
            0,
            0,
            0.13 + 0.53 * open,
            0,
            ease(t, 30.15, 31.14),
          );
      },
      0,
      0,
      zoom(1, 1.49, push),
      0.23 * (1 - turn),
    );
  });
}
function budFlower(p: Ink, u: number) {
  p.path("M0 107 Q-12 48 -5 -13", undefined, "#52c49d", 12);
  for (let j = 4; j >= 0; j--) {
    for (const side of j === 0 ? [1] : [-1, 1]) {
      const h = 414 - j * 28;
      const d = `M0 0 Q-192 -137 0 ${-h} Q195 -144 0 0Z`;
      p.group(
        () => {
          p.path(
            d,
            p.wash(-h, 0, cream, "#ff7358", "#ba133e", "#450c31"),
            gold,
            4,
          );
          for (let i = -4; i <= 4; i++)
            p.path(`M0 0 Q${i * 42} -146 0 ${-h}`, undefined, "#ffed9b80", 2);
        },
        0,
        12,
        1,
        side * j * (0.09 + 0.275 * u),
      );
    }
  }
  p.path(
    "M-211 -42 Q-125 -58 0 12 Q125 -58 211 -42 Q93 131 0 76 Q-93 131 -211 -42",
    "#095356",
    gold,
    3,
  );
}
function multitude(p: Ink, t: number) {
  const spread = ease(t, 34.91, 39.11),
    gather = ease(t, 39.11, 43.15);
  const rotate = t * 0.18 + spread * 0.38 - gather * 0.71;
  cosmos(p, t);
  // Equal areas between successive turns keep the three strands legible.
  const extent = 1340 * (1 - 0.64 * gather);
  p.group(
    () => {
      for (let j = 0; j < 3; j++) {
        const axis = rotate + (j * tau) / 3;
        for (let k = -2; k <= 2; k++)
          p.thread(
            extent,
            1.78,
            axis + k * 0.023,
            k === 0 ? 4 : 1.4,
            0,
            1,
            k === 0 ? gold : "#ffce8dba",
          );
      }
    },
    0,
    0,
    1,
    0,
    ease(t, 34.91, 35.88),
  );
  for (let i = 77; i >= 0; i--) {
    const u = ease(t, 34.94 + i * 0.024, 36.96 + i * 0.024);
    const fraction = Math.sqrt(1.3 + Math.floor(i / 3)) * 0.153;
    const r = extent * fraction * (0.55 + 0.45 * u);
    const a =
      ((i % 3) * tau) / 3 + rotate + fraction * tau * 1.78 - 0.45 * (1 - u);
    if (!u) continue;
    p.group(
      () => {
        p.plate("medallion" + (i % 3), [-110, -110, 220, 220], (p) => {
          p.disk(0, 0, 105, p.light(0, 0, 105, "#186a71", night), gold, 2);
          p.disk(0, 0, 99, undefined, cream, 1.4);
          if (i % 3 === 0)
            p.lens(98, () => p.group(() => eye(p, 2, 0.92), 0, 0, 0.195));
          else if (i % 3 === 1) {
            p.polar(12, 0, 0, () => {
              p.path(
                "M0 0 Q-39 -49 0 -94 Q39 -49 0 0",
                p.wash(-94, 0, cream, red, "#930c3b"),
                gold,
                1.5,
              );
              p.path("M0 0 V-86", undefined, gold, 1.7);
            });
            p.disk(0, 0, 28, gold);
            p.thread(28, 1.4, 0, 3, 0, 1, red);
          } else {
            p.disk(0, 0, 82, p.wash(-81, 81, cream, "#ff8f38"));
            p.clip("M-82 0 A82 82 0 1 0 82 0 A82 82 0 1 0 -82 0", () => {
              p.path(
                "M-90 30 L-39 -38 L-5 6 L26 -52 L97 32 V100 H-90",
                night,
                cream,
                3,
              );
              p.path(
                "M-90 27 L-39 -38 L-16 -6 L-39 -21 L-44 -8 L-50 -12",
                cream,
              );
              p.path("M-90 30 H90 V100 H-90", "#197d80");
              p.path(
                "M-82 30 H82 M-43 42 H42 M-32 55 H14 M-6 66 H39",
                undefined,
                cream,
                3,
              );
              p.disk(-14, -43, 18, red);
            });
          }
        });
      },
      r * cos(a),
      r * sin(a),
      u * (0.71 + 0.22 * fraction) * (1 - 0.64 * gather),
      0.16 * sin(a),
      1 - ease(gather, 0.48, 1),
    );
  }
  const s = zoom(1.49, 0.205, spread) * zoom(1, 3.4, gather);
  p.group(
    () => {
      lotus(p, t - 28, 1);
      p.group(
        () => {
          p.disk(0, 0, 420, p.light(0, 0, 420, "#0b6567", night), gold, 6);
          eye(p, t, 1, () => p.group(() => lotus(p, t - 28, 1), 0, 0, 0.163));
        },
        0,
        0,
        0.66,
      );
    },
    0,
    0,
    s,
    0,
    1,
  );
}

export function paintFrame(c: CanvasRenderingContext2D, t: number) {
  const p = new Ink(c);
  c.save();
  c.lineJoin = "round";
  c.lineCap = "round";
  c.scale(c.canvas.width / 1080, c.canvas.height / 1920);
  c.translate(540, 789);
  c.fillStyle = dark;
  c.fillRect(-540, -789, 1080, 1920);
  // Overlap each move with the next. The soft apertures share the same
  // optical centre as the eye, the forehead mark and the heart of the lotus.
  if (t < 5.06) opening(p, t);
  if (t >= 3.33 && t < 9.68) {
    const q = ease(t, 3.33, 5.06),
      focus = ease(t, 4.4, 9.45);
    reveal(
      p,
      q,
      (layer) => {
        cosmos(layer, t);
        layer.group(
          () => portrait(layer, t, ease(t, 6.24, 7.59)),
          0,
          28 + focus * 27,
          zoom(0.85, 1.47, focus),
        );
      },
      1530,
    );
  }
  if (t >= 7.31 && t < 25.79) {
    if (t < 9.68) {
      reveal(p, ease(t, 7.31, 9.68), (layer) => landscape(layer, t), 1720);
    } else reflected(p, t);
  }
  if (t >= 24.75 && t < 27.12) {
    const emerge = ease(t, 24.75, 25.79);
    reveal(p, emerge, (layer) => {
      cosmos(layer, t);
      layer.group(
        () => portrait(layer, t, 1),
        0,
        35,
        zoom(0.98, 1.15, ease(t, 24.75, 27.12)),
      );
    });
  }
  if (t > 25.98 && t <= 34.91) {
    reveal(p, ease(t, 25.98, 27.12), (layer) => blossom(layer, t), 1840);
  }
  if (t > 34.91 && t < 43.02) multitude(p, t);
  if (t > 40.83 && t < 47.55) {
    const push = ease(t, 41.6, 47.55);
    reveal(
      p,
      ease(t, 40.83, 43.02),
      (layer) => {
        layer.group(() => lake(layer), 26 * sin(0.55 * t), 0, 1.04);
        layer.group(
          () => {
            layer.group(
              () => lotus(layer, t * 0.48, 1),
              0,
              0,
              1.38 + 0.065 * sin(t * 1.12),
            );
            portrait(layer, t, 1);
          },
          0,
          27 + 18 * push,
          zoom(0.78, 1.37, push),
        );
      },
      1550,
    );
  }
  if (t > 45.77) {
    const back = ease(t, 45.77, 47.55);
    reveal(
      p,
      back,
      (layer) =>
        layer.group(() => opening(layer, t - 48), 0, 0, zoom(0.93, 1, back)),
      1540,
    );
  }
  c.restore();
}
