import { themeForModule, themeForName } from '@/components/art'
import type { Theme } from '@/components/art'
import type { Story } from '@/types'

/**
 * The picture and colour of a story: from its topic when the title or category names one ("Wetter", "Arzt"),
 * otherwise from the module a conversation belongs to. Content never carries them — they are derived, so a new
 * text gets a cover without anyone drawing one.
 */
export function storyTheme(story: Story): Theme {
  const named = themeForName(`${story.category ?? ''} ${story.titleDe} ${story.titleAr}`)
  const unnamed = themeForName(undefined)
  if (named !== unnamed || !story.moduleId) return named
  return themeForModule(story.moduleId)
}
