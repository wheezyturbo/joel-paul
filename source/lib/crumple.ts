/* A page as a sheet of paper that gets crumpled into a ball and dropped.
   Only the arithmetic and the drawing are here. components/Turn.tsx decides when. */
import { clamp, ease } from './motion';

export type Rgb = [number, number, number];
type Corner = { x: number; y: number; bx: number; by: number; z: number; wx: number; wy: number; lag: number };
export type Sheet = { w: number; h: number; r: number; corners: Corner[]; faces: [number, number, number][]; rim: number[] };
type Pose = { x: Float64Array; y: Float64Array; z: Float64Array; cx: number; cy: number; pull: number };

export const LENGTH = 920; // ms, from the first crease to the ball leaving the screen
const SCRUNCH = 0.56; // the share of that time spent crumpling

const BACK: Rgb = [255, 243, 230]; // the unprinted side
const LIGHT: Rgb = [255, 255, 255];
const SHADE: Rgb = [64, 20, 48];

/** The same crumple every time, so that it can be tuned. */
const dice = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

export function sheet(w: number, h: number): Sheet {
  const roll = dice(41);
  const cell = Math.sqrt((w * h) / 54);
  const cols = Math.max(4, Math.round(w / cell));
  const rows = Math.max(4, Math.round(h / cell));
  const r = clamp(Math.min(w, h) * 0.2, 74, 150);
  const corners: Corner[] = [];
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i <= cols; i++) {
      const side = i === 0 || i === cols;
      const end = j === 0 || j === rows;
      const u = (i + (side ? 0 : (roll() - 0.5) * 0.62)) / cols;
      const v = (j + (end ? 0 : (roll() - 0.5) * 0.62)) / rows;
      const [px, py] = [u * 2 - 1, v * 2 - 1];
      const d = Math.min(1, Math.hypot(px, py) / 1.25);
      const around = Math.atan2(py, px) + (roll() - 0.5) * 0.9;
      // from the middle outwards the paper goes to the edge of the ball, then folds back over the front
      const out = d < 0.4 ? d / 0.4 : d < 0.72 ? 1 : 1 - ((d - 0.72) / 0.28) * 0.8;
      const reach = r * out * (0.84 + roll() * 0.22);
      corners.push({
        x: u * w,
        y: v * h,
        bx: Math.cos(around) * reach,
        by: Math.sin(around) * reach,
        z: (roll() - 0.5) * 1.5 + (d > 0.6 ? 0.45 : -0.2),
        wx: (roll() - 0.5) * cell * 0.5,
        wy: (roll() - 0.5) * cell * 0.5,
        lag: (1 - d) * 0.24 + roll() * 0.08,
      });
    }
  const at = (i: number, j: number) => j * (cols + 1) + i;
  const faces: Sheet['faces'] = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const [a, b, c, d] = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)];
      if (roll() < 0.5) faces.push([a, b, c], [a, c, d]);
      else faces.push([a, b, d], [b, c, d]);
    }
  // the middle is drawn first, and the edges fold over it
  const depth = ([a, b, c]: number[]) => [a, b, c].reduce((sum, k) => sum + Math.hypot(corners[k].x / w - 0.5, corners[k].y / h - 0.5), 0);
  faces.sort((p, q) => depth(p) - depth(q));
  const rim: number[] = [];
  for (let i = 0; i < cols; i++) rim.push(at(i, 0));
  for (let j = 0; j < rows; j++) rim.push(at(cols, j));
  for (let i = cols; i > 0; i--) rim.push(at(i, rows));
  for (let j = rows; j > 0; j--) rim.push(at(0, j));
  return { w, h, r, corners, faces, rim };
}

/** Where everything is at `t`, from 0 (a flat page) to 1 (gone). */
export function pose({ w, h, r, corners }: Sheet, t: number): Pose {
  const s = clamp(t / SCRUNCH);
  const fall = clamp((t - SCRUNCH * 0.86) / (1 - SCRUNCH * 0.86));
  // a small hop, then it drops out of the picture
  const cx = w / 2 + fall * w * 0.16;
  const cy = h * 0.47 + (-1.5 * fall + 2.5 * fall * fall) * (h * 0.53 + r * 1.4);
  const spin = fall * 2.8;
  const squeeze = 1 - 0.16 * Math.sin(Math.PI * clamp((s - 0.72) / 0.28)) - 0.12 * fall;
  const [cos, sin] = [Math.cos(spin) * squeeze, Math.sin(spin) * squeeze];
  const x = new Float64Array(corners.length);
  const y = new Float64Array(corners.length);
  const z = new Float64Array(corners.length);
  corners.forEach((c, k) => {
    const local = clamp((s - c.lag) / (1 - 0.32));
    const go = local * local * local * (local * (6 * local - 15) + 10);
    const crease = Math.sin(Math.PI * clamp(s * 1.05)) ** 0.8;
    x[k] = c.x + (cx + c.bx * cos - c.by * sin - c.x) * go + c.wx * crease * (1 - go * 0.6);
    y[k] = c.y + (cy + c.bx * sin + c.by * cos - c.y) * go + c.wy * crease * (1 - go * 0.6);
    z[k] = c.z * r * (0.5 * ease(s * 2.4) + 0.5 * go);
  });
  return { x, y, z, cx, cy, pull: s };
}

