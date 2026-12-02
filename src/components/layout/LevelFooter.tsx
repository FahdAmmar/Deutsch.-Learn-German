import { useSyncExternalStore } from 'react'
import { Link } from 'react-router-dom'

import { Illustration } from '@/components/art'
import { ProgressBar } from '@/components/ui'
import { getCurriculumVersion, subscribeToCurriculum } from '@/data/curriculum'
import { getLevelProgressSummary } from '@/features/dashboard/selectors'
import { useProgressStore } from '@/store/progressStore'
import { CEFR_LEVEL_INFO } from '@/types'

interface LevelFooterProps {
  /** `sidebar` — a full-width strip closing the sidebar. `card` — a bordered card inside the phone's "More" sheet. */
  variant?: 'sidebar' | 'card'
  onNavigate?: () => void
}

/** Where the learner stands in their current level: the level, a progress bar and the lesson count. Leads to the plan. */
export function LevelFooter({ variant = 'sidebar', onNavigate }: LevelFooterProps) {
  const currentLevel = useProgressStore((state) => state.currentLevel)
  const lessons = useProgressStore((state) => state.lessons)
  // The sidebar is outside every curriculum gate, so it paints before the level has loaded. Re-render when one arrives,
  // or the count reads "0 of 0 lessons" until the learner's next click.
  useSyncExternalStore(subscribeToCurriculum, getCurriculumVersion)
  const summary = getLevelProgressSummary({ lessons }, currentLevel)

  if (variant === 'card') {
    return (
      <Link
        to="/levels"
        onClick={onNavigate}
        className="block space-y-2 rounded-lg border border-border bg-bg-alt p-4 transition-colors hover:bg-surface-sunken active:bg-surface-sunken"
      >
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-heading text-sm font-bold text-ink">{currentLevel}</span>
          <span dir="rtl" className="text-xs text-ink-muted">
            {CEFR_LEVEL_INFO[currentLevel].titleAr}
          </span>
        </div>
        <ProgressBar value={summary.ratio} size="sm" label={`التقدّم في المستوى ${currentLevel}`} />
        <p dir="rtl" className="tnum text-xs text-ink-muted">
          {summary.completedLessons} من {summary.totalLessons} دروس
        </p>
      </Link>
    )
  }

  return (
    <Link
      to="/levels"
      onClick={onNavigate}
      className="m-3 flex items-center gap-3 rounded-xl bg-surface p-3 text-ink shadow-md transition-transform hover:-translate-y-0.5 active:translate-y-0"
    >
      <Illustration scene="owl" className="art-bob h-16 w-16 shrink-0" />
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-heading text-base font-extrabold">{currentLevel}</span>
          <span dir="rtl" className="truncate text-xs text-ink-muted">
            {CEFR_LEVEL_INFO[currentLevel].titleAr}
          </span>
        </div>
        <ProgressBar value={summary.ratio} size="sm" tone="accent" label={`التقدّم في المستوى ${currentLevel}`} />
        <p dir="rtl" className="tnum text-xs text-ink-muted">
          {summary.completedLessons} من {summary.totalLessons} دروس
        </p>
      </div>
    </Link>
  )
}
