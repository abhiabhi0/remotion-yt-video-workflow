export const tau = 2 * Math.PI;
export const { sin, cos, pow, exp } = Math;
export const clamp = (x: number) => Math.max(0, Math.min(1, x));
export function ease(t: number, a: number, b: number) {
  const u = clamp((t - a) / (b - a));
  // Integrate a smooth acceleration ramp, coast, then brake symmetrically.
  // Position, velocity and acceleration agree at every join.
  const ramp = 0.3,
    x = Math.min(u, 1 - u),
    v = x / ramp;
  const d =
    (x < ramp ? ramp * v ** 3 * (1 - v / 2) : x - ramp / 2) / (1 - ramp);
  return u < 0.5 ? d : 1 - d;
}
export const noise = (i: number) => {
  const n = sin(i * 427.43 + 37.9) * 12357.893;
  return n - Math.floor(n);
};
export const night = "#041525",
  dark = "#020b17",
  gold = "#f4bc62",
  cream = "#fff0c1",
  red = "#ff5839",
  mint = "#75d6bf";
// Interpolate magnification in log space for constant apparent camera speed.
export function zoom(from: number, to: number, progress: number) {
  return from * Math.pow(to / from, progress);
}

type Color = string | CanvasGradient;
// Only immutable parts of the artwork belong in this cache. Motion and
// alpha are applied to the finished layers at the requested frame time.
const plates = new Map<string, HTMLCanvasElement>();
export class Ink {
  plate(
    id: string,
    bounds: [number, number, number, number],
    draw: (ink: Ink) => void,
    density = 1,
  ) {
    const [x, y, w, h] = bounds;
    const ratio = this.c.canvas.width < 1080 ? 0.5 : 1;
    const key = id + ":" + ratio;
    let canvas = plates.get(key);
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.width = Math.ceil(w * density * ratio);
      canvas.height = Math.ceil(h * density * ratio);
      const brush = canvas.getContext("2d")!;
      brush.scale(canvas.width / w, canvas.height / h);
      brush.translate(-x, -y);
      brush.lineCap = brush.lineJoin = "round";
      draw(new Ink(brush));
      plates.set(key, canvas);
    }
    this.c.drawImage(canvas, x, y, w, h);
  }
  constructor(readonly c: CanvasRenderingContext2D) {}
  group(draw: () => void, x = 0, y = 0, s = 1, a = 0, opacity = 1) {
    if (opacity <= 0 || s === 0) return;
    const c = this.c;
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(s, s);
    c.globalAlpha *= clamp(opacity);
    draw();
    c.restore();
  }
  paint(fill?: Color, line?: Color, w = 1) {
    const c = this.c;
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (line) {
      c.strokeStyle = line;
      c.lineWidth = w;
      c.stroke();
    }
  }
  path(d: string, fill?: Color, line?: Color, w = 1) {
    const c = this.c,
      p = new Path2D(d);
    if (fill) {
      c.fillStyle = fill;
      c.fill(p);
    }
    if (line) {
      c.strokeStyle = line;
      c.lineWidth = w;
      c.stroke(p);
    }
  }
  clip(d: string, draw: () => void) {
    this.c.save();
    this.c.clip(new Path2D(d));
    draw();
    this.c.restore();
  }
  disk(x: number, y: number, r: number, fill?: Color, line?: Color, w = 1) {
    this.c.beginPath();
    this.c.arc(x, y, r, 0, tau);
    this.paint(fill, line, w);
  }
  lens(r: number, draw: () => void) {
    this.c.save();
    this.disk(0, 0, r);
    this.c.clip();
    draw();
    this.c.restore();
  }
  colors(g: CanvasGradient, cols: string[]) {
    cols.forEach((col, i) => g.addColorStop(i / (cols.length - 1), col));
    return g;
  }
  wash(a: number, b: number, ...cols: string[]) {
    return this.colors(this.c.createLinearGradient(0, a, 0, b), cols);
  }
  light(x: number, y: number, r: number, ...cols: string[]) {
    return this.colors(this.c.createRadialGradient(x, y, 0, x, y, r), cols);
  }
  sky(...cols: string[]) {
    this.c.fillStyle = this.light(0, 0, 1150, ...cols);
    this.c.fillRect(-1200, -1500, 2400, 3000);
  }
  ray(x: number, y: number, r: number, col = cream) {
    this.group(
      () =>
        this.path(
          "M0 -2 Q.1 -.12 1 0 Q.08 .1 0 2 Q-.1 .12 -1 0 Q-.1 -.14 0 -2",
          col,
        ),
      x,
      y,
      r,
    );
  }
  polar(count: number, r: number, turn: number, draw: (i: number) => void) {
    for (let i = 0; i < count; i++) {
      const a = (i * tau) / count + turn;
      this.group(() => draw(i), r * sin(a), -r * cos(a), 1, a);
    }
  }
  // The engraved line winds continuously. The lit tip can travel either way.
  thread(
    r: number,
    turns: number,
    angle: number,
    thickness = 3,
    from = 0,
    to = 1,
    col: Color = gold,
  ) {
    const c = this.c;
    c.beginPath();
    const steps = Math.ceil(110 * turns * (to - from));
    for (let i = 0; i <= steps; i++) {
      const u = from + ((to - from) * i) / steps,
        a = u * tau * turns + angle;
      c.lineTo(r * u * cos(a), r * u * sin(a));
    }
    this.paint(undefined, col, thickness);
  }
  halo(r: number, t: number) {
    const c = this.c;
    for (const [dr, w] of [
      [-15, 1],
      [0, 4],
      [8, 1],
      [43, 2],
      [51, 1],
      [77, 1],
    ])
      this.disk(0, 0, r + dr, undefined, "#ffcc749f", w);
    this.polar(120, r + 24, t * 0.036, (i) => {
      if (i % 5 === 0) this.ray(0, 0, 8);
      else this.disk(0, 0, i % 2 ? 2 : 4, gold);
    });
    c.beginPath();
    for (let i = 0; i < 288; i++) {
      const a = (i * tau) / 288 + t * 0.024,
        L = r + 90 + 38 * pow(cos(a * 12), 4) + 50 * noise(i);
      c.moveTo((r + 51) * cos(a), (r + 51) * sin(a));
      c.lineTo(L * cos(a), L * sin(a));
    }
    this.paint(undefined, "#ffc26888", 1.8);
  }
}
// Composite the incoming illustration as a whole so its overlapping strokes
// stay opaque relative to each other throughout a dissolve or iris wipe.
let incoming: HTMLCanvasElement | undefined;
export function reveal(
  p: Ink,
  u: number,
  draw: (layer: Ink) => void,
  feather = 0,
) {
  if (u <= 0) return;
  if (u >= 1) {
    draw(p);
    return;
  }
  const c = p.c;
  if (!incoming || incoming.width !== c.canvas.width) {
    incoming = document.createElement("canvas");
    incoming.width = c.canvas.width;
    incoming.height = c.canvas.height;
  }
  const layer = incoming.getContext("2d")!;
  const { width, height } = incoming;
  layer.clearRect(0, 0, width, height);
  layer.save();
  layer.setTransform(c.getTransform());
  layer.lineCap = c.lineCap;
  layer.lineJoin = c.lineJoin;
  draw(new Ink(layer));
  layer.restore();
  if (feather > 0) {
    const { e: x, f: y } = c.getTransform();
    const far = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
    // A broad, travelling dissolve keeps the focus on the subject, without
    // sweeping a distinct circular edge over the entire frame.
    const band = feather * (width / 1080);
    const radius = (far + band) * u;
    const mask = layer.createRadialGradient(x, y, 0, x, y, radius);
    for (let i = 0; i <= 12; i++) {
      const k = i / 12;
      const alpha = ease(radius * (1 - k), 0, band);
      mask.addColorStop(k, `rgba(0,0,0,${alpha})`);
    }
    layer.save();
    layer.globalCompositeOperation = "destination-in";
    layer.fillStyle = mask;
    layer.fillRect(0, 0, width, height);
    layer.restore();
  }
  c.save();
  c.resetTransform();
  if (!feather) c.globalAlpha *= u;
  c.drawImage(incoming, 0, 0);
  c.restore();
}
// The paper texture stays fixed on the screen as the camera travels.
export function paperTexture() {
  const paper = document.createElement("canvas");
  paper.width = paper.height = 510;
  const ctx = paper.getContext("2d")!,
    img = ctx.createImageData(510, 510);
  let seed = 1782;
  for (let i = 0; i < img.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = seed >>> 24;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return paper;
}
