import { describe, expect, it } from 'vitest'

import { getStoriesForLevel } from '@/lib/stories'
import { describeHints, findGrammarHints, splitByHints } from '@/lib/grammarHints'
import type { ArticleLookup, GermanArticle } from '@/types'

const phrases = (text: string, lookup?: ArticleLookup) => findGrammarHints(text, lookup).map((hint) => hint.phrase)

describe('findGrammarHints — the two phrases that started this feature', () => {
  const hints = findGrammarHints('Nach dem Frühstück gehe ich zur Arbeit.')

  it('marks "dem Frühstück" and "zur Arbeit", in reading order', () => {
    expect(hints.map((hint) => hint.phrase)).toEqual(['dem Frühstück', 'zur Arbeit'])
  })

  it('explains "dem" by the preposition before it', () => {
    expect(hints[0]).toMatchObject({ ruleId: 'dative-masc-neut', formula: 'nach + Dativ → dem', grammarCase: 'Dativ' })
    expect(hints[0].noteAr).toContain('[[nach]]')
  })

  it('explains "zur" as zu + der, with the Dativ reason', () => {
    expect(hints[1]).toMatchObject({ ruleId: 'contraction', formula: 'zu + der → zur', grammarCase: 'Dativ' })
    expect(hints[1].noteAr).toContain('zu + der = zur')
  })
})

describe('findGrammarHints — offsets', () => {
  it('points exactly at the phrase and never overlaps', () => {
    const text = 'Am Abend komme ich nach Hause und trinke einen Kaffee im Garten.'
    const hints = findGrammarHints(text)
    expect(hints.length).toBeGreaterThan(3)
    hints.forEach((hint, position) => {
      expect(text.slice(hint.start, hint.end)).toBe(hint.phrase)
      if (position > 0) expect(hint.start).toBeGreaterThanOrEqual(hints[position - 1].end)
    })
  })

  it('splitByHints gives the original text back', () => {
    const text = 'Nach dem Frühstück gehe ich zur Arbeit.'
    const parts = splitByHints(text, findGrammarHints(text))
    expect(parts.map((part) => part.text).join('')).toBe(text)
    expect(parts.filter((part) => part.type === 'hint')).toHaveLength(2)
  })

  it('describes the hints in plain text for a screen reader, without the inline markup', () => {
    const description = describeHints(findGrammarHints('Ich gehe zur Arbeit.'))
    // The description names the rule, so a screen-reader user hears "Dativ" without hovering anything.
    expect(description).toContain('zur Arbeit (Dativ):')
    expect(description).not.toContain('[[')
  })

  it('also names the adjective ending when the phrase has one', () => {
    const description = describeHints(findGrammarHints('Wir wohnen im neuen Haus.', undefined, (stem) => stem === 'neu'))
    expect(description).toContain('im neuen Haus (Dativ):')
    expect(description).toContain('Adjektivdeklination')
    expect(description).not.toContain('[[')
  })

  it('names Konjunktiv II for "hätte gern"', () => {
    expect(describeHints(findGrammarHints('Ich hätte gern einen Tee.'))).toContain('hätte gern (Konjunktiv II):')
  })
})

