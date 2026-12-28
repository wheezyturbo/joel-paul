import { Eye } from './critter';

/* What gets dug out once the laptop is shut. */

export const Classic = () => (
  <svg viewBox="0 0 150 170" aria-hidden>
    <path d="M22 16 L118 8 Q132 8 132 22 L138 146 L36 158 Q18 158 18 142Z" fill="#6a2038" transform="translate(5 5)" />
    <path d="M30 132 L136 122 L138 148 L36 158 Q20 156 30 132Z" fill="#fff3e6" />
    <path d="M22 16 L118 8 Q132 8 132 22 L136 126 L36 136 Q20 138 18 146Z" fill="#b9290f" />
    <path d="M44 14 L50 134" stroke="#8a1d0a" strokeWidth={6} />
    <path d="M62 30 L118 25 L122 108 L67 113Z" fill="none" stroke="#ffd257" strokeWidth={4} strokeLinejoin="round" />
    <path d="M84 132 L102 130 L104 168 L95 158 L86 169Z" fill="#ffd257" />
    <Eye x={80} y={62} r={11} pupil={5.5} />
    <Eye x={106} y={60} r={11} pupil={5.5} />
    <path d="M82 84 Q94 94 106 82" fill="none" stroke="#1d1220" strokeWidth={5} strokeLinecap="round" />
  </svg>
);

export const Telly = () => (
  <svg viewBox="0 0 190 170" aria-hidden>
    <path d="M92 44 L58 8 M96 44 L132 4" stroke="#1d1220" strokeWidth={6} strokeLinecap="round" />
    <path d="M44 148 L36 166 M142 148 L152 166" stroke="#1d1220" strokeWidth={8} strokeLinecap="round" />
    <path d="M14 48 L172 42 L178 146 L10 152Z" fill="#101a4d" transform="translate(5 5)" />
    <path d="M14 48 L172 42 L178 146 L10 152Z" fill="#2b50d8" />
    <path d="M28 62 L134 57 L138 132 L26 138Z" fill="#ffb9cf" />
    <path d="M82 97 L26 84 L28 62 L44 61Z M82 97 L74 60 L96 59Z M82 97 L120 58 L134 57 L135 74Z M82 97 L137 100 L138 122Z M82 97 L122 133 L98 134Z M82 97 L68 136 L42 137Z M82 97 L26 124 L27 106Z" fill="#fff3e6" />
    <circle cx={156} cy={70} r={7} fill="#ffd257" />
    <circle cx={157} cy={92} r={7} fill="#fff3e6" />
    <path d="M150 116 h15 M150 127 h15" stroke="#101a4d" strokeWidth={5} strokeLinecap="round" />
    <Eye x={66} y={92} r={13} pupil={7} />
    <Eye x={100} y={90} r={13} pupil={7} />
    <path d="M74 112 Q84 126 94 111Z" fill="#1d1220" />
  </svg>
);

export const Pad = () => (
  <svg viewBox="0 0 190 130" aria-hidden>
    <path d="M44 22 L146 18 Q174 22 180 74 Q184 118 160 116 Q146 114 128 86 L64 88 Q46 118 30 118 Q8 116 12 74 Q18 26 44 22Z" fill="#12684a" transform="translate(4 6)" />
    <path d="M44 22 L146 18 Q174 22 180 74 Q184 118 160 116 Q146 114 128 86 L64 88 Q46 118 30 118 Q8 116 12 74 Q18 26 44 22Z" fill="#28bd80" />
    <path d="M42 40 h12 v11 h11 v12 h-11 v11 h-12 v-11 h-11 v-12 h11Z" fill="#1d1220" />
    <circle cx={146} cy={38} r={7} fill="#ffd257" />
    <circle cx={160} cy={53} r={7} fill="#ee3f2c" />
    <circle cx={131} cy={54} r={7} fill="#ff8fb0" />
    <circle cx={146} cy={68} r={7} fill="#fff3e6" />
    <Eye x={84} y={46} r={10} pupil={5} />
    <Eye x={108} y={45} r={10} pupil={5} />
    <path d="M88 65 q9 7 17 -1" fill="none" stroke="#1d1220" strokeWidth={4.5} strokeLinecap="round" />
  </svg>
);
