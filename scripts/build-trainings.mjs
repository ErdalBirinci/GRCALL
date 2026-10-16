#!/usr/bin/env node
/**
 * Build every training simulation into public/t/<slug>/.
 *
 * Each training is compiled as an isolated Vite project (see
 * build/training.vite.config.mts) so a failure in one simulation can never break the
 * rest. The shell reads data/build-report.json and renders any training that failed to
 * build as clearly unavailable instead of silently linking to a 404.
 *
 *   node scripts/build-trainings.mjs                  # build all, skipping up-to-date ones
 *   node scripts/build-trainings.mjs --force          # rebuild everything
 *   node scripts/build-trainings.mjs --only=slug      # one training (repeatable)
 *   node scripts/build-trainings.mjs --concurrency=6  # parallel builds
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TRAININGS = path.join(ROOT, 'trainings');
const OUT_ROOT = path.join(ROOT, 'public', 't');
const CONFIG = path.join(ROOT, 'build', 'training.vite.config.mts');
const VITE = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');

const args = process.argv.slice(2);
const FORCE = args.includes('--force');
const ONLY = args.filter((a) => a.startsWith('--only=')).map((a) => a.slice('--only='.length));
const CONCURRENCY = Number(args.find((a) => a.startsWith('--concurrency='))?.split('=')[1] ?? 4);

/** Static files that upstream repos keep at their root but reference from index.html. */
const STATIC_EXT = new Set(['.js', '.css', '.svg', '.png', '.ico', '.webmanifest', '.json', '.jpg', '.webp']);

const newestMtime = (dir) => {
  let newest = 0;
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (e.name === 'node_modules' || e.name === '.git' || e.name === 'dist') continue;
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else newest = Math.max(newest, fs.statSync(p).mtimeMs);
    }
  };
  walk(dir);
  return newest;
};

/** index.html sometimes links root-level files (service workers, manifests) that Vite does not copy. */
function copyReferencedRootFiles(trainingDir, outDir) {
  const htmlFile = path.join(trainingDir, 'index.html');
  if (!fs.existsSync(htmlFile)) return;
  const html = fs.readFileSync(htmlFile, 'utf8');
  const refs = [...html.matchAll(/["'(](\/[A-Za-z0-9._/-]+\.[A-Za-z0-9]+)["')]/g)].map((m) => m[1]);
  for (const ref of new Set(refs)) {
    const rel = ref.replace(/^\//, '');
    if (rel.startsWith('src/') || rel.includes('..')) continue;
    const src = path.join(trainingDir, rel);
    if (!fs.existsSync(src) || !fs.statSync(src).isFile()) continue;
    if (!STATIC_EXT.has(path.extname(src).toLowerCase())) continue;
    const dst = path.join(outDir, rel);
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
  }
}

function buildOne(slug) {
  return new Promise((resolve) => {
    const trainingDir = path.join(TRAININGS, slug);
    const outDir = path.join(OUT_ROOT, slug);
    const started = Date.now();
    const child = spawn(process.execPath, [VITE, 'build', '--config', CONFIG], {
      cwd: ROOT,
      env: {
        ...process.env,
        GRCALL_TRAINING_ROOT: trainingDir,
        GRCALL_TRAINING_OUT: outDir,
        GRCALL_TRAINING_BASE: `/t/${slug}/`,
        NODE_ENV: 'production',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let output = '';
    child.stdout.on('data', (d) => (output += d.toString()));
    child.stderr.on('data', (d) => (output += d.toString()));
    child.on('error', (err) =>
      resolve({ slug, ok: false, ms: Date.now() - started, error: String(err) })
    );
    child.on('close', (code) => {
      if (code === 0) {
        try {
          copyReferencedRootFiles(trainingDir, outDir);
        } catch (err) {
          output += `\nstatic-file copy failed: ${err}`;
        }
      }
      resolve({
        slug,
        ok: code === 0,
        ms: Date.now() - started,
        error: code === 0 ? null : output.trim().split('\n').slice(-40).join('\n'),
      });
    });
  });
}

async function main() {
  if (!fs.existsSync(VITE)) {
    console.error('vite is not installed. Run `npm install` first.');
    process.exit(1);
  }

  let slugs = fs
    .readdirSync(TRAININGS, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();
  if (ONLY.length) slugs = slugs.filter((s) => ONLY.includes(s));

  fs.mkdirSync(OUT_ROOT, { recursive: true });

  const pending = [];
  const skipped = [];
  for (const slug of slugs) {
    const outDir = path.join(OUT_ROOT, slug);
    const marker = path.join(outDir, 'index.html');
    if (!FORCE && fs.existsSync(marker) && fs.statSync(marker).mtimeMs > newestMtime(path.join(TRAININGS, slug))) {
      skipped.push(slug);
    } else {
      pending.push(slug);
    }
  }

  console.log(
    `Building ${pending.length} training(s) with concurrency ${CONCURRENCY}` +
      (skipped.length ? ` (${skipped.length} already up to date)` : '')
  );

  const results = skipped.map((slug) => ({ slug, ok: true, ms: 0, cached: true, error: null }));
  const queue = [...pending];
  let completed = 0;

  const worker = async () => {
    for (;;) {
      const slug = queue.shift();
      if (!slug) return;
      const res = await buildOne(slug);
      completed += 1;
      results.push(res);
      const label = res.ok ? 'ok  ' : 'FAIL';
      console.log(
        `[${String(completed).padStart(3)}/${pending.length}] ${label} ${slug} (${(res.ms / 1000).toFixed(1)}s)`
      );
      if (!res.ok) {
        console.log(indent(res.error ?? 'unknown error'));
      }
    }
  };

  const startedAll = Date.now();
  await Promise.all(Array.from({ length: Math.max(1, CONCURRENCY) }, worker));

  results.sort((a, b) => a.slug.localeCompare(b.slug));
  const failed = results.filter((r) => !r.ok);

  fs.writeFileSync(
    path.join(ROOT, 'data', 'build-report.json'),
    `${JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        total: results.length,
        built: results.filter((r) => r.ok && !r.cached).length,
        cached: results.filter((r) => r.cached).length,
        failed: failed.map((f) => ({ slug: f.slug, error: f.error })),
        results,
      },
      null,
      2
    )}\n`
  );

  console.log(
    `\nDone in ${(Math.abs(Date.now() - startedAll) / 1000).toFixed(1)}s — ` +
      `${results.filter((r) => r.ok).length}/${results.length} ok, ${failed.length} failed`
  );
  if (failed.length) {
    console.log(`Failures: ${failed.map((f) => f.slug).join(', ')}`);
    // A partial failure must not abort the whole system build: the shell degrades
    // gracefully. Exit non-zero only when *everything* failed.
    if (failed.length === results.length) process.exit(1);
  }
}

const indent = (s) => s.split('\n').map((l) => `      ${l}`).join('\n');

main();
