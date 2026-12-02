import { describe, expect, it } from 'vitest'

import { getLesson } from '@/lib/curriculum'
import { getRoadmapEntry, isRulePublished } from '@/lib/grammarRoadmap'
import type { CEFRLevel } from '@/types'

import { ADJECTIVE_AFTER, HINT_TOPIC_ORDER, HINT_TOPICS, KONJUNKTIV_FORMS } from './grammarHints'

describe('the rules a grammar hint can name', () => {
  it('lists the five rules, once each', () => {
    expect([...HINT_TOPIC_ORDER].sort()).toEqual(Object.keys(HINT_TOPICS).sort())
    expect(HINT_TOPIC_ORDER).toHaveLength(5)
  })

  it.each(HINT_TOPIC_ORDER)('%s links to a page that exists', (topic) => {
    const { href } = HINT_TOPICS[topic]
    const rule = /^\/grammar\/(a1|a2|b1|b2)\/([\w-]+)$/.exec(href)
    const lesson = /^\/lessons\/(a1|a2|b1|b2)\/([\w-]+)$/.exec(href)
    expect(rule ?? lesson, `${topic}: ${href}`).not.toBeNull()

    if (rule) {
      const entry = getRoadmapEntry(rule[1].toUpperCase() as CEFRLevel, rule[2])
      expect(entry, `${topic}: no such rule in the roadmap`).toBeDefined()
      expect(isRulePublished(entry!.number), `${topic}: the rule is not published yet`).toBe(true)
    } else if (lesson) {
      expect(getLesson(lesson[1].toUpperCase() as CEFRLevel, lesson[2]), `${topic}: no such lesson`).toBeDefined()
    }
  })
})

describe('the adjective endings', () => {
  it('has, for every determiner, only endings an adjective can take there', () => {
    for (const [determiner, rules] of Object.entries(ADJECTIVE_AFTER)) {
      expect(rules.length, determiner).toBeGreaterThan(0)
      expect(new Set(rules.map((rule) => rule.ending)).size, `${determiner}: an ending twice`).toBe(rules.length)
    }
  })

  it('pins the cells a learner meets most', () => {
    const endings = (determiner: string) => ADJECTIVE_AFTER[determiner]?.map((rule) => rule.ending)
    expect(endings('der')).toEqual(['e', 'en'])
    expect(endings('die')).toEqual(['e', 'en'])
    expect(endings('das')).toEqual(['e'])
    expect(endings('den')).toEqual(['en'])
    expect(endings('dem')).toEqual(['en'])
    expect(endings('des')).toEqual(['en'])
    // "ein" does not show the gender, so its adjective does: ein neuer Tisch, ein neues Haus — and "eine" shows it.
    expect(endings('ein')).toEqual(['er', 'es'])
    expect(endings('eine')).toEqual(['e'])
    expect(endings('einen')).toEqual(['en'])
    expect(endings('einem')).toEqual(['en'])
    expect(endings('einer')).toEqual(['en'])
    expect(endings('eines')).toEqual(['en'])
    // Only the words that have a plural take -en after the feminine form: "keine guten Freunde", not "eine guten".
    expect(endings('keine')).toEqual(['e', 'en'])
    expect(endings('meine')).toEqual(['e', 'en'])
  })

  it('marks as "carries the gender" exactly the ein-words without an ending', () => {
    const carrying = Object.entries(ADJECTIVE_AFTER)
      .filter(([, rules]) => rules.some((rule) => rule.carriesGender))
      .map(([determiner]) => determiner)
      .sort()
    expect(carrying).toEqual(['dein', 'ein', 'euer', 'ihr', 'kein', 'mein', 'sein', 'unser'])
  })

  it('declines unser and euer the way the grammar does', () => {
    for (const form of ['unsere', 'unseren', 'unserem', 'unserer', 'unseres', 'eure', 'euren', 'eurem', 'eurer', 'eures']) {
      expect(ADJECTIVE_AFTER[form], form).toBeDefined()
    }
  })
})

describe('the Konjunktiv II forms', () => {
  it('holds the four verbs the polite forms come from, four persons each', () => {
    const byVerb = new Map<string, string[]>()
    for (const [form, rule] of Object.entries(KONJUNKTIV_FORMS)) byVerb.set(rule.verb, [...(byVerb.get(rule.verb) ?? []), form])
    expect(Object.fromEntries(byVerb)).toEqual({
      haben: ['hätte', 'hättest', 'hätten', 'hättet'],
      können: ['könnte', 'könntest', 'könnten', 'könntet'],
      werden: ['würde', 'würdest', 'würden', 'würdet'],
      sein: ['wäre', 'wärst', 'wären', 'wärt'],
    })
  })

  it('leaves out every form that is also an indicative Präteritum', () => {
    for (const form of ['sollte', 'wollte', 'konnte', 'wurde', 'war', 'hatte', 'möchte']) expect(KONJUNKTIV_FORMS[form], form).toBeUndefined()
  })

  it('writes every note in Arabic, with its [[…]] marks closed', () => {
    for (const [form, rule] of Object.entries(KONJUNKTIV_FORMS)) {
      expect(rule.noteAr, form).toMatch(/\p{Script=Arabic}/u)
      expect((rule.noteAr.match(/\[\[/g) ?? []).length, form).toBe((rule.noteAr.match(/\]\]/g) ?? []).length)
    }
  })
})
