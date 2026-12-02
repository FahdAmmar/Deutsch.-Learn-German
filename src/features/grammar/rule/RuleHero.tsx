import { ArrowDown, ArrowRight, CheckCircle2, Volume2 } from 'lucide-react'
import { Link } from 'react-router-dom'

import { HUE_BORDER, HUE_SOFT, HUES, Illustration, themeForName } from '@/components/art'
import { Badge, Button } from '@/components/ui'
import { LEVEL_TONE } from '@/features/levels/levelTone'
import { useSpeech } from '@/hooks/useSpeech'
import { cn } from '@/lib/cn'
import { GERMAN_LOCALE } from '@/services/speech'
import type { GrammarRule } from '@/types'

import { RichText } from './RichText'

interface RuleHeroProps {
  rule: GrammarRule
  onStart: () => void
}

export function RuleHero({ rule, onStart }: RuleHeroProps) {
  const { speak, isSpeaking, isSupported } = useSpeech()
  // The picture follows the topic when the title names one; otherwise it is the grammar blocks. The colour walks the
  // seven topic hues with the rule's number, so neighbouring rules never share one.
  const matched = themeForName(`${rule.termDe} ${rule.titleAr}`)
  const scene = matched.scene === 'cards' ? 'grammar' : matched.scene
  const hue = HUES[rule.number % HUES.length]

  return (
    <header className="space-y-5">
      <Link
        to="/grammar"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink pointer-coarse:min-h-11"
      >
        <ArrowRight size={16} aria-hidden="true" />
        خارطة القواعد
      </Link>

      <div className={cn('overflow-hidden rounded-xl border-2 bg-surface shadow-md', HUE_BORDER[hue])}>
        <div className="grid items-center gap-6 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={LEVEL_TONE[rule.level]}>{rule.level}</Badge>
              <span dir="ltr" className="font-mono text-xs font-bold text-ink-faint">
                #{String(rule.number).padStart(2, '0')} / 70
              </span>
              <span className="text-sm font-semibold text-ink-muted">{rule.eyebrowAr}</span>
            </div>

            <h1 className="text-3xl leading-tight font-extrabold text-ink sm:text-5xl">
              {rule.titleAr}{' '}
              <span lang="de" dir="ltr" className="font-heading text-accent">
                {rule.termDe}
              </span>
            </h1>

            <p className="max-w-[60ch] text-lg leading-loose text-ink-muted">
              <RichText text={rule.taglineAr} />
            </p>

            <div className="flex flex-wrap gap-3 print:hidden">
              <Button onClick={onStart} icon={<ArrowDown size={16} aria-hidden="true" />} iconPosition="end">
                ابدأ الدرس
              </Button>
              <Button
                variant="outline"
                disabled={!isSupported}
                onClick={() => speak(rule.heroExample.de, GERMAN_LOCALE)}
                icon={<Volume2 size={16} aria-hidden="true" className={cn(isSpeaking && 'animate-pulse')} />}
                aria-label={`استمع لمثال: ${rule.heroExample.de}`}
              >
                استمع لمثال
              </Button>
            </div>
          </div>

          <Illustration scene={scene} hue={hue} className="art-bob mx-auto h-40 w-52 lg:h-56 lg:w-72" />
        </div>

        <div className={cn('grid gap-6 border-t-2 p-5 sm:p-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]', HUE_SOFT[hue], HUE_BORDER[hue])}>
          <section aria-labelledby="objectives-title" className="space-y-3">
            <h2 id="objectives-title" className="font-heading text-lg font-extrabold text-ink">
              ماذا ستتعلّم في هذا الدرس؟
            </h2>
            <ul className="space-y-2.5">
              {rule.objectivesAr.map((objective, index) => (
                <li key={index} className="flex items-start gap-2.5 leading-relaxed text-ink">
                  <CheckCircle2 size={18} className="mt-1 shrink-0 text-success" aria-hidden="true" />
                  <span>
                    <RichText text={objective} />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <div className="space-y-4">
            <p dir="ltr" lang="de" className="rounded-xl bg-surface p-4 font-de text-lg font-semibold text-ink shadow-sm">
              {rule.heroExample.de}
              <span dir="rtl" lang="ar" className="mt-1 block font-sans text-sm font-normal text-ink-muted">
                {rule.heroExample.ar}
              </span>
            </p>
            <dl className="flex flex-wrap gap-x-8 gap-y-3">
              {rule.stats.map((stat) => (
                <div key={stat.labelAr}>
                  <dt className="sr-only">{stat.labelAr}</dt>
                  <dd>
                    <span dir="ltr" className="font-heading tnum block text-3xl font-extrabold text-ink">
                      {stat.value}
                    </span>
                    <span className="text-sm text-ink-muted">{stat.labelAr}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </header>
  )
}
