import { lazy, Suspense } from 'react'

import { cn } from '@/lib/cn'

import { DEFAULT_HUE, SCENE_NAMES, STUDY_SCENES } from './sceneData'
import type { Hue, SceneName } from './sceneData'

const SceneLife = lazy(() => import('./SceneLife'))
const SceneStudy = lazy(() => import('./SceneStudy'))

const BACKDROPS = [
  'M28 84C20 44 58 16 102 20c46 4 80 26 76 68-4 40-44 58-84 54C58 138 36 122 28 84Z',
  'M22 70C26 34 70 14 112 20c40 6 72 28 70 64-2 38-36 60-82 58C52 140 18 106 22 70Z',
  'M34 92C16 56 46 22 94 20c48-2 90 18 86 62-4 42-50 66-92 56C62 132 44 112 34 92Z',
]

interface IllustrationProps {
  scene: SceneName
  hue?: Hue
  className?: string
  /** Arabic description for a screen reader. Leave out when the scene only decorates (the usual case). */
  title?: string
}

/**
 * A flat, outlined scene on a soft blob, 200 × 160. Colour comes from the spot tokens, so it follows the theme.
 * Decorative by default (`aria-hidden`); pass `title` only where the picture says something the text does not.
 */
export function Illustration({ scene, hue, className, title }: IllustrationProps) {
  const Group = STUDY_SCENES.has(scene) ? SceneStudy : SceneLife
  const backdrop = BACKDROPS[SCENE_NAMES.indexOf(scene) % BACKDROPS.length]

  return (
    <svg
      viewBox="0 0 200 160"
      className={cn('art', `hue-${hue ?? DEFAULT_HUE[scene]}`, className)}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path className="k-soft" d={backdrop} />
      <Suspense fallback={null}>
        <Group scene={scene} />
      </Suspense>
    </svg>
  )
}
