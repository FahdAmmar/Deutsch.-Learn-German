import type { ReactElement } from 'react'

/**
 * Scenes for everyday topics. Each one is drawn on a 200 × 160 board over the shared backdrop and is purely
 * decorative: nothing in a scene carries information the page does not also say in words.
 */

const Sparkle = ({ x, y, size = 6 }: { x: number; y: number; size?: number }) => (
  <path className="k-gold ln" d={`M${x} ${y - size}l${size * 0.35} ${size * 0.65} ${size * 0.65} ${size * 0.35}-${size * 0.65} ${size * 0.35}-${size * 0.35} ${size * 0.65}-${size * 0.35}-${size * 0.65}-${size * 0.65}-${size * 0.35} ${size * 0.65}-${size * 0.35}Z`} />
)

export function Greeting(): ReactElement {
  return (
    <>
      <path className="k-paper ln" d="M30 72h66a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10H64l-16 14v-14H30a10 10 0 0 1-10-10V82a10 10 0 0 1 10-10Z" />
      <text className="tx" x="63" y="102" fontSize="17">Hallo</text>
      <path className="k-main ln" d="M112 30h58a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10h-12v14l-16-14h-30a10 10 0 0 1-10-10V40a10 10 0 0 1 10-10Z" />
      <text className="tx tx-paper" x="141" y="60" fontSize="12">Guten Tag</text>
      <Sparkle x={168} y={112} size={10} />
      <Sparkle x={26} y={42} size={7} />
    </>
  )
}

export function Family(): ReactElement {
  return (
    <>
      <path className="ln no bl" d="M24 126h152" />
      <path className="k-main ln" d="M38 124c0-22 8-38 20-38s20 16 20 38Z" />
      <circle className="k-paper ln" cx="58" cy="66" r="13" />
      <path className="k-ink" d="M45 64c0-10 8-16 14-16 8 0 13 6 12 16-5-5-14-7-26 0Z" />
      <path className="k-coral ln" d="M102 124c0-24 8-40 20-40s20 16 20 40Z" />
      <circle className="k-paper ln" cx="122" cy="62" r="13" />
      <path className="k-ink" d="M109 60c2-10 8-14 14-14 7 0 12 5 12 14-6-6-16-8-26 0Z" />
      <path className="k-gold ln" d="M79 124c0-14 5-24 12-24s12 10 12 24Z" />
      <circle className="k-paper ln" cx="91" cy="88" r="9" />
      <path className="k-rose ln" d="M91 52c-6-10-20-2-12 8l12 12 12-12c8-10-6-18-12-8Z" transform="translate(0 -12) scale(1)" />
      <Sparkle x={160} y={50} size={8} />
    </>
  )
}

export function Home(): ReactElement {
  return (
    <>
      <rect className="k-gold ln" x="120" y="42" width="12" height="26" rx="2" />
      <rect className="k-paper ln" x="54" y="78" width="92" height="56" rx="4" />
      <path className="k-coral ln" d="M44 82 100 34l56 48Z" />
      <rect className="k-main ln" x="88" y="100" width="24" height="34" rx="3" />
      <circle className="k-ink" cx="106" cy="118" r="2.2" />
      <rect className="k-sky ln" x="62" y="92" width="20" height="20" rx="3" />
      <rect className="k-sky ln" x="118" y="92" width="20" height="20" rx="3" />
      <path className="ln no" d="M72 92v20M62 102h20M128 92v20M118 102h20" />
      <rect className="k-gold ln" x="170" y="108" width="6" height="26" rx="2" />
      <circle className="k-leaf ln" cx="173" cy="98" r="16" />
      <path className="ln no bl" d="M26 134h156" />
    </>
  )
}

export function Health(): ReactElement {
  return (
    <>
      <path className="ln no bl" d="M80 58v-8a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v8" />
      <rect className="k-paper ln" x="52" y="56" width="96" height="70" rx="12" />
      <path className="k-coral ln" d="M92 69h16v14h14v16h-14v14H92V99H78V83h14Z" />
      <path className="k-rose ln" d="M158 64c-14-10-22-18-22-27a10 10 0 0 1 22-3 10 10 0 0 1 22 3c0 9-8 17-22 27Z" transform="translate(-2 -10) scale(.85)" />
      <Sparkle x={38} y={44} size={8} />
    </>
  )
}

export function Shopping(): ReactElement {
  return (
    <>
      <path className="ln no bl" d="M82 64v-8a18 18 0 0 1 36 0v8" />
      <path className="k-main ln" d="M56 62h88l8 74H48Z" />
      <rect className="k-paper ln" x="80" y="88" width="40" height="30" rx="6" />
      <text className="tx" x="100" y="111" fontSize="20">€</text>
      <circle className="k-gold ln" cx="164" cy="122" r="13" />
      <text className="tx" x="164" y="128" fontSize="15">€</text>
      <circle className="k-gold ln" cx="36" cy="112" r="9" />
      <Sparkle x={168} y={52} size={9} />
    </>
  )
}

