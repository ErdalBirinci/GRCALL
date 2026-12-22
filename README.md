# GRCALL

![The GRCALL landing page: the GRCHub home page with the training library underneath it](docs/screenshots/home.png)

**One system for the whole GRCHub library.** GRCALL takes the `GRCHUB-NATION` landing page
as the home page and brings every training simulation published in that organization
underneath it — same origin, same navigation, same catalog, one build.

A reader lands on the page above, opens the training hub, searches 93 simulations, starts one
inside the platform, takes notes, marks it complete and keeps the record on their own device.
No account, no server, no third-party request.

| At a glance | |
| --- | --- |
| **93** trainings | **6** categories, one catalog |
| **1** static build | landing page, hub and every simulation from one deployment |
| **0** backend services | progress lives in the browser's `localStorage` |
| **0** third-party requests | fonts, avatars, scripts, sounds and images are vendored |

## Contents

- [A tour of GRCALL](#a-tour-of-grcall)
- [Quick start](#quick-start)
- [What is in here](#what-is-in-here)
- [How it was assembled](#how-it-was-assembled)
- [Adding or refreshing a training](#adding-or-refreshing-a-training)
- [Offline by construction](#offline-by-construction)
- [Progress and data](#progress-and-data)
- [Deploying](#deploying)
- [Testing](#testing)
- [Attribution and licenses](#attribution-and-licenses)

---

## A tour of GRCALL

The screenshots below come from the real build, with a small **illustrative record** seeded in
a fresh browser profile — four completions, two private notes and a weekly goal — so the
dashboard has something to show. They are regenerated with `npm run screenshots` (see
[Testing](#testing)); no real learner data is involved.

### The landing page

The home route is the GRCHub landing page, preserved rather than rebuilt: the same headline,
the same sections, the same illustrated dashboard mockup. What changed is what sits behind it.
The header's progress chip is computed from the local record, so “4 / 93 complete” is a fact
about this browser, not a marketing number.

![The training band on the landing page: filters by framework and seniority above a grid of training cards](docs/screenshots/home-library.png)

The one added section lists the whole library. Each card is a real catalog entry with its
theme, seniority tags and the landing-page frameworks it covers — so a promise made higher up
the page (“GDPR”, “ISO 27001”, “risk assessment”) can be followed directly to the trainings
that keep it. If a bundle failed to build, its card says so instead of opening a dead link.

### The training hub

![The hub: header with progress, four counters, and the week dashboard with a continue list and weekly goal](docs/screenshots/hub.png)

`/trainings` is the control room. The four counters are all derived from the same local store:
**trainings** is the catalog size, **completed** and **favourites** are lists the reader owns,
and **started** counts trainings that were opened, whether or not they were finished. Nothing
is counted twice and nothing is estimated.

Below them, the week dashboard answers the two questions a returning reader actually has:
*where was I?* and *what did I promise myself this week?* The goal is a count of completions
the reader chose — a personal target, not a score — and the card says so.

### Finding the right training

![The explorer with a GDPR query: search box, category chips, status filter and result cards](docs/screenshots/explorer.png)

The explorer filters by free text, category, landing-page framework, status (done, in progress,
not opened), favourites and sort order. Every filter lives in the query string (`q`, `category`,
`term`, `status`, `sort`, `favourites`), so a view can be linked, bookmarked and reloaded
without flooding the Back button — `popstate` restores it on navigation.

![The command palette: query "GDPR" with matching trainings and a matching private note](docs/screenshots/palette.png)

`⌘K` / `Ctrl+K` opens the same search from any route, including a training. It searches titles,
descriptions, tags, categories and — deliberately — the reader's own notes: the note shown here
is the one stored for a training, marked with a document icon. Arrow keys move, Enter opens,
Escape returns focus to where it was.

### The week at a glance

![The dashboard: continue where you left off, completed this week, and the weekly goal](docs/screenshots/progress.png)

The dashboard reads only what the shell knows: visited slugs, completion dates, and the goal.
When a training is not on the record it says “nothing started yet” rather than inventing a
streak. The same section contains the **review queue**, a spaced-repetition reminder derived
from completion dates (1, 3, 7, 21 and 45 days). A review is not a completion: it never changes
the completed list and never adds to the weekly goal.

### Learning paths

<img src="docs/screenshots/paths.png" alt="Six learning paths with per-path progress, step lists and Start/Continue buttons" width="82%">

Six editorial paths — privacy, ISO management systems, cyber resilience, AI governance, audit
and risk — suggest an order through the catalog. They are not courses and the interface does
not pretend otherwise: completing a path is not a qualification. Each card shows how many of
its steps are done, links straight to the next unfinished one, can save the whole path for
offline use, and can print a one-page summary. `npm test` checks every step against the
catalog, so a renamed training fails the suite instead of leaving a dead step.

### Inside a training

![The runner: shell header with title, completion controls and a GDPR simulation running in a same-origin frame](docs/screenshots/runner.png)

`/trainings/<slug>` launches the simulation in a same-origin iframe with the shell's chrome
around it. The chrome carries the training's title, the frameworks it covers, favourite and
completion controls, reload, full screen, and previous/next navigation through the catalog.

The shell does not trust the catalog's `available` flag alone: it sends a `HEAD` request before
showing the frame, renders a real panel when the server answers 404, and after 15 seconds
without a `load` event offers reload and a direct link instead of an endless spinner. Escape
inside the frame returns keyboard control to the shell.

A completion can come from two places, and the interface keeps them apart: the reader can mark
it complete, or the simulation can report a finished run. For the second, the shell reads a
reviewed storage probe (`src/data/completion-probes.json`) from the same-origin frame and labels
the completion as reported, with an undo. Trainings without a reviewed probe are never marked
automatically.

### Notes, details and the record

![The training detail dialog: status, description, completion, saved-work controls, notes and offline copy](docs/screenshots/training-detail.png)

Every card opens a dialog that keeps the peripheral facts in one place: category, roles,
frameworks, content review date, estimated time, whether this training has answers saved on
this device, its notes, and an **offline copy** button. The offline button fetches the training
document and its assets into the service worker's cache, which is what makes “the one training I
need on the train” possible before opening it.

Notes autosave locally, one per training. They are not the simulation's internal note field:
they belong to the shell, survive a training being rebuilt, travel in the backup, and can be
exported as Markdown. The **saved work** line is attributed per training by scanning that
training's sources for literal `localStorage` keys, so clearing answers here can only ever clear
that training's keys.

![The printable completion record: category, completion date, who recorded it and where it is stored](docs/screenshots/completion-record.png)

Once a training is complete, the same dialog can print a one-page record. It states the date,
whether the reader or the simulation recorded it, and — on its face — that this is a
self-reported training record, not a certificate, qualification or accredited certification.

### Keeping the record

<img src="docs/screenshots/backup.png" alt="The backup panel: export, import and move to another device" width="92%">

Because the record exists in one browser and nowhere else, the hub can export it as a JSON file
and import one back. The file carries the catalog record, each training's own saved session,
private notes, the weekly goal and the local error log. Importing is **additive**: it never
removes a training, never overwrites a session or note already on the device, rejects slugs this
build does not know, and reports a refused write as a failure rather than as “Added”. “Move to
another device” packages the same record into a transfer link for a fresh profile.

### On a phone

<img src="docs/screenshots/mobile-hub.png" alt="The hub at 390 pixels: stacked header, title, counters and dashboard" width="340">

The hub is usable at 390 px: the header stacks, the counters reflow into two columns, and the
page has no sideways scroll. `npm run test:e2e` checks that viewport on every run.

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
npm run test:e2e  # Playwright: the real build, real browser, real offline reload
```

CI runs these in this order and then runs `verify` against the build it just made — see
[.github/workflows/ci.yml](.github/workflows/ci.yml).

## What is in here

```
├── src/                 the shell application (landing page + hub + runner)
│   ├── landing/         the GRCHub landing page components
│   ├── hub/             catalog UI: explorer, cards, dialogs, dashboard, paths
│   ├── routes/          home / catalog / training runner / 404
│   ├── lib/             history router, local record, notes, backup, diagnostics
│   └── data/catalog.ts  generated: the training catalog (see below)
├── trainings/           vendored source of all 93 training applications
├── build/               shared Vite config used to build one training
├── scripts/             catalog, build, verification and vendoring tooling
├── data/                machine-readable catalog, build report, upstream metadata
├── docs/                architecture notes, the training map, README screenshots
└── public/t/<slug>/     built training bundles (generated, not tracked)
```

## How it was assembled

Every repository in `GRCHUB-NATION` is a standalone Google AI Studio export: a Vite +
React + TypeScript application with its own `index.html`, Tailwind theme and dependencies.
GRCALL keeps those applications intact and integrates them at the **build and routing**
layer rather than rewriting them.

```mermaid
flowchart LR
  subgraph sources["Sources"]
    T["trainings/ — 93 applications"]
    U["data/upstream-catalog.json — curated titles, categories, roles"]
    L["landing-page vocabulary"]
  end
  T --> BT["build:trainings"]
  BT --> B["public/t/slug/ — one bundle per training"]
  T --> BC["build-catalog"]
  U --> BC
  L --> BC
  BC --> C["src/data/catalog.ts"]
  B --> SH["vite build — the shell"]
  C --> SH
  SH --> D["dist/ — one static deployment"]
```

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

### Offline after the first visit

Vendoring fixed where the bytes come from; it did not make the app work with the network down,
because the browser still had no copy of the documents. `public/sw.js` now does:

- precaches the shell (`/`, its document, the manifest, the icon and the font sheet) on install;
- serves navigations network-first, falling back to the cached shell — a redeploy is picked up
  immediately, and an offline reload lands on the hub instead of the browser's error page;
- caches `/assets/` and `/t/` cache-first (both are content-addressed by the build), and
  everything else stale-while-revalidate;
- only touches same-origin GETs, and never caches a training document under the shell's
  key — the bug that made an offline reload open a random simulation instead of the hub.

The worker is registered only in a production build (`src/main.tsx`), so it never caches the
dev server. `public/manifest.webmanifest` plus the icons generated by `npm run icons`
(`scripts/build-icons.mjs`) make the app installable. `npm run test:e2e` reloads with the
network switched off to prove it.

## Progress and data

GRCALL has no backend. The shell is a static bundle and learner state — started,
completed and favourite trainings — is stored in the browser under a single
`grcall:library:v1` localStorage key. No account, no cookie, no server-side storage.

A completion can come from two places, and the interface keeps them apart: the reader can
mark a training complete, or the simulation itself can report a finished run. The second is
not a guess or a heuristic — `src/data/completion-probes.json` is a reviewed table naming,
per training, the storage key and the exact value that training writes when it is finished,
with the source line that writes it. The runner reads that value from the same-origin frame
and records the completion as `simulation`, which the runner labels and lets you undo.
Trainings that are not in the table keep the manual flow and are never marked automatically.

“Reset my progress” on the hub clears the catalog record **and** the answers the trainings
saved for themselves, plus the local error log, so a reset really starts over. Restoring a
backup is additive and also brings the trainings' saved sessions and the error log with it;
a write the browser refuses is reported as a failure rather than as “Added”.

Because that record exists only in one browser, the hub can export it as a JSON file and
import one back (`src/lib/progressBackup.ts`, `src/hub/ProgressBackup.tsx`). Version 2 carries
the catalog record, **the trainings' own saved sessions** (`src/lib/sessionStore.ts`), the
reader's private notes, the weekly goal and the local error log. The file has a format tag and
a version; parsing rejects anything else, drops slugs this build does not know, refuses shell
keys and oversized values, and imports are **additive** — a restore never removes a training
and never overwrites a session or a note that is already on the device. There is no upload:
the export is a local blob, the import a local file.

### The hub around the record

What the shell knows, it shows — and the rest is marked as unknown rather than estimated:

- **Learning paths** (`src/data/paths.ts`) are a suggested order through six groups of
  trainings, with per-path progress. They are editorial, not generated: `npm test` checks every
  step against the catalog, so a renamed training fails the suite instead of leaving a dead step.
- **Saved work** is attributed per training. `scripts/build-catalog.mjs` scans each training's
  sources for literal `localStorage` keys, so a card can say this simulation has answers on this
  device, and the detail dialog can clear exactly those keys — never another training's. Nothing
  is guessed: a training whose keys are built dynamically simply reports no saved session.
- **Notes** (`src/lib/notes.ts`) are one private note per training. They autosave locally, travel
  in the backup, and are never sent anywhere.
- **The weekly goal** (`src/lib/goal.ts`) is a count of completions the reader chose. It is a
  personal target, not a score, and the dashboard says so.
- **Details and a printable record.** Every card opens a dialog with its description, paths,
  saved work, notes, completion state, an offline copy button and, once complete, a one-page
  record showing the date and whether the reader or the simulation recorded it.
- **An offline copy on demand** (`src/lib/offline.ts`): the worker only caches what was visited,
  so the dialog fetches a training document and its assets into the same runtime cache — which is
  what makes “the one training I need on the train” possible before opening it.
- **⌘K / Ctrl+K** opens a palette from any route to search all 93 trainings by keyboard.

The route keeps its filters in the query string, including a `status` filter
(`completed`, `started`, `not-started`), so a view such as “what is left in this category” can
be linked.

A write can fail — private mode, blocked storage, a full quota — and the store used to swallow
that and still show a tick. It now publishes its health (`useStorageHealth`), and the hub and
the runner show a red warning instead of pretending. The last 50 uncaught errors, rejected
promises and route crashes are kept locally by `src/lib/diagnostics.ts` and travel inside a
backup, which is the only way a failure can reach whoever maintains the build without a server.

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

## Deploying

The app is a static `dist/` plus two rules the host must implement: SPA history fallback for
`/`, `/trainings` and `/trainings/<slug>`, and a **404** for a `/t/<slug>/` whose bundle is
missing (never the shell document). Ready-made configurations live in `deploy/` for nginx,
Caddy and Netlify, all with the same cache policy (immutable `/assets/`, `no-cache` for
`index.html`, `sw.js`, the manifest and `/t/`) and the same security headers
(`vite.config.ts` sends them on `vite preview` for parity).

`npm run serve:static` serves `dist/` with exactly those rules and no dependencies, so the
contract can be checked locally:

```bash
npm run build
npm run serve:static            # http://127.0.0.1:4173
node scripts/verify.mjs --base=http://127.0.0.1:4173
```

### GitHub Pages

The live site is published from this repository's `main` branch by
`.github/workflows/pages.yml` at <https://erdalbirinci.github.io/GRCALL/>.

Pages serves a project site under `/<repo>/` and has no SPA history fallback. Set
`GRCALL_BASE_PATH=/GRCALL/` for both the build and any local server that should match it;
`npm run build` then mounts every URL under that path and writes a real `index.html` for
`/trainings` and every `/trainings/<slug>`, so deep links and reloads work without a fallback.

```bash
GRCALL_BASE_PATH=/GRCALL/ npm run build
GRCALL_BASE_PATH=/GRCALL/ npm run serve:static
node scripts/verify.mjs --base=http://127.0.0.1:4173/GRCALL
```

## Testing

- `npm test` — source invariants (see above), plus the backup format, completion signals,
  learning paths, notes, the weekly goal, per-training saved keys, the offline helper and the
  wiring that makes failure visible.
- `npm run typecheck` — strict `tsc` over the shell and the vendored landing page.
- `npm run verify --base=<url>` — over HTTP: every shell route returns the SPA document,
  every `/t/<slug>/` returns that training's own document, every asset resolves, a missing
  slug answers 404, and nothing names a third-party host.
- `npm run test:e2e` — Chromium against a real build: deep links with filters, mark complete,
  a simulation reporting its own finish and its undo, backup export/import, the detail dialog's
  note and printable record, the ⌘K palette, the status filter, Escape from inside the training,
  a 390 px viewport with no sideways scroll, the production CSP, an offline reload through
  the service worker, and an axe accessibility scan of every shell route and the hub's dialogs
  (the training frame is excluded, since it is a separate application).
- `npm run screenshots -- <base-url>` — regenerates the images in `docs/screenshots/` from a
  running build, seeding an illustrative record in a throwaway browser profile. Defaults to
  `http://127.0.0.1:4173`.

CI runs the first four, the browser suite after `verify`.

## Attribution and licenses

The shell, the landing page and all 93 training applications originate from the
`GRCHUB-NATION` organization. GRCALL is an integration layer over that work; each
training's own license and authorship continue to apply. Upstream repository names are
preserved as the directory names in `trainings/` and recorded per entry in the catalog.

Bundled third-party assets — fonts, avatars, scripts, sounds and photographs — are
inventoried with their licences in [THIRD-PARTY.md](THIRD-PARTY.md). One of them requires
visible attribution (the Micah avatars are CC BY 4.0), which the site footer provides.
