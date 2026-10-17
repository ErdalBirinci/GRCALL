/**
 * The diagnostic log is the only trace of a failure on a reader's machine, and the backup is
 * the only way it can travel. The import used to drop the log entirely; this covers the merge
 * that now applies it: validation, de-duplication and the same 50-record ceiling.
 *
 * The module talks to `window.localStorage`, so the test installs a small map-backed stand-in
 * before importing the real TypeScript through esbuild — no re-implementation.
 *
 *   npm test
 */
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it, before, beforeEach } from 'node:test';
import esbuild from 'esbuild';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const store = new Map();
const fakeLocalStorage = {
  getItem: (key) => (store.has(key) ? store.get(key) : null),
  setItem: (key, value) => store.set(key, String(value)),
  removeItem: (key) => store.delete(key),
  key: (index) => [...store.keys()][index] ?? null,
  get length() {
    return store.size;
  },
};

/** @type {typeof import('../src/lib/diagnostics.ts')} */
let diagnostics;

before(async () => {
  globalThis.window = { localStorage: fakeLocalStorage };
  const bundled = await esbuild.build({
    entryPoints: [path.join(ROOT, 'src/lib/diagnostics.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    logLevel: 'silent',
  });
  diagnostics = await import(
    `data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`
  );
});

beforeEach(() => store.clear());

const record = (over = {}) => ({
  at: '2026-01-01T00:00:00.000Z',
  message: 'boom',
  source: 'window',
  ...over,
});

describe('diagnostics: merging an imported log', () => {
  it('adds new entries and reports how many', () => {
    assert.equal(diagnostics.mergeErrors([record(), record({ message: 'other' })]), 2);
    assert.equal(diagnostics.readErrors().length, 2);
  });

  it('does not duplicate an entry already on this device', () => {
    diagnostics.mergeErrors([record()]);
    assert.equal(diagnostics.mergeErrors([record()]), 0);
    assert.equal(diagnostics.readErrors().length, 1);
  });

  it('drops malformed entries and clips oversized ones', () => {
    const added = diagnostics.mergeErrors([
      { at: 1, message: 'bad', source: 'window' },
      'not a record',
      record({ message: 'x'.repeat(400), source: 'y'.repeat(200) }),
    ]);
    assert.equal(added, 1);
    const [entry] = diagnostics.readErrors();
    assert.equal(entry.message.length, 300);
    assert.equal(entry.source.length, 120);
  });

  it('keeps at most the newest 50 records', () => {
    const many = Array.from({ length: 70 }, (_, i) => record({ message: `e${i}` }));
    diagnostics.mergeErrors(many);
    const kept = diagnostics.readErrors();
    assert.equal(kept.length, 50);
    assert.equal(kept.at(-1).message, 'e69');
  });
});
