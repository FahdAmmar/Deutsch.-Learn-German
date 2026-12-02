import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { HINT_TOPICS } from '@/data/grammarHints'
import { StoryGrammarLegend } from '@/features/grammarHints/StoryGrammarLegend'
import { getStoryGrammarTopics } from '@/lib/storyGrammar'
import { getStoriesForLevel } from '@/lib/stories'
import { useSettingsStore } from '@/store/settingsStore'
import { structuralViolations } from '@/test/axe'

import { SpeakerAvatar } from './SpeakerAvatar'
import { StoryView } from './StoryView'
import { StoryCard } from './StoryCard'
import { StoryList } from './StoryList'
import { storyTheme } from './storyTheme'

vi.mock('@/services/speech', () => ({
  GERMAN_LOCALE: 'de-DE',
  speechService: { isSupported: () => true, speak: vi.fn(), stop: vi.fn(), getStatus: () => 'idle' },
}))

const stories = getStoriesForLevel('A1')
const withRules = stories.find((story) => getStoryGrammarTopics(story).length >= 2)!
const withoutRules = stories.find((story) => getStoryGrammarTopics(story).length === 0)

const inRouter = (ui: React.ReactElement) => render(<MemoryRouter>{ui}</MemoryRouter>)

beforeEach(() => {
  useSettingsStore.getState().resetToDefaults()
})

describe('the rules of a story', () => {
  it('counts the phrases of each rule, in the order of the rules', () => {
    const topics = getStoryGrammarTopics(withRules)
    expect(topics.length).toBeGreaterThanOrEqual(2)
    expect(topics.every((entry) => entry.count > 0)).toBe(true)
    const order = ['Akkusativ', 'Dativ', 'Genitiv', 'Adjektivdeklination', 'Konjunktiv']
    expect(topics.map((entry) => order.indexOf(entry.topic))).toEqual([...topics.map((entry) => order.indexOf(entry.topic))].sort((a, b) => a - b))
  })

  it('returns the same list for the same story', () => {
    expect(getStoryGrammarTopics(withRules)).toBe(getStoryGrammarTopics(withRules))
  })
})

describe('StoryGrammarLegend', () => {
  it('names each rule of the story and links to its page', () => {
    inRouter(<StoryGrammarLegend story={withRules} />)

    expect(screen.getByRole('heading', { name: 'قواعد في هذا النص' })).toBeInTheDocument()
    const list = within(screen.getByRole('list'))
    for (const { topic, count } of getStoryGrammarTopics(withRules)) {
      const link = list.getByRole('link', { name: new RegExp(HINT_TOPICS[topic].labelDe) })
      expect(link).toHaveAttribute('href', HINT_TOPICS[topic].href)
      expect(link).toHaveTextContent(String(count))
    }
  })

  it('is not shown while the learner has the hints switched off', () => {
    useSettingsStore.getState().setShowGrammarHints(false)
    inRouter(<StoryGrammarLegend story={withRules} />)
    expect(screen.queryByRole('heading', { name: 'قواعد في هذا النص' })).not.toBeInTheDocument()
  })

  it.runIf(withoutRules)('is not shown for a story with nothing to explain', () => {
    inRouter(<StoryGrammarLegend story={withoutRules!} />)
    expect(screen.queryByRole('heading', { name: 'قواعد في هذا النص' })).not.toBeInTheDocument()
  })
})

describe('StoryCard', () => {
  it('is one link, names the rules of the text and has no violations', async () => {
    const { container } = inRouter(<StoryCard story={withRules} />)

    expect(screen.getAllByRole('link')).toHaveLength(1)
    expect(screen.getByRole('link')).toHaveAttribute('href', `/levels/a1/texts/${withRules.id}`)
    for (const { topic } of getStoryGrammarTopics(withRules)) expect(screen.getByText(HINT_TOPICS[topic].labelDe)).toBeInTheDocument()
    expect(await structuralViolations(container)).toEqual([])
  })
})

