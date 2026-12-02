import type { LucideIcon } from 'lucide-react'

import { IconPlate, Illustration } from '@/components/art'
import type { Hue, SceneName } from '@/components/art'

interface SectionHeadingProps {
  icon: LucideIcon
  titleAr: string
  /** Anchor id, so the lesson's section bar can link here. */
  id?: string
  /** The colour of the icon tile. */
  hue?: Hue
  /** A picture at the far end of the heading row (hidden on narrow screens, where the heading needs the room). */
  art?: SceneName
}

export function SectionHeading({ icon, titleAr, id, hue = 'teal', art }: SectionHeadingProps) {
  return (
    <div dir="rtl" className="flex items-center gap-3">
      <IconPlate icon={icon} hue={hue} size="md" />
      <h2 id={id} className="min-w-0 flex-1 font-heading text-2xl font-extrabold text-ink">
        {titleAr}
      </h2>
      {art ? <Illustration scene={art} hue={hue} className="-my-3 hidden h-20 w-24 shrink-0 sm:block" /> : null}
    </div>
  )
}
