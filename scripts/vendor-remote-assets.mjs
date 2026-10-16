#!/usr/bin/env node
/**
 * Vendor every remaining remote runtime asset into `public/remote/`.
 *
 * After fonts, avatars and the cdnjs `<script>`s were handled, a scan of the sources turned
 * up three more things the tutorials reach for at runtime:
 *
 *   - `cdn.tailwindcss.com` — AuditReady-ISMS injects its Play CDN build into the popup it
 *     opens for document export, so exporting a document fetched and executed remote JS;
 *   - `actions.google.com/sounds/...` — Clause-for-Alarm plays three sound effects from
 *     Google's sound library;
 *   - `image.pollinations.ai/prompt/...` — "To Be A" paints a background from an AI image
 *     endpoint.
 *
 * Rather than three more bespoke rewrites, they share one mechanism: download each URL once,
 * name the file after it, and record the mapping in `data/remote-assets.json`. The training
 * build (and the post-build sweep) replaces every occurrence with the local path.
 *
 * The local name includes a hash of the full URL because query strings are meaningful here —
 * `?plugins=typography` is a different Tailwind build, and the image prompt is part of the
 * address.
 *
 *   node scripts/vendor-remote-assets.mjs
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'public', 'remote');
const MANIFEST = path.join(ROOT, 'data', 'remote-assets.json');
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

/**
 * The remote assets still reachable from first-party source.
 *
 * Anything not listed here is expected to be absent: `npm test` fails when a new third-party
 * host appears, so this list is the single place to add one — together with a download.
 */
