/* How one page changes into another. The drawings and the arithmetic are here, and components/Turn.tsx puts them on the screen.
   Each move belongs to a place, so a page always arrives in its own way:
     balloons  home, back up in the daylight. A sheep comes along in the basket.
     tug       work. J, O, E and L haul the page in on a rope.
     mine      the projects page, which is a mine. A and O ride the lift down through the soil.
     stack     one project, laid over the list it was picked from.
     drive     from one project to the next, by paper car.
     post      contact. The old page goes off in an envelope with wings.
     lift      out of a project. Two cranes hoist it off the list, which still lies under it.
   Every piece makes one eased move from place to place, and the browser plays those by itself at whatever speed the screen runs. */
import { clamp } from './motion';

/** `z` says what lies on top of what. */
export type Piece = { name: string; z: number; x: number; y: number; width: number; height: number; art: string };
/** `times` is for small steps that go to and fro on top of the big move, and `from` is how far into them they start. */
export type Play = { frames: Keyframe[]; ms: number; wait: number; ease: string; times?: number; from?: number };
/** `root` and `next` are the old page and the new one. `floor` shows where neither lies, and `toy` is for a toy that both pages have. */
export type Scene = { pieces: Piece[]; z: { root: number; next: number }; plays: Record<string, Play[]>; length: number; floor: string; toy?: { ms: number; ease: string } };
export type Move = 'balloons' | 'tug' | 'mine' | 'stack' | 'drive' | 'post' | 'lift';

const PLACES: Record<string, Move> = { '/': 'balloons', '/work/': 'tug', '/projects/': 'mine', '/contact/': 'post' };
const isProject = (path: string) => /^\/projects\/[^/]+\/$/.test(path);

/** The move for a link from one page to another. Paths start after the site's own address. */
export function moveFor(from: string, to: string): Move {
  if (isProject(from) && to === '/projects/') return 'lift';
  if (isProject(to)) return isProject(from) ? 'drive' : 'stack';
  return PLACES[to] ?? 'lift';
}

const [INK, CREAM, RED, ROSE, LEAF, GREEN, PLUM] = ['#1d1220', '#fff3e6', '#ee3f2c', '#f58fb0', '#28bd80', '#1f8a5c', '#3a1631'];
const [PAN, RUN] = ['cubic-bezier(0.45, 0.05, 0.35, 1)', 'cubic-bezier(0.32, 0.2, 0.42, 1)'];
const px = (v: number) => `${v.toFixed(1)}px`;
const across = (v: number) => `translate(${px(v)}, 0px)`;
const down = (v: number) => `translate(0px, ${px(v)})`;

const jag = (i: number, seed: number) => ((i * seed) % 7) / 6 - 0.5;
/** A torn edge from right to left at about `at`. */
const tear = (w: number, at: number, slope: number, seed: number, rough: number) => {
  const n = Math.max(6, Math.round(w / 95));
  return Array.from({ length: n + 1 }, (_, i) => `L${(w * (1 - i / n)).toFixed(1)} ${(at + slope * (i / n) + jag(i, seed) * rough).toFixed(1)}`).join('');
};
/** A sheet and its flat shadow. */
const cut = (path: string, color: string, k: number, dy = 9) => `<path d="${path}" fill="${INK}" fill-opacity="0.16" transform="translate(0 ${dy * k})"/><path d="${path}" fill="${color}"/>`;

