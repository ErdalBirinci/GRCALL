import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Connect, type Plugin, type UserConfig } from 'vite';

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
function trainingBundles(roots: { dev: string; preview: string }): Plugin {
  const rewrite =
    (bundleRoot: string): Connect.NextHandleFunction =>
    (req, res, next) => {
      const url = req.url ?? '';
      const [pathname, ...rest] = url.split('?');

      const underTraining = /^\/t\/([^/]+)(?:\/|$)/.exec(pathname);
      if (!underTraining) return next();

      const slug = decodeURIComponent(underTraining[1]);
      if (!fs.existsSync(path.join(bundleRoot, slug, 'index.html'))) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.end(missingBundlePage(slug));
        return;
      }

      if (/^\/t\/[^/]+\/$/.test(pathname)) {
        req.url = `${pathname}index.html${rest.length ? `?${rest.join('?')}` : ''}`;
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
 * GRCALL shell build.
 *
 * The shell owns `/`, `/trainings` and `/trainings/:slug`. The training simulations
 * themselves are separate, independently built bundles that live in `public/t/<slug>/`
 * (see scripts/build-trainings.mjs) and are therefore copied verbatim into `dist/`
 * by Vite's ordinary public-directory handling — no extra copy step is needed.
 */
export default defineConfig((): UserConfig => ({
  plugins: [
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
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 1200,
  },
}));
