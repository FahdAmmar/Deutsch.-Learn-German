import type { GermanArticle, HintCase, HintTopic } from '@/types'

/**
 * Content behind the grammar hints (the dotted markers under phrases such as
 * "dem Frühstück" or "zur Arbeit"). `lib/grammarHints.ts` holds the matching
 * logic; everything a learner reads lives here.
 *
 * Only forms that are unambiguous are listed. When a form can be explained in
 * more than one way (e.g. "den" after a two-way preposition without a verb of
 * movement), it is left out on purpose: no hint is better than a wrong one.
 */

/** Prepositions that always take the Dativ. */
export const DATIVE_PREPOSITIONS: readonly string[] = ['aus', 'außer', 'bei', 'mit', 'nach', 'seit', 'von', 'zu']

/** Prepositions that always take the Akkusativ. */
export const ACCUSATIVE_PREPOSITIONS: readonly string[] = ['durch', 'für', 'gegen', 'ohne', 'um']

/** Two-way prepositions: Dativ for a fixed place or a time, Akkusativ for movement towards. */
export const TWO_WAY_PREPOSITIONS: readonly string[] = ['an', 'auf', 'hinter', 'in', 'neben', 'über', 'unter', 'vor', 'zwischen']

/** Prepositions that take the Genitiv. */
export const GENITIVE_PREPOSITIONS: readonly string[] = ['während', 'wegen', 'trotz', 'statt', 'außerhalb', 'innerhalb']

// ---- determiner forms (form → the form it comes from) ------------------------

/** Dativ, masculine and neuter singular. */
export const DATIVE_MASC_NEUT: Readonly<Record<string, string>> = {
  dem: 'der / das',
  einem: 'ein',
  keinem: 'kein',
  meinem: 'mein',
  deinem: 'dein',
  seinem: 'sein',
  ihrem: 'ihr',
  unserem: 'unser',
  eurem: 'euer',
  diesem: 'dieser / dieses',
  jedem: 'jeder / jedes',
}

/** Dativ, feminine singular. */
export const DATIVE_FEMININE: Readonly<Record<string, string>> = {
  der: 'die',
  einer: 'eine',
  keiner: 'keine',
  meiner: 'meine',
  deiner: 'deine',
  seiner: 'seine',
  ihrer: 'ihre',
  unserer: 'unsere',
  eurer: 'eure',
  dieser: 'diese',
  jeder: 'jede',
}

/** Dativ, plural. */
export const DATIVE_PLURAL: Readonly<Record<string, string>> = {
  den: 'die',
  meinen: 'meine',
  deinen: 'deine',
  seinen: 'seine',
  ihren: 'ihre',
  unseren: 'unsere',
  euren: 'eure',
  keinen: 'keine',
  diesen: 'diese',
}

/** Akkusativ, masculine singular — the only gender whose article changes in the Akkusativ. */
export const ACCUSATIVE_MASCULINE: Readonly<Record<string, string>> = {
  den: 'der',
  einen: 'ein',
  keinen: 'kein',
  meinen: 'mein',
  deinen: 'dein',
  seinen: 'sein',
  ihren: 'ihr',
  unseren: 'unser',
  euren: 'euer',
  diesen: 'dieser',
  jeden: 'jeder',
}

/** Genitiv, masculine and neuter singular. */
export const GENITIVE_MASC_NEUT: Readonly<Record<string, string>> = {
  des: 'der / das',
  eines: 'ein',
  // The possessives and "kein" have one genitive form for both genders, and no other reading: "meines" is never a Nominativ.
  keines: 'kein',
  meines: 'mein',
  deines: 'dein',
  seines: 'sein',
  ihres: 'ihr',
  unseres: 'unser',
  eures: 'euer',
}

/** Numerals that can precede a plural noun in the Dativ ("seit zwei Monaten"). */
export const PLURAL_NUMERALS: readonly string[] = [
  'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'zwanzig', 'dreißig', 'hundert',
]

// ---- sentence-level evidence -------------------------------------------------