/* the crane that rescues the letters (lib/letters.ts), and the car from the mountain road (components/art/toys/pass.tsx) */
const CRANE = `<path d="M12 10 h16 v12 h-16Z" fill="#ffb21a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M20 22 V32 Q34 33 32 42 Q28 52 16 47" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
const wheel = (x: number) => `<g transform="translate(${x} -11)"><circle r="12" fill="${INK}"/><circle r="6.5" fill="${CREAM}"/><path d="M0 -6 V6 M-6 0 H6" stroke="#8fb4ff" stroke-width="2.5"/></g>`;
const CAR = `<path d="M58 -22 L150 -42 L150 4 L58 -14Z" fill="#ffd257" opacity="0.35"/><path d="M-60 -9 L-58 -27 L-34 -32 L-15 -50 L18 -50 L38 -30 L58 -25 L61 -9Z" fill="#a9231a" transform="translate(3 3)"/><path d="M-60 -9 L-58 -27 L-34 -32 L-15 -50 L18 -50 L38 -30 L58 -25 L61 -9Z" fill="#ee3f2c"/><path d="M-26 -32 L-12 -45 L0 -45 L0 -31Z M5 -45 L15 -45 L29 -30 L5 -31Z" fill="#101a4d"/><path d="M-60 -20 L61 -18 L61 -13 L-60 -14Z" fill="${CREAM}"/><path d="M-52 -28 V-40 M-40 -31 V-41" stroke="${INK}" stroke-width="4"/><path d="M-66 -47 L-34 -44 L-34 -38 L-66 -40Z" fill="${CREAM}"/><path d="M-70 -13 h12 v6 h-12Z" fill="#8fb4ff"/><circle cx="49" cy="-23" r="8" fill="#fff"/><circle cx="51" cy="-23" r="4" fill="${INK}"/>${wheel(-36)}${wheel(36)}`;
const tree = (x: number, y: number, s: number) => `<g transform="translate(${x} ${y}) scale(${s}) translate(-40 -150)"><path d="M36 80 L44 80 L46 150 L34 150Z" fill="#5a2a1c"/><path d="M40 2 L64 14 L76 42 L68 72 L44 92 L16 82 L4 52 L14 18Z" fill="#0d4d37" transform="translate(3 3)"/><path d="M40 2 L64 14 L76 42 L68 72 L44 92 L16 82 L4 52 L14 18Z" fill="${LEAF}"/></g>`;

/* the letters of the name (components/art/critter.tsx), in whatever pose a move needs, and what lies in the soil (components/art/scenery.tsx) */
type Spot = [number, number];
type Character = [color: string, dark: string, shape: string, legs: Spot, eyes: [Spot, Spot], mouth: Spot, arms: [Spot, Spot], extra: string];
const NAME: Record<'J' | 'O' | 'E' | 'L' | 'A', Character> = {
  J: ['#ee3f2c', '#a9231a', 'M50 6 L114 0 L112 96 Q108 151 55 150 Q8 148 5 100 L45 93 Q47 112 57 111 Q67 109 66 94 L66 45 L46 47Z', [38, 74], [[72, 27], [98, 25]], [77, 46], [[14, 112], [108, 92]], '<path d="M88 4 Q86 -14 96 -20 M90 -8 Q74 -26 62 -16 Q72 -2 90 -8 M94 -14 Q108 -34 122 -22 Q112 -6 94 -14" fill="#1f8a5b" stroke="#12684a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>'],
  O: ['#2b50d8', '#18308f', 'M61 0 Q119 3 118 75 Q117 150 58 150 Q1 147 2 76 Q4 3 61 0Z M60 62 Q43 64 45 90 Q47 114 61 113 Q78 111 76 86 Q75 62 60 62Z', [42, 78], [[44, 34], [74, 32]], [51, 49], [[10, 98], [112, 98]], '<path d="M12 40 Q20 -14 62 -13 Q104 -12 110 38" fill="none" stroke="#1d1220" stroke-width="8" stroke-linecap="round"/><path d="M2 30 L18 26 L22 60 L6 62Z M102 26 L118 28 L116 60 L100 58Z" fill="#ffb21a"/>'],
  E: ['#ffb21a', '#c27a00', 'M5 5 L113 0 L109 41 L50 43 L51 60 L99 57 L96 94 L52 96 L52 110 L115 106 L112 150 L8 147Z', [34, 84], [[30, 25], [60, 23]], [36, 41], [[12, 92], [108, 126]], '<g fill="none" stroke="#1d1220" stroke-width="5"><circle cx="30" cy="25" r="16"/><circle cx="62" cy="23" r="16"/><path d="M45 21 q2 -3 3 -1 M78 20 L104 14"/></g>'],
  L: ['#fff3e6', '#d9b8a6', 'M7 3 L58 0 L55 104 L114 99 L111 150 L4 147Z', [32, 86], [[20, 34], [46, 33]], [24, 54], [[10, 96], [106, 118]], ''],
  A: ['#ee3f2c', '#a9231a', 'M36 3 L86 0 L119 147 L77 150 L73 127 L48 128 L43 150 L1 146Z M60 72 L54 97 L69 96Z', [23, 97], [[48, 33], [73, 32]], [52, 53], [[18, 92], [104, 92]], '<path d="M22 14 L104 6 L108 14 L20 24Z" fill="#c27a00" transform="translate(2 3)"/><path d="M32 12 Q34 -24 64 -25 Q92 -26 96 6Z" fill="#ffb21a"/><path d="M20 14 L108 5 L110 13 L22 22Z" fill="#ffc94f"/><path d="M57 -24 L69 -25 L71 8 L59 9Z" fill="#ffc94f"/>'],
};
const POSES = {
  cheer: { legs: ([a, b]: Spot) => `M${a} 140 V180 h-11 M${b} 140 V180 h11`, arms: ([a, b]: Spot, [c, d]: Spot) => `M${a} ${b} q-20 -8 -16 -34 M${c} ${d} q22 -8 18 -34` },
  left: { legs: ([a, b]: Spot) => `M${a} 140 Q${a - 22} 152 ${a - 20} 172 l-12 -2 M${b} 140 Q${b + 6} 162 ${b + 26} 166 l6 -11`, arms: ([a, b]: Spot, [c, d]: Spot) => `M${a} ${b} q-22 -4 -28 -20 M${c} ${d} q22 2 30 -12` },
  right: { legs: ([a, b]: Spot) => `M${b} 140 Q${b + 22} 152 ${b + 20} 172 l12 -2 M${a} 140 Q${a - 6} 162 ${a - 26} 166 l-6 -11`, arms: ([a, b]: Spot, [c, d]: Spot) => `M${a} ${b} q-22 2 -30 -12 M${c} ${d} q22 -4 28 -20` },
};
const eye = (x: number, y: number, r: number, pupil: number, [a, b]: Spot = [0, 0]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x + a}" cy="${y + b}" r="${pupil}" fill="${INK}"/><circle cx="${x + a - pupil * 0.32}" cy="${y + b - pupil * 0.36}" r="${pupil * 0.3}" fill="#fff"/>`;
/** One letter. `look` moves the pupils. The drawing is 120 wide and 180 tall, with a little room needed around it. */
const letter = (name: keyof typeof NAME, pose: keyof typeof POSES, look: Spot, gasp = false) => {
  const [color, dark, shape, legs, eyes, [mx, my], arms, extra] = NAME[name], p = POSES[pose];
  return `<path d="${p.legs(legs)} ${p.arms(...arms)}" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${shape}" fill="${dark}" fill-rule="evenodd" transform="translate(6 5)"/><path d="${shape}" fill="${color}" fill-rule="evenodd"/>${gasp ? `<ellipse cx="${mx + 9}" cy="${my + 3}" rx="6" ry="7.5" fill="${INK}"/>` : `<path d="M${mx} ${my} q9 9 18 0" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`}${eyes.map(([x, y]) => eye(x, y, 12.5, 6, look)).join('')}${extra}`;
};

