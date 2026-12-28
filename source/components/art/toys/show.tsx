import { Eye } from '../critter';

export const Show = () => (
  <svg viewBox="0 0 440 330" aria-hidden>
    <path d="M20 96 L104 26 L300 14 L424 74 L430 232 L350 306 L118 314 L16 250Z" fill="#3d62e6" />
    <path d="M34 292 L408 284 L396 308 L52 312Z" fill="#101a4d" />
    <g className="screen">
      <path d="M286 92 L410 82 L416 232 L290 238Z" fill="#fff3e6" />
      <path d="M297 104 L400 96 L405 220 L300 226Z" fill="#ffb9cf" />
      <path d="M300 188 L403 182 L405 220 L300 226Z" fill="#2b50d8" />
      <g className="boat">
        <path d="M326 176 L382 173 L370 194 L338 196Z" fill="#fff" />
        <path d="M354 132 L377 170 L331 173Z" fill="#ffd9e4" />
        <path d="M354 132 L377 170 L355 171Z" fill="#fff" />
      </g>
      <path d="M298 194 Q312 184 325 194 T352 192 T378 191 T404 189 V221 L300 226Z" fill="#18308f" />
    </g>
    <path className="beam" d="M228 196 L292 100 L296 232 L228 214Z" fill="#ffd257" opacity={0.75} />
    <g className="squash">
      <path d="M112 246 L84 290 M168 246 L196 290 M140 246 V292" stroke="#1d1220" strokeWidth={9} strokeLinecap="round" />
      <path d="M70 156 L208 150 L212 250 L74 254Z" fill="#a9231a" transform="translate(7 6)" />
      <path d="M70 156 L208 150 L212 250 L74 254Z" fill="#ee3f2c" />
      <path d="M206 184 L234 178 V228 L208 224Z" fill="#1d1220" />
      <g className="reel" style={{ transformOrigin: '96px 112px' }}>
        <circle cx={96} cy={112} r={46} fill="#ffb21a" />
        <circle cx={127.3} cy={112} r={6} fill="#1d1220" />
        <circle cx={111.6} cy={139.1} r={6} fill="#1d1220" />
        <circle cx={80.4} cy={139.1} r={6} fill="#1d1220" />
        <circle cx={64.7} cy={112} r={6} fill="#1d1220" />
        <circle cx={80.4} cy={84.9} r={6} fill="#1d1220" />
        <circle cx={111.6} cy={84.9} r={6} fill="#1d1220" />
      </g>
      <Eye x={96} y={112} r={19.3} pupil={9.2} />
      <g className="reel" style={{ transformOrigin: '180px 106px' }}>
        <circle cx={180} cy={106} r={46} fill="#ffb21a" />
        <circle cx={211.3} cy={106} r={6} fill="#1d1220" />
        <circle cx={195.6} cy={133.1} r={6} fill="#1d1220" />
        <circle cx={164.4} cy={133.1} r={6} fill="#1d1220" />
        <circle cx={148.7} cy={106} r={6} fill="#1d1220" />
        <circle cx={164.4} cy={78.9} r={6} fill="#1d1220" />
        <circle cx={195.6} cy={78.9} r={6} fill="#1d1220" />
      </g>
      <Eye x={180} y={106} r={19.3} pupil={9.2} />
      <path d="M112 192 q24 20 50 -2" fill="none" stroke="#1d1220" strokeWidth={7} strokeLinecap="round" />
      <path
        className="crank"
        style={{ transformOrigin: '86px 222px' }}
        d="M86 222 L58 236 v14"
        fill="none"
        stroke="#1d1220"
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);
