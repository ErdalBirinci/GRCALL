#!/usr/bin/env node
/**
 * Extract the curated training catalog (categories -> games) that the legacy
 * grchub.eu portal hard-coded inside src/App.tsx, and store it as JSON.
 *
 * The legacy portal is the only place where the trainings were ever grouped,
 * titled and tagged in a human-curated way, so GRCALL reuses it as the seed of
 * its catalog instead of inventing new metadata. See scripts/build-catalog.mjs
 * for how it is joined with the training repositories themselves.
 *
 *   node scripts/extract-upstream-catalog.mjs <path-to-grchub.eu>
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const upstream = process.argv[2] ?? path.join(ROOT, '.cache', 'upstream', 'grchub.eu');
const appFile = path.join(upstream, 'src', 'App.tsx');
const BACKSLASH = String.fromCharCode(92);

const source = fs.readFileSync(appFile, 'utf8');
const marker = source.indexOf('const categories');
if (marker < 0) throw new Error(`categories array not found in ${appFile}`);
// Start from the assignment, not from the `[]` inside the `Category[]` type annotation.
const assign = source.indexOf('=', marker);
const open = source.indexOf('[', assign);
if (assign < 0 || open < 0) throw new Error('categories assignment is not an array literal');

/** Walk the array literal to its matching close bracket, ignoring strings and comments. */
function findClose(text, from) {
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = from; i < text.length; i += 1) {
    const ch = text[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === BACKSLASH) escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      quote = ch;
      continue;
    }
    if (ch === '/' && text[i + 1] === '/') {
      while (i < text.length && text[i] !== '\n') i += 1;
      continue;
    }
    if (ch === '[') depth += 1;
    else if (ch === ']') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  throw new Error('unbalanced array literal');
}

const literal = source.slice(open, findClose(source, open) + 1);
// `Icon: Shield` entries reference React components; drop them so the literal is plain data.
const data = literal
  .replace(/\bas const\b/g, '')
  .replace(/^[ \t]*Icon:[ \t]*[A-Za-z0-9_.]+,[ \t]*$/gm, '');

const categories = Function(`return (${data})`)();
const outFile = path.join(ROOT, 'data', 'upstream-catalog.json');
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, `${JSON.stringify(categories, null, 2)}\n`);

const games = categories.reduce((n, c) => n + c.games.length, 0);
console.log(`Extracted ${categories.length} categories / ${games} curated entries -> ${path.relative(ROOT, outFile)}`);
for (const c of categories) console.log(`  ${String(c.games.length).padStart(3)}  ${c.name}`);
