/**
 * The shell reads several JSON documents it did not write: a restored backup file, a transfer
 * link, the notes and library records in localStorage, and the trainings' own session keys.
 * Every one of them is parsed into plain objects, and a JSON object can name `__proto__` as an
 * own property. Copying such a key by assignment replaces the target's prototype instead of
 * adding an entry, which is the shape of a prototype-pollution bug even when the value is
 * harmless.
 *
 * These tests feed the parsers document text that a hostile or broken writer could produce and
 * assert the two things that matter: the returned maps keep `Object.prototype`, and no key the
 * shell does not recognise becomes an entry. They exercise the real TypeScript modules through
 * esbuild, the same way the backup tests do.
 *
 *   npm test
 */
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it, before, beforeEach } from 'node:test';
import esbuild from 'esbuild';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function bundle(entry) {
  const built = await esbuild.build({
    entryPoints: [path.join(ROOT, entry)],
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    logLevel: 'silent',
  });
  return import(
    `data:text/javascript;base64,${Buffer.from(built.outputFiles[0].text).toString('base64')}`
  );
}

function memoryStorage() {
  const map = new Map();
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
    clear: () => map.clear(),
    key: (index) => [...map.keys()][index] ?? null,
    get length() {
      return map.size;
    },
  };
}

/** An object as JSON.parse builds it: `__proto__` is an own data property, not a prototype. */
const hostile = (text) => JSON.parse(text);

const ownKeys = (value) => Object.keys(value).sort();
const inheritsObjectPrototype = (value) => Object.getPrototypeOf(value) === Object.prototype;
const hasOwn = (value, key) => Object.prototype.hasOwnProperty.call(value, key);

let backup;
let notesModule;
let sessionStore;
let libraryModule;

before(async () => {
  globalThis.window = {
    localStorage: memoryStorage(),
    dispatchEvent: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    location: { href: 'http://127.0.0.1/trainings' },
  };
  [backup, notesModule, sessionStore, libraryModule] = await Promise.all([
    bundle('src/lib/progressBackup.ts'),
    bundle('src/lib/notes.ts'),
    bundle('src/lib/sessionStore.ts'),
    bundle('src/lib/library.ts'),
  ]);
});

beforeEach(() => {
  globalThis.window.localStorage = memoryStorage();
});

const KNOWN = new Set(['Alpha', 'Beta']);
const known = (slug) => KNOWN.has(slug);

const state = () => ({
  visited: ['Alpha'],
  completed: ['Alpha'],
  completedBy: { Alpha: 'self' },
  completedAt: { Alpha: 2_000 },
  favorites: [],
  lastOpened: { Alpha: 1_000 },
});

const file = (library, extras = {}) =>
  JSON.stringify({
    format: 'grcall-progress',
    version: 2,
    exportedAt: '2026-01-01T00:00:00.000Z',
    library,
    ...extras,
  });

describe('a backup file cannot set a prototype', () => {
  it('drops prototype keys from notes, sessions and timestamps', () => {
    const parsed = backup.parseBackup(
      file(
        {
          ...state(),
          lastOpened: hostile('{"__proto__": 1, "Alpha": 1000, "constructor": 5}'),
        },
        {
          notes: hostile('{"__proto__": {"text": "pwn", "updatedAt": 1}, "Alpha": {"text": "ok", "updatedAt": 2}}'),
          sessions: hostile('{"__proto__": "x", "training:a": "1", "prototype": "y"}'),
        }
      ),
      known
    );

    assert.equal(parsed.ok, true);
    assert.ok(inheritsObjectPrototype(parsed.notes), 'the notes map kept Object.prototype');
    assert.ok(inheritsObjectPrototype(parsed.sessions), 'the session map kept Object.prototype');
    assert.ok(inheritsObjectPrototype(parsed.library.lastOpened));
    assert.deepEqual(ownKeys(parsed.notes), ['Alpha']);
    assert.deepEqual(ownKeys(parsed.sessions), ['training:a']);
    assert.deepEqual(ownKeys(parsed.library.lastOpened), ['Alpha']);
    assert.equal(hasOwn(parsed.notes, '__proto__'), false);
    assert.equal(hasOwn(parsed.sessions, '__proto__'), false);
    assert.equal(parsed.counts.notes, 1);
    assert.equal(parsed.counts.sessions, 1);
    // Refused keys are counted, so the interface can say the file was trimmed.
    assert.equal(parsed.counts.sessionsSkipped, 2);
  });

  it('still reports a file with nothing usable as a rejection rather than a partial import', () => {
    const parsed = backup.parseBackup(
      file({ ...state(), visited: ['__proto__'], completed: [], favorites: [] }),
      known
    );
    assert.equal(parsed.ok, false);
  });
});

