#!/usr/bin/env node
/**
 * Serve `dist/` exactly the way production is required to, without a web server install.
 *
 * `vite preview` is not a faithful test bed: it has its own history fallback and skips the
 * cache and security headers. This server implements the contract the deploy configs in
 * `deploy/` describe, so `node scripts/verify.mjs --base=http://127.0.0.1:4173` can be run
 * against something that behaves like the real host — and CI can prove it.
 *
 * The rules, and why each exists:
 *
 *   - A path outside `GRCALL_BASE_PATH` is a 404: a project site does not own the origin root.
 *   - `/t/<slug>/` and `/t/<slug>/<file>` come from that bundle; a missing bundle is a 404
 *     with a small HTML body. Falling through to the shell here is the classic silent
 *     failure: every simulation would render the landing page and still answer 200.
 *   - Shell routes fall back to `index.html` so deep links work and unknown paths reach the
 *     app's own not-found view.
 *   - Hashed chunks under `/assets/` are cached for a year; `index.html`, `sw.js`, the
 *     manifest and everything under `/t/` revalidate. A cached bundle index would keep
 *     naming chunks a later build deleted, and a cached worker could never be replaced.
 *   - Security headers are set on every response, including 404s, because an error page is
 *     still same-origin content.
 *
 *   node scripts/serve-static.mjs [--port=4173] [--host=127.0.0.1]
 *
 * No dependencies, no framework: a static host is the whole runtime this project needs.
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const INDEX = path.join(ROOT, 'index.html');

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const inline = args.find((arg) => arg.startsWith(`--${name}=`));
  if (inline) return inline.slice(name.length + 3);
  const index = args.indexOf(`--${name}`);
  if (index !== -1 && args[index + 1] && !args[index + 1].startsWith('--')) return args[index + 1];
  return fallback;
};

const HOST = option('host', '127.0.0.1');
const PORT = Number(option('port', '4173'));

/**
 * The mount path, normalised the same way `vite.config.ts` and `scripts/build-pages.mjs` do it,
 * so `GRCALL_BASE_PATH=/GRCALL-demo/ npm run serve:static` answers exactly the URLs the site
 * will have on a project host. Root is the default and needs no flag.
 */
const RAW_BASE = process.env.GRCALL_BASE_PATH ?? '/';
const BASE =
  RAW_BASE === '/' || RAW_BASE === '' ? '/' : `/${RAW_BASE.replace(/^\/+|\/+$/g, '')}/`;

/**
 * The path relative to `BASE`, or `null` when the request falls outside the site.
 *
 * A project site owns one subtree. `https://host/` and `https://host/other` belong to
 * whatever else is served there, so answering them with this app would be wrong — GitHub
 * Pages 404s them, and so does this server.
 */
function withoutBase(pathname) {
  if (BASE === '/') return pathname;
  if (pathname === BASE.slice(0, -1)) return '/';
  if (!pathname.startsWith(BASE)) return null;
  return pathname.slice(BASE.length - 1);
}

const SECURITY_HEADERS = {
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; frame-src 'self'; worker-src 'self' blob:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'self'",
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Permissions-Policy':
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), bluetooth=()',
};

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
};

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Same body the missing-bundle branch in vite.config.ts produces, so dev and prod agree. */
function missingBundlePage(slug) {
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

function cacheControl(pathname) {
  if (pathname.startsWith('/assets/')) return 'public, max-age=31536000, immutable';
  if (pathname.startsWith('/fonts/') || pathname.startsWith('/avatars/')) {
    return 'public, max-age=2592000';
  }
  // Everything that can change between deploys is revalidated.
  return 'no-cache';
}

/** Resolve a URL path inside dist/, or null when it would escape it. */
function resolveInside(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return { error: 400 };
  }
  if (decoded.includes('\0')) return { error: 400 };
  // Treat backslashes as separators too: on Windows they are, and a crafted path should not
  // depend on the host's idea of a directory separator.
  const normalised = path.posix.normalize(decoded.replace(/\\/g, '/'));
  if (!normalised.startsWith('/')) return { error: 400 };
  if (normalised.split('/').includes('..')) return { error: 400 };

  const full = path.join(ROOT, normalised);
  if (full !== ROOT && !full.startsWith(ROOT + path.sep)) return { error: 400 };
  return { full, pathname: normalised };
}

function statOrNull(target) {
  try {
    return fs.statSync(target);
  } catch {
    return null;
  }
}

