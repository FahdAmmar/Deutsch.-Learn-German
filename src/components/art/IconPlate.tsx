import type { LucideIcon } from 'lucide-react'

import { cn } from '@/lib/cn'

import { HUE_BORDER, HUE_SOFT } from './hueClasses'
import type { Hue } from './sceneData'

type PlateSize = 'sm' | 'md' | 'lg'

interface IconPlateProps {
  icon: LucideIcon
  hue?: Hue
  size?: PlateSize
  className?: string
}

const SIZE_CLASSES: Record<PlateSize, { box: string; icon: number }> = {
  sm: { box: 'h-8 w-8 rounded-[10px]', icon: 17 },
  md: { box: 'h-10 w-10 rounded-xl', icon: 21 },
  lg: { box: 'h-14 w-14 rounded-2xl', icon: 28 },
}

/** An icon on a tinted, outlined tile: the colourful "sticker" that stands in for a bare icon. Decorative. */
export function IconPlate({ icon: Icon, hue = 'teal', size = 'md', className }: IconPlateProps) {
  const { box, icon } = SIZE_CLASSES[size]
  return (
    <span aria-hidden="true" className={cn('inline-flex shrink-0 items-center justify-center border-2 text-ink', box, HUE_SOFT[hue], HUE_BORDER[hue], className)}>
      <Icon size={icon} strokeWidth={2.2} />
    </span>
  )
}
