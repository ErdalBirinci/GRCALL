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

/**
 * The path the finished site is mounted under — `/` normally, `/GRCALL-demo/` for a GitHub
 * Pages project site. Mirrors the normalisation in `vite.config.ts`, which has not been
 * imported yet at this point in the build.
 */
const RAW_BASE = process.env.GRCALL_BASE_PATH ?? '/';
const BASE =
  RAW_BASE === '/' || RAW_BASE === '' ? '/' : `/${RAW_BASE.replace(/^\/+|\/+$/g, '')}/`;
/** A root-absolute application path, as it must appear inside the built bundles. */
const at = (pathname) => BASE + pathname.slice(1);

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

/** Text formats where a font reference can hide. Binary assets are copied untouched. */
const TEXT_EXT = new Set(['.css', '.html', '.htm', '.js']);

const GOOGLE_FONT_TAG = /<link\b[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>/gi;
const GOOGLE_FONT_IMPORT =
  /@import\s+(?:url\()?["']?https:\/\/fonts\.googleapis\.com\/css2\?[^"')]+["']?\)?\s*;?/g;

/**
 * Rewrite third-party font references in a copied static file.
 *
 * Files copied here never pass through Vite, so the plugins in
 * build/training.vite.config.mts cannot see them — and a bare `<link>` to Google Fonts was
 * surviving into the bundle through exactly this path (Aura's `style.css`, Incident Node
 * Defender's `dialogue-demo.html`). Sanitising at copy time keeps the offline guarantee
 * true for every asset, not just the ones Vite compiles.
 */
function localizeFonts(text, isHtml) {
  const hasGoogle = /fonts\.(?:googleapis|gstatic)\.com/.test(text);
  // The mount-point normalisation below has to run on files that merely link the sheet too,
  // not only on the ones that still name Google: a copied upstream document can do one
  // without the other, and it would keep asking the origin root for a file that lives under
  // the site's own path.
  if (!hasGoogle && !/\/fonts\/fonts\.css/.test(text)) return text;
  const sheet = at('/fonts/fonts.css');
  const out = text
    .replace(GOOGLE_FONT_TAG, '')
    .replace(GOOGLE_FONT_IMPORT, `@import url('${sheet}');`)
    // One pass, over the whole path rather than just its tail: `/fonts/fonts.css` and a
    // base-aware `/GRCALL-demo/fonts/fonts.css` both collapse onto the mounted one, and
    // because the match includes the prefix the rule can never be applied twice.
    .replace(/\/(?:[A-Za-z0-9._-]+\/)*fonts\/fonts\.css/g, sheet);
  if (isHtml && !out.includes(`href="${sheet}"`)) {
    return out.replace(
      /<\/head>/i,
      `  <link rel="stylesheet" href="${sheet}" />\n</head>`
    );
  }
  return out;
}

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
    const ext = path.extname(src).toLowerCase();
    if (!STATIC_EXT.has(ext)) continue;
    const dst = path.join(outDir, rel);
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
  }
}

/**
 * Final sweep over a finished bundle, removing any third-party reference that survived.
 *
 * Vite copies a training's `publicDir` verbatim and hands it to no plugin, so references
 * hide there — Incident Node Defender keeps `dialogue-demo.html` in `public/`, which baked a
 * Google Fonts `<link>` straight into the bundle. Sweeping the output directory catches
 * every path, whether the file was compiled, copied or shipped as a public asset.
 */
/** Remote asset map written by scripts/vendor-remote-assets.mjs. Longest URL first. */
const REMOTE_ASSETS = (() => {
  const file = path.join(ROOT, 'data', 'remote-assets.json');
  if (!fs.existsSync(file)) return [];
  return Object.entries(JSON.parse(fs.readFileSync(file, 'utf8'))).sort((a, b) => b[0].length - a[0].length);
})();

/** Point any remaining remote runtime asset at its vendored copy. */
function localizeRemoteAssets(text) {
  let out = text;
  // `local` is a site-root path from the manifest, so the mount point goes on here — once, at
  // the same place the plugin adds it, rather than being re-derived by a later sweep.
  for (const [remote, local] of REMOTE_ASSETS) out = out.split(remote).join(at(local));
  return out;
}

/**
 * A bundle that ships its own worker registers it with a root-absolute URL.
 *
 * On a root deployment that URL happens to resolve to the *shell's* worker, which is what has
 * always happened here; under a mount path it would resolve to a 404 instead, and the
 * registration would reject. Pointing it at the same mounted URL keeps the behaviour identical
 * rather than silently dropping the worker for that one simulation.
 */