describe('findGrammarHints — contractions', () => {
  it.each([
    ['Ich gehe zum Arzt.', 'zum Arzt', 'zu + dem → zum'],
    ['Ich arbeite im Büro.', 'im Büro', 'in + dem → im'],
    ['Wir treffen uns am Montag.', 'am Montag', 'an + dem → am'],
    ['Er ist beim Bäcker.', 'beim Bäcker', 'bei + dem → beim'],
    ['Das Buch ist vom Lehrer.', 'vom Lehrer', 'von + dem → vom'],
    ['Ich gehe ins Kino.', 'ins Kino', 'in + das → ins'],
    ['Das ist fürs Frühstück.', 'fürs Frühstück', 'für + das → fürs'],
  ])('%s', (sentence, phrase, formula) => {
    const [hint] = findGrammarHints(sentence)
    expect(hint.phrase).toBe(phrase)
    expect(hint.formula).toBe(formula)
  })

  it('includes an adjective between the contraction and its noun', () => {
    expect(phrases('Wir wohnen im neuen Haus.')).toEqual(['im neuen Haus'])
    expect(phrases('Ich gehe ins neue Kino.')).toEqual(['ins neue Kino'])
  })

  it('works at the start of a sentence', () => {
    expect(phrases('Zur Arbeit fahre ich mit dem Bus.')).toEqual(['Zur Arbeit', 'dem Bus'])
  })

  it('does not treat the superlative "am besten" as a contraction', () => {
    expect(phrases('Ich lerne am besten am Morgen.')).toEqual(['am Morgen'])
    expect(phrases('Ich esse am liebsten Pizza.')).toEqual([])
    expect(phrases('Er läuft am schnellsten.')).toEqual([])
  })
})

describe('findGrammarHints — Dativ', () => {
  it('uses the preposition in the explanation for dem / einem / meinem', () => {
    expect(findGrammarHints('Ich fahre mit dem Zug.')[0].formula).toBe('mit + Dativ → dem')
    expect(findGrammarHints('Sie wohnt bei einem Freund.')[0].formula).toBe('bei + Dativ → einem')
    expect(findGrammarHints('Er spricht von meinem Bruder.')[0].formula).toBe('von + Dativ → meinem')
  })

  it('explains a two-way preposition + dem as Dativ', () => {
    const [hint] = findGrammarHints('Das Buch liegt auf dem Tisch.')
    expect(hint).toMatchObject({ phrase: 'dem Tisch', formula: 'auf + Dativ → dem' })
    expect(hint.noteAr).toContain('حرف جر متغيّر')
  })

  it('gives "dem" without a preposition a general Dativ note', () => {
    const [hint] = findGrammarHints('Ich helfe dem Kind.')
    expect(hint).toMatchObject({ phrase: 'dem Kind', formula: 'dem = Dativ' })
  })

  it('marks feminine "der" only right after a preposition', () => {
    expect(phrases('Ich komme aus der Schule.')).toEqual(['der Schule'])
    expect(phrases('Wir wohnen in meiner Stadt.')).toEqual(['meiner Stadt'])
    // "der" as the subject article is not a Dativ.
    expect(phrases('Der Mann kommt aus Berlin.')).toEqual([])
  })

  it('marks the plural after a Dativ preposition', () => {
    const [hint] = findGrammarHints('Ich spiele mit meinen Freunden.')
    expect(hint).toMatchObject({ ruleId: 'dative-plural', phrase: 'meinen Freunden', formula: 'mit + Dativ Plural → meinen' })
  })

  it('explains the -n of a plural noun after a number', () => {
    const [hint] = findGrammarHints('Ich wohne seit zwei Jahren hier.')
    expect(hint).toMatchObject({ ruleId: 'dative-number', phrase: 'zwei Jahren' })
    expect(phrases('Ich habe zwei Autos.')).toEqual([])
    expect(phrases('Wir haben zwei Hunde.')).toEqual([])
  })

  it('gives the governing preposition to the second phrase after "und"', () => {
    const hints = findGrammarHints('Das Schlafzimmer ist zwischen dem Bad und dem Arbeitszimmer.')
    expect(hints.map((hint) => hint.formula)).toEqual(['zwischen + Dativ → dem', 'zwischen + Dativ → dem'])
  })

  it('stays silent when "dem" cannot be explained', () => {
    // Relative pronoun, not an article before a noun.
    expect(phrases('Der Mann, mit dem ich spreche, ist nett.')).toEqual([])
    // "Sie" is the formal pronoun, not a noun.
    expect(phrases('Ist das der Ort, bei dem Sie arbeiten?')).toEqual([])
    // An Akkusativ preposition cannot take "dem".
    expect(phrases('Das ist für dem Kind.')).toEqual([])
  })
})

