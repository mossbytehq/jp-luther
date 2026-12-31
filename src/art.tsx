import type { ReactNode } from 'react'

/* Original illustrations. Every drawing lives in a 240 × 200 box so it can be
   used on a card or placed inside a larger plate. */

const C = {
  navy: '#16233f', royal: '#2a4a94', royalDark: '#1f3872', light: '#8fb4d6', white: '#fffdf8', shade: '#e8e0cd',
  gold: '#b8934f', goldLight: '#dcc48f', goldDark: '#8a6a2c', silver: '#c3c8cf', silverDark: '#7f8794',
  wood: '#74452b', woodDark: '#50301d', woodLight: '#96623f', black: '#23252d', blackLight: '#3b3e4a', red: '#7a2636', line: '#4b4a48',
}

/** Square and compasses, centred on 0,0, about 90 units tall. */
export function Emblem({ x = 0, y = 0, s = 1, compass = C.gold, square = C.royal, g = C.gold }: { x?: number; y?: number; s?: number; compass?: string; square?: string; g?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-40 2 0 42 40 2" fill="none" stroke={square} strokeWidth="10" />
      <path d="M-3-36-33 34l3 6 5-4L3-28zM3-36 33 34l-3 6-5-4L-3-28z" fill={compass} />
      <circle cy="-37" r="7" fill={compass} />
      <path d="M-2.500-50h5v8h-5z" fill={compass} />
      <text y="16" textAnchor="middle" fontFamily="'Libre Caslon Text', Georgia, serif" fontWeight="700" fontSize="28" fill={g}>G</text>
    </g>
  )
}

function Eye({ x, y, s = 1, c = C.gold }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={c} fill="none" strokeWidth="1.600">
      <path d="M-13 0Q0-11 13 0 0 9-13 0z" fill={C.white} />
      <circle r="4" fill={C.royal} stroke="none" />
      {[-60, -40, -20, 0, 20, 40, 60].map((a) => <path key={a} d="M0-11v-6" transform={`rotate(${a})`} />)}
    </g>
  )
}

const Tassel = ({ x, y, c }: { x: number; y: number; c: string }) => (
  <g transform={`translate(${x} ${y})`} fill={c}>
    <circle r="4.500" />
    <path d="M-4 3h8l3 21H-7z" />
    <path d="M-3 8-5 23M0 8v15M3 8l2 15" stroke="#fff" strokeOpacity=".28" />
  </g>
)

function Apron({ border, trim = border, children, eye = true }: { border: string; trim?: string; children?: ReactNode; eye?: boolean }) {
  return (
    <g>
      <path d="M50 44C26 50 20 78 25 112M190 44c24 6 30 34 25 68" fill="none" stroke={trim} strokeWidth="3" />
      <Tassel x={25} y={114} c={trim} />
      <Tassel x={215} y={114} c={trim} />
      <path d="M52 46h140v132H52z" fill="#16233f" opacity=".12" />
      <path d="M48 42h144v132H48z" fill={border} />
      <path d="M61 42h118v119H61z" fill={C.white} />
      <path d="M48 42h144l-72 64z" fill="#16233f" opacity=".14" transform="translate(0 3)" />
      <path d="M48 42h144l-72 64z" fill={border} />
      <path d="M78 50h84l-42 38z" fill={C.white} />
      {eye && <Eye x={120} y={67} s={0.72} />}
      {children}
    </g>
  )
}

/* Working-tool jewels, drawn hanging from y = 0 at x = 0 */
const Ring = ({ c }: { c: string }) => <circle cy="-5" r="5" fill="none" stroke={c} strokeWidth="2.500" />
const JSquare = ({ c, d }: { c: string; d: string }) => (
  <g><Ring c={d} /><path d="M0 0 46 46 34 58 0 24-34 58-46 46z" fill={c} stroke={d} strokeWidth="1.500" /><path d="M0 9 37 46M0 9-37 46" stroke={d} fill="none" /></g>
)
const JLevel = ({ c, d }: { c: string; d: string }) => (
  <g><Ring c={d} /><path d="M-7 0H7l5 34 20 12v10h-64V46l20-12z" fill={c} stroke={d} strokeWidth="1.500" /><path d="M0 8v30" stroke={d} strokeWidth="1.500" /><path d="M-4 36h8l-4 10z" fill={d} /></g>
)
const JPlumb = ({ c, d }: { c: string; d: string }) => (
  <g><Ring c={d} /><path d="M-9 0H9l3 8v44l-3 8H-9l-3-8V8z" fill={c} stroke={d} strokeWidth="1.500" /><path d="M0 8v34" stroke={d} strokeWidth="1.500" /><path d="M-4 40h8l-4 11z" fill={d} /></g>
)

