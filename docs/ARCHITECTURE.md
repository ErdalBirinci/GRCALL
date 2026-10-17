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

### Completion signals

The runner knows a training was launched because it writes `lastOpened` itself, and it knows
the reader clicked "Mark complete" because that is an event in its own chrome. Neither says
the training was finished. A third fact is available for some trainings: the simulation
persists its own finish state — an exam passed, a certificate screen reached, a victory flag
— and because the frame is same-origin the runner can read it.

That reading is driven by a reviewed table, `src/data/completion-probes.json`. Each entry
names the training, the literal storage key, a path into the parsed value, the value written
at the finish, and the source line that writes it. `src/lib/trainingSignal.ts` evaluates an
entry against a `read` function, which keeps it pure: missing keys are `waiting`, malformed
JSON is `unreadable`, and neither is ever treated as completion. When an entry reads as `met`
the runner records the completion with `completedBy: 'simulation'`, shows a status strip that
says where it came from, and offers Undo; after an undo the runner stops polling for that
visit so the undo is not immediately overwritten.

An absent entry means the training exposes no reviewed signal, not that the shell should
guess. Adding a training to the table is a source review, not a configuration flag, and
`tests/training-signal.test.mjs` checks every entry against the training's own sources.

### What the server must say

The serving contract is the same in `vite dev`, `vite preview`, `scripts/serve-static.mjs` and
the three `deploy/` files, and two answers matter:

- a file-shaped request that does not exist is a **404**, never the SPA document. Vite's
  history fallback used to answer `200 text/html` for a missing `/assets/*.js`; the service
  worker then stored that HTML under the chunk's URL and the broken chunk stayed broken for
  that reader. The worker now refuses to cache HTML under an asset key, and the dev/preview
  middleware and the static server return 404.
- a malformed `%` escape is a **400** at the server, and the client router turns it into its
  not-found view instead of throwing during render.

Offline, the runner's HEAD preflight treats a failed fetch while `navigator.onLine` is false as
"let the worker try", not as "missing bundle"; a cached training therefore still opens. The
worker's navigation fallback also refuses to put the shell document inside a training frame.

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

## Nothing loaded from a third party

The exports were written for a browser with internet access, and between them they reached
for a lot of hosts: Google Fonts, `api.dicebear.com` avatars, Tailwind's Play CDN, two cdnjs
globals, Unsplash photographs, three `actions.google.com` sound effects, an AI image endpoint
and a broken noise texture. On a platform about GDPR compliance that is the wrong default —
every reader's address reaches a dozen third parties, and the typography and avatars break
the moment the network is gone.

All of it is now in the repository:

```
public/fonts/     17 families, 189 WOFF2 files
public/avatars/   18 speaker avatars drawn from api.dicebear.com
public/remote/    the Tailwind Play CDN builds, html2pdf 0.10.1, PDFObject 2.1.1,
                  one sound effect, one generated background
public/images/    four Unsplash photographs
```

Each kind has one script (`vendor:fonts`, `vendor:avatars`, `vendor:remote`) that downloads
what the sources name, and one rewrite in `build/training.vite.config.mts` that replaces the
URL. Doing it in the build rather than in the vendored files means `npm run vendor` cannot
reintroduce a remote URL, and the rewrites are enforced rather than assumed:

- `tests/vendored-assets.test.mjs` scans the sources for constructs that **load** something
  and fails on any host without a rewrite, checks that every vendored file a source names
  exists, and checks that no vendored file is named after a template expression. Scanning for
  loading constructs rather than for hostnames is deliberate: citations, mock API responses
  and documentation URLs inside bundled libraries cost nothing at runtime, and flagging them
  would train reviewers to ignore the check.