const SHEEP = `<path d="M36 62 V86 M52 64 V88 M74 64 V88 M88 60 V86" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M20 44 L24 24 L42 16 L58 8 L78 12 L96 22 L104 42 L96 60 L74 70 L44 70 L26 62Z" fill="#d9b8a6" transform="translate(3 4)"/><path d="M20 44 L24 24 L42 16 L58 8 L78 12 L96 22 L104 42 L96 60 L74 70 L44 70 L26 62Z" fill="${CREAM}"/><path d="M92 26 L112 24 L119 42 L108 56 L92 50Z M92 28 L82 22 L88 36Z" fill="${INK}"/>${eye(101, 37, 6, 3)}${eye(112, 37, 6, 3)}`;
const WORM = `<path d="M10 66 Q26 28 50 52 Q74 76 96 44 Q108 24 134 26" stroke="#a8566f" stroke-width="21" stroke-linecap="round" fill="none" transform="translate(3 4)"/><path d="M10 66 Q26 28 50 52 Q74 76 96 44 Q108 24 134 26" stroke="#f08fa8" stroke-width="21" stroke-linecap="round" fill="none"/>${eye(134, 20, 8, 4)}${eye(148, 22, 8, 4)}<path d="M136 34 q6 5 12 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const BONE = `<path d="M28 34 L92 18 Q94 2 106 6 Q118 10 112 22 Q128 26 122 38 Q112 48 98 36 L34 52 Q34 68 20 64 Q8 60 14 48 Q0 42 6 32 Q16 22 28 34Z" fill="${CREAM}"/>`;
const GEM = '<path d="M20 6 L70 4 L88 30 L46 78 L2 32Z" fill="#7fe3b4"/><path d="M20 6 L34 30 L46 78 L2 32Z" fill="#4fbf8d"/><path d="M34 30 L58 29 L70 4 L20 6Z" fill="#c9f7e0"/>';
const FISH = `<path d="M20 40 H112 M42 18 V62 M60 14 V66 M78 18 V62 M94 24 V56" stroke="#b9c6ff" stroke-width="6" stroke-linecap="round"/><path d="M22 40 L2 18 L8 40 L2 62Z M106 14 L146 40 L106 66Z" fill="#b9c6ff"/>${eye(120, 36, 8, 4)}`;
const put = (art: string, x: number, y: number, s: number, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s})">${art}</g>`;

/** The torn side of a page that comes in from the side, drawn lying down and then stood up. */
const side = (h: number, w: number, k: number, back: boolean): Piece => {
  const depth = 44 * k + 4;
  return { name: 'seam', z: 1, x: back ? w - 4 : 4 - depth, y: 0, width: depth, height: h, art: `<g transform="${back ? `translate(0 ${h}) rotate(-90)` : `translate(${depth} 0) rotate(90)`}">${cut(`M0 0 H${h}${tear(h, 13 * k, 0, 4, 11 * k)}Z`, CREAM, k, 8)}</g>` };
};
/** The same move, backwards. */
const flip = (ease: string) => {
  const n = ease.match(/[\d.]+/g)?.map(Number);
  return n ? `cubic-bezier(${1 - n[2]}, ${1 - n[3]}, ${1 - n[0]}, ${1 - n[1]})` : ease;
};
const backwards = (play: Play): Play => {
  const all = play.frames.map((frame, i) => ({ ...frame, offset: frame.offset ?? i / (play.frames.length - 1) })).reverse();
  // a frame's easing is for the stretch after it, which is now the stretch before
  const frames = all.map(({ easing, ...frame }, i) => ({ ...frame, offset: 1 - frame.offset, ...(all[i + 1]?.easing && { easing: flip(all[i + 1].easing as string) }) }));
  return { ...play, ease: flip(play.ease), frames };
};
/** What the old page does while another is laid over it, and the other way round. */
const under = (w: number, h: number, back: boolean, ms: number, ease: string): Play => {
  const full = { transform: 'translate(0px, 0px) scale(1)', opacity: 1 };
  const sunk = { transform: `translate(${px(w * 0.035)}, ${px(h * 0.03)}) scale(0.93)`, opacity: 0.55 };
  return { frames: back ? [sunk, full] : [full, sunk], ms, wait: 0, ease };
};
const lip = (w: number, k: number, z: number): Piece => ({ name: 'lip', z, x: 0, y: -50 * k, width: w, height: 50 * k + 4, art: `<g transform="translate(0 ${50 * k})">${cut(`M0 4 H${w}${tear(w, -26 * k, 6 * k, 4, 13 * k)}Z`, CREAM, k, -9)}</g>` });

