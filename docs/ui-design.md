# UI design notes

The visual system lives in `src/styles/tokens.css` (colour, radius, shadow), `src/styles/art.css` (illustration
colours) and `src/index.css` (type roles, motion). Components never hard-code colours.

## Identity: "Fir & Marigold"

A warm paper canvas, a deep fir-teal for structure, violet for everything the learner can act on, marigold for
achievement. The old design (navy, white and a thin hairline, "no illustration") made every topic look the same;
this one gives each topic its own colour and picture, and still lets **one thing per screen be loud** (the teal
panel, the lesson to continue).

| Slot (token) | Colour | Used for |
| --- | --- | --- |
| `bg`, `surface`, `surface-sunken` | cream `#fbf6ec`, warm white, sand | canvas, cards, recessed areas |
| `primary` / `primary-container` | fir teal `#0f4a46` | sidebar, hero panels, primary buttons |
| `accent` | violet `#6a43d8` | links, audio, focus marks, current chip |
| `plum` | marigold-brown `#9a5200` | text-safe amber (data tones keep this name) |
| `marker` | marigold `#ffd45e` | highlights and the one bright button on a teal panel |
| `spot-*` (7 hues) | teal, violet, marigold, coral, sky, rose, leaf | illustrations, chapter cards, icon tiles — **never text** |

Gender colours are unchanged in meaning: der blue, die pink, das orange, plural amber. Each is checked at 4.5:1 on
every surface it can sit on (`tokens.test.ts`). Violet was chosen for interaction because it sits between der's blue
and die's pink without being either. Dark mode is a deep night-teal, not grey; the violet lifts to lavender and the
primary button inverts to near-white. CEFR badges stay pills.

## One sidebar

A page has **one** sidebar: the navigation (`Sidebar`, fir teal, on the inline-start edge). Nothing else is a column
beside the content. The lesson page, the grammar rule page and the plan page used to carry a second rail (a section
list, a rule index, a sticky plan list). Now:

- in-page navigation is a floating **bar** of chips (`LessonSectionNav`, `RuleSectionNav`), not a column;
- the rule index closes a rule page at full width (`RuleIndex`);
- the plan is a grid of chapter cards across the whole page (`PlanJourney`); the compact `PlanSidelist` survives
  only inside the header's drawer;
- the content column is `max-w-7xl`, and sections set themselves apart with `Band` instead of one stack of cards.

## Pictures

Every illustration is inline SVG drawn from plain shapes (`src/components/art`): offline, no image requests, and
recoloured by the theme.

- `Illustration scene hue` — 31 scenes (greeting, family, home, health, shopping, food, weather, travel, directions,
  clothes, hobby, time, numbers, phone, work, city, party, grammar, puzzle, reading, listen, write, trophy, owl,
  question, idea, speak, globe, chart, cards, settings) on a soft blob. `hue` picks `k-main` and the backdrop.
- Outlines and paper are fixed (`--ill-line`, `--ill-paper`): a sticker look that reads in both themes. Strokes that
  sit on the backdrop use `.bl` (`--ill-bg-line`), which lightens in dark mode.
- `themes.ts` maps a module id, a plan chapter id, or a category / title in Arabic or German to `{ scene, hue }`.
  Content data carries no picture fields; add a mapping when a topic is added.
- `IconPlate` — a lucide icon on a tinted, outlined tile (nav, section headings, stat chips).
- `PageHeader art` / `EmptyState art` / `SectionHeading art` / `Band` are the layout hooks. Pictures are
  `aria-hidden` unless `title` is given; none carries information the text does not.
- Only the picture that welcomes the learner moves (`art-bob`); reduced motion stops it.

## Type roles

| Role | Face | Use |
| --- | --- | --- |
| Headings | Cairo (`font-heading`) | `h1`–`h3`, numbers, CEFR codes — Arabic and Latin in one family |
| Arabic UI and prose | Noto Sans Arabic | `prose-ar` for lesson explanations (17px, line-height 2, 64ch) |
| German | Inter (`display-de`, `font-de`) | example sentences and any German word read closely; neutral tracking |
| Phonetics | IBM Plex Mono (`.mono`) | pronunciation hints only |

A decorative German display face (Syne) was tried and dropped: its `ß` looked like `ʒ`. Fonts are self-hosted
(`src/assets/fonts`, OFL licences beside them), so the app works offline.

## Shape and depth

- Radius: controls 12px, small controls 8px, cards 20px, dialogs and hero panels 28px; badges are pills.
- Solid buttons carry `shadow-pop`, a hard bottom edge they press into; on the teal panel use `shadow-pop-panel`.
- Cards: `Card tone` is `surface` (default), `tint` (recessed) or `brand` (the one emphasised panel). A coloured frame
  (`border-2` in a spot hue) marks a topic's own panel (page heroes, chapter cards).
- `RouteList` / `RouteItem` draw a line with stops, only for real sequences.

## Behaviour

- Motion only answers an action: progress bars fill, feedback slides in, drawer opens.
  Everything respects `prefers-reduced-motion` and the in-app reduced-motion setting.