/** Send a file, or fall through to `next` when it does not exist. */
function sendFile(req, res, target, pathname) {
  const stat = statOrNull(target);
  if (!stat || !stat.isFile()) return false;

  const type = MIME[path.extname(target).toLowerCase()] ?? 'application/octet-stream';
  const etag = `W/"${stat.size}-${Math.floor(stat.mtimeMs)}"`;
  const cache = cacheControl(pathname);

  // Revalidation. The ETag was written but never honoured, so every visit re-downloaded the
  // whole entry chunk even when nothing had changed.
  const offered = (req.headers['if-none-match'] ?? '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
  if (offered.includes(etag)) {
    res.writeHead(304, { ...SECURITY_HEADERS, 'Cache-Control': cache, ETag: etag });
    res.end();
    return true;
  }

  const compressible = /^(text\/|application\/(javascript|json|xml|wasm)|image\/svg)/.test(type);
  const acceptsGzip = /\bgzip\b/.test(req.headers['accept-encoding'] ?? '');

  if (compressible && acceptsGzip && stat.size > 1024) {
    let body;
    try {
      body = zlib.gzipSync(fs.readFileSync(target));
    } catch {
      body = null;
    }
    if (body) {
      res.writeHead(200, {
        ...SECURITY_HEADERS,
        'Content-Type': type,
        'Content-Length': body.length,
        'Content-Encoding': 'gzip',
        Vary: 'Accept-Encoding',
        'Cache-Control': cache,
        ETag: etag,
      });
      if (req.method === 'HEAD') res.end();
      else res.end(body);
      return true;
    }
  }

  res.writeHead(200, {
    ...SECURITY_HEADERS,
    'Content-Type': type,
    'Content-Length': stat.size,
    'Cache-Control': cache,
    ETag: etag,
  });

  if (req.method === 'HEAD') {
    res.end();
    return true;
  }
  fs.createReadStream(target).pipe(res);
  return true;
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { ...SECURITY_HEADERS, Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method not allowed');
    return;
  }

  let pathname;
  try {
    pathname = new URL(req.url ?? '/', 'http://localhost').pathname;
  } catch {
    res.writeHead(400, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad request');
    return;
  }

  const mounted = withoutBase(pathname);
  if (mounted === null) {
    res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }
  pathname = mounted;

  const resolved = resolveInside(pathname);
  if (resolved.error) {
    res.writeHead(resolved.error, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(resolved.error === 400 ? 'Bad request' : 'Not found');
    return;
  }

  const { full } = resolved;

  // Training bundles never fall back to the shell, and a bundle directory maps to its index.
  if (pathname === '/t' || pathname.startsWith('/t/')) {
    const segments = pathname.split('/').filter(Boolean);
    const slug = segments[1] ?? '';

    if (segments.length < 2) {
      res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
      res.end(missingBundlePage(decodeURIComponentSafe(slug)));
      return;
    }

    if (sendFile(req, res, full, pathname)) return;

    const directory = pathname.endsWith('/') ? full : `${full}/`;
    if (sendFile(req, res, path.join(directory, 'index.html'), pathname)) return;

    res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
    res.end(missingBundlePage(decodeURIComponentSafe(slug)));
    return;
  }

  if (sendFile(req, res, full, pathname)) return;

  // A directory request serves its index.
  if (statOrNull(full)?.isDirectory() && sendFile(req, res, path.join(full, 'index.html'), pathname)) return;

  // A file-shaped request that does not exist is a 404, never the shell. Returning the SPA
  // document for `/assets/missing.js` made a broken chunk look like a successful script (and
  // the service worker stored that HTML under the chunk's URL), so it stayed broken.
  const lastSegment = pathname.split('/').pop() ?? '';
  const assetNamespace = /^\/(assets|fonts|avatars|icons|remote)\//.test(pathname);
  if (assetNamespace || /\.[a-z0-9]{1,8}$/i.test(lastSegment)) {
    res.writeHead(404, {
      ...SECURITY_HEADERS,
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end('Not found');
    return;
  }

  // Shell fallback: the client router renders its own not-found view for unknown paths.
  if (!sendFile(req, res, INDEX, '/index.html')) {
    res.writeHead(500, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('dist/index.html is missing — run `npm run build` first.');
  }
});

function decodeURIComponentSafe(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

if (!fs.existsSync(INDEX)) {
  console.error(`No build at ${INDEX}. Run \`npm run build\` first.`);
  process.exit(1);
}

server.on('error', (error) => {
  console.error(`Could not listen on ${HOST}:${PORT} — ${error.message}`);
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`listening on http://${HOST}:${PORT}`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
