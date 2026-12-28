import { Eye, Figure } from '../critter';
import { vars } from '../vars';

export const Gift = () => (
  <svg viewBox="0 0 440 330" aria-hidden>
    <path d="M24 70 L120 18 L300 30 L416 96 L424 236 L330 306 L110 312 L14 230Z" fill="#7d2b45" />
    <path d="M60 284 L386 278 L378 300 L74 304Z" fill="#3a1026" />
    <g className="bits">
      <path d="M204 164 l18 -10 l16 16 l-14 18Z" fill="#ffb21a" style={vars({ '--x': '-120px', '--y': '-120px', '--r': '-200deg' })} />
      <path d="M206 160 l26 6 l-8 24 l-22 -8Z" fill="#ffd9e4" style={vars({ '--x': '-60px', '--y': '-170px', '--r': '-130deg' })} />
      <path d="M204 164 l18 -10 l16 16 l-14 18Z" fill="#2b50d8" style={vars({ '--x': '10px', '--y': '-185px', '--r': '-60deg' })} />
      <path d="M206 160 l26 6 l-8 24 l-22 -8Z" fill="#ee3f2c" style={vars({ '--x': '75px', '--y': '-165px', '--r': '10deg' })} />
      <path d="M204 164 l18 -10 l16 16 l-14 18Z" fill="#fff3e6" style={vars({ '--x': '130px', '--y': '-110px', '--r': '80deg' })} />
      <path d="M206 160 l26 6 l-8 24 l-22 -8Z" fill="#ffb9cf" style={vars({ '--x': '-150px', '--y': '-50px', '--r': '150deg' })} />
      <path d="M204 164 l18 -10 l16 16 l-14 18Z" fill="#1fa06a" style={vars({ '--x': '155px', '--y': '-45px', '--r': '220deg' })} />
    </g>
    <g className="peek">
      <g transform="translate(172 96) scale(.72)">
        <Figure i={0} bare />
      </g>
    </g>
    <g className="squash">
      <path d="M120 152 L326 146 L320 288 L128 290Z" fill="#0f6a48" transform="translate(9 6)" />
      <path d="M120 152 L326 146 L320 288 L128 290Z" fill="#1fa06a" />
      <path d="M205 149 L243 148 L241 289 L208 289Z" fill="#ffb21a" />
      <Eye x={174} y={206} r={15} pupil={7} plain />
      <Eye x={276} y={204} r={15} pupil={7} plain />
      <path d="M196 240 q28 24 58 -2" fill="none" stroke="#1d1220" strokeWidth={6} strokeLinecap="round" />
    </g>
    <g className="lid">
      <path d="M104 116 L340 108 L342 154 L108 160Z" fill="#0f6a48" transform="translate(8 6)" />
      <path d="M104 116 L340 108 L342 154 L108 160Z" fill="#28bd80" />
      <path d="M203 113 L245 111 L246 157 L204 158Z" fill="#ffb21a" />
      <path d="M222 112 Q150 96 152 62 Q176 40 224 106 Q262 36 296 58 Q300 94 226 112Z" fill="#ffb21a" />
      <path d="M206 102 L176 74 M242 100 L272 72" stroke="#c27a00" strokeWidth={6} strokeLinecap="round" />
    </g>
  </svg>
);
