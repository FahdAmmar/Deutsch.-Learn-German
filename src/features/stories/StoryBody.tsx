import { Languages } from 'lucide-react'

import { HintedSentenceButton } from '@/features/grammarHints/HintedSentenceButton'
import { cn } from '@/lib/cn'
import type { SegmentRange } from '@/hooks/useStoryPlayer'
import type { Story, StoryBlock } from '@/types'

import { SpeakerAvatar } from './SpeakerAvatar'

interface StoryBodyProps {
  story: Story
  /** Index of the segment being read, or null when nothing is playing. */
  currentIndex: number | null
  showTranslations: boolean
  /** The passage being repeated, if one is chosen; its sentences are tinted. */
  range?: SegmentRange | null
  /** What tapping a segment (a sentence or a conversation line) does: start reading there, or choose the passage. */
  onPlayFrom: (index: number) => void
}

const inRange = (range: SegmentRange | null | undefined, index: number) => range != null && index >= range.start && index <= range.end

/**
 * The text of a story. Reading texts flow as German paragraphs; conversations
 * are chat bubbles. Either way every sentence/line is a button that starts the
 * audio from there, and the one being read is highlighted.
 */
export function StoryBody({ story, currentIndex, showTranslations, range = null, onPlayFrom }: StoryBodyProps) {
  if (story.kind === 'dialogue') {
    return (
      <div className="space-y-4 rounded-2xl border border-border bg-surface-sunken p-3 sm:p-5">
        <Speakers story={story} />
        <ol className="space-y-5">
          {story.blocks.map((block, position) => (
            <DialogueLine key={position} block={block} currentIndex={currentIndex} showTranslations={showTranslations} range={range} onPlayFrom={onPlayFrom} />
          ))}
        </ol>
      </div>
    )
  }

  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-surface px-5 sm:px-8">
      {story.blocks.map((block, position) =>
        block.type === 'paragraph' ? (
          <section key={position} className="space-y-4 py-6 sm:py-7">
            <p dir="ltr" lang="de" className="display-de text-start text-[1.2rem] leading-[2.1] font-normal text-ink sm:text-[1.3rem]">
              {block.segments.map((segment) => (
                <span key={segment.index}>
                  <HintedSentenceButton
                    text={segment.text}
                    colorArticles
                    onClick={() => onPlayFrom(segment.index)}
                    aria-current={currentIndex === segment.index ? 'true' : undefined}
                    data-in-range={inRange(range, segment.index) ? '' : undefined}
                    className={cn(
                      'rounded-sm px-1 py-0.5 text-start transition-colors [box-decoration-break:clone]',
                      // The sentence being read keeps its highlight under the pointer too (the learner just clicked it).
                      currentIndex === segment.index
                        ? 'bg-accent-muted hover:bg-accent-muted'
                        : inRange(range, segment.index)
                          ? 'bg-plum-muted hover:bg-plum-muted'
                          : 'hover:bg-surface-sunken',
                    )}
                  />{' '}
                </span>
              ))}
            </p>
            {showTranslations ? <Translation text={block.ar} /> : null}
          </section>
        ) : null,
      )}
    </div>
  )
}

function Translation({ text }: { text: string }) {
  return (
    <p dir="rtl" className="flex items-start gap-2.5 rounded-lg bg-surface-sunken px-3.5 py-3 text-[0.97rem] leading-8 text-ink-muted">
      <Languages size={18} aria-hidden="true" className="mt-1.5 shrink-0 text-ink-faint" />
      <span>{text}</span>
    </p>
  )
}

/** Who is talking: the two portraits with their names, so a learner knows the voices before the first line. */
function Speakers({ story }: { story: Story }) {
  const speakers = new Map<'a' | 'b', string>()
  for (const block of story.blocks) {
    if (block.type === 'line' && !speakers.has(block.speaker)) speakers.set(block.speaker, block.name)
  }

  return (
    <div dir="rtl" className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border pb-3">
      <span className="text-sm font-semibold text-ink-muted">المتحدثان</span>
      {Array.from(speakers, ([speaker, name]) => (
        <span key={speaker} className="flex items-center gap-2">
          <SpeakerAvatar speaker={speaker} name={name} className="size-9" />
          <span dir="ltr" lang="de" className="font-de text-base font-semibold text-ink">
            {name}
          </span>
        </span>
      ))}
    </div>
  )
}

interface DialogueLineProps {
  block: StoryBlock
  currentIndex: number | null
  showTranslations: boolean
  range: SegmentRange | null
  onPlayFrom: (index: number) => void
}

function DialogueLine({ block, currentIndex, showTranslations, range, onPlayFrom }: DialogueLineProps) {
  if (block.type !== 'line') return null
  const isFirstSpeaker = block.speaker === 'a'
  const isCurrent = currentIndex === block.segment.index
  const isInRange = inRange(range, block.segment.index)

  return (
    // The two speakers sit on opposite sides, like a chat, each beside their portrait.
    <li className={cn('flex items-end gap-2.5 sm:gap-3', isFirstSpeaker ? 'flex-row' : 'flex-row-reverse')}>
      <SpeakerAvatar speaker={block.speaker} name={block.name} />
      <div
        className={cn(
          'max-w-[calc(100%-3.25rem)] space-y-2 rounded-2xl border p-3 sm:max-w-[82%] sm:p-4',
          isFirstSpeaker ? 'rounded-es-sm' : 'rounded-ee-sm',
          // One background and border per state — `cn` does not resolve clashing utilities for us.
          isInRange ? 'border-plum bg-plum-muted' : isFirstSpeaker ? 'border-border bg-surface' : 'border-border bg-accent-muted',
          isCurrent && 'ring-2 ring-accent',
        )}
        data-in-range={isInRange ? '' : undefined}
      >
        <p className="text-sm font-semibold text-ink-muted">{block.name}</p>
        <HintedSentenceButton
          text={block.segment.text}
          colorArticles
          dir="ltr"
          lang="de"
          onClick={() => onPlayFrom(block.segment.index)}
          aria-current={isCurrent ? 'true' : undefined}
          className="display-de block text-start text-[1.15rem] leading-9 font-medium text-ink hover:text-accent sm:text-[1.25rem]"
        />
        {showTranslations ? (
          <p dir="rtl" className="text-[0.95rem] leading-7 text-ink-muted">
            {block.ar}
          </p>
        ) : null}
      </div>
    </li>
  )
}
