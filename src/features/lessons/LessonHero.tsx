import { BookOpen, CheckCircle2, Clock, Dumbbell, Languages, Volume2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

import { HUE_BORDER, HUE_SOFT, IconPlate, Illustration, themeForModule } from '@/components/art'
import { Badge, Button, InlineMarkup } from '@/components/ui'
import { LevelMark } from '@/features/levels/LevelMark'
import { useSpeech } from '@/hooks/useSpeech'
import { cn } from '@/lib/cn'
import { GERMAN_LOCALE } from '@/services/speech'
import type { Lesson } from '@/types'

interface LessonHeroProps {
  lesson: Lesson
  moduleTitleAr?: string
  completed: boolean
}

interface HeroStat {
  value: number
  labelAr: string
  icon: LucideIcon
}

/** The numbers the learner can check the lesson against: what it holds, not how long to stare at it. */
function heroStats(lesson: Lesson): HeroStat[] {
  const stats: HeroStat[] = [
    { value: lesson.vocabulary.length, labelAr: 'كلمة وعبارة', icon: BookOpen },
    { value: lesson.examples.length, labelAr: 'مثال مسموع', icon: Languages },
    { value: lesson.exercises.length, labelAr: 'تمرين', icon: Dumbbell },
  ]
  return stats.filter((stat) => stat.value > 0)
}

export function LessonHero({ lesson, moduleTitleAr, completed }: LessonHeroProps) {
  const { speak, isSpeaking, isSupported } = useSpeech()
  const stats = heroStats(lesson)
  const hero = lesson.heroExample
  const theme = themeForModule(lesson.moduleId)

  return (
    <header dir="rtl" className="space-y-5 pb-4">
      <nav aria-label="مسار الصفحة" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-muted">
        <Link to="/levels" className="inline-flex items-center gap-2 hover:text-ink">
          <LevelMark level={lesson.level} size="sm" />
          <span className="font-semibold">الخطة الشاملة</span>
        </Link>
        {moduleTitleAr ? (
          <>
            <span aria-hidden="true">/</span>
            <span>{moduleTitleAr}</span>
          </>
        ) : null}
      </nav>

      <div className={cn('overflow-hidden rounded-xl border-2 bg-surface shadow-md', HUE_BORDER[theme.hue])}>
        <div className="grid items-center gap-6 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <h1 dir="ltr" lang="de" className="font-heading text-end text-4xl leading-tight font-extrabold text-ink [overflow-wrap:anywhere] sm:text-5xl">
                {lesson.title}
              </h1>
              <p className="text-xl font-bold text-ink-muted sm:text-2xl">{lesson.titleAr}</p>
            </div>

            {lesson.taglineAr ? (
              <p className="max-w-[60ch] text-lg leading-loose text-ink-muted">
                <InlineMarkup text={lesson.taglineAr} />
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-muted">
              <span className="flex items-center gap-1.5">
                <Clock size={15} aria-hidden="true" />
                <span className="tnum">{lesson.estimatedMinutes}</span> دقيقة تقريباً
              </span>
              {completed ? (
                <Badge tone="success">
                  <CheckCircle2 size={13} aria-hidden="true" />
                  مكتمل
                </Badge>
              ) : null}
            </div>

            {stats.length > 0 ? (
              // A <dl> may hold only <dt>/<dd> (optionally in <div> groups): the icon tile sits beside each pair, outside it.
              <ul className="flex flex-wrap gap-3 pt-1">
                {stats.map((stat) => (
                  <li key={stat.labelAr} className="flex items-center gap-2.5 rounded-xl bg-surface-sunken py-2 ps-2 pe-4">
                    <IconPlate icon={stat.icon} hue={theme.hue} size="sm" />
                    <dl>
                      <dt className="sr-only">{stat.labelAr}</dt>
                      <dd className="flex items-baseline gap-1.5">
                        <span dir="ltr" className="font-heading tnum text-2xl leading-none font-extrabold text-ink">
                          {stat.value}
                        </span>
                        <span className="text-sm text-ink-muted">{stat.labelAr}</span>
                      </dd>
                    </dl>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <Illustration scene={theme.scene} hue={theme.hue} className="art-bob mx-auto h-40 w-52 lg:h-56 lg:w-72" />
        </div>

        {hero ? (
          <aside
            aria-label="الدرس في جملة واحدة"
            className={cn('flex flex-wrap items-center justify-between gap-4 border-t-2 px-5 py-4 sm:px-8', HUE_SOFT[theme.hue], HUE_BORDER[theme.hue])}
          >
            <div className="min-w-0 space-y-1">
              <p dir="ltr" lang="de" className="font-de text-xl font-semibold leading-snug text-ink">
                {hero.de}
              </p>
              <p className="text-sm leading-relaxed text-ink-muted">{hero.ar}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              disabled={!isSupported}
              onClick={() => speak(hero.de, GERMAN_LOCALE)}
              icon={<Volume2 size={16} aria-hidden="true" className={cn(isSpeaking && 'animate-pulse')} />}
              aria-label={`استمع لمثال: ${hero.de}`}
            >
              استمع
            </Button>
          </aside>
        ) : null}
      </div>
    </header>
  )
}