describe('findGrammarHints — Akkusativ', () => {
  it('marks "einen" as masculine Akkusativ', () => {
    const [hint] = findGrammarHints('Danach trinke ich einen Kaffee.')
    expect(hint).toMatchObject({ ruleId: 'accusative-masculine', phrase: 'einen Kaffee', grammarCase: 'Akkusativ' })
  })

  it('says that "es gibt" always takes the Akkusativ', () => {
    const [hint] = findGrammarHints('Es gibt einen Park in der Nähe.')
    expect(hint.noteAr).toContain('es gibt')
  })

  it('marks "den" after an Akkusativ preposition, and only there', () => {
    expect(findGrammarHints('Das ist für den Kurs.')[0].formula).toBe('für + Akkusativ → den')
    // Without a preposition "den" could be a Dativ plural ("Ich helfe den Kindern"), so no hint.
    expect(phrases('Ich sehe den Mann.')).toEqual([])
    expect(phrases('Ich helfe den Kindern.')).toEqual([])
  })

  it('explains die/das after a two-way preposition only with a verb of movement', () => {
    expect(findGrammarHints('Ich gehe in die Stadt.')[0]).toMatchObject({ ruleId: 'accusative-direction', phrase: 'die Stadt' })
    expect(phrases('Er stellt das Buch auf das Regal.')).toEqual(['das Regal'])
    expect(phrases('Das Buch ist in die Stadt.')).toEqual([])
  })

  it('finds the movement even when the verb closes the sentence (Perfekt)', () => {
    expect(phrases('Zur Mittagspause sind wir zusammen in die Kantine gegangen.')).toEqual(['Zur Mittagspause', 'die Kantine'])
  })

  it('does not call a verb-bound preposition a direction', () => {
    expect(phrases('Ich denke an die Arbeit.')).toEqual([])
    expect(phrases('Ich gehe nach Hause und freue mich auf das Wochenende.')).toEqual(['nach Hause'])
  })

  it('marks "den" after a two-way preposition only when the noun is known to be masculine', () => {
    const sentence = 'Wir fahren in den Park.'
    expect(phrases(sentence)).toEqual([])
    expect(phrases(sentence, (noun) => (noun === 'Park' ? 'der' : undefined))).toEqual(['den Park'])
    // "in den Ferien" is a Dativ plural: it must never be called a direction.
    expect(phrases('Wir fahren in den Ferien nach Berlin.', () => 'die')).toEqual([])
  })
})

describe('findGrammarHints — Genitiv', () => {
  it('marks "des" and names the preposition when there is one', () => {
    expect(findGrammarHints('Wir wohnen in der Nähe des Parks.').map((hint) => hint.phrase)).toEqual(['der Nähe', 'des Parks'])
    expect(findGrammarHints('Wegen des Wetters bleiben wir hier.')[0].formula).toBe('wegen + Genitiv → des')
    expect(findGrammarHints('Die Farbe des Autos ist rot.')[0].formula).toBe('der / das → des (Genitiv)')
  })
})

describe('findGrammarHints — fixed phrases', () => {
  it.each([
    ['Ich gehe nach Hause.', 'nach Hause'],
    ['Ich bleibe zu Hause.', 'zu Hause'],
    ['Zu Hause esse ich gern.', 'Zu Hause'],
    ['Ich gehe zu Fuß.', 'zu Fuß'],
    ['Ich esse um zwölf Uhr zu Mittag.', 'zu Mittag'],
    ['Guten Morgen!', 'Guten Morgen'],
    ['Guten Appetit!', 'Guten Appetit'],
  ])('%s', (sentence, phrase) => {
    expect(phrases(sentence)).toEqual([phrase])
  })

  it('tells "nach Hause" and "zu Hause" apart', () => {
    expect(findGrammarHints('Ich gehe nach Hause.')[0].noteAr).toContain('اتجاه')
    expect(findGrammarHints('Ich bin zu Hause.')[0].noteAr).toContain('Wo؟')
  })
})

