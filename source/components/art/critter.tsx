import { vars } from './vars';

const INK = '#1d1220';
type Point = [number, number];
type Character = {
  letter: string;
  color: string;
  dark: string;
  shape: string;
  legs: Point;
  eyes: [Point, Point];
  mouth: Point;
  arms: [Point, Point];
  extra?: React.ReactNode;
};

/** The eight letters of the name: a cut-out shape, two legs, two arms, a face and something to wear. */
export const NAME: Character[] = [
  {
    letter: 'J',
    color: '#ee3f2c',
    dark: '#a9231a',
    shape: 'M50 6 L114 0 L112 96 Q108 151 55 150 Q8 148 5 100 L45 93 Q47 112 57 111 Q67 109 66 94 L66 45 L46 47Z',
    legs: [38, 74],
    eyes: [
      [72, 27],
      [98, 25],
    ],
    mouth: [77, 46],
    arms: [
      [14, 112],
      [108, 92],
    ],
    extra: (
      <>
        <path
          d="M88 4 Q86 -14 96 -20 M90 -8 Q74 -26 62 -16 Q72 -2 90 -8 M94 -14 Q108 -34 122 -22 Q112 -6 94 -14"
          fill="#1f8a5b"
          stroke="#12684a"
          strokeWidth={4}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    letter: 'O',
    color: '#2b50d8',
    dark: '#18308f',
    shape: 'M61 0 Q119 3 118 75 Q117 150 58 150 Q1 147 2 76 Q4 3 61 0Z M60 62 Q43 64 45 90 Q47 114 61 113 Q78 111 76 86 Q75 62 60 62Z',
    legs: [42, 78],
    eyes: [
      [44, 34],
      [74, 32],
    ],
    mouth: [51, 49],
    arms: [
      [10, 98],
      [112, 98],
    ],
    extra: (
      <>
        <path d="M12 40 Q20 -14 62 -13 Q104 -12 110 38" fill="none" stroke="#1d1220" strokeWidth={8} strokeLinecap="round" />
        <path d="M2 30 L18 26 L22 60 L6 62Z M102 26 L118 28 L116 60 L100 58Z" fill="#ffb21a" />
      </>
    ),
  },
  {
    letter: 'E',
    color: '#ffb21a',
    dark: '#c27a00',
    shape: 'M5 5 L113 0 L109 41 L50 43 L51 60 L99 57 L96 94 L52 96 L52 110 L115 106 L112 150 L8 147Z',
    legs: [34, 84],
    eyes: [
      [30, 25],
      [60, 23],
    ],
    mouth: [36, 41],
    arms: [
      [12, 92],
      [108, 126],
    ],
    extra: (
      <>
        <g fill="none" stroke="#1d1220" strokeWidth={5}>
          <circle cx={30} cy={25} r={16} />
          <circle cx={62} cy={23} r={16} />
          <path d="M45 21 q2 -3 3 -1 M78 20 L104 14" />
        </g>
      </>
    ),
  },
  {
    letter: 'L',
    color: '#fff3e6',
    dark: '#d9b8a6',
    shape: 'M7 3 L58 0 L55 104 L114 99 L111 150 L4 147Z',
    legs: [32, 86],
    eyes: [
      [20, 34],
      [46, 33],
    ],
    mouth: [24, 54],
    arms: [
      [10, 96],
      [106, 118],
    ],
  },
  {
    letter: 'P',
    color: '#7fe3b4',
    dark: '#2f9d70',
    shape: 'M4 5 L62 0 Q118 3 117 54 Q115 106 64 106 L56 106 L59 150 L7 147Z M55 46 L56 70 Q75 70 75 57 Q75 45 55 46Z',
    legs: [22, 46],
    eyes: [
      [34, 26],
      [64, 24],
    ],
    mouth: [21, 49],
    arms: [
      [12, 104],
      [96, 92],
    ],
  },
  {
    letter: 'A',
    color: '#ee3f2c',
    dark: '#a9231a',
    shape: 'M36 3 L86 0 L119 147 L77 150 L73 127 L48 128 L43 150 L1 146Z M60 72 L54 97 L69 96Z',
    legs: [23, 97],
    eyes: [
      [48, 33],
      [73, 32],
    ],
    mouth: [52, 53],
    arms: [
      [18, 92],
      [104, 92],
    ],
    extra: (
      <>
        <path d="M22 14 L104 6 L108 14 L20 24Z" fill="#c27a00" transform="translate(2 3)" />
        <path d="M32 12 Q34 -24 64 -25 Q92 -26 96 6Z" fill="#ffb21a" />
        <path d="M20 14 L108 5 L110 13 L22 22Z" fill="#ffc94f" />
        <path d="M57 -24 L69 -25 L71 8 L59 9Z" fill="#ffc94f" />
      </>
    ),
  },
  {
    letter: 'U',
    color: '#ffd9e4',
    dark: '#d58aa4',
    shape: 'M3 4 L49 0 L47 90 Q48 110 60 110 Q73 109 72 90 L73 2 L117 5 L115 96 Q111 151 60 150 Q5 149 5 95Z',
    legs: [42, 78],
    eyes: [
      [26, 30],
      [95, 31],
    ],
    mouth: [51, 129],
    arms: [
      [10, 100],
      [110, 100],
    ],
    extra: (
      <>
        <path d="M84 -4 L64 -20 L62 8Z M88 -4 L110 -20 L110 8Z" fill="#ee3f2c" />
        <path d="M80 -10 h13 v13 h-13Z" fill="#a9231a" />
      </>
    ),
  },
  {
    letter: 'L',
    color: '#2b50d8',
    dark: '#18308f',
    shape: 'M10 0 L55 4 L58 101 L113 104 L116 149 L6 150Z',
    legs: [34, 88],
    eyes: [
      [22, 30],
      [47, 32],
    ],
    mouth: [26, 53],
    arms: [
      [12, 96],
      [108, 120],
    ],
    extra: (
      <>
        <path d="M4 8 Q8 -34 44 -34 Q74 -30 96 -4 Q74 -14 62 8Z" fill="#7fe3b4" />
        <path d="M0 2 L62 4 L62 16 L0 14Z" fill="#fff3e6" />
        <circle cx={96} cy={-2} r={9} fill="#fff3e6" />
      </>
    ),
  },
];

/** An eye that blinks. Its pupil follows the pointer (see lib/eyes.ts). */
export function Eye({ x, y, r = 12.5, pupil = 6, plain = false }: { x: number; y: number; r?: number; pupil?: number; plain?: boolean }) {
  const dot = <circle cx={x} cy={y} r={pupil} fill={INK} />;
  return (
    <g className="eye" style={{ transformOrigin: `${x}px ${y}px` }}>
      <circle cx={x} cy={y} r={r} fill="#fff" />
      <g className="pupil">
        {dot}
        {!plain && <circle cx={x - pupil * 0.32} cy={y - pupil * 0.36} r={pupil * 0.3} fill="#fff" />}
      </g>
    </g>
  );
}

/** One letter with its body, for use inside a drawing. */
export function Figure({ i, bare = false }: { i: number; bare?: boolean }) {
  const { shape, color, dark, legs, eyes, mouth, arms, extra } = NAME[i];
  const [[ax, ay], [bx, by]] = arms;
  return (
    <>
      <g stroke={INK} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path className="leg" d={`M${legs[0]} 140 V180 h-11`} />
        <path className="leg b" d={`M${legs[1]} 140 V180 h11`} />
      </g>
      <g className="body">
        <g stroke={INK} strokeWidth={7} strokeLinecap="round" fill="none">
          <path className="arm" style={{ transformOrigin: `${ax}px ${ay}px` }} d={`M${ax} ${ay} q-20 6 -17 27`} />
          <path className="arm b" style={{ transformOrigin: `${bx}px ${by}px` }} d={`M${bx} ${by} q22 6 19 27`} />
        </g>
        <path d={shape} fill={dark} fillRule="evenodd" transform="translate(6 5)" />
        <path d={shape} fill={color} fillRule="evenodd" />
        <path className="smile" d={`M${mouth[0]} ${mouth[1]} q9 9 18 0`} fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />
        <ellipse className="gasp" cx={mouth[0] + 9} cy={mouth[1] + 3} rx={6} ry={7.5} fill={INK} />
        {eyes.map(([x, y]) => (
          <Eye key={x} x={x} y={y} />
        ))}
        {!bare && extra}
      </g>
    </>
  );
}

/** A letter on its own. `i` also staggers its blinking and breathing. */
export function Critter({ i }: { i: number }) {
  return (
    <svg className="critter" viewBox="-14 -36 150 224" aria-hidden style={vars({ '--i': i })}>
      <Figure i={i} />
    </svg>
  );
}
