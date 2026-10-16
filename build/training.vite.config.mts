import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin, type UserConfig } from 'vite';

/**
 * Build configuration shared by every training simulation.
 *
 * Each training is compiled as its own Vite project whose `root` is the training
 * directory, so it keeps its own `index.html`, its own Tailwind content scan and its
 * own `public/` assets exactly as it had upstream. Only the output location changes:
 * bundles are emitted under `public/t/<slug>/` so the GRCALL shell can serve them from
 * the same origin (Vite copies `public/` into `dist/`).
 *
 * The build script drives this through three environment variables.
 */
const TRAINING_ROOT = process.env.GRCALL_TRAINING_ROOT ?? '';
const OUT_DIR = process.env.GRCALL_TRAINING_OUT ?? '';
const BASE = process.env.GRCALL_TRAINING_BASE ?? '';

if (!TRAINING_ROOT || !OUT_DIR || !BASE) {
  throw new Error(
    'training.vite.config.mts requires GRCALL_TRAINING_ROOT, GRCALL_TRAINING_OUT and GRCALL_TRAINING_BASE'
  );
}

/**
 * Some AI Studio exports resolve `@/...` against `<root>/src` (the shell uses its own
 * alias, so this only ever applies to a training build). Resolve it the way the
 * upstream configs did, falling back to the training root when `src/` is absent.
 */
function trainingAlias(): Plugin {
  const srcDir = path.join(TRAINING_ROOT, 'src');
  const base = fs.existsSync(srcDir) ? srcDir : TRAINING_ROOT;
  return {
    name: 'grcall-training-alias',
    enforce: 'pre',
    resolveId(source) {
      if (source === '@' || source.startsWith('@/')) {
        return path.join(base, source.slice(2));
      }
      return null;
    },
  };
}

/**
 * 46 of the exports still carry the editor's placeholder `<title>` ("My Google AI Studio
 * App"). In the shell's iframe it is invisible — the runner shows the catalog title — but
 * it becomes the document title of the tab that "open full screen" creates, so rewrite it
 * to the training's own name: the catalog title when available, otherwise the directory
 * name. Done at build time deliberately, so `npm run vendor` cannot reintroduce it.
 */
function trainingTitle(): Plugin {
  const slug = path.basename(TRAINING_ROOT);
  const repoRoot = path.resolve(TRAINING_ROOT, '..', '..');
  const catalogFile = path.join(repoRoot, 'data', 'catalog.json');

  let title: string | null = null;
  if (fs.existsSync(catalogFile)) {
    try {
      const entries = JSON.parse(fs.readFileSync(catalogFile, 'utf8')) as { slug: string; title?: string }[];
      title = entries.find((entry) => entry.slug === slug)?.title ?? null;
    } catch {
      title = null;
    }
  }
  title ??= slug.replace(/-+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const safeTitle = title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  return {
    name: 'grcall-training-title',
    transformIndexHtml(html) {
      return html.replace(
        /<title>\s*My Google AI Studio App\s*<\/title>/i,
        `<title>${safeTitle}</title>`
      );
    },
  };
}

export default defineConfig((): UserConfig => ({
  root: TRAINING_ROOT,
  base: BASE,
  publicDir: fs.existsSync(path.join(TRAINING_ROOT, 'public'))
    ? path.join(TRAINING_ROOT, 'public')
    : false,
  plugins: [trainingAlias(), trainingTitle(), react(), tailwindcss()],
  // Some standalone exports reference a bare `process.env`; keep that safe. No API key is
  // injected: GRCALL has no model-provider dependency and needs no credentials to build.
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV ?? 'production'),
  },
  build: {
    outDir: OUT_DIR,
    emptyOutDir: true,
    // Training bundles keep their own chunk names; collisions across trainings are
    // impossible because each one is emitted into its own outDir.
    chunkSizeWarningLimit: 3000,
    sourcemap: false,
    target: 'es2020',
  },
  logLevel: 'warn',
}));