const PATTERNS = [
  /https:\/\/cdn\.tailwindcss\.com(?:\?[^"')\s]*)?/g,
  /https:\/\/actions\.google\.com\/sounds\/[^"')\s]+/g,
  /https:\/\/image\.pollinations\.ai\/[^"')\s`]+/g,
  /https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/[^"')\s]+/g,
];

const SCAN = /\.(tsx?|jsx?|css|html)$/;
const files = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', 'dist', '.git', 'public'].includes(entry.name)) continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (SCAN.test(entry.name)) files.push(p);
  }
};
walk(path.join(ROOT, 'trainings'));
walk(path.join(ROOT, 'src'));

const urls = new Set();
for (const file of files.sort()) {
  const text = fs.readFileSync(file, 'utf8');
  for (const pattern of PATTERNS) {
    for (const match of text.matchAll(pattern)) urls.add(match[0]);
  }
}

if (!urls.size) {
  console.log('No remote assets found — nothing to vendor.');
  fs.writeFileSync(MANIFEST, `${JSON.stringify({}, null, 2)}\n`);
  process.exit(0);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
console.log(`Found ${urls.size} remote asset(s)`);

/**
 * Keep the readable part of the name and add a short hash so query variants stay distinct.
 *
 * The extension matters more than it looks: `image.pollinations.ai/prompt/...` serves a JPEG
 * from a path with no extension at all, and a file called `...-1b320043` is served as
 * `application/octet-stream`. Browsers sniff an octet-stream in `background-image`, but a
 * content type that names the format is both correct and checkable.
 */
const EXTENSION_FOR = new Map([
  ['image/jpeg', '.jpg'],
  ['image/png', '.png'],
  ['image/webp', '.webp'],
  ['image/gif', '.gif'],
  ['image/svg+xml', '.svg'],
  ['audio/ogg', '.ogg'],
  ['audio/mpeg', '.mp3'],
  ['audio/wav', '.wav'],
  ['text/css', '.css'],
  ['text/javascript', '.js'],
  ['application/javascript', '.js'],
  ['application/pdf', '.pdf'],
  ['font/woff2', '.woff2'],
]);

const KNOWN_EXT = /^(.*?)(\.(?:css|mjs?|json|svg|png|jpe?g|webp|gif|ogg|mp3|wav|woff2?|pdf|html))$/i;

function localName(url, contentType) {
  const hash = crypto.createHash('sha1').update(url).digest('hex').slice(0, 8);

  let base = 'asset';
  try {
    // Decode first: the image prompt arrives percent-encoded, and `%20` would otherwise
    // survive as the literal characters "-20" in the file name.
    base = decodeURIComponent(path.basename(new URL(url).pathname)) || 'asset';
  } catch {
    base = path.basename(url);
  }

  const cleaned = base.replace(/[^A-Za-z0-9._-]+/g, '-').replace(/-+/g, '-').replace(/^[-.]+/, '');
  const known = KNOWN_EXT.exec(cleaned);
  const stem = (known ? known[1] : cleaned).slice(0, 60).replace(/[-.]+$/, '') || 'asset';
  // The extension goes last, after the hash, so the static server can set the right
  // content type: `beep_short-8d63a49e.ogg`, not `beep_short.ogg-8d63a49e`.
  const ext = (
    known ? known[2] : EXTENSION_FOR.get((contentType ?? '').split(';')[0].trim().toLowerCase()) ?? ''
  ).toLowerCase();
  return `${stem}-${hash}${ext}`;
}

const manifest = {};
const unreachable = [];

for (const url of [...urls].sort()) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) {
    console.error(`  ! ${url} -> HTTP ${res.status}`);
    unreachable.push({ url, status: res.status });
    continue;
  }
  const body = Buffer.from(await res.arrayBuffer());
  if (body.length < 200) {
    console.error(`  ! ${url} -> suspiciously small (${body.length} bytes)`);
    unreachable.push({ url, status: 0 });
    continue;
  }
  const name = localName(url, res.headers.get('content-type'));
  fs.writeFileSync(path.join(OUT_DIR, name), body);
  manifest[url] = `/remote/${name}`;
  console.log(
    `  ${name} (${(body.length / 1024).toFixed(1)} KB, ${res.headers.get('content-type') ?? '?'})  <- ${url.slice(0, 60)}`
  );
}

/* --------------------------------------------------- unreachable references */

/**
 * A subtle halftone pattern, used where an AI image endpoint is named but unreachable.
 *
 * "To Be A" painted its background from image.pollinations.ai, which answers 503. The point of
 * the reference is a faint dotted texture, so a tiling SVG gives the same impression from this
 * origin — and, unlike the original, it actually renders.
 */
function writeHalftone() {
  const name = 'fallback-halftone.svg';
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">',
    '<rect width="64" height="64" fill="#eef2f7"/>',
    '<g fill="#c3cfdf">',
    '<circle cx="16" cy="16" r="3"/><circle cx="48" cy="16" r="3"/>',
    '<circle cx="32" cy="32" r="3"/>',
    '<circle cx="16" cy="48" r="3"/><circle cx="48" cy="48" r="3"/>',
    '</g>',
    '</svg>',
  ].join('');
  fs.writeFileSync(path.join(OUT_DIR, name), svg);
  return `/remote/${name}`;
}

for (const { url, status } of unreachable) {
  if (/\.(ogg|mp3|wav)$/.test(url)) {
    // Google retired these two files, so those sound effects never played. Point them at a
    // sound that is actually available instead of leaving a dead URL in the bundle.
    const audio = Object.entries(manifest).find(([source]) => /\.(ogg|mp3|wav)$/.test(source));
    if (audio) {
      manifest[url] = audio[1];
      console.log(`  ${url} (HTTP ${status}) -> ${audio[1]} (audio fallback)`);
      continue;
    }
  }
  if (url.includes('image.pollinations.ai')) {
    manifest[url] = writeHalftone();
    console.log(`  ${url.slice(0, 60)}… (HTTP ${status}) -> halftone fallback`);
    continue;
  }
  console.error(`! ${url} could not be vendored and has no fallback`);
  process.exit(1);
}

/* --------------------------------------------- remote URLs inside a downloaded file */

/**
 * A vendored script can itself reach for a third party, and doing it in a string defeats every
 * check that looks at the page.
 *
 * `html2pdf.bundle.min.js` does exactly this: when it builds the document it prints, it writes
 * `<script src="'+(options.pdfObjectUrl || "https://cdnjs.cloudflare.com/.../pdfobject.min.js")+">`
 * — a URL assembled by concatenation, so it never appears as a clean `src="https://…"` in any
 * bundle, and no URL rewrite that matches whole strings ever sees it as a URL. Since we already
 * vendored that exact file, a manifest key appearing inside a downloaded text file means the
 * reader's browser will still ask cdnjs for it.
 *
 * So: every remote address we have a local copy of is replaced inside the copies too.
 */
/** Only files that can carry a URL. Audio and images are binary and cannot name a host. */
const TEXTUAL = /\.(js|mjs|css|html|svg|json)$/i;

function rewriteInsideDownloads() {
  // Longest first, so `…?plugins=typography` wins over its bare prefix.
  const entries = Object.entries(manifest).sort((a, b) => b[0].length - a[0].length);
  const replaced = new Map();

  for (const name of fs.readdirSync(OUT_DIR)) {
    if (!TEXTUAL.test(name)) continue;
    const file = path.join(OUT_DIR, name);
    const before = fs.readFileSync(file, 'utf8');
    let after = before;
    for (const [remote, local] of entries) {
      if (!after.includes(remote)) continue;
      const count = after.split(remote).length - 1;
      after = after.split(remote).join(local);
      replaced.set(`${name}: ${remote.slice(0, 70)}`, count);
    }
    if (after !== before) fs.writeFileSync(file, after);
  }

  return replaced;
}

fs.writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`\nWrote ${Object.keys(manifest).length} mapping(s) across public/remote/`);

const insideDownloads = rewriteInsideDownloads();
for (const [where, count] of insideDownloads) {
  console.log(`  rewritten in ${where} (x${count})`);
}
if (insideDownloads.size) {
  console.log(`  ${insideDownloads.size} remote URL(s) inside the vendored files pointed at the local copies`);
}
console.log('Manifest: data/remote-assets.json');