describe('findGrammarHints — the noun', () => {
  const articles: Record<string, GermanArticle | undefined> = { Frühstück: 'das', Arbeit: 'die', Park: 'der' }
  const lookup: ArticleLookup = (noun) => articles[noun]

  it('names the noun and its article when the vocabulary agrees with the form', () => {
    const [dem, zur] = findGrammarHints('Nach dem Frühstück gehe ich zur Arbeit.', lookup)
    expect(dem.noun).toEqual({ word: 'Frühstück', article: 'das' })
    expect(zur.noun).toEqual({ word: 'Arbeit', article: 'die' })
  })

  it('leaves the article out when it contradicts the form (better no claim than a wrong one)', () => {
    const [zum] = findGrammarHints('Ich gehe zum Arbeit.', () => 'die')
    expect(zum.noun).toBeUndefined()
  })

  it('finds a Genitiv noun by its base form ("Parks" → "Park")', () => {
    const hints = findGrammarHints('Wir wohnen in der Nähe des Parks.', lookup)
    expect(hints[1].noun).toEqual({ word: 'Parks', article: 'der' })
  })
})

describe('findGrammarHints — the whole curriculum', () => {
  const sentences = (['A1', 'A2'] as const).flatMap((level) => getStoriesForLevel(level).flatMap((story) => story.segments.map((segment) => ({ story, text: segment.text }))))

  it('finds hints in the existing stories', () => {
    const total = sentences.reduce((count, { text }) => count + findGrammarHints(text).length, 0)
    expect(total).toBeGreaterThan(50)
  })

  it('every hint is well-formed: inside the sentence, in order, with a formula and an Arabic note', () => {
    for (const { story, text } of sentences) {
      const hints = findGrammarHints(text)
      hints.forEach((hint, position) => {
        const where = `${story.id}: ${text}`
        expect(text.slice(hint.start, hint.end), where).toBe(hint.phrase)
        expect(hint.formula.trim(), where).not.toBe('')
        expect(hint.noteAr, where).toMatch(/\p{Script=Arabic}/u)
        // Every [[…]] is closed, so the popup never shows a stray bracket.
        expect((hint.noteAr.match(/\[\[/g) ?? []).length, where).toBe((hint.noteAr.match(/\]\]/g) ?? []).length)
        if (position > 0) expect(hint.start, where).toBeGreaterThanOrEqual(hints[position - 1].end)
      })
    }
  })
})

// ---- Adjektivdeklination ---------------------------------------------------------

const KNOWN_ADJECTIVES = new Set(['neu', 'groß', 'alt', 'gut', 'teuer', 'dunkel', 'frisch'])
const isAdjective = (stem: string) => KNOWN_ADJECTIVES.has(stem)
const withAdjectives = (text: string, lookup?: ArticleLookup) => findGrammarHints(text, lookup, isAdjective)

