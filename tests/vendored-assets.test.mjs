/**
 * Guards the machinery that makes GRCALL run without a third party.
 *
 * These are not unit tests of the transforms — those live inside Vite plugin closures. They
 * assert the *invariants* the transforms exist to uphold, against the sources and the
 * vendored assets, so a regression fails here instead of silently reappearing in a browser:
 *
 *   - a new third-party host cannot enter first-party code unnoticed;
 *   - every @font-face points at a file that is actually in the repository;
 *   - every avatar a training names statically has been vendored;
 *   - every CDN <script> a training loads has a local copy.
 *
 *   npm test
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(ROOT, p));

function walk(dir, match, out = []) {
  for (const entry of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist') continue;
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(rel, match, out);
    else if (match(entry.name)) out.push(rel);
  }
  return out;
}

const SOURCE_FILES = [
  ...walk('src', (n) => /\.(tsx?|css|html)$/.test(n)),
  ...walk('trainings', (n) => /\.(tsx?|jsx?|css|html)$/.test(n)),
];

/**
 * Hosts that first-party code may reference, because the build rewrites every one of them to
 * a local asset. Adding a new entry here means adding a rewrite rule too — the point of the
 * test is that this cannot happen by accident.
 */
const REWRITTEN_AT_BUILD = new Map([
  ['fonts.googleapis.com', 'scripts/vendor-fonts.mjs + build/training.vite.config.mts'],
  ['fonts.gstatic.com', 'scripts/vendor-fonts.mjs + build/training.vite.config.mts'],
  ['api.dicebear.com', 'scripts/vendor-avatars.mjs + build/training.vite.config.mts'],
  ['cdnjs.cloudflare.com', 'scripts/vendor-remote-assets.mjs + build/training.vite.config.mts'],
  ['cdn.tailwindcss.com', 'scripts/vendor-remote-assets.mjs + build/training.vite.config.mts'],
  ['actions.google.com', 'scripts/vendor-remote-assets.mjs + build/training.vite.config.mts'],
  ['image.pollinations.ai', 'scripts/vendor-remote-assets.mjs + build/training.vite.config.mts'],
]);

/** Namespaces and localhost are not requests. */
const NOT_A_REQUEST = /w3\.org|schema\.org|localhost|127\.0\.0\.1/;

/**
 * Constructs that make the browser *fetch* something.
 *
 * Only these matter. A citation link, a share URL, a mock API response or a documentation
 * URL inside a bundled library costs nothing at runtime, and treating them as dependencies
 * would drown the real signal — which is why this checks loading, not the mere presence of a
 * hostname.
 */