/**
 * Verbs of movement or placing. A two-way preposition before "die"/"das" is
 * explained as "Wohin? → Akkusativ" only when one of these is in the sentence.
 * Exact forms, so "gehören" can never be mistaken for "gehen".
 */
export const MOTION_VERB_FORMS: readonly string[] = [
  'gehe', 'gehst', 'geht', 'gehen', 'ging', 'gingen', 'gegangen',
  'fahre', 'fährst', 'fährt', 'fahren', 'fuhr', 'fuhren', 'gefahren',
  'komme', 'kommst', 'kommt', 'kommen', 'kam', 'kamen', 'gekommen',
  'laufe', 'läufst', 'läuft', 'laufen', 'lief', 'liefen', 'gelaufen',
  'fliege', 'fliegst', 'fliegt', 'fliegen', 'flog', 'flogen', 'geflogen',
  'reise', 'reist', 'reisen', 'reiste', 'reisten', 'gereist',
  'stelle', 'stellst', 'stellt', 'stellen', 'stellte', 'gestellt',
  'lege', 'legst', 'legt', 'legen', 'legte', 'gelegt',
  'setze', 'setzt', 'setzen', 'setzte', 'gesetzt',
  'bringe', 'bringst', 'bringt', 'bringen', 'brachte', 'gebracht',
  'steige', 'steigst', 'steigt', 'steigen', 'stieg', 'gestiegen',
]

/**
 * Stems of verbs that take a fixed preposition ("denken an", "warten auf").
 * A sentence containing one is never given a "Wohin?" hint — the preposition
 * is bound to the verb there, not to a movement. Prefix match: a false
 * positive only means a hint is skipped.
 */
export const PREPOSITIONAL_VERB_STEMS: readonly string[] = ['denk', 'dachte', 'gedacht', 'wart', 'träum', 'freu', 'erinner', 'glaub', 'hoff', 'acht']

// ---- Arabic notes ------------------------------------------------------------

export interface ContractionRule {
  /** The preposition and article it is made of. */
  preposition: string
  article: 'dem' | 'der' | 'das'
  grammarCase: HintCase
  noteAr: string
}

export const CONTRACTIONS: Readonly<Record<string, ContractionRule>> = {
  zum: {
    preposition: 'zu',
    article: 'dem',
    grammarCase: 'Dativ',
    noteAr: '[[zu]] تأخذ دائمًا Dativ، والاسم هنا مذكر أو محايد ([[dem]])، فتندمج الكلمتان: [[zu + dem = zum]].',
  },
  zur: {
    preposition: 'zu',
    article: 'der',
    grammarCase: 'Dativ',
    noteAr: '[[zu]] تأخذ دائمًا Dativ، والاسم هنا مؤنث ([[die]] ← [[der]] في Dativ)، فتندمج الكلمتان: [[zu + der = zur]].',
  },
  im: {
    preposition: 'in',
    article: 'dem',
    grammarCase: 'Dativ',
    noteAr: '[[in]] حرف جر متغيّر، وهنا يأخذ Dativ (مكان ثابت Wo؟ أو وقت مثل [[im Mai]])، فتندمج [[in + dem]] في [[im]].',
  },
  am: {
    preposition: 'an',
    article: 'dem',
    grammarCase: 'Dativ',
    noteAr: '[[an]] حرف جر متغيّر، وهنا يأخذ Dativ (مكان ثابت Wo؟ أو يوم/وقت مثل [[am Montag]])، فتندمج [[an + dem]] في [[am]].',
  },
  beim: {
    preposition: 'bei',
    article: 'dem',
    grammarCase: 'Dativ',
    noteAr: '[[bei]] تأخذ دائمًا Dativ (عند / أثناء)، فتندمج [[bei + dem]] في [[beim]].',
  },
  vom: {
    preposition: 'von',
    article: 'dem',
    grammarCase: 'Dativ',
    noteAr: '[[von]] تأخذ دائمًا Dativ (من / عن)، فتندمج [[von + dem]] في [[vom]].',
  },
  ins: {
    preposition: 'in',
    article: 'das',
    grammarCase: 'Akkusativ',
    noteAr: '[[in]] حرف جر متغيّر؛ عادةً مع الحركة نحو مكان (Wohin؟) يأخذ Akkusativ، فتندمج [[in + das]] في [[ins]].',
  },
  ans: {
    preposition: 'an',
    article: 'das',
    grammarCase: 'Akkusativ',
    noteAr: '[[an]] حرف جر متغيّر؛ عادةً مع الحركة نحو مكان (Wohin؟) يأخذ Akkusativ، فتندمج [[an + das]] في [[ans]].',
  },
  aufs: {
    preposition: 'auf',
    article: 'das',
    grammarCase: 'Akkusativ',
    noteAr: '[[auf]] حرف جر متغيّر؛ عادةً مع الحركة نحو مكان (Wohin؟) يأخذ Akkusativ، فتندمج [[auf + das]] في [[aufs]].',
  },
  übers: {
    preposition: 'über',
    article: 'das',
    grammarCase: 'Akkusativ',
    noteAr: '[[über]] حرف جر متغيّر، وهنا يأخذ Akkusativ ([[das]])، فتندمج [[über + das]] في [[übers]].',
  },
  fürs: {
    preposition: 'für',
    article: 'das',
    grammarCase: 'Akkusativ',
    noteAr: '[[für]] تأخذ دائمًا Akkusativ، فتندمج [[für + das]] في [[fürs]].',
  },
  ums: {
    preposition: 'um',
    article: 'das',
    grammarCase: 'Akkusativ',
    noteAr: '[[um]] تأخذ دائمًا Akkusativ، فتندمج [[um + das]] في [[ums]].',
  },
  durchs: {
    preposition: 'durch',
    article: 'das',
    grammarCase: 'Akkusativ',
    noteAr: '[[durch]] تأخذ دائمًا Akkusativ، فتندمج [[durch + das]] في [[durchs]].',
  },
}

