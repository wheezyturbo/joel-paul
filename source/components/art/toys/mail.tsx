export const Mail = () => (
  <svg viewBox="0 0 440 330" aria-hidden>
    <path d="M30 60 L190 16 L400 44 L426 180 L396 292 L200 316 L40 280 L12 170Z" fill="#93324d" />
    <g className="note">
      <path d="M112 118 L322 112 L326 262 L116 266Z" fill="#fff" />
      <path d="M140 146 h150 M140 170 h120 M140 194 h140" stroke="#d58aa4" strokeWidth={7} strokeLinecap="round" />
    </g>
    <g className="squash">
      <path d="M92 134 L346 128 L350 282 L96 288Z" fill="#b57a68" transform="translate(8 6)" />
      <path d="M92 134 L346 128 L350 282 L96 288Z" fill="#fff3e6" />
      <path d="M96 288 L200 200 M350 282 L240 198" stroke="#e2bfae" strokeWidth={6} />
      <path className="flap" d="M92 134 L346 128 L222 222Z" fill="#ffd9c4" />
      <g className="eye" style={{ transformOrigin: '142px 246px' }}>
        <circle cx={142} cy={246} r={14} fill="#fff" stroke="#e2bfae" strokeWidth={3} />
        <circle className="pupil" cx={142} cy={246} r={6.5} fill="#1d1220" />
      </g>
      <g className="eye" style={{ transformOrigin: '302px 243px' }}>
        <circle cx={302} cy={243} r={14} fill="#fff" stroke="#e2bfae" strokeWidth={3} />
        <circle className="pupil" cx={302} cy={243} r={6.5} fill="#1d1220" />
      </g>
    </g>
    <g className="string" stroke="#ee3f2c" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M94 206 Q160 214 221 208 Q290 202 349 206 M221 130 Q216 170 221 208 Q226 250 222 286" strokeWidth={10} />
      <g className="bow">
        <path d="M221 208 Q160 150 146 178 Q138 214 221 208 Q296 214 298 178 Q286 148 221 208 M221 208 Q196 236 186 262 M221 208 Q250 236 264 258" strokeWidth={11} />
        <path d="M210 198 h22 v20 h-22Z" fill="#ee3f2c" strokeWidth={7} />
      </g>
    </g>
  </svg>
);
