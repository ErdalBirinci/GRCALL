/**
 * The backup file is the only copy of a learner's record that survives the browser, so the
 * format has two jobs and the tests check both: it must round-trip what is really in the store,
 * and it must not be a way to write arbitrary data into it.
 *
 * The interesting failures are the quiet ones. A file with an unknown slug should not add a
 * training that does not exist; a file claiming a newer schema should not be read as if it were
 * this one; a malformed field should reject the whole import rather than apply half of it; and
 * an import must never remove something the reader had. The evaluator is TypeScript, so the
 * test bundles it with esbuild and exercises the real module.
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

/** @type {typeof import('../src/lib/progressBackup.ts')} */
let backup;

before(async () => {
  const bundled = await esbuild.build({
    entryPoints: [path.join(ROOT, 'src/lib/progressBackup.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    logLevel: 'silent',
  });
  backup = await import(
    `data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`
  );
});

const KNOWN = new Set(['Alpha', 'Beta', 'Gamma']);
const known = (slug) => KNOWN.has(slug);

const libraryState = (over = {}) => ({
  visited: ['Alpha'],
  completed: ['Alpha'],
  completedBy: { Alpha: 'self' },
  completedAt: { Alpha: 2000 },
  favorites: ['Beta'],
  lastOpened: { Alpha: 1000 },
  ...over,
});

const envelope = (library, over = {}) =>
  JSON.stringify({ format: 'grcall-progress', version: 2, exportedAt: '2026-01-01T00:00:00.000Z', library, ...over });

describe('progress backup: the file it writes', () => {
  it('round-trips every field the store holds', () => {
    const state = libraryState();
    const parsed = backup.parseBackup(backup.serializeBackup(state), known);
    assert.equal(parsed.ok, true);
    assert.deepEqual(parsed.library, state);
    assert.deepEqual(parsed.counts, {
      opened: 1,
      completed: 1,
      favourites: 1,
      notes: 0,
      sessions: 0,
      sessionsSkipped: 0,
    });
  });

  it('stamps the format and version and ends with a newline', () => {
    const text = backup.serializeBackup(libraryState(), {}, '2026-02-02T00:00:00.000Z');
    assert.ok(text.endsWith('\n'));
    const raw = JSON.parse(text);
    assert.equal(raw.format, 'grcall-progress');
    assert.equal(raw.version, 2);
    assert.equal(raw.exportedAt, '2026-02-02T00:00:00.000Z');
  });

  it('reads a version 1 file written before sessions existed', () => {
    const parsed = backup.parseBackup(
      envelope(libraryState(), { version: 1 }),
      known
    );
    assert.equal(parsed.ok, true);
    assert.deepEqual(parsed.sessions, {});
  });

  it('carries the trainings’ sessions and the local error log', () => {
    const text = backup.serializeBackup(libraryState(), {
      sessions: { doraGameState: '{"phase":2}' },
      diagnostics: [{ at: '2026-01-01T00:00:00.000Z', message: 'boom', source: 'window' }],
    });
    const raw = JSON.parse(text);
    assert.deepEqual(raw.sessions, { doraGameState: '{"phase":2}' });
    assert.equal(raw.diagnostics.length, 1);

    const parsed = backup.parseBackup(text, known);
    assert.equal(parsed.ok, true);
    assert.deepEqual(parsed.sessions, { doraGameState: '{"phase":2}' });
    assert.equal(parsed.counts.sessions, 1);
    // The export has always carried the log; the import used to throw it away.
    assert.equal(parsed.diagnostics.length, 1);
    assert.equal(parsed.diagnostics[0].message, 'boom');
  });

  it('carries notes and the weekly goal, and drops a note for an unknown slug', () => {
    const text = backup.serializeBackup(libraryState(), {
      notes: {
        Alpha: { text: 'revisit clause 8', updatedAt: 3000 },
        Unknown: { text: 'not in this build', updatedAt: 4000 },
      },
      goal: { weekly: 7 },
    });
    const parsed = backup.parseBackup(text, known);
    assert.equal(parsed.ok, true);
    assert.deepEqual(Object.keys(parsed.notes), ['Alpha']);
    assert.equal(parsed.notes.Alpha.text, 'revisit clause 8');
    assert.equal(parsed.counts.notes, 1);
    assert.equal(parsed.goalWeekly, 7);
  });

  it('validates the imported error log instead of trusting it', () => {
    const parsed = backup.parseBackup(
      envelope(libraryState(), {
        diagnostics: [
          { at: '2026-01-01T00:00:00.000Z', message: 'ok', source: 'window' },
          { at: '2026-01-01T00:00:00.000Z', message: 42, source: 'window' },
          'not a record',
          { at: '2026-01-01T00:00:00.000Z', message: 'x'.repeat(400), source: 'window' },
        ],
      }),
      known
    );
    assert.equal(parsed.ok, true);
    assert.equal(parsed.diagnostics.length, 2);
    assert.equal(parsed.diagnostics[1].message.length, 300);
  });

  it('caps the number of session keys a file can carry', () => {
    const sessions = {};
    for (let i = 0; i <= 400; i += 1) sessions[`session_${i}`] = 'x';
    const parsed = backup.parseBackup(envelope(libraryState(), { sessions }), known);
    assert.equal(parsed.ok, true);
    assert.equal(parsed.counts.sessions, 400);
    assert.ok(parsed.counts.sessionsSkipped >= 1, 'the entry past the cap was not counted');
  });

  it('keeps provenance for a completion a simulation reported', () => {
    const parsed = backup.parseBackup(
      backup.serializeBackup(libraryState({ completedBy: { Alpha: 'simulation' } })),
      known
    );
    assert.equal(parsed.ok, true);
    assert.equal(parsed.library.completedBy.Alpha, 'simulation');
  });
});

describe('progress backup: what it refuses', () => {
  const cases = [
    ['an empty file', '   '],
    ['a non-JSON file', 'not json at all'],
    ['a JSON array', '[]'],
    ['another tool’s JSON', envelope(libraryState(), { format: 'something-else' })],
    ['a newer schema', envelope(libraryState(), { version: 3 })],
    ['a missing library', JSON.stringify({ format: 'grcall-progress', version: 1 })],
    ['a non-array list', envelope({ ...libraryState(), visited: 'Alpha' })],
    ['a non-string entry', envelope({ ...libraryState(), completed: [1] })],
    ['a malformed timestamp map', envelope({ ...libraryState(), lastOpened: 'recently' })],
  ];

  for (const [label, text] of cases) {
    it(`rejects ${label}`, () => {
      const parsed = backup.parseBackup(text, known);
      assert.equal(parsed.ok, false, `${label} was accepted`);
      assert.equal(typeof parsed.error, 'string');
      assert.ok(parsed.error.length > 0);
    });
  }

  it('refuses a file bigger than the limit before looking at its contents', () => {
    const parsed = backup.parseBackup('x'.repeat(backup.MAX_BACKUP_BYTES + 1), known);
    assert.equal(parsed.ok, false);
    assert.match(parsed.error, /large/i);
  });
});

describe('progress backup: what it accepts', () => {
  it('drops slugs this catalog does not have', () => {
    const parsed = backup.parseBackup(
      envelope({
        visited: ['Alpha', 'Nope', 'Alpha'],
        completed: ['Beta', 'Nope'],
        completedBy: { Beta: 'simulation', Nope: 'self' },
        favorites: ['Gamma', 'Nope'],
        lastOpened: { Alpha: 5, Nope: 9 },
      }),
      known
    );
    assert.equal(parsed.ok, true);
    assert.deepEqual(parsed.library.visited, ['Alpha']);
    assert.deepEqual(parsed.library.completed, ['Beta']);
    assert.deepEqual(parsed.library.favorites, ['Gamma']);
    assert.deepEqual(parsed.library.lastOpened, { Alpha: 5 });
    assert.equal(parsed.library.completedBy.Nope, undefined);
  });

  it('treats an unknown provenance as the reader’s own mark', () => {
    const parsed = backup.parseBackup(
      envelope(libraryState({ completed: ['Alpha'], completedBy: { Alpha: 'imported-from-somewhere' } })),
      known
    );
    assert.equal(parsed.ok, true);
    assert.equal(parsed.library.completedBy.Alpha, 'self');
  });

  it('rejects a file whose trainings are all unknown', () => {
    const parsed = backup.parseBackup(
      envelope(libraryState({ visited: [], completed: ['Unknown-A', 'Unknown-B'], completedBy: {}, favorites: [], lastOpened: {} })),
      known
    );
    assert.equal(parsed.ok, false);
    assert.match(parsed.error, /catalog/i);
  });

  it('accepts an empty record without inventing anything', () => {
    const parsed = backup.parseBackup(
      envelope({ visited: [], completed: [], completedBy: {}, favorites: [], lastOpened: {} }),
      known
    );
    assert.equal(parsed.ok, true);
    assert.deepEqual(parsed.counts, {
      opened: 0,
      completed: 0,
      favourites: 0,
      notes: 0,
      sessions: 0,
      sessionsSkipped: 0,
    });
  });

  it('drops session entries the shell must not write, and counts them', () => {
    const parsed = backup.parseBackup(
      envelope(libraryState(), {
        sessions: {
          doraGameState: '{"phase":2}',
          'grcall:library:v1': '{"completed":[]}',
          'bad key with spaces': 'x',
          numeric: 42,
          huge: 'x'.repeat(256 * 1024 + 1),
        },
      }),
      known
    );
    assert.equal(parsed.ok, true);
    assert.deepEqual(Object.keys(parsed.sessions), ['doraGameState']);
    assert.equal(parsed.counts.sessions, 1);
    assert.equal(parsed.counts.sessionsSkipped, 4);
  });
});

describe('progress backup: importing is additive', () => {
  it('unions the lists and counts only what was new', () => {
    const current = libraryState();
    const incoming = libraryState({
      visited: ['Alpha', 'Gamma'],
      completed: ['Beta'],
      completedBy: { Beta: 'self' },
      favorites: ['Beta'],
      lastOpened: { Gamma: 2000 },
    });

    const { state, added } = backup.mergeLibrary(current, incoming);
    assert.deepEqual(state.visited, ['Alpha', 'Gamma']);
    assert.deepEqual(state.completed, ['Alpha', 'Beta']);
    assert.deepEqual(state.favorites, ['Beta']);
    assert.deepEqual(added, { opened: 1, completed: 1, favourites: 0 });
  });

  it('never removes a completion, favourite or visit already on the device', () => {
    const current = libraryState();
    const { state } = backup.mergeLibrary(current, {
      visited: [],
      completed: [],
      completedBy: {},
      favorites: [],
      lastOpened: {},
    });
    // `completedAt` is normalised onto every completion; a completion the source did not
    // date carries 0 rather than an invented timestamp, and nothing else may change.
    assert.deepEqual({ ...state, completedAt: undefined }, { ...current, completedAt: undefined });
    assert.equal(state.completedAt.Alpha, 2000);
  });

  it('keeps the simulation as the source when either side reported one', () => {
    const current = libraryState({ completed: ['Alpha'], completedBy: { Alpha: 'simulation' } });
    const incoming = libraryState({ completed: ['Alpha'], completedBy: { Alpha: 'self' } });
    assert.equal(backup.mergeLibrary(current, incoming).state.completedBy.Alpha, 'simulation');

    const reversed = backup.mergeLibrary(incoming, current);
    assert.equal(reversed.state.completedBy.Alpha, 'simulation');
  });

  it('keeps the most recent launch time', () => {
    const current = libraryState({ lastOpened: { Alpha: 5000 } });
    const incoming = libraryState({ lastOpened: { Alpha: 1000, Beta: 2000 } });
    assert.deepEqual(backup.mergeLibrary(current, incoming).state.lastOpened, {
      Alpha: 5000,
      Beta: 2000,
    });
  });
});
