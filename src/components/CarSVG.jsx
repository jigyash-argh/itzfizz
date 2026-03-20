const C = {
  gold:  '#c9a76b',
  gold2: '#e8d5aa',
  body:  '#1c1b19',
  hi:    '#2e2c28',
  glass: '#0c111c',
}

const WHEELS = [
  { cx: 88,  cy: 285 },
  { cx: 312, cy: 285 },
  { cx: 88,  cy: 545 },
  { cx: 312, cy: 545 },
]

function Wheel({ cx, cy }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx="26" ry="40" fill="#0d0d0b" stroke="#2a2820" strokeWidth="1.5"/>
      <ellipse cx={cx} cy={cy} rx="19" ry="30" fill="#0a0908" stroke="rgba(201,167,107,.3)" strokeWidth=".7"/>
      <ellipse cx={cx} cy={cy} rx="10" ry="16" fill="#131210"/>
      <line x1={cx}    y1={cy-30} x2={cx}    y2={cy+30} stroke="#282520" strokeWidth="1.1"/>
      <line x1={cx-22} y1={cy-14} x2={cx+22} y2={cy+14} stroke="#282520" strokeWidth="1.1"/>
      <line x1={cx-22} y1={cy+14} x2={cx+22} y2={cy-14} stroke="#282520" strokeWidth="1.1"/>
      <circle cx={cx} cy={cy} r="4" fill="#1a1816"/>
    </g>
  )
}

