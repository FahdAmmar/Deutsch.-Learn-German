import type { ReactElement } from 'react'

import type { SceneName } from './sceneData'
import { City, Clothes, Directions, Family, Food, Greeting, Health, Hobby, Home, Numbers, Party, Phone, Shopping, Time, Travel, Weather, Work } from './scenesLife'

const SCENES: Partial<Record<SceneName, () => ReactElement>> = {
  greeting: Greeting,
  family: Family,
  home: Home,
  health: Health,
  shopping: Shopping,
  food: Food,
  weather: Weather,
  travel: Travel,
  directions: Directions,
  clothes: Clothes,
  hobby: Hobby,
  time: Time,
  numbers: Numbers,
  phone: Phone,
  work: Work,
  city: City,
  party: Party,
}

/** The life scenes as one lazily loaded chunk: pages that draw none of them never download their shapes. */
export default function SceneLife({ scene }: { scene: SceneName }) {
  const Scene = SCENES[scene]
  return Scene ? <Scene /> : null
}
