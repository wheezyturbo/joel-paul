import { Eye } from './critter';

/* Everything that grows on the hills or lies buried under them. Each one is a few flat paper shapes. */

export const Tree = ({ color, dark }: { color: string; dark: string }) => (
  <svg viewBox="0 0 80 150" aria-hidden>
    <path d="M36 80 L44 80 L46 150 L34 150Z" fill="#5a2a1c" />
    <path d="M40 2 L64 14 L76 42 L68 72 L44 92 L16 82 L4 52 L14 18Z" fill={dark} transform="translate(3 3)" />
    <path d="M40 2 L64 14 L76 42 L68 72 L44 92 L16 82 L4 52 L14 18Z" fill={color} />
    <path d="M40 86 V46 M40 62 L54 48 M40 72 L26 58" stroke={dark} strokeWidth={4} strokeLinecap="round" fill="none" />
  </svg>
);

export const Flower = ({ color }: { color: string }) => (
  <svg viewBox="0 0 40 70" aria-hidden>
    <path d="M20 26 Q17 48 20 70 M19 52 Q6 50 4 40 Q17 40 19 52" stroke="#0d4d37" strokeWidth={4} fill="#0d4d37" strokeLinecap="round" />
    <path d="M20 2 L26 10 L36 9 L33 19 L38 28 L27 29 L20 38 L14 29 L3 28 L8 19 L4 9 L15 10Z" fill={color} />
    <circle cx={20} cy={19} r={6} fill="#ffb21a" />
  </svg>
);

export const Bush = ({ color, dark }: { color: string; dark: string }) => (
  <svg viewBox="0 0 120 70" aria-hidden>
    <path d="M4 70 L10 40 L28 22 L48 28 L62 8 L86 14 L96 34 L114 44 L118 70Z" fill={color} />
    <path d="M40 58 L48 46 M70 50 L80 36 M92 62 L98 52" stroke={dark} strokeWidth={5} strokeLinecap="round" />
  </svg>
);

export const Rock = ({ color, dark }: { color: string; dark: string }) => (
  <svg viewBox="0 0 110 70" aria-hidden>
    <path d="M8 60 L2 34 L26 10 L64 2 L98 18 L108 46 L90 66Z" fill={dark} />
    <path d="M26 10 L64 2 L98 18 L60 30Z" fill={color} />
  </svg>
);

export const Cloud = ({ shape }: { shape: string }) => (
  <svg viewBox="0 0 200 84" aria-hidden>
    <path d={shape} fill="#f3a2bd" transform="translate(5 6)" />
    <path d={shape} fill="#fff6f8" />
  </svg>
);

export const Sheep = () => (
  <svg viewBox="0 0 120 90" aria-hidden>
    <path d="M36 62 V86 M52 64 V88 M74 64 V88 M88 60 V86" stroke="#1d1220" strokeWidth={6} strokeLinecap="round" />
    <path d="M20 44 L24 24 L42 16 L58 8 L78 12 L96 22 L104 42 L96 60 L74 70 L44 70 L26 62Z" fill="#d9b8a6" transform="translate(3 4)" />
    <path d="M20 44 L24 24 L42 16 L58 8 L78 12 L96 22 L104 42 L96 60 L74 70 L44 70 L26 62Z" fill="#fff3e6" />
    <path d="M92 26 L112 24 L119 42 L108 56 L92 50Z" fill="#1d1220" />
    <path d="M92 28 L82 22 L88 36Z" fill="#1d1220" />
    <Eye x={101} y={37} r={6} pupil={3} />
    <Eye x={112} y={37} r={6} pupil={3} />
  </svg>
);

export const Bird = () => (
  <svg viewBox="0 0 90 60" aria-hidden>
    <path d="M8 34 Q24 16 48 22 L70 18 L82 26 L70 32 Q56 52 30 46Z" fill="#fff3e6" />
    <path className="wing" d="M36 28 L20 2 L58 24Z" fill="#ee3f2c" />
    <path d="M80 24 L90 27 L79 31Z" fill="#ffb21a" />
    <circle cx={70} cy={25} r={2.6} fill="#1d1220" />
    <path d="M8 34 L0 26 L4 42Z" fill="#ee3f2c" />
  </svg>
);

