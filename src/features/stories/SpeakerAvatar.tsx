import { useMemo } from 'react'

import { cn } from '@/lib/cn'

interface SpeakerAvatarProps {
  speaker: 'a' | 'b'
  /** The speaker's name: it picks the hairstyle, so the same person always looks the same. */
  name: string
  className?: string
}

const SKIN = 'fill-surface'
const FRINGE = 'M13 15c0-5 3-8 7-8s7 3 7 8c-2-2-4-3-7-3s-5 1-7 3Z'
/** Three hairstyles: short, long, and a bun. */
const HAIR_BACK = ['', 'M12 15c0-5 3-9 8-9s8 4 8 9v9h-3v-9H15v9h-3Z', ''] as const

const TONES = {
  a: { backdrop: 'fill-spot-teal-soft', body: 'fill-spot-teal' },
  b: { backdrop: 'fill-spot-violet-soft', body: 'fill-spot-violet' },
} as const

function styleOf(name: string): 0 | 1 | 2 {
  let hash = 0
  for (let i = 0; i < name.length; i += 1) hash = (hash * 31 + name.charCodeAt(i)) >>> 0
  return (hash % 3) as 0 | 1 | 2
}

/**
 * A small drawn portrait for one of the two people of a conversation: shoulders in the speaker's colour, a face,
 * and a hairstyle taken from the name. It carries no meaning of its own (the name is written next to it), so it is
 * hidden from a screen reader.
 */
export function SpeakerAvatar({ speaker, name, className }: SpeakerAvatarProps) {
  const style = useMemo(() => styleOf(name), [name])
  const tone = TONES[speaker]

  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" className={cn('size-10 shrink-0 rounded-full', className)}>
      <rect width="40" height="40" className={tone.backdrop} />
      {HAIR_BACK[style] ? <path d={HAIR_BACK[style]} className="fill-ink" /> : null}
      <path d="M5 40c1-9 7-13 15-13s14 4 15 13Z" className={tone.body} />
      <circle cx="20" cy="17" r="7" className={SKIN} />
      <path d={FRINGE} className="fill-ink" />
      {style === 2 ? <circle cx="20" cy="7" r="3" className="fill-ink" /> : null}
    </svg>
  )
}
