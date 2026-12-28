import { Eye } from '../critter';

export const Phone = () => (
  <svg viewBox="0 0 440 330" aria-hidden>
    <path d="M20 90 L150 20 L360 34 L428 150 L392 290 L180 314 L30 262Z" fill="#3d62e6" />
    <path d="M50 286 L396 278 L380 300 L70 306Z" fill="#101a4d" />
    <g className="squash">
      <path d="M232 78 L362 72 L368 284 L238 288Z" fill="#0b1238" transform="translate(9 6)" />
      <path d="M232 78 L362 72 L368 284 L238 288Z" fill="#1d1220" />
      <path d="M244 94 L351 89 L356 264 L249 268Z" fill="#7fe3b4" />
      <Eye x={280} y={158} r={15} pupil={7} plain />
      <Eye x={322} y={156} r={15} pupil={7} plain />
      <path className="smile" d="M284 196 q18 16 36 -2" fill="none" stroke="#1d1220" strokeWidth={6} strokeLinecap="round" />
      <ellipse className="gasp" cx={302} cy={202} rx={9} ry={11} fill="#1d1220" />
    </g>
    <g className="bad">
      <path d="M66 208 L136 202 L140 272 L70 276Z" fill="#8f1d12" transform="translate(6 5)" />
      <path d="M66 208 L136 202 L140 272 L70 276Z" fill="#ee3f2c" />
      <path d="M84 226 l10 8 M120 224 l-10 8 M86 256 q17 -16 36 -2" stroke="#1d1220" strokeWidth={6} strokeLinecap="round" fill="none" />
      <circle cx={93} cy={241} r={5} fill="#1d1220" />
      <circle cx={112} cy={240} r={5} fill="#1d1220" />
    </g>
    <g className="bat">
      <path d="M196 288 L188 190 L210 188 L214 287Z" fill="#c27a00" />
      <path d="M176 196 L172 110 Q196 92 222 106 L224 192Z" fill="#ffb21a" />
      <path d="M187 128 L210 154 M210 127 L188 155" stroke="#ee3f2c" strokeWidth={9} strokeLinecap="round" />
    </g>
  </svg>
);
