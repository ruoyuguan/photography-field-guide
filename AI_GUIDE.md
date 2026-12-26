# Photography Field Guide AI Guide

This file records the project structure and conventions for coding assistants. See [README.md](README.md) for setup and [CONTEXT.md](CONTEXT.md) for domain terminology.

## Project overview

Photography Field Guide is a bilingual learning site based on ScrewFast. The active stack is Astro 7, Starlight, Tailwind CSS 4, TypeScript, and Preline. The current site includes bilingual Learn content, six Practice missions (C1–C6), three interactive tools, Camera Taxonomy, Glossary, Gear, Galleries, Resources, and About. Read `docs/STATUS.md` for the latest verified inventory and review results. Do not expose unfinished features as working functionality.

Marketing locales are **en** (default, no prefix) and **zh-cn** (`/zh-cn/`). Shared views receive the locale explicitly; middleware exposes it as `Astro.locals.locale` and its strings as `Astro.locals.copy`. Locale routing helpers belong only in `src/utils/locale.ts`.

## Development workflow and project memory

For the next content and practice iteration, read [the development workflow prompt](docs/DEVELOPMENT_WORKFLOW_PROMPT.md), [the user question bank](docs/QUESTION_BANK.md), and [the reference link inventory](docs/REFERENCE_LINKS.md). The workflow prompt retains historical proposals; use its current-state note and the latest user request. Current implementation and verification remain in `docs/STATUS.md`. Follow the current user request when it limits the execution scope. For Camera Taxonomy, consult the [coverage plan](docs/CAMERA_TAXONOMY_PLAN.md) and [first-batch review](docs/CAMERA_TAXONOMY_REVIEW.md).

## Local working directory and reading experience

Use `/Users/ruoyu/photography-field-guide` for all subsequent local development. The old Kimi task checkout and isolated audit copies are retired after verification; do not switch development back to them.

Human readability and cognitive load are the primary design constraints. Keep normal controls and key results together, disclose advanced settings progressively, and use generic sensor formats in general tools. Keep exact camera models in the gear guides and clearly marked examples.

## Path aliases

Use the aliases defined in `tsconfig.json`:

| Alias           | Resolves to            |
| --------------- | ---------------------- |
| `@/*`           | `src/*`                |
| `@components/*` | `src/components/*`     |
| `@content/*`    | `src/content/*`        |
| `@data/*`       | `src/data_files/*`     |
| `@images/*`     | `src/images/*`         |
| `@scripts/*`    | `src/assets/scripts/*` |
| `@styles/*`     | `src/assets/styles/*`  |
| `@utils/*`      | `src/utils/*`          |
| `@views/*`      | `src/views/*`          |

## Active structure