function localizeWorkerRegistration(text, isHtml) {
  if (!isHtml) return text;
  const target = at('/sw.js');
  return text.replace(/(serviceWorker\s*\.\s*register\s*\(\s*)(['"])\/sw\.js\2/g, `$1$2${target}$2`);
}

function sanitizeBundle(outDir) {
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(p);
        continue;
      }
      const ext = path.extname(entry.name).toLowerCase();
      if (!TEXT_EXT.has(ext)) continue;
      if (fs.statSync(p).size > 5 * 1024 * 1024) continue;
      const raw = fs.readFileSync(p, 'utf8');
      const isHtml = ext === '.html' || ext === '.htm';
      const next = localizeWorkerRegistration(localizeRemoteAssets(localizeFonts(raw, isHtml)), isHtml);
      if (next !== raw) fs.writeFileSync(p, next);
    }
  };
  walk(outDir);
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
        GRCALL_TRAINING_BASE: `${BASE}t/${slug}/`,
        GRCALL_SITE_BASE: BASE,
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
          sanitizeBundle(outDir);
        } catch (err) {
          output += `\npost-build step failed: ${err}`;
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

  // The document-title plugin reads data/catalog.json, which is generated. On a clean checkout
  // it did not exist yet, so every title fell back to the directory name until a later catalog
  // rebuild — and because an up-to-date bundle is skipped, the wrong title then persisted.
  const catalogFile = path.join(ROOT, 'data', 'catalog.json');
  if (!fs.existsSync(catalogFile)) {
    await new Promise((resolve) => {
      const child = spawn(process.execPath, [path.join(ROOT, 'scripts', 'build-catalog.mjs')], {
        cwd: ROOT,
        stdio: 'inherit',
      });
      child.on('close', resolve);
      child.on('error', resolve);
    });
  }

  let slugs = fs
    .readdirSync(TRAININGS, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();
  if (ONLY.length) slugs = slugs.filter((s) => ONLY.includes(s));

  fs.mkdirSync(OUT_ROOT, { recursive: true });

  /**
   * Which mount path and build config produced the bundles already in `public/t`.
   *
   * The per-bundle skip only looks at source mtimes, so a build for `/GRCALL-demo/` left
   * every bundle naming that prefix, and the next build for `/` or `/GRCALL/` reported
   * "93 already up to date" while the outputs still pointed at the old host. The stamp is a
   * change of build inputs, not a change of source: when it differs, every bundle is rebuilt.
   */
  const stampFile = path.join(OUT_ROOT, '.build-stamp');
  const stamp = `${BASE}\n${fs.statSync(CONFIG).mtimeMs}\n`;
  const previousStamp = fs.existsSync(stampFile) ? fs.readFileSync(stampFile, 'utf8') : null;
  const rebuildAll = FORCE || previousStamp !== stamp;

  const pending = [];
  const skipped = [];
  for (const slug of slugs) {
    const outDir = path.join(OUT_ROOT, slug);
    const marker = path.join(outDir, 'index.html');
    if (!rebuildAll && fs.existsSync(marker) && fs.statSync(marker).mtimeMs > newestMtime(path.join(TRAININGS, slug))) {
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

  // The report describes build *outcomes* only. No timestamps and no timings: those vary
  // on every run, and a file that changes on every build makes the working tree dirty for
  // no reason. `failed` is the field the catalog and the shell actually consume.
  fs.writeFileSync(
    path.join(ROOT, 'data', 'build-report.json'),
    `${JSON.stringify(
      {
        total: results.length,
        failed: failed.map((f) => ({ slug: f.slug, error: f.error })),
        results: results.map((r) => ({ slug: r.slug, ok: r.ok, error: r.error })),
      },
      null,
      2
    )}\n`
  );

  console.log(
    `\nDone in ${(Math.abs(Date.now() - startedAll) / 1000).toFixed(1)}s — ` +
      `${results.filter((r) => r.ok).length}/${results.length} ok, ${failed.length} failed`
  );
  // Record the inputs only when every attempted bundle succeeded: after a partial failure the
  // next run must not trust the old bundles that are still on disk.
  if (failed.length === 0) fs.writeFileSync(stampFile, stamp);

  if (failed.length) {
    console.log(`Failures: ${failed.map((f) => f.slug).join(', ')}`);
    // A partial failure must not abort the whole system build: the shell degrades
    // gracefully. Exit non-zero only when everything that was actually attempted failed —
    // skipped (already built) trainings are not evidence that this run produced anything.
    if (pending.length > 0 && failed.length === pending.length) process.exit(1);
  }
}

const indent = (s) => s.split('\n').map((l) => `      ${l}`).join('\n');

main();