export interface FixedPhraseRule {
  id: string
  /** The words, written as they appear in a sentence. The first word may be capitalised at a sentence start. */
  words: readonly string[]
  formula: string
  grammarCase?: HintCase
  noteAr: string
}

const GREETING_NOUNS = ['Morgen', 'Tag', 'Abend', 'Appetit'] as const

export const FIXED_PHRASES: readonly FixedPhraseRule[] = [
  {
    id: 'nach-hause',
    words: ['nach', 'Hause'],
    formula: 'nach Hause = إلى البيت',
    noteAr: 'إلى البيت (اتجاه). عبارة ثابتة بلا أداة تعريف، و[[Hause]] بقايا Dativ قديم. وللمكان نقول [[zu Hause]] (في البيت).',
  },
  {
    id: 'zu-hause',
    words: ['zu', 'Hause'],
    formula: 'zu Hause = في البيت',
    noteAr: 'في البيت (مكان: Wo؟). عبارة ثابتة بلا أداة تعريف. وللاتجاه نقول [[nach Hause]] (إلى البيت).',
  },
  {
    id: 'zu-fuss',
    words: ['zu', 'Fuß'],
    formula: 'zu Fuß = مشيًا',
    noteAr: 'مشيًا على الأقدام. عبارة ثابتة بلا أداة تعريف، تُحفظ كما هي: [[zu Fuß gehen]].',
  },
  {
    id: 'zu-mittag',
    words: ['zu', 'Mittag'],
    formula: 'zu Mittag essen',
    noteAr: 'عبارة ثابتة بلا أداة تعريف: [[zu Mittag essen]] = تناول الغداء.',
  },
  {
    id: 'zu-abend',
    words: ['zu', 'Abend'],
    formula: 'zu Abend essen',
    noteAr: 'عبارة ثابتة بلا أداة تعريف: [[zu Abend essen]] = تناول العشاء.',
  },
  ...GREETING_NOUNS.map(
    (noun): FixedPhraseRule => ({
      id: `guten-${noun.toLowerCase()}`,
      words: ['Guten', noun],
      formula: `Guten ${noun} ← einen guten ${noun}`,
      grammarCase: 'Akkusativ',
      noteAr: `تحية مختصرة من [[Ich wünsche dir einen guten ${noun}]]: الاسم مذكر ومفعول به، لذلك ينتهي [[gut]] بـ -en (Akkusativ).`,
    }),
  ),
]

