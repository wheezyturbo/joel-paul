import { Eye } from '../critter';

const Wheel = ({ x }: { x: number }) => (
  <g transform={`translate(${x} -11)`}>
    <circle r={12} fill="#1d1220" />
    <g className="spin">
      <circle r={6.5} fill="#fff3e6" />
      <path d="M0 -6 V6 M-6 0 H6" stroke="#8fb4ff" strokeWidth={2.5} />
    </g>
  </g>
);

const Puffs = ({ at, className }: { at: string; className: string }) => (
  <g transform={`translate(${at})`}>
    <g className={`puffs ${className}`}>
      <path d="M-26 0 L-18 -16 L-2 -14 L4 2 L-10 10Z" fill="#fff3e6" />
      <path d="M-2 -8 L8 -24 L26 -18 L26 -2 L10 4Z" fill="#fff" />
      <path d="M16 4 L26 -8 L40 0 L36 12 L22 14Z" fill="#ffd9c4" />
    </g>
  </g>
);

/** A mountain road at night. Poke it and the car leaves by one tunnel, comes out of the other and slides its way back down. */
export const Pass = () => (
  <svg viewBox="0 0 440 330" aria-hidden>
    <clipPath id="tunnel">
      <path d="M0 0 H398 V330 H0Z" />
    </clipPath>
    <path d="M14 120 L88 30 L290 12 L412 74 L432 214 L372 306 L120 318 L18 250Z" fill="#101a4d" />
    <path d="M322 40 L342 32 L362 42 L366 62 L350 78 L328 74 L314 58Z" fill="#ffd257" />
    <path d="M70 66 l5 -8 l5 8 l-5 8Z M246 34 l4 -7 l4 7 l-4 7Z M284 74 l3 -6 l3 6 l-3 6Z M128 42 l3 -5 l3 5 l-3 5Z" fill="#fff3e6" />
    <path d="M18 176 L96 92 L150 58 L214 78 L300 96 L394 158 L430 206 L372 306 L120 318 L18 250Z" fill="#1c3d5c" />
    <path d="M18 190 L72 118 L142 92 L330 106 L388 150 L430 200 L372 306 L120 318 L18 250Z" fill="#12684a" />
    <path d="M34 218 L96 184 L300 146 L392 196 L430 226 L372 306 L120 318 L18 250Z" fill="#1f8a5b" />
    <path
      d="M84 112 L312 120 Q356 126 350 146 Q344 164 306 170 L128 194 Q74 204 78 228 Q84 252 136 256 L418 267 L418 305 L130 292 Q36 286 36 230 Q38 180 118 168 L300 144 Q312 142 308 138 L84 130Z"
      fill="#5b4a5e"
    />
    <path d="M124 121 L300 129 M292 157 L140 180 M150 274 L380 286" fill="none" stroke="#fff3e6" strokeWidth={3.5} strokeDasharray="16 13" />
    <path d="M366 292 V246 Q368 212 396 210 Q428 212 428 246 V296Z" fill="#0b1238" />
    <g clipPath="url(#tunnel)">
      <g className="car">
        <path className="beam" d="M58 -22 L150 -42 L150 4 L58 -14Z" fill="#ffd257" opacity={0.35} />
        <path d="M-60 -9 L-58 -27 L-34 -32 L-15 -50 L18 -50 L38 -30 L58 -25 L61 -9Z" fill="#a9231a" transform="translate(3 3)" />
        <path d="M-60 -9 L-58 -27 L-34 -32 L-15 -50 L18 -50 L38 -30 L58 -25 L61 -9Z" fill="#ee3f2c" />
        <path d="M-26 -32 L-12 -45 L0 -45 L0 -31Z M5 -45 L15 -45 L29 -30 L5 -31Z" fill="#101a4d" />
        <path d="M-60 -20 L61 -18 L61 -13 L-60 -14Z" fill="#fff3e6" />
        <path d="M-52 -28 V-40 M-40 -31 V-41" stroke="#1d1220" strokeWidth={4} />
        <path d="M-66 -47 L-34 -44 L-34 -38 L-66 -40Z" fill="#fff3e6" />
        <path d="M-70 -13 h12 v6 h-12Z" fill="#8fb4ff" />
        <Eye x={49} y={-23} r={8} pupil={4} />
        <Wheel x={-36} />
        <Wheel x={36} />
      </g>
    </g>
    <Puffs at="338 158" className="first" />
    <Puffs at="70 262" className="second" />
    <path d="M20 160 L60 96 L88 84 L112 100 L106 140 L64 158Z" fill="#0d4d37" />
    <path d="M98 134 V116 Q98 102 90 104 L82 138Z" fill="#0b1238" />
    <path d="M394 300 V246 Q396 222 410 214 L396 190 L430 196 L436 250 L414 306Z" fill="#0d4d37" />
    <path d="M206 214 l12 -34 l12 34Z M234 220 l8 -22 l8 22Z M250 106 l10 -26 l10 26Z M170 100 l8 -22 l8 22Z" fill="#0d4d37" />
    <path d="M112 300 V286 M160 303 V289 M208 305 V291 M256 307 V293 M304 309 V295 M352 311 V297" stroke="#d9b8a6" strokeWidth={5} />
    <path d="M96 284 L372 298 L372 305 L96 291Z" fill="#fff3e6" />
  </svg>
);