const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export function draw(g: CanvasRenderingContext2D, page: Sheet, now: Pose, colors: Rgb[]) {
  const { faces } = page;
  const { x, y, z, pull } = now;
  const opaque = ease((pull - 0.16) / 0.4);
  const turned = faces.map(([a, b, c]) => (x[b] - x[a]) * (y[c] - y[a]) - (x[c] - x[a]) * (y[b] - y[a]) < 0);

  // one flat shadow, like every other piece of paper on the site
  const drop = 16 * ease(pull * 1.6);
  if (drop > 0.5) {
    g.beginPath();
    faces.forEach(([a, b, c], f) => {
      const [p, q] = turned[f] ? [c, b] : [b, c];
      g.moveTo(x[a] + drop * 0.7, y[a] + drop);
      g.lineTo(x[p] + drop * 0.7, y[p] + drop);
      g.lineTo(x[q] + drop * 0.7, y[q] + drop);
      g.closePath();
    });
    g.fillStyle = 'rgba(29,18,32,.22)';
    g.fill('nonzero');
  }

  g.lineJoin = 'round';
  g.lineWidth = 1;
  faces.forEach(([a, b, c], f) => {
    // how much this facet faces the light, which comes from the top left
    const [ux, uy, uz] = [x[b] - x[a], y[b] - y[a], z[b] - z[a]];
    const [vx, vy, vz] = [x[c] - x[a], y[c] - y[a], z[c] - z[a]];
    let [nx, ny, nz] = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    if (nz < 0) [nx, ny, nz] = [-nx, -ny, -nz];
    const n = Math.hypot(nx, ny, nz) || 1;
    const light = clamp((nx * -0.42 + ny * -0.55 + nz * 0.72) / n, -1, 1) - 0.72;
    const own = turned[f] ? BACK : colors[f];
    const end = light > 0 ? LIGHT : SHADE;
    const k = light > 0 ? light * 1.1 : -light * 0.4;
    const alpha = turned[f] ? 1 : opaque;
    // until the sheet closes up, the printed page shows through: colour and shade go on as one see-through layer
    const both = alpha + k * (1 - alpha);
    const part = both ? alpha / both : 0;
    const [red, green, blue] = own.map((c, i) => mix(end[i], mix(c, end[i], k), part) | 0);
    const paint = `rgba(${red},${green},${blue},${both.toFixed(3)})`;
    g.beginPath();
    g.moveTo(x[a], y[a]);
    g.lineTo(x[b], y[b]);
    g.lineTo(x[c], y[c]);
    g.closePath();
    g.fillStyle = paint;
    g.fill();
    if (alpha >= 1) {
      g.strokeStyle = paint; // closes the hairline between two facets
      g.stroke();
    }
  });
}

/** How to move and cut the picture of the old page so that it stays under its creases. */
export function print({ w, h, corners, rim }: Sheet, { x, y }: Pose) {
  // the best straight fit of the crumpled corners: one scale each way and a shift
  let [mx, my, px, py] = [0, 0, 0, 0];
  corners.forEach((c, k) => ((mx += c.x), (my += c.y), (px += x[k]), (py += y[k])));
  const n = corners.length;
  ((mx /= n), (my /= n), (px /= n), (py /= n));
  let [sx, sy, wx, wy] = [0, 0, 0, 0];
  corners.forEach((c, k) => ((sx += (c.x - mx) * (x[k] - px)), (wx += (c.x - mx) ** 2), (sy += (c.y - my) * (y[k] - py)), (wy += (c.y - my) ** 2)));
  ((sx = Math.max(0.05, sx / wx)), (sy = Math.max(0.05, sy / wy)));
  const [dx, dy] = [px - mx * sx, py - my * sy];
  return { sx, sy, dx, dy, cut: rim.map((k) => [(x[k] - dx) / sx, (y[k] - dy) / sy] as const), w, h };
}
