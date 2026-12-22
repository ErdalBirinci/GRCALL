/**
 * The guarantees that only exist in wiring, and therefore break silently.
 *
 * A storage write that fails, a training document that never loads, an offline reload, a
 * shared filter URL, a CSP header — none of these show up in the build log and most of them do
 * not show up in a unit test either. These checks read the shipped sources and the built
 * artifacts where they can, so a refactor that removes the behaviour fails here instead of in
 * a reader's browser.
 *
 *   npm test
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const exists = (file) => fs.existsSync(path.join(ROOT, file));

/** Comments are stripped: the explanatory prose names the failures deliberately. */
const code = (file) =>
  read(file)
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/(^|[^:])\/\/[^\n]*/g, '$1 ');

describe('a save that did not happen is never presented as one', () => {
  it('records a failed write and publishes storage health', () => {
    const library = code('src/lib/library.ts');
    assert.match(library, /publishHealth\(false\)/, 'a failed write is silent again');
    assert.match(library, /recordError\(/, 'a failed write leaves no trace');
    assert.match(library, /useStorageHealth/, 'nothing can observe the health');
    assert.match(library, /could not be parsed/, 'a corrupt record is still swallowed');
  });

  it('shows the warning where progress is made', () => {
    const warning = code('src/hub/StorageWarning.tsx');
    assert.match(warning, /role="alert"/, 'the warning is not announced');
    assert.match(warning, /useStorageHealth\(\)/, 'the warning does not read the store');

    assert.match(code('src/routes/Catalog.tsx'), /<StorageWarning\s*\/>/, 'the hub does not show it');
    assert.match(
      code('src/routes/TrainingRunner.tsx'),
      /<StorageWarning\s*\/>/,
      'the runner does not show it'
    );
  });

  it('keeps a bounded local error log and installs the capture once', () => {
    const diagnostics = code('src/lib/diagnostics.ts');
    assert.match(diagnostics, /MAX_RECORDS/, 'the log is unbounded');
    assert.match(diagnostics, /addEventListener\('error'/, 'uncaught errors are not captured');
    assert.match(diagnostics, /unhandledrejection/, 'rejected promises are not captured');
    assert.match(diagnostics, /let installed = false/, 'capture can be installed twice');
    assert.match(code('src/main.tsx'), /installErrorCapture\(\)/, 'the capture is never installed');
    assert.match(code('src/lib/ErrorBoundary.tsx'), /recordError/, 'a crashed route is not recorded');
  });
});

describe('a training that cannot load says so', () => {
  const runner = code('src/routes/TrainingRunner.tsx');

  it('checks the document before trusting the frame', () => {
    assert.match(runner, /fetch\(training\.href, \{ method: 'HEAD'/, 'no preflight request');
    assert.match(runner, /preflight === 'missing'/, 'the missing state is never rendered');
  });

  it('times out a frame that never loads and offers a way out', () => {
    assert.match(runner, /15000/, 'a stuck frame waits forever');
    assert.match(runner, /Still loading after 15 seconds/, 'the timeout has no explanation');
    assert.match(runner, /Try again|Reload/, 'the failure has no retry');
    assert.match(runner, /Open directly/, 'the failure has no escape hatch');
  });
});

describe('the shell works offline and can be installed', () => {
  it('ships a worker that only handles same-origin GETs and keeps the shell', () => {
    const sw = code('public/sw.js');
    assert.match(sw, /request\.method !== 'GET'/, 'the worker intercepts writes');
    assert.match(sw, /url\.origin !== self\.location\.origin/, 'the worker handles foreign origins');
    assert.match(sw, /VERSION/, 'caches have no version to clean up');
    assert.match(sw, /SHELL_URLS/, 'the shell is not precached');
    assert.match(sw, /networkFirstNavigation/, 'navigations have no offline fallback');
    assert.match(sw, /startsWith\('\/t\/'\)/, 'training bundles are not cached');
    assert.match(sw, /caches\.keys\(\)/, 'old caches are never deleted');
  });

  it('registers the worker only in a production build', () => {
    const main = code('src/main.tsx');
    assert.match(main, /import\.meta\.env\.PROD/, 'the worker would cache the dev server');
    assert.match(main, /serviceWorker\.register\(/, 'the worker is never registered');
    assert.match(main, /sw\.js/, 'the registration does not point at the worker');
    // A project site (GitHub Pages) serves the repository under a sub-path, so the worker must
    // be registered at `<base>sw.js`; a root-absolute `/sw.js` would 404 and silently disable
    // the offline guarantee.
    assert.match(main, /BASE_URL/, 'the worker URL is not relative to the site base path');
  });

  it('ships a manifest whose icons are real PNG files', () => {
    const manifest = JSON.parse(read('public/manifest.webmanifest'));
    assert.equal(manifest.start_url, '/');
    assert.equal(manifest.display, 'standalone');

    const sizes = manifest.icons.map((icon) => icon.sizes);
    assert.ok(sizes.includes('192x192'), 'no 192px icon');
    assert.ok(sizes.includes('512x512'), 'no 512px icon');
    assert.ok(
      manifest.icons.some((icon) => icon.purpose === 'maskable'),
      'no maskable icon'
    );

    for (const icon of manifest.icons) {
      const file = path.join('public', icon.src.replace(/^\//, ''));
      assert.ok(exists(file), `${icon.src} is missing`);
      const bytes = fs.readFileSync(path.join(ROOT, file)).subarray(0, 8);
      assert.deepEqual(
        [...bytes],
        [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
        `${icon.src} is not a PNG`
      );
    }

    assert.match(read('index.html'), /rel="manifest"/, 'the manifest is never linked');
  });
});

describe('the hub state lives in the URL', () => {
  const explorer = code('src/hub/TrainingExplorer.tsx');

  it('reads and writes the filters through the query string', () => {
    assert.match(explorer, /syncUrl/, 'the explorer has no URL mode');
    assert.match(explorer, /new URLSearchParams/, 'the query string is never read');
    assert.match(explorer, /replaceState/, 'filtering would flood the back button');
    assert.match(explorer, /popstate/, 'back and forward do not restore filters');
    assert.match(
      code('src/routes/Catalog.tsx'),
      /<TrainingExplorer[^>]*\bsyncUrl\b[^>]*\/>/,
      'the hub does not enable it'
    );
  });
});

describe('the deploy contract is written down and enforced', () => {
  it('declares the security headers the host must send', () => {
    const vite = code('vite.config.ts');
    assert.match(vite, /Content-Security-Policy/, 'no CSP');
    assert.match(vite, /default-src 'self'/, 'the CSP allows a third party');
    assert.match(vite, /frame-src 'self'/, 'frames may load a foreign origin');
    assert.match(vite, /Referrer-Policy/, 'no referrer policy');
    assert.match(vite, /X-Content-Type-Options/, 'no nosniff');
    assert.match(vite, /headers: SECURITY_HEADERS/, 'preview does not send them');
  });

  it('ships host configs and a faithful local static server', () => {
    for (const file of ['deploy/nginx.conf', 'deploy/Caddyfile', 'deploy/netlify.toml']) {
      assert.ok(exists(file), `${file} is missing`);
    }
    // Vercel was removed from the supported hosts; a stray config would advertise it again.
    assert.equal(exists('deploy/vercel.json'), false, 'deploy/vercel.json is back');
    const server = code('scripts/serve-static.mjs');
    assert.match(server, /404/, 'a missing bundle must answer 404');
    assert.match(server, /index\.html/, 'the SPA fallback is missing');
    assert.match(server, /Content-Security-Policy/, 'the local server omits the headers');
  });

  it('keeps a size budget for the shell and reports the heaviest files', () => {
    const verify = code('scripts/verify.mjs');
    assert.match(verify, /JS_BUDGET/, 'the shell has no JS budget');
    assert.match(verify, /WARN_BUDGET/, 'a regression would not be visible');
    assert.match(verify, /heaviest/, 'the budget report does not name the largest files');
  });
});

describe('the catalog states when a bundle was built and how it finishes', () => {
  it('carries builtAt and reportsCompletion in the generated type', () => {
    const build = code('scripts/build-catalog.mjs');
    assert.match(build, /entry\.builtAt/, 'the catalog has no build date');
    assert.match(build, /entry\.reportsCompletion/, 'the catalog cannot say which trainings self-report');
    assert.match(build, /completion-probes\.json/, 'the probe table is not consulted');

    const generated = read('src/data/catalog.ts');
    assert.match(generated, /builtAt: string \| null/, 'the Training type has no builtAt');
    assert.match(generated, /reportsCompletion: boolean/, 'the Training type has no completion flag');
  });
});
