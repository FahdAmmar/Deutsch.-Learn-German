import { getCurriculum } from '@/data/curriculum'
import { HINT_TOPIC_ORDER } from '@/data/grammarHints'
import { lookupAdjectiveStem } from '@/lib/adjectives'
import { findGrammarHints, topicsOfHint } from '@/lib/grammarHints'
import { lookupNounArticle } from '@/lib/nounArticles'
import type { HintTopic, Story } from '@/types'

export interface StoryTopicCount {
  topic: HintTopic
  /** How many phrases of the story carry a hint of this rule. */
  count: number
}

/** What the answer was computed from: the hints depend on the vocabulary that is loaded, which changes as levels load. */
let source: unknown
const cache = new Map<string, readonly StoryTopicCount[]>()

/**
 * The rules at work in a story and how often each one appears, in the order of `HINT_TOPIC_ORDER`. The library
 * lists them on every card and filters by them; the story page names them in its legend. A rule that does not
 * occur is not in the list.
 */
export function getStoryGrammarTopics(story: Story): readonly StoryTopicCount[] {
  const snapshot = getCurriculum()
  if (source !== snapshot) {
    cache.clear()
    source = snapshot
  }

  const cached = cache.get(story.id)
  if (cached) return cached

  const counts = new Map<HintTopic, number>()
  for (const segment of story.segments) {
    for (const hint of findGrammarHints(segment.text, lookupNounArticle, lookupAdjectiveStem)) {
      for (const topic of topicsOfHint(hint)) counts.set(topic, (counts.get(topic) ?? 0) + 1)
    }
  }

  const result = HINT_TOPIC_ORDER.filter((topic) => counts.has(topic)).map((topic) => ({ topic, count: counts.get(topic) ?? 0 }))
  cache.set(story.id, result)
  return result
}
