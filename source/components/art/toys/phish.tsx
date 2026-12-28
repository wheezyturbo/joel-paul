import { Eye } from '../critter';

/** A fish holding up a letter as a mask. Poke it and the mask slips. */
export const Phish = () => (
  <svg viewBox="0 0 440 330" aria-hidden>
    <path d="M22 84 L170 22 L356 36 L430 142 L410 270 L250 312 L70 298 L8 196Z" fill="#93324d" />
    <g className="squash">
      <path d="M306 190 L404 112 L392 192 L410 270Z" fill="#12684a" transform="translate(7 7)" />
      <path d="M306 190 L404 112 L392 192 L410 270Z" fill="#1f8a5b" />
      <path d="M340 172 L384 142 M344 192 L380 192 M340 212 L386 240" stroke="#12684a" strokeWidth={6} strokeLinecap="round" />
      <path d="M146 116 Q190 38 278 62 L268 126Z" fill="#1f8a5b" />
      <path d="M56 196 Q96 94 210 94 Q300 98 342 190 Q296 286 204 286 Q92 284 56 196Z" fill="#12684a" transform="translate(8 7)" />
      <path d="M56 196 Q96 94 210 94 Q300 98 342 190 Q296 286 204 286 Q92 284 56 196Z" fill="#28bd80" />
      <path d="M252 138 q20 14 0 30 M282 158 q20 14 0 30 M252 186 q20 14 0 30 M282 206 q18 12 0 26" fill="none" stroke="#1f8a5b" strokeWidth={7} strokeLinecap="round" />
      <Eye x={128} y={164} r={24} pupil={10} />
      <Eye x={192} y={158} r={24} pupil={10} />
      <ellipse className="gulp" cx={158} cy={220} rx={19} ry={16} fill="#1d1220" />
    </g>
    <g className="mask">
      <path d="M44 116 L286 104 L294 262 L50 270Z" fill="#b57a68" transform="translate(8 7)" />
      <path d="M44 116 L286 104 L294 262 L50 270Z" fill="#fff3e6" />
      <path d="M50 270 L146 188 M294 262 L190 186" stroke="#e2bfae" strokeWidth={6} />
      <path d="M44 116 L286 104 L170 202Z" fill="#ffd9c4" />
      <path d="M44 116 L170 202 L286 104" fill="none" stroke="#e2bfae" strokeWidth={6} strokeLinejoin="round" />
      <path d="M104 214 q12 -12 24 0 M208 210 q12 -12 24 0" fill="none" stroke="#1d1220" strokeWidth={7} strokeLinecap="round" />
      <path d="M136 230 Q170 256 204 228" fill="none" stroke="#1d1220" strokeWidth={7} strokeLinecap="round" />
      <path d="M280 214 Q318 206 316 232 Q312 252 284 246Z" fill="#1f8a5b" />
      <path d="M58 222 Q22 214 24 240 Q28 258 58 252Z" fill="#1f8a5b" />
    </g>
  </svg>
);
