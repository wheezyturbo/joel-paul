import { Figure } from './critter';

const INK = '#1d1220';

/** The tower over the shaft. Its wheel lets the rope out. */
export const Headframe = () => (
  <svg viewBox="0 0 300 300" aria-hidden>
    <path d="M60 300 L128 74 H172 L240 300 H216 L160 104 H140 L84 300Z" fill="#5a2a1c" transform="translate(6 4)" />
    <path d="M60 300 L128 74 H172 L240 300 H216 L160 104 H140 L84 300Z" fill="#a8562f" />
    <path d="M100 176 H200 M84 232 H216 M104 180 L212 230 M196 180 L88 230" stroke="#5a2a1c" strokeWidth={9} strokeLinecap="round" />
    <path d="M150 62 V300" stroke="#fff3e6" strokeWidth={5} />
    <path d="M96 74 L204 70 L206 88 L98 92Z" fill={INK} />
    <g className="wheel" style={{ transformOrigin: '150px 48px' }}>
      <circle cx={150} cy={48} r={42} fill="#ffb21a" />
      <circle cx={150} cy={48} r={31} fill="#fff3e6" />
      <path d="M150 12 V84 M114 48 H186 M125 23 L175 73 M175 23 L125 73" stroke="#c27a00" strokeWidth={7} />
      <circle cx={150} cy={48} r={9} fill={INK} />
    </g>
    <path d="M206 96 L262 90 L266 128 L210 132Z" fill="#fff3e6" />
    <path d="M222 112 l8 8 l18 -18" fill="none" stroke="#1f8a5b" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** The lift. The letter A drives, because it already has the hard hat. */
export const Cage = () => (
  <svg viewBox="0 0 160 250" aria-hidden>
    <path d="M80 0 V34 M80 20 L22 52 M80 20 L138 52" stroke="#fff3e6" strokeWidth={6} strokeLinecap="round" />
    <path d="M10 48 L150 44 L152 236 L8 240Z" fill="#7a4a12" />
    <path d="M20 60 L140 56 L142 222 L18 226Z" fill="#fff3e6" />
    <g transform="translate(24 62) scale(.86)">
      <Figure i={5} />
    </g>
    <path d="M8 46 L152 42 L153 58 L8 62Z M6 218 L154 214 L155 238 L6 242Z" fill="#ffb21a" />
    <path d="M14 58 V222 M146 54 V218" stroke="#ffb21a" strokeWidth={10} />
    <path d="M20 176 L140 172" stroke="#c27a00" strokeWidth={7} />
  </svg>
);

/** The green field at the top, cut open so the soil shows. */
export const Field = () => (
  <svg className="field-top" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden>
    <path d="M0 260 V120 L170 70 L380 96 L620 40 L860 84 L1090 30 L1280 66 L1440 24 V260Z" fill="#6fcf9b" />
    <path d="M0 260 V150 L240 138 L520 152 L820 128 L1120 142 L1440 110 V260Z" fill="#28bd80" />
    <path d="M0 260 V196 L300 190 L700 202 L1100 188 L1440 196 V260Z" fill="#1f8a5b" />
  </svg>
);
