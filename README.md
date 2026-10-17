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

Everything is served from a single deployment, and a reader's browser contacts no third
party — no font host, no CDN, no avatar service, no analytics. See
[Offline by construction](#offline-by-construction) for how that is enforced rather than
trusted.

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
npm test          # node --test: the asset, third-party and shell-promise invariants
```

CI runs exactly these, in this order, and then runs `verify` against the build it just
made — see [.github/workflows/ci.yml](.github/workflows/ci.yml).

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

## Offline by construction

The exported trainings assumed a browser with internet access: they linked Google Fonts,
drew avatars from `api.dicebear.com`, loaded Tailwind's Play CDN, called two cdnjs globals,
pulled photographs from Unsplash, played three sound effects from `actions.google.com` and
painted a background from an AI image endpoint. On a platform whose subject is GDPR, that
sent every reader's address to a dozen third parties — and left the typography broken and
the avatars missing wherever the network was not available.

GRCALL vendors all of it. One script per kind of asset downloads what the sources name, the
build rewrites every URL to the local copy, and the result is committed:

```bash
npm run vendor:fonts     # 17 families, 189 WOFF2 files  -> public/fonts/
npm run vendor:avatars   # 18 speaker avatars             -> public/avatars/
npm run vendor:remote    # scripts, sounds, one image     -> public/remote/, data/remote-assets.json
```

Three things keep it that way:

- `npm test` fails when a first-party source starts *loading* something the build does not
  rewrite, or when a vendored asset a source names is missing from the repository. It checks
  loading, not the presence of a hostname, so documentation links and mock API responses do
  not register as dependencies;
- `npm run verify` checks the running server: every training document must be its own, every
  asset it references must resolve with a sensible content type, nothing may name a
  third-party host, and each document must link the self-hosted font sheet;
- a missing bundle answers **404**. Without that, the shell's history fallback served the
  landing page for any `/t/<slug>/`, and a broken link looked exactly like a working one.

What is vendored, and under which licence, is inventoried in
[THIRD-PARTY.md](THIRD-PARTY.md).

## Progress and data

GRCALL has no backend. The shell is a static bundle and learner state — started,
completed and favourite trainings — is stored in the browser under a single
`grcall:library:v1` localStorage key. No account, no cookie, no server-side storage.

It also has no model provider. Nothing in the system calls Gemini or any other hosted AI
API, and no API key is needed to install, build or run it — every training is a
self-contained offline simulation.

Nothing the landing page says about a learner is invented. The header chip, the milestones,
the printable record and the panel closing the training band are all computed from that one
local store by `src/lib/progress.ts`, and the printable record says on its face that a
self-reported completion is not an accredited certificate. The page used to do the opposite:
invented customers, dated articles, a 98.5% compliance score, a user base of “+2k” and a
sign-up flow with plans, prices and a verification code of `123456`. `npm test` fails if any of
those comes back, along with the shell's accessibility and error-boundary wiring.

## Attribution and licenses

The shell, the landing page and all 93 training applications originate from the
`GRCHUB-NATION` organization. GRCALL is an integration layer over that work; each
training's own license and authorship continue to apply. Upstream repository names are
preserved as the directory names in `trainings/` and recorded per entry in the catalog.

Bundled third-party assets — fonts, avatars, scripts, sounds and photographs — are
inventoried with their licences in [THIRD-PARTY.md](THIRD-PARTY.md). One of them requires
visible attribution (the Micah avatars are CC BY 4.0), which the site footer provides.
