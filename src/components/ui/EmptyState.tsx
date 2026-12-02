import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { Illustration } from '@/components/art'
import type { SceneName } from '@/components/art'
import { cn } from '@/lib/cn'

interface EmptyStateProps {
  icon?: LucideIcon
  title: string
  /** What the person can do next, in plain words. */
  children?: ReactNode
  action?: ReactNode
  /** The picture above the message. The owl unless a scene fits the page better. */
  art?: SceneName
  /** The title's element. A page that is nothing but an empty state has no other heading, so it passes `h1`. */
  as?: 'p' | 'h1' | 'h2'
  className?: string
}

/** An empty screen is an invitation to act: say what is missing and what to do about it. */
export function EmptyState({ icon: Icon, title, children, action, art = 'owl', as: Title = 'p', className }: EmptyStateProps) {
  return (
    <div
      dir="rtl"
      className={cn('flex flex-col items-center gap-3 rounded-lg border-2 border-dashed border-border-strong bg-surface-sunken px-6 py-8 text-center', className)}
    >
      <Illustration scene={art} className="h-28 w-36" />
      <Title className="flex items-center gap-2 font-bold text-ink">
        {Icon ? <Icon size={20} className="text-ink-faint" aria-hidden="true" /> : null}
        {title}
      </Title>
      {children ? <p className="max-w-[44ch] text-ink-muted">{children}</p> : null}
      {action}
    </div>
  )
}
