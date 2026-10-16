#!/usr/bin/env node
/**
 * End-to-end verification of a running GRCALL deployment.
 *
 * Checks the system the way a browser uses it, not the way the build tool reports it:
 *   1. the shell routes (/, /trainings, /trainings/<slug>) all return the SPA document;
 *   2. every training bundle at /t/<slug>/ returns that training's own document (not the
 *      shell's history fallback — a mistake that silently breaks all 93 simulations);
 *   3. every asset that document references actually resolves, with a plausible
 *      content-type and a non-trivial body.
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