describe('notes read from storage or a backup cannot set a prototype', () => {
  it('ignores a note filed under __proto__', () => {
    globalThis.window.localStorage.setItem(
      'grcall:notes:v1',
      '{"__proto__": {"text": "pwn", "updatedAt": 1}, "Alpha": {"text": "keep", "updatedAt": 2}}'
    );

    const notes = notesModule.readNotes();
    assert.ok(inheritsObjectPrototype(notes));
    assert.deepEqual(ownKeys(notes), ['Alpha']);
    assert.equal(notesModule.noteFor('__proto__')?.text, undefined);
    assert.equal(notesModule.noteFor('Alpha').text, 'keep');
  });

  it('ignores an imported note filed under __proto__', () => {
    const added = notesModule.importNotes(
      hostile('{"__proto__": {"text": "pwn", "updatedAt": 1}, "Beta": {"text": "keep", "updatedAt": 2}}')
    );
    assert.equal(added, 1);
    const stored = JSON.parse(globalThis.window.localStorage.getItem('grcall:notes:v1'));
    assert.deepEqual(ownKeys(stored), ['Beta']);
    assert.ok(inheritsObjectPrototype(stored));
  });
});

describe('session keys cannot collide with object internals', () => {
  it('collects real training keys and skips prototype names', () => {
    const storage = globalThis.window.localStorage;
    storage.setItem('__proto__', 'x');
    storage.setItem('constructor', 'y');
    storage.setItem('Training-Progress', '1');

    const snapshot = sessionStore.collectSessions();
    assert.ok(inheritsObjectPrototype(snapshot.keys));
    assert.deepEqual(ownKeys(snapshot.keys), ['Training-Progress']);
    assert.equal(snapshot.skipped, 2);
  });

  it('refuses to restore a session map keyed by a prototype name', () => {
    const restored = sessionStore.restoreSessions(
      hostile('{"__proto__": "x", "constructor": "y", "Training-Progress": "1"}')
    );
    assert.equal(restored.written, 1);
    assert.equal(restored.refused, 2);
    assert.equal(globalThis.window.localStorage.getItem('__proto__'), null);
    assert.equal(globalThis.window.localStorage.getItem('Training-Progress'), '1');
  });
});

describe('the library record is read as untrusted data', () => {
  it('drops non-string slugs, duplicate slugs and prototype keys', () => {
    globalThis.window.localStorage.setItem(
      'grcall:library:v1',
      JSON.stringify({
        visited: ['Alpha', 'Alpha', 5, null, '__proto__', '', 'x'.repeat(400)],
        completed: ['Alpha', 'constructor'],
        completedBy: { Alpha: 'simulation', constructor: 'simulation' },
        completedAt: { Alpha: 1_000, constructor: 999 },
        favorites: hostile('{"__proto__": 1}'),
        lastOpened: hostile('{"__proto__": 1, "Alpha": "not-a-number", "Beta": 1234}'),
      })
    );

    const parsed = libraryModule.library.get();
    assert.deepEqual(parsed.visited, ['Alpha']);
    assert.deepEqual(parsed.completed, ['Alpha']);
    assert.deepEqual(parsed.favorites, []);
    assert.ok(inheritsObjectPrototype(parsed.lastOpened));
    assert.deepEqual(ownKeys(parsed.lastOpened), ['Beta']);
    assert.equal(parsed.completedBy.Alpha, 'simulation');
    assert.equal(hasOwn(parsed.completedBy, 'constructor'), false);
    assert.equal(parsed.completedAt.Alpha, 1_000);
  });
});
