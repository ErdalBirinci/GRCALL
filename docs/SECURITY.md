# Security notes

GRCALL is a static site: no backend, no accounts, no telemetry, one origin. That shape removes
most of the usual attack surface and leaves a specific one — the browser writes and reads a few
JSON documents (the progress record, notes, restored backups, transfer links, the trainings' own
saved sessions), and those documents must never be able to do more than fill a field.

This file records the threat model, what enforces each rule, and what is knowingly left open.

## Threat model

| Asset | Who could try to reach it | What stops them |
| --- | --- | --- |
| The learner's progress, notes and saved training sessions | A page on another origin; a crafted backup file or transfer link | Same-origin policy, `frame-ancestors 'self'`, strict validation of every imported document |
| The shell document and its routes | A crafted URL (encoded traversal, SPA fallback abuse) | Path resolution + allowlists in the dev/preview plugin and in `scripts/serve-static.mjs`; the deploy configs mirror the same rules |
| The learner's browser (XSS, prototype pollution, decompression bombs) | Text the learner typed, a file they imported, a training bundle | React escaping (no `dangerouslySetInnerHTML` anywhere in `src/`), a CSP with no remote origins and no `unsafe-eval`, bounded parsers |
| Privacy: nothing leaves the device | A regression that adds a remote font, script or beacon | The CSP's `default-src 'self'`, plus the vendored-asset tests |

Trainings are **inside** the trust boundary on purpose: they are built from this repository and
served from the same origin, which is what makes the runner's probes, offline caching and
keyboard bridge work. A malicious bundle committed to `trainings/` would be as trusted as the
shell itself. That is a supply-chain question, not a runtime one, and the answer is review of
what is vendored (see `THIRD-PARTY.md`).

## What is enforced, and where

- **Response headers** — `vite.config.ts` (dev and preview), `scripts/serve-static.mjs`,
  `deploy/nginx.conf`, `deploy/Caddyfile`, `deploy/netlify.toml` all send the same policy:
  `default-src 'self'`, `object-src 'none'`, `base-uri 'none'`, `frame-ancestors 'self'`,
  `form-action 'self'`, `connect-src 'self'`, plus `Referrer-Policy: no-referrer`,
  `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`,
  `Cross-Origin-Opener-Policy`/`Cross-Origin-Resource-Policy: same-origin` and a
  `Permissions-Policy` that disables every sensor the site does not use.
  `script-src` allows inline code because 93 independently built simulations bootstrap from
  inline tags; `unsafe-eval` is not allowed (`wasm-unsafe-eval` is, for the trainings that
  compile WebAssembly).
- **Imported documents** — `src/lib/progressBackup.ts` is the only reader. It refuses unknown
  formats/versions, non-catalog slugs, wrong-typed fields and oversized files; sessions must
  match the same key pattern and size caps the exporter uses; notes and timestamps are clipped.
  `__proto__`, `constructor` and `prototype` are refused as keys everywhere a map is built from
  a document (`notes.ts`, `sessionStore.ts`, `library.ts`), so a file cannot replace an object's
  prototype instead of adding an entry.
- **Transfer links** — `src/lib/transfer.ts` bounds the token before base64 work and inflates
  gzip with a hard output ceiling, so a short link cannot expand into a decompression bomb.
- **The progress record in storage** — `src/lib/library.ts` reads it as untrusted data: strings
  only, no prototype keys, deduplicated, with a count ceiling; non-numeric timestamps are
  dropped. A training writing junk into the key degrades to an empty-looking record rather than
  a crash.
- **Routing** — the dev/preview middleware and the deploy configs resolve `/t/<slug>/` with an
  allowlist and a resolve-then-prefix check, so `%2e%2e%2f` cannot walk out of the bundle root.
  A missing bundle answers 404, never the shell, so a broken link cannot silently render the
  landing page as a simulation.
- **Service worker** — caches only same-origin `GET`, never `/sw.js`, never an HTML document
  under a script/asset key, and never an error response.

## Residual risks (accepted, on purpose)

- **No HSTS in the sample configs.** They are written for plain HTTP on `:8080` behind whatever
  TLS terminator the operator uses; adding `Strict-Transport-Security` there could lock a
  plain-HTTP internal deployment out of its own site. Add it at the terminator if the site is
  HTTPS-only.
- **No `sandbox` on the training iframe.** It is same-origin by design (see above), and a
  same-origin frame can remove its own `sandbox` attribute anyway; the attribute would buy
  nothing while risking breakage in 93 simulations.
- **`script-src 'unsafe-inline'`.** Required by the training bundles as they are built today.
  Moving them to nonces/hashes per bundle would let the shell drop it; that needs a change in
  the training build, not in the shell.
- **`npm audit` covers development dependencies too** (Playwright, and PostCSS transitively). It
  is currently clean at `--audit-level=moderate`; the CI job does not run it because it needs
  the network, so run it before a release.

## Re-running the checks

```sh
npm run typecheck          # shell types
npm test                   # unit tests, including tests/security.test.mjs
npm run build              # builds all 93 bundles; needed before the two below
npm run test:e2e           # headers, CSP, traversal, XSS reflection, axe scans
npm audit --audit-level=moderate
node scripts/serve-static.mjs --port=5180 &
node scripts/verify.mjs --base=http://127.0.0.1:5180   # deploy contract, same rules as nginx
```

`tests/security.test.mjs` holds the hostile-input cases (prototype keys in backups, notes and
sessions; junk in the stored record), and `tests/e2e/shell.spec.ts` holds the response-level
ones (hardening headers on a real response, encoded traversal, learner text rendered as text).
