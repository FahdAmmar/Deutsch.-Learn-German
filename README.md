<div align="center">

# Deutsch. — Learn German

**A structured bilingual (Arabic ⇄ German) language-learning platform for self-study, from A1 to B2, aligned with the Common European Framework of Reference for Languages (CEFR).**

English · [العربية](README.ar.md)

</div>

---

## Technologies Used

<table align="center">
  <tr>
    <td align="center" width="120"><img src="docs/assets/icons/react.svg" width="44" height="44" alt="React" /><br /><b>React 19</b><br /><sub>UI library</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/typescript.svg" width="44" height="44" alt="TypeScript" /><br /><b>TypeScript</b><br /><sub>Strict types</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/vite.svg" width="44" height="44" alt="Vite" /><br /><b>Vite 8</b><br /><sub>Build tool</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/tailwindcss.svg" width="44" height="44" alt="Tailwind CSS" /><br /><b>Tailwind CSS 4</b><br /><sub>Styling + design tokens</sub></td>
  </tr>
  <tr>
    <td align="center" width="120"><img src="docs/assets/icons/zustand.svg" width="44" height="44" alt="Zustand" /><br /><b>Zustand 5</b><br /><sub>Client state</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/react-router.svg" width="44" height="44" alt="React Router" /><br /><b>React Router 7</b><br /><sub>Routing</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/zod.svg" width="44" height="44" alt="Zod" /><br /><b>Zod 4</b><br /><sub>Data validation</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/lucide.svg" width="44" height="44" alt="Lucide" /><br /><b>Lucide</b><br /><sub>Icons</sub></td>
  </tr>
  <tr>
    <td align="center" width="120"><img src="docs/assets/icons/vitest.svg" width="44" height="44" alt="Vitest" /><br /><b>Vitest 4</b><br /><sub>Unit tests</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/testing-library.svg" width="44" height="44" alt="Testing Library" /><br /><b>Testing Library</b><br /><sub>Component tests</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/playwright.svg" width="44" height="44" alt="Playwright" /><br /><b>Playwright</b><br /><sub>End-to-end</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/axe-core.svg" width="44" height="44" alt="axe-core" /><br /><b>axe-core</b><br /><sub>Accessibility audit</sub></td>
  </tr>
  <tr>
    <td align="center" width="120"><img src="docs/assets/icons/oxc.svg" width="44" height="44" alt="Oxc" /><br /><b>Oxlint</b><br /><sub>Linting</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/pwa.svg" width="44" height="44" alt="PWA" /><br /><b>vite-plugin-pwa</b><br /><sub>Offline + install</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/google-fonts.svg" width="44" height="44" alt="Google Fonts" /><br /><b>Open fonts</b><br /><sub>Typography</sub></td>
    <td align="center" width="120"><img src="docs/assets/icons/github-actions.svg" width="44" height="44" alt="GitHub Actions" /><br /><b>GitHub Actions</b><br /><sub>Continuous integration</sub></td>
  </tr>
</table>

<sub>Icons: official marks from <a href="https://simpleicons.org">Simple Icons</a> (CC0 license). The library has no entry for Zustand, Playwright, or axe-core, so those are shown as neutral letter tiles rather than imitating their logos.</sub>

**Fonts** — Cairo (headings, Arabic & Latin), Noto Sans Arabic (Arabic body), Inter (German), and IBM Plex Mono (phonetics). All four are hosted locally, so the app works offline.

Dependencies are kept intentionally small: runtime dependencies are React, React Router, Zustand, Zod, and Lucide. Everything else is a development tool.

---

## Screenshots

> Screenshots are from the production build with a demo learner profile (five completed lessons and a five-day streak).

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/dashboard-light.png" alt="Today dashboard with the owl, progress numbers, and the next lesson" /><br /><sub><b>Today</b> — one clear dashboard and one way to start</sub></td>
    <td width="50%"><img src="docs/screenshots/levels-light.png" alt="Plan page with the progress panel, statistics, and chapter cards" /><br /><sub><b>Plan</b> — an image and a color for every chapter, full page width</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/lesson-light.png" alt="Lesson page with its scene, stats, and section bar" /><br /><sub><b>Lesson</b> — an opening scene, a section bar, and colored sections</sub></td>
    <td width="50%"><img src="docs/screenshots/lesson-dark.png" alt="The same lesson page in dark mode" /><br /><sub><b>Dark mode</b> — deep night green, not gray</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/grammar-rule-light.png" alt="Grammar rule page with an illustrated header" /><br /><sub><b>Grammar rule</b> — single column, learning outcomes, and section tabs</sub></td>
    <td width="50%"><img src="docs/screenshots/vocabulary-light.png" alt="Vocabulary page with its header scene and topic filters" /><br /><sub><b>Vocabulary</b> — topics, search, and nouns preceded by their article</sub></td>
  </tr>
</table>

<div align="center">
  <img src="docs/screenshots/mobile.png" alt="Phone layouts: Today dashboard in dark mode, a lesson, and the Plan" width="900" />
  <br /><sub><b>Mobile</b> — Today (dark), Lesson, and Plan; the bottom bar replaces the sidebar</sub>
