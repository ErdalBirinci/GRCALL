#!/usr/bin/env node
/**
 * Vendor every Google Font the trainings and the shell use into `public/fonts/`.
 *
 * Why this exists: 30 training documents and the shell linked `fonts.googleapis.com`, so
 * simply opening a training sent the reader's IP address to Google — on a platform whose
 * whole subject is GDPR and compliance — and left the typography broken with no network.
 * Downloading the woff2 files once, at vendoring time, makes the built system fetch no font
 * from a third party.
 *
 * What it does:
 *   1. collects every distinct `fonts.googleapis.com/css2` URL from the vendored trainings
 *      and the shell source;
 *   2. fetches each stylesheet as a modern browser would, so Google returns woff2;
 *   3. downloads every referenced font file into `public/fonts/`, de-duplicated;
 *   4. writes `public/fonts/fonts.css` with local `src: url(...)` rewritten.
 *
 * Output is deterministic: sources are sorted and nothing carries a timestamp, so running
 * this twice on the same inputs produces byte-identical files.
 *
 *   node scripts/vendor-fonts.mjs
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TRAININGS = path.join(ROOT, 'trainings');
const OUT_DIR = path.join(ROOT, 'public', 'fonts');
const CSS_FILE = path.join(OUT_DIR, 'fonts.css');

/** Ask for woff2; Google serves different formats per User-Agent. */
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

const GOOGLE_CSS = /https:\/\/fonts\.googleapis\.com\/css2\?[^"')\s]+/g;

/* --------------------------------------------------------------- sources */

/**
 * Every file that can carry a Google Fonts reference.
 *
 * Trainings reference the fonts from BOTH `index.html` (`<link>`) and their own
 * stylesheets (`@import`) — roughly half use the stylesheet form, and those carry families
 * the documents never mention. Scanning only `index.html` silently missed them, so the whole
 * training tree is walked here.
 */
const FONT_SOURCE = /\.(css|tsx?|jsx?|html)$/;
const sources = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (FONT_SOURCE.test(entry.name)) sources.push(p);
  }
};
walk(TRAININGS);
walk(path.join(ROOT, 'src'));

const sheetUrls = new Set();
for (const file of sources.sort()) {
  for (const match of fs.readFileSync(file, 'utf8').matchAll(GOOGLE_CSS)) {
    sheetUrls.add(match[0].replace(/&amp;/g, '&'));
  }
}

if (!sheetUrls.size) {
  console.error('No fonts.googleapis.com URLs found — nothing to vendor.');
  process.exit(1);
}
console.log(`Found ${sheetUrls.size} distinct Google Fonts stylesheet(s)`);

/* --------------------------------------------------------------- parse */

const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** @type {Map<string, {family:string,style:string,weight:string,subset:string,url:string}>} */
const faces = new Map();

for (const sheetUrl of [...sheetUrls].sort()) {
  const res = await fetch(sheetUrl, { headers: { 'User-Agent': UA } });
  if (!res.ok) {
    console.error(`! ${sheetUrl} -> HTTP ${res.status}`);
    continue;
  }
  const css = await res.text();

  // Each @font-face is preceded by a comment naming its unicode subset: /* latin */
  for (const block of css.matchAll(/\/\*\s*([a-z0-9-]+)\s*\*\/\s*@font-face\s*\{([^}]*)\}/g)) {
    const [, subset, body] = block;
    const family = /font-family:\s*'([^']+)'/.exec(body)?.[1];
    const url = /url\((https:[^)]+?\.woff2?)\)/.exec(body)?.[1];
    if (!family || !url) continue;
    const style = /font-style:\s*([a-z]+)/.exec(body)?.[1] ?? 'normal';
    const weight = /font-weight:\s*([0-9 ]+)/.exec(body)?.[1]?.trim() ?? '400';
    const unicodeRange = /unicode-range:\s*([^;]+)/.exec(body)?.[1]?.trim() ?? '';
    const key = `${family}|${style}|${weight}|${subset}`;
    if (!faces.has(key)) faces.set(key, { family, style, weight, subset, url, unicodeRange });
  }
}

if (!faces.size) {
  console.error('No @font-face blocks parsed — aborting rather than writing an empty stylesheet.');
  process.exit(1);
}

const sortedFaces = [...faces.values()].sort(
  (a, b) =>
    a.family.localeCompare(b.family) ||
    a.style.localeCompare(b.style) ||
    a.weight.localeCompare(b.weight) ||
    a.subset.localeCompare(b.subset)
);

/* --------------------------------------------------------------- download */

fs.mkdirSync(OUT_DIR, { recursive: true });

/** Stable file name: readable, and unique per family/style/weight/subset. */
const fileName = (face) =>
  `${slug(face.family)}-${face.style}-${face.weight.replace(/\s+/g, '_')}-${face.subset}.woff2`;

const download = async (face, index) => {
  const name = fileName(face);
  const target = path.join(OUT_DIR, name);
  const res = await fetch(face.url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`${face.family} ${face.weight} -> HTTP ${res.status}`);
  const bytes = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(target, bytes);
  if (index % 25 === 0) console.log(`  ${index}/${sortedFaces.length} …`);
  return { ...face, name, bytes: bytes.length };
};

console.log(`Downloading ${sortedFaces.length} font file(s) into public/fonts/`);
const downloaded = [];
const CONCURRENCY = 8;
for (let i = 0; i < sortedFaces.length; i += CONCURRENCY) {
  const batch = sortedFaces.slice(i, i + CONCURRENCY);
  downloaded.push(...(await Promise.all(batch.map((f, j) => download(f, i + j)))));
}

/* --------------------------------------------------------------- emit */

const rules = downloaded.map((face) =>
  [
    '@font-face {',
    `  font-family: '${face.family.replace(/'/g, "\\'")}';`,
    `  font-style: ${face.style};`,
    `  font-weight: ${face.weight};`,
    '  font-display: swap;',
    `  src: url('/fonts/${face.name}') format('woff2');`,
    face.unicodeRange ? `  unicode-range: ${face.unicodeRange};` : null,
    '}',
  ]
    .filter(Boolean)
    .join('\n')
);

const banner = `/*\n * AUTO-GENERATED by scripts/vendor-fonts.mjs — do not edit by hand.\n *\n * ${downloaded.length} self-hosted font file(s) covering ${new Set(downloaded.map((f) => f.family)).size} families.\n * Regenerate with: npm run vendor:fonts\n *\n * These faces exist so the system loads no font from a third-party CDN at runtime: the\n * only font request it ever makes is to its own origin. Licences: the upstream families\n * are SIL OFL / Apache 2.0.\n */\n\n`;

fs.writeFileSync(CSS_FILE, banner + rules.join('\n\n') + '\n');

const totalKb = downloaded.reduce((sum, f) => sum + f.bytes, 0) / 1024;
console.log(
  `\nWrote public/fonts/fonts.css — ${downloaded.length} faces, ` +
    `${[...new Set(downloaded.map((f) => f.family))].sort().join(', ')}`
);
console.log(`Total font payload: ${totalKb.toFixed(0)} KB`);

// A checksum makes accidental re-vendoring visible without needing a timestamp.
const hash = crypto
  .createHash('sha256')
  .update(downloaded.map((f) => `${f.name}:${f.bytes}`).join('\n'))
  .digest('hex')
  .slice(0, 12);
console.log(`Font set fingerprint: ${hash}`);
