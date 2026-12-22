import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Connect, type Plugin, type UserConfig } from 'vite';

/**
 * Where the site is mounted, as a path that always starts and ends with `/`.
 *
 * `/` by default, so nginx, Caddy and Netlify keep behaving exactly as `deploy/` describes.
 * A GitHub Pages *project* site is the case that needs it: Pages serves every repository under
 * `https://<owner>.github.io/<repo>/`, and a build that assumes `/` would ask for
 * `https://<owner>.github.io/assets/*.js` — a 404 for every script, style and font on the page.
 *
 * `GRCALL_BASE_PATH` is the single switch (`/GRCALL-demo/`, say). The same normalisation is
 * repeated in `scripts/build-trainings.mjs` and `scripts/build-pages.mjs`; those run before
 * this module is ever imported and cannot share code with it without dragging a TypeScript
 * loader into the build scripts.
 */
const RAW_BASE = process.env.GRCALL_BASE_PATH ?? '/';
const BASE_PATH =
  RAW_BASE === '/' || RAW_BASE === '' ? '/' : `/${RAW_BASE.replace(/^\/+|\/+$/g, '')}/`;

/** Strip `BASE_PATH` from an incoming URL path, leaving other paths untouched. */
function stripBase(urlPath: string): string {
  if (BASE_PATH === '/') return urlPath;
  if (urlPath === BASE_PATH.slice(0, -1)) return '/';
  return urlPath.startsWith(BASE_PATH) ? urlPath.slice(BASE_PATH.length - 1) : urlPath;
}

/**
 * Serve `/t/<slug>/` as the training's own `index.html`, and answer 404 when that training
 * has no bundle.
 *
 * Two separate problems are handled here.
 *
 * 1. A request for the bare directory `/t/<slug>/` hits Vite's SPA history fallback before
 *    the static handler, which would hand back the *shell* document and silently break
 *    every simulation. Rewriting the directory to its index makes `vite dev` and
 *    `vite preview` behave identically.
 *
 * 2. Without the existence check, a renamed, removed or never-built training returned
 *    HTTP 200 with the landing page. A broken link then looked exactly like a working one,
 *    to users and to crawlers alike. A missing bundle now says so.
 *
 * Registered in `configureServer`/`configurePreviewServer` (rather than as a returned post
 * hook) so it runs ahead of the internal static and fallback middlewares.
 */
/**
 * Resolve a bundle's index without letting the URL walk out of the bundle directory.
 *
 * The slug arrives percent-encoded, so `%2e%2e%2f` decodes to `../`: a plain `path.join`
 * would then test (and potentially serve) a file outside `public/t`. Slugs are repository
 * names, so a short allowlist is enough, and the resolved path is checked again.
 */
const SAFE_SLUG = /^[A-Za-z0-9][A-Za-z0-9._-]{0,159}$/;

function bundleIndex(bundleRoot: string, slug: string): string | null {
  if (!SAFE_SLUG.test(slug) || slug.includes('..')) return null;
  const base = path.resolve(bundleRoot);
  const target = path.resolve(base, slug, 'index.html');
  return target.startsWith(base + path.sep) ? target : null;
}

function trainingBundles(roots: { dev: string; preview: string }): Plugin {
  const rewrite =
    (bundleRoot: string): Connect.NextHandleFunction =>
    (req, res, next) => {
      const url = req.url ?? '';
      const [rawPath, ...rest] = url.split('?');
      const pathname = stripBase(rawPath);

      const underTraining = /^\/t\/([^/]+)(?:\/|$)/.exec(pathname);
      if (!underTraining) return next();

      let slug: string;
      try {
        slug = decodeURIComponent(underTraining[1]);
      } catch {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('Bad request');
        return;
      }
      const index = bundleIndex(bundleRoot, slug);
      if (!index || !fs.existsSync(index)) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.end(missingBundlePage(slug));
        return;
      }

      // The rewrite has to be applied to the URL as the client sent it — Vite's static
      // handler resolves `req.url` against the root, base path included.
      if (/^\/t\/[^/]+\/$/.test(pathname)) {
        req.url = `${rawPath}index.html${rest.length ? `?${rest.join('?')}` : ''}`;
      }
      next();
    };

  return {
    name: 'grcall-training-bundles',
    configureServer(server) {
      server.middlewares.use(rewrite(roots.dev));
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite(roots.preview));
    },
  };
}

/**
 * Make `vite dev` and `vite preview` answer like the deploy contract does.
 *
 * Vite's history fallback served `index.html` for any unknown path, including a missing
 * `/assets/*.js` (as `200 text/html`) and a malformed `%` escape (as a 500 from its own URL
 * parsing). Both are wrong in ways the production configs already get right, so the same
 * rules are applied here: a file-shaped request that does not exist is a 404, and an
 * undecodable path is a 400.
 */
