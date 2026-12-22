#!/usr/bin/env node
/**
 * End-to-end verification of a running GRCALL deployment.
 *
 * Checks the system the way a browser uses it, not the way the build tool reports it:
 *   1. the shell routes (/, /trainings, /trainings/<slug>) all return the SPA document;
 *   2. every training bundle at /t/<slug>/ returns that training's own document (not the
 *      shell's history fallback — a mistake that silently breaks all 93 simulations);
 *   3. every asset that document references actually resolves, with a plausible
 *      content-type and a non-trivial body;
 *   4. nothing the page itself pulls in leaves this origin — the offline/privacy guarantee
 *      is an invariant here, not a hope;
 *   5. a training whose bundle is missing answers 404 instead of quietly serving the shell.
 *
 *   node scripts/verify.mjs                        # checks http://127.0.0.1:5199
 *   node scripts/verify.mjs --base=http://host:port
 *   node scripts/verify.mjs --concurrency=8
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const BASE = (args.find((a) => a.startsWith('--base='))?.split('=')[1] ?? 'http://127.0.0.1:5199').replace(/\/$/, '');
const CONCURRENCY = Number(args.find((a) => a.startsWith('--concurrency='))?.split('=')[1] ?? 6);

/**
 * The path `BASE` is mounted under — `/` at the origin root, `/GRCALL-demo` on a project host.
 *
 * Every request below is built as `${BASE}${path}`, so the paths themselves stay root-relative
 * to the *site* and this only has to be undone when a path is read back out of a document,
 * where it appears with the mount point already on it.
 */
const SITE = new URL(BASE).pathname.replace(/\/$/, '');
const sitePath = (url) => (SITE !== '' && url.startsWith(`${SITE}/`) ? url.slice(SITE.length) : url);

const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'catalog.json'), 'utf8'));

/**
 * Every remote address `scripts/vendor-remote-assets.mjs` has a local copy of.
 *
 * These are checked as bare strings, not as request-shaped constructs, and that is the point:
 * `html2pdf` built its `<script src>` by concatenation — `'<script src="'+(opts.url || "https://…")`
 * — so no pattern looking for "an element with a remote src" ever sees it, and a reader's
 * browser still asks cdnjs for the file. Once we have vendored an address, its reappearance
 * anywhere we serve is a defect, however it is spelled.
 */
const VENDORED_URLS = Object.keys(
  JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'remote-assets.json'), 'utf8'))
);

/** Textual assets that could carry one of those addresses. */
const TEXTUAL_ASSET = /\.(m?js|css|html?|svg|json)$/i;

const EXPECTED_TYPE = {
  '.js': /javascript/,
  '.mjs': /javascript/,
  '.css': /text\/css/,
  '.json': /application\/json|text\/json/,
  '.svg': /image\/svg/,
  '.png': /image\/png/,
  '.jpg': /image\/jpeg/,
  '.webp': /image\/webp/,
  '.ico': /image\//,
  '.woff2': /font\/|application\/octet-stream/,
  '.webmanifest': /application\/manifest\+json|application\/json|text\/plain/,
};

const failures = [];
const notes = [];

/**
 * Cross-origin references that are permitted to exist in a page's own code.
 *
 * Empty by design: nothing a document or stylesheet names should be fetched from elsewhere.
 * The one entry is inside a library that trains bundle — jsPDF carries a CDN URL for its
 * `output('pdfobjectnewwindow')` branch, which no training calls. It is a string, never a
 * request, so it is called out rather than silently tolerated: anything *new* fails.
 */
const THIRD_PARTY_ALLOWED = [/cdnjs\.cloudflare\.com\/ajax\/libs\/pdfobject/];

/** Hosts that are namespaces or loopback, never a third-party request. */
const ALLOWED_HOSTS = new Set(['127.0.0.1', 'localhost', 'w3.org', 'www.w3.org', 'schema.org']);

/** Keep failure lines readable: some vendored addresses are a 250-character prompt. */
const shorten = (text, max = 90) => (text.length > max ? `${text.slice(0, max)}…` : text);

/**
 * Any absolute or protocol-relative URL with a real host.
 *
 * Matching used to require a lowercase TLD and a scheme, so `https://Evil.COM/x.js` and
 * `//cdn.example.com/x.js` were invisible. The host is now parsed and compared exactly, which
 * also stops `https://localhost.evil.tld` from being excused by a substring match.
 */