- `src/pages/index.astro` and `src/pages/zh-cn/index.astro` are thin shells around `src/views/HomeView.astro`.
- `src/copy/en.ts` defines the `Copy` shape. `src/copy/zh-cn.ts` explicitly translates every active string and may inherit unused optional template modules from English.
- `src/content/docs/` contains Starlight MDX guides. Chinese guides mirror English slugs under `zh-cn/`, so language switching preserves the current guide.
- `src/content/taxonomy/` stores the bilingual Camera Taxonomy dimensions. `/cameras/` renders published dimensions. Individual dimension pages also require `detailed: true` and sourced explanations in both languages.
- `src/content/glossary/` supplies both the searchable glossary and its enriched term pages. Use stable IDs in dimension and camera references. Published terms with explanations get detail pages. Other published terms have an anchor on the index.
- `src/content/cameras/` remains the source for gear specifications and camera classifications. `src/utils/taxonomy-validation.ts` checks entity relationships and is called from `src/utils/content-validation.ts` at build time.
- `src/utils/photography/format-comparison.ts` holds format presets, metrics and common-scale geometry for the bilingual `/tools/format-comparison/` page. Keep nominal film formats distinct from actual image areas.
- `scripts/taxonomy-routes.mjs` supplies new routes to the smoke and build checks. `scripts/browser-taxonomy-checks.mjs` covers the taxonomy, glossary, example camera and format tool in the browser.
- `src/components/BrandLogo.astro`, `src/images/icon*`, and `src/images/social.png` hold project branding.
- `src/data_files/constants.ts` and `astro.config.mjs` contain public-site metadata. Keep their URLs aligned.
- `src/data_files/practice-catalog.ts` supplies the C1–C6 navigation catalog. C1–C5 retain the shared mission store; C6 retains its dedicated content, controller, and version-1 storage key. Do not register C6 in the shared store or migrate its saved progress merely to expose it in navigation.
- `src/utils/practice/index-progress.ts` reads both practice stores for catalog status and clears exactly their two progress keys. Preserve theme and unrelated browser data; individual task resets remain scoped to their task.
- The Learn reading lists use relative `./` lesson links. Keep their order in both languages aligned with the Starlight sidebar in `astro.config.mjs`. Its explicit cross-topic groups determine the previous and next links. `pnpm test:build` checks the rendered links for every lesson and both locales.
- `LearningStarts.astro` shares the three intent-based entry links across Home and Learn. Keep those labels and routes in `src/copy/learning-starts.ts`; all entries remain available without JavaScript.
- `PracticeOverview.astro` provides the static mission map and browser-progress suggestion. `selectPracticeSuggestion()` uses curriculum order, not recent activity, and never writes progress. Keep both original stores authoritative.
- `MissionNavigation.astro` gives each task a related lesson, contextual directory return and suggested continuation. Preserve `#mission-<id>` targets and keyboard focus clearance below the navbar.
- Content date-only fields use the maintainer authoring calendar, **Asia/Shanghai**, via `contentReviewDate()`. This is independent of build-machine or visitor time zones; future dates remain rejected.
- `scripts/smoke.mjs` checks the built bilingual routes and rejects visible template demo text.

Unused ScrewFast views, collections, copy modules, and optional components may remain as source material; they have no public routes. Do not delete optional components merely because the current home page does not import them. If an active route is added, replace its demo content and add both locales plus smoke coverage.

## Conventions

- **Copy:** put user-facing interface and home-page strings in `src/copy/`; do not hard-code localised prose in shared views. Stable IDs, not translated labels, drive link logic.
- **URLs:** use `localePath()` for marketing links. Starlight guide links include the appropriate locale prefix explicitly.
- **Metadata:** use `MainLayout` and `buildPageMetadata()` rather than hand-writing schema.org markup.
- **Styling:** use Tailwind CSS 4 syntax and retain responsive, keyboard-focus, and dark-theme states.
- **Images:** imported assets use `@images/`; static public files live in `public/`.
- **Scientific accuracy:** distinguish field-of-view equivalence from physical focal length, exposure brightness, depth of field, and total light. Do not multiply exposure settings by crop factor.
- **Interactions:** sliders must be native accessible inputs with labels, keyboard support, useful fallback text, and calculations separated from presentation where practical.

## Commands

- `pnpm dev` — start the development server; CLI host/port arguments pass through to Astro.
- `pnpm build` — run `astro check`, build, and post-process HTML.
- `pnpm test:unit` — check photography models and practice logic.
- `pnpm test:build` — check the built site with the same `SITE_BASE` used for the build.
- `pnpm test:browser` — run Chrome on a root build. Set `PFG_BROWSER_SCOPE=optics` for the calculators and optics path only. Set `PFG_SCREENSHOT_DIR` to keep screenshots.
- `pnpm test:smoke` — serve `dist/` temporarily and check key bilingual routes.
- `pnpm format:fix` — format project files with Prettier.
- `python scripts/generate_brand_assets.py` — regenerate raster brand assets with Pillow.

Do not claim a change is verified until the relevant build or test has been run after that change.

The MVP scope and first-publish procedure are in `docs/MVP_RELEASE.md`. `.github/workflows/pages.yml` is deliberately manual-only and project-scoped. Do not add automatic publish triggers, run the workflow, push commits, or change repository visibility without the user’s explicit request. The personal-homepage repository is outside this project’s edit scope.

Raw audit logs and saved HTTP headers are preserved verbatim. `.gitattributes` exempts only those evidence files from Git whitespace diagnostics; source and Markdown checks remain unchanged. Do not rewrite historical evidence to remove terminal spacing or protocol line endings.
