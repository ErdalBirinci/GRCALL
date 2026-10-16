#!/usr/bin/env node
/**
 * Vendor the dicebear avatars the trainings use into `public/avatars/`.
 *
 * Eight trainings render speaker avatars from `api.dicebear.com`, so a training room with no
 * network showed broken images and every reader's request went to a third party. This
 * downloads each avatar once and the build rewrites the URLs to the local copies — the
 * artwork is preserved exactly, only its origin changes.
 *
 * Seeds are resolved from two shapes found in the sources:
 *   - a literal URL      `.../micah/svg?seed=Sarah&backgroundColor=...`
 *   - a template literal `.../avataaars/svg?seed=${seed}&...` whose expression is a plain
 *     identifier, where the seeds come from a finite map such as
 *     `const roleSeeds: Record<Role, string> = { Tech: "dave_tech", ... }` parsed from the
 *     same file. A template whose expression is anything else ("To Be A" seeds its avatar
 *     with the reader's own name) cannot be enumerated: the build points those at an inline
 *     generator instead, so this script leaves them alone rather than inventing a file.
 *
 *   node scripts/vendor-avatars.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TRAININGS = path.join(ROOT, 'trainings');
const OUT_DIR = path.join(ROOT, 'public', 'avatars');
const UA = 'Mozilla/5.0 (compatible; GRCALL-avatar-vendor/1.0)';

const SOURCE = /\.(tsx?|jsx?|html)$/;
/** `.../7.x/micah/svg?seed=${seed}&backgroundColor=...` */
const TEMPLATE_URL = /https:\/\/api\.dicebear\.com\/[0-9.]+x\/([a-z-]+)\/svg\?seed=\$\{([^}]+)\}/g;
/**
 * `.../7.x/micah/svg?seed=Sarah&backgroundColor=...`
 *
 * `$`, `{` and `}` are excluded from the seed so that a template expression can never be
 * mistaken for a literal name. Matching `${seed}` here used to write a file literally called
 * `${seed}.svg`, which no reader could ever request.
 */
const STATIC_URL = /https:\/\/api\.dicebear\.com\/[0-9.]+x\/([a-z-]+)\/svg\?seed=([^&"'`\s${}]+)/g;
/** Mirrors the build's rule: only a bare identifier can be resolved against a seed map. */
const SIMPLE_IDENTIFIER = /^[A-Za-z_$][\w$]*$/;
/** `const roleSeeds = { Tech: "dave_tech", ... }` */
const SEED_MAP = /const\s+\w*[Ss]eeds\w*\s*(?::[^=]*)?=\s*\{([^}]*)\}/g;

const files = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (SOURCE.test(entry.name)) files.push(p);
  }
};
walk(TRAININGS);

/** style -> Set(seed) */
const targets = new Map();
const add = (style, seed) => {
  if (!targets.has(style)) targets.set(style, new Set());
  targets.get(style).add(seed);
};

let templateCount = 0;
let staticCount = 0;
/** Counted while scanning as well as while downloading, so the exit code covers both. */
let failed = 0;

for (const file of files.sort()) {
  const code = fs.readFileSync(file, 'utf8');
  const hasTemplate = TEMPLATE_URL.test(code);
  const hasStatic = STATIC_URL.test(code);
  TEMPLATE_URL.lastIndex = 0;
  STATIC_URL.lastIndex = 0;
  if (!hasTemplate && !hasStatic) continue;

  if (hasTemplate) {
    // The seed expression is a variable; resolve it from the seed map declared in this file.
    const seeds = new Set();
    for (const block of code.matchAll(SEED_MAP)) {
      for (const pair of block[1].matchAll(/["']([^"']+)["']/g)) seeds.add(pair[1]);
    }

    for (const match of code.matchAll(TEMPLATE_URL)) {
      const [style, expression] = [match[1], match[2].trim()];
      // A non-identifier expression is generated inline at runtime; nothing to download.
      if (!SIMPLE_IDENTIFIER.test(expression)) {
        console.log(
          `  generated ${path.relative(ROOT, file)} -> style "${style}" (seed is not a plain identifier)`
        );
        continue;
      }
      if (seeds.size === 0) {
        console.error(
          `  ! ${path.relative(ROOT, file)} -> style "${style}" interpolates "${expression}" but no seed map was found`
        );
        failed += 1;
        continue;
      }
      for (const seed of seeds) add(style, seed);
      templateCount += 1;
      console.log(
        `  template  ${path.relative(ROOT, file)} -> ${seeds.size} seed(s) for style "${style}"`
      );
    }
  }

  for (const match of code.matchAll(STATIC_URL)) {
    add(match[1], match[2]);
    staticCount += 1;
  }
}

const styles = [...targets.keys()].sort();
if (!styles.length) {
  console.error('No dicebear references found — nothing to vendor.');
  process.exit(1);
}

const total = styles.reduce((sum, style) => sum + targets.get(style).size, 0);
console.log(
  `\nFound ${staticCount} literal + ${templateCount} templated reference(s): ` +
    `${total} avatar(s) across ${styles.length} style(s)`
);

/* --------------------------------------------------------------- download */

const manifest = [];

for (const style of styles) {
  const dir = path.join(OUT_DIR, style);
  fs.mkdirSync(dir, { recursive: true });

  for (const seed of [...targets.get(style)].sort()) {
    const url = `https://api.dicebear.com/9.x/${style}/svg?seed=${encodeURIComponent(seed)}`;
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) {
      console.error(`  ! ${style}/${seed} -> HTTP ${res.status}`);
      failed += 1;
      continue;
    }
    const svg = await res.text();
    if (!svg.trimStart().startsWith('<svg')) {
      console.error(`  ! ${style}/${seed} -> response was not an SVG`);
      failed += 1;
      continue;
    }
    fs.writeFileSync(path.join(dir, `${seed}.svg`), svg);
    manifest.push(`${style}/${seed}`);
  }
  console.log(`  ${style}: ${targets.get(style).size} avatar(s)`);
}

// No README is written into public/: everything under public/ is shipped to the site, and a
// stray markdown file would be served as an asset. This script's header comment and
// docs/ARCHITECTURE.md carry the explanation instead.
console.log(`\nWrote ${manifest.length} avatar(s) to public/avatars/${failed ? ` (${failed} failed)` : ''}`);
if (failed) process.exit(1);
