/**
 * The hub's local features: notes, the weekly goal, per-training saved answers and the offline
 * copy helper.
 *
 * All four are plain modules over localStorage and fetch, so they are tested without a browser:
 * a small in-memory storage stands in for the browser's. The cases that matter are the quiet
 * ones — a corrupt record must behave like "nothing saved" instead of breaking the hub, clearing
 * one training must never touch another's answers, and an offline save must not cache a
 * training document that answered with an error.
 *
 *   npm test
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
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

/** A minimal Storage, enough for the modules under test. */
function memoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
    clear: () => map.clear(),
    key: (index) => [...map.keys()][index] ?? null,
    get length() {
      return map.size;
    },
    map,
  };
}

let notes;
let goal;
let sessions;
let offline;
let events = 0;

before(async () => {
  // A window just large enough for the modules: storage plus an event target for their change
  // notifications. The modules are imported after this, so nothing captures a missing global.
  globalThis.window = {
    localStorage: memoryStorage(),
    dispatchEvent: () => {
      events += 1;
    },
    addEventListener: () => {},
    removeEventListener: () => {},
  };
  [notes, goal, sessions, offline] = await Promise.all([
    bundle('src/lib/notes.ts'),
    bundle('src/lib/goal.ts'),
    bundle('src/lib/trainingSessions.ts'),
    bundle('src/lib/offline.ts'),
  ]);
});

beforeEach(() => {
  globalThis.window.localStorage = memoryStorage();
  events = 0;
});

describe('notes', () => {
  it('saves, reads and clears one training\u2019s note', () => {
    notes.saveNote('Alpha', '  revisit clause 8  ');
    assert.equal(notes.noteFor('Alpha').text, '  revisit clause 8  ');
    assert.equal(notes.noteFor('Beta'), null);

    notes.clearNote('Alpha');
    assert.equal(notes.noteFor('Alpha'), null);
  });

  it('removes the entry when the text is cleared, rather than storing whitespace', () => {
    notes.saveNote('Alpha', 'text');
    notes.saveNote('Alpha', '   ');
    assert.equal(notes.noteFor('Alpha'), null);
    assert.deepEqual(Object.keys(notes.readNotes()), []);
  });

  it('clips an oversized note instead of refusing it', () => {
    notes.saveNote('Alpha', 'x'.repeat(notes.MAX_NOTE_LENGTH + 500));
    assert.equal(notes.noteFor('Alpha').text.length, notes.MAX_NOTE_LENGTH);
  });

  it('treats corrupt storage as no notes', () => {
    globalThis.window.localStorage.setItem('grcall:notes:v1', '{not json');
    assert.deepEqual(notes.readNotes(), {});
    assert.equal(notes.noteFor('Alpha'), null);
  });

  it('merges imported notes without overwriting local text', () => {
    notes.saveNote('Alpha', 'mine');
    const added = notes.importNotes({
      Alpha: { text: 'theirs', updatedAt: 1 },
      Beta: { text: 'new', updatedAt: 2 },
      '': { text: 'no slug', updatedAt: 3 },
    });
    assert.equal(added, 1);
    assert.equal(notes.noteFor('Alpha').text, 'mine');
    assert.equal(notes.noteFor('Beta').text, 'new');
  });

  it('announces a change so open views can refresh', () => {
    notes.saveNote('Alpha', 'text');
    assert.ok(events > 0, 'saving a note dispatched no change event');
  });
});

describe('weekly goal', () => {
  it('defaults to a sensible target and clamps writes', () => {
    assert.equal(goal.readGoal().weekly, goal.DEFAULT_WEEKLY_GOAL);
    goal.setWeeklyGoal(0);
    assert.equal(goal.readGoal().weekly, 1);
    goal.setWeeklyGoal(999);
    assert.equal(goal.readGoal().weekly, goal.MAX_WEEKLY_GOAL);
    goal.setWeeklyGoal(4.6);
    assert.equal(goal.readGoal().weekly, 5);
  });

  it('survives a corrupt record', () => {
    globalThis.window.localStorage.setItem('grcall:goal:v1', 'not json');
    assert.equal(goal.readGoal().weekly, goal.DEFAULT_WEEKLY_GOAL);
  });

  it('starts the week on local Monday at midnight', () => {
    // A Sunday: the week began six days earlier, not that morning.
    const sunday = new Date(2026, 9, 18, 15, 30);
    const start = new Date(goal.startOfWeek(sunday));
    assert.equal(start.getDay(), 1);
    assert.equal(start.getHours(), 0);
    assert.equal(start.getMinutes(), 0);
    assert.equal(start.getDate(), 12);
  });

  it('records the last export without touching the target', () => {
    goal.setWeeklyGoal(6);
    goal.markExported(1234);
    const state = goal.readGoal();
    assert.equal(state.weekly, 6);
    assert.equal(state.lastExportedAt, 1234);
  });
});