export default function CarSVG() {
  return (
    <svg viewBox="0 0 400 820" xmlns="http://www.w3.org/2000/svg" fill="none"
         style={{ width: '100%', height: '100%', display: 'block' }}>

      {/* Ground shadows */}
      <ellipse cx="200" cy="420" rx="148" ry="345" fill="rgba(0,0,0,.55)"/>
      <ellipse cx="200" cy="420" rx="110" ry="300" fill="rgba(0,0,0,.4)"/>

      {/* ── Body ── */}
      <path d="M85 215 Q82 95 200 68 Q318 95 315 215 L325 595 Q315 735 200 758 Q85 735 75 595 Z"
        fill={C.body} stroke={C.hi} strokeWidth="1.2"/>
      <path d="M110 220 Q108 110 200 90 Q292 110 290 220 L296 570 Q287 700 200 722 Q113 700 104 570 Z"
        fill={C.hi} stroke="#38352e" strokeWidth=".6"/>

      {/* Hood */}
      <path d="M145 170 L200 92 L255 170 L248 230 L200 248 L152 230 Z"
        fill="#1a1917" stroke={C.hi} strokeWidth=".5"/>
      <line x1="200" y1="92" x2="200" y2="248" stroke="#121110" strokeWidth=".8"/>
      <path d="M152 185 L148 230" stroke="#252320" strokeWidth=".7"/>
      <path d="M248 185 L252 230" stroke="#252320" strokeWidth=".7"/>

      {/* Front bumper */}
      <path d="M108 172 Q200 148 292 172 L295 205 Q200 185 105 205 Z"
        fill="#131210" stroke="#1e1c18" strokeWidth=".5"/>

      {/* Air intakes */}
      <rect x="128" y="155" width="46" height="9" rx="2.5" fill="#0a0a08" stroke="rgba(201,167,107,.55)" strokeWidth=".8"/>
      <rect x="226" y="155" width="46" height="9" rx="2.5" fill="#0a0a08" stroke="rgba(201,167,107,.55)" strokeWidth=".8"/>
      {[137,146,155,235,244,253].map(x => (
        <line key={x} x1={x} y1="156" x2={x} y2="163" stroke="#1a1916" strokeWidth=".6"/>
      ))}

      {/* Headlights + glow */}
      <path d="M104 183 L150 170" stroke={C.gold}  strokeWidth="1.8" strokeLinecap="round" opacity=".9"/>
      <path d="M296 183 L250 170" stroke={C.gold}  strokeWidth="1.8" strokeLinecap="round" opacity=".9"/>
      <path d="M104 183 L150 170" stroke={C.gold2} strokeWidth="4"   strokeLinecap="round" opacity=".15"/>
      <path d="M296 183 L250 170" stroke={C.gold2} strokeWidth="4"   strokeLinecap="round" opacity=".15"/>

      {/* Windshield front */}
      <path d="M138 238 Q138 155 200 145 Q262 155 262 238 L258 325 Q200 345 142 325 Z"
        fill={C.glass} stroke="#1e2635" strokeWidth=".8"/>
      <path d="M148 245 Q180 235 210 242" stroke="rgba(255,255,255,.06)" strokeWidth="1.8" fill="none"/>
      <path d="M155 265 Q185 257 215 263" stroke="rgba(255,255,255,.04)" strokeWidth="1.2" fill="none"/>

      {/* Roof */}
      <path d="M142 325 L258 325 L258 490 L142 490 Z" fill="#161512" stroke="#252320" strokeWidth=".5"/>
      <line x1="200" y1="325" x2="200" y2="490" stroke="#111010" strokeWidth=".6"/>
      <path d="M155 335 Q200 328 245 335 L244 480 Q200 487 156 480 Z" fill="#0e1220" opacity=".5"/>
      <path d="M165 340 Q195 333 220 338" stroke="rgba(255,255,255,.05)" strokeWidth="1.5" fill="none"/>

      {/* Rear windshield */}
      <path d="M142 490 L258 490 L253 575 Q200 595 147 575 Z"
        fill={C.glass} stroke="#1e2635" strokeWidth=".8"/>
      <path d="M152 496 Q185 490 220 495" stroke="rgba(255,255,255,.04)" strokeWidth="1.2" fill="none"/>

      {/* Trunk */}
      <path d="M147 575 L253 575 L248 650 Q200 668 152 650 Z" fill="#191815" stroke={C.hi} strokeWidth=".5"/>
      <line x1="200" y1="575" x2="200" y2="650" stroke="#111010" strokeWidth=".6"/>

      {/* Rear bumper */}
      <path d="M108 645 Q200 668 292 645 L295 680 Q200 705 105 680 Z"
        fill="#131210" stroke="#1e1c18" strokeWidth=".5"/>

      {/* Taillights + glow */}
      <path d="M108 650 L155 663" stroke={C.gold}  strokeWidth="1.8" strokeLinecap="round" opacity=".85"/>
      <path d="M292 650 L245 663" stroke={C.gold}  strokeWidth="1.8" strokeLinecap="round" opacity=".85"/>
      <path d="M108 650 L155 663" stroke={C.gold2} strokeWidth="4"   strokeLinecap="round" opacity=".12"/>
      <path d="M292 650 L245 663" stroke={C.gold2} strokeWidth="4"   strokeLinecap="round" opacity=".12"/>

      {/* Side vents */}
      <path d="M83 350 L78 350 L76 390 L83 390" fill="none" stroke={C.hi} strokeWidth=".8"/>
      <path d="M317 350 L322 350 L324 390 L317 390" fill="none" stroke={C.hi} strokeWidth=".8"/>
      {[360,370,380].map(y => (
        <g key={y}>
          <line x1="78"  y1={y} x2="83"  y2={y} stroke="#252320" strokeWidth=".5"/>
          <line x1="317" y1={y} x2="322" y2={y} stroke="#252320" strokeWidth=".5"/>
        </g>
      ))}

      {/* Door seams */}
      <path d="M86 330 L86 490"  stroke="#1a1816" strokeWidth=".8" strokeDasharray="3,4"/>
      <path d="M314 330 L314 490" stroke="#1a1816" strokeWidth=".8" strokeDasharray="3,4"/>

      {/* Character line */}
      <path d="M106 410 Q200 405 294 410" stroke="rgba(201,167,107,.18)" strokeWidth=".8" fill="none"/>

      {/* Mirrors */}
      <path d="M68 277 L80 268 L80 310 L68 305 Z" fill={C.hi} stroke={C.hi} strokeWidth=".8"/>
      <path d="M332 277 L320 268 L320 310 L332 305 Z" fill={C.hi} stroke={C.hi} strokeWidth=".8"/>
      <circle cx="74"  cy="290" r="2" fill="#0a0a08" stroke="rgba(201,167,107,.3)" strokeWidth=".5"/>
      <circle cx="326" cy="290" r="2" fill="#0a0a08" stroke="rgba(201,167,107,.3)" strokeWidth=".5"/>

      {/* Wheels */}
      {WHEELS.map(w => <Wheel key={`${w.cx}-${w.cy}`} {...w}/>)}

      {/* Exhaust */}
      <ellipse cx="165" cy="765" rx="13" ry="9" fill="#0a0908" stroke="rgba(201,167,107,.5)" strokeWidth=".8"/>
      <ellipse cx="235" cy="765" rx="13" ry="9" fill="#0a0908" stroke="rgba(201,167,107,.5)" strokeWidth=".8"/>
      <ellipse cx="165" cy="765" rx="8" ry="5" fill="rgba(201,167,107,.08)"/>
      <ellipse cx="235" cy="765" rx="8" ry="5" fill="rgba(201,167,107,.08)"/>

      {/* Badge */}
      <circle cx="200" cy="410" r="9" fill="#0a0908" stroke="rgba(201,167,107,.5)" strokeWidth=".8"/>
      <circle cx="200" cy="410" r="5" fill="rgba(201,167,107,.15)"/>
    </svg>
  )
}
