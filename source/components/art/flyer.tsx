/** The folded letter, with legs. */
export const Flyer = () => (
  <svg viewBox="0 0 160 150">
    <g stroke="#1d1220" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path className="leg" d="M56 104 V142 h-11" />
      <path className="leg b" d="M104 104 V142 h11" />
    </g>
    <path d="M6 14 L152 8 L156 108 L10 114Z" fill="#c9718f" transform="translate(5 5)" />
    <path d="M6 14 L152 8 L156 108 L10 114Z" fill="#fff9f4" />
    <path d="M6 14 L152 8 L82 66Z" fill="#ffd9e4" />
    <path d="M72 56 h22 v18 h-22Z" fill="#ee3f2c" />
    <g className="eye">
      <circle cx={46} cy={80} r={13} fill="#fff" stroke="#e0a9bb" strokeWidth={3} />
      <circle className="pupil" cx={46} cy={80} r={6} fill="#1d1220" />
    </g>
    <g className="eye">
      <circle cx={118} cy={78} r={13} fill="#fff" stroke="#e0a9bb" strokeWidth={3} />
      <circle className="pupil" cx={118} cy={78} r={6} fill="#1d1220" />
    </g>
  </svg>
);