export const Worm = () => (
  <svg viewBox="0 0 170 80" aria-hidden>
    <path d="M10 66 Q26 28 50 52 Q74 76 96 44 Q108 24 134 26" stroke="#a8566f" strokeWidth={21} strokeLinecap="round" fill="none" transform="translate(3 4)" />
    <path d="M10 66 Q26 28 50 52 Q74 76 96 44 Q108 24 134 26" stroke="#f08fa8" strokeWidth={21} strokeLinecap="round" fill="none" />
    <Eye x={134} y={20} r={8} pupil={4} />
    <Eye x={148} y={22} r={8} pupil={4} />
    <path d="M136 34 q6 5 12 0" stroke="#1d1220" strokeWidth={3} fill="none" strokeLinecap="round" />
  </svg>
);

export const Bone = () => (
  <svg viewBox="0 0 130 70" aria-hidden>
    <path d="M28 34 L92 18 Q94 2 106 6 Q118 10 112 22 Q128 26 122 38 Q112 48 98 36 L34 52 Q34 68 20 64 Q8 60 14 48 Q0 42 6 32 Q16 22 28 34Z" fill="#fff3e6" />
  </svg>
);

export const Shell = () => (
  <svg viewBox="0 0 100 100" aria-hidden>
    <path
      d="M50 4 Q96 6 96 52 Q94 96 48 96 Q6 92 6 50 Q8 18 38 18 Q74 20 74 52 Q72 76 48 76 Q28 74 28 52 Q30 38 46 38 Q58 40 56 52 Q54 60 46 58"
      fill="none"
      stroke="#c98a2b"
      strokeWidth={13}
      strokeLinecap="round"
    />
    <path
      d="M50 4 Q96 6 96 52 Q94 96 48 96 Q6 92 6 50 Q8 18 38 18 Q74 20 74 52 Q72 76 48 76 Q28 74 28 52 Q30 38 46 38 Q58 40 56 52"
      fill="none"
      stroke="#ffd98f"
      strokeWidth={5}
      strokeDasharray="3 9"
    />
  </svg>
);

export const Gem = () => (
  <svg viewBox="0 0 90 80" aria-hidden>
    <path d="M20 6 L70 4 L88 30 L46 78 L2 32Z" fill="#7fe3b4" />
    <path d="M20 6 L34 30 L46 78 L2 32Z" fill="#4fbf8d" />
    <path d="M34 30 L58 29 L70 4 L20 6Z" fill="#c9f7e0" />
  </svg>
);

export const Fish = () => (
  <svg viewBox="0 0 150 80" aria-hidden>
    <path d="M20 40 H112" stroke="#b9c6ff" strokeWidth={6} />
    <path d="M42 18 V62 M60 14 V66 M78 18 V62 M94 24 V56" stroke="#b9c6ff" strokeWidth={6} strokeLinecap="round" />
    <path d="M22 40 L2 18 L8 40 L2 62Z M106 14 L146 40 L106 66Z" fill="#b9c6ff" />
    <Eye x={120} y={36} r={8} pupil={4} />
  </svg>
);

const TORN = {
  a: 'M0 60 L0 34 L90 22 L170 38 L300 14 L410 30 L560 18 L650 40 L790 24 L900 34 L1040 10 L1180 32 L1290 20 L1440 36 L1440 60Z',
  b: 'M0 60 L0 18 L130 34 L240 20 L390 40 L520 26 L700 38 L830 12 L960 30 L1100 24 L1230 42 L1340 22 L1440 28 L1440 60Z',
};

/** The torn top edge of a sheet of paper, with a little shadow on the sheet behind it. */
export const Edge = ({ color, cut = 'a' }: { color: string; cut?: 'a' | 'b' }) => (
  <svg className="edge" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden>
    <path className="sh" fill="#1d1220" fillOpacity={0.13} d={TORN[cut]} transform="translate(0 -9)" />
    <path d={TORN[cut]} fill={color} />
  </svg>
);

/** The same tear, hanging down from the sheet above. */
export const Hanging = ({ color }: { color: string }) => (
  <svg className="edge flip" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden>
    <path d={TORN.a} fill={color} />
  </svg>
);

/** Things lying in the soil between two parts of a page: [thing, left, width, top, tilt]. */
export const Buried = ({ things, className }: { things: [React.ReactNode, string, number, number, number][]; className: string }) => (
  <div className={`buried ${className}`} aria-hidden>
    {things.map(([thing, left, width, top, tilt], i) => (
      <i key={i} style={{ left, width, top, rotate: `${tilt}deg` }}>
        {thing}
      </i>
    ))}
  </div>
);
