import { cn } from '@/lib/cn'

interface BrandProps {
  className?: string
  /**
   * `full` — mark, German name and the Arabic name beneath it (sidebar, menu).
   * `header` — the phone top bar: the mark alone, with the German name added from `sm` up. Phones have no room
   * for more, and the bar must never be wider than the screen.
   */
  variant?: 'full' | 'header'
  /** `panel` — on the fir-teal sidebar; `plain` — on the page. */
  tone?: 'plain' | 'panel'
}

/** The wordmark: a marigold tile with a speech bubble holding a D, the German name, and the Arabic name beneath it. */
export function Brand({ className, variant = 'full', tone = 'plain' }: BrandProps) {
  const isHeader = variant === 'header'
  const onPanel = tone === 'panel'

  return (
    <div className={cn('flex shrink-0 items-center gap-3', className)}>
      <svg viewBox="0 0 40 40" aria-hidden="true" className="h-10 w-10 shrink-0">
        <rect x="2" y="2" width="36" height="36" rx="12" strokeWidth="2.5" className="fill-spot-marigold stroke-ill-line" />
        <path
          d="M11 10h18a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H20l-6 5v-5h-3a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3Z"
          strokeWidth="2"
          strokeLinejoin="round"
          className="fill-ill-paper stroke-ill-line"
        />
        <path d="M16.5 15h4a4.5 4.5 0 0 1 0 9h-4Z" strokeWidth="2.4" strokeLinejoin="round" className="fill-none stroke-ill-line" />
      </svg>
      <div className={cn('flex-col leading-none', isHeader ? 'hidden sm:flex' : 'flex')}>
        <span dir="ltr" lang="de" className={cn('font-heading text-xl font-extrabold tracking-tight', onPanel ? 'text-on-primary-container' : 'text-primary')}>
          DeutschWelt
        </span>
        {isHeader ? null : (
          <span dir="rtl" className={cn('mt-1.5 text-xs font-medium', onPanel ? 'text-on-primary-container/75' : 'text-ink-muted')}>
            عالم الألمانية
          </span>
        )}
      </div>
      {isHeader ? <span className="sr-only sm:hidden">DeutschWelt — عالم الألمانية</span> : null}
    </div>
  )
}
