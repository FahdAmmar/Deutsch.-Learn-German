import { ArrowLeft, BookCheck, ClipboardCheck, Languages, Library } from 'lucide-react'
import { Link } from 'react-router-dom'

import { IconPlate, Illustration } from '@/components/art'
import { Band, Button, PageHeader } from '@/components/ui'
import { PlanJourney } from '@/features/levels/PlanJourney'
import { StepKindBadge } from '@/features/levels/StepKindBadge'
import { getStepHref, getStepTitles } from '@/features/levels/stepInfo'
import { usePlan } from '@/features/levels/usePlan'
import { getAllVocabulary } from '@/lib/curriculum'
import { useProgressStore } from '@/store/progressStore'
import { CEFR_LEVEL_INFO } from '@/types'

/**
 * Levels: the one plan, given the whole width. Where to continue comes first, then two numbers, then the plan as
 * a card per chapter. Nothing sits in a column beside it: the page has the navigation sidebar and nothing else.
 */
export default function LevelsPage() {
  const plan = usePlan()
  const vocabulary = useProgressStore((state) => state.vocabulary)
  const knownWords = Object.keys(vocabulary).length
  const allWords = getAllVocabulary().length
  const resume = plan.resumeStep
  const resumeTitles = resume ? getStepTitles(resume) : undefined

  return (
    <div className="space-y-8 pb-6">
      <PageHeader
        title="الخطة الشاملة: من A1 إلى A2"
        titleDe="Der Gesamtplan A1 → A2"
        description="رحلة واحدة متسلسلة بكل ما تدرسه: الدروس والقواعد والنصوص والمحادثات، بالترتيب الذي يحتاجه المتعلّم. افتح أي فصل لترى خطواته."
        art={{ scene: 'directions', hue: 'teal' }}
      />

      <div dir="rtl" className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
        {resume && resumeTitles ? (
          <section aria-labelledby="resume-title" className="space-y-3 rounded-xl bg-primary-container p-5 text-on-primary-container shadow-md">
            <h2 id="resume-title" className="font-heading text-lg font-extrabold">
              {plan.completedSteps > 0 ? 'تابع من حيث توقفت' : 'ابدأ من هنا'}
            </h2>
            <div className="flex items-center gap-3 rounded-lg bg-surface p-3 text-ink">
              <StepKindBadge kind={resume.kind} />
              <div className="min-w-0 flex-1">
                <p className="font-bold">{resumeTitles.ar}</p>
                <p dir="ltr" lang="de" className="font-heading truncate text-end text-sm font-medium text-ink-muted">
                  {resumeTitles.de}
                </p>
              </div>
            </div>
            <Link to={getStepHref(resume)} className="block sm:inline-block">
              <Button className="w-full bg-marker text-marker-foreground shadow-pop-panel hover:bg-marker hover:brightness-105 sm:w-auto" icon={<ArrowLeft size={17} aria-hidden="true" />} iconPosition="end">
                {plan.completedSteps > 0 ? 'تابع' : 'ابدأ'}
              </Button>
            </Link>
          </section>
        ) : (
          <section className="flex items-center gap-3 rounded-xl bg-primary-container p-5 text-on-primary-container shadow-md">
            <Illustration scene="trophy" className="h-20 w-24 shrink-0" />
            <p className="font-bold">أكملت كل خطوات الخطة. أحسنت!</p>
          </section>
        )}

        <section aria-labelledby="path-stats-title" className="space-y-3 rounded-xl border border-border bg-surface p-5 shadow-sm">
          <h2 id="path-stats-title" className="font-heading text-lg font-extrabold text-ink">
            إحصائيات الخطة
          </h2>
          {/* A <dl> may hold only <dt>/<dd> (optionally in <div> groups): the icon sits beside each pair, outside it. */}
          <ul className="space-y-2.5">
            <li className="flex items-center gap-3">
              <IconPlate icon={BookCheck} hue="violet" size="md" />
              <dl>
                <dt className="text-sm text-ink-muted">خطوات الخطة المنجزة</dt>
                <dd className="font-heading tnum text-xl font-extrabold text-ink">
                  {plan.completedSteps} <span className="text-sm font-semibold text-ink-muted">/ {plan.totalSteps}</span>
                </dd>
              </dl>
            </li>
            <li className="flex items-center gap-3">
              <IconPlate icon={Languages} hue="marigold" size="md" />
              <dl>
                <dt className="text-sm text-ink-muted">المفردات المراجَعة</dt>
                <dd className="font-heading tnum text-xl font-extrabold text-ink">
                  {knownWords} <span className="text-sm font-semibold text-ink-muted">/ {allWords}</span>
                </dd>
              </dl>
            </li>
          </ul>
        </section>

        <section aria-labelledby="placement-title" className="flex flex-col justify-between gap-3 rounded-xl border-2 border-spot-violet bg-spot-violet-soft p-5">
          <div className="flex items-start gap-3">
            <ClipboardCheck size={22} aria-hidden="true" className="mt-1 shrink-0 text-ink" />
            <div className="space-y-1">
              <h2 id="placement-title" className="font-heading text-lg font-extrabold text-ink">
                هل لديك معرفة سابقة بالألمانية؟
              </h2>
              <p className="text-sm leading-7 text-ink-muted">اختبر نفسك بأسئلة من منهج المنصة، ونقترح عليك المستوى المناسب للبدء منه.</p>
            </div>
          </div>
          <Link
            to="/placement-test"
            className="inline-flex h-11 w-full items-center justify-center rounded-md bg-accent px-5 font-semibold text-accent-foreground shadow-pop transition-transform active:translate-y-[3px] active:shadow-none"
          >
            ابدأ اختبار تحديد المستوى
          </Link>
        </section>
      </div>

      <section aria-labelledby="plan-list-title" className="space-y-4">
        <h2 id="plan-list-title" className="font-heading text-2xl font-extrabold text-ink">
          فصول الرحلة
        </h2>
        <PlanJourney />
      </section>

      <Band tone="soft" hue="rose" aria-labelledby="library-title" className="space-y-3">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Illustration scene="reading" hue="rose" className="hidden h-24 w-32 shrink-0 sm:block" />
          <div className="min-w-0 flex-1 space-y-2">
            <h2 id="library-title" className="flex items-center gap-2 font-heading text-xl font-extrabold text-ink">
              <Library size={20} aria-hidden="true" />
              مكتبة النصوص والمحادثات
            </h2>
            <p className="text-sm text-ink-muted">كل النصوص والمحادثات موجودة في الخطة، وهنا تجدها مجمّعة لكل مستوى.</p>
            <ul className="flex flex-wrap gap-2">
              {plan.levels.map((level) => (
                <li key={level.level}>
                  <Link
                    to={`/levels/${level.level.toLowerCase()}?tab=stories`}
                    className="inline-flex items-center rounded-md border-2 border-spot-rose bg-surface px-3 py-1.5 text-sm font-bold text-ink transition-colors hover:bg-surface-sunken pointer-coarse:py-3"
                  >
                    {CEFR_LEVEL_INFO[level.level].titleAr}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-sm text-ink-muted">محتوى المستويين B1 وB2 قيد الإعداد وسيُضاف إلى الخطة عند جاهزيته.</p>
          </div>
        </div>
      </Band>
    </div>
  )
}