/** `plays` may have one move for a part or a few at once. */
type Draft = Omit<Scene, 'length' | 'plays' | 'floor'> & { plays: Record<string, Play | Play[]>; floor?: string };

function lift(w: number, h: number, k: number, back: boolean): Draft {
  const [ms, late] = [960, 65]; // for each sheet, and how far each is behind the one above it
  const ease = back ? 'cubic-bezier(0.32, 0, 0.12, 1)' : 'cubic-bezier(0.5, 0, 0.12, 1)';
  const [home, gone] = [down(0), down(-(h + 80 * k))];
  // sheets hang from `top` px above the bottom of the window to their torn edge below it
  const sheet = (name: string, z: number, color: string, top: number, edge: string): Piece => ({ name, z, x: 0, y: h - top, width: w, height: top + 80 * k, art: `<g transform="translate(0 ${top})">${cut(`M0 ${-top} H${w}${edge}Z`, color, k)}</g>` });
  const crane = (name: string, at: number): Piece => ({
    name,
    z: 5,
    x: Math.round(w * at - 20 * k),
    y: 0,
    width: 40 * k,
    height: h + 80 * k,
    art: `<path d="M${20 * k} 0 V${h + 8 * k}" stroke="#fff6f8" stroke-width="2"/><g transform="translate(0 ${h - 6 * k}) scale(${k})">${CRANE}</g>`,
  });
  const go = (behind: number): Play => ({ frames: back ? [{ transform: gone }, { transform: home }] : [{ transform: home }, { transform: gone }], ms, wait: late * (back ? 2 - behind : behind), ease });
  // the threads fade in on a page that lies still, and out again once it has landed
  const thread: Play = { ...go(0), frames: back ? [{ transform: gone, opacity: 1 }, { transform: home, opacity: 0 }] : [{ transform: home, opacity: 0 }, { opacity: 1, offset: 0.16 }, { transform: gone, opacity: 1 }] };
  // the other page rises to its place, always under the sheets so that no bare floor shows
  const low = down(h * 0.14);
  const rise: Play = { frames: back ? [{ transform: home }, { transform: low }] : [{ transform: low }, { transform: home }], ms: back ? ms : ms * 0.8, wait: back ? 2 * late : 0, ease };
  const half = Math.round(h * 0.55);
  return {
    pieces: [
      sheet('sheet-low', 1, GREEN, half, tear(w, 42 * k, -14 * k, 3, 12 * k)),
      sheet('sheet-mid', 2, ROSE, half, tear(w, 32 * k, 14 * k, 5, 12 * k)),
      sheet('hem', 3, CREAM, 6, tear(w, 34 * k, -8 * k, 4, 12 * k)),
      crane('crane-left', 0.2),
      crane('crane-right', 0.8),
    ],
    z: back ? { root: 0, next: 4 } : { root: 4, next: 0 },
    plays: { root: back ? rise : go(0), next: back ? go(0) : rise, 'sheet-low': go(2), 'sheet-mid': go(1), hem: go(0), 'crane-left': thread, 'crane-right': thread },
  };
}