describe('StoryList', () => {
  it('filters by the kind of text, and says how many are shown', async () => {
    const user = userEvent.setup()
    inRouter(<StoryList stories={stories} />)

    expect(screen.getByRole('heading', { name: /نصوص للقراءة/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /محادثات/ })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'محادثات' }))
    expect(screen.getByRole('button', { name: 'محادثات' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.queryByRole('heading', { name: /نصوص للقراءة/ })).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(String(stories.filter((story) => story.kind === 'dialogue').length))

    await user.click(screen.getByRole('button', { name: 'الكل' }))
    expect(screen.getByRole('heading', { name: /نصوص للقراءة/ })).toBeInTheDocument()
  })

  it('filters by a rule, keeps only the texts that practise it, and can be reset', async () => {
    const user = userEvent.setup()
    inRouter(<StoryList stories={stories} />)

    const { topic } = getStoryGrammarTopics(withRules)[0]
    const expected = stories.filter((story) => getStoryGrammarTopics(story).some((entry) => entry.topic === topic))
    const group = within(screen.getByRole('group', { name: 'القاعدة التي يتدرّب عليها النص' }))

    await user.click(group.getByRole('button', { name: new RegExp(HINT_TOPICS[topic].labelDe) }))
    expect(screen.getAllByRole('link').length).toBe(expected.length)
    expect(screen.getByRole('status')).toHaveTextContent(`${expected.length}`)

    // A second press on the same rule lifts the filter.
    await user.click(group.getByRole('button', { name: new RegExp(HINT_TOPICS[topic].labelDe) }))
    expect(screen.getAllByRole('link').length).toBe(stories.length)
  })

  it('offers a way out when nothing matches', async () => {
    const user = userEvent.setup()
    // Two stories, neither of them a conversation: the "conversations" filter matches nothing.
    inRouter(<StoryList stories={stories.filter((story) => story.kind === 'reading').slice(0, 2)} />)

    await user.click(screen.getByRole('button', { name: 'محادثات' }))
    expect(screen.getByText('لا شيء يطابق هذا الاختيار')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'إظهار الكل' }))
    expect(screen.getAllByRole('link')).toHaveLength(2)
  })

  it('has no structural accessibility violations', async () => {
    const { container } = inRouter(<StoryList stories={stories.slice(0, 12)} />)
    expect(await structuralViolations(container)).toEqual([])
  })
})

describe('the picture of a story', () => {
  it('gives every story a scene and a colour', () => {
    for (const story of stories) {
      const theme = storyTheme(story)
      expect(theme.scene, story.id).toBeTruthy()
      expect(theme.hue, story.id).toBeTruthy()
    }
  })

  it('draws a hidden portrait that is the same for the same name', () => {
    const { container, rerender } = render(<SpeakerAvatar speaker="a" name="Anna" />)
    const first = container.innerHTML
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')

    rerender(<SpeakerAvatar speaker="a" name="Anna" />)
    expect(container.innerHTML).toBe(first)
  })
})

describe('the story page', () => {
  it('shows a conversation with its two speakers, a portrait beside every line and the rules legend — without violations', async () => {
    const dialogue = stories.find((story) => story.kind === 'dialogue' && getStoryGrammarTopics(story).length > 0)!
    const { container } = inRouter(<StoryView story={dialogue} />)

    const names = new Set(dialogue.blocks.flatMap((block) => (block.type === 'line' ? [block.name] : [])))
    expect(screen.getByText('المتحدثان')).toBeInTheDocument()
    for (const name of names) expect(screen.getAllByText(name).length).toBeGreaterThan(1)
    // One portrait per line, plus one per speaker in the header — all of them decoration.
    const portraits = Array.from(container.querySelectorAll('svg[aria-hidden="true"]')).filter((svg) => svg.getAttribute('viewBox') === '0 0 40 40')
    expect(portraits).toHaveLength(dialogue.blocks.length + names.size)
    expect(screen.getByRole('heading', { name: 'قواعد في هذا النص' })).toBeInTheDocument()
    expect(await structuralViolations(container)).toEqual([])
  })

  it('shows a reading text with its legend and without violations', async () => {
    const reading = stories.find((story) => story.kind === 'reading' && getStoryGrammarTopics(story).length > 0)!
    const { container } = inRouter(<StoryView story={reading} />)

    expect(screen.getByRole('heading', { level: 1, name: reading.titleDe })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'تشغيل الصوت' })).toBeInTheDocument()
    expect(await structuralViolations(container)).toEqual([])
  })
})
