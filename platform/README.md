# @cohorts/platform

Shared code for the master site and every course. No course-specific code goes here (see the root `CLAUDE.md`). Most of it was taken from the Textual Criticism site and made generic (ROADMAP Phase 1). That site itself was left unchanged.

## Exports

| Export | What |
|---|---|
| `config` | `SiteConfig`, `defineSite()`, `levelName()`, `currentNav()`, `navLabel()`, `practiceHome()`: name, menu, accent, footer, feedback form, level names. `sections` says which menu item a page belongs to when its address does not start with that item's path; `practicePage: true` makes modules and cases link back to the course's own `practice/` page. Pages and crumbs take their names from the menu (`navLabel()`) |
| `url` | `url()`: every internal link goes through it |
| `paths` | Where the platform pages live in a course (`guides/`, `guides/<id>/`, `learn/`, `practice/`, `practice/<id>/`, `reference/`, `background/`, `glossary/`, `search/`) |
| `schemas` | Zod schemas: sourced facts (`source`, `sourced()`, `unverified`, `checkSourceIds()`, `citer()`), questions, micro modules, guides, series, decision trees, glossary |
| `series` | Series rules as plain functions (`checkSeries`, `guidePath`, `seriesParts`), used by `data` and unit-tested |
| `content` | `courseCollections()` for a course's `src/content.config.ts` |
| `data` | `getModules()`, `getGuides()`, `getGuidePaths()`, `getSeries()`, `getGlossary()`, `getGlossaryEntries()`, and `getStaticPaths` helpers (`guideStaticPaths`, `seriesStaticPaths(id)`, `moduleStaticPaths`). Drafts show only in `astro dev` |
| `markdown` | `md()`, `mdInline()`, `plain()`. In content data and in guide Markdown, `[text](~/learn/)` is an internal link that gets the base path |
| `search` | The `search.json` route and `searchIndex()` |
| `integration` | Astro integration: MDX, `~/` internal links in Markdown and MDX pages; external links open in a new tab, safely and accessibly |
| `layouts/Base.astro` | Page shell: header, menu, theme switch, under-construction strip, footer |
| `components/*` | `Question`, `DecisionTree`, `GuideCard`, `Tags`, `Cite`, `Sources`, `Unverified`, `Feedback`, `Figure`, `Thumb` + `Lightbox`, `Cover`, `CourseMap`, `EntryList` (linked cards), `PracticeLists` (modules and cases), `SearchBox` |
| `pages/*` | `GuidesPage`, `GuidePage`, `SeriesPage`, `ModulePage`, `LearnPage` (the course page), `PracticePage`, `ReferencePage`, `GlossaryPage`, `SearchPage`, `ComingSoonPage`: mounted by thin route files in a course. Each passes a `head` slot through, for course fonts |
| `styles/base.css` | Base styles and theme tokens. `--accent` comes from the course config |

## Setting up a course

`astro.config.mjs`: `integrations: [platform()]` (from `@cohorts/platform/integration`).

`src/content.config.ts`:

```ts
import { courseCollections } from '@cohorts/platform/content';
export const collections = courseCollections();
```

Route files (see `courses/logos/src/pages/` for the full set): `learn/index.astro`, `reference/index.astro`, `practice/[id].astro`, `guides/[id].astro`, `glossary.astro`, `search.astro`, `search.json.ts`. A course with modules or cases adds `practice/index.astro` and sets `practicePage: true` (see `courses/exegesis/`). A series needs two more at its path, e.g. `learn/decisions/index.astro` (`<SeriesPage id="…" />`) and `learn/decisions/[id].astro` (`getStaticPaths = seriesStaticPaths('…')`, `<GuidePage …/>`). Each is three to six lines that pass the course config to a platform page.

Content files:

| File | Holds |
|---|---|
| `src/content/modules/<id>.yaml` | One micro module (format: ADR 0004; examples in `fixtures/modules/`) |
| `src/content/lessons/<id>.yaml` | One lesson of a course, in the micro module format. `getLessons()` lists them; the course gives them a route and passes `lesson` (course name, page, place) to `ModulePage`. They are not listed on the Practice page |
| `src/content/guides/<id>.md` or `.mdx` | One guide: front matter per the `guide` schema (including `summary`, its description, and `tags`, its hashtags), body in Markdown. An `.mdx` guide may import course components (for example collation cards) and `DecisionTree`. **An `.mdx` file is code** (ADR 0005): review every change to one as a code change |
| `src/content/series.yaml` | A list of series: `id, title, path, summary, intro`. A guide joins one with `series: { id, part }`; it is then served at `<path><guide id>/` with "Part n of N" (n is its position among the live parts) and previous/next links. Series ids and paths must be unique and not inside `guides/`, `practice/`, `glossary/` or `search/`; the build checks that each route serves its page at the path in the data |
| `src/content/trees/<id>.yaml` | One decision tree: question, step and outcome nodes linked by options, plus required `sources`. The schema rejects a missing target, an unreachable node, a node with no path to an outcome, a question with fewer than two options, a step without exactly one option, an outcome with options, and repeated option labels. Use `<DecisionTree id="…" />` once per page (`level={3}` inside an h2 section) |
| `src/content/glossary.yaml` | A list of entries: `id, term, plain, group, source, checked` |
| `src/content/glossary-groups.yaml` | A list of groups: `id, title, intro, order, style (sign or word)` |

A step that needs a course widget names it (`embed: { name: collation, args: {...} }`), and the course page passes the component: `<ModulePage ... embeds={{ collation: Collation }} />`. A missing component fails the build.

## Tests

`npm test` (at the root or in this folder) checks the fixtures in `fixtures/modules/` and `fixtures/trees/` and every course's module files against the schemas, checks that bad data is rejected, tests the series rules and the two link passes. It needs Node 22.18 or later, which runs TypeScript directly.

Type-checking: the platform has no Astro app of its own, so `courses/logos/tsconfig.json` includes `platform/src` and `npm run check` checks it there.

## Course-only code

Textual Criticism keeps its witness profiles, sigla lookup, collation cards, coverage bars, the Decide step and its reference-book layout in `courses/textual-criticism/`: they are specific to that course. Its giscus comments were dropped in the move.
