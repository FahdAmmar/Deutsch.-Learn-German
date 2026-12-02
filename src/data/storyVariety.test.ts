import { describe, expect, it } from 'vitest'

import { getStoriesForLevel } from '@/lib/stories'
import { getStoryGrammarTopics } from '@/lib/storyGrammar'
import type { HintTopic, Story } from '@/types'

/**
 * A reading text is not a drill for one rule: it shows the rules of its level side by side. A1 teaches two cases,
 * and the Akkusativ only shows on masculine nouns (einen Kaffee, den Hund), so an A1 text has to hold such nouns
 * as well as its Dativ phrases. An A2 text carries all five rules the hints name. The detector is deliberately
 * careful (it never marks a phrase it is unsure of), so a text that passes here really does contain the rule.
 */
const countsOf = (story: Story): Map<HintTopic, number> => new Map(getStoryGrammarTopics(story).map((entry) => [entry.topic, entry.count]))

const readings = (level: 'A1' | 'A2') => getStoriesForLevel(level).filter((story) => story.kind === 'reading')
/** The standalone conversations (the ones that belong to no lesson): long, realistic exchanges, not the short model dialogues of a lesson. */
const conversations = (level: 'A1' | 'A2') => getStoriesForLevel(level).filter((story) => story.kind === 'dialogue' && !story.lessonId)

describe('the reading texts are varied in grammar', () => {
  it.each(readings('A1').map((story) => [story.id, story] as const))('%s shows both A1 cases, at least twice each', (_id, story) => {
    const counts = countsOf(story)
    expect(counts.get('Akkusativ') ?? 0, 'Akkusativ').toBeGreaterThanOrEqual(2)
    expect(counts.get('Dativ') ?? 0, 'Dativ').toBeGreaterThanOrEqual(2)
  })

  it.each(readings('A2').map((story) => [story.id, story] as const))('%s shows all five rules', (_id, story) => {
    const counts = countsOf(story)
    for (const topic of ['Akkusativ', 'Dativ', 'Genitiv', 'Adjektivdeklination', 'Konjunktiv'] as const) {
      expect(counts.get(topic) ?? 0, topic).toBeGreaterThanOrEqual(1)
    }
  })

  it('does not hold an A1 text back with a rule A1 has not taught', () => {
    for (const story of readings('A1')) {
      const counts = countsOf(story)
      expect(counts.get('Genitiv') ?? 0, `${story.id} Genitiv`).toBe(0)
      expect(counts.get('Konjunktiv') ?? 0, `${story.id} Konjunktiv`).toBe(0)
    }
  })
})

describe('the standalone conversations are varied in grammar too', () => {
  it.each(conversations('A1').map((story) => [story.id, story] as const))('%s shows both A1 cases, at least twice each', (_id, story) => {
    const counts = countsOf(story)
    expect(counts.get('Akkusativ') ?? 0, 'Akkusativ').toBeGreaterThanOrEqual(2)
    expect(counts.get('Dativ') ?? 0, 'Dativ').toBeGreaterThanOrEqual(2)
    expect(counts.get('Genitiv') ?? 0, 'Genitiv').toBe(0)
    expect(counts.get('Konjunktiv') ?? 0, 'Konjunktiv').toBe(0)
  })
})

describe('the A2 standalone conversations show all five rules', () => {
  it.each(conversations('A2').map((story) => [story.id, story] as const))('%s', (_id, story) => {
    const counts = countsOf(story)
    for (const topic of ['Akkusativ', 'Dativ', 'Genitiv', 'Adjektivdeklination', 'Konjunktiv'] as const) {
      expect(counts.get(topic) ?? 0, topic).toBeGreaterThanOrEqual(1)
    }
  })
})
