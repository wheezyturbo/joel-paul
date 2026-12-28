import { Eye } from '../critter';
import { vars } from '../vars';

export const Meters = () => (
  <svg viewBox="0 0 440 330" aria-hidden>
    <path d="M10 96 L92 30 L268 18 L408 60 L432 210 L372 300 L150 314 L22 268Z" fill="#93324d" />
    <path d="M40 288 L402 282 L390 304 L56 306Z" fill="#3a1026" />
    <path d="M118 268 Q74 276 62 244 Q52 214 12 222" fill="none" stroke="#1d1220" strokeWidth={8} strokeLinecap="round" />
    <g className="badges">
      <g className="badge" style={vars({ '--n': 0 })}>
        <path d="M150 26 L168 26 L158 48 L174 48 L142 90 L151 62 L136 62Z" fill="#ffb21a" />
      </g>
      <g className="badge" style={vars({ '--n': 1 })}>
        <path d="M206 24 Q236 56 230 74 Q220 94 202 90 Q178 80 190 52 Q199 56 200 62 Q196 42 206 24Z" fill="#ff8fb0" />
        <path d="M206 60 Q218 72 212 82 Q204 90 198 80 Q196 72 206 60Z" fill="#fff3e6" />
      </g>
      <g className="badge" style={vars({ '--n': 2 })}>
        <path d="M256 24 Q284 62 276 78 Q258 98 238 78 Q230 62 256 24Z" fill="#8fb4ff" />
        <path d="M246 72 Q250 82 258 82" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" />
      </g>
      <g className="badge" style={vars({ '--n': 3 })}>
        <path d="M288 88 V40 h12 V88Z M306 88 V40 h12 V88Z M324 88 V40 h12 V88Z" fill="#ee3f2c" />
        <path d="M284 50 H340 M284 78 H340" stroke="#ee3f2c" strokeWidth={6} strokeLinecap="round" />
      </g>
    </g>
    <g className="squash">
      <path d="M124 92 L320 86 L326 288 L120 292Z" fill="#18308f" transform="translate(9 6)" />
      <path d="M124 92 L320 86 L326 288 L120 292Z" fill="#2b50d8" />
      <path d="M106 78 L336 70 L340 98 L108 106Z" fill="#101f66" />
      <path d="M106 74 L336 66 L338 90 L108 98Z" fill="#3d62e6" />
      <path d="M138 114 h22 v26 h-22Z" fill="#18308f" />
      <path className="lit" style={vars({ '--n': 0 })} d="M138 114 h22 v26 h-22Z" fill="#ffd257" />
      <path d="M286 110 h22 v26 h-22Z" fill="#18308f" />
      <path className="lit" style={vars({ '--n': 1 })} d="M286 110 h22 v26 h-22Z" fill="#ffd257" />
      <path d="M138 154 h22 v26 h-22Z" fill="#18308f" />
      <path className="lit" style={vars({ '--n': 2 })} d="M138 154 h22 v26 h-22Z" fill="#ffd257" />
      <path d="M286 150 h22 v26 h-22Z" fill="#18308f" />
      <path className="lit" style={vars({ '--n': 3 })} d="M286 150 h22 v26 h-22Z" fill="#ffd257" />
      <path d="M138 194 h22 v26 h-22Z" fill="#18308f" />
      <path className="lit" style={vars({ '--n': 4 })} d="M138 194 h22 v26 h-22Z" fill="#ffd257" />
      <path d="M286 190 h22 v26 h-22Z" fill="#18308f" />
      <path className="lit" style={vars({ '--n': 5 })} d="M286 190 h22 v26 h-22Z" fill="#ffd257" />
      <path d="M138 234 h22 v26 h-22Z" fill="#18308f" />
      <path className="lit" style={vars({ '--n': 6 })} d="M138 234 h22 v26 h-22Z" fill="#ffd257" />
      <path d="M286 230 h22 v26 h-22Z" fill="#18308f" />
      <path className="lit" style={vars({ '--n': 7 })} d="M286 230 h22 v26 h-22Z" fill="#ffd257" />
      <Eye x={200} y={136} r={15} pupil={7} />
      <Eye x={248} y={134} r={15} pupil={7} />
      <path d="M206 164 q18 14 36 -1" fill="none" stroke="#1d1220" strokeWidth={6} strokeLinecap="round" />
      <path d="M178 196 L268 193 L270 290 L176 291Z" fill="#fff3e6" />
      <path d="M190 256 Q194 210 223 208 Q253 210 256 254" fill="none" stroke="#1d1220" strokeWidth={6} strokeLinecap="round" />
      <path d="M196 236 l8 4 M206 219 l5 7 M223 212 v9 M240 219 l-5 7 M250 236 l-8 4" stroke="#1d1220" strokeWidth={4} strokeLinecap="round" />
      <path className="needle" d="M223 254 V222" stroke="#ee3f2c" strokeWidth={7} strokeLinecap="round" />
      <circle cx={223} cy={255} r={8} fill="#1d1220" />
      <path d="M196 272 h54" stroke="#d9b8a6" strokeWidth={7} strokeLinecap="round" />
    </g>
  </svg>
);
