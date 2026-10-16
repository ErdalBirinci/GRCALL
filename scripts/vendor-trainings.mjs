#!/usr/bin/env node
/**
 * Vendor the source of every GRCHUB-NATION training repository into ./trainings/<slug>/.
 *
 * GRCALL is a single system that hosts the GRCHub landing page plus every training
 * simulation published under the GRCHUB-NATION organization. This script is the
 * reproducible way to (re)populate `trainings/` from the upstream repositories.
 *
 *   node scripts/vendor-trainings.mjs            # vendor every training
 *   node scripts/vendor-trainings.mjs --force    # re-copy even if already present
 *
 * Only build-relevant files are copied. Package manifests and lockfiles are dropped
 * on purpose: GRCALL builds every training from a single hoisted dependency tree
 * declared in the root package.json (see docs/ARCHITECTURE.md).
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORG = 'GRCHUB-NATION';
const SRC_CACHE = path.join(ROOT, '.cache', 'upstream');
const OUT = path.join(ROOT, 'trainings');
const FORCE = process.argv.includes('--force');

/** Repositories that are not trainings: the landing page becomes the shell itself. */
const NOT_A_TRAINING = new Set(['GRCHub-Landing-Page', 'grchub-monorepo']);

const DROP_FILES = new Set([
  'package.json',
  'package-lock.json',
  'bun.lock',
  'bun.lockb',
  'yarn.lock',
  'pnpm-lock.yaml',
  'pnpm-workspace.yaml',
  'metadata.json',
  '.env.example',
  '.gitignore',
  'README.md',
]);

/** Dev-time scratch files committed by mistake upstream (fix_*.py, patch*.cjs, ...). */
const JUNK = /^(fix_|patch_?|list-models|add_tags|undo-|update-|remove-|extract|output\.|patch\.|replace_|fix-app|fix_advanced)/i;

const GH = resolveGh();

/** Locate the GitHub CLI; it is not always on PATH inside the build sandbox. */
function resolveGh() {
  const candidates = [
    process.env.GH_BIN,
    'gh',
    'C:\\Tools\\gh.exe',
    '/c/Tools/gh.exe',
    '/usr/bin/gh',
    '/usr/local/bin/gh',
  ].filter(Boolean);
  for (const c of candidates) {
    try {
      execFileSync(c, ['--version'], { stdio: 'ignore' });
      return c;
    } catch {
      /* try next */
    }
  }
  throw new Error('GitHub CLI (gh) not found. Install it or set GH_BIN.');
}

function gh(args, opts = {}) {
  return execFileSync(GH, args, { encoding: 'utf8', maxBuffer: 1 << 30, ...opts });
}

function listRepos() {
  const raw = gh([
    'repo', 'list', ORG, '--limit', '500', '--json', 'name,isArchived,defaultBranchRef',
  ]);
  return JSON.parse(raw)
    .filter((r) => !r.isArchived && !NOT_A_TRAINING.has(r.name))
    .map((r) => ({ name: r.name, branch: r.defaultBranchRef?.name ?? 'main' }));
}

function fetchUpstream(name, branch) {
  const dest = path.join(SRC_CACHE, name);
  if (fs.existsSync(dest)) return dest;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const tmp = `${dest}.tmp`;
  fs.rmSync(tmp, { recursive: true, force: true });
  fs.mkdirSync(tmp, { recursive: true });
  // A tarball download avoids the sandboxed-git object-size ceiling and needs no history.
  const buf = execFileSync(GH, ['api', `repos/${ORG}/${name}/tarball/${branch}`], {
    maxBuffer: 1 << 30,
  });
  const tar = path.join(SRC_CACHE, `${name}.tar.gz`);
  fs.writeFileSync(tar, buf);
  execFileSync('tar', ['xzf', tar, '-C', tmp, '--strip-components=1']);
  fs.rmSync(tar, { force: true });
  fs.renameSync(tmp, dest);
  return dest;
}

function copyTree(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === 'dist') continue;
    if (isDropped(entry.name)) continue;
    const src = path.join(from, entry.name);
    const dst = path.join(to, entry.name);
    if (entry.isDirectory()) copyTree(src, dst);
    else fs.copyFileSync(src, dst);
  }
}

const isDropped = (name) => DROP_FILES.has(name) || JUNK.test(name);

function main() {
  fs.mkdirSync(OUT, { recursive: true });
  let done = 0;
  for (const { name, branch } of listRepos()) {
    const target = path.join(OUT, name);
    if (fs.existsSync(target) && !FORCE) {
      console.log(`= ${name} (already vendored)`);
      continue;
    }
    process.stdout.write(`> ${name} ... `);
    const src = fetchUpstream(name, branch);
    fs.rmSync(target, { recursive: true, force: true });
    copyTree(src, target);
    console.log('ok');
    done += 1;
  }
  console.log(`\nVendored ${done} training(s) into ${path.relative(ROOT, OUT)}/`);
}

main();
