import { BookOpenText, MessagesSquare } from 'lucide-react'
import { useMemo, useState } from 'react'

import { IconPlate } from '@/components/art'
import { Button, EmptyState } from '@/components/ui'
import { HINT_TOPIC_ORDER } from '@/data/grammarHints'
import { TopicChip } from '@/features/grammarHints/TopicChip'
import { cn } from '@/lib/cn'
import { getStoryGrammarTopics } from '@/lib/storyGrammar'
import type { HintTopic, Story } from '@/types'

import { StoryCard } from './StoryCard'

interface StoryListProps {
  stories: Story[]
}

type KindFilter = 'all' | Story['kind']

const KIND_OPTIONS: readonly { id: KindFilter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'reading', label: 'نصوص' },
  { id: 'dialogue', label: 'محادثات' },
]

const filterButton = 'inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-semibold transition-colors pointer-coarse:min-h-11'

/**
 * The "texts & conversations" tab: reading texts first, then conversations. Two filters narrow the list — the kind
 * of text, and the rule it practises (Akkusativ, Dativ…) — so a learner can ask for "a conversation with Konjunktiv".
 */
export function StoryList({ stories }: StoryListProps) {
  const [kind, setKind] = useState<KindFilter>('all')
  const [topic, setTopic] = useState<HintTopic | null>(null)

  // How many of the stories practise each rule, for the filter chips; a rule no story has is not offered.
  const topicStories = useMemo(() => {
    const byTopic = new Map<HintTopic, number>()
    for (const story of stories) {
      for (const { topic: found } of getStoryGrammarTopics(story)) byTopic.set(found, (byTopic.get(found) ?? 0) + 1)
    }
    return byTopic
  }, [stories])

  if (stories.length === 0) {
    return <EmptyState title="لا توجد نصوص ولا محادثات بعد">ستظهر نصوص هذا المستوى ومحادثاته هنا.</EmptyState>
  }

  const shown = stories.filter(
    (story) => (kind === 'all' || story.kind === kind) && (topic === null || getStoryGrammarTopics(story).some((entry) => entry.topic === topic)),
  )
  const readings = shown.filter((story) => story.kind === 'reading')
  const dialogues = shown.filter((story) => story.kind === 'dialogue')
  const offered = HINT_TOPIC_ORDER.filter((candidate) => topicStories.has(candidate))
  const filtering = kind !== 'all' || topic !== null

  return (
    <div className="space-y-8">
      <div dir="rtl" className="space-y-3 rounded-2xl border border-border bg-surface p-4 sm:p-5">
        <div role="group" aria-label="نوع النص" className="flex flex-wrap gap-2">
          {KIND_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={kind === option.id}
              onClick={() => setKind(option.id)}
              className={cn(filterButton, kind === option.id ? 'border-accent bg-accent-muted text-accent' : 'border-border-strong text-ink hover:bg-surface-sunken')}
            >
              {option.label}
            </button>
          ))}
        </div>

        {offered.length > 0 ? (
          <div role="group" aria-label="القاعدة التي يتدرّب عليها النص" className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-ink-muted">قاعدة:</span>
            {offered.map((candidate) => (
              <button
                key={candidate}
                type="button"
                aria-pressed={topic === candidate}
                onClick={() => setTopic(topic === candidate ? null : candidate)}
                className={cn('rounded-full ring-offset-2 ring-offset-surface transition-shadow pointer-coarse:min-h-11', topic === candidate ? 'ring-2 ring-accent' : 'opacity-90 hover:opacity-100')}
              >
                <TopicChip topic={candidate} count={topicStories.get(candidate)} />
              </button>
            ))}
          </div>
        ) : null}

        <p role="status" className="text-sm text-ink-muted">
          {filtering ? (
            <>
              يظهر <span className="tnum font-semibold text-ink">{shown.length}</span> من <span className="tnum">{stories.length}</span>
            </>
          ) : (
            <>
              <span className="tnum font-semibold text-ink">{stories.length}</span> نصاً ومحادثة في هذا المستوى
            </>
          )}
        </p>
      </div>

      {shown.length === 0 ? (
        <EmptyState
          title="لا شيء يطابق هذا الاختيار"
          action={
            <Button
              variant="outline"
              onClick={() => {
                setKind('all')
                setTopic(null)
              }}
            >
              إظهار الكل
            </Button>
          }
        >
          جرّب نوعاً آخر من النصوص أو قاعدة أخرى.
        </EmptyState>
      ) : (
        <div className="space-y-10">
          <StoryGroup id="stories-readings" title="نصوص للقراءة" icon={BookOpenText} stories={readings} />
          <StoryGroup id="stories-dialogues" title="محادثات" icon={MessagesSquare} stories={dialogues} />
        </div>
      )}
    </div>
  )
}

function StoryGroup({ id, title, icon, stories }: { id: string; title: string; icon: typeof BookOpenText; stories: Story[] }) {
  if (stories.length === 0) return null

  return (
    <section aria-labelledby={id} className="space-y-4">
      <h2 id={id} className="flex items-center gap-3 font-sans text-xl font-bold text-ink">
        <IconPlate icon={icon} hue={id === 'stories-readings' ? 'coral' : 'teal'} size="sm" />
        {title}
        <span className="tnum rounded-md bg-surface-sunken px-2 py-0.5 text-sm font-semibold text-ink-muted">{stories.length}</span>
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stories.map((story) => (
          <li key={story.id}>
            <StoryCard story={story} />
          </li>
        ))}
      </ul>
    </section>
  )
}
