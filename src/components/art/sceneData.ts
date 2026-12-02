export type SceneName =
  | 'greeting' | 'family' | 'home' | 'health' | 'shopping' | 'food' | 'weather' | 'travel' | 'directions'
  | 'clothes' | 'hobby' | 'time' | 'numbers' | 'phone' | 'work' | 'city' | 'party'
  | 'grammar' | 'puzzle' | 'reading' | 'listen' | 'write' | 'trophy' | 'owl' | 'question' | 'idea' | 'speak'
  | 'globe' | 'chart' | 'cards' | 'settings'

/** The seven topic colours (see `--spot-*` in tokens.css). */
export type Hue = 'teal' | 'violet' | 'marigold' | 'coral' | 'sky' | 'rose' | 'leaf'

export const HUES: readonly Hue[] = ['teal', 'violet', 'marigold', 'coral', 'sky', 'rose', 'leaf']

/** The colour a scene is drawn in unless the page asks for another. */
export const DEFAULT_HUE: Record<SceneName, Hue> = {
  greeting: 'marigold', family: 'rose', home: 'leaf', health: 'coral', shopping: 'violet', food: 'marigold',
  weather: 'sky', travel: 'teal', directions: 'sky', clothes: 'violet', hobby: 'leaf', time: 'teal', numbers: 'violet',
  phone: 'teal', work: 'sky', city: 'violet', party: 'rose', grammar: 'violet', puzzle: 'teal', reading: 'coral',
  listen: 'violet', write: 'sky', trophy: 'marigold', owl: 'teal', question: 'violet', idea: 'marigold', speak: 'rose',
  globe: 'teal', chart: 'violet', cards: 'teal', settings: 'sky',
}

export const SCENE_NAMES = Object.keys(DEFAULT_HUE) as SceneName[]

/** The scenes drawn in `scenesStudy`; every other scene lives in `scenesLife`. Each group is its own lazy chunk. */
export const STUDY_SCENES: ReadonlySet<SceneName> = new Set<SceneName>([
  'grammar', 'puzzle', 'reading', 'listen', 'write', 'trophy', 'owl', 'question', 'idea', 'speak', 'globe', 'chart', 'cards', 'settings',
])