// ---- the rules a hint can belong to -----------------------------------------

export interface HintTopicInfo {
  labelDe: string
  /** The question the case answers, in German. Absent for a topic that is no case. */
  questionDe?: string
  /** What the rule is about, in a few Arabic words. */
  aboutAr: string
  /** Where the learner reads the rule: a grammar rule page or a lesson of the course. */
  href: string
  /** The link's text. */
  linkAr: string
}

/**
 * The five rules the popup names. `data/grammarHints.test.ts` checks that every link leads to a page that exists, so
 * a renamed slug cannot leave the popup pointing nowhere.
 */
export const HINT_TOPICS: Readonly<Record<HintTopic, HintTopicInfo>> = {
  Akkusativ: { labelDe: 'Akkusativ', questionDe: 'Wen? Was?', aboutAr: 'المفعول به المباشر', href: '/grammar/a1/09-akkusativ', linkAr: 'قاعدة Akkusativ' },
  Dativ: { labelDe: 'Dativ', questionDe: 'Wem?', aboutAr: 'المفعول غير المباشر، وما بعد حروف الجر', href: '/grammar/a1/15-dativ', linkAr: 'قاعدة Dativ' },
  Genitiv: { labelDe: 'Genitiv', questionDe: 'Wessen?', aboutAr: 'الانتماء والملكية', href: '/grammar/a2/33-genitiv', linkAr: 'قاعدة Genitiv' },
  Adjektivdeklination: { labelDe: 'Adjektivdeklination', aboutAr: 'نهاية الصفة قبل الاسم', href: '/grammar/a2/25-adjektivdeklination', linkAr: 'قاعدة تصريف الصفات' },
  Konjunktiv: { labelDe: 'Konjunktiv II', aboutAr: 'الطلب المهذّب والتمنّي', href: '/lessons/a2/hoefliche-bitten', linkAr: 'درس الطلبات المهذّبة' },
}

/** The order the rules are listed in (a legend, a filter): the cases first, then the rest. */
export const HINT_TOPIC_ORDER: readonly HintTopic[] = ['Akkusativ', 'Dativ', 'Genitiv', 'Adjektivdeklination', 'Konjunktiv']

// ---- adjective endings ---------------------------------------------------------

export interface AdjectiveEnding {
  ending: 'e' | 'en' | 'er' | 'es'
  /** What determiner and ending together say: the gender, the number and the case. */
  whoAr: string
  /** The determiner does not show the gender (ein, kein, mein…), so the adjective's ending does. */
  carriesGender?: true
  /** The article of the noun, when this pair says it for certain. A noun the vocabulary knows to be different means: say nothing. */
  articles?: readonly GermanArticle[]
}

/**
 * Which endings an adjective takes after a determiner, and what each one says. Only pairs that are certain are
 * listed ("der" + -e is a masculine Nominativ; "der" + -en is feminine Dativ/Genitiv or a plural Genitiv). Anything
 * else — a determiner not in the list, an ending that does not fit — gets no hint.
 */
const ADJECTIVE_AFTER_DEFINITE: Record<string, readonly AdjectiveEnding[]> = {
  der: [
    { ending: 'e', whoAr: 'مذكر مفرد، Nominativ', articles: ['der'] },
    { ending: 'en', whoAr: 'مؤنث في Dativ أو Genitiv، أو جمع في Genitiv' },
  ],
  die: [
    { ending: 'e', whoAr: 'مؤنث مفرد، Nominativ أو Akkusativ', articles: ['die'] },
    { ending: 'en', whoAr: 'جمع، Nominativ أو Akkusativ' },
  ],
  das: [{ ending: 'e', whoAr: 'محايد مفرد، Nominativ أو Akkusativ', articles: ['das'] }],
  den: [{ ending: 'en', whoAr: 'مذكر في Akkusativ، أو جمع في Dativ' }],
  dem: [{ ending: 'en', whoAr: 'مذكر أو محايد في Dativ', articles: ['der', 'das'] }],
  des: [{ ending: 'en', whoAr: 'مذكر أو محايد في Genitiv', articles: ['der', 'das'] }],
}

