import { Eye } from '../critter';

const Tin = ({ x, y, color, dark, side }: { x: number; y: number; color: string; dark: string; side: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className={`tin ${side}`}>
      <path d="M-31 -44 L31 -47 L33 44 L-30 48Z" fill="#1d1220" opacity={0.28} transform="translate(5 6)" />
      <path d="M-31 -44 L31 -47 L33 44 L-30 48Z" fill="#dfe4ff" />
      <path d="M-31 -26 L32 -29 L33 26 L-30 30Z" fill={color} />
      <path d="M-31 -37 L31.500 -40 M-30 38 L33 34" stroke="#8f9ad6" strokeWidth={4} />
      <path d="M-31 12 L32.500 8 L33 26 L-30 30Z" fill={dark} />
      <path d="M-35 -50 L35 -54 L35 -43 L-35 -39Z M-34 43 L36 39 L36 50 L-34 54Z" fill="#b9c6ff" />
      <path d="M0 -21 L5 -10 L16 -11 L8 -3 L12 8 L1 2 L-9 9 L-6 -3 L-15 -9 L-4 -10Z" fill="#fff3e6" />
    </g>
  </g>
);

const Din = ({ d, n }: { d: string; n: number }) => <path className={`din d${n}`} d={d} fill="none" stroke="#ee3f2c" strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />;

/** cans: headphones made of two tin cans. Poke them and they clamp shut, the racket outside goes flat and the head in the middle calms down. */
export const Cans = () => (
  <svg viewBox="0 0 440 330" aria-hidden>
    <path d="M22 118 L98 30 L300 16 L416 88 L426 232 L338 308 L110 314 L16 236Z" fill="#6fdcab" />
    <path d="M64 294 L380 286 L366 310 L82 314Z" fill="#1f8a5b" />
    <Din n={1} d="M20 146 L34 128 L46 164 L60 126 L72 156" />
    <Din n={2} d="M10 200 L24 178 L36 222 L50 176 L62 214 L72 196" />
    <Din n={3} d="M22 252 L36 236 L48 268 L62 234 L74 256" />
    <Din n={1} d="M368 142 L380 124 L394 160 L406 122 L420 146" />
    <Din n={2} d="M366 194 L378 176 L390 218 L404 172 L416 210 L430 190" />
    <Din n={3} d="M366 250 L378 232 L392 264 L404 230 L418 254" />
    <g className="squash">
      <path d="M192 270 V298 h-15 M250 268 V296 h15" stroke="#1d1220" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M220 96 L262 104 L290 134 L298 192 L284 246 L246 276 L190 278 L156 250 L144 194 L152 136 L180 104Z" fill="#a8466b" transform="translate(6 6)" />
      <path d="M220 96 L262 104 L290 134 L298 192 L284 246 L246 276 L190 278 L156 250 L144 194 L152 136 L180 104Z" fill="#f58fb0" />
      <g className="awake">
        <Eye x={196} y={176} r={17} pupil={8} />
        <Eye x={246} y={174} r={17} pupil={8} />
        <path d="M172 148 L204 154 M270 145 L238 152" stroke="#1d1220" strokeWidth={6} strokeLinecap="round" />
        <path d="M200 228 L210 220 L220 229 L230 219 L241 227" fill="none" stroke="#1d1220" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="asleep" opacity={0} fill="none" stroke="#1d1220" strokeWidth={6} strokeLinecap="round">
        <path d="M180 176 q16 15 32 -1 M230 174 q16 15 32 -1" />
        <path d="M200 216 q21 22 42 -1" />
      </g>
      <path d="M110 160 Q112 48 222 44 Q330 42 332 156" fill="none" stroke="#18308f" strokeWidth={22} strokeLinecap="round" transform="translate(4 6)" />
      <path d="M110 160 Q112 48 222 44 Q330 42 332 156" fill="none" stroke="#2b50d8" strokeWidth={22} strokeLinecap="round" />
      <path d="M152 78 Q184 54 224 54 Q262 54 290 76" fill="none" stroke="#8fb4ff" strokeWidth={6} strokeLinecap="round" />
      <Tin x={114} y={196} color="#ee3f2c" dark="#a9231a" side="near" />
      <Tin x={330} y={192} color="#ee3f2c" dark="#a9231a" side="off" />
    </g>
  </svg>
);