function servingContract(roots: { dev: string; preview: string }): Plugin {
  const PUBLIC_FILES = new Set(['/sw.js', '/manifest.webmanifest', '/favicon.svg', '/404.html', '/noise.svg']);
  const HAS_EXTENSION = /\.(js|mjs|css|json|webmanifest|png|jpe?g|gif|webp|svg|ico|woff2?|ttf|otf|wasm|mp3|ogg|wav|mp4|pdf)$/i;

  const guard =
    (root: string): Connect.NextHandleFunction =>
    (req, res, next) => {
      const pathname = stripBase((req.url ?? '').split('?')[0]);
      let decoded: string;
      try {
        decoded = decodeURIComponent(pathname);
      } catch {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('Bad request');
        return;
      }

      const assetPath = /^\/(assets|fonts|avatars|icons|remote)\//.test(decoded);
      // Only a top-level `name.ext` counts as a missing file: deeper paths belong to the dev
      // server's module graph (`/src/main.tsx`), which must keep flowing to Vite.
      const topLevelFile = decoded.split('/').length === 2 && HAS_EXTENSION.test(decoded);
      if (!assetPath && !topLevelFile && !PUBLIC_FILES.has(decoded)) return next();

      // Same guard as the bundle resolver: an encoded `../` must not probe outside the root.
      const base = path.resolve(root);
      const target = path.resolve(base, decoded.replace(/^\/+/, ''));
      if (target !== base && !target.startsWith(base + path.sep)) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.end('Not found');
        return;
      }

      if (!fs.existsSync(target)) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.end('Not found');
        return;
      }
      next();
    };

  return {
    name: 'grcall-serving-contract',
    configureServer(server) {
      server.middlewares.use(guard(roots.dev));
    },
    configurePreviewServer(server) {
      server.middlewares.use(guard(roots.preview));
    },
  };
}

/** Escape a slug before echoing it back into an HTML response. */
const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** A real 404 body, so a missing bundle is legible instead of a blank shell. */
function missingBundlePage(slug: string) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Training not available — GRCALL</title>
    <style>
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fdfbf7; color: #000; font-family: system-ui, sans-serif; }
      .box { max-width: 34rem; padding: 2rem; border: 4px solid #000; border-radius: 1rem; background: #fff; box-shadow: 8px 8px 0 0 #000; }
      h1 { margin: 0 0 .75rem; font-size: 1.5rem; text-transform: uppercase; }
      code { background: #ffdc58; padding: .15rem .4rem; border: 2px solid #000; border-radius: .35rem; }
      a { display: inline-block; margin-top: 1.25rem; padding: .75rem 1.25rem; border: 2px solid #000; border-radius: .75rem; background: #7c3aed; color: #fff; font-weight: 700; text-decoration: none; }
    </style>
  </head>
  <body>
    <div class="box">
      <h1>Training not available</h1>
      <p>There is no built bundle for <code>${escapeHtml(slug)}</code>.</p>
      <p>The training may have failed to build. See <code>data/build-report.json</code>.</p>
      <a href="/trainings">Back to the training hub</a>
    </div>
  </body>
</html>
`;
}

/**
 * Headers the production host must send, applied here on `vite preview` so a local check sees
 * the same document the deploy will.
 *
 * `script-src` allows inline code because 93 independently built trainings are served from this
 * origin and several bootstrap themselves from inline tags; the header still forbids every
 * remote origin, which is what the privacy claim depends on. `unsafe-eval` is not allowed.
 * `wasm-unsafe-eval` is limited to WebAssembly compilation and is needed by a few simulations.
 */
const SECURITY_HEADERS: Record<string, string> = {
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "media-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "frame-src 'self'",
    "worker-src 'self' blob:",
    "object-src 'none'",
    // No <base> is shipped; forbidding one removes a whole class of injected-URL tricks.
    "base-uri 'none'",
    "form-action 'self'",
    // Same-origin framing is required: the runner puts a training in an iframe. A foreign
    // page may not frame the shell, and X-Frame-Options keeps older browsers in line too.
    "frame-ancestors 'self'",
  ].join('; '),
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Permissions-Policy':
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), bluetooth=()',
};

/**
 * GRCALL shell build.
 *
 * The shell owns `/`, `/trainings` and `/trainings/:slug`. The training simulations
 * themselves are separate, independently built bundles that live in `public/t/<slug>/`
 * (see scripts/build-trainings.mjs) and are therefore copied verbatim into `dist/`
 * by Vite's ordinary public-directory handling — no extra copy step is needed.
 */
export default defineConfig((): UserConfig => ({
  // Vite rewrites every URL it finds in index.html against this: the hashed chunks, the
  // manifest link, the favicon and the font sheet. Without it a project site would ask the
  // origin root for files that only exist under the repository's own path.
  base: BASE_PATH,
  plugins: [
    // Vite's own fallback would answer for missing files; this runs ahead of it.
    servingContract({
      dev: path.resolve(__dirname, 'public'),
      preview: path.resolve(__dirname, 'dist'),
    }),
    // Dev serves the bundles from public/, preview serves the ones Vite copied into dist/.
    trainingBundles({
      dev: path.resolve(__dirname, 'public', 't'),
      preview: path.resolve(__dirname, 'dist', 't'),
    }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  server: {
    port: Number(process.env.PORT) || 3000,
    host: true,
    // SPA history fallback so deep links like /trainings/gdpr-comic-quest work in dev.
    fs: { strict: false },
  },
  preview: {
    port: Number(process.env.PORT) || 4173,
    host: true,
    allowedHosts: true,
    headers: SECURITY_HEADERS,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    /**
     * 1.2 MB, not the default 500 KB.
     *
     * The landing page's entry is ~530 KB because it contains React, Motion and the icon set —
     * all of which it actually uses — plus the generated catalog. Splitting those into vendor
     * chunks was measured and made the first load *worse* (the same bytes over four requests,
     * 157 KB gzip instead of 153 KB), so the warning is accepted rather than gamed. The routes
     * that are genuinely optional (the hub and the runner) are split at the router.
     */
    chunkSizeWarningLimit: 1200,
  },
}));