describe('findGrammarHints — adjective endings', () => {
  it('explains -e after "der" for a masculine Nominativ, and says it is the Adjektivdeklination', () => {
    const [hint] = withAdjectives('Der neue Lehrer ist nett.')
    expect(hint.phrase).toBe('Der neue Lehrer')
    expect(hint.topic).toBe('Adjektivdeklination')
    expect(hint.formula).toBe('der + -e → Der neue Lehrer')
    expect(hint.noteAr).toContain('مذكر مفرد، Nominativ')
  })

  it('says that "ein" cannot show the gender, so the adjective does: ein neuer / ein neues', () => {
    const masculine = withAdjectives('Das ist ein neuer Tisch.')[0]
    expect(masculine.phrase).toBe('ein neuer Tisch')
    expect(masculine.noteAr).toContain('وحدها لا تدلّ على الجنس')
    expect(masculine.noteAr).toContain('مذكر مفرد')

    const neuter = withAdjectives('Ich habe ein neues Handy.')[0]
    expect(neuter.phrase).toBe('ein neues Handy')
    expect(neuter.noteAr).toContain('محايد مفرد')
  })

  it('reads two adjectives with the same ending as one phrase', () => {
    expect(withAdjectives('Das ist eine große neue Wohnung.').map((hint) => hint.phrase)).toEqual(['eine große neue Wohnung'])
  })

  it('keeps the case hint of a phrase and adds the ending to it: "im neuen Haus" is Dativ and has an -en', () => {
    const [hint] = withAdjectives('Wir wohnen im neuen Haus.')
    expect(hint.phrase).toBe('im neuen Haus')
    expect(hint.topic).toBe('Dativ')
    expect(hint.adjective?.ending).toBe('en')
    expect(hint.adjective?.formula).toBe('im (in + dem) + -en → im neuen Haus')
  })

  it('explains the ending of "einen guten Freund" next to its Akkusativ', () => {
    const [hint] = withAdjectives('Ich habe einen guten Freund.')
    expect(hint.topic).toBe('Akkusativ')
    expect(hint.adjective?.ending).toBe('en')
  })

  it('recognises the adjectives that lose an e: teuer → teure, dunkel → dunkle', () => {
    expect(withAdjectives('Das ist die teure Jacke.').map((hint) => hint.phrase)).toEqual(['die teure Jacke'])
    expect(withAdjectives('Ich mag die dunkle Farbe.').map((hint) => hint.phrase)).toEqual(['die dunkle Farbe'])
  })

  it('says nothing for a word that only looks like an adjective', () => {
    expect(withAdjectives('Die haben Kinder.')).toEqual([])
    expect(withAdjectives('Die machen Hausaufgaben.')).toEqual([])
  })

  it('says nothing when the ending does not fit the determiner, or the adjectives disagree', () => {
    expect(withAdjectives('Das ist der neuer Lehrer.')).toEqual([])
    expect(withAdjectives('Das ist eine große neuer Wohnung.')).toEqual([])
  })

  it('says nothing when the vocabulary knows the noun with another article than the ending implies', () => {
    const lookup: ArticleLookup = (noun) => (noun === 'Haus' ? 'das' : undefined)
    expect(withAdjectives('Das ist der neue Haus.', lookup)).toEqual([])
    expect(withAdjectives('Das ist das neue Haus.', lookup).map((hint) => hint.phrase)).toEqual(['das neue Haus'])
  })

  it('looks for no adjectives when it is given no list of them', () => {
    expect(findGrammarHints('Der neue Lehrer ist nett.')).toEqual([])
  })
})

// ---- Konjunktiv II ---------------------------------------------------------------

describe('findGrammarHints — the polite Konjunktiv II forms', () => {
  const topics = (text: string) => findGrammarHints(text).map((hint) => `${hint.phrase}|${hint.topic}`)

  it('marks "hätte gern" as one phrase', () => {
    expect(topics('Ich hätte gern einen Kaffee.')).toEqual(['hätte gern|Konjunktiv', 'einen Kaffee|Akkusativ'])
  })

  it('marks "würde gern", and "Könnten" at the start of a question', () => {
    expect(topics('Ich würde gern ins Kino gehen.')).toEqual(['würde gern|Konjunktiv', 'ins Kino|Akkusativ'])
    expect(topics('Könnten Sie mir bitte helfen?')).toEqual(['Könnten|Konjunktiv'])
  })

  it('names the verb the polite wish comes from, in the person that was written', () => {
    expect(findGrammarHints('Wir hätten gern einen Tisch.')[0].formula).toBe('haben → hätten gern (Konjunktiv II)')
    expect(findGrammarHints('Ich würde gern ins Kino gehen.')[0].formula).toBe('werden → würde gern + Infinitiv (Konjunktiv II)')
  })

  it('marks "wäre" and explains where it comes from', () => {
    const [hint] = findGrammarHints('Das wäre schön.')
    expect(hint.formula).toBe('sein → wäre (Konjunktiv II)')
    expect(hint.noteAr).toContain('Konjunktiv II من [[sein]]')
  })

  it('leaves out forms that are also the Präteritum, and the modal "möchte"', () => {
    expect(findGrammarHints('Er wollte gehen. Sie sollte kommen. Ich konnte nicht schlafen.')).toEqual([])
    expect(findGrammarHints('Ich möchte einen Tee.').map((hint) => hint.topic)).toEqual(['Akkusativ'])
  })
})

