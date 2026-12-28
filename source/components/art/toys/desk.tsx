import { Eye } from '../critter';

export const Desk = () => (
  <svg viewBox="0 0 440 330" aria-hidden>
    <path d="M18 104 L104 22 L300 14 L420 86 L428 228 L340 308 L112 314 L12 236Z" fill="#f58fb0" />
    <path className="glow" d="M292 92 L206 262 L400 262 L330 88Z" fill="#ffd45e" />
    <g className="squash">
      <g className="typist" transform="translate(96 78) scale(1.16)">
        <path d="M50 6 L114 0 L112 96 Q108 151 55 150 Q8 148 5 100 L45 93 Q47 112 57 111 Q67 109 66 94 L66 45 L46 47Z" fill="#a9231a" transform="translate(6 5)" />
        <path d="M50 6 L114 0 L112 96 Q108 151 55 150 Q8 148 5 100 L45 93 Q47 112 57 111 Q67 109 66 94 L66 45 L46 47Z" fill="#ee3f2c" />
        <Eye x={72} y={27} plain />
        <Eye x={98} y={25} plain />
        <path d="M76 45 q10 9 20 0" fill="none" stroke="#1d1220" strokeWidth={4.5} strokeLinecap="round" />
        <path d="M34 -6 Q74 -44 124 -10 L134 0 L30 6Z" fill="#ffb21a" />
        <path d="M72 -26 h20 v14 h-20Z" fill="#fff3e6" />
      </g>
      <path d="M188 262 L202 188 L300 184 L306 262Z" fill="#c9a08c" transform="translate(6 4)" />
      <path d="M188 262 L202 188 L300 184 L306 262Z" fill="#fff3e6" />
      <path d="M236 224 l-14 11 l16 10 M262 222 l16 10 l-14 12" fill="none" stroke="#ee3f2c" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <path d="M40 256 L408 250 L412 276 L38 282Z" fill="#1f8a5b" />
    <path d="M72 280 h20 l-4 34 h-18Z M352 276 h20 l4 34 h-18Z" fill="#12684a" />
    <path d="M56 256 v-34 h34 v34Z M90 230 q16 0 14 10 q-2 10 -14 8" fill="#7fe3b4" stroke="#7fe3b4" strokeWidth={3} />
    <g className="lamp">
      <path d="M311 0 V62" stroke="#1d1220" strokeWidth={6} />
      <path d="M276 96 L292 60 L332 58 L350 92Z" fill="#ee3f2c" />
      <circle cx={313} cy={96} r={11} fill="#fff3e6" />
    </g>
  </svg>
);