const EXTERNAL_URL = /(?:https?:)?\/\/[a-z0-9][a-z0-9.-]*\.[a-z]{2,}(?::\d+)?[^\s"'`<>()]*/gi;

function permitted(candidate) {
  try {
    const url = new URL(candidate.startsWith('//') ? `https:${candidate}` : candidate);
    if (ALLOWED_HOSTS.has(url.hostname.toLowerCase())) return true;
    return THIRD_PARTY_ALLOWED.some((allowed) => allowed.test(candidate));
  } catch {
    return true;
  }
}

function externalHosts(text) {
  const found = new Set();
  for (const match of text.matchAll(EXTERNAL_URL)) {
    if (permitted(match[0])) continue;
    found.add(match[0]);
  }
  return [...found];
}

/**
 * Third-party URLs a built script would actually request, ignoring ones that are only text.
 *
 * The cases that matter are an injected `<script src="https://cdn...">` inside a string, a
 * `fetch('https://...')`, a dynamic `import('https://...')`, or an assignment to `.src`.
 */
const SINK_URL = /["'`](?:https?:)?\/\/[a-z0-9][a-z0-9.-]*\.[a-z]{2,}/gi;
const NETWORK_SINK = [
  new RegExp(`<script[^>]+src\\s*=\\s*${SINK_URL.source}`, 'gi'),
  new RegExp(`<link[^>]+href\\s*=\\s*${SINK_URL.source}`, 'gi'),
  new RegExp(`\\bfetch\\s*\\(\\s*${SINK_URL.source}`, 'gi'),
  new RegExp(`\\bimport\\s*\\(\\s*${SINK_URL.source}`, 'gi'),
  new RegExp(`\\bimportScripts\\s*\\(\\s*${SINK_URL.source}`, 'gi'),
  new RegExp(`\\bnew\\s+Worker\\s*\\(\\s*${SINK_URL.source}`, 'gi'),
  new RegExp(`\\.open\\s*\\([^)]*${SINK_URL.source}`, 'gi'),
  new RegExp(`\\bsendBeacon\\s*\\(\\s*${SINK_URL.source}`, 'gi'),
  new RegExp(`\\.src\\s*=\\s*${SINK_URL.source}`, 'gi'),
  new RegExp(`\\.href\\s*=\\s*${SINK_URL.source}`, 'gi'),
  new RegExp(`\\bnew\\s+URL\\s*\\(\\s*${SINK_URL.source}`, 'gi'),
];

function runtimeNetworkRefs(js) {
  const found = new Set();
  for (const pattern of NETWORK_SINK) {
    for (const match of js.matchAll(pattern)) {
      if (permitted(match[0])) continue;
      found.add(match[0].slice(0, 90));
    }
  }
  return [...found];
}

/**
 * A stylesheet only reaches the network through `url()`, `@import` and friends; a URL inside
 * a comment is documentation. Bundlers keep their licence banner as a CSS comment naming
 * tailwindcss.com, so scanning raw CSS reports a third party that is never requested. Strip
 * comment spans first; that leaves the at-rules and declarations themselves untouched.
 */
function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

async function head(url) {
  try {
    const res = await fetch(url, { redirect: 'follow' });
    const body = await res.text();
    return { status: res.status, type: res.headers.get('content-type') ?? '', body };
  } catch (err) {
    return { status: 0, type: '', body: '', error: String(err) };
  }
}

/**
 * Asset URLs referenced by a training's index.html.
 *
 * The bundle's own files, and the shared files every training needs: the font sheet, the
 * avatars, the icons and the manifest. Restricted to the bundle, a deleted `/fonts/*.woff2`
 * passed verification even though every simulation would render with fallback type.
 */
function assetRefs(html, slug) {
  const prefix = `/t/${slug}/`;
  const refs = new Set();
  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const url = sitePath(m[1]);
    if (!url.startsWith('/') || url.startsWith('//')) continue;
    const inBundle = url.startsWith(prefix);
    const shared =
      /^\/(fonts|avatars|icons)\//.test(url) || url === '/manifest.webmanifest' || url === '/favicon.svg';
    if (!inBundle && !shared) continue;
    if (url.endsWith('/index.html')) continue;
    refs.add(url);
  }
  return [...refs];
}

async function checkTraining(training) {
  const slug = training.slug;
  const problems = [];

  const doc = await head(`${BASE}/t/${slug}/`);
  if (doc.status !== 200) {
    problems.push(`bundle document HTTP ${doc.status}${doc.error ? ` (${doc.error})` : ''}`);
    return problems;
  }
  if (!/text\/html/.test(doc.type)) problems.push(`bundle document is ${doc.type}, expected text/html`);

  // The shell document contains the GRCALL title; a training document must not.
  if (/All GRC Trainings In One System/.test(doc.body)) {
    problems.push('served the shell document instead of the training (SPA fallback leak)');
    return problems;
  }
  if (!/<div id="root"|<canvas|<body/i.test(doc.body)) {
    problems.push('training document has no mount point');
  }

  // The offline and privacy guarantee, checked where it can actually break.
  const foreign = externalHosts(doc.body);
  if (foreign.length) problems.push(`document fetches from third-party hosts: ${foreign.join(', ')}`);
  const vendoredInDoc = VENDORED_URLS.filter((url) => doc.body.includes(url));
  if (vendoredInDoc.length) {
    problems.push(`document still names a vendored remote address: ${vendoredInDoc.map((u) => shorten(u, 60)).join(', ')}`);
  }
  if (!doc.body.includes('/fonts/fonts.css')) {
    problems.push('document does not link the self-hosted font sheet');
  }
  if (doc.body.includes('My Google AI Studio App')) {
    problems.push('document still carries the AI Studio placeholder title');
  }

  const refs = assetRefs(doc.body, slug);
  if (refs.length === 0) problems.push('training document references no local assets');

  for (const ref of refs) {
    const asset = await head(`${BASE}${ref}`);
    if (asset.status !== 200) {
      problems.push(`${ref} -> HTTP ${asset.status}`);
      continue;
    }
    const ext = path.extname(ref.split('?')[0]).toLowerCase();
    const expected = EXPECTED_TYPE[ext];
    if (expected && !expected.test(asset.type)) {
      problems.push(`${ref} -> content-type ${asset.type}`);
    }
    if (ext === '.js' && asset.body.length < 2000) {
      problems.push(`${ref} -> suspiciously small (${asset.body.length} bytes)`);
    }
    // A stylesheet that names a third party would pull it in on load.
    if (ext === '.css') {
      const cssForeign = externalHosts(stripCssComments(asset.body));
      if (cssForeign.length) problems.push(`${ref} fetches from third-party hosts: ${cssForeign.join(', ')}`);
    }
    // A script can reach the network at runtime even when nothing on the page names a host.
    // Only fetch-capable sinks are inspected: bare URLs in strings are usually documentation
    // (React's error links) or licence banners, and flagging them would train reviewers to
    // ignore this check.
    if (ext === '.js' || ext === '.mjs') {
      const sinks = runtimeNetworkRefs(asset.body);
      if (sinks.length) problems.push(`${ref} loads third-party code at runtime: ${sinks.join(', ')}`);
    }
    // An address we already have locally must not appear at all — this is what catches a
    // request assembled by string concatenation, which no sink pattern can see.
    if (TEXTUAL_ASSET.test(ref.split('?')[0])) {
      const leftover = VENDORED_URLS.filter((url) => asset.body.includes(url));
      if (leftover.length) {
        problems.push(`${ref} still names a vendored remote address: ${leftover.map((u) => shorten(u, 60)).join(', ')}`);
      }
    }
  }

  return problems;
}

async function checkShellRoute(route) {
  const res = await head(`${BASE}${route}`);
  const problems = [];
  if (res.status !== 200) problems.push(`HTTP ${res.status}${res.error ? ` (${res.error})` : ''}`);
  if (!/text\/html/.test(res.type)) problems.push(`content-type ${res.type}`);
  if (route !== '/' && !/<div id="root">/.test(res.body)) problems.push('not the SPA document');
  return problems;
}

/**
 * A size budget for the shell's own assets.
 *
 * The shell is one document plus a handful of hashed chunks, and nothing in it is large. The
 * failure this catches has no other symptom: an import that looked harmless pulls a dependency
 * — or a whole training — into the shell bundle, and the page gets slower for every visitor
 * while every check still passes. It therefore reports the heaviest files on every run and
 * only fails on a size that cannot be accidental, so a real but modest regression is visible
 * in the output instead of being a red build nobody can act on.
 */
// A doubling of the shell is the regression these budgets exist for; 2 MB and 1.6 MB could
// not see one. The current entry is ~555 KB, so 700/900 KB leaves room for real work and
// still fails a dependency pulled into the landing page.
const FILE_BUDGET = Number(args.find((a) => a.startsWith('--max-shell-file='))?.split('=')[1] ?? 700_000);
const JS_BUDGET = Number(args.find((a) => a.startsWith('--max-shell-js='))?.split('=')[1] ?? 900_000);
const CSS_BUDGET = Number(args.find((a) => a.startsWith('--max-shell-css='))?.split('=')[1] ?? 400_000);
const WARN_BUDGET = 512 * 1024;

async function checkShellBudget() {
  const home = await head(`${BASE}/`);
  if (home.status !== 200) {
    return {
      summary: `HTTP ${home.status}`,
      problems: [`the shell document answered HTTP ${home.status}`],
    };
  }

  const refs = new Set();
  // Matched on the tail, not the head: on a project host the attribute is
  // `href="/GRCALL-demo/assets/x.js"`, and a pattern anchored at `"/assets/` would see no
  // payload at all and quietly report the budget as skipped.
  for (const match of home.body.matchAll(/(?:src|href)="([^"]*\/assets\/[^"]+)"/g)) {
    refs.add(sitePath(match[1]));
  }

  // A dev server serves the sources instead of hashed chunks; there is nothing to budget then.
  if (refs.size === 0) {
    return { summary: 'skipped (no /assets/ references in the served document)', problems: [] };
  }

  const sizes = [];
  for (const ref of refs) {
    const asset = await head(`${BASE}${ref}`);
    if (asset.status !== 200) {
      return { summary: `${ref} -> HTTP ${asset.status}`, problems: [`${ref} -> HTTP ${asset.status}`] };
    }
    // Measured from the transferred body, which is what a reader actually downloads.
    sizes.push({ ref, bytes: Buffer.byteLength(asset.body, 'utf8') });
  }
  sizes.sort((a, b) => b.bytes - a.bytes);

  const problems = [];

  // One outsized file: a library or a route that should have been split, pulled in statically.
  for (const s of sizes.filter((x) => x.bytes > FILE_BUDGET)) {
    problems.push(
      `${s.ref} is ${formatBytes(s.bytes)}, over the per-file budget of ${formatBytes(FILE_BUDGET)} — is something imported statically that belongs to a lazy route?`
    );
  }

  // And the total, which creeps up a few kilobytes at a time without any single culprit.
  const totalOf = (ext) =>
    sizes.filter((s) => s.ref.endsWith(ext)).reduce((sum, s) => sum + s.bytes, 0);
  const js = totalOf('.js');
  const css = totalOf('.css');
  if (js > JS_BUDGET) {
    problems.push(
      `shell JavaScript totals ${formatBytes(js)}, over the ${formatBytes(JS_BUDGET)} budget — the landing page is a heavier download than this shell should ever be`
    );
  }
  if (css > CSS_BUDGET) {
    problems.push(
      `shell CSS totals ${formatBytes(css)}, over the ${formatBytes(CSS_BUDGET)} budget — is a stylesheet scanning more than the shell's own sources?`
    );
  }

  for (const s of sizes.filter((x) => x.bytes > WARN_BUDGET && x.bytes <= FILE_BUDGET)) {
    notes.push(`${s.ref} is ${formatBytes(s.bytes)} — over the ${formatBytes(WARN_BUDGET)} warning line`);
  }

  const heaviest = sizes.slice(0, 3).map((s) => `${s.ref.split('/').pop()} ${formatBytes(s.bytes)}`);
  return {
    summary: `${sizes.length} file(s), ${formatBytes(sizes.reduce((sum, s) => sum + s.bytes, 0))} total — JS ${formatBytes(js)}, CSS ${formatBytes(css)} — heaviest: ${heaviest.join(', ')}`,
    problems,
  };
}

const formatBytes = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

async function mapLimit(items, limit, fn) {
  const results = [];
  let index = 0;
  const workers = Array.from({ length: Math.max(1, limit) }, async () => {
    for (;;) {
      const i = index++;
      if (i >= items.length) return;
      results[i] = await fn(items[i]);
    }
  });
  await Promise.all(workers);
  return results;
}

async function main() {
  console.log(`Verifying ${BASE} — ${catalog.length} trainings\n`);

  const shellRoutes = ['/', '/trainings', ...catalog.slice(0, 5).map((t) => `/trainings/${encodeURIComponent(t.slug)}`)];
  for (const route of shellRoutes) {
    const problems = await checkShellRoute(route);
    if (problems.length) failures.push({ target: route, problems });
  }
  console.log(`Shell routes: ${shellRoutes.length - failures.length}/${shellRoutes.length} ok`);

  const budget = await checkShellBudget();
  console.log(`Shell assets: ${budget.summary}`);
  if (budget.problems.length) failures.push({ target: 'shell payload', problems: budget.problems });

  const allProblems = await mapLimit(catalog, CONCURRENCY, checkTraining);
  allProblems.forEach((problems, i) => {
    if (problems.length) failures.push({ target: catalog[i].slug, problems });
  });

  const okCount = catalog.length - allProblems.filter((p) => p.length).length;
  console.log(`Training bundles: ${okCount}/${catalog.length} ok`);

  // A training that was renamed, removed or never built must not answer with the landing page.
  const missingSlug = '__grcall-missing-bundle-check__';
  const missing = await head(`${BASE}/t/${missingSlug}/`);
  if (missing.status !== 404) {
    failures.push({
      target: `/t/${missingSlug}/`,
      problems: [`HTTP ${missing.status}, expected 404 for a training with no bundle`],
    });
  }
  console.log(`Missing-bundle 404: ${missing.status === 404 ? 'ok' : `got ${missing.status}`}`);

  // A missing hashed chunk must never come back as the SPA document. Returning 200 HTML made a
  // broken script look successful, and the service worker then cached it under the chunk URL.
  const missingAsset = await head(`${BASE}/assets/__grcall-missing-asset__.js`);
  const assetLookedLikeHtml = /text\/html/.test(missingAsset.type);
  if (missingAsset.status !== 404 || assetLookedLikeHtml) {
    failures.push({
      target: '/assets/__grcall-missing-asset__.js',
      problems: [
        `HTTP ${missingAsset.status} (${missingAsset.type || 'no type'}), expected 404 — a missing chunk must not be answered with the shell document`,
      ],
    });
  }
  console.log(
    `Missing-asset 404: ${missingAsset.status === 404 && !assetLookedLikeHtml ? 'ok' : 'got HTML'}`
  );

  // The shared files a shell or training needs; a deleted icon or font sheet used to pass.
  const sharedFiles = [
    '/manifest.webmanifest',
    '/sw.js',
    '/favicon.svg',
    '/404.html',
    '/icons/icon-192.png',
    '/fonts/fonts.css',
  ];
  const sharedProblems = [];
  for (const ref of sharedFiles) {
    const res = await head(`${BASE}${ref}`);
    if (res.status !== 200) sharedProblems.push(`${ref} -> HTTP ${res.status}`);
    else if (/text\/html/.test(res.type) && !ref.endsWith('.html')) {
      sharedProblems.push(`${ref} -> unexpected ${res.type}`);
    }
  }
  if (sharedProblems.length) failures.push({ target: 'shared assets', problems: sharedProblems });
  console.log(`Shared assets: ${sharedFiles.length - sharedProblems.length}/${sharedFiles.length} ok`);

  const unavailable = catalog.filter((t) => !t.available);
  if (unavailable.length) notes.push(`${unavailable.length} training(s) flagged unavailable in the catalog`);

  if (failures.length) {
    console.log(`\n=== FAILURES (${failures.length}) ===`);
    for (const f of failures) console.log(`  ${f.target}\n    - ${f.problems.join('\n    - ')}`);
  }
  for (const n of notes) console.log(`\nnote: ${n}`);

  if (failures.length) {
    console.log(`\nVerification FAILED: ${failures.length} target(s) with problems.`);
    process.exit(1);
  }
  console.log('\nVerification passed: shell routes and all training bundles resolve correctly.');
}

main();