const Shirt = ({ body, dark, children }: { body: string; dark: string; children?: ReactNode }) => (
  <g>
    <path d="M92 26 58 40 30 88l26 16 12-18v92h104V86l12 18 26-16-28-48-34-14c-8 12-48 12-56 0z" fill={body} />
    <path d="M68 86v92M172 86v92M56 104l12-18M184 104l-12-18" stroke={dark} strokeWidth="2" fill="none" />
    {children}
  </g>
)

const Coin = () => (
  <g>
    <ellipse cx="124" cy="106" rx="70" ry="70" fill="#16233f" opacity=".14" />
    <circle cx="120" cy="100" r="70" fill={C.gold} />
    <circle cx="120" cy="100" r="65" fill={C.navy} />
    <circle cx="120" cy="100" r="46" fill={C.white} stroke={C.gold} strokeWidth="3" />
    <g fill="none" stroke={C.goldLight} strokeWidth="2">
      {Array.from({ length: 24 }, (_, i) => <path key={i} d="M120 40v9" transform={`rotate(${i * 15} 120 100)`} />)}
    </g>
    <Emblem x={120} y={102} s={0.72} />
  </g>
)

export const ART = {
  apronOfficer: (
    <Apron border={C.royal}>
      <g transform="translate(120 116) scale(.62)"><path d="M0 0 46 46 34 58 0 24-34 58-46 46z" fill={C.royal} stroke={C.gold} strokeWidth="3" /></g>
    </Apron>
  ),
  apronDeluxe: (
    <Apron border={C.navy} trim={C.royalDark}>
      <g transform="translate(120 114) scale(.68)"><path d="M-7 0H7l5 34 20 12v10h-64V46l20-12z" fill={C.gold} stroke={C.navy} strokeWidth="3" /><path d="M0 8v32" stroke={C.navy} strokeWidth="3" /></g>
      <path d="M54.500 42v125.500h131V42" fill="none" stroke={C.gold} strokeWidth="1.500" />
    </Apron>
  ),
  apronPlain: (
    <Apron border={C.shade} trim="#d6cbb2" eye={false} />
  ),
  apronLight: (
    <Apron border={C.light}>
      <Emblem x={120} y={132} s={0.44} compass={C.navy} square={C.royal} g={C.navy} />
      <path d="M92 118q-8 26 24 36M148 118q8 26-24 36" fill="none" stroke={C.royal} strokeWidth="2.500" strokeDasharray="1 5" strokeLinecap="round" />
      <path d="M92 118q-8 26 24 36M148 118q8 26-24 36" fill="none" stroke={C.royal} />
    </Apron>
  ),
  case: (
    <g>
      <path d="M44 48h156v126H44z" fill="#16233f" opacity=".14" />
      <path d="M96 40V28q0-8 8-8h32q8 0 8 8v12" fill="none" stroke={C.black} strokeWidth="7" />
      <rect x="40" y="40" width="160" height="130" rx="5" fill={C.black} />
      <rect x="47" y="47" width="146" height="116" rx="2" fill="none" stroke={C.blackLight} strokeWidth="2" strokeDasharray="5 3" />
      <Emblem x={120} y={104} s={0.5} compass={C.gold} square={C.gold} g={C.gold} />
      <path d="M200 60v90" stroke={C.gold} strokeWidth="2" strokeDasharray="2 2" />
    </g>
  ),
  jewelSquare: (
    <g>
      <path d="M72 10 117 78M168 10l-45 68" stroke={C.royal} strokeWidth="13" />
      <g transform="translate(120 92) scale(1.350)"><JSquare c={C.silver} d={C.silverDark} /></g>
    </g>
  ),
  jewelSet: (
    <g>
      <path d="M20 32h200" stroke={C.royal} strokeWidth="9" />
      <g transform="translate(120 52) scale(.95)"><JSquare c={C.silver} d={C.silverDark} /></g>
      <g transform="translate(50 52) scale(.85)"><JLevel c={C.silver} d={C.silverDark} /></g>
      <g transform="translate(190 52) scale(.85)"><JPlumb c={C.silver} d={C.silverDark} /></g>
      <path d="M50 36v8M120 36v6M190 36v8" stroke={C.silverDark} strokeWidth="2" />
      <g transform="translate(70 128)" fill="none" stroke={C.silverDark} strokeWidth="5" strokeLinecap="round">
        <circle cx="0" cy="8" r="8" /><path d="M0 16v38M0 44h11M0 54h11" />
      </g>
      <g transform="translate(120 128)"><path d="M-26 4q14-6 26 2 12-8 26-2v40Q12 38 0 46q-12-8-26-2z" fill={C.silver} stroke={C.silverDark} strokeWidth="2" /><path d="M0 6v40" stroke={C.silverDark} strokeWidth="2" /></g>
      <g transform="translate(170 126)" stroke={C.silverDark} strokeWidth="3" fill={C.silver}><path d="M-16 50Q-10 14 14 2 14 28-16 50z" strokeWidth="2" /><path d="M16 50Q10 14-14 2" fill="none" /></g>
    </g>
  ),
  jewelPM: (
    <g>
      <path d="M78 8l38 42M162 8l-38 42" stroke={C.royal} strokeWidth="13" />
      <g fill={C.gold} stroke={C.goldDark} strokeWidth="1.500">
        <circle cx="120" cy="58" r="9" />
        <path d="M116 62 74 160l10 4 40-92zM124 62l42 98-10 4-40-92z" />
        <path d="M66 142q54 44 108 0l6 12q-60 48-120 0z" />
        <path d="M120 108 152 140l-8 8-24-24-24 24-8-8z" fill={C.goldLight} />
        <circle cx="120" cy="98" r="9" fill={C.goldLight} />
      </g>
      <g stroke={C.goldDark}>{[-24, -12, 0, 12, 24].map((a) => <path key={a} d="M120 176v-7" transform={`rotate(${a} 120 80)`} />)}</g>
    </g>
  ),
  collar: (
    <g>
      <path d="M74 14C34 70 56 124 120 168c64-44 86-98 46-154l-20 8c26 42 14 78-26 112-40-34-52-70-26-112z" fill="#16233f" opacity=".14" transform="translate(4 5)" />
      <path d="M74 14C34 70 56 124 120 168c64-44 86-98 46-154l-20 8c26 42 14 78-26 112-40-34-52-70-26-112z" fill={C.royalDark} />
      <path d="M79 18c-34 50-18 98 41 141 59-43 75-91 41-141" fill="none" stroke={C.royal} strokeWidth="2" />
      <circle cx="120" cy="174" r="6" fill="none" stroke={C.gold} strokeWidth="3" />
    </g>
  ),
  polo: (
    <Shirt body={C.royal} dark={C.royalDark}>
      <path d="M92 26q28 16 56 0l8 12-26 16-10-10-10 10-26-16z" fill={C.royalDark} />
      <path d="M113 46h14v40h-14z" fill={C.royalDark} />
      <circle cx="120" cy="60" r="2" fill={C.white} /><circle cx="120" cy="74" r="2" fill={C.white} />
      <Emblem x={149} y={84} s={0.25} square={C.goldLight} compass={C.goldLight} g={C.goldLight} />
    </Shirt>
  ),
  jacket: (
    <g>
      <path d="M94 24 60 38 30 150l24 10 20-64v82h92V96l20 64 24-10L180 38l-34-14z" fill={C.navy} />
      <path d="M94 24h52v18q-26 8-52 0z" fill="#22335a" />
      <path d="M120 24v154" stroke={C.silverDark} strokeWidth="2.500" strokeDasharray="3 2" />
      <path d="M74 96v82M166 96v82M86 138l14 24M154 138l-14 24" stroke="#33466f" strokeWidth="2" />
      <Emblem x={146} y={78} s={0.27} square={C.goldLight} compass={C.goldLight} g={C.goldLight} />
    </g>
  ),
  topHat: (
    <g>
      <ellipse cx="120" cy="160" rx="92" ry="15" fill="#16233f" opacity=".14" />
      <path d="M26 144q94 34 188 0 4 12-20 20-74 18-148 0-24-8-20-20z" fill={C.black} />
      <path d="M66 36q54-14 108 0l-8 114q-46 12-92 0z" fill={C.black} />
      <ellipse cx="120" cy="36" rx="54" ry="10" fill={C.blackLight} />
      <path d="M72 120q48 12 96 0l-2 27q-46 12-92 0z" fill="#11131a" />
      <path d="M82 48q4 40 6 70" stroke={C.blackLight} strokeWidth="5" fill="none" />
    </g>
  ),
  cap: (
    <g>
      <path d="M56 124Q52 44 122 42q66 2 66 82-66-14-132 0z" fill={C.navy} />
      <path d="M122 42q-26 24-24 78M122 42q30 26 28 79" stroke="#33466f" strokeWidth="2" fill="none" />
      <circle cx="122" cy="42" r="5" fill="#22335a" />
      <path d="M56 124q66-16 132 0 20 14 16 32-80-26-162-6-2-14 14-26z" fill="#22335a" />
      <path d="M50 143q76-16 148 6" stroke="#4a5d87" strokeDasharray="4 3" fill="none" />
      <Emblem x={122} y={90} s={0.42} square={C.goldLight} compass={C.goldLight} g={C.goldLight} />
    </g>
  ),
  tie: (
    <g>
      <path d="M108 12h26l6 20-14 16h-10l-14-16z" fill="#22335a" />
      <path d="M116 48h12l22 108-28 34-28-34z" fill={C.navy} />
      {[[121, 74], [113, 102], [131, 102], [121, 128], [107, 146], [137, 148], [121, 168]].map(([x, y]) => (
        <Emblem key={`${x}${y}`} x={x} y={y} s={0.13} square={C.goldLight} compass={C.goldLight} g="none" />
      ))}
    </g>
  ),
  altar: (
    <g>
      <path d="M26 176h188" stroke="#16233f" strokeOpacity=".16" strokeWidth="8" />
      <path d="M34 62h172v14H34zM42 76h16v98H42zM182 76h16v98h-16z" fill={C.wood} />
      <path d="M34 62h172v5H34z" fill={C.woodLight} />
      <path d="M58 58h124v98H58z" fill={C.royalDark} />
      <path d="M58 58h124v16H58z" fill={C.royal} />
      <path d="M58 156h124v10H58z" fill={C.gold} />
      <path d="M60 161h122" stroke={C.goldLight} strokeWidth="9" strokeDasharray="1.500 3" />
      <Emblem x={120} y={116} s={0.68} square={C.goldLight} compass={C.goldLight} g={C.goldLight} />
      <path d="M86 52q18-10 34 0 16-10 34 0v8H86z" fill={C.white} stroke={C.line} strokeWidth="1.500" />
      <path d="M120 52v8" stroke={C.line} />
    </g>
  ),
  gavel: (
    <g>
      <ellipse cx="120" cy="181" rx="60" ry="8" fill="#16233f" opacity=".14" />
      <path d="M74 158h92v20H74z" fill={C.woodDark} /><path d="M74 158h92v6H74z" fill={C.wood} />
      <path d="M96 114q24-12 48 0l8 32q-4 12-14 12h-36q-10 0-14-12z" fill={C.wood} />
      <path d="M94 124q26 8 52 0M90 144q30 9 60 0" stroke={C.woodDark} strokeWidth="2" fill="none" />
      <path d="M113 108q-10-44-5-86 12-10 24 0 5 42-5 86z" fill={C.wood} />
      <path d="M105 106h30v8h-30zM109 96h22v6h-22z" fill={C.woodLight} />
      <path d="M115 26q-3 36 2 66" stroke={C.woodLight} strokeWidth="4" fill="none" strokeLinecap="round" />
      <Emblem x={120} y={136} s={0.2} square={C.goldLight} compass={C.goldLight} g="none" />
    </g>
  ),
  candles: (
    <g>
      <ellipse cx="120" cy="178" rx="72" ry="8" fill="#16233f" opacity=".14" />
      {[[76, 58], [120, 34], [164, 58]].map(([x, y]) => (
        <g key={x}>
          <path d={`M${x - 11} ${y}h22v${168 - y}h-22z`} fill={C.white} stroke={C.shade} strokeWidth="2" />
          <path d={`M${x + 6} ${y + 4}v${160 - y}`} stroke={C.shade} strokeWidth="5" />
          <path d={`M${x} ${y}v-7`} stroke={C.line} strokeWidth="2" />
          <path d={`M${x} ${y - 26}q10 12 0 20-10-8 0-20z`} fill={C.goldLight} stroke={C.gold} />
          <path d={`M${x - 19} 166h38l-6 12h-26z`} fill={C.gold} />
        </g>
      ))}
    </g>
  ),
  flag: (
    <g>
      <path d="M36 14v176" stroke={C.wood} strokeWidth="6" /><circle cx="36" cy="12" r="7" fill={C.gold} />
      <path d="M40 30q44-14 84 0t88 0v104q-44 14-88 0t-84 0z" fill={C.royal} />
      <path d="M40 30l8-2v104l-8 2z" fill={C.white} />
      <Emblem x={126} y={84} s={0.88} square={C.white} compass={C.white} g={C.white} />
    </g>
  ),
  ballots: (
    <g>
      <ellipse cx="120" cy="160" rx="90" ry="13" fill="#16233f" opacity=".14" />
      {[[62, 142], [98, 144], [170, 144], [80, 114], [116, 112], [152, 114], [98, 84], [134, 84]].map(([x, y]) => (
        <g key={`${x}${y}`}><circle cx={x} cy={y} r="19" fill={C.white} stroke="#cfc5ae" strokeWidth="1.500" /><path d={`M${x - 11} ${y - 4}q2-8 10-9`} stroke="#fff" strokeWidth="4" fill="none" /><path d={`M${x - 8} ${y + 13}q14 4 21-10`} stroke={C.shade} strokeWidth="4" fill="none" /></g>
      ))}
      <path d="M118 130h30v30h-30z" fill={C.black} /><path d="M118 130l6-7h30l-6 7zM148 130l6-7v30l-6 7z" fill={C.blackLight} />
    </g>
  ),
  badge: (
    <g>
      <rect x="28" y="62" width="192" height="86" rx="4" fill="#16233f" opacity=".14" />
      <rect x="24" y="56" width="192" height="86" rx="4" fill={C.royalDark} />
      <rect x="29" y="61" width="182" height="76" rx="2" fill="none" stroke={C.goldLight} />
      <Emblem x={62} y={100} s={0.56} square={C.white} compass={C.white} g={C.white} />
      <g fill={C.white} textAnchor="middle" fontFamily="'Libre Franklin', sans-serif"><text x="148" y="93" fontSize="14" fontWeight="700">YOUR NAME</text><text x="148" y="112" fontSize="10">YOUR LODGE NO. 000</text><text x="148" y="126" fontSize="9">F. &amp; A. M.</text></g>
    </g>
  ),
  coin: <Coin />,
  moneyClip: (
    <g>
      <path d="M96 12h48v64H96z" fill={C.gold} /><path d="M102 18h36v52h-36z" fill={C.goldLight} />
      <path d="M92 72h56v12H92z" fill={C.goldDark} />
      <circle cx="120" cy="126" r="56" fill={C.gold} /><circle cx="120" cy="126" r="45" fill={C.navy} stroke={C.goldLight} strokeWidth="2" />
      <Emblem x={120} y={128} s={0.68} square={C.goldLight} compass={C.goldLight} g={C.goldLight} />
    </g>
  ),
  socks: (
    <g>
      <path d="M128 16h42v98q0 12 10 20l22 18q8 22-18 22-14 0-26-12l-22-22q-10-10-8-26z" fill={C.blackLight} />
      <path d="M72 22h44v98q0 12 10 20l20 16q10 24-18 24-14 0-26-12L78 146q-10-10-8-26z" fill={C.black} />
      <path d="M72 32h44M128 26h42" stroke="#5a5e6c" strokeWidth="2" />
      <Emblem x={94} y={66} s={0.34} square={C.goldLight} compass={C.goldLight} g="none" />
      <Emblem x={150} y={60} s={0.34} square={C.goldLight} compass={C.goldLight} g="none" />
    </g>
  ),
  plaque: (
    <g>
      <path d="M30 32h188v148H30z" fill="#16233f" opacity=".14" />
      <path d="M26 26h188v148H26z" fill={C.wood} /><path d="M32 32h176v136H32z" fill="none" stroke={C.woodLight} strokeWidth="2" />
      <path d="M40 52h158M40 104h156M40 150h160" stroke={C.woodDark} strokeOpacity=".5" />
      <circle cx="70" cy="100" r="28" fill={C.gold} /><circle cx="70" cy="100" r="22" fill={C.navy} />
      <Emblem x={70} y={101} s={0.36} square={C.goldLight} compass={C.goldLight} g={C.goldLight} />
      <path d="M112 48h86v104h-86z" fill={C.gold} /><path d="M115 51h80v98h-80z" fill={C.navy} />
      <g fill={C.goldLight} textAnchor="middle" fontFamily="'Libre Caslon Text', Georgia, serif"><text x="155" y="74" fontSize="8">Presented to</text><text x="155" y="94" fontSize="11.500" fontWeight="700">Your Name</text><text x="155" y="114" fontSize="8">with gratitude from</text><text x="155" y="130" fontSize="8">Your Lodge No. 000</text></g>
    </g>
  ),
  flap: (
    <g>
      <path d="M14 38h212L120 172z" fill="#16233f" opacity=".14" transform="translate(3 5)" />
      <path d="M14 38h212L120 172z" fill={C.royalDark} />
      <path d="M32 46h176l-88 111z" fill={C.royal} />
      <g fill={C.goldLight} textAnchor="middle" fontFamily="Playball, cursive"><text x="120" y="72" fontSize="17">2026</text><text x="120" y="93" fontSize="17">Your Name</text><text x="120" y="113" fontSize="13">Your Lodge</text></g>
    </g>
  ),
  sign: (
    <g>
      <path d="M112 128h16v66h-16zM112 20h16v32h-16z" fill={C.woodLight} />
      <rect x="18" y="50" width="204" height="78" rx="6" fill={C.royalDark} /><rect x="24" y="56" width="192" height="66" rx="3" fill="none" stroke={C.white} strokeWidth="2" />
      <g fill={C.white} textAnchor="middle" fontFamily="'Libre Franklin', sans-serif" fontWeight="600"><text x="120" y="84" fontSize="16">Your Lodge No. 000</text><text x="120" y="107" fontSize="13">Meeting nights &amp; time</text></g>
    </g>
  ),
} satisfies Record<string, ReactNode>