- `scripts/verify.mjs` scans the **served** documents and their stylesheets and scripts for
  third-party hosts, for fetch-capable sinks in JavaScript (an injected `<script src>`,
  `fetch()`, a dynamic `import()`), and for the self-hosted font sheet's presence. Comments are
  stripped first, so a licence banner that merely mentions a host is not a finding. It also
  measures the shell's own `/assets/` files against a size budget (per file, and in total for
  JavaScript and CSS, overridable with `--max-shell-file=`, `--max-shell-js=`,
  `--max-shell-css=`): a static import that drags a library into the entry chunk slows every
  visitor down while every other check still passes.
- `tests/shell-smoke.test.mjs` reads the shell's sources and fails if a claim the landing page
  cannot support comes back (the eight invented companies, the dated articles, the 98.5%
  compliance score, `+2k` users, the join flow's plans and its code `123456`), if an in-page
  link points at an id that no longer exists, if a form field loses its label, or if the
  reduced-motion wiring, the skip link or the error boundary is dropped. It is a source-level
  test on purpose: this repository has no DOM test environment, and the last generation of
  these problems was entirely textual.

Two of the assets could not be taken from upstream and are recorded as substitutions rather
than silently replaced: two sound effects Google has retired (both HTTP 404, both mapped to the
sound that is still published) and one AI-generated image, for which the script falls back to a
locally drawn tiling SVG if the endpoint does not answer. Details, licences and the attribution
the CC BY 4.0 avatars require are in [../THIRD-PARTY.md](../THIRD-PARTY.md).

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

## Failure handling

Three failures used to be invisible, and each has a named owner now:

- **Storage.** `library.ts` publishes `StorageHealth`; a failed write (quota, private mode,
  blocked cookies) or a corrupt record sets it, `useStorageHealth` exposes it, and
  `StorageWarning` renders it in the hub and the runner. The last 50 errors also go to
  `grcall:errors:v1` (`diagnostics.ts`), including route crashes and unhandled rejections.
- **A training that will not load.** The catalog's `available` only knows what the last build
  produced. The runner sends a HEAD request before trusting the frame, shows a real panel when
  the server answers 404, and after 15 seconds without a `load` event offers reload and a
  direct link rather than an endless spinner.
- **Offline.** `public/sw.js` precaches the shell, keeps navigations network-first with a
  cached fallback, and caches `/assets/` and `/t/` cache-first. Training navigations are kept
  out of the shell cache; mixing them was the bug that made an offline reload open a random
  simulation.

## Sharing the hub state

The hub keeps its filters in the query string (`q`, `category`, `term`, `sort`, `status`,
`favourites`) with `replaceState`, so a filtered view can be linked and reloaded without
flooding history; `popstate` restores it on Back/Forward. Landing-page embeds do not opt in.

Three pieces of state live beside the library, each in its own namespaced key rather than
inside `grcall:library:v1`: private notes (`grcall:notes:v1`), the weekly goal
(`grcall:goal:v1`) and the trainings' own sessions, which the shell never writes. Keeping them
separate means a change to one cannot corrupt, or be mistaken for, a completion record. All of
them travel in the backup file and are merged additively on import. `status` filtering and the
completion counts it exposes read only the library record, so two devices with the same file
show the same result.

## The hub's local features

- **Learning paths** are editorial data (`src/data/paths.ts`), validated against the generated
  catalog by `tests/paths.test.mjs`. Nothing is derived from training content at runtime.
- **Saved work** comes from `sessionKeys` in the catalog: the catalog builder scans each
training's own sources for literal `localStorage.getItem/setItem('key')` calls. A key built by
string concatenation is not attributable, so it is left out and the training reports no saved
session — an honest gap rather than a wrong claim. Clearing a training touches only its keys.
- **Notes and the weekly goal** (`src/lib/notes.ts`, `src/lib/goal.ts`) are plain modules over
  `localStorage` with defensive reads: corrupt storage behaves like "empty", never like a
  crash. `tests/hub-features.test.mjs` exercises them against an in-memory storage.
- **The offline copy** (`src/lib/offline.ts`) resolves the training document's `src`/`href`
  references and its own stylesheets' `url()`s into the worker's runtime cache. The shared
  font sheet is cached but not walked: it names 189 files, and "save this training" should not
  download every font. `tests/hub-features.test.mjs` keeps `RUNTIME_CACHE` in step with
  `public/sw.js`.
- **The completion record** is a dialog with a `.grcall-print-area`; `src/index.css` hides the
  rest of the document on paper, and the record repeats that a self-reported completion is not
  a certificate.
- **⌘K / Ctrl+K** opens `src/hub/CommandPalette.tsx` on every route; the hub's own search box
  remains the filtered view, and the palette is the jump-to-one shortcut.

## Verification

Three layers, all looking at the system the way it is actually used:

- `npm test` — the invariants that hold without running anything: no first-party source may
  load a host the build does not rewrite, every `@font-face` must point at a file in the
  repository, every avatar and script a source names must be vendored, and no vendored
  avatar may be named after a template expression.
- `npm run typecheck` — strict `tsc` over the shell and the vendored landing page.
- `npm run verify --base=<url>` — over HTTP: every shell route returns the SPA document,
  every `/t/<slug>/` returns that training's **own** document (not the fallback), every
  asset that document references resolves with a plausible content-type and a non-trivial
  body, a slug with no bundle answers **404** rather than the landing page, and neither a
  document nor any asset it loads names a third-party host. It runs against `vite preview`
  and can run against `npm run serve:static`, which implements the production contract from
  `deploy/` instead of Vite's middleware.
- `npm run test:e2e` — Playwright against a real build on its own port: deep-link filters,
  marking complete, a simulation's own finish signal and its undo, backup export/import,
  Escape inside the frame, a 390 px viewport, the production CSP, an offline reload, and an
  axe scan of every shell route plus the hub's dialogs (the training frame is excluded: it is
  that training's own application, not this shell).

All four run in CI against the build CI itself produced,
[.github/workflows/ci.yml](../.github/workflows/ci.yml).

## Known limitations

- **No model provider.** Nothing in GRCALL imports `@google/genai` or calls a hosted model
  API, and the build injects no API key — every training is a self-contained offline
  simulation. The dependency and the `GEMINI_API_KEY`/`API_KEY` build-time defines were
  removed so the system builds and runs with no credentials at all.
- **Two substituted assets.** Two of the three sound effects the trainings request were
  retired upstream (HTTP 404) and now play a different sound; the AI-generated background is
  one sample from a service that can be unavailable. Both are documented in
  [../THIRD-PARTY.md](../THIRD-PARTY.md) rather than presented as the originals.
- **Rendering is verified by hand, not in CI.** `verify` asserts that every document and
  asset is served correctly and loads nothing remote, and the pages were checked in a browser
  (document title, mounted root, fonts loaded from `/fonts/`, avatars from `/avatars/`,
  console and network clean). Nothing in CI renders a training to confirm it *draws* — a
  simulation whose logic throws on mount still passes.
- **Legacy hosts.** The standalone Google AI Studio deployments the trainings were first
  published to no longer exist. Their addresses survive only in `data/upstream-catalog.json`,
  the extraction input that supplied the curated categories and tags; the catalog, the shell
  and the training bundles reference none of them.
- **Completion coverage is partial.** The reviewed table only lists trainings whose finish is
  one unambiguous stored value — an exam submitted or passed, a certificate phase reached.
  Many simulations end on a score, a chapter counter or a choice of endings (including
  failures), and none of those is treated as completion; those trainings keep the manual
  "Mark complete" flow. The count is whatever the table holds, and `tests/training-signal.test.mjs`
  is what keeps it honest.
- **Two frameworks with no training.** The landing page glossary lists `KYC` and `SOX`;
  no repository in the organization covers them, so they appear in no training's
  `landingTerms`. Closing that gap means building two new trainings.
