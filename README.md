# Photography Field Guide

**English** | **[简体中文 →](README.zh-CN.md)**

[Open the guide](https://ruoyuguan.github.io/photography-field-guide/) · [Start learning](https://ruoyuguan.github.io/photography-field-guide/learn/) · [Why is my photo blurry?](https://ruoyuguan.github.io/photography-field-guide/learn/exposure/shutter-speed/#blur-check) · [Try a field exercise](https://ruoyuguan.github.io/photography-field-guide/practice/)

A bilingual photography learning site for beginners, built with Astro, Starlight, and Tailwind CSS. English is the default language. Simplified Chinese is available under `/zh-cn/`.

The project is based on the open-source [ScrewFast](https://github.com/mearashadowfax/ScrewFast) template and retains its MIT license.

## Contributors

- [@ruoyuguan](https://github.com/ruoyuguan) — Project owner, product direction, content decisions, and publishing.

### AI-assisted development

- **Kimi (Moonshot AI)** — Feature implementation, debugging, automated checks, documentation, and engineering delivery.
- **ChatGPT (OpenAI)** — Product architecture, content design, technical review, and MVP refinement.

AI assistants supported the development of this project. The project owner directs the work and makes the final decisions on published changes.

## Current scope

- English and Simplified Chinese learning paths with 26 subject tutorials and an orientation, maintained as 54 MDX documents in 27 bilingual pairs.
- Shared intent-based starting links, a compact six-task route map, browser-progress suggestions and contextual returns, with every mission freely available.
- Six bilingual practice missions: light direction, subject–background framing, a three-photo neighborhood story, photo selection / review, safe backup / export, and lightweight editing. They include prediction, explanatory feedback, local observation or actions, self-review, and browser progress without accounts or aesthetic scores. C5 links to C6; the editing exercise compares brightness, white balance, and crop separately and permits an unchanged final version.
- Three interactive tools explain crop factor and equivalent focal length, exposure stops, and physical format dimensions. The exposure tool compares examples from the lessons. It reports light per unit area separately from nominal output brightness.
- The shutter lesson helps you check a blurred photograph against a stationary edge and try one change. Its motion comparison, the near/far focus exercise and the return to photo review work without handing over any images.
- Compare a white cup under different lamps, check two renderings of the same exposure, and decide whether a cropped copy has enough pixels for a print. No photos or filenames are collected.
- A Camera Taxonomy explorer introduces 16 dimensions, all with detailed guides, a comparison of the X-T5, GFX100RF, and D200, a Pentax 17 half-frame example, and original viewfinding diagrams. D13 translates sixteen photographic applications into task briefs, with three native self-checks and links to C1–C4. D14 organizes seventeen specialized imaging systems around five measurement questions, three native self-checks, and twelve checked technical references. D15 maps sixteen file and workflow concepts onto five stages, with three native self-checks, twelve checked technical references, and links to four existing workflow tutorials. D16 connects fourteen sourced milestones and nine intersecting system routes, with three native self-checks, twelve checked historical references, four related tutorials, and the format comparison tool.
- A searchable bilingual glossary with 42 terms, eight of which have dedicated detail pages.
- Camera and lens guides, 13 published resources and three ways to read the same manufacturer sample page. Page captions, embedded EXIF and original files are tracked separately.
- Localized navigation, language switching, documentation search, 404 pages, metadata, and root / subpath deployment checks.

Of 80 structured records, 79 are public and one reference is awaiting review. The build generates 150 content pages and two error documents. Explore [motion and focus](https://ruoyuguan.github.io/photography-field-guide/learn/exposure/shutter-speed/#blur-check) or try the [camera classification challenge](https://ruoyuguan.github.io/photography-field-guide/cameras/). See the [learning path review](docs/BLUR_REVIEW.md) for design decisions and [project status](docs/STATUS.md) for release evidence. The [taxonomy coverage plan](docs/CAMERA_TAXONOMY_PLAN.md), [initial taxonomy review](docs/CAMERA_TAXONOMY_REVIEW.md) and [editing practice integration notes](docs/C6_INTEGRATION_REVIEW.md) describe the earlier work.

### Routes

| Section           | English                     | 简体中文                          |
| ----------------- | --------------------------- | --------------------------------- |
| Home              | `/`                         | `/zh-cn/`                         |
| Learn             | `/learn/`                   | `/zh-cn/learn/`                   |
| Practice          | `/practice/`                | `/zh-cn/practice/`                |
| Tools             | `/tools/`                   | `/zh-cn/tools/`                   |
| Crop factor       | `/tools/crop-factor/`       | `/zh-cn/tools/crop-factor/`       |
| Exposure stops    | `/tools/exposure-stops/`    | `/zh-cn/tools/exposure-stops/`    |
| Format comparison | `/tools/format-comparison/` | `/zh-cn/tools/format-comparison/` |
| Camera Taxonomy   | `/cameras/`                 | `/zh-cn/cameras/`                 |
| Glossary          | `/glossary/`                | `/zh-cn/glossary/`                |
| Gear              | `/gear/`                    | `/zh-cn/gear/`                    |
| Galleries         | `/galleries/`               | `/zh-cn/galleries/`               |
| Resources         | `/resources/`               | `/zh-cn/resources/`               |
| About             | `/about/`                   | `/zh-cn/about/`                   |

## Local development

Feature development is paused as of 30 December 2026. The published guide remains available. Before resuming, check the [handoff notes in Chinese](docs/STATUS.md) and the latest successful [Pages deployment](https://github.com/ruoyuguan/photography-field-guide/actions/workflows/pages.yml).

The canonical local checkout is `/Users/ruoyu/photography-field-guide`. Run development and checks from this directory.

Use Node.js **22.23.4 or newer** and pnpm **10.34.9**. `.node-version` selects Node 24.22.1 for version managers that support it.

```bash
cd /Users/ruoyu/photography-field-guide
pnpm install --frozen-lockfile
pnpm dev
```

Keep the development server on this computer. The lockfile currently resolves Vite 8.3.4, which is affected by a [security advisory for network-exposed development servers](https://github.com/advisories/GHSA-p4f5-76q4-ffq7). Use the published site for sharing. The following command selects a local port.

```bash
pnpm dev --host 127.0.0.1 --port 4321
```

If pnpm is not installed globally, this verified equivalent runs the pinned version without changing project dependencies:

```bash
npm exec --yes --package=pnpm@10.34.9 -- pnpm dev
```

## Checks

```bash
pnpm format:check
pnpm test:unit
pnpm build
pnpm test:smoke
pnpm test:build
```

`pnpm test:unit` covers photography formulas, units and boundary inputs, taxonomy relationships, task feedback, practice persistence and reset, and the combined C1–C6 catalog. Execution results belong to the current validation record. `pnpm build` runs type checking, validates content, creates the static site in `dist/`, and minifies its HTML. The smoke test checks all current public pages and retired/unknown routes. The artifact test checks internal links and assets, canonical/hreflang URLs, 404 `noindex`, manifest, robots, sitemap, and search artifacts.

After a root-path production build, an optional real-browser check verifies the language menu, Chinese navigation, English and Chinese search, proportional sensor diagram, calculator results, slider/input synchronization, keyboard operation, reset and error states, no-JavaScript fallbacks, mobile overflow, mission feedback, local progress, backup/export learning, restricted-storage theme controls, the six-task catalog, C5 → C6 navigation, both progress namespaces, the shared editing-scene geometry, and the taxonomy reading paths and format comparison.

```bash
pnpm build
pnpm test:browser
```

The browser check uses an installed Google Chrome (override `CHROME_BIN` if necessary) and a temporary production preview. It uses a profile in the system temporary directory and closes only its own Chrome and preview processes. Normal completion, errors, SIGINT, and SIGTERM share the cleanup routine. SIGKILL or a system crash cannot run JavaScript cleanup. It is not part of CI; Starlight disables actual Pagefind search in the development server.

After a root build, use `PFG_BROWSER_SCOPE=recovery pnpm test:browser` to check missing URLs, static instructions and recovery when scripts load.

Use `PFG_BROWSER_SCOPE=practice-order pnpm test:browser` to follow the six missions in both languages. The checks cover keyboard focus, names and descriptions in Chrome’s accessibility tree, feedback, drafts, progress changes from a second document, and the first Tab after returning from a lesson. They also exercise the navigation menu and prediction form with larger browser text at 390 × 844 and 683 × 384. Use `PFG_BROWSER_SCOPE=titles pnpm test:browser` for bilingual lesson and gear searches, the linked ISO comparison, and exercises that work without manual camera controls or JavaScript. Both checks also run in the full and project-path suites. See the [review notes](docs/PRACTICE_ORDER_REVIEW.md) for the scope and limits of these checks.

Test a GitHub Pages project subpath with:

```bash
SITE_BASE=/photography-field-guide pnpm build
SITE_BASE=/photography-field-guide pnpm test:smoke
SITE_BASE=/photography-field-guide pnpm test:build
SITE_BASE=/photography-field-guide PFG_BROWSER_SCOPE=project pnpm test:browser
```

Run the ordinary root-path build again after a subpath test so `dist/` matches the default local configuration. CI runs both builds and their static checks. Run the browser checks locally.

## Project map

- `src/pages/` and `src/pages/zh-cn/` — marketing routes; Starlight supplies the Learn routes.
- `src/content/docs/learn/` and `src/content/docs/zh-cn/learn/` — paired articles.
- `src/content/{taxonomy,glossary,cameras,lenses,resources,galleries}/` — structured records.
- `src/utils/content-schema.ts` — shared Zod schemas and strict ISO-date validation.
- `src/utils/content-validation.ts` and `src/utils/taxonomy-validation.ts` — bilingual pairing, publishing, cross-entity references, prerequisites, mounts, and resource verification.
- `src/content/i18n/zh-CN.yml` — localized Starlight/Pagefind interface text.
- `src/components/tools/` and `src/views/ToolsIndexView.astro` — localized tool interfaces and client controllers.
- `src/utils/photography/` and `tests/photography/` — pure photography calculations and formula tests.
- `src/data_files/practice-catalog.ts` and `src/utils/practice/index-progress.ts` — C1–C6 navigation and progress summaries. C6 keeps its existing dedicated storage key; the catalog reads both stores without migration. “Clear all practice progress” removes exactly both practice keys, preserving theme and other browser data.
- `src/utils/deployment.ts` and `src/utils/locale.ts` — deployment-aware URLs and language routes.
- `scripts/smoke.mjs` and `scripts/check-build.mjs` — local production-output checks.
- `scripts/browser-check.mjs` and `scripts/browser-tool-checks.mjs` — temporary-preview browser checks.
- `docs/` — original requirements, repository audit, architecture, content, resource, and roadmap documents.

Published non-orientation articles need real sources and a review date. Unpublished drafts must use `draft: true`; they are not production routes. Public external resources require verified targets and evidence. Network availability is intentionally separate from offline builds.

## Deployment

The output is a static site suitable for services such as GitHub Pages, Vercel, or Netlify. `SITE_ORIGIN` controls the public origin (default `https://ruoyuguan.github.io`); `SITE_BASE` independently controls the deployment prefix (default `/`). Do not combine the base into the origin.

The site runs on GitHub Pages under `/photography-field-guide/`. Publishing requires a manual run of the [Pages workflow](.github/workflows/pages.yml). An ordinary push runs checks only. See [project status](docs/STATUS.md) for releases and [the MVP guide](docs/MVP_RELEASE.md) for initial setup.

Pages returns a shared `404.html` for missing URLs. A script selects the menu, message and recovery links from the language prefix while preserving the URL and HTTP 404 status. With scripts disabled, the English fallback also offers a direct link to the Chinese home page. `/zh-cn/404/` is a separate translated error document.

The old `/start-here/` and `/basics/...` routes were retired without redirects during pre-release development. Check redirect needs before changing URLs readers already use.

Share the website links at the top of this page. Repository visibility and website publishing are separate settings.

## Brand assets

The checked-in raster assets can be regenerated with a Python environment that includes Pillow:

```bash
python scripts/generate_brand_assets.py
```

## License

MIT. See [`LICENSE`](LICENSE). ScrewFast's original copyright and license notices are preserved.

See [sharing options](docs/SHARING_WITHOUT_GITHUB_ACCESS.md) for the earlier discussion of private development repositories.

Content review dates use the maintainer’s Asia/Shanghai authoring day, including in UTC CI builds. The current entry-path review and limits are in [docs/LEARNING_PATH_UX_REVIEW.md](docs/LEARNING_PATH_UX_REVIEW.md). Use `PFG_BROWSER_SCOPE=learning-paths pnpm test:browser` or `PFG_BROWSER_SCOPE=taxonomy pnpm test:browser` to check one area. The default command runs the full suite.
