import type { ReactNode } from 'react'

import { HUE_BORDER, Illustration } from '@/components/art'
import type { Hue, SceneName } from '@/components/art'
import { cn } from '@/lib/cn'

interface PageHeaderProps {
  /** The Arabic page title (h1). */
  title: string
  /** Optional German counterpart shown beneath the title. */
  titleDe?: string
  description?: ReactNode
  /** Right-hand (inline-end) slot for page-level actions. */
  actions?: ReactNode
  /** A scene for the page: the title then sits in an outlined panel with the picture beside it. */
  art?: { scene: SceneName; hue?: Hue }
  className?: string
}

/** Shared page opener. One h1 per route, a short plain-language description, optional actions and picture. */
export function PageHeader({ title, titleDe, description, actions, art, className }: PageHeaderProps) {
  const text = (
    <div className="min-w-0 space-y-2">
      <h1 className="text-[1.9rem] leading-tight font-extrabold text-ink sm:text-4xl">{title}</h1>
      {titleDe ? (
        <p lang="de" dir="ltr" className="display-de text-start text-lg font-medium text-ink-faint">
          {titleDe}
        </p>
      ) : null}
      {description ? <p className="max-w-[58ch] text-[1.0625rem] leading-8 text-ink-muted">{description}</p> : null}
    </div>
  )

  if (!art) {
    return (
      <header dir="rtl" className={cn('flex flex-wrap items-end justify-between gap-x-6 gap-y-4', className)}>
        {text}
        {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
      </header>
    )
  }

  return (
    <header dir="rtl" className={cn('overflow-hidden rounded-xl border-2 bg-surface p-5 shadow-md sm:p-8', HUE_BORDER[art.hue ?? 'teal'], className)}>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div className="min-w-0 flex-1 basis-72 space-y-4">
          {text}
          {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
        </div>
        <Illustration scene={art.scene} hue={art.hue} className="art-bob mx-auto h-36 w-44 shrink-0 sm:h-44 sm:w-56" />
      </div>
    </header>
  )
}