describe('per-training saved sessions', () => {
  const CATALOG = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalog.json'), 'utf8'));
  const withKeys = CATALOG.find((training) => training.sessionKeys.length >= 2);
  const other = CATALOG.find(
    (training) => training.sessionKeys.length > 0 && training.slug !== withKeys.slug
  );

  it('reports only the keys that exist, and clears only those', () => {
    assert.ok(withKeys && other, 'the catalog has too few trainings with literal storage keys');
    const storage = globalThis.window.localStorage;
    for (const key of withKeys.sessionKeys) storage.setItem(key, '{"saved":true}');
    storage.setItem(other.sessionKeys[0], 'other training');

    assert.equal(sessions.savedSessionCount(withKeys.slug), withKeys.sessionKeys.length);
    assert.equal(sessions.hasSavedSession(withKeys.slug), true);

    const removed = sessions.clearSavedSession(withKeys.slug);
    assert.equal(removed, withKeys.sessionKeys.length);
    assert.equal(sessions.savedSessionCount(withKeys.slug), 0);
    // The other training's answers must still be there.
    assert.equal(storage.getItem(other.sessionKeys[0]), 'other training');
  });

  it('reports nothing for a training with no reviewed keys', () => {
    assert.deepEqual(sessions.sessionKeysFor('no-such-training'), []);
    assert.equal(sessions.hasSavedSession('no-such-training'), false);
    assert.equal(sessions.clearSavedSession('no-such-training'), 0);
  });
});

describe('offline copy', () => {
  it('extracts only same-origin assets from a training document', () => {
    const html = `
      <script src="/t/Alpha/assets/app.js"></script>
      <link href="/t/Alpha/assets/app.css" rel="stylesheet">
      <img src="https://cdn.example/remote.png">
      <a href="/t/Alpha/index.html">self</a>
      <a href="/t/Alpha/notes.txt">note</a>`;
    const urls = offline.assetUrls(html, '/t/Alpha/');
    assert.deepEqual(urls.sort(), ['/t/Alpha/assets/app.css', '/t/Alpha/assets/app.js', '/t/Alpha/notes.txt']);
  });

  it('resolves relative references and keeps shared same-origin files', () => {
    const html = `<script src="./assets/app.js"></script>
      <link href="/fonts/fonts.css" rel="stylesheet">
      <a href="/trainings">hub</a>`;
    const urls = offline.assetUrls(html, '/t/Alpha/').sort();
    assert.deepEqual(urls, ['/fonts/fonts.css', '/t/Alpha/assets/app.js']);
  });

  it('finds the files a stylesheet pulls in, ignoring data URIs and other hosts', () => {
    const css = `@font-face{src:url('../fonts/a.woff2')}
      .x{background:url("/images/bg.png")}
      .y{background:url(data:image/png;base64,AAA)}
      .z{background:url(https://cdn.example/c.png)}`;
    assert.deepEqual(offline.cssAssetUrls(css, '/t/Alpha/assets/app.css').sort(), [
      '/images/bg.png',
      '/t/Alpha/fonts/a.woff2',
    ]);
  });

  it('uses the worker\u2019s runtime cache name, so the saved copy is the one it reads', () => {
    const worker = fs.readFileSync(path.join(ROOT, 'public/sw.js'), 'utf8');
    const match = /const RUNTIME_CACHE = `\$\{VERSION\}-runtime`/.exec(worker);
    assert.ok(match, 'the worker no longer derives its runtime cache name from VERSION');
    const version = /const VERSION = '([^']+)'/.exec(worker);
    assert.ok(version, 'the worker has no VERSION constant');
    assert.equal(offline.RUNTIME_CACHE, `${version[1]}-runtime`);
  });
});
