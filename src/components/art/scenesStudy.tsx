import type { ReactElement } from 'react'

/** Scenes for the study side of the app: grammar, reading, listening, writing, progress and the owl. */

export function Grammar(): ReactElement {
  return (
    <>
      <rect className="k-sky ln" x="32" y="92" width="58" height="38" rx="9" />
      <text className="tx" x="61" y="118" fontSize="19">der</text>
      <rect className="k-rose ln" x="94" y="92" width="58" height="38" rx="9" />
      <text className="tx" x="123" y="118" fontSize="19">die</text>
      <rect className="k-coral ln" x="62" y="50" width="58" height="38" rx="9" />
      <text className="tx" x="91" y="76" fontSize="19">das</text>
      <circle className="k-gold ln" cx="160" cy="56" r="11" />
      <text className="tx" x="160" y="62" fontSize="16">?</text>
    </>
  )
}

export function Puzzle(): ReactElement {
  return (
    <>
      <rect className="k-main ln" x="26" y="40" width="64" height="32" rx="16" />
      <text className="tx tx-paper" x="58" y="62" fontSize="15">Ich</text>
      <rect className="k-gold ln" x="66" y="78" width="72" height="32" rx="16" />
      <text className="tx" x="102" y="100" fontSize="15">lerne</text>
      <rect className="k-coral ln" x="104" y="116" width="82" height="32" rx="16" />
      <text className="tx" x="145" y="138" fontSize="15">Deutsch</text>
      <path className="ln no" d="M92 56h24M130 94h18" />
    </>
  )
}

export function Reading(): ReactElement {
  return (
    <>
      <path className="k-main ln" d="M30 54v70c24-8 48-8 70 2 22-10 46-10 70-2V54Z" />
      <path className="k-paper ln" d="M100 54C84 44 62 44 40 52v66c22-8 44-8 60 2Z" />
      <path className="k-paper ln" d="M100 54c16-10 38-10 60-2v66c-22-8-44-8-60 2Z" />
      <path className="ln no" d="M54 68c12-3 24-3 34 0M54 82c12-3 24-3 34 0M54 96c12-3 24-3 34 0M112 68c10-3 22-3 34 0M112 82c10-3 22-3 34 0M112 96c10-3 16-3 22 0" />
      <path className="k-coral ln" d="M128 52v26l6-5 6 5V52" />
    </>
  )
}

export function Listen(): ReactElement {
  return (
    <>
      <path className="k-coral ln" d="M44 100V86a56 56 0 0 1 112 0v14h-12V86a44 44 0 0 0-88 0v14Z" />
      <rect className="k-main ln" x="34" y="92" width="30" height="46" rx="13" />
      <rect className="k-main ln" x="136" y="92" width="30" height="46" rx="13" />
      <path className="ln no bl" d="M90 74c5 5 5 12 0 17M104 68c9 9 9 24 0 33M118 74c5 5 5 12 0 17" />
    </>
  )
}

export function Write(): ReactElement {
  return (
    <>
      <rect className="k-paper ln" x="44" y="30" width="80" height="102" rx="8" />
      <path className="ln no" d="M60 54h48M60 70h48M60 86h28" />
      <path className="ln no st-leaf" d="M62 108l9 9 18-20" />
      <g transform="rotate(32 150 92)">
        <rect className="k-gold ln" x="141" y="42" width="18" height="70" rx="3" />
        <path className="k-paper ln" d="M141 112h18l-9 22Z" />
        <path className="k-ink" d="M146.5 125h7l-3.5 9Z" />
        <rect className="k-rose ln" x="141" y="34" width="18" height="11" rx="3" />
      </g>
    </>
  )
}

export function Trophy(): ReactElement {
  return (
    <>
      <path className="ln no bl" d="M68 52H52v8a20 20 0 0 0 20 20M132 52h16v8a20 20 0 0 1-20 20" />
      <path className="k-gold ln" d="M68 40h64v32a32 32 0 0 1-64 0Z" />
      <rect className="k-gold ln" x="93" y="104" width="14" height="16" />
      <rect className="k-main ln" x="74" y="120" width="52" height="14" rx="5" />
      <path className="k-paper ln" d="M100 50l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1Z" transform="translate(0 -2)" />
      <circle className="k-rose" cx="40" cy="42" r="4" />
      <circle className="k-sky" cx="164" cy="38" r="4" />
      <rect className="k-leaf" x="168" y="96" width="9" height="4" transform="rotate(25 172 98)" />
      <rect className="k-violet" x="26" y="100" width="9" height="4" transform="rotate(-25 30 102)" />
    </>
  )
}