</div>

---

## About the Project

**Deutsch.** is a German-learning platform for Arabic speakers. German is the language being learned, and Arabic is the language of explanation. Every lesson follows a unified learning structure, grammar is explained visually instead of with long blocks of text, and any German word or sentence can be pronounced aloud.

The platform organizes its curriculum along the CEFR scale — **A1 → A2 → B1 → B2** — and treats the curriculum as *data*, not UI code, so content can be expanded (or moved to an API or CMS) without touching the interface.

### Current Status

|   | A1 | A2 | B1 | B2 |
| --- | :---: | :---: | :---: | :---: |
| Modules | 22 | 22 | — | — |
| Lessons | 53 | 45 | — | — |
| Vocabulary items | 610 | 602 | — | — |
| Exercises | 566 | 548 | — | — |
| Reading texts | 17 | 18 | — | — |
| Dialogues | 48 | 56 | — | — |
| Overall plan chapters (A1 and A2 share one plan, see `docs/learning-plan.md`) | 10 | 9 | — | — |
| Grammar rules authored (of the 70-rule roadmap) | 16 / 16 | 18 / 18 | 0 / 17 | 0 / 19 |

**B1 and B2 content is planned but not yet authored**, so the platform shows them as "Coming soon." All numbers are computed from the content in `src/data`.

### Design

"Fir & Marigold": warm paper, a deep-pine sidebar, violet for what the learner can interact with, gold for achievement, and seven topic colors. Every topic has its own image: 31 embedded SVG scenes that follow the theme and work offline. Each page has **one sidebar only** (navigation); the rest of the width belongs to the lesson, rule, or plan. Details in [`docs/ui-design.md`](docs/ui-design.md).

## Features

- **Structured curriculum** — Level → Module → Lesson, with goals, explanations, examples, vocabulary, pronunciation tips, exercises, common mistakes, and a completion step.
- **Grammar section** — a map of 70 rules; each rule goes from idea to practice, with colored sentence structures and diagrams.
- **Exercise engine** — eight data-driven exercise types with validation and explained feedback, plus drills for articles, plurals, verb forms, cases, numbers, time, and word order.
- **Audio everywhere** — pronounce any German word or sentence (`de-DE`) through a swappable speech service, with a floating audio player for texts and dialogues.
- **Spaced repetition** — a five-box Leitner review, the daily session, chapter reviews, and a final test per level.
- **Your own text** — dictate any German text, role-play, and conversation practice.
- **Offline PWA, light/dark, RTL-first, and accessible** — axe checks WCAG 2.1 AA within the end-to-end tests.

Full list in [`docs/features.md`](docs/features.md).

## How to Use

**Requirements:** Node.js `^20.19.0` or `>=22.12.0` (see `.nvmrc`) and npm. The app needs no environment variables.

```bash
npm ci          # install exactly what the lockfile specifies
npm run dev     # http://localhost:3000
```

1. Open `http://localhost:3000` in your browser.
2. Start on the **Today** dashboard and launch the daily session.
3. Follow the **Plan** to move through modules and lessons in order.
4. Use the **Grammar** section to study rules, and **Vocabulary** to review words.
5. Install the PWA for offline use, and switch between light and dark mode anytime.

See [`docs/setup.md`](docs/setup.md) for the command reference and Windows port notes, and [`docs/deployment.md`](docs/deployment.md) for hosting notes (Vercel, Netlify, Cloudflare Pages, and any static host).

## Quality

- **Type safety:** strict TypeScript across the app, tests, and tooling configs.
- **Tests:** 1736 unit and component tests in 173 files (a smoke test per lesson, content-safety suites, and a color-contrast test).
- **End-to-end:** Playwright on desktop and phone viewports with axe accessibility checks and no horizontal overflow on any route.
- **Bundle budgets:** `npm run check:size` fails if a bundle exceeds its budget.
- **Continuous integration:** GitHub Actions runs typecheck, lint, tests, build, then the Playwright suite.

## Documentation

- [`docs/ui-design.md`](docs/ui-design.md) — visual system, illustrations, font roles, and behavior rules
- [`docs/features.md`](docs/features.md) — all features in detail
- [`docs/architecture.md`](docs/architecture.md) — architecture, learner journey, and project structure
- [`docs/setup.md`](docs/setup.md) · [`docs/deployment.md`](docs/deployment.md) · [`docs/lessons-learned.md`](docs/lessons-learned.md)
- [`docs/grammar-roadmap.md`](docs/grammar-roadmap.md) — the 70-rule grammar order the platform follows

## Possible Future Additions

- Authoring **B1** and **B2** content (modules, lessons, vocabulary, exercises) and the remaining 36 grammar rules.
- Illustrated story covers: the `image` field on a story is already supported, and the scene library can provide them.
- An external TTS provider behind the existing `SpeechService` interface, with pre-generated audio for core content.
- Growing vocabulary toward the Goethe word lists (about 650 words for A1 and about 650 more for A2).
- Optional cross-device sync (requires a backend and accounts; until then, export and import).

## License

No license has been chosen yet; all rights remain reserved until a `LICENSE` file is added.