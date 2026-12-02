import type { Hue, SceneName } from './sceneData'

/** A topic's picture and colour. Content data never carries these: the app derives them from ids and names. */
export interface Theme {
  scene: SceneName
  hue: Hue
}

const t = (scene: SceneName, hue: Hue): Theme => ({ scene, hue })

const FALLBACK: Theme = t('cards', 'teal')

/** One theme per module of the curriculum (`a1-m01`, …). */
const MODULE_THEMES: Record<string, Theme> = {
  'a1-m01': t('greeting', 'marigold'), 'a1-m02': t('family', 'rose'), 'a1-m03': t('puzzle', 'teal'),
  'a1-m04': t('home', 'leaf'), 'a1-m05': t('health', 'coral'), 'a1-m06': t('idea', 'violet'),
  'a1-m07': t('grammar', 'coral'), 'a1-m08': t('cards', 'rose'), 'a1-m09': t('puzzle', 'coral'),
  'a1-m10': t('puzzle', 'sky'), 'a1-m11': t('directions', 'violet'), 'a1-m12': t('time', 'coral'),
  'a1-m13': t('speak', 'coral'), 'a1-m14': t('shopping', 'violet'), 'a1-m15': t('weather', 'sky'),
  'a1-m16': t('directions', 'teal'), 'a1-m17': t('hobby', 'leaf'), 'a1-m18': t('clothes', 'violet'),
  'a1-m19': t('food', 'marigold'), 'a1-m20': t('chart', 'marigold'), 'a1-m21': t('cards', 'teal'),
  'a1-m22': t('reading', 'coral'),
  'a2-m01': t('chart', 'violet'), 'a2-m02': t('time', 'teal'), 'a2-m03': t('puzzle', 'violet'),
  'a2-m04': t('idea', 'rose'), 'a2-m05': t('grammar', 'rose'), 'a2-m06': t('family', 'violet'),
  'a2-m07': t('time', 'sky'), 'a2-m08': t('puzzle', 'coral'), 'a2-m09': t('question', 'teal'),
  'a2-m10': t('idea', 'marigold'), 'a2-m11': t('travel', 'teal'), 'a2-m12': t('health', 'coral'),
  'a2-m13': t('city', 'violet'), 'a2-m14': t('party', 'rose'), 'a2-m15': t('cards', 'teal'),
  'a2-m16': t('greeting', 'violet'), 'a2-m17': t('time', 'sky'), 'a2-m18': t('puzzle', 'leaf'),
  'a2-m19': t('idea', 'coral'), 'a2-m20': t('idea', 'marigold'), 'a2-m21': t('grammar', 'leaf'),
  'a2-m22': t('globe', 'sky'),
}

/** One theme per chapter of the study plan (`data/paths`). */
const CHAPTER_THEMES: Record<string, Theme> = {
  ankommen: t('greeting', 'marigold'), 'buchstaben-zahlen': t('numbers', 'violet'), 'tage-uhrzeit': t('time', 'teal'),
  'grammatik-fundament': t('grammar', 'violet'), 'meine-welt': t('family', 'rose'), 'verben-saetze': t('puzzle', 'teal'),
  'verben-praepositionen': t('puzzle', 'sky'), 'einkaufen-essen': t('shopping', 'coral'), 'wetter-freizeit': t('weather', 'sky'),
  'unterwegs-kurs': t('directions', 'teal'), 'vergleichen-erzaehlen': t('chart', 'violet'), 'alltag-arbeit-geld': t('work', 'marigold'),
  'saetze-verbinden': t('puzzle', 'violet'), 'saetze-erweitern': t('puzzle', 'coral'), 'wohnen-stadt': t('city', 'leaf'),
  'reisen-natur': t('travel', 'teal'), 'gesundheit-gefuehle': t('health', 'coral'), 'beschreiben-zukunft': t('idea', 'sky'),
  'lernen-freizeit-feste': t('party', 'rose'),
}

/** Keywords (German and Arabic) that place a vocabulary category or a text title under a topic. First match wins. */
const KEYWORD_THEMES: readonly [RegExp, Theme][] = [
  [/begr|vorstell|antwort|تحية|تعارف|الطلبات|مهذّب/i, t('greeting', 'marigold')],
  [/famil|عائل/i, t('family', 'rose')],
  [/wohn|haus|zimmer|möbel|غرف|أثاث|منزل|شقة|سكن/i, t('home', 'leaf')],
  [/körper|gesund|arzt|صحة|جسم|طبيب/i, t('health', 'coral')],
  [/einkauf|preis|mengen|تسوّق|التسوّق|سعر|كمي/i, t('shopping', 'violet')],
  [/essen|trink|restaurant|طعام|مطعم|شراب/i, t('food', 'marigold')],
  [/wetter|طقس/i, t('weather', 'sky')],
  [/reise|verkehr|وسائل النقل|سفر|نقل/i, t('travel', 'teal')],
  [/\bweg|اتجاه|طريق/i, t('directions', 'sky')],
  [/kleid|farb|ملابس|ألوان/i, t('clothes', 'violet')],
  [/hobby|freizeit|هواية|الهوايات|فراغ/i, t('hobby', 'leaf')],
  [/zeit|uhr|datum|woche|tagesablauf|زمن|وقت|ساعة|تاريخ|أيام|ظروف|التكرار/i, t('time', 'teal')],
  [/zahl|رقم|أرقام/i, t('numbers', 'violet')],
  [/telefon|nachricht|formular|هاتف|رسائل|الرسائل|إعلان|الإعلانات|لافتات|اللافتات/i, t('phone', 'teal')],
  [/beruf|arbeit|مهنة|عمل/i, t('work', 'sky')],
  [/stadt|مدينة|wohnungssuche/i, t('city', 'violet')],
  [/fest|feier|مناسب|أعياد|المناسبات/i, t('party', 'rose')],
  [/länder|sprachen|d-a-ch|بلد|لغات/i, t('globe', 'teal')],
  [/meinung|rat|رأي|نصيحة/i, t('idea', 'marigold')],
  [/frage|سؤال/i, t('question', 'violet')],
  [/reflexiv|verben|أفعال|الأفعال|konnektor|connect|nebens/i, t('puzzle', 'teal')],
  [/pronomen|artikel|deklination|präteritum|dativ|akkusativ|genitiv|grammatik|صفات|adjektiv/i, t('grammar', 'violet')],
]

export function themeForModule(moduleId: string | undefined): Theme {
  return (moduleId && MODULE_THEMES[moduleId]) || FALLBACK
}

export function themeForChapter(chapterId: string | undefined): Theme {
  return (chapterId && CHAPTER_THEMES[chapterId]) || t('grammar', 'violet')
}

/** For a vocabulary category or a text title in either language; unknown names get the flashcards picture. */
export function themeForName(name: string | undefined): Theme {
  if (!name) return FALLBACK
  return KEYWORD_THEMES.find(([pattern]) => pattern.test(name))?.[1] ?? FALLBACK
}
