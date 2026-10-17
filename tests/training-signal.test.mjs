/**
 * Guards the one thing the shell now claims to observe rather than assume: a simulation
 * reporting that it was finished.
 *
 * There are two failure modes worth catching here, and they pull in opposite directions.
 *
 *   - **Over-claiming.** A sloppy probe (a score, a chapter counter, a tutorial flag) would
 *     mark trainings complete that nobody finished, and the interface would then present that
 *     as the training's own verdict. The table is therefore checked against the trainings'
 *     sources: the key and the field must appear in the training named, and the evidence line
 *     must exist.
 *   - **Under-reading.** The evaluator has to cope with the shapes the trainings actually
 *     write: JSON objects, a bare `'true'`, numbers and non-empty strings. It must also refuse
 *     to read malformed JSON as completion.
 *
 * The evaluator is TypeScript, so the test bundles it with esbuild (already a Vite
 * dependency) and imports the result — these assertions run against the real module, not a
 * re-implementation of it.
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
const readText = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

const TABLE = JSON.parse(readText('src/data/completion-probes.json'));

/** @type {typeof import('../src/lib/trainingSignal.ts')} */
let signal;

before(async () => {
  const bundled = await esbuild.build({
    entryPoints: [path.join(ROOT, 'src/lib/trainingSignal.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    logLevel: 'silent',
  });
  const source = bundled.outputFiles[0].text;
  signal = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
});

/** A probe with sensible defaults, so each case states only what it is testing. */
const probe = (over = {}) => ({
  slug: 'Test-Training',
  key: 'test_state',
  path: [],
  done: { equals: true },
  evidence: 'test',
  ...over,
});

describe('completion signals: reading what a training wrote', () => {
  const readFrom = (values) => (key) => (key in values ? values[key] : null);

  it('reads a JSON boolean', () => {
    assert.equal(
      signal.evaluateProbe(probe({ path: ['examPassed'] }), readFrom({ test_state: '{"examPassed":true}' })),
      'met'
    );
    assert.equal(
      signal.evaluateProbe(probe({ path: ['examPassed'] }), readFrom({ test_state: '{"examPassed":false}' })),
      'waiting'
    );
  });

  it('reads a bare JSON literal, which several trainings write', () => {
    assert.equal(signal.evaluateProbe(probe(), readFrom({ test_state: 'true' })), 'met');
    assert.equal(signal.evaluateProbe(probe(), readFrom({ test_state: 'false' })), 'waiting');
  });

  it('reads values stored as plain text', () => {
    assert.equal(
      signal.evaluateProbe(probe({ path: ['status'], done: { equals: 'victory' } }), readFrom({ test_state: '{"status":"victory"}' })),
      'met'
    );
    assert.equal(
      signal.evaluateProbe(probe({ path: ['status'], done: { equals: 'victory' } }), readFrom({ test_state: '{"status":"defeat"}' })),
      'waiting'
    );
  });

  it('reads numbers, nested paths and non-empty strings', () => {
    assert.equal(
      signal.evaluateProbe(probe({ path: ['currentPhase'], done: { equals: 6 } }), readFrom({ test_state: '{"currentPhase":6}' })),
      'met'
    );
    assert.equal(
      signal.evaluateProbe(probe({ path: ['currentPhase'], done: { equals: 6 } }), readFrom({ test_state: '{"currentPhase":5}' })),
      'waiting'
    );
    assert.equal(
      signal.evaluateProbe(
        probe({ path: ['run', 'completedAt'], done: { present: true } }),
        readFrom({ test_state: '{"run":{"completedAt":"2026-01-01T00:00:00Z"}}' })
      ),
      'met'
    );
    assert.equal(
      signal.evaluateProbe(probe({ path: ['completedAt'], done: { present: true } }), readFrom({ test_state: '{"completedAt":""}' })),
      'waiting'
    );
  });

  it('never treats a missing key or a malformed value as completion', () => {
    assert.equal(signal.evaluateProbe(probe(), () => null), 'waiting');
    assert.equal(signal.evaluateProbe(probe({ path: ['examPassed'] }), readFrom({})), 'waiting');
    assert.equal(
      signal.evaluateProbe(probe({ path: ['examPassed'] }), readFrom({ test_state: '{"examPassed":' })),
      'unreadable'
    );
    // Well-formed JSON without the field is simply "not finished yet", never completion.
    assert.equal(
      signal.evaluateProbe(probe({ path: ['examPassed'] }), readFrom({ test_state: 'null' })),
      'waiting'
    );
  });

  it('returns the probe only when the training itself is satisfied', () => {
    const entry = TABLE[0];
    const value = 'present' in entry.done ? 'recorded' : entry.done.equals;
    const stored = JSON.stringify(
      entry.path.length
        ? entry.path.reduceRight((inner, step) => ({ [step]: inner }), value)
        : value
    );

    assert.equal(signal.finishedProbe('Test-Training', () => stored), null, 'unknown slugs have no probe');
    assert.equal(signal.finishedProbe(entry.slug, () => null)?.slug, undefined, 'a missing value is not finished');
    assert.equal(signal.finishedProbe(entry.slug, () => stored)?.slug, entry.slug);
  });

  it('ships a non-empty table whose slugs are all known', () => {
    assert.ok(TABLE.length > 0, 'the completion table is empty');

    const catalog = readText('src/data/catalog.ts');
    const slugs = new Set([...catalog.matchAll(/"slug":\s*"([^"]+)"/g)].map((m) => m[1]));
    assert.ok(slugs.size > 0, 'could not read any slug from the catalog');

    for (const entry of TABLE) {
      assert.ok(slugs.has(entry.slug), `${entry.slug} is not in the catalog`);
    }
  });

  it('names the key, the field and the evidence in the training it claims', () => {
    const sources = new Map();
    const allSources = (slug) => {
      if (sources.has(slug)) return sources.get(slug);
      let text = '';
      const walk = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          if (entry.name === 'node_modules' || entry.name === 'dist') continue;
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) walk(full);
          else if (/\.(tsx?|jsx?|mjs)$/.test(entry.name)) text += fs.readFileSync(full, 'utf8') + '\n';
        }
      };
      walk(path.join(ROOT, 'trainings', slug));
      sources.set(slug, text);
      return text;
    };

    const problems = [];
    for (const entry of TABLE) {
      const dir = path.join('trainings', entry.slug);
      if (!fs.existsSync(path.join(ROOT, dir))) {
        problems.push(`${entry.slug}: no such training directory`);
        continue;
      }
      const source = allSources(entry.slug);
      if (!source.includes(entry.key)) problems.push(`${entry.slug}: key "${entry.key}" never appears in its sources`);
      for (const step of entry.path) {
        if (!source.includes(step)) problems.push(`${entry.slug}: field "${step}" never appears in its sources`);
      }
      const evidencePath = entry.evidence.split(':')[0];
      if (!fs.existsSync(path.join(ROOT, evidencePath))) {
        problems.push(`${entry.slug}: evidence file ${evidencePath} does not exist`);
      }
      if (!/:\d+/.test(entry.evidence)) problems.push(`${entry.slug}: evidence has no line number`);
    }

    assert.deepEqual(problems, [], 'a probe points at something that is not there');
  });

  it('keeps one probe per training and a well-formed shape', () => {
    const seen = new Set();
    for (const entry of TABLE) {
      assert.equal(seen.has(entry.slug), false, `${entry.slug} appears twice`);
      seen.add(entry.slug);

      assert.equal(typeof entry.key, 'string');
      assert.ok(entry.key.length > 0, `${entry.slug}: empty key`);
      assert.ok(Array.isArray(entry.path), `${entry.slug}: path must be an array`);
      for (const step of entry.path) assert.equal(typeof step, 'string');

      const done = entry.done ?? {};
      const ok =
        typeof done.equals === 'boolean' ||
        typeof done.equals === 'number' ||
        (typeof done.equals === 'string' && done.equals.length > 0) ||
        done.present === true;
      assert.ok(ok, `${entry.slug}: done must be { equals } or { present: true }`);
    }
  });
});

describe('completion signals: the runner uses them instead of guessing', () => {
  const runner = readText('src/routes/TrainingRunner.tsx');
  const library = readText('src/lib/library.ts');

  it('marks a completion from the simulation, with its source on record', () => {
    assert.match(runner, /finishedProbe\(slug, read\)/, 'the runner never reads a completion signal');
    assert.match(runner, /completeFromSimulation\(slug\)/, 'the runner does not record the source');
    assert.match(library, /completedBy/, 'the store cannot say where a completion came from');
  });

  it('lets the reader undo a reported completion and does not re-apply it', () => {
    assert.match(runner, /declined\.current = true/, 'an undo would be overwritten by the next poll');
    assert.match(runner, /Undo/, 'the reported completion has no undo control');
  });

  it('labels the reported completion rather than presenting it as the reader’s mark', () => {
    assert.match(runner, /Completed · reported/, 'the chip does not distinguish the source');
    assert.match(runner, /reported a finished run/, 'the chrome does not say where the completion came from');
  });
});
