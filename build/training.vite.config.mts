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
/**
 * Where the *finished site* is mounted, e.g. `/GRCALL-demo/`.
 *
 * Distinct from `BASE`, which is where this bundle lives inside it. The shared files every
 * training links — the font sheet, the avatars, the vendored remote assets — live at the
 * site root, not inside the bundle, so pointing them at `BASE` would ask for
 * `/GRCALL-demo/t/<slug>/fonts/fonts.css`, a path nothing serves.
 */
const SITE = process.env.GRCALL_SITE_BASE ?? '/';
/** A shared file's path as the mounted site serves it. */
const site = (pathname: string) => SITE + pathname.slice(1);

if (!TRAINING_ROOT || !OUT_DIR || !BASE || !SITE) {
  throw new Error(
    'training.vite.config.mts requires GRCALL_TRAINING_ROOT, GRCALL_TRAINING_OUT, GRCALL_TRAINING_BASE and GRCALL_SITE_BASE'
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

/**
 * Point every training at the self-hosted font stylesheet instead of Google's.
 *
 * The exported documents linked `fonts.googleapis.com` and preconnected to `gstatic.com`,
 * which sent each reader's IP address to Google — on a platform whose subject is GDPR — and
 * left the typography broken with no network. `scripts/vendor-fonts.mjs` downloads the
 * files once; this rewrites the tags at build time so `npm run vendor` cannot undo it.
 */
function localFonts(): Plugin {
  // Same mount point the shell builds with, so a bundle never asks the origin root for a
  // stylesheet that only exists under the site's own path.
  const sheet = site('/fonts/fonts.css');
  const LOCAL_LINK = `<link rel="stylesheet" href="${sheet}" />`;
  /** Re-point any absolute reference to the sheet onto the path the site is mounted under. */
  const mountSheet = (text: string) =>
    text.replace(/\/(?:[A-Za-z0-9._-]+\/)*fonts\/fonts\.css/g, sheet);
  // A whole `@import url('https://fonts.googleapis.com/css2?...')` statement, as it appears
  // in a stylesheet.
  const GOOGLE_IMPORT = /@import\s+(?:url\()?["']?https:\/\/fonts\.googleapis\.com\/css2\?[^"')]+["']?\)?\s*;?/g;
  // Just the url(...) part, as it appears inside a JS template string that injects CSS into
  // a report or print window (TPRM does exactly this).
  const GOOGLE_IMPORT_URL = /url\(["']?https:\/\/fonts\.googleapis\.com\/css2\?[^"')]+["']?\)/g;

  return {
    name: 'grcall-local-fonts',
    // Run ahead of Vite's CSS pipeline so the third-party @import is gone before it is resolved.
    enforce: 'pre',
    transform(code, id) {
      if (!code.includes('fonts.googleapis.com')) return null;
      // Stylesheets drop the import entirely — the document links the local sheet.
      if (/\.css(?:$|\?)/.test(id)) return code.replace(GOOGLE_IMPORT, '');
      // Code that builds CSS as a string keeps a valid statement, pointed at the local sheet.
      if (/\.[cm]?[jt]sx?(?:$|\?)/.test(id)) return code.replace(GOOGLE_IMPORT_URL, `url('${sheet}')`);
      return null;
    },
    transformIndexHtml(html) {
      const stripped = mountSheet(html.replace(/<link\b[^>]*>/gi, (tag) =>
        /fonts\.(?:googleapis|gstatic)\.com/.test(tag) ? '' : tag
      ));
      // Link the local sheet unconditionally: almost half the trainings only reference the
      // fonts from their stylesheet, so "did index.html link Google?" is the wrong test.
      if (stripped.includes(sheet)) return stripped;
      return stripped.replace(/<\/head>/i, `  ${LOCAL_LINK}\n  </head>`);
    },
  };
}

/** Deterministic, offline avatar used where the dicebear seed cannot be known at build time. */
const AVATAR_MODULE = 'virtual:grcall-avatar';
const AVATAR_ID = `\0${AVATAR_MODULE}`;
const AVATAR_SOURCE = `
/**
 * A flat, deterministic avatar for any seed.
 *
 * Most trainings name their speakers in the source, so scripts/vendor-avatars.mjs downloads
 * their real avatars. "To Be A" instead seeds its avatar with the player's own name, which
 * cannot be enumerated ahead of time — pointing that at a static file would 404 for every
 * reader who types something new. This draws a stable stand-in instead, so the avatar is
 * always present, always offline, and still personal.
 */
export function grcallAvatar(style, seed) {
  const text = String(seed ?? 'Player');
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  const hue = hash % 360;
  const label = (text.trim().slice(0, 2) || 'P').toUpperCase();
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
    '<rect width="100" height="100" fill="hsl(' + hue + ',62%,74%)"/>' +
    '<circle cx="50" cy="37" r="18" fill="hsl(' + hue + ',42%,30%)"/>' +
    '<path d="M11 100c0-21 18-33 39-33s39 12 39 33z" fill="hsl(' + hue + ',42%,30%)"/>' +
    '<text x="50" y="57" text-anchor="middle" font-family="system-ui,sans-serif" ' +
    'font-size="26" font-weight="700" fill="#fff">' + label + '</text>' +
    '</svg>';
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}
`;

/**
 * Serve the dicebear avatars the trainings use from this origin.
 *
 * Two shapes have to be handled, and they need different answers:
 *
 *   - `...?seed=Sarah` and `...?seed=${seed}` where `seed` is a local const — the possible
 *     values are finite and scripts/vendor-avatars.mjs downloaded them all, so the URL is
 *     simply rewritten to `/avatars/<style>/<seed>.svg` and the original artwork is kept;
 *   - `...?seed=${playerName}` — the seed is whatever the reader typed, so no file can cover
 *     it. Those are pointed at the inline generator above.
 */
function localAvatars(): Plugin {
  const TEMPLATE_URL = /https:\/\/api\.dicebear\.com\/[0-9.]+x\/([a-z-]+)\/svg\?seed=\$\{([^}]+)\}(?:&[^`"']*)?/g;
  const STATIC_URL = /https:\/\/api\.dicebear\.com\/[0-9.]+x\/([a-z-]+)\/svg\?seed=([^&"'`\s]+)(?:&[^"'`\s]*)?/g;
  const SIMPLE_IDENTIFIER = /^[A-Za-z_$][\w$]*$/;

  return {
    name: 'grcall-local-avatars',
    enforce: 'pre',
    resolveId(id) {
      return id === AVATAR_MODULE ? AVATAR_ID : null;
    },
    load(id) {
      return id === AVATAR_ID ? AVATAR_SOURCE : null;
    },
    transform(code, id) {
      if (!/\.[cm]?[jt]sx?(?:$|\?)/.test(id)) return null;
      if (!code.includes('api.dicebear.com')) return null;

      let needsHelper = false;
      let out = code.replace(TEMPLATE_URL, (_whole, style: string, expression: string) => {
        const expr = expression.trim();
        // No backticks here: the match starts *inside* the document's own template literal
        // and replaces the URL between them. Wrapping it in another pair would emit a
        // nested literal that no parser accepts.
        if (SIMPLE_IDENTIFIER.test(expr)) return `${SITE}avatars/${style}/\${${expr}}.svg`;
        needsHelper = true;
        return `\${__grcallAvatar('${style}', ${expr})}`;
      });
      out = out.replace(STATIC_URL, (_whole, style: string, seed: string) => `${SITE}avatars/${style}/${seed}.svg`);

      // Only reached for the unbounded case, so trainings that need nothing stay untouched.
      return needsHelper ? `import { grcallAvatar as __grcallAvatar } from '${AVATAR_MODULE}';\n${out}` : out;
    },
  };
}

/**
 * Repoint every remote runtime asset at its vendored copy.
 *
 * The mapping comes from `data/remote-assets.json`, written by
 * `scripts/vendor-remote-assets.mjs`, so the build keeps no list of its own. It covers
 * Tailwind's Play CDN (which AuditReady-ISMS injects into its document-export popup), three
 * sound effects, an AI image endpoint, and the two cdnjs scripts Cluedit and Clause-for-Alarm
 * call as globals — each replaced by the exact published file, since the html2pdf in
 * node_modules is a different line (0.14) than the 0.10.1 they were written against.
 */
function remoteAssets(): Plugin {
  const manifestFile = path.join(path.resolve(TRAINING_ROOT, '..', '..'), 'data', 'remote-assets.json');
  const manifest: Record<string, string> = fs.existsSync(manifestFile)
    ? (JSON.parse(fs.readFileSync(manifestFile, 'utf8')) as Record<string, string>)
    : {};
  // Longest URL first: the pollinations address shares a prefix with nothing, but Tailwind's
  // `?plugins=typography` variant starts with the bare one and must win.
  const entries = Object.entries(manifest).sort((a, b) => b[0].length - a[0].length);

  const rewrite = (text: string) => {
    let out = text;
    // The manifest maps onto files in `public/remote/`, which the shell serves from the site
    // root — so the replacement has to carry the mount point, not the bundle's own path.
    for (const [remote, local] of entries) out = out.split(remote).join(site(local));
    return out;
  };

  return {
    name: 'grcall-remote-assets',
    enforce: 'pre',
    transform(code, id) {
      if (entries.length === 0) return null;
      if (!/\.(css|[cm]?[jt]sx?)(?:$|\?)/.test(id) || !code.includes('http')) return null;
      const next = rewrite(code);
      return next === code ? null : next;
    },
    transformIndexHtml(html) {
      return entries.length ? rewrite(html) : html;
    },
  };
}

export default defineConfig((): UserConfig => ({
  root: TRAINING_ROOT,
  base: BASE,
  publicDir: fs.existsSync(path.join(TRAINING_ROOT, 'public'))
    ? path.join(TRAINING_ROOT, 'public')
    : false,
  plugins: [
    trainingAlias(),
    trainingTitle(),
    localFonts(),
    localAvatars(),
    remoteAssets(),
    react(),
    tailwindcss(),
  ],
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
