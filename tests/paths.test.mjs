/**
 * Learning paths are editorial: a hand-written order through a subset of the catalog.
 *
 * That is exactly why they need a guard. Nothing at runtime notices when a training is renamed
 * or removed upstream — the path would simply lose a step, or show a dead one, and the reader
 * would follow a route that is quietly shorter than advertised. This test reads the real module
 * and the generated catalog, and fails on any step that does not exist.
 *
 *   npm test
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it, before } from 'node:test';
import esbuild from 'esbuild';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** @type {typeof import('../src/data/paths.ts')} */
let pathsModule;

before(async () => {
  const bundled = await esbuild.build({
    entryPoints: [path.join(ROOT, 'src/data/paths.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    logLevel: 'silent',
  });
  pathsModule = await import(
    `data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`
  );
});

const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalog.json'), 'utf8'));
const bySlug = new Map(catalog.map((training) => [training.slug, training]));

describe('learning paths', () => {
  it('has unique ids and at least one path', () => {
    const ids = pathsModule.PATHS.map((path) => path.id);
    assert.ok(ids.length > 0, 'no learning paths are defined');
    assert.equal(new Set(ids).size, ids.length, 'two paths share an id');
  });

  it('names only trainings that exist in this catalog', () => {
    const missing = [];
    for (const path of pathsModule.PATHS) {
      for (const slug of path.slugs) {
        if (!bySlug.has(slug)) missing.push(`${path.id}: ${slug}`);
      }
    }
    assert.deepEqual(missing, [], 'a learning path names a training that is not in the catalog');
  });

  it('names only trainings with a built bundle', () => {
    const unavailable = [];
    for (const path of pathsModule.PATHS) {
      for (const slug of path.slugs) {
        if (!bySlug.get(slug)?.available) unavailable.push(`${path.id}: ${slug}`);
      }
    }
    assert.deepEqual(unavailable, [], 'a learning path names a training that failed to build');
  });

  it('does not repeat a step inside one path', () => {
    for (const path of pathsModule.PATHS) {
      assert.equal(
        new Set(path.slugs).size,
        path.slugs.length,
        `${path.id} lists the same training twice`
      );
      assert.ok(path.slugs.length >= 3, `${path.id} is too short to be a path`);
    }
  });

  it('indexes every path by slug, so the detail dialog can name its paths', () => {
    for (const path of pathsModule.PATHS) {
      for (const slug of path.slugs) {
        assert.ok(
          pathsModule.pathsForSlug(slug).some((candidate) => candidate.id === path.id),
          `${slug} does not resolve back to ${path.id}`
        );
      }
    }
    assert.deepEqual(pathsModule.pathsForSlug('no-such-training'), []);
  });
});
