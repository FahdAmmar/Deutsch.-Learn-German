import { HUE_BORDER, HUE_SOFT } from '@/components/art'
import { HINT_TOPICS } from '@/data/grammarHints'
import { cn } from '@/lib/cn'
import type { HintTopic } from '@/types'

import { TOPIC_STYLE } from './topicStyle'

interface TopicChipProps {
  topic: HintTopic
  /** A number shown after the name (how often the rule occurs). */
  count?: number
  className?: string
}

/** The name of a rule on a tile of its colour, with its icon: "Dativ", "Konjunktiv II". Say-it-in-words, never colour alone. */
export function TopicChip({ topic, count, className }: TopicChipProps) {
  const { icon: Icon, hue } = TOPIC_STYLE[topic]
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-sm font-semibold text-ink', HUE_SOFT[hue], HUE_BORDER[hue], className)}>
      <Icon size={15} strokeWidth={2.3} aria-hidden="true" />
      <span dir="ltr" lang="de">
        {HINT_TOPICS[topic].labelDe}
      </span>
      {count !== undefined ? <span className="tnum text-ink-muted">{count}</span> : null}
    </span>
  )
}
