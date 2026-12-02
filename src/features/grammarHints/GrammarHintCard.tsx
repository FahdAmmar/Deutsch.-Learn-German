import { BookMarked, ChevronLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

import { InlineMarkup } from '@/components/ui'
import { HINT_TOPICS } from '@/data/grammarHints'
import type { GermanArticle, GrammarHint, HintTopic } from '@/types'

import { TopicChip } from './TopicChip'

const GENDER_AR: Record<GermanArticle, string> = { der: 'مذكر', die: 'مؤنث', das: 'محايد' }

interface GrammarHintCardProps {
  hint: GrammarHint
  /** Show the phrase itself above the formula — used when several hints are listed together. */
  showPhrase?: boolean
}

interface SectionProps {
  topic: HintTopic | undefined
  formula: string
  noteAr: string
  noun?: GrammarHint['noun']
  /** Offer the link to the rule. Only the first section of a card does, so one phrase never lists two links to the same page. */
  withLink: boolean
}

/** One rule of a phrase: its name and question, the formula, the noun's article when known, the reason, and the way to the rule. */
function HintSection({ topic, formula, noteAr, noun, withLink }: SectionProps) {
  const info = topic ? HINT_TOPICS[topic] : undefined
  return (
    <section className="space-y-2">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {topic ? (
          <TopicChip topic={topic} />
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface-sunken px-2.5 py-1 text-sm font-semibold text-ink">
            <BookMarked size={15} strokeWidth={2.3} aria-hidden="true" />
            عبارة ثابتة
          </span>
        )}
        {info ? (
          <span className="text-xs text-ink-muted">
            {info.questionDe ? (
              <>
                <span dir="ltr" lang="de" className="font-semibold">
                  {info.questionDe}
                </span>{' '}
                ·{' '}
              </>
            ) : null}
            {info.aboutAr}
          </span>
        ) : null}
      </div>

      <p dir="ltr" lang="de" className="rounded-md bg-surface-sunken px-2.5 py-1.5 font-de text-[0.95rem] font-semibold text-ink">
        {formula}
      </p>

      {noun ? (
        <p className="text-sm text-ink-muted">
          <span dir="ltr" lang="de" className="font-de font-semibold text-ink">
            {noun.article} {noun.word}
          </span>{' '}
          ← {GENDER_AR[noun.article]}
        </p>
      ) : null}

      <p className="text-[0.92rem] leading-7 text-ink-muted">
        <InlineMarkup text={noteAr} />
      </p>

      {withLink && info ? (
        // The popup is hidden from a screen reader (it repeats the sentence's description) and opens on hover or tap,
        // so the link is for a pointer. The story's legend holds the same links for the keyboard.
        <Link
          to={info.href}
          tabIndex={-1}
          className="inline-flex items-center gap-1 text-sm font-semibold text-accent underline-offset-4 hover:underline"
        >
          {info.linkAr}
          <ChevronLeft size={15} aria-hidden="true" />
        </Link>
      ) : null}
    </section>
  )
}

/** One hint of a phrase: the rule it belongs to and, when the phrase also holds an adjective ending, that rule too. */
export function GrammarHintCard({ hint, showPhrase = false }: GrammarHintCardProps) {
  return (
    <div className="space-y-3">
      {showPhrase ? (
        <p dir="ltr" lang="de" className="font-de text-[1rem] font-semibold text-ink">
          {hint.phrase}
        </p>
      ) : null}

      <HintSection topic={hint.topic} formula={hint.formula} noteAr={hint.noteAr} noun={hint.noun} withLink />

      {hint.adjective ? (
        <div className="border-t border-border pt-3">
          <HintSection topic="Adjektivdeklination" formula={hint.adjective.formula} noteAr={hint.adjective.noteAr} withLink={!hint.topic} />
        </div>
      ) : null}
    </div>
  )
}
