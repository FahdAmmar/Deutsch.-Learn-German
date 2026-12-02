import { COMMON_ADJECTIVES } from '@/data/grammarHints'
import { getCurriculum } from '@/data/curriculum'
import { getAllVocabulary } from '@/lib/curriculum'
import type { AdjectiveLookup } from '@/types'

/**
 * The adjectives a grammar hint may recognise: every adjective the vocabulary teaches, plus the usual ones in
 * `COMMON_ADJECTIVES`. The ending of "neuen" is only explained when "neu" is on this list, so a verb such as
 * "haben" in "die haben Kinder" can never be taken for an adjective.
 */

interface Index {
  /** The curriculum snapshot the index was built from; it changes whenever a level loads. */
  source: unknown
  stems: Set<string>
}

let index: Index | null = null

function build(): Index {
  const stems = new Set<string>(COMMON_ADJECTIVES)
  for (const item of getAllVocabulary()) {
    if (item.partOfSpeech !== 'adjective') continue
    // "gut / besser" is taught as "gut"; only a single word can be a stem.
    const word = item.word.split('/')[0].trim().toLowerCase()
    if (word && !/\s/.test(word)) stems.add(word)
  }
  return { source: getCurriculum(), stems }
}

export const lookupAdjectiveStem: AdjectiveLookup = (stem) => {
  if (index?.source !== getCurriculum()) index = build()
  return index.stems.has(stem)
}
