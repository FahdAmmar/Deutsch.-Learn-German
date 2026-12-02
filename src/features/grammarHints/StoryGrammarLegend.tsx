import { ChevronLeft, Lightbulb } from 'lucide-react'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'

import { HUE_BORDER, HUE_SOFT } from '@/components/art'
import { HINT_TOPICS } from '@/data/grammarHints'
import { cn } from '@/lib/cn'
import { getStoryGrammarTopics } from '@/lib/storyGrammar'
import type { Story } from '@/types'

import { TOPIC_STYLE } from './topicStyle'
import { useGrammarHintsEnabled } from './useGrammarHints'

interface StoryGrammarLegendProps {
  story: Story
}

/**
 * "Rules in this text": which rules the underlined phrases belong to, how many there are of each, and a link to the
 * rule's page. It is also the key to the markers (a tinted, dotted underline) and the way to the rules for a learner
 * who cannot hover — the popup itself is a pointer aid. Shown only while the hints are on and there is one to show.
 */
export function StoryGrammarLegend({ story }: StoryGrammarLegendProps) {
  const enabled = useGrammarHintsEnabled()
  const topics = useMemo(() => getStoryGrammarTopics(story), [story])
  if (!enabled || topics.length === 0) return null

  return (
    <section dir="rtl" aria-labelledby="story-grammar-title" className="space-y-4 rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-spot-marigold-soft text-ink">
          <Lightbulb size={21} strokeWidth={2.2} />
        </span>
        <div className="space-y-1">
          <h2 id="story-grammar-title" className="font-sans text-lg font-bold text-ink">
            قواعد في هذا النص
          </h2>
          <p className="text-sm leading-7 text-ink-muted">
            العبارات التي تحتها خط منقّط ملوّن فيها قاعدة. مرّر المؤشر عليها، أو المسها، لتعرف لماذا جاءت بهذه الصيغة.
          </p>
        </div>
      </div>

      <ul className="grid gap-2 sm:grid-cols-2">
        {topics.map(({ topic, count }) => {
          const { icon: Icon, hue } = TOPIC_STYLE[topic]
          const info = HINT_TOPICS[topic]
          return (
            <li key={topic}>
              <Link
                to={info.href}
                className={cn(
                  'group flex min-h-14 items-center gap-3 rounded-xl border-2 p-3 transition-colors hover:border-border-strong pointer-coarse:min-h-14',
                  HUE_SOFT[hue],
                  HUE_BORDER[hue],
                )}
              >
                <Icon size={22} strokeWidth={2.2} aria-hidden="true" className="shrink-0 text-ink" />
                <span className="min-w-0 flex-1 space-y-0.5">
                  <span dir="ltr" lang="de" className="block text-start font-de text-base font-semibold text-ink">
                    {info.labelDe}
                  </span>
                  <span className="block text-sm leading-6 text-ink-muted">
                    {info.aboutAr} · <span className="tnum">{count}</span> {count === 1 ? 'عبارة' : 'عبارات'}
                  </span>
                </span>
                <span className="sr-only">{info.linkAr}</span>
                <ChevronLeft size={18} aria-hidden="true" className="shrink-0 text-ink-muted transition-transform group-hover:-translate-x-0.5" />
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
