import type { Hue } from './sceneData'

/** Static class names per topic colour (Tailwind only generates classes it can read, so no string building). */
export const HUE_SOFT: Record<Hue, string> = {
  teal: 'bg-spot-teal-soft',
  violet: 'bg-spot-violet-soft',
  marigold: 'bg-spot-marigold-soft',
  coral: 'bg-spot-coral-soft',
  sky: 'bg-spot-sky-soft',
  rose: 'bg-spot-rose-soft',
  leaf: 'bg-spot-leaf-soft',
}

export const HUE_SOLID: Record<Hue, string> = {
  teal: 'bg-spot-teal',
  violet: 'bg-spot-violet',
  marigold: 'bg-spot-marigold',
  coral: 'bg-spot-coral',
  sky: 'bg-spot-sky',
  rose: 'bg-spot-rose',
  leaf: 'bg-spot-leaf',
}

export const HUE_BORDER: Record<Hue, string> = {
  teal: 'border-spot-teal',
  violet: 'border-spot-violet',
  marigold: 'border-spot-marigold',
  coral: 'border-spot-coral',
  sky: 'border-spot-sky',
  rose: 'border-spot-rose',
  leaf: 'border-spot-leaf',
}
