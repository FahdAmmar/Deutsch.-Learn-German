import { useEffect, useState } from 'react'

import { cn } from '@/lib/cn'

export interface LessonSectionLink {
  /** Id of the heading element the link jumps to. */
  id: string
  label: string
}

interface LessonSectionNavProps {
  sections: LessonSectionLink[]
}

/** Which section heading is currently nearest the top of the viewport. Falls back to the first section where IntersectionObserver is unavailable (jsdom). */
function useActiveSection(ids: string[]): string | undefined {
  const [active, setActive] = useState<string | undefined>(ids[0])
  const key = ids.join('|')

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const elements = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)
    if (elements.length === 0) return

    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        // The first heading in document order that is inside the observation band wins.
        const first = elements.find((element) => visible.has(element.id))
        if (first) setActive(first.id)
      },
      { rootMargin: '-110px 0px -65% 0px' },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [key])

  return active
}

/**
 * "In this lesson" — a floating bar of jump chips under the header, marking the section in view. It is a bar, not a
 * column: the page keeps one sidebar (the navigation) and gives the whole width to the lesson.
 */
export function LessonSectionNav({ sections }: LessonSectionNavProps) {
  const active = useActiveSection(sections.map((section) => section.id))

  return (
    <nav
      aria-label="أقسام الدرس"
      className="sticky top-[calc(var(--header-h)+0.5rem)] z-10 rounded-full border border-border bg-surface/90 shadow-md backdrop-blur"
    >
      <ul className="flex gap-1.5 overflow-x-auto p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {sections.map((section) => (
          <li key={section.id} className="shrink-0">
            <a
              href={`#${section.id}`}
              aria-current={active === section.id ? 'location' : undefined}
              className={cn(
                'block rounded-full px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors',
                active === section.id ? 'bg-accent text-accent-foreground' : 'text-ink-muted hover:bg-surface-sunken hover:text-ink',
              )}
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
