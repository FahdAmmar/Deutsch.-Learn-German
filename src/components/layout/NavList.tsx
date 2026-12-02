import { Link } from 'react-router-dom'

import { IconPlate } from '@/components/art'
import { useDueCount } from '@/features/review/useDueCount'
import { cn } from '@/lib/cn'
import { useProgressStore } from '@/store/progressStore'

import { useNavGroups } from './useNavGroups'

interface NavListProps {
  /** Called after a link is followed — the mobile drawer uses it to close itself. */
  onNavigate?: () => void
}

/**
 * The grouped primary navigation of the sidebar. It is set on the fir-teal panel: an item is a coloured icon tile
 * and a label, and the current page is a cream pill, so the place you are in reads by shape as well as by colour.
 */
export function NavList({ onNavigate }: NavListProps) {
  const groups = useNavGroups()
  const dueCount = useDueCount()
  const currentLevel = useProgressStore((state) => state.currentLevel)

  return (
    <nav className="flex-1 overflow-y-auto px-3 py-2" aria-label="التنقل الرئيسي">
      {groups.map((group, index) => (
        <div
          key={group.id}
          role={group.labelAr ? 'group' : undefined}
          aria-labelledby={group.labelAr ? `nav-group-${group.id}` : undefined}
          className={cn('space-y-1', index > 0 && 'mt-4', index > 0 && !group.labelAr && 'border-t border-on-primary-container/15 pt-4')}
        >
          {group.labelAr ? (
            <p id={`nav-group-${group.id}`} dir="rtl" className="px-3 pb-1 text-sm font-bold text-on-primary-container/70">
              {group.labelAr}
            </p>
          ) : null}

          {group.items.map((item) => (
            <Link
              key={item.id}
              to={item.href}
              onClick={onNavigate}
              aria-current={item.isActive ? 'page' : undefined}
              className={cn(
                'flex items-center gap-3 rounded-xl px-2.5 py-1.5 transition-colors',
                item.isActive
                  ? 'bg-surface font-bold text-ink shadow-md'
                  : 'text-on-primary-container hover:bg-on-primary-container/10',
              )}
            >
              <IconPlate icon={item.icon} hue={item.hue} size="sm" />
              <span dir="rtl" className="min-w-0 flex-1 text-[0.95rem] leading-snug">
                {item.labelAr}
              </span>
              {item.id === 'levels' ? (
                <span dir="ltr" className="font-heading rounded-md bg-marker px-1.5 py-0.5 text-xs font-extrabold tracking-[0.08em] text-marker-foreground">
                  {currentLevel}
                </span>
              ) : null}
              {item.id === 'review' && dueCount > 0 ? (
                <span
                  className="tnum min-w-6 rounded-full bg-marker px-1.5 py-0.5 text-center text-xs font-bold text-marker-foreground"
                  aria-label={`${dueCount} كلمة جاهزة للمراجعة`}
                >
                  {dueCount > 99 ? '99+' : dueCount}
                </span>
              ) : null}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  )
}