/** Determiners that decline like "ein": the stem, and whether the word also has a plural ("ein" has none). */
const EIN_WORDS: readonly { stem: string; feminine: string; accusative: string; dative: string; genitiveFeminine: string; genitive: string; plural: boolean }[] = [
  { stem: 'ein', feminine: 'eine', accusative: 'einen', dative: 'einem', genitiveFeminine: 'einer', genitive: 'eines', plural: false },
  { stem: 'kein', feminine: 'keine', accusative: 'keinen', dative: 'keinem', genitiveFeminine: 'keiner', genitive: 'keines', plural: true },
  { stem: 'mein', feminine: 'meine', accusative: 'meinen', dative: 'meinem', genitiveFeminine: 'meiner', genitive: 'meines', plural: true },
  { stem: 'dein', feminine: 'deine', accusative: 'deinen', dative: 'deinem', genitiveFeminine: 'deiner', genitive: 'deines', plural: true },
  { stem: 'sein', feminine: 'seine', accusative: 'seinen', dative: 'seinem', genitiveFeminine: 'seiner', genitive: 'seines', plural: true },
  { stem: 'ihr', feminine: 'ihre', accusative: 'ihren', dative: 'ihrem', genitiveFeminine: 'ihrer', genitive: 'ihres', plural: true },
  { stem: 'unser', feminine: 'unsere', accusative: 'unseren', dative: 'unserem', genitiveFeminine: 'unserer', genitive: 'unseres', plural: true },
  { stem: 'euer', feminine: 'eure', accusative: 'euren', dative: 'eurem', genitiveFeminine: 'eurer', genitive: 'eures', plural: true },
]

function indefiniteEndings(): Record<string, readonly AdjectiveEnding[]> {
  const table: Record<string, readonly AdjectiveEnding[]> = {}
  for (const word of EIN_WORDS) {
    table[word.stem] = [
      { ending: 'er', whoAr: 'مذكر مفرد، Nominativ', carriesGender: true, articles: ['der'] },
      { ending: 'es', whoAr: 'محايد مفرد، Nominativ أو Akkusativ', carriesGender: true, articles: ['das'] },
    ]
    table[word.feminine] = [
      { ending: 'e', whoAr: 'مؤنث مفرد، Nominativ أو Akkusativ', articles: ['die'] },
      ...(word.plural ? [{ ending: 'en' as const, whoAr: 'جمع، Nominativ أو Akkusativ' }] : []),
    ]
    table[word.accusative] = [{ ending: 'en', whoAr: word.plural ? 'مذكر في Akkusativ، أو جمع في Dativ' : 'مذكر مفرد، Akkusativ', ...(word.plural ? {} : { articles: ['der'] as const }) }]
    table[word.dative] = [{ ending: 'en', whoAr: 'مذكر أو محايد في Dativ', articles: ['der', 'das'] }]
    table[word.genitiveFeminine] = [{ ending: 'en', whoAr: word.plural ? 'مؤنث في Dativ أو Genitiv، أو جمع في Genitiv' : 'مؤنث في Dativ أو Genitiv' }]
    table[word.genitive] = [{ ending: 'en', whoAr: 'مذكر أو محايد في Genitiv', articles: ['der', 'das'] }]
  }
  return table
}

export const ADJECTIVE_AFTER: Readonly<Record<string, readonly AdjectiveEnding[]>> = { ...ADJECTIVE_AFTER_DEFINITE, ...indefiniteEndings() }

/**
 * Adjectives that are common in the texts. The vocabulary of the course is the main source (`lib/adjectives.ts`);
 * these only make sure the usual ones are known even before a lesson has taught them as a word.
 */
