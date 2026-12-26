import {
  Ink,
  cream,
  gold,
  night,
  dark,
  red,
  mint,
  cos,
  sin,
  noise,
} from "./ink";
import { iris } from "./Gaze";

// Local origin is the mark on the forehead, kept on the optical axis during pushes.
export function portrait(p: Ink, t: number, sight: number) {
  p.group(
    () =>
      p.plate("portrait-halo", [-670, -670, 1340, 1340], (p) => p.halo(463, 0)),
    0,
    0,
    1,
    t * 0.025,
  );
  p.plate(
    "portrait",
    [-690, -530, 1380, 1430],
    (p) => {
      const c = p.c;
      p.disk(
        0,
        0,
        455,
        p.light(0, 0, 455, "#ffe696", "#ed9630", "#db4121"),
        gold,
        5,
      );
      p.polar(104, 444, 0, () => {
        p.path("M-9 0 L0 278 L9 0 Q0 19 -9 0", "#ffda7659");
      });
      const hair = p.wash(-300, 500, "#010817", "#081c33", "#0a3444");
      // Coiled locks and half moon
      p.path(
        "M-131 -220 C-250 -438 54 -600 150 -386 Q202 -281 115 -214Z",
        hair,
        gold,
        4,
      );
      for (let i = 0; i < 18; i++) {
        const y = -248 - 8 * i;
        p.path(
          `M-134 -247 Q-159 ${y - 93} 26 ${y - 62} Q153 ${y - 48} 146 -300`,
          undefined,
          i % 3 ? "#277183" : gold,
          2,
        );
      }
      for (const side of [1, -1])
        p.group(() => {
          c.scale(side, 1);
          p.path(
            "M-5 -277 C155 -351 285 -181 278 53 C273 283 485 271 424 504 Q558 543 615 778 L-6 861Z",
            hair,
          );
          for (let i = 0; i < 32; i++) {
            const x = 201 + i * 2.7,
              end = 315 + i * 10,
              dx = 43 * sin(i * 0.2 + 1.3);
            p.path(
              `M0 ${-268 - i * 0.8} C${x} -293 ${x - 40} -62 ${x} 127 C${x + 38 + dx} 315 ${end + dx} 265 ${end - 30} 453 Q${end - 61} 600 ${end + 112} 729`,
              undefined,
              i % 7 === 0 ? gold : i % 3 ? "#196277" : "#498989",
              i % 7 ? 2 : 3,
            );
          }
        });
      p.path("M94 -303 Q235 -221 300 -408 Q326 -180 94 -303", cream, gold, 4);
      p.ray(253, -311, 14);
      // Neck, shoulders and the blue shadow of the throat.
      p.path(
        "M-119 278 L-141 437 Q-179 487 -393 541 Q-601 594 -625 894 H625 Q601 594 393 541 Q179 487 141 437 L119 278",
        p.wash(300, 804, "#031e3c", "#03647a", "#062e49", night),
        gold,
        4,
      );
      p.path(
        "M-125 321 Q0 447 125 321 Q46 551 0 548 Q-56 549 -125 321",
        "#051938",
      );
      for (const side of [-1, 1])
        p.group(() => {
          c.scale(side, 1);
          for (let i = 0; i < 10; i++)
            p.path(
              `M145 ${451 + i * 10} Q141 ${527 + i * 6} 39 ${553 + i * 9}`,
              undefined,
              "#90d3bb62",
              2,
            );
          p.path(
            "M176 83 C340 2 256 260 197 246 L175 202Z",
            "#167180",
            gold,
            3,
          );
          p.path(
            "M216 202 Q286 53 219 115 Q202 136 233 148",
            undefined,
            night,
            10,
          );
          p.disk(214, 245, 16, gold);
          p.disk(218, 307, 55, undefined, gold, 9);
          p.disk(218, 307, 46, undefined, cream, 2);
          p.ray(218, 363, 15);
          for (let j = 0; j < 2; j++)
            for (let i = 0; i < 22; i++) {
              const a = i * 0.074,
                x = (189 + 48 * j) * sin(a),
                y = 431 + (256 + 111 * j) * cos(a);
              p.disk(x, y, 17, "#773321", night, 3);
              p.disk(x - 3, y - 4, 9, "#bf5d29", gold, 2);
              p.disk(x - 6, y - 7, 3, cream);
            }
        });
      // Ink contour and asymmetric pigment washes, then fine contour hatching.
      const face =
        "M0 -234 C-35 -169 -170 -215 -205 -32 Q-211 56 -196 175 C-179 279 -135 294 -60 362 Q0 406 60 362 C135 294 179 279 196 175 Q211 56 205 -32 C170 -215 35 -169 0 -234Z";
      p.path(
        face,
        p.light(-83, 27, 354, "#7dd1c2", "#298da3", "#095574", "#062a4b"),
        mint,
        3,
      );
      p.clip(face, () => {
        p.path(
          "M3 -234 Q45 -140 156 -53 L127 5 Q82 10 28 69 L41 189 L85 214 Q145 303 0 371 L0 421 H300 V-245Z",
          "#0224495e",
        );
        for (let i = 0; i < 21; i++) {
          const x = 147 + i * 3,
            y = 142 + noise(i) * 39;
          p.path(
            `M${x} ${y} Q${x - 19} 294 ${18 + i * 4} 363`,
            undefined,
            "#65c4be80",
            1.6,
          );
        }
        for (const side of [1, -1])
          p.group(() => {
            c.scale(side, 1);
            p.path("M24 65 Q90 -16 190 50 Q98 19 24 82", night);
            p.path("M38 108 Q95 52 162 99 Q108 146 38 108", "#06355797");
            p.path("M34 103 Q94 133 176 87 Q107 150 34 103", dark);
            p.path("M45 122 Q103 149 148 119", undefined, "#8dd6c0", 2.7);
            p.path("M54 91 Q91 55 142 87", undefined, mint, 2);
            p.path("M178 153 Q131 136 76 184 Q134 154 178 153", "#8ce3cf69");
            p.path(
              "M20 88 C3 134 36 182 13 200 Q44 170 52 202 Q59 216 17 216 Q27 197 0 224",
              side === 1 ? "#063757" : "#398797",
            );
            p.path("M11 218 Q38 190 46 210 Q30 206 11 218", night);
          });
        p.path(
          "M-18 110 Q-17 165 -35 186 L-11 179 L0 201",
          undefined,
          "#a2e2c9",
          3,
        );
        p.path(
          "M-77 254 Q-40 254 -14 244 L0 250 L14 244 Q50 255 77 254 Q0 307 -77 254",
          "#0b3a53",
        );
        p.path("M-76 254 Q-30 261 0 258 Q30 261 76 254", undefined, dark, 4);
        p.path("M-42 268 Q-9 277 24 270", undefined, mint, 4);
        p.path("M-41 303 Q0 288 44 303 Q-5 300 -41 303", "#052948");
        for (let i = 0; i < 3; i++)
          p.group(
            () => {
              p.path("M-114 -5 Q-39 1 115 -6 L107 5 Q-10 13 -115 5Z", cream);
            },
            0,
            -63 + 22 * i,
          );
      });
      p.group(() => {
        p.path("M0 -94 Q57 -36 0 24 Q-57 -36 0 -94", red, gold, 4);
        p.disk(0, -35, 13, cream);
      });
    },
    1.55,
  );
  if (sight > 0) p.group(() => iris(p, t, 31), 0, -35, sight);
}
