# GRCALL architecture

How 93 independently written applications were turned into one system, and why each
decision was made the way it was.

## The starting point

`GRCHUB-NATION` contains 96 repositories. One is the landing page, one is an unrelated
monorepo, and the remaining 93 are training simulations. They were not written as a
suite — they are 93 separate Google AI Studio exports, each a self-contained Vite +
React + TypeScript application with:

- its own `index.html`, `src/main.tsx` and Tailwind v4 stylesheet;
- its own curated theme (`@theme` tokens, custom colours, Google Fonts, comic-book look);
- its own dependency list and, in several cases, its own entry convention
  (`/script.js`, `grc-src.js`, a service worker, a canvas game loop).

A legacy portal (`grchub.eu`) listed them by **linking out** to `*.ai.studio` deployments.
Those hosts now return 404, so the library had no working front door at all.

## The goal

Make the landing page the home page, put every training underneath it as a single
system, and make the whole thing actually work from one repository.

## Why the trainings were not merged into one React app

The tempting approach — pull all 93 `App.tsx` trees into one bundle behind a router —
fails on this codebase for concrete reasons:

| Problem | Why merging breaks |
| --- | --- |
| Tailwind | 93 stylesheets each do `@import "tailwindcss"`, 46 define their own `@theme` tokens, many add global element selectors. Concatenated, themes collide and preflight duplicates. |
| Global CSS | Each app defines plain classes (`.card`, `.panel`) with different meanings. There is no scoping to isolate them. |
| `#root` | Every entry mounts to `document.getElementById('root')` and owns the document body. |
| Aliases | `@/` means `<repo>/src` in 4 files and `<repo>/` in others — a single Vite alias cannot serve both. |
| Failure radius | One broken app would fail the whole build, taking the other 92 with it. |

Merging would mean rewriting 93 applications — losing the fidelity that makes them
valuable — to reach the same user-visible result.

## The chosen approach: build-time integration, isolated bundles

GRCALL integrates at the **build and routing** layer. Each training stays byte-for-byte
the application it was, and is compiled as its own Vite project:

```
trainings/<slug>/index.html ──vite build (root=trainings/<slug>)──▶ public/t/<slug>/
                                        base = /t/<slug>/
```

The shell is a separate small Vite application that renders the landing page at `/`,
the catalog at `/trainings` and the runner at `/trainings/<slug>`. Because the built
trainings land in `public/`, Vite copies them into `dist/` and the dev server serves them
directly — no proxy, no second server, no separate deployment.

### What this buys

- **Fidelity** — each simulation runs its own bundle, with its own Tailwind theme, fonts
  and globals, exactly as it did standalone.
- **Isolation** — CSS, globals and router state cannot leak between trainings.
- **Failure containment** — `build:trainings` records per-training results in
  `data/build-report.json`; a training that fails to build is marked unavailable in the
  catalog instead of silently 404-ing. Only a total failure aborts the build.
- **Speed** — all 93 compile in ~90 s at concurrency 6, from **one** `node_modules`,
  because the dependency union is highly uniform (react 19, vite 6, tailwind 4, lucide,
  motion) and is declared once at the root.
- **Incrementality** — rebuilds skip any training whose bundle is newer than its sources,
  and `--only=<slug>` targets one.

### Why the runner uses a same-origin iframe

The runner hosts each bundle in an `<iframe>` pointed at `/t/<slug>/`. This is what makes
isolation real at runtime, but it is also same-origin, so the shell can still:

- keep its own chrome (title, category, landing-page terms, favourite/complete/reload)
  and previous/next navigation around the simulation;
- track learner progress in `localStorage`;
- offer "open full screen" to the bare bundle.

### One gotcha worth knowing

The training bundles live under `public/t/<slug>/`, and a request for the bare directory
`/t/<slug>/` hits Vite's SPA history fallback **before** the static handler — handing back
the shell document and silently breaking every simulation. `vite.config.ts` therefore
installs a small middleware in both `configureServer` and `configurePreviewServer` that
rewrites `/t/<slug>/` to `/t/<slug>/index.html`. `scripts/verify.mjs` asserts this
explicitly: it fails if a training document ever contains the shell's title.

### Titles the editor left behind

46 of the exports still carried the editor's placeholder `<title>` ("My Google AI Studio
App"). Inside the shell's iframe it is invisible — the runner renders the catalog title —
but it becomes the tab title when a training is opened full screen, so
`training.vite.config.mts` rewrites it at build time to the training's own name. Doing it
in the build, rather than editing the vendored files, means `npm run vendor` cannot bring
the placeholder back.

## The catalog: matching trainings to the landing page

The landing page names ten frameworks in its glossary (GDPR, ERM, ESG, AML, KYC, SOX,
CCPA, ISO 27001, PCI DSS, BCP) and mentions more in its copy (ISO, COSO, risk assessment,
audit preparation, advanced governance).

Titles alone would not connect those promises to the library, so
`scripts/build-catalog.mjs` joins three sources:

1. **Vendored trainings** — the 93 directories under `trainings/`.
2. **Curated metadata** — `data/upstream-catalog.json`, extracted from the legacy portal's
   `App.tsx` by `scripts/extract-upstream-catalog.mjs`. This is the only place where the
   trainings were ever grouped, titled, tagged and given a seniority level by a human.
3. **Landing page vocabulary** — the term list in the catalog builder, whose matching
   patterns are checked against each training's title, description, tags and slug.

Every training therefore carries `landingTerms`: which of the home page's named
frameworks it actually covers. That is what the explorer filters on, what the runner shows
in its chrome, and what makes the home page's claims verifiable.

`data/catalog.json` is the canonical machine-readable output; `src/data/catalog.ts` is the
same data as a typed module; `docs/TRAINING-MAP.md` is the human-readable table.

## Verification

Two layers, both looking at the system the way it is actually used:

- `npm run typecheck` — strict `tsc` over the shell and the vendored landing page.
- `npm run verify --base=<url>` — over HTTP: every shell route returns the SPA document,
  every `/t/<slug>/` returns that training's **own** document (not the fallback), and every
  asset that document references resolves with a plausible content-type and a
  non-trivial body. Run against both the dev server and the production build.

## Known limitations

- **No model provider.** Nothing in GRCALL imports `@google/genai` or calls a hosted model
  API, and the build injects no API key — every training is a self-contained offline
  simulation. The dependency and the `GEMINI_API_KEY`/`API_KEY` build-time defines were
  removed so the system builds and runs with no credentials at all.
- **External assets.** Trainings still reference Unsplash images and Google Fonts, which
  require network access. The landing page's own broken noise texture (a
  `grainy-gradients.vercel.app` URL that now returns 402) was replaced with a local
  `public/noise.svg`.
- **Legacy hosts.** The standalone Google AI Studio deployments the trainings were first
  published to no longer exist. Their addresses survive only in `data/upstream-catalog.json`,
  the extraction input that supplied the curated categories and tags; the catalog, the shell
  and the training bundles reference none of them.
- **Two frameworks with no training.** The landing page glossary lists `KYC` and `SOX`;
  no repository in the organization covers them, so they appear in no training's
  `landingTerms`. Closing that gap means building two new trainings.
