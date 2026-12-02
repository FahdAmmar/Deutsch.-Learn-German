import type { LucideIcon } from 'lucide-react'
import { Gift, Link2, Sparkles, SpellCheck, Target } from 'lucide-react'

import type { Hue } from '@/components/art'
import type { HintTopic } from '@/types'

interface TopicStyle {
  icon: LucideIcon
  /** The colour of the rule. The marker under the phrase uses the same one (`hint-mark` in index.css). */
  hue: Hue
}

/** How each rule looks wherever it is named: the popup, the story's legend, the library's filter. */
export const TOPIC_STYLE: Readonly<Record<HintTopic, TopicStyle>> = {
  Akkusativ: { icon: Target, hue: 'teal' },
  Dativ: { icon: Gift, hue: 'violet' },
  Genitiv: { icon: Link2, hue: 'leaf' },
  Adjektivdeklination: { icon: SpellCheck, hue: 'marigold' },
  Konjunktiv: { icon: Sparkles, hue: 'rose' },
}
