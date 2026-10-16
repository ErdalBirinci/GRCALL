import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig, type Connect, type Plugin, type UserConfig } from 'vite';

/**
 * Serve `/t/<slug>/` as the training's own `index.html`.
 *
 * The training bundles live in `public/t/<slug>/`, and a request for the bare directory
 * hits Vite's SPA history fallback first — which would hand back the *shell* document and
 * silently break every simulation. Rewriting the directory to its index explicitly makes
 * the behaviour identical in `vite dev` and `vite preview`, and only ever touches `/t/`.
 *
 * Registered directly in `configureServer`/`configurePreviewServer` (rather than as a
 * returned post hook) so it runs ahead of the internal static and fallback middlewares.
 */
function trainingDirectoryIndex(): Plugin {
  const rewrite: Connect.NextHandleFunction = (req, _res, next) => {
    const url = req.url ?? '';
    const [pathname, ...rest] = url.split('?');
    if (/^\/t\/[^/]+\/$/.test(pathname)) {
      req.url = `${pathname}index.html${rest.length ? `?${rest.join('?')}` : ''}`;
    }
    next();
  };

  return {
    name: 'grcall-training-directory-index',
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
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
  plugins: [trainingDirectoryIndex(), react(), tailwindcss()],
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