export function Food(): ReactElement {
  return (
    <>
      <path className="ln no bl" d="M80 76c-6-8 6-12 0-22M100 72c-6-8 6-12 0-24M120 76c-6-8 6-12 0-22" />
      <path className="k-coral ln" d="M44 92h112c0 28-24 48-56 48S44 120 44 92Z" />
      <ellipse className="k-gold ln" cx="100" cy="92" rx="56" ry="8" />
      <circle className="k-rose ln" cx="166" cy="120" r="14" />
      <path className="k-leaf ln" d="M166 106c0-8 6-10 10-10 0 6-4 10-10 10Z" />
    </>
  )
}

export function Weather(): ReactElement {
  return (
    <>
      <path className="ln no bl" d="M80 28v8M80 88v8M48 62h8M104 62h8M57 39l6 6M97 79l6 6M97 45l6-6M57 85l6-6" />
      <circle className="k-gold ln" cx="80" cy="62" r="20" />
      <path className="ln no st-sky" d="M84 130l-4 10M104 130l-4 10M124 130l-4 10" />
      <path className="k-paper ln" d="M78 124a16 16 0 0 1-2-32 24 24 0 0 1 46-6 18 18 0 0 1 12 38Z" />
    </>
  )
}

export function Travel(): ReactElement {
  return (
    <>
      <path className="ln no bl" d="M24 134h152" />
      <rect className="k-main ln" x="34" y="62" width="132" height="52" rx="18" />
      <rect className="k-sky ln" x="48" y="74" width="26" height="20" rx="4" />
      <rect className="k-sky ln" x="82" y="74" width="26" height="20" rx="4" />
      <rect className="k-sky ln" x="116" y="74" width="26" height="20" rx="4" />
      <path className="k-gold ln" d="M34 100h132v6H34Z" />
      <circle className="k-ink" cx="66" cy="122" r="8" />
      <circle className="k-ink" cx="134" cy="122" r="8" />
      <circle className="k-gold ln" cx="158" cy="90" r="5" />
      <path className="k-paper ln" d="M30 40h26a8 8 0 0 1 0 16H44a6 6 0 0 1-14-16Z" />
    </>
  )
}

export function Directions(): ReactElement {
  return (
    <>
      <path className="ln no bl" strokeDasharray="2 7" d="M22 144c30-18 60 6 90-10s50-12 66-24" />
      <ellipse className="k-main" cx="92" cy="124" rx="26" ry="6" />
      <path className="k-coral ln" d="M92 24c-20 0-34 14-34 32 0 24 34 52 34 52s34-28 34-52c0-18-14-32-34-32Z" />
      <circle className="k-paper ln" cx="92" cy="56" r="12" />
      <rect className="k-gold ln" x="158" y="60" width="6" height="62" rx="2" />
      <path className="k-sky ln" d="M162 66h-32l-8 8 8 8h32Z" />
      <path className="k-paper ln" d="M162 90h26l8 8-8 8h-26Z" />
    </>
  )
}

export function Clothes(): ReactElement {
  return (
    <>
      <path className="k-main ln" d="M76 40 56 52 40 82l22 10 8-12v54h60V80l8 12 22-10-16-30-20-12c-4 10-12 16-24 16s-20-6-24-16Z" />
      <path className="k-gold" d="M70 104h60v10H70Z" />
      <path className="ln no" d="M76 40c4 10 12 16 24 16s20-6 24-16" />
      <Sparkle x={166} y={40} size={9} />
      <Sparkle x={30} y={116} size={7} />
    </>
  )
}

export function Hobby(): ReactElement {
  return (
    <>
      <circle className="k-paper ln" cx="86" cy="84" r="34" />
      <path className="k-ink" d="M86 66l-14 10 5 16h18l5-16Z" />
      <path className="ln no" d="M86 66V52M72 76l-12-4M77 92l-8 12M95 92l9 12M100 76l12-4" />
      <ellipse className="k-violet ln" cx="148" cy="106" rx="10" ry="8" />
      <path className="ln no bl" d="M157 104V54" />
      <path className="k-violet ln" d="M157 54c10 2 16 8 16 18-6-6-10-8-16-8Z" />
    </>
  )
}