function drive(w: number, h: number, k: number, back: boolean): Draft {
  const ms = 1200;
  const way = back ? -1 : 1;
  const road = 74 * k;
  const slide = (from: number, to: number, more?: Partial<Play>): Play => ({ frames: [{ transform: across(from) }, { transform: across(to) }], ms, wait: 0, ease: PAN, ...more });
  const hill = (name: string, z: number, wide: number, tall: number, color: string, points: number[][], trees: number[][]): Piece => {
    const [W, H, room] = [w * wide, Math.min(h, w * 0.8) * tall, 170 * k]; // room above it for the trees
    const ridge = `M0 ${H}${points.map(([a, b]) => `L${W * a} ${H * b}`).join('')}L${W} ${H}Z`;
    return {
      name,
      z,
      x: 0,
      y: h - H - room,
      width: W,
      height: H + room,
      art: `<g transform="translate(0 ${room})">${trees.map(([x, y, s]) => tree(W * x, H * y + 8 * k, s * k)).join('')}<path d="${ridge}" fill="${INK}" fill-opacity="0.14" transform="translate(0 ${-7 * k})"/><path d="${ridge}" fill="${color}"/></g>`,
    };
  };
  const pass = (wide: number, wait: number) => (back ? slide(-w * (wide + 0.02), w * 1.02, { wait }) : slide(w * 1.02, -w * (wide + 0.02), { wait }));
  const size = 1.15 * k;
  const reach = 160 * size;
  const come = slide(way * (w + 30 * k), 0);
  return {
    pieces: [
      side(h, w, k, back),
      hill('hill-far', 3, 1.05, 0.46, ROSE, [[0.12, 0.5], [0.27, 0.12], [0.4, 0.34], [0.58, 0], [0.76, 0.42], [0.88, 0.36]], []),
      hill('hill-near', 4, 0.8, 0.3, GREEN, [[0.14, 0.5], [0.34, 0.12], [0.52, 0.2], [0.7, 0], [0.88, 0.48]], [[0.3, 0.2, 0.75], [0.5, 0.2, 1], [0.7, 0, 0.65]]),
      { name: 'road', z: 5, x: 0, y: h - road, width: w, height: road + 20, art: `<path d="M0 ${10 * k} L${w * 0.3} ${4 * k} L${w * 0.62} ${12 * k} L${w} ${5 * k} V${road + 20} H0Z" fill="#5b4a5e"/><path d="M0 ${42 * k} H${w}" stroke="${CREAM}" stroke-width="${4 * k}" stroke-dasharray="${26 * k} ${22 * k}"/>` },
      { name: 'car', z: 6, x: 0, y: h - road - 34 * k, width: reach * 2, height: 80 * size, art: `<g transform="translate(${reach} ${64 * size}) scale(${size * way} ${size})">${CAR}</g>` },
    ],
    z: { root: 0, next: 2 },
    plays: {
      root: slide(0, -way * w * 0.35, { wait: 180, ms: ms - 180 }), // it waits until the next page is in sight, so that no floor shows between them
      next: come,
      seam: come,
      'hill-far': pass(1.05, 0),
      'hill-near': pass(0.8, 110),
      road: { frames: [{ transform: down(road + 20) }, { transform: down(0), offset: 0.3 }, { transform: down(0), offset: 0.68 }, { transform: down(road + 20) }], ms, wait: 0, ease: 'cubic-bezier(0.4, 0, 0.3, 1)' },
      car: slide(back ? w : -reach * 2, back ? -reach * 2 : w, { ease: 'cubic-bezier(0.35, 0.3, 0.6, 0.75)' }),
    },
  };
}

function stack(w: number, h: number, k: number, back: boolean): Draft {
  const [ms, ease, all] = [760, 'cubic-bezier(0.32, 0, 0.1, 1)', h + 50 * k];
  const over: Play = { frames: back ? [{ transform: down(0) }, { transform: down(all) }] : [{ transform: down(all) }, { transform: down(0) }], ms, wait: 0, ease };
  const below = under(w, h, back, ms, ease);
  return { pieces: [lip(w, k, 1)], z: back ? { root: 2, next: 0 } : { root: 0, next: 2 }, plays: { [back ? 'root' : 'next']: over, [back ? 'next' : 'root']: below, lip: over }, floor: PLUM, toy: { ms, ease } };
}

function tug(w: number, h: number, k: number, back: boolean): Draft {
  const ms = 1400, dir = back ? -1 : 1, f = Math.min(h * 0.24, w * 0.26) / 190, step = 134 * f, rope = 66 * k, turf = 46 * k, row = step * 4 + rope, L = w + row + 4 * k;
  const come: Play = { frames: [{ transform: across(dir * L) }, { transform: across(0) }], ms, wait: 0, ease: RUN };
  const W = 190 * f, H = 236 * f, feet = h - turf + 14 * k, yRope = feet - 78 * f;
  const start = dir > 0 ? -row : w + rope;
  const runners = (['J', 'O', 'E', 'L'] as const).map((name, i): Piece => ({ name: `run-${name}`, z: 4, x: start + i * step - 35 * f, y: feet - 220 * f, width: W, height: H, art: `<g transform="translate(${35 * f} ${220 * f}) rotate(${dir * -7}) scale(${f}) translate(0 -180)">${letter(name, dir > 0 ? 'left' : 'right', [dir * -4, 0])}</g>` }));
  const sag = dir > 0 ? `M0 ${8 * k} Q${row * 0.55} ${16 * k} ${row} ${14 * k}` : `M${row + 10 * k} ${8 * k} Q${row * 0.45} ${16 * k} ${10 * k} ${14 * k}`;
  const line: Piece = { name: 'rope', z: 5, x: dir > 0 ? -row : w - 10 * k, y: yRope - 14 * k, width: row + 10 * k, height: 30 * k, art: `<path d="${sag}" fill="none" stroke="#5a2a1c" stroke-width="${7 * k}"/><path d="${sag}" fill="none" stroke="#d9a066" stroke-width="${4 * k}" stroke-dasharray="${7 * k} ${3 * k}"/><circle cx="${dir > 0 ? row - 2 * k : 12 * k}" cy="${14 * k}" r="${7 * k}" fill="#d9a066" stroke="#5a2a1c" stroke-width="${2.5 * k}"/>` };
  // small steps up and down on the way
  const bob = (up: number, step: number, from: number): Play => ({ frames: [{ translate: '0px 0px' }, { translate: `0px ${px(-up)}` }], ms: step, wait: 0, ease: 'cubic-bezier(0.3, 0, 0.6, 1)', times: Math.ceil(ms / step / 2) * 2, from });
  const n = Math.max(6, Math.round(w / 95)), top = Array.from({ length: n + 1 }, (_, i) => `${i ? 'L' : 'M'}${((w * i) / n).toFixed(1)} ${(8 * k + jag(i, 4) * 9 * k).toFixed(1)}`).join('');
  const grass: Piece = { name: 'turf', z: 3, x: 0, y: h - turf, width: w, height: turf + 20, art: `<path d="${top} V${turf + 20} H0Z" fill="${INK}" fill-opacity="0.16" transform="translate(0 ${-6 * k})"/><path d="${top} V${turf + 20} H0Z" fill="${GREEN}"/>` };
  const rise: Play = { frames: [{ transform: down(turf + 20) }, { transform: down(0), offset: 0.22 }, { transform: down(0), offset: 0.7 }, { transform: down(turf + 20) }], ms, wait: 0, ease: 'cubic-bezier(0.4, 0, 0.3, 1)' };
  return {
    pieces: [side(h, w, k, back), grass, ...runners, line],
    z: { root: 0, next: 2 },
    plays: { next: come, seam: come, rope: come, turf: rise, ...Object.fromEntries(runners.map(({ name }, i) => [name, [come, bob(13 * f + 3, 130, i * 65)]])) },
  };
}

