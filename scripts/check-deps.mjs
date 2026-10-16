#!/usr/bin/env node
/**
 * Verify that every external module specifier used anywhere under trainings/ (and the
 * shell) is satisfied by the root dependency tree.
 *
 * GRCALL builds 93 independent applications from one hoisted node_modules, so a missing
 * package only surfaces when that particular training is compiled. This script finds all
 * of them up front, including side-effect imports (`import 'jspdf-autotable'`) and
 * dynamic `import()` calls, which are easy to overlook.
 *
 *   node scripts/check-deps.mjs           # report missing packages (exit 1 if any)
 *   node scripts/check-deps.mjs --list    # also print the full specifier inventory
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const LIST = process.argv.includes('--list');

const CODE_EXT = new Set(['.ts', '.tsx', '.js', '.jsx', '.mts', '.cts', '.mjs', '.cjs', '.css', '.html']);
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'public', '.cache']);

/** Node built-ins and bundler-internal specifiers that need no dependency entry. */
const BUILTINS = new Set(['fs', 'path', 'url', 'crypto', 'os', 'child_process', 'util', 'stream', 'events', 'assert', 'buffer', 'process', 'module', 'http', 'https', 'zlib', 'net', 'tty', 'worker_threads', 'node:fs', 'node:path', 'vite/client']);

/** `@/...` and `~/...` are project-local aliases, not packages. */
const isLocalAlias = (s) => s.startsWith('@/') || s === '@' || s.startsWith('~/');

function packageName(spec) {
  if (spec.startsWith('@')) return spec.split('/').slice(0, 2).join('/');
  return spec.split('/')[0];
}

const SPECIFIER_RE = new RegExp(
  [
    String.raw`(?:^|[^\w$.])import\s+[\s\S]{0,400}?from\s*['"]([^'"]+)['"]`,
    // Side-effect imports must start a statement, otherwise prose containing the word
    // "import" followed by a quote is mistaken for an import.
    String.raw`^[ \t]*import\s+['"]([^'"]+)['"]`,
    String.raw`(?:^|[^\w$.])import\s*\(\s*['"]([^'"]+)['"]\s*\)`,
    String.raw`(?:^|[^\w$.])export\s+[\s\S]{0,400}?from\s*['"]([^'"]+)['"]`,
    String.raw`require\s*\(\s*['"]([^'"]+)['"]\s*\)`,
    String.raw`@import\s+(?:url\(\s*)?['"]([^'"]+)['"]`,
    String.raw`@plugin\s+['"]([^'"]+)['"]`,
  ].join('|'),
  'gm'
);

/** Strip comments so commented-out imports (common in these AI Studio exports) are ignored. */
function stripComments(text) {
  return text
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/(^|[^:])\/\/[^\n]*/g, '$1 ');
}

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (CODE_EXT.has(path.extname(e.name).toLowerCase())) yield p;
  }
}

const users = new Map();
for (const dir of ['trainings', 'src']) {
  const abs = path.join(ROOT, dir);
  if (!fs.existsSync(abs)) continue;
  for (const file of walk(abs)) {
    const text = stripComments(fs.readFileSync(file, 'utf8'));
    for (const m of text.matchAll(SPECIFIER_RE)) {
      const spec = m[1] ?? m[2] ?? m[3] ?? m[4] ?? m[5] ?? m[6] ?? m[7];
      if (!spec || spec.startsWith('.') || spec.startsWith('/') || spec.startsWith('http')) continue;
      if (isLocalAlias(spec)) continue;
      const name = packageName(spec);
      if (BUILTINS.has(name)) continue;
      if (!users.has(name)) users.set(name, new Set());
      users.get(name).add(path.relative(ROOT, file));
    }
  }
}

const declared = new Set([
  ...Object.keys(JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).dependencies ?? {}),
  ...Object.keys(JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).devDependencies ?? {}),
]);

const missing = [];
const present = [];
for (const [name, files] of [...users].sort()) {
  const resolvable = (() => {
    try {
      require.resolve(`${name}/package.json`, { paths: [ROOT] });
      return true;
    } catch {
      // Packages without an exported package.json still resolve as a module.
      try {
        require.resolve(name, { paths: [ROOT] });
        return true;
      } catch {
        return false;
      }
    }
  })();
  if (resolvable) present.push([name, files.size]);
  else missing.push([name, files.size, [...files].slice(0, 3)]);
}

if (LIST) {
  console.log(`=== RESOLVED SPECIFIERS (${present.length}) ===`);
  for (const [n, c] of present) console.log(`${String(c).padStart(5)}  ${n}${declared.has(n) ? '' : '   (transitive)'}`);
}

if (missing.length) {
  console.log(`\n=== MISSING (${missing.length}) ===`);
  for (const [n, c, files] of missing) console.log(`${String(c).padStart(5)}  ${n}\n         e.g. ${files.join('\n              ')}`);
  console.log('\nAdd the missing packages to package.json and re-run `npm install`.');
  process.exit(1);
}

console.log(`\nAll ${present.length} external specifiers resolve against the root dependency tree.`);
