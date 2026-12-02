# How it works

Architecture, the learner journey and the project structure.

## Architecture

Content, logic, state and UI are separate layers, and dependencies only point one way.

```mermaid
flowchart LR
  subgraph Content["Content: plain typed data"]
    D["src/data<br/>modules, lessons, grammar rules, reading"]
    T["src/types<br/>domain contracts"]
  end
  T --> D
  D --> L["src/lib<br/>curriculum queries, SRS, placement test"]
  L --> F["src/features + src/pages<br/>lessons, grammar, exercises, review"]
  S["src/store<br/>Zustand + persist"] <--> F
  F --> UI["src/components/ui<br/>design system"]
  F --> SP["src/services/speech<br/>SpeechService"]
  S --> ST[("localStorage<br/>via lib/storage")]
```

- **Content is data.** Lessons are typed objects in `src/data`, not JSX. A content-integrity test suite validates the whole curriculum — for example, duplicate multiple-choice options or broken links between lessons and grammar rules fail the tests (and therefore CI). Moving content to an API or CMS means changing the data-access layer in `src/lib/curriculum.ts`, not the UI.
- **Content loads per level.** `data/curriculum.ts` is a small registry that fetches each level's content as its own chunk the first time a screen needs it (`CurriculumGate` in the router). The entry bundle carries no lesson data, and adding B1 or B2 means adding one loader there. Grammar rules are lazy the same way.
- **State is small and separated.** Separate Zustand stores handle progress, learning statistics (`statsStore`: answers per day, per exercise type and per topic), grammar progress, settings and theme. All persistence goes through one module (`lib/storage.ts`), which falls back to memory if `localStorage` is unavailable, so private browsing never crashes the app.
- **Services hide providers.** UI components call `speechService` (speaking, listing voices, choosing a voice) and `soundService` (feedback cues); only `BrowserSpeechService` knows about `SpeechSynthesis` and only `WebAudioSoundService` about Web Audio.
- **One view model for texts and conversations.** `lib/stories.ts` turns both kinds of content into a `Story` (blocks plus numbered audio segments), so one page, one audio player and one list serve both. Reading texts are split into sentences; conversations play line by line.
- **Routes are code-split.** Pages — and each grammar rule — are loaded on demand.

## Learner journey

```mermaid
flowchart LR
  P["Placement test<br/>optional"] --> LV["Level"]
  LV --> M["Module"]
  M --> LS["Lesson"]
  LS --> EX["Exercises<br/>validated + explained"]
  EX --> PR["Progress store<br/>accuracy, streak, activity"]
  LS --> V["Vocabulary"]
  V --> R["Leitner review<br/>1 / 3 / 7 / 16 / 35 days"]
  M --> G["Linked grammar rule"]
  G --> LS
```

Each lesson runs through: **Objectives → Explanation → Examples → Vocabulary → Pronunciation → Exercises → Common mistakes → Review & completion**. The completion button unlocks once the lesson's exercises are done, and lessons link to the grammar rule that explains them (and back).

## Project structure

```text
src/
├── components/     # layout shell + design-system primitives (ui/)
├── data/           # curriculum as typed data: a1/, a2/, grammar/, reading
├── features/       # dashboard, lessons, grammar, exercises, stories (texts + conversations), review, progress, …
├── hooks/          # shared hooks (speech, sound, voices, preferences, curriculum loading, online status)
├── lib/            # pure logic: curriculum queries, SRS, placement test, rich text, storage
├── pages/          # route-level components
├── routes/         # router definition
├── services/       # speech and sound service abstractions
├── store/          # Zustand stores (progress, stats, settings, theme, grammar progress, …)
├── styles/         # design tokens (light/dark/high-contrast) and self-hosted font faces
├── types/          # domain types
└── utils/          # small helpers (Arabic number agreement, dates, shuffling)
e2e/                # Playwright specs: navigation, accessibility, grammar links, stories, feature journeys
docs/               # design notes, grammar roadmap, screenshots
```