function mine(w: number, h: number, k: number, back: boolean): Draft {
  const ms = 1400, G = Math.round(h * 0.85), L = h + G, dir = back ? -1 : 1, over = 30 * k;
  const go = (from: number, to: number): Play => ({ frames: [{ transform: down(from) }, { transform: down(to) }], ms, wait: 0, ease: PAN });
  const H = G + 2 * over, teeth = (at: number, seed: number) => tear(w, at, 0, seed, 13 * k);
  const upper = teeth(9 * k, 4).slice(1).split('L').reverse().join('L');
  const band = (from: string, to: number, seed: number, color: string) => `<path d="M${from}${to < 0 ? teeth(H - 9 * k, seed) : teeth(to, seed)}Z" fill="${color}"/>`;
  const shaft = 74 * k, c = w / 2;
  const s = Math.min(1.05 * k, w / 430);
  const soil: Piece = {
    name: 'soil', z: 3, x: 0, y: dir > 0 ? h - over : -G - over, width: w, height: H,
    art: `<path d="M${upper}${teeth(H - 9 * k, 3)}Z" fill="${INK}" fill-opacity="0.18" transform="translate(0 ${7 * k})"/>${band(upper, -1, 3, '#1b2a78')}${band(upper, H * 0.7, 5, '#7d2a45')}${band(upper, H * 0.36, 6, '#56182f')}`
      + `<path d="M${c - shaft} ${over * 0.6} H${c + shaft} V${H - over * 0.6} H${c - shaft}Z" fill="#1d0a18"/><path d="M${c - shaft} ${over * 0.4} V${H - over * 0.5} M${c + shaft} ${over * 0.4} V${H - over * 0.5}" stroke="#8a4a2c" stroke-width="${11 * k}"/>${[0.14, 0.34, 0.54, 0.74, 0.92].map((q) => `<path d="M${c - shaft - 12 * k} ${H * q} H${c + shaft + 12 * k}" stroke="#5a2a1c" stroke-width="${10 * k}"/>`).join('')}`
      + put(WORM, w * 0.04, H * 0.12, 0.72 * s) + put(BONE, w * 0.76, H * 0.2, 0.75 * s, 14) + put(GEM, w * 0.8, H * 0.46, 0.8 * s, -12) + put(FISH, w * 0.05, H * 0.5, 0.75 * s, -8) + put(GEM, w * 0.12, H * 0.78, 0.6 * s, 20) + put(BONE, w * 0.74, H * 0.8, 0.7 * s, -30),
  };
  const Cw = 132 * k, Ch = 150 * k, f = 0.5 * k;
  const cage: Piece = { name: 'cage', z: 6, x: c - Cw / 2, y: 0, width: Cw, height: Ch, art: `<path d="M${Cw * 0.1} ${26 * k} L${Cw / 2} ${4 * k} L${Cw * 0.9} ${26 * k}" fill="none" stroke="${INK}" stroke-width="${6 * k}" stroke-linejoin="round"/><path d="M${4 * k} ${24 * k} H${Cw - 4 * k} V${34 * k} H${4 * k}Z" fill="#ffb21a"/><path d="M${9 * k} ${34 * k} H${Cw - 9 * k} V${136 * k} H${9 * k}Z" fill="#3a1631"/>${put(letter('A', 'cheer', [0, 3 * dir]), 14 * k, 52 * k, f * 0.92)}${put(letter('O', 'cheer', [0, 3 * dir], true), 66 * k, 52 * k, f * 0.92)}<path d="M${9 * k} ${34 * k} V${138 * k} M${Cw - 9 * k} ${34 * k} V${138 * k}" stroke="#ffb21a" stroke-width="${8 * k}"/><path d="M${5 * k} ${104 * k} H${Cw - 5 * k}" stroke="#ffb21a" stroke-width="${6 * k}"/><path d="M${4 * k} ${134 * k} H${Cw - 4 * k} V${145 * k} H${4 * k}Z" fill="#c27a00"/>` };
  const cable: Piece = { name: 'cable', z: 5, x: c - 4 * k, y: 0, width: 8 * k, height: h, art: `<path d="M${4 * k} 0 V${h}" stroke="${INK}" stroke-width="${4 * k}"/>` };
  const ride = (dy: number) => {
    const p: Play = { frames: [{ transform: down(-Ch - 10 + dy), easing: 'cubic-bezier(0.3, 0.3, 0.4, 0.95)' }, { transform: down((h - Ch) * 0.46 + dy), offset: 0.46, easing: 'cubic-bezier(0.6, 0.05, 0.7, 0.7)' }, { transform: down(h + 10 + dy) }], ms, wait: 0, ease: 'linear' };
    return back ? backwards(p) : p;
  };
  // the torn soil starts and ends just out of sight, and the bed under both pages fills the crack while it catches up
  const bed: Piece = { name: 'bed', z: 0, x: 0, y: soil.y, width: w, height: H, art: `<path d="M0 0 H${w} V${H / 2} H0Z" fill="#56182f"/><path d="M0 ${H / 2} H${w} V${H} H0Z" fill="#1b2a78"/>` };
  const gone: Play = { frames: [{ opacity: 1 }, { opacity: 1, offset: 0.72 }, { opacity: 0 }], ms, wait: 0, ease: 'linear' }, fade = back ? backwards(gone) : gone;
  const off = over + 6 * k;
  return { pieces: [bed, soil, cable, cage], z: { root: 1, next: 1 }, plays: { root: go(0, -dir * L), next: go(dir * L, 0), bed: go(0, -dir * L), soil: go(dir * off, -dir * (L + off)), cage: ride(0), cable: [ride(6 * k - h), fade] } };
}

