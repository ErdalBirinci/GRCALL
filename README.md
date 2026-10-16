# GRCALL

**One system for the whole GRCHub library.** GRCALL takes the `GRCHUB-NATION` landing page
as the home page and brings every training simulation published in that organization
underneath it — same origin, same navigation, same catalog, one build.

- **Home page** — the GRCHub landing page, preserved as-is, with one added section that
  lists the entire training library.
- **Training hub** — `/trainings`: all **93** trainings in **6** categories, searchable and
  filterable by landing-page framework name and by seniority.
- **Training runner** — `/trainings/<slug>`: launches any simulation inside the platform
  with shell chrome, progress and previous/next navigation.

Everything is served from a single deployment. Nothing links out to a third-party host.

---

## Quick start

```bash
npm install       # one dependency tree for the shell and all 93 trainings
npm run dev       # builds the catalog + all trainings, then starts the dev server
```

On a cold clone `npm run dev` compiles 93 applications once (~90 s) and then starts Vite.
Afterwards it is instant, and `npm run dev:fast` skips straight to the dev server.

```bash
npm run build     # catalog -> 93 training bundles -> shell bundle, all into dist/
npm run preview   # serve the built system
npm run verify    # check every route and bundle over HTTP against a running server
npm run typecheck # tsc over the shell (and the vendored landing page)
```

---

## What is in here

```
├── src/                 the shell application (landing page + hub + runner)
│   ├── landing/         the GRCHub landing page components
│   ├── hub/             catalog UI: explorer, cards, shell header
│   ├── routes/          home / catalog / training runner / 404
│   ├── lib/             history router + local progress store
│   └── data/catalog.ts  generated: the training catalog (see below)
├── trainings/           vendored source of all 93 training applications
├── build/               shared Vite config used to build one training
├── scripts/             catalog, build, verification and vendoring tooling
├── data/                machine-readable catalog, build report, upstream metadata
└── public/t/<slug>/     built training bundles (generated, not tracked)
```

## How it was assembled

Every repository in `GRCHUB-NATION` is a standalone Google AI Studio export: a Vite +
React + TypeScript application with its own `index.html`, Tailwind theme and dependencies.
GRCALL keeps those applications intact and integrates them at the **build and routing**
layer rather than rewriting them:

1. **Vendored sources** — `scripts/vendor-trainings.mjs` copies each repository's source
   into `trainings/<slug>/`, dropping lockfiles, package manifests and dev scratch files.
2. **One dependency tree** — the union of every training's runtime dependencies is
   declared once in the root `package.json`, so 93 applications build from one
   `node_modules` instead of 93 installs.
3. **Isolated builds** — `build/training.vite.config.mts` compiles each training as its own
   Vite project (`root` = the training directory, `base` = `/t/<slug>/`). A failure in one
   simulation can never break the others; `data/build-report.json` records the outcome.
4. **Catalog** — `scripts/build-catalog.mjs` joins three sources to produce the catalog:
   the vendored trainings, the curated titles/categories/tags that the legacy `grchub.eu`
   portal hard-coded (`data/upstream-catalog.json`), and the framework names that appear on
   the landing page itself (`Glossary`, `Features`, `Roadmap`, …).
5. **Shell** — the landing page becomes the home route; the catalog and runner are added
   around it. Training bundles are served from `public/t/` by the same origin.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the reasoning behind these choices,
and [docs/TRAINING-MAP.md](docs/TRAINING-MAP.md) for the full landing-page ↔ training
mapping.

## Adding or refreshing a training

```bash
npm run vendor                                    # re-copy sources from GitHub
npm run build:trainings -- --only=<slug> --force  # rebuild one training
npm run build:catalog                             # rebuild the catalog
npm run build                                     # rebuild everything
```

The catalog records whether each training's bundle exists, so `build:catalog` must run
**after** `build:trainings` — which is the order both `npm run dev` and `npm run build`
use. Running the catalog step first marks every training unavailable.

## Progress and data

GRCALL has no backend. The shell is a static bundle and learner state — started,
completed and favourite trainings — is stored in the browser under a single
`grcall:library:v1` localStorage key. No account, no cookie, no server-side storage.

It also has no model provider. Nothing in the system calls Gemini or any other hosted AI
API, and no API key is needed to install, build or run it — every training is a
self-contained offline simulation.

## Attribution and licenses

The shell, the landing page and all 93 training applications originate from the
`GRCHUB-NATION` organization. GRCALL is an integration layer over that work; each
training's own license and authorship continue to apply. Upstream repository names are
preserved as the directory names in `trainings/` and recorded per entry in the catalog.
