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

/** XML namespaces and loopback are not network requests. */
const NOT_A_REQUEST = /w3\.org|schema\.org|127\.0\.0\.1|localhost/;

/** Keep failure lines readable: some vendored addresses are a 250-character prompt. */
const shorten = (text, max = 90) => (text.length > max ? `${text.slice(0, max)}…` : text);

const EXTERNAL_URL = /https?:\/\/[a-zA-Z0-9][a-zA-Z0-9.-]*\.[a-z]{2,}/g;

function externalHosts(text) {
  const found = new Set();
  for (const match of text.matchAll(EXTERNAL_URL)) {
    if (NOT_A_REQUEST.test(match[0])) continue;
    if (THIRD_PARTY_ALLOWED.some((allowed) => allowed.test(match[0]))) continue;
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
const NETWORK_SINK = [
  /<script[^>]+src\s*=\s*["'`]https?:\/\/[a-zA-Z0-9][a-zA-Z0-9.-]*\.[a-z]{2,}/gi,
  /<link[^>]+href\s*=\s*["'`]https?:\/\/[a-zA-Z0-9][a-zA-Z0-9.-]*\.[a-z]{2,}/gi,
  /\bfetch\s*\(\s*["'`]https?:\/\/[a-zA-Z0-9][a-zA-Z0-9.-]*\.[a-z]{2,}/g,
  /\bimport\s*\(\s*["'`]https?:\/\/[a-zA-Z0-9][a-zA-Z0-9.-]*\.[a-z]{2,}/g,
  /\.src\s*=\s*["'`]https?:\/\/[a-zA-Z0-9][a-zA-Z0-9.-]*\.[a-z]{2,}/g,
  /\.href\s*=\s*["'`]https?:\/\/[a-zA-Z0-9][a-zA-Z0-9.-]*\.[a-z]{2,}/g,
  /new\s+URL\s*\(\s*["'`]https?:\/\/[a-zA-Z0-9][a-zA-Z0-9.-]*\.[a-z]{2,}/g,
];

function runtimeNetworkRefs(js) {
  const found = new Set();
  for (const pattern of NETWORK_SINK) {
    for (const match of js.matchAll(pattern)) {
      if (NOT_A_REQUEST.test(match[0])) continue;
      if (THIRD_PARTY_ALLOWED.some((allowed) => allowed.test(match[0]))) continue;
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

/** Asset URLs referenced by a training's index.html, restricted to its own bundle path. */
function assetRefs(html, slug) {
  const prefix = `/t/${slug}/`;
  const refs = new Set();
  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const url = m[1];
    if (!url.startsWith(prefix)) continue;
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