function balloons(w: number, h: number, k: number, back: boolean): Draft {
  const ms = 1350, B = Math.min(250 * k, h * 0.4), L = h + B + 14 * k, ease = 'cubic-bezier(0.36, 0.1, 0.14, 1)', q = B / 250;
  const over: Play = { frames: back ? [{ transform: down(0) }, { transform: down(L) }] : [{ transform: down(L) }, { transform: down(0) }], ms, wait: 0, ease };
  const below = under(w, h, back, ms, ease);
  const small = (name: string, at: number, color: string, dark: string, tall: number): Piece => ({ name, z: 1, x: w * at - 50 * q, y: -B + (1 - tall) * B, width: 100 * q, height: B * tall + 20 * k, art: `<path d="M${50 * q} ${104 * q} V${B * tall + 20 * k}" stroke="${CREAM}" stroke-width="${2.5 * k}"/><g transform="scale(${q})"><path d="M50 4 L78 14 L92 42 L86 72 L62 98 L50 104 L38 98 L14 72 L8 42 L22 14Z" fill="${dark}" transform="translate(4 4)"/><path d="M50 4 L78 14 L92 42 L86 72 L62 98 L50 104 L38 98 L14 72 L8 42 L22 14Z" fill="${color}"/><path d="M28 26 L42 18 L36 34 L24 46Z" fill="#fff" opacity="0.55"/><path d="M42 112 L50 102 L58 112Z" fill="${dark}"/>${eye(38, 56, 9, 4.5, [1, -3])}${eye(62, 55, 9, 4.5, [1, -3])}<path d="M43 72 q8 7 15 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>` });
  const big: Piece = { name: 'gondola', z: 1, x: w / 2 - 80 * q, y: -B, width: 160 * q, height: B + 20 * k, art: `<path d="M${50 * q} ${222 * q} L${36 * q} ${B + 20 * k} M${110 * q} ${222 * q} L${124 * q} ${B + 20 * k}" stroke="${CREAM}" stroke-width="${2.5 * k}"/><g transform="scale(${q})"><path d="M52 122 L56 176 M108 122 L104 176" stroke="${INK}" stroke-width="4"/>${put(SHEEP, 36, 116, 0.76)}<path d="M80 4 L122 18 L146 56 L136 98 L110 126 H50 L24 98 L14 56 L38 18Z" fill="#18308f" transform="translate(5 5)"/><path d="M80 4 L122 18 L146 56 L136 98 L110 126 H50 L24 98 L14 56 L38 18Z" fill="#2b50d8"/><path d="M80 4 L98 10 L108 56 L104 98 L92 126 H68 L56 98 L52 56 L62 10Z" fill="${CREAM}"/><path d="M50 176 H110 L104 224 H56Z" fill="#8a4a2c"/><path d="M46 172 H114 V182 H46Z" fill="#5a2a1c"/><path d="M54 196 H107 M56 210 H105" stroke="#5a2a1c" stroke-width="3"/></g>` };
  const sway = (by: number): Play => ({ frames: [{ translate: `${px(-by)} 0px` }, { translate: `${px(by)} 0px` }], ms: 675, wait: 0, ease: 'ease-in-out', times: 2 });
  return {
    pieces: [small('float-a', 0.16, RED, '#a9231a', 0.82), small('float-b', 0.84, '#7fe3b4', '#2f9d70', 0.94), big, lip(w, k, 2)],
    z: back ? { root: 3, next: 0 } : { root: 0, next: 3 }, floor: PLUM,
    plays: { [back ? 'root' : 'next']: over, [back ? 'next' : 'root']: below, lip: over, gondola: [over, sway(4 * k)], 'float-a': [over, sway(6 * k)], 'float-b': [over, sway(-6 * k)] },
  };
}

