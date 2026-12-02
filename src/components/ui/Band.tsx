import type { HTMLAttributes } from 'react'

import { HUE_BORDER, HUE_SOFT } from '@/components/art'
import type { Hue } from '@/components/art'
import { cn } from '@/lib/cn'

type BandTone = 'plain' | 'soft' | 'outline'

interface BandProps extends HTMLAttributes<HTMLElement> {
  /** `plain` — no panel, just spacing. `soft` — a tinted panel in the topic colour. `outline` — a white panel with a coloured frame. */
  tone?: BandTone
  hue?: Hue
}

/**
 * A section of a page that may set itself apart: a tinted or framed panel in a topic colour. Pages use it to give
 * their sections rhythm instead of one long column of identical cards; the content inside stays ordinary cards.
 */
export function Band({ tone = 'plain', hue = 'teal', className, children, ...props }: BandProps) {
  return (
    <section
      className={cn(
        tone !== 'plain' && 'rounded-xl p-4 sm:p-7',
        tone === 'soft' && HUE_SOFT[hue],
        tone === 'outline' && `border-2 bg-surface shadow-sm ${HUE_BORDER[hue]}`,
        className,
      )}
      {...props}
    >
      {children}
    </section>
  )
}
