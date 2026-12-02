import { BookOpenText, Check, ClipboardCheck, Clock, MessagesSquare, Play } from 'lucide-react'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'

import { HUE_SOFT, Illustration } from '@/components/art'
import { Badge } from '@/components/ui'
import { formatPercent } from '@/features/dictation/format'
import { TopicChip } from '@/features/grammarHints/TopicChip'
import { LevelMark } from '@/features/levels/LevelMark'
import { categoryTone } from '@/features/reading/categoryTone'
import { cn } from '@/lib/cn'
import { getStoryGrammarTopics } from '@/lib/storyGrammar'
import { selectDictationProgress, useDictationStore } from '@/store/dictationStore'
import { selectStoryQuizProgress, useStoryQuizStore } from '@/store/storyQuizStore'
import type { Story } from '@/types'

import { storyTheme } from './storyTheme'

interface StoryCardProps {
  story: Story
}

/**
 * A story in the level's library: its picture on a tinted band, the title in both languages, what kind of text it is
 * and how long, the rules it practises, and what the learner has already done with it. The whole card is one link.
 */
export function StoryCard({ story }: StoryCardProps) {
  const isReading = story.kind === 'reading'
  const lineCount = story.segments.length
  const dictation = useDictationStore(selectDictationProgress(story.id))
  const quiz = useStoryQuizStore(selectStoryQuizProgress(story.id))
  const { scene, hue } = storyTheme(story)
  const topics = useMemo(() => getStoryGrammarTopics(story), [story])

  return (
    <Link
      to={`/levels/${story.level.toLowerCase()}/texts/${story.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-border-strong"
    >
      <span className={cn('relative block h-32 overflow-hidden sm:h-36', HUE_SOFT[hue])}>
        {story.image ? (
          <img src={story.image.src} alt="" className="h-full w-full object-cover" />
        ) : (
          <Illustration scene={scene} hue={hue} className="h-full w-full" />
        )}
        <LevelMark level={story.level} size="sm" className="absolute start-3 top-3 bg-surface" />
        <span
          aria-hidden="true"
          className="absolute end-3 bottom-3 grid size-11 place-items-center rounded-full bg-surface text-accent shadow-md transition-colors group-hover:bg-accent group-hover:text-accent-foreground"
        >
          <Play size={18} fill="currentColor" className="translate-x-px" />
        </span>
      </span>

      <span className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:p-5">
        <span className="space-y-1">
          <span dir="ltr" lang="de" className="display-de block text-start text-xl font-semibold text-ink [overflow-wrap:anywhere]">
            {story.titleDe}
          </span>
          <span dir="rtl" className="block font-semibold text-ink-muted">
            {story.titleAr}
          </span>
        </span>

        <span dir="rtl" className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
          <Badge tone={isReading ? categoryTone(story.category ?? '') : story.register === 'formal' ? 'primary' : 'neutral'}>
            {isReading ? <BookOpenText size={12} aria-hidden="true" /> : <MessagesSquare size={12} aria-hidden="true" />}
            {isReading ? story.category : story.register === 'formal' ? 'أسلوب رسمي' : 'أسلوب غير رسمي'}
          </Badge>
          <span className="flex items-center gap-1.5 text-xs text-ink-muted">
            {isReading ? (
              <>
                <Clock size={13} aria-hidden="true" />
                <span className="tnum">{story.estimatedMinutes}</span> دقائق
              </>
            ) : (
              <>
                <span className="tnum">{lineCount}</span> جمل
              </>
            )}
          </span>
        </span>

        {topics.length > 0 ? (
          <span className="flex flex-wrap gap-1.5">
            <span className="sr-only">قواعد في هذا النص:</span>
            {topics.map(({ topic }) => (
              <TopicChip key={topic} topic={topic} className="px-2 py-0.5 text-xs" />
            ))}
          </span>
        ) : null}

        {quiz || dictation?.completed ? (
          <span dir="rtl" className="mt-auto flex flex-wrap items-center gap-2 pt-1">
            {quiz ? (
              <Badge tone="success">
                <ClipboardCheck size={12} aria-hidden="true" />
                اختبار {formatPercent(quiz.bestAccuracy)}
              </Badge>
            ) : null}
            {dictation?.completed ? (
              <Badge tone="success">
                <Check size={12} aria-hidden="true" />
                إملاء {formatPercent(dictation.bestAccuracy)}
              </Badge>
            ) : null}
          </span>
        ) : null}
      </span>
    </Link>
  )
}