const LOADING_CONSTRUCTS = [
  /<script[^>]+src=["'](https?:\/\/[^"']+)/gi,
  /<link[^>]+href=["'](https?:\/\/[^"']+)/gi,
  /<img[^>]+src=["'](https?:\/\/[^"']+)/gi,
  /@import\s+(?:url\()?["']?(https?:\/\/[^"')\s]+)/gi,
  /url\(["']?(https?:\/\/[^"')]+)/gi,
  /new\s+Audio\(\s*["'`](https?:\/\/[^"'`]+)/gi,
  /fetch\(\s*["'`](https?:\/\/[^"'`]+)/gi,
];

function loadingRefs(text) {
  const refs = [];
  for (const pattern of LOADING_CONSTRUCTS) {
    for (const match of text.matchAll(pattern)) {
      let host;
      try {
        host = new URL(match[1]).host;
      } catch {
        continue;
      }
      if (NOT_A_REQUEST.test(host)) continue;
      refs.push({ host, url: match[1] });
    }
  }
  return refs;
}

describe('first-party sources', () => {
  it('load nothing from a third party that the build does not rewrite', () => {
    const unexpected = new Map();

    for (const file of SOURCE_FILES) {
      for (const { host, url } of loadingRefs(read(file))) {
        if (REWRITTEN_AT_BUILD.has(host)) continue;
        if (!unexpected.has(host)) unexpected.set(host, new Set());
        unexpected.get(host).add(`${file} (${url.slice(0, 60)})`);
      }
    }

    assert.deepEqual(
      [...unexpected.entries()].map(([host, where]) => `${host} <- ${[...where].slice(0, 2).join(' | ')}`),
      [],
      'source loads a third-party resource; vendor it and add a rewrite instead'
    );
  });
});

describe('self-hosted fonts', () => {
  const css = read('public/fonts/fonts.css');

  it('declares faces and no third-party source', () => {
    assert.ok(css.includes('@font-face'), 'fonts.css declares no faces');
    assert.ok(!/https?:\/\//.test(css), 'fonts.css still points at a remote font');
  });

  it('every declared face has its file in the repository', () => {
    const refs = [...css.matchAll(/src:\s*url\('([^']+)'\)/g)].map((m) => m[1]);
    assert.ok(refs.length > 0, 'no src entries found');

    const missing = refs.filter((ref) => !exists(path.join('public', ref.replace(/^\//, ''))));
    assert.deepEqual(missing, [], 'fonts.css references files that are not in public/fonts/');
  });

  it('the shell links the local sheet and not Google', () => {
    const html = read('index.html');
    assert.ok(html.includes('/fonts/fonts.css'), 'the shell does not link /fonts/fonts.css');
    assert.ok(!html.includes('fonts.googleapis.com'), 'the shell still links Google Fonts');
  });
});

describe('vendored avatars', () => {
  it('covers every statically named dicebear avatar', () => {
    const missing = [];
    let checked = 0;

    for (const file of SOURCE_FILES) {
      const code = read(file);
      for (const match of code.matchAll(
        /https:\/\/api\.dicebear\.com\/[0-9.]+x\/([a-z-]+)\/svg\?seed=([^&"'`$\s]+)/g
      )) {
        checked += 1;
        if (!exists(path.join('public', 'avatars', match[1], `${match[2]}.svg`))) {
          missing.push(`${match[1]}/${match[2]}.svg`);
        }
      }
    }

    assert.ok(checked > 0, 'no static dicebear avatars found — did the sources change?');
    assert.deepEqual([...new Set(missing)], [], 'run `npm run vendor:avatars`');
  });

  it('the vendored files are SVG', () => {
    const files = walk('public/avatars', (n) => n.endsWith('.svg'));
    assert.ok(files.length > 0, 'no avatars vendored');

    const notSvg = files.filter((f) => !read(f).trimStart().startsWith('<svg'));
    assert.deepEqual(notSvg, [], 'a vendored avatar is not an SVG');
  });

  it('names every file after a plain seed, never a template expression', () => {
    // `seed=${seed}` used to be captured as the literal seed `${seed`, writing files nobody
    // could request. A template is generated inline at runtime; it is never a download.
    const templated = walk('public/avatars', (n) => /[$({]/.test(n));
    assert.deepEqual(templated, [], 'a vendored avatar is named after a template expression');
  });

  it('vendors no avatar that no source can ask for', () => {
    const sources = SOURCE_FILES.map(read).join('\n');
    const unnamed = walk('public/avatars', (n) => n.endsWith('.svg')).filter((file) => {
      const seed = path.basename(file, '.svg');
      return !sources.includes(seed);
    });
    assert.deepEqual(unnamed, [], 'an avatar was downloaded for a seed no source mentions');
  });
});

describe('vendored remote assets', () => {
  const manifest = JSON.parse(read('data/remote-assets.json'));

  it('every mapped file exists', () => {
    const missing = Object.entries(manifest)
      .filter(([, local]) => !exists(path.join('public', local.replace(/^\//, ''))))
      .map(([remote]) => remote);
    assert.deepEqual(missing, [], 'run `npm run vendor:remote`');
  });

  it('leaves no vendored address inside the vendored files', () => {
    // A downloaded script can itself ask for a third party, and it can do it by
    // concatenation — html2pdf built `<script src="'+(url || "https://cdnjs…")` — where no
    // pattern looking for a remote `src=` will ever see it. Once an address is vendored, its
    // presence in a file we serve is a defect, however it is spelled.
    const leftovers = [];

    for (const file of walk('public/remote', (n) => /\.(m?js|css|html?|svg|json)$/i.test(n))) {
      const text = read(file);
      for (const remote of Object.keys(manifest)) {
        if (text.includes(remote)) leftovers.push(`${file} -> ${remote.slice(0, 60)}`);
      }
    }

    assert.deepEqual(leftovers, [], 'a vendored file still points at its remote copy');
  });

  it('covers every remote runtime asset the sources still name', () => {
    const remotePatterns = [
      /https:\/\/cdn\.tailwindcss\.com(?:\?[^"')\s]*)?/g,
      /https:\/\/actions\.google\.com\/sounds\/[^"')\s]+/g,
      /https:\/\/image\.pollinations\.ai\/[^"')\s`]+/g,
      /https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/[^"')\s]+/g,
    ];

    const unmapped = new Set();
    for (const file of SOURCE_FILES) {
      const text = read(file);
      for (const pattern of remotePatterns) {
        for (const match of text.matchAll(pattern)) {
          if (!(match[0] in manifest)) unmapped.add(match[0].slice(0, 90));
        }
      }
    }

    assert.deepEqual([...unmapped], [], 'run `npm run vendor:remote` to pick up the new URL');
  });
});