// ---- the Akkusativ of a masculine object -----------------------------------------

describe('findGrammarHints — "den Weg", "meinen Freund" as the object of a verb', () => {
  const masculine: ArticleLookup = (noun) => ({ Weg: 'der', Freund: 'der', Kaffee: 'der', Tisch: 'der', Frau: 'die', Haus: 'das' })[noun] as GermanArticle | undefined
  const marked = (text: string) => findGrammarHints(text, masculine).map((hint) => `${hint.phrase}|${hint.topic}`)

  it('marks a masculine noun the vocabulary knows, after "den" and the possessives', () => {
    expect(marked('Ich kenne den Weg schon gut.')).toEqual(['den Weg|Akkusativ'])
    expect(marked('Ich treffe meinen Freund im Park.')).toContain('meinen Freund|Akkusativ')
    expect(marked('Wir trinken den Kaffee im Zug.')).toContain('den Kaffee|Akkusativ')
  })

  it('says it is the masculine form: den, because the noun is der', () => {
    const [hint] = findGrammarHints('Ich kenne den Weg schon gut.', masculine)
    expect(hint.formula).toBe('der → den (Akkusativ)')
    expect(hint.noun).toEqual({ word: 'Weg', article: 'der' })
  })

  it('says nothing without a lookup, or for a noun the vocabulary does not know as masculine', () => {
    expect(findGrammarHints('Ich kenne den Weg schon gut.')).toEqual([])
    expect(marked('Ich helfe den Kindern.')).toEqual([])
    expect(marked('Ich kenne die Frau.')).toEqual([])
  })

  it('leaves a Dativ plural and a two-way preposition without movement alone — they are no Akkusativ', () => {
    expect(marked('Ich spiele mit meinen Freunden.')).toEqual(['meinen Freunden|Dativ'])
    expect(marked('Das Buch liegt auf den Tischen.')).toEqual([])
  })
})

describe('findGrammarHints — the Genitiv of a possessive', () => {
  it('marks "meines Bruders", "seines Vaters" and "unseres Hauses"', () => {
    expect(findGrammarHints('Das ist die Idee meines Bruders.').map((hint) => `${hint.phrase}|${hint.topic}`)).toEqual(['meines Bruders|Genitiv'])
    expect(findGrammarHints('Wir sprechen über das Alter seines Vaters.').map((hint) => hint.phrase)).toContain('seines Vaters')
    expect(findGrammarHints('Das ist der Garten unseres Hauses.')[0].formula).toBe('unser → unseres (Genitiv)')
  })

  it('reads an adjective between the possessive and the noun: "meines kleinen Bruders"', () => {
    expect(findGrammarHints('Das ist die Idee meines kleinen Bruders.').map((hint) => hint.phrase)).toEqual(['meines kleinen Bruders'])
  })
})

describe('findGrammarHints — a capital letter after a full stop inside one line', () => {
  it('still marks "Könnten", because it starts the second sentence of the line', () => {
    expect(findGrammarHints('Danke. Könnten Sie mir bitte helfen?').map((hint) => `${hint.phrase}|${hint.topic}`)).toEqual(['Könnten|Konjunktiv'])
    expect(findGrammarHints('Ja, das stimmt! Würden Sie das bitte aufschreiben?').map((hint) => hint.phrase)).toEqual(['Würden'])
  })

  it('does not mark a capitalised word in the middle of a sentence', () => {
    expect(findGrammarHints('Ich kenne eine Frau, Wäre heißt ihr Hund.')).toEqual([])
  })

  it('still marks an adjective ending in the second sentence of a line: "Gut. Der neue Lehrer kommt."', () => {
    expect(findGrammarHints('Gut. Der neue Lehrer kommt.', undefined, (stem) => stem === 'neu').map((hint) => hint.phrase)).toEqual(['Der neue Lehrer'])
  })
})