- Touch targets are at least 44px (`Button` md/lg, nav items, option buttons).
- Tab lists use arrow keys, in the reading direction (`tabsHelpers.ts`).
- Arabic number agreement goes through `utils/arabicCount.ts` (1 / 2 / 3–10 / 11+ forms).

## Dashboard: today's plan

The dashboard answers one question — what should I do now? — and keeps everything else quiet.

- **One loud block.** `TodayPanel` is the fir-teal panel, with the owl beside it. When today's session holds words to keep or topics to
  strengthen, it leads: what the session is made of (from `dailySessionParts`) and one way to start it. Until
  then — a first visit, or only new questions left — the next lesson leads, because questions from a lesson the
  learner has not met are not a way to begin. Flashcard review and the placement test are secondary and appear
  only when they apply (words due; a learner who has not started).
- **Numbers are type.** `ProgressStrip` states level, lessons, words and streak as four figures in a
  description list. Each figure is shown once on this screen.
- **Below the fold, in order:** the next lesson (`ContinueLearningCard`), the week and recent activity, the next
  lessons on the path, and the special letters. The full record lives on the progress page.
- The session plan and the daily-goal figures come from `useDailySessionPlan` and `useDailyGoalProgress`, the
  same source the practice page and the goal card read, so the dashboard never states a different number from
  the screen it links to.

## Navigation

The sidebar and the phone's "More" sheet share one grouped list (`nav-items.ts`): today, **learn** (levels, grammar,
vocabulary), **practise** (review, reading, exercises, my texts), and the learner's own record
(progress, settings). Each item has a `hue` for its icon tile. A lesson keeps "Levels" lit. Reading opens the texts
of the current level; no other item changes destination. The phone's bottom bar holds today, levels, grammar and
exercises (`MOBILE_PRIMARY_IDS`); the rest sits behind "More".

## Phones

Designed for 320–430px first; the rules below keep it that way.

- **Nothing is wider than the screen.** A page wider than the viewport makes mobile browsers zoom the whole page
  out and shoves the fixed bottom bar off the edge. The top bar is sized so its parts sum to less than 320px: on a
  phone it holds the brand tile, the level, the streak and two 44px icon buttons (study plan, search); the German
  wordmark joins from `sm`, the theme switch from `md`. Every `grid` without `grid-cols-*` is one `minmax(0, 1fr)`
  column (a base-layer rule in `index.css`): an `auto` track grows to its widest item and was the cause of the
  11–36px overflow the dashboard and the study plan had at 320px.
- **Bottom bar, then "More".** The current item sits on a filled pill — a shape as well as a colour. A dot on
  "More" says there are words due for review. "More" is a bottom sheet (`MoreSheet`), not a side drawer: the
  controls are where the thumb is. It holds the destinations the bar has no room for, the learner's place in their
  level, and the theme as three visible options (`ThemeSegmented`), not a button that cycles. It closes on the
  backdrop, its close button, Escape, or after a link. There is no drag handle: a handle promises a swipe, and
  none is implemented.
- **44px targets on a touch screen.** `pointer-coarse:` raises `Button` size `sm`, level tabs and the section rails
  to 44px; a transparent `::before` layer extends the hit area of switches and of German words that speak when
  tapped, without moving the text. Fingers are not mice: the same controls stay compact under a pointer.
- **Fields are at least 16px** on a touch screen (an unlayered rule in `index.css`), or iOS Safari zooms the page
  into the field and never zooms back. Zoom itself is left on.
- **Safe areas.** `viewport-fit=cover` plus `--safe-t/r/b/l`. Insets are physical (a notch is left or right
  whatever the text direction), so they use `pl`/`pr`, not `ps`/`pe`.
- **Sticky things sit under the top bar with `top-(--header-h)`**, never a hard-coded number: the bar is 57px on a
  phone and 65px from `md`, and a wrong offset leaves a strip the page scrolls through, or slides under the bar.
- **Long lists skip off-screen work.** Vocabulary cards use `content-visibility: auto`, except when printing. Their
  secondary tools (sort, export, print) sit behind an "Options" button on a phone so the first card is on the
  first screen.
- **No text under 12px.** No hover-only information. A control answers the finger on press (`:active`).

## Focus and German text

- A panel that is fir teal in light mode draws its own focus ring in the panel's foreground colour: the global ring
  is teal and would disappear on it.
- German text is never transformed to upper case. CSS upper-casing turns `ß` into `SS` and writes `ich` as `ICH`
  in a conjugation table, which teaches the wrong form. Labels that need emphasis use weight or size.

## Level page: the learning path

The plan is **one list**: A1 and A2 are one sequence (`src/data/paths/`) of lessons, grammar rules, texts and
conversations in study order. `/levels` shows it as `PlanJourney`: a card per chapter with its picture and colour,
opening in place (and then spanning the row) to list its steps. Chapters are numbered straight through. Each step is
named in words by its kind (درس / قاعدة / نص / محادثة), never by icon or colour alone, and the done and "next" marks
are text for a screen reader too. The same plan opens as a compact drawer from the header button on any page.
