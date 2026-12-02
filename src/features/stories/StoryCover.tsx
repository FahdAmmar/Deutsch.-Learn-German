import { Pause, Play } from 'lucide-react'
import { useMemo } from 'react'

import { HUE_BORDER, HUE_SOFT, Illustration } from '@/components/art'
import { cn } from '@/lib/cn'
import type { Story } from '@/types'

import { storyTheme } from './storyTheme'
import { waveformHeights } from './waveform'

const BAR_COUNT = 56

interface StoryCoverProps {
  story: Story
  /** 0–1 playback progress; bars up to this point are drawn in the accent colour. */
  progress: number
  playing: boolean
  disabled: boolean
  onTogglePlay: () => void
}

/**
 * The hero of a story page: the story's picture (its own image when it has one, otherwise a scene drawn for its
 * topic) beside a large play button, with a waveform underneath that fills in as the audio plays — so the cover
 * doubles as the progress display.
 */
export function StoryCover({ story, progress, playing, disabled, onTogglePlay }: StoryCoverProps) {
  const heights = useMemo(() => waveformHeights(story.id, BAR_COUNT), [story.id])
  const { scene, hue } = storyTheme(story)

  return (
    <div className={cn('relative isolate overflow-hidden rounded-2xl border-2', HUE_BORDER[hue], HUE_SOFT[hue])}>
      <div className="grid items-center gap-5 p-5 sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-8 sm:p-7">
        <div className="mx-auto w-full max-w-[12rem] sm:max-w-none">
          {story.image ? (
            <img src={story.image.src} alt={story.image.alt} className="aspect-[5/4] w-full rounded-xl object-cover" />
          ) : (
            <Illustration scene={scene} hue={hue} className="h-auto w-full" />
          )}
        </div>

        <div dir="rtl" className="space-y-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onTogglePlay}
              disabled={disabled}
              aria-label={playing ? 'إيقاف مؤقت' : 'تشغيل الصوت'}
              className="grid size-16 shrink-0 place-items-center rounded-full border border-border bg-surface text-accent shadow-md transition-transform hover:scale-105 disabled:pointer-events-none disabled:opacity-50"
            >
              {playing ? <Pause size={28} fill="currentColor" aria-hidden="true" /> : <Play size={28} fill="currentColor" className="-translate-x-0.5" aria-hidden="true" />}
            </button>
            <div className="space-y-0.5">
              <p className="font-sans text-lg font-bold text-ink">{playing ? 'جارٍ التشغيل…' : 'استمع إلى النص'}</p>
              <p className="text-sm leading-6 text-ink-muted">اضغط على أي جملة لتبدأ القراءة من عندها.</p>
            </div>
          </div>

          <div aria-hidden="true" dir="ltr" className="flex h-12 items-center gap-[3px] sm:gap-1">
            {heights.map((height, index) => (
              <span
                key={index}
                className={cn('flex-1 rounded-full transition-colors duration-300', index / BAR_COUNT < progress ? 'bg-accent-vivid' : 'bg-ink-faint/40')}
                style={{ height: `${Math.round(height * 100)}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