export type ArtName = keyof typeof ART

export const Art = ({ name, className }: { name: ArtName; className?: string }) => (
  <svg viewBox="0 0 240 200" className={className} aria-hidden="true">{ART[name]}</svg>
)

/** Hero plate: catalogue-style arrangement with numbered figures. */
export function HeroPlate({ className }: { className?: string }) {
  const place = (name: ArtName, x: number, y: number, s: number) => <g transform={`translate(${x} ${y}) scale(${s})`}>{ART[name]}</g>
  const fig = (n: number, x: number, y: number) => (
    <text x={x} y={y} fontFamily="'Libre Caslon Text', Georgia, serif" fontStyle="italic" fontSize="15" fill="#73561f" textAnchor="middle">Fig. {n}</text>
  )
  return (
    <svg viewBox="0 0 600 470" className={className} role="img" aria-label="Illustrated plate showing an officer apron, a Worshipful Master’s jewel, a top hat, an upright gavel and a challenge coin">
      {place('apronOfficer', 132, 44, 1.4)}
      {place('topHat', 8, 18, 0.72)}
      {place('jewelSquare', 432, 14, 0.7)}
      {place('gavel', 6, 214, 0.94)}
      {place('coin', 436, 262, 0.66)}
      {fig(1, 300, 326)}
      {fig(2, 516, 170)}
      {fig(3, 94, 162)}
      {fig(4, 119, 422)}
      {fig(5, 515, 398)}
      <path d="M212 372h176" stroke="#a98645" />
      <text x="300" y="396" textAnchor="middle" fontFamily="'Libre Caslon Text', Georgia, serif" fontSize="17" fill="#21134f">For officers of the lodge</text>
    </svg>
  )
}
