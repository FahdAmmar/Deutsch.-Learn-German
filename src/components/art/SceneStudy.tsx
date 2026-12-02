import type { ReactElement } from 'react'

import type { SceneName } from './sceneData'
import { Cards, Chart, Globe, Grammar, Idea, Listen, Owl, Puzzle, Question, Reading, Settings, Speak, Trophy, Write } from './scenesStudy'

const SCENES: Partial<Record<SceneName, () => ReactElement>> = {
  grammar: Grammar,
  puzzle: Puzzle,
  reading: Reading,
  listen: Listen,
  write: Write,
  trophy: Trophy,
  owl: Owl,
  question: Question,
  idea: Idea,
  speak: Speak,
  globe: Globe,
  chart: Chart,
  cards: Cards,
  settings: Settings,
}

/** The study scenes as one lazily loaded chunk: pages that draw none of them never download their shapes. */
export default function SceneStudy({ scene }: { scene: SceneName }) {
  const Scene = SCENES[scene]
  return Scene ? <Scene /> : null
}