export const COMMON_ADJECTIVES: readonly string[] = [
  'neu', 'alt', 'groß', 'klein', 'gut', 'schön', 'schlecht', 'lang', 'kurz', 'jung', 'schnell', 'langsam', 'warm', 'kalt', 'heiß',
  'teuer', 'billig', 'leicht', 'schwer', 'dunkel', 'hell', 'laut', 'leise', 'freundlich', 'nett', 'müde', 'gesund', 'krank', 'bequem',
  'praktisch', 'modern', 'ruhig', 'sauber', 'frisch', 'lecker', 'ganz', 'voll', 'leer', 'rot', 'blau', 'grün', 'gelb', 'schwarz', 'weiß',
  'braun', 'grau', 'viel', 'wenig', 'nächst', 'letzt', 'erst', 'zweit', 'dritt', 'hoch', 'weit', 'nah', 'dick', 'dünn', 'stark', 'schwach',
]

// ---- Konjunktiv II: the polite forms ------------------------------------------

export interface SubjunctiveForm {
  /** The infinitive the form comes from. */
  verb: 'haben' | 'können' | 'werden' | 'sein'
  noteAr: string
}

const subjunctive = (verb: SubjunctiveForm['verb'], forms: readonly string[], noteAr: (form: string) => string): [string, SubjunctiveForm][] =>
  forms.map((form) => [form, { verb, noteAr: noteAr(form) }])

/**
 * Only forms that cannot be anything but Konjunktiv II: "hätte", "könnte", "würde", "wäre" and their persons. A form
 * that is also the Präteritum ("sollte", "wollte") is left out, and so is "möchte", which the course teaches as a word
 * of its own in A1.
 */
export const KONJUNKTIV_FORMS: Readonly<Record<string, SubjunctiveForm>> = Object.fromEntries([
  ...subjunctive('haben', ['hätte', 'hättest', 'hätten', 'hättet'], (form) => `[[${form}]] هو Konjunktiv II من [[haben]]. يجعل الطلب أو الرغبة مهذّبين، وأشهر عباراته [[Ich hätte gern …]] (أودّ …).`),
  ...subjunctive('können', ['könnte', 'könntest', 'könnten', 'könntet'], (form) => `[[${form}]] هو Konjunktiv II من [[können]]. يجعل الطلب أنعم من [[können]] العادية: [[Könnten Sie …?]] أكثر تهذيبًا من [[Können Sie …?]].`),
  ...subjunctive('werden', ['würde', 'würdest', 'würden', 'würdet'], (form) => `[[${form}]] هو Konjunktiv II من [[werden]]. مع مصدر في آخر الجملة يعني «كنتُ سأفعل»، ويصوغ طلبًا أو اقتراحًا مهذّبًا.`),
  ...subjunctive('sein', ['wäre', 'wärst', 'wären', 'wärt'], (form) => `[[${form}]] هو Konjunktiv II من [[sein]]. يعبّر عن تمنٍّ أو افتراض أو اقتراح مهذّب، مثل [[Das wäre schön.]] (سيكون ذلك جميلًا).`),
])

/** "hätte gern", "würde gern": a ready-made polite wish. These forms may be followed by "gern"; the phrase is then one hint. */
export const GERN_FORMS: readonly string[] = ['hätte', 'hätten', 'würde', 'würden']

// ---- note templates ----------------------------------------------------------