export function Owl(): ReactElement {
  return (
    <>
      <path className="k-main ln" d="M62 38l8 22 14-10Z" />
      <path className="k-main ln" d="M138 38l-8 22-14-10Z" />
      <ellipse className="k-main ln" cx="100" cy="92" rx="44" ry="48" />
      <ellipse className="k-paper ln" cx="100" cy="110" rx="28" ry="28" />
      <path className="ln no" d="M88 104l4 4 4-4M100 112l4 4 4-4M92 120l4 4 4-4M108 104l4 4 4-4" />
      <circle className="k-paper ln" cx="82" cy="72" r="16" />
      <circle className="k-paper ln" cx="118" cy="72" r="16" />
      <circle className="k-ink" cx="84" cy="74" r="7" />
      <circle className="k-ink" cx="116" cy="74" r="7" />
      <circle className="k-paper" cx="86" cy="71" r="2.4" />
      <circle className="k-paper" cx="118" cy="71" r="2.4" />
      <path className="k-gold ln" d="M94 82h12l-6 12Z" />
      <path className="k-violet ln" d="M52 96c-10 12-8 32 4 40 4-14 6-28-4-40Z" />
      <path className="k-violet ln" d="M148 96c10 12 8 32-4 40-4-14-6-28 4-40Z" />
      <path className="k-gold ln" d="M86 140l-5 9h20ZM114 140l5 9h-20Z" />
      <path className="k-ink ln" d="M100 26l34 12-34 12-34-12Z" />
      <path className="ln no" d="M134 38v14" />
      <circle className="k-gold ln" cx="134" cy="54" r="4" />
    </>
  )
}

export function Question(): ReactElement {
  return (
    <>
      <path className="k-main ln" d="M52 30h96a14 14 0 0 1 14 14v52a14 14 0 0 1-14 14h-40l-22 20v-20H52a14 14 0 0 1-14-14V44a14 14 0 0 1 14-14Z" />
      <text className="tx tx-paper" x="100" y="94" fontSize="62">?</text>
      <circle className="k-gold ln" cx="172" cy="34" r="9" />
      <circle className="k-coral ln" cx="28" cy="132" r="7" />
    </>
  )
}

export function Idea(): ReactElement {
  return (
    <>
      <path className="ln no bl" d="M100 22v8M58 40l6 6M142 40l-6 6M44 80h8M148 80h8" />
      <circle className="k-gold ln" cx="100" cy="76" r="32" />
      <path className="ln no" d="M90 80l10 12 10-12M100 92v14" />
      <rect className="k-paper ln" x="86" y="104" width="28" height="22" rx="5" />
      <path className="ln no" d="M88 114h24" />
      <rect className="k-main ln" x="90" y="126" width="20" height="10" rx="4" />
    </>
  )
}

export function Speak(): ReactElement {
  return (
    <>
      <path className="ln no bl" d="M62 82a38 38 0 0 0 76 0M100 120v20M80 140h40" />
      <rect className="k-coral ln" x="84" y="26" width="32" height="64" rx="16" />
      <path className="ln no" d="M92 46h16M92 58h16" />
      <path className="ln no bl" d="M52 50c-6 8-6 20 0 28M148 50c6 8 6 20 0 28M40 42c-10 14-10 30 0 44M160 42c10 14 10 30 0 44" />
    </>
  )
}

export function Globe(): ReactElement {
  return (
    <>
      <circle className="k-sky ln" cx="100" cy="82" r="46" />
      <path className="k-leaf ln" d="M70 58c8-8 20-8 26 0 4 8-4 12-10 16-8 4-18-6-16-16ZM104 90c10-4 22 0 24 10 2 10-8 20-18 18-10-4-12-20-6-28Z" />
      <ellipse className="ln no" cx="100" cy="82" rx="20" ry="46" />
      <path className="ln no" d="M54 82h92" />
      <path className="k-coral ln" d="M158 44v-22M158 24h22l-5 7 5 7h-22Z" />
    </>
  )
}

export function Chart(): ReactElement {
  return (
    <>
      <path className="ln no bl" d="M30 134h140" />
      <rect className="k-main ln" x="42" y="96" width="28" height="38" rx="5" />
      <rect className="k-gold ln" x="86" y="72" width="28" height="62" rx="5" />
      <rect className="k-coral ln" x="130" y="44" width="28" height="90" rx="5" />
      <path className="ln no st-gold" d="M44 80l40-24 36 8 40-36" />
      <circle className="k-paper ln" cx="160" cy="28" r="5" />
    </>
  )
}

export function Cards(): ReactElement {
  return (
    <>
      <g transform="rotate(-9 78 86)">
        <rect className="k-paper ln" x="30" y="44" width="80" height="88" rx="12" />
        <text className="tx" x="62" y="96" fontSize="19">Haus</text>
      </g>
      <g transform="rotate(8 126 84)">
        <rect className="k-main ln" x="96" y="40" width="80" height="88" rx="12" />
        <text className="tx tx-paper" x="136" y="94" fontSize="24">بيت</text>
      </g>
    </>
  )
}

export function Settings(): ReactElement {
  return (
    <>
      <path className="ln no bl" d="M38 52h124M38 82h124M38 112h124" />
      <circle className="k-main ln" cx="70" cy="52" r="11" />
      <circle className="k-gold ln" cx="124" cy="82" r="11" />
      <circle className="k-coral ln" cx="92" cy="112" r="11" />
    </>
  )
}
