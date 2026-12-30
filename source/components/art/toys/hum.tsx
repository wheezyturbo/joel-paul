import { Eye } from '../critter';

const Note = ({ at, color, n }: { at: string; color: string; n: number }) => (
  <g transform={`translate(${at})`}>
    <g className={`tune n${n}`}>
      <path d="M0 0 Q-13 -3 -15 7 Q-14 16 -3 14 Q6 11 5 0 L5 -28 L28 -34 L28 -8 Q15 -12 13 0 Q14 9 25 7 Q34 4 33 -6 L33 -46 L0 -38Z" fill={color} />
    </g>
  </g>
);

/** hum: a hummingbird that works a terminal. Poke it and it taps the screen, the bars start to jump and the song gets out. */
export const Hum = () => (
  <svg viewBox="0 0 440 330" aria-hidden>
    <path d="M18 128 L82 36 L286 12 L408 66 L430 214 L350 308 L112 316 L24 246Z" fill="#f58fb0" />
    <path d="M36 292 L372 284 L358 308 L56 312Z" fill="#a8466b" />
    <Note at="66 92" color="#fff3e6" n={1} />
    <Note at="128 78" color="#2b50d8" n={2} />
    <Note at="196 86" color="#fff3e6" n={3} />
    <g className="squash">
      <path d="M96 272 L84 298 h-13 M268 268 L282 294 h13" stroke="#1d1220" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M46 116 L306 104 L314 274 L52 282Z" fill="#a8466b" transform="translate(8 8)" />
      <path d="M46 116 L306 104 L314 274 L52 282Z" fill="#fff3e6" />
      <circle cx={66} cy={131} r={6.5} fill="#ee3f2c" />
      <circle cx={86} cy={130} r={6.5} fill="#ffb21a" />
      <circle cx={106} cy={129} r={6.5} fill="#28bd80" />
      <path d="M60 146 L296 136 L301 261 L65 268Z" fill="#1d1220" />
      <path d="M78 163 L88 170 L78 178" fill="none" stroke="#7fe3b4" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M102 164 L158 162 L158 173 L102 175Z" fill="#fff3e6" />
      <path className="cursor" d="M165 160 L175 160 L175 175 L165 175Z" fill="#7fe3b4" />
      <path d="M79 190 L172 186 L172 194 L79 198Z M80 226 L150 223 L150 231 L80 234Z" fill="#7a6a80" />
      <path d="M73 204 L186 200 L186 216 L74 220Z" fill="#7fe3b4" />
      <path d="M80 210 L146 207.500 L146 213 L80 215.500Z" fill="#1d1220" />
      <g className="bars" fill="#7fe3b4">
        <path className="b1" d="M200 202 h13 v36 h-13Z" />
        <path className="b2" d="M218 178 h13 v59 h-13Z" fill="#ffd257" />
        <path className="b3" d="M236 192 h13 v44 h-13Z" />
        <path className="b4" d="M254 168 h13 v67 h-13Z" fill="#f58fb0" />
        <path className="b5" d="M272 198 h13 v36 h-13Z" />
      </g>
      <path d="M80 250 L286 243" stroke="#7a6a80" strokeWidth={5} strokeLinecap="round" />
      <path className="played" d="M80 250 L286 243" pathLength={1} stroke="#fff3e6" strokeWidth={5} strokeLinecap="round" strokeDasharray="1" strokeDashoffset={0.62} />
    </g>
    <g className="hover">
      <g className="flit behind" style={{ transformOrigin: '352px 92px' }}>
        <path d="M344 94 L352 26 L372 8 L380 36 L366 92Z" fill="#12684a" />
      </g>
      <path d="M384 122 L424 150 L408 152 L418 168 L396 160 L392 176 L370 136Z" fill="#0d4d37" />
      <path d="M300 76 Q312 54 334 60 Q352 66 358 84 Q392 94 398 124 Q400 146 376 146 Q340 146 326 112 Q318 104 306 98 Q296 90 300 76Z" fill="#0d4d37" transform="translate(4 5)" />
      <path d="M300 76 Q312 54 334 60 Q352 66 358 84 Q392 94 398 124 Q400 146 376 146 Q340 146 326 112 Q318 104 306 98 Q296 90 300 76Z" fill="#28bd80" />
      <path d="M326 112 Q344 110 362 124 Q378 136 376 146 Q340 146 326 112Z" fill="#fff3e6" />
      <path d="M302 90 Q318 84 340 96 Q340 110 328 114 Q318 104 306 98Z" fill="#ee3f2c" />
      <path d="M302 74 L250 92 L302 86Z" fill="#1d1220" />
      <Eye x={320} y={77} r={10} pupil={5} />
      <g className="flit" style={{ transformOrigin: '360px 100px' }}>
        <path d="M348 104 L372 34 L404 10 L406 44 L380 104Z" fill="#0d4d37" transform="translate(3 4)" />
        <path d="M348 104 L372 34 L404 10 L406 44 L380 104Z" fill="#7fe3b4" />
        <path d="M364 88 L390 34 M374 92 L398 50" stroke="#1f8a5b" strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  </svg>
);
