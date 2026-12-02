import type { GermanArticle } from './vocabulary'

/** The case a hint explains, when one does. */
export type HintCase = 'Dativ' | 'Akkusativ' | 'Genitiv'

/**
 * What a hint is about: one of the three cases, the ending of an adjective after an article, or the polite
 * Konjunktiv II forms ("hätte gern", "könnten Sie"). The popup shows it as the rule's name, so a learner
 * sees at a glance which rule is at work.
 */
export type HintTopic = HintCase | 'Adjektivdeklination' | 'Konjunktiv'

/** The ending of an adjective inside a hinted phrase ("dem neuen Haus" → -en), explained next to the case. */
export interface AdjectiveNote {
  /** The adjective as written, e.g. "neuen". */
  word: string
  /** The ending, without the hyphen: "en". */
  ending: string
  /** One line, left-to-right: "dem + -en → dem neuen Haus". */
  formula: string
  /** Brief Arabic explanation. Uses the `[[German]]` inline markup. */
  noteAr: string
}

/**
 * A short "why this form?" note attached to a phrase of a German sentence,
 * e.g. `zur Arbeit` (zu + der) or `dem Frühstück` (nach + Dativ).
 */
export interface GrammarHint {
  /** Which rule produced the hint — stable, so tests and analytics can refer to it. */
  ruleId: string
  /** Character offsets into the sentence: `text.slice(start, end) === phrase`. */
  start: number
  end: number
  phrase: string
  /** The formula in one line, written left-to-right (e.g. "zu + der → zur"). */
  formula: string
  grammarCase?: HintCase
  /** The rule the hint belongs to. Equals `grammarCase` for a case hint; absent for a fixed phrase that is no rule. */
  topic?: HintTopic
  /** Brief Arabic explanation (one or two sentences). Uses the `[[German]]` inline markup. */
  noteAr: string
  /** The noun of the phrase and its article, when the vocabulary knows it and it agrees with the form. */
  noun?: { word: string; article: GermanArticle }
  /** Set when the phrase also holds an adjective whose ending is worth explaining ("dem neuen Haus"). */
  adjective?: AdjectiveNote
}

/** Looks up the article of a noun (`"Frühstück"` → `"das"`), or `undefined` when it is not known for sure. */
export type ArticleLookup = (noun: string) => GermanArticle | undefined

/** Whether a word (without its ending) is a known adjective: "neu" for "neuen". Absent: adjectives are not looked for. */
export type AdjectiveLookup = (stem: string) => boolean
