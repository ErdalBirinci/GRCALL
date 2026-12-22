#!/usr/bin/env node
/**
 * Finish a `dist/` build so it survives a host with no SPA history fallback.
 *
 * `deploy/` covers nginx, Caddy and Netlify, and all three will answer an unknown path with
 * the shell document. GitHub Pages will not: it is a plain file server, so
 * `https://<owner>.github.io/<repo>/trainings/some-simulation` looks for a file at that path
 * and returns 404. Every deep link, every refresh on a filtered catalog page and every link
 * you paste to a customer would land on an error page even though the app is perfectly
 * capable of rendering the route.
 *
 * Two things fix that without touching the host:
 *
 *   1. A real `index.html` is written for each shell route the app owns — `trainings/` and
 *      `trainings/<slug>/` for every training in the catalog. A file always beats a fallback,
 *      so the same output is served correctly by nginx too, and GitHub Pages 301-redirects
 *      the slash-less form onto it the way it does for any directory.
 *
 *   2. The two documents that ship with root-absolute URLs of their own — the manifest and
 *      the not-found page — are repointed at the mount path. Vite rewrites `index.html` for
 *      us; it copies `public/` verbatim and never sees them.
 *
 * The same "copied verbatim" gap applies to stylesheets, so step 3 mounts every `url()` and
 * `@import` a build produced — `public/fonts/fonts.css` names its faces as `/fonts/…`, which
 * only exists on a root deployment. Every step is idempotent: re-running against a `dist/`
 * that is already mounted changes nothing.
 *
 * Root builds (`GRCALL_BASE_PATH=/`, the default) get step 1 as well: a real file is strictly
 * better than a fallback, and step 2 becomes a no-op because the base is `/`.
 *
 *   npm run build          # runs this after vite build
 *   node scripts/build-pages.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

/**
 * The mount path, normalised to always start and end with `/`.
 * Same rule as `vite.config.ts` and `scripts/build-trainings.mjs`, which run independently.
 */
const RAW_BASE = process.env.GRCALL_BASE_PATH ?? '/';
const BASE =
  RAW_BASE === '/' || RAW_BASE === '' ? '/' : `/${RAW_BASE.replace(/^\/+|\/+$/g, '')}/`;

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const indexFile = path.join(DIST, 'index.html');
if (!fs.existsSync(indexFile)) {
  console.error('build-pages: dist/index.html is missing — run `vite build` first.');
  process.exit(1);
}
const shell = fs.readFileSync(indexFile, 'utf8');

const changes = [];

/**
 * Prefix a root-absolute path with `BASE`, and leave anything already mounted alone.
 *
 * The idempotence matters: `vite build` regenerates `index.html` on every run but copies
 * `public/` through, so running this twice against the same `dist/` must not stack a second
 * copy of the prefix onto the manifest or the not-found page.
 */
const mount = (value) =>
  typeof value === 'string' && value.startsWith('/') && !value.startsWith(BASE)
    ? BASE + value.slice(1)
    : value;

/* 1. Manifest: the fields a browser resolves against the origin, not against the document. */
const manifestFile = path.join(DIST, 'manifest.webmanifest');
if (fs.existsSync(manifestFile)) {
  const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
  manifest.id = mount(manifest.id);
  manifest.start_url = mount(manifest.start_url);
  manifest.scope = mount(manifest.scope);
  if (Array.isArray(manifest.icons)) manifest.icons = manifest.icons.map((icon) => ({ ...icon, src: mount(icon.src) }));
  fs.writeFileSync(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);
  changes.push('manifest.webmanifest');
}

/* 2. The not-found page: it is served from any depth, so its links cannot be relative. */
const notFoundFile = path.join(DIST, '404.html');
if (fs.existsSync(notFoundFile) && BASE !== '/') {
  const html = fs.readFileSync(notFoundFile, 'utf8');
  const already = BASE.slice(1);
  const fresh = html.replace(new RegExp(`href="/(?!${escapeRegExp(already)})`, 'g'), `href="${BASE}`);
  if (fresh !== html) fs.writeFileSync(notFoundFile, fresh);
  changes.push('404.html');
}

/*
 * 3. Stylesheets.
 *
 * Vite rewrites the `url()` it resolves itself, but `public/` is copied verbatim — and
 * `scripts/vendor-fonts.mjs` writes `src: url('/fonts/<face>.woff2')` into `fonts.css`. Every
 * `@font-face` in the system therefore pointed at `https://host/fonts/…`, a path that only
 * exists on a root deployment, and the site fell back to fallback type while the browser
 * logged a 404 per face. The path is a deployment concern, so it is settled here, once, for
 * every stylesheet the build produced — however it was written.
 */
const CSS_URL = /(url\(\s*)(['"]?)(\/(?!\/)[^)'\"]*)\2(\s*\))/g;
const CSS_IMPORT = /(@import\s+)(['"])(\/(?!\/)[^'"]+)\2/g;
let stylesheets = 0;
const mountStylesheet = (css) => {
  const out = css
    .replace(CSS_URL, (_m, head, quote, target, tail) =>
      `${head}${quote}${mount(target)}${quote}${tail}`
    )
    .replace(CSS_IMPORT, (_m, head, quote, target) => `${head}${quote}${mount(target)}${quote}`);
  return out;
};
const walkCss = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walkCss(p);
    else if (entry.name.endsWith('.css')) {
      const raw = fs.readFileSync(p, 'utf8');
      const next = mountStylesheet(raw);
      if (next !== raw) {
        fs.writeFileSync(p, next);
        stylesheets += 1;
      }
    }
  }
};
walkCss(DIST);
if (stylesheets) changes.push(`${stylesheets} stylesheet(s)`);

/* 4. One real document per shell route, so deep links never depend on a fallback. */
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'catalog.json'), 'utf8'));
const routes = ['trainings', ...catalog.map((entry) => `trainings/${entry.slug}`)];
for (const route of routes) {
  const dir = path.join(DIST, ...route.split('/'));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), shell);
}
changes.push(`${routes.length} route document(s)`);

console.log(`build-pages: base=${BASE} — ${changes.join(', ')}`);