function post(w: number, h: number, k: number, back: boolean): Draft {
  const ms = 1350, We = Math.min(w * 0.8, h * 0.95), He = We * 0.6, s = (We * 0.88) / w, ph = h * s;
  const tuck = Math.min(ph * 0.62, He * 0.92), all = ph - tuck + He, ey = (h - all) / 2 + ph - tuck, ex = (w - We) / 2, flap = He * 0.5, wing = Math.max(We * 0.19, Math.min(ex * 0.9, We * 0.3));
  const out = -(ey + He + 30 * k + 20), meet = 0.52;
  const IN = 'cubic-bezier(0.45, 0, 0.2, 1)', OUT = 'cubic-bezier(0.55, 0, 0.8, 0.55)';
  const three = (a: string, b: string, c: string) => {
    const p: Play = { frames: [{ transform: a, easing: IN }, { transform: b, offset: meet, easing: OUT }, { transform: c }], ms, wait: 0, ease: 'linear' };
    return back ? backwards(p) : p;
  };
  const small = (dy: number) => `translate(${px((w - w * s) / 2)}, ${px(ey - ph + tuck + dy)}) scale(${s.toFixed(4)})`;
  const carry = three(down(h + flap - ey + 20), down(0), down(out - flap));
  const feather = (x: number, m: number) => `<g transform="translate(${x} ${flap + He * 0.36}) scale(${m * (wing / 100)} ${wing / 100})"><path d="M0 0 L44 -46 L96 -52 L84 -30 L98 -22 L78 -6 L86 8 L52 16 L8 26Z" fill="${INK}" fill-opacity="0.16" transform="translate(0 8)"/><path d="M0 0 L44 -46 L96 -52 L84 -30 L98 -22 L78 -6 L86 8 L52 16 L8 26Z" fill="#fff"/><path d="M30 -12 L82 -28 M32 4 L76 -5" stroke="#d9b8a6" stroke-width="4"/></g>`;
  const T = flap + He, mid = We / 2;
  const pocket: Piece = { name: 'pocket', z: 1, x: ex - wing, y: ey - flap, width: We + 2 * wing, height: T + 12 * k, art: `${feather(wing + 4, -1)}${feather(wing + We - 4, 1)}<g transform="translate(${wing} 0)"><path d="M0 ${flap + 2} L${mid * 0.86} ${flap * 0.06} Q${mid} 0 ${mid * 1.14} ${flap * 0.06} L${We} ${flap + 2} V${T} H0Z" fill="#c98a2b"/><path d="M${We * 0.04} ${flap + 2} L${mid} ${flap * 0.16} L${We * 0.96} ${flap + 2}Z" fill="#e0a64a"/></g>` };
  const front: Piece = { name: 'front', z: 3, x: ex, y: ey, width: We, height: He + 12 * k, art: `<path d="M0 0 L${mid} ${He * 0.46} L${We} 0 V${He} H0Z" fill="${INK}" fill-opacity="0.2" transform="translate(0 ${9 * k})"/><path d="M0 0 L${mid} ${He * 0.46} L${We} 0 V${He} H0Z" fill="#ffd98f"/><path d="M0 ${He} L${mid * 0.92} ${He * 0.4} M${We} ${He} L${mid * 1.08} ${He * 0.4}" stroke="#e0a64a" stroke-width="${4 * k}"/><g transform="translate(${mid} ${He * 0.66}) scale(${We / 330})">${eye(-26, 0, 15, 7.5, [0, -3])}${eye(26, -1, 15, 7.5, [0, -3])}<path d="M-13 24 q13 13 26 0" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>` };
  const flat = 'translate(0px, 0px) scale(1)';
  return {
    pieces: [pocket, front], z: back ? { root: 0, next: 2 } : { root: 2, next: 0 },
    plays: { [back ? 'next' : 'root']: three(flat, small(0), small(out - flap)), pocket: carry, front: carry },
  };
}

const MOVES = { balloons, tug, mine, stack, drive, post, lift };

export function stage(move: Move, w: number, h: number, back: boolean): Scene {
  const k = clamp(Math.min(w / 900, h / 640), 0.85, 1.4); // how big the drawings are
  const { floor = CREAM, ...draft } = MOVES[move](w, h, k, back);
  const plays: Scene['plays'] = Object.fromEntries(Object.entries(draft.plays).map(([part, play]) => [part, [play].flat()]));
  // every piece is kept inside the window and moved from there, because a browser may not have painted what lies outside it
  for (const piece of draft.pieces) {
    const [x, y] = [clamp(piece.x, 0, Math.max(0, w - piece.width)), clamp(piece.y, 0, Math.max(0, h - piece.height))];
    const from = `translate(${px(piece.x - x)}, ${px(piece.y - y)}) `;
    plays[piece.name] = plays[piece.name].map((play) => ({ ...play, frames: play.frames.map((f) => (f.transform ? { ...f, transform: from + f.transform } : f)) }));
    [piece.x, piece.y] = [x, y];
  }
  const length = Math.max(...Object.values(plays).flat().filter(({ times }) => !times).map(({ ms, wait }) => ms + wait));
  return { ...draft, plays, floor, length };
}