export function Time(): ReactElement {
  return (
    <>
      <circle className="k-coral ln" cx="56" cy="48" r="9" />
      <circle className="k-coral ln" cx="112" cy="48" r="9" />
      <circle className="k-paper ln" cx="84" cy="82" r="38" />
      <path className="ln no" d="M84 48v6M84 110v6M50 82h6M112 82h6M84 82V62M84 82l16 9" />
      <circle className="k-ink" cx="84" cy="82" r="3.5" />
      <path className="ln no" d="M142 64v10M168 64v10" />
      <rect className="k-paper ln" x="130" y="70" width="50" height="58" rx="8" />
      <path className="k-main ln" d="M130 78a8 8 0 0 1 8-8h34a8 8 0 0 1 8 8v8h-50Z" />
      <path className="k-ink" d="M140 98h6v6h-6zM155 98h6v6h-6zM170 98h6v6h-6zM140 112h6v6h-6zM155 112h6v6h-6z" />
    </>
  )
}

export function Numbers(): ReactElement {
  return (
    <>
      <rect className="k-main ln" x="28" y="88" width="46" height="46" rx="10" />
      <text className="tx tx-paper" x="51" y="122" fontSize="30">1</text>
      <rect className="k-gold ln" x="77" y="66" width="46" height="46" rx="10" />
      <text className="tx" x="100" y="100" fontSize="30">2</text>
      <rect className="k-coral ln" x="126" y="44" width="46" height="46" rx="10" />
      <text className="tx" x="149" y="78" fontSize="30">3</text>
      <Sparkle x={40} y={56} size={8} />
    </>
  )
}

export function Phone(): ReactElement {
  return (
    <>
      <path className="ln no bl" d="M54 72c-6 6-6 14 0 20M44 64c-10 12-10 28 0 40" />
      <rect className="k-paper ln" x="70" y="26" width="60" height="112" rx="12" />
      <rect className="k-main ln" x="77" y="40" width="46" height="86" rx="6" />
      <path className="ln no" d="M92 33h16" />
      <rect className="k-paper ln" x="83" y="52" width="30" height="16" rx="6" />
      <rect className="k-gold ln" x="87" y="76" width="30" height="16" rx="6" />
      <rect className="k-paper ln" x="83" y="100" width="22" height="14" rx="6" />
      <circle className="k-coral ln" cx="142" cy="44" r="14" />
      <text className="tx" x="142" y="50" fontSize="16">1</text>
    </>
  )
}

export function Work(): ReactElement {
  return (
    <>
      <rect className="k-paper ln" x="112" y="30" width="40" height="50" rx="5" transform="rotate(8 132 55)" />
      <path className="ln no" d="M120 46h24M120 56h24M120 66h16" transform="rotate(8 132 55)" />
      <path className="ln no bl" d="M82 68V58a8 8 0 0 1 8-8h20a8 8 0 0 1 8 8v10" />
      <rect className="k-gold ln" x="48" y="66" width="104" height="68" rx="10" />
      <path className="ln no" d="M48 98h104" />
      <rect className="k-paper ln" x="92" y="92" width="16" height="14" rx="3" />
    </>
  )
}

export function City(): ReactElement {
  return (
    <>
      <rect className="k-sky ln" x="38" y="70" width="36" height="66" />
      <rect className="k-main ln" x="80" y="42" width="42" height="94" />
      <rect className="k-coral ln" x="128" y="78" width="34" height="58" />
      <path className="k-paper" d="M46 80h8v8h-8zM60 80h8v8h-8zM46 96h8v8h-8zM60 96h8v8h-8zM90 54h8v8h-8zM104 54h8v8h-8zM90 70h8v8h-8zM104 70h8v8h-8zM90 86h8v8h-8zM104 86h8v8h-8zM136 88h8v8h-8zM148 88h8v8h-8z" />
      <path className="ln no bl" d="M26 136h150" />
      <circle className="k-gold ln" cx="164" cy="38" r="9" />
      <path className="ln no bl" d="M173 38h14M182 38v7" />
    </>
  )
}

export function Party(): ReactElement {
  return (
    <>
      <path className="ln no bl" d="M150 72c0 14-10 20-6 38M46 73c0 14 8 20 4 40" />
      <circle className="k-violet ln" cx="150" cy="56" r="16" />
      <circle className="k-sky ln" cx="46" cy="60" r="13" />
      <rect className="k-coral ln" x="66" y="88" width="68" height="48" rx="6" />
      <rect className="k-gold ln" x="60" y="74" width="80" height="16" rx="5" />
      <path className="k-paper ln" d="M94 74h12v62H94Z" />
      <ellipse className="k-paper ln" cx="88" cy="68" rx="11" ry="7" transform="rotate(-20 88 68)" />
      <ellipse className="k-paper ln" cx="112" cy="68" rx="11" ry="7" transform="rotate(20 112 68)" />
      <circle className="k-leaf" cx="30" cy="102" r="4" />
      <circle className="k-rose" cx="172" cy="104" r="4" />
      <rect className="k-gold" x="176" y="84" width="8" height="4" transform="rotate(30 180 86)" />
      <rect className="k-sky" x="22" y="130" width="8" height="4" transform="rotate(-20 26 132)" />
    </>
  )
}
