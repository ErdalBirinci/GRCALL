/**
 * The 93 simulations share one origin, and therefore one localStorage namespace.
 *
 * A literal key used by two trainings means the second overwrites the first's save: Katakri-Ops
 * and Katakri-Enigma both wrote `katakri_save` with completely different shapes, so resuming
 * one could resume the other's data. Nothing in the shell can detect that at runtime, because
 * the keys are opaque strings — so the guard belongs in the test suite.
 *
 * Only literal `localStorage.getItem/setItem('key')` calls are compared; dynamically built
 * keys cannot be attributed to a training and are out of scope here.
 *
 *   npm test
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TRAININGS = path.join(ROOT, 'trainings');

function sources(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) sources(full, out);
    else if (/\.(tsx?|jsx?|mjs)$/.test(entry.name)) out.push(full);
  }
  return out;
}

describe('training storage: one namespace, no collisions', () => {
  it('has no literal localStorage key written by more than one training', () => {
    const owners = new Map();
    for (const slug of fs.readdirSync(TRAININGS)) {
      const dir = path.join(TRAININGS, slug);
      if (!fs.statSync(dir).isDirectory()) continue;
      for (const file of sources(dir)) {
        const text = fs.readFileSync(file, 'utf8');
        for (const match of text.matchAll(/localStorage\.(?:getItem|setItem)\(\s*['"`]([^'"`$]{1,120})['"`]/g)) {
          const key = match[1];
          if (!owners.has(key)) owners.set(key, new Set());
          owners.get(key).add(slug);
        }
      }
    }

    const shared = [...owners.entries()]
      .filter(([, slugs]) => slugs.size > 1)
      .map(([key, slugs]) => `${key} is used by ${[...slugs].sort().join(' and ')}`);

    assert.deepEqual(shared, [], 'two trainings write the same storage key');
  });
});