export const NOTE = {
  dativeAfterDativePrep: (preposition: string, form: string, source: string): string =>
    `[[${preposition}]] تأخذ دائمًا Dativ. وبما أن الاسم مذكر أو محايد، يتحوّل [[${source}]] إلى [[${form}]].`,
  dativeAfterTwoWay: (preposition: string, form: string, source: string): string =>
    `[[${preposition}]] حرف جر متغيّر، وهنا يأخذ Dativ (مكان ثابت Wo؟ أو وقت). والاسم مذكر أو محايد، فيتحوّل [[${source}]] إلى [[${form}]].`,
  dativeMasculineNeutral: (form: string): string =>
    `[[${form}]] = Dativ للمذكر والمحايد (Wem؟): يدل على من يتلقّى الفعل أو يستفيد منه، ويأتي أيضًا بعد أفعال مثل [[helfen]] و[[gehören]].`,
  dativeFeminineAfterDativePrep: (preposition: string, form: string, source: string): string =>
    `[[${preposition}]] تأخذ دائمًا Dativ. والاسم مؤنث، لذلك يتحوّل [[${source}]] إلى [[${form}]] في Dativ.`,
  dativeFeminineAfterTwoWay: (preposition: string, form: string, source: string): string =>
    `[[${preposition}]] حرف جر متغيّر، وهنا يأخذ Dativ (مكان ثابت Wo؟ أو وقت). والاسم مؤنث، فيتحوّل [[${source}]] إلى [[${form}]].`,
  dativePlural: (preposition: string, form: string): string =>
    `[[${preposition}]] تأخذ دائمًا Dativ. في الجمع تصبح الأداة [[${form}]]، وغالبًا يُضاف -n إلى آخر الاسم.`,
  dativePluralNumber: (preposition: string, noun: string): string =>
    `[[${preposition}]] يأخذ Dativ، ولذلك ينتهي الاسم الجمع بـ -n في Dativ (هنا [[${noun}]]).`,
  accusativeAfterAccusativePrep: (preposition: string, form: string, source: string): string =>
    `[[${preposition}]] تأخذ دائمًا Akkusativ. والاسم مذكر، لذلك يتحوّل [[${source}]] إلى [[${form}]].`,
  accusativeMasculine: (form: string, source: string): string =>
    `[[${form}]] = Akkusativ للمذكر (غالبًا مفعول به: Wen/Was؟). في Akkusativ يتحوّل [[${source}]] إلى [[${form}]] — والمذكر وحده هو الذي يتغيّر.`,
  accusativeAfterEsGibt: (form: string, source: string): string =>
    `بعد [[es gibt]] يأتي دائمًا Akkusativ. والاسم مذكر، لذلك يتحوّل [[${source}]] إلى [[${form}]].`,
  accusativeDirection: (preposition: string, form: string): string =>
    `[[${preposition}]] حرف جر متغيّر؛ مع الحركة أو الاتجاه (Wohin؟) يأخذ Akkusativ. لذلك نقول [[${form}]].`,
  accusativeDirectionMasculine: (preposition: string, form: string, source: string): string =>
    `[[${preposition}]] حرف جر متغيّر؛ مع الحركة أو الاتجاه (Wohin؟) يأخذ Akkusativ. والاسم مذكر، فيتحوّل [[${source}]] إلى [[${form}]].`,
  genitive: (form: string, source: string): string =>
    `[[${form}]] = Genitiv للمذكر والمحايد: يدل على الانتماء ([[der Park → des Parks]])، ويأخذ الاسم عادةً -s أو -es. يتحوّل [[${source}]] إلى [[${form}]].`,
  adjectiveCarriesGender: (determiner: string, ending: string, who: string, phrase: string): string =>
    `[[${determiner}]] وحدها لا تدلّ على الجنس، فتتولّى الصفة ذلك بنهايتها [[-${ending}]] (${who}): [[${phrase}]].`,
  adjectiveLightEnding: (determiner: string, ending: string, who: string, phrase: string): string =>
    `بعد [[${determiner}]] تُظهر الأداة الجنس والحالة (${who})، فتكتفي الصفة بنهاية خفيفة: [[-${ending}]]، كما في [[${phrase}]].`,
  gernHaben: (form: string): string =>
    `[[${form} gern]] عبارة مهذّبة جاهزة للطلب (في المطعم، في المتجر)، وهي Konjunktiv II من [[haben]]: أنعم من [[Ich will …]].`,
  gernWerden: (form: string): string =>
    `[[${form} gern]] + مصدر في آخر الجملة = «أودّ أن …». هي Konjunktiv II من [[werden]]، وتجعل الرغبة مهذّبة.`,
  genitiveAfterPreposition: (preposition: string, form: string, source: string): string =>
    `[[${preposition}]] تأخذ Genitiv، والاسم مذكر أو محايد، فيتحوّل [[${source}]] إلى [[${form}]] ويأخذ الاسم -s أو -es.`,
} as const
