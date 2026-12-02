import { Check, ChevronDown, ClipboardCheck } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

import { HUE_BORDER, HUE_SOFT, Illustration, themeForChapter } from '@/components/art'
import { ProgressBar } from '@/components/ui'
import { cn } from '@/lib/cn'
import type { ResolvedChapter } from '@/lib/learningPath'
import { CEFR_LEVEL_INFO } from '@/types'
import { formatCountAr, STEP_FORMS } from '@/utils/arabicCount'

import { LevelMark } from './LevelMark'
import { StepLink } from './PlanSidelist'
import { describeStepCounts } from './stepInfo'
import { usePlan } from './usePlan'

interface ChapterCardProps {
  entry: ResolvedChapter
  number: number
  completed: number
  current: boolean
  open: boolean
  onToggle: () => void
  completedKeys: ReadonlySet<string>
  resumeKey?: string
}

function ChapterCard({ entry, number, completed, current, open, onToggle, completedKeys, resumeKey }: ChapterCardProps) {
  const { chapter, steps } = entry
  const theme = themeForChapter(chapter.id)
  const panelId = `plan-chapter-${chapter.id}`
  const finished = completed === steps.length
  const ratio = steps.length === 0 ? 0 : completed / steps.length

  return (
    <li className={cn(open && 'sm:col-span-2 lg:col-span-3')}>
      <div
        className={cn(
          'overflow-hidden rounded-xl border-2 bg-surface transition-shadow',
          HUE_BORDER[theme.hue],
          current ? 'shadow-lg ring-4 ring-accent/25' : 'shadow-sm hover:shadow-md',
        )}
      >
        <h4>
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls={panelId}
            className={cn('flex w-full text-start', open ? 'flex-col gap-0 sm:flex-row sm:items-stretch' : 'flex-col')}
          >
            <span className={cn('relative flex items-center justify-center px-4 pt-4', HUE_SOFT[theme.hue], open && 'sm:w-56 sm:shrink-0')}>
              <span
                aria-hidden="true"
                className={cn(
                  'font-heading tnum absolute start-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border-2 border-ill-line text-sm font-extrabold',
                  finished ? 'bg-success text-success-foreground' : 'bg-surface text-ink',
                )}
              >
                {finished ? <Check size={16} strokeWidth={3} /> : number}
              </span>
              <Illustration scene={theme.scene} hue={theme.hue} className="h-28 w-40" />
            </span>
            <span className="min-w-0 flex-1 space-y-2 p-4">
              <span className="block text-lg leading-snug font-extrabold text-ink">{chapter.titleAr}</span>
              <span dir="ltr" lang="de" className="font-heading block truncate text-end text-sm font-semibold text-ink-muted">
                {chapter.titleDe}
              </span>
              <span className="flex items-center gap-3">
                <span aria-hidden="true" className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-ink/10">
                  <span className={cn('block h-full rounded-full', finished ? 'bg-success' : 'bg-accent-vivid')} style={{ width: `${Math.round(ratio * 100)}%` }} />
                </span>
                <span className="tnum shrink-0 text-sm font-bold text-ink-muted">
                  <span className="sr-only">أُنجز </span>
                  {completed}/{steps.length}
                </span>
                <ChevronDown size={18} aria-hidden="true" className={cn('shrink-0 text-ink-muted transition-transform', open && 'rotate-180')} />
              </span>
            </span>
          </button>
        </h4>

        {open ? (
          <div id={panelId} className="space-y-3 border-t-2 border-border p-4 sm:p-5">
            {chapter.goalAr ? <p className="text-[0.95rem] leading-7 text-ink-muted">{chapter.goalAr}</p> : null}
            <ol className="gap-x-4 md:columns-2 [&>li]:break-inside-avoid [&>li]:py-0.5">
              {steps.map((step) => (
                <StepLink key={step.key} step={step} done={completedKeys.has(step.key)} isActive={false} isNext={step.key === resumeKey} />
              ))}
            </ol>
            {entry.lessons.length > 0 ? (
              <Link
                to={`/levels/${entry.level.toLowerCase()}/review/${chapter.id}`}
                className="inline-flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm font-bold text-accent hover:bg-surface-sunken pointer-coarse:py-3"
              >
                <ClipboardCheck size={15} aria-hidden="true" />
                مراجعة هذا الفصل
                <span className="sr-only"> ({chapter.titleAr})</span>
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
    </li>
  )
}

/**
 * The whole A1 → A2 plan on the page itself, full width: a card per chapter with its own picture and colour. A
 * chapter opens in place (and then spans the row) to list its steps in learning order. This is the page's content,
 * not a column beside it. The drawer opened from the header still uses the compact `PlanSidelist`.
 */
export function PlanJourney() {
  const plan = usePlan()
  const focusKey = plan.resumeStep?.key
  const [open, setOpen] = useState<ReadonlySet<string>>(() => {
    const holder = plan.levels.flatMap((level) => level.chapters).find((entry) => entry.steps.some((step) => step.key === focusKey))
    return new Set(holder ? [holder.chapter.id] : [])
  })
  const toggle = (id: string) =>
    setOpen((previous) => {
      const next = new Set(previous)
      if (!next.delete(id)) next.add(id)
      return next
    })
  const allChapterIds = plan.levels.flatMap((level) => level.chapters.map((entry) => entry.chapter.id))
  const allOpen = allChapterIds.length > 0 && allChapterIds.every((id) => open.has(id))

  if (plan.levels.length === 0) return null
  const ratio = plan.totalSteps === 0 ? 0 : plan.completedSteps / plan.totalSteps

  return (
    <nav dir="rtl" aria-label="خطة الدراسة من A1 إلى A2" className="space-y-8">
      <div className="space-y-2 rounded-xl bg-surface-sunken p-4">
        <ProgressBar value={ratio} label="التقدّم في الخطة" tone={ratio === 1 ? 'success' : 'accent'} />
        <p className="tnum flex items-center justify-between gap-2 text-sm text-ink-muted">
          <span>
            أنجزت {plan.completedSteps} من {formatCountAr(plan.totalSteps, STEP_FORMS)}
          </span>
          <button
            type="button"
            onClick={() => setOpen(allOpen ? new Set() : new Set(allChapterIds))}
            className="relative font-bold text-accent underline-offset-4 hover:underline pointer-coarse:before:absolute pointer-coarse:before:-inset-x-2 pointer-coarse:before:-inset-y-3"
          >
            {allOpen ? 'طيّ الكل' : 'فتح الكل'}
          </button>
        </p>
      </div>

      {plan.levels.map((level) => (
        <section key={level.level} aria-labelledby={`plan-level-${level.level}`} className="space-y-4">
          <div className="flex items-center gap-3">
            <LevelMark level={level.level} size="sm" />
            <div className="min-w-0 flex-1">
              <h3 id={`plan-level-${level.level}`} className="font-heading text-2xl font-extrabold text-ink">
                {CEFR_LEVEL_INFO[level.level].titleAr}
              </h3>
              <p className="text-sm text-ink-muted">{describeStepCounts(level.counts)}</p>
            </div>
            <span className="tnum shrink-0 text-sm font-bold text-ink-muted">
              {level.completedSteps}/{level.totalSteps}
            </span>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {level.chapters.map((entry, index) => (
              <ChapterCard
                key={entry.chapter.id}
                entry={entry}
                number={level.startNumber + index}
                completed={level.chapterProgress[index].completed}
                current={level.chapterProgress[index].state === 'current'}
                open={open.has(entry.chapter.id)}
                onToggle={() => toggle(entry.chapter.id)}
                completedKeys={plan.completedKeys}
                resumeKey={plan.resumeStep?.key}
              />
            ))}
          </ol>
          <Link
            to={`/levels/${level.level.toLowerCase()}/abschlusstest`}
            className="flex items-center gap-2 rounded-xl border-2 border-border-strong bg-surface px-4 py-3 font-bold text-ink transition-colors hover:bg-surface-sunken pointer-coarse:py-3.5"
          >
            <ClipboardCheck size={18} aria-hidden="true" />
            الاختبار الختامي لمستوى {level.level}
          </Link>
        </section>
      ))}
    </nav>
  )
}
