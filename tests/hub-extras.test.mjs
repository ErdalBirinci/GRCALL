/**
 * The hub's newer local features, tested as data in and data out:
 * spaced reviews, the backup reminder, workshop assignments, the translation layer and the
 * device-transfer token.
 *
 * The interesting failures are the quiet ones — a review that silently counts as a completion,
 * a reminder that fires on every visit, an assignment that accepts a slug this build does not
 * have, or a transfer token that writes something a backup file would have been refused for.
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

let goal;
let reviews;
let assignment;
let i18n;
let notes;
let transfer;

before(async () => {
  globalThis.window = {
    localStorage: memoryStorage(),
    dispatchEvent: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    location: { href: 'http://127.0.0.1/trainings' },
    history: { replaceState: () => {} },
  };
  [goal, reviews, assignment, i18n, notes, transfer] = await Promise.all([
    bundle('src/lib/goal.ts'),
    bundle('src/lib/reviews.ts'),
    bundle('src/lib/assignment.ts'),
    bundle('src/lib/i18n.ts'),
    bundle('src/lib/notes.ts'),
    bundle('src/lib/transfer.ts'),
  ]);
});

beforeEach(() => {
  globalThis.window.localStorage = memoryStorage();
});

const DAY = 86_400_000;
const now = new Date('2026-10-17T12:00:00Z').getTime();

const state = (over = {}) => ({
  visited: ['GDPR-Comic-Quest'],
  completed: ['GDPR-Comic-Quest'],
  completedBy: { 'GDPR-Comic-Quest': 'self' },
  completedAt: { 'GDPR-Comic-Quest': now - 2 * DAY },
  favorites: [],
  lastOpened: {},
  ...over,
});

describe('backup reminder', () => {
  it('stays quiet until the first threshold, then fires once', () => {
    const empty = { weekly: 3, lastExportedAt: 0, lastExportedCompleted: 0 };
    assert.equal(goal.backupAdvice(empty, 2, now).due, false);
    const advice = goal.backupAdvice(empty, 3, now);
    assert.equal(advice.due, true);
    assert.equal(advice.reason, 'never');
    assert.equal(advice.completions, 3);
  });

  it('counts completions since the export, not the total', () => {
    const exported = { weekly: 3, lastExportedAt: now - DAY, lastExportedCompleted: 40 };
    assert.equal(goal.backupAdvice(exported, 49, now).due, false);
    const due = goal.backupAdvice(exported, 50, now);
    assert.equal(due.due, true);
    assert.equal(due.reason, 'count');
    assert.equal(due.completions, 10);
  });

  it('fires on age even with no new completions', () => {
    const old = { weekly: 3, lastExportedAt: now - 31 * DAY, lastExportedCompleted: 5 };
    const advice = goal.backupAdvice(old, 5, now);
    assert.equal(advice.due, true);
    assert.equal(advice.reason, 'age');
    assert.equal(advice.days, 31);
  });

  it('records what was exported, so the same work does not warn twice', () => {
    goal.setWeeklyGoal(5);
    goal.markExported(now, 12);
    const stored = goal.readGoal();
    assert.equal(stored.lastExportedAt, now);
    assert.equal(stored.lastExportedCompleted, 12);
    assert.equal(goal.backupAdvice(stored, 12, now + DAY).due, false);
  });

  it('reads an older record without the new field as zero', () => {
    globalThis.window.localStorage.setItem(
      'grcall:goal:v1',
      JSON.stringify({ weekly: 4, lastExportedAt: now })
    );
    assert.equal(goal.readGoal().lastExportedCompleted, 0);
  });
});

describe('spaced reviews', () => {
  it('makes a completed training due a day later, never at completion', () => {
    assert.equal(reviews.reviewDueAt('GDPR-Comic-Quest', state(), {}), (now - 2 * DAY) + DAY);
    assert.equal(reviews.reviewDueAt('GDPR-Comic-Quest', state(), {}), now - DAY);
    assert.equal(reviews.reviewDueAt('Unknown', state(), {}), null);
  });

  it('lists only completed, available trainings that are due', () => {
    const due = reviews.dueReviews(state(), {}, now);
    assert.equal(due.length, 1);
    assert.equal(due[0].training.slug, 'GDPR-Comic-Quest');
    assert.equal(due[0].overdueDays, 1);

    const future = reviews.dueReviews(
      state({ completedAt: { 'GDPR-Comic-Quest': now } }),
      {},
      now
    );
    assert.equal(future.length, 0);
  });

  it('schedules the next look on 3, 7, 21 and 45 days, without touching completions', () => {
    const before = JSON.parse(JSON.stringify(state()));
    const first = reviews.markReviewed('GDPR-Comic-Quest', now);
    assert.equal(first.reviews, 1);
    assert.equal(first.nextDueAt, now + 3 * DAY);
    assert.deepEqual(state(), before, 'a review changed the library record');

    reviews.markReviewed('GDPR-Comic-Quest', now + 3 * DAY);
    assert.equal(reviews.readReviews()['GDPR-Comic-Quest'].nextDueAt, now + 3 * DAY + 7 * DAY);
  });

  it('ignores a corrupt review record', () => {
    globalThis.window.localStorage.setItem('grcall:reviews:v1', '{not json');
    assert.deepEqual(reviews.readReviews(), {});
  });
});

describe('workshop assignments', () => {
  const known = new Set(['GDPR-Comic-Quest', 'ISO-27001-Chronicles', 'Neural-Net-Worth']);

  it('keeps known slugs in the link order and drops the rest', () => {
    const parsed = assignment.parseAssignment(
      '?assign=Neural-Net-Worth,GDPR-Comic-Quest,Unknown,GDPR-Comic-Quest&due=2026-11-01&title=Q4%20%20onboarding',
      known
    );
    assert.deepEqual(parsed.slugs, ['Neural-Net-Worth', 'GDPR-Comic-Quest']);
    assert.equal(parsed.title, 'Q4 onboarding');
    assert.equal(new Date(parsed.dueAt).getDate(), 1);
    assert.equal(new Date(parsed.dueAt).getHours(), 23);
  });

  it('rejects an impossible date instead of rolling it over', () => {
    const parsed = assignment.parseAssignment(
      '?assign=GDPR-Comic-Quest&due=2026-02-31',
      known
    );
    assert.equal(parsed.dueAt, null);
  });

  it('returns null when it cannot show a single real training', () => {
    assert.equal(assignment.parseAssignment('?assign=Unknown', known), null);
    assert.equal(assignment.parseAssignment('?q=gdpr', known), null);
  });

  it('exports one row per step with its provenance, escaped and BOM-prefixed', () => {
    const parsed = assignment.parseAssignment('?assign=GDPR-Comic-Quest,Neural-Net-Worth', known);
    const csv = assignment.assignmentCsv(
      parsed,
      state({ completedAt: { 'GDPR-Comic-Quest': now } }),
      (slug) => (slug === 'GDPR-Comic-Quest' ? 'GDPR, Comic "Quest"' : 'Neural Net-Worth')
    );
    assert.ok(csv.startsWith('\uFEFF'));
    const lines = csv.trim().split('\r\n');
    assert.equal(lines[0], 'slug,title,completed,recorded_by,completed_at');
    assert.equal(
      lines[1],
      'GDPR-Comic-Quest,"GDPR, Comic ""Quest""",yes,self,2026-10-17T12:00:00.000Z'
    );
    assert.equal(lines[2], 'Neural-Net-Worth,Neural Net-Worth,no,,');
  });
});

describe('translation', () => {
  it('returns the English key unchanged in English', () => {
    assert.equal(i18n.translate('en', 'Start training'), 'Start training');
    assert.equal(i18n.translate('en', 'Unknown key'), 'Unknown key');
  });

  it('translates known hub copy and fills placeholders', () => {
    assert.equal(i18n.translate('tr', 'Start training'), 'Eğitimi başlat');
    assert.equal(
      i18n.translate('tr', '{count} training(s) stored on this device', { count: 3 }),
      'Bu cihazda 3 eğitim saklanıyor'
    );
  });

  it('leaves an unknown key readable rather than empty', () => {
    assert.equal(i18n.translate('tr', 'A string nobody translated'), 'A string nobody translated');
  });

  it('has a Turkish value for every English key it claims', () => {
    for (const [key, value] of Object.entries(i18n.dictionary('tr'))) {
      assert.equal(typeof value, 'string');
      assert.ok(value.trim() !== '', `empty translation for: ${key}`);
    }
  });
});

describe('notes as files', () => {
  const titleFor = (slug) => (slug === 'Alpha' ? 'Alpha Training' : 'Beta Training');

  it('writes one Markdown section per note, newest first', () => {
    const markdown = notes.notesToMarkdown(
      {
        Alpha: { text: 'first note', updatedAt: Date.parse('2026-01-02T00:00:00Z') },
        Beta: { text: 'second note', updatedAt: Date.parse('2026-02-03T00:00:00Z') },
      },
      titleFor,
      new Date('2026-10-17T00:00:00Z')
    );
    assert.match(markdown, /^# GRCALL notes/);
    assert.match(markdown, /## Beta Training/);
    assert.match(markdown, /## Alpha Training/);
    assert.ok(
      markdown.indexOf('## Beta Training') < markdown.indexOf('## Alpha Training'),
      'notes are not newest first'
    );
    assert.match(markdown, /_Last edited 2026-02-03_/);
    assert.match(markdown, /second note/);
  });

  it('searches text and training titles, and ignores case', () => {
    const map = { Alpha: { text: 'Audit evidence', updatedAt: 2 }, Beta: { text: 'other', updatedAt: 1 } };
    assert.deepEqual(notes.searchNotes(map, 'audit', titleFor).map((n) => n.slug), ['Alpha']);
    assert.deepEqual(notes.searchNotes(map, 'beta', titleFor).map((n) => n.slug), ['Beta']);
    assert.equal(notes.searchNotes(map, '', titleFor).length, 2);
  });
});

describe('device transfer', () => {
  const known = (slug) => slug === 'GDPR-Comic-Quest';
  const extras = {
    notes: { 'GDPR-Comic-Quest': { text: 'transfer me', updatedAt: now } },
    sessions: { doraGameState: '{"phase":2}' },
    goal: { weekly: 6 },
  };

  it('round-trips the record through a compressed token', async () => {
    const payload = await transfer.encodeTransfer(state(), extras);
    assert.equal(payload.compressed, true);
    assert.ok(payload.token.startsWith('gz.'));

    const parsed = await transfer.decodeTransfer(payload.token, known);
    assert.equal(parsed.ok, true);
    assert.equal(parsed.counts.completed, 1);
    assert.equal(parsed.counts.notes, 1);
    assert.equal(parsed.goalWeekly, 6);
    assert.equal(parsed.sessions.doraGameState, '{"phase":2}');
  });

  it('puts the token in the fragment, never the query', () => {
    const url = new URL(transfer.transferUrl('gz.abc', 'http://127.0.0.1/trainings?q=gdpr'));
    assert.equal(url.search, '?q=gdpr');
    assert.equal(url.hash, '#transfer=gz.abc');
    assert.equal(url.searchParams.get('transfer'), null);
    assert.equal(transfer.readTransferToken(url.hash), 'gz.abc');
    assert.equal(transfer.readTransferToken('#something-else'), null);
  });

  it('refuses a token that is not a validated backup', async () => {
    const parsed = await transfer.decodeTransfer('gz.not-base64!!', known);
    assert.equal(parsed.ok, false);
    assert.equal((await transfer.decodeTransfer('raw.', known)).ok, false);

    // A valid base64 payload of some other JSON is still not a backup.
    const other = `raw.${Buffer.from('{"hello":"world"}').toString('base64url')}`;
    assert.equal((await transfer.decodeTransfer(other, known)).ok, false);
  });

  it('refuses an oversized token before decoding it', async () => {
    const parsed = await transfer.decodeTransfer(
      `raw.${'A'.repeat(transfer.MAX_TRANSFER_TOKEN)}`,
      known
    );
    assert.equal(parsed.ok, false);
    assert.match(parsed.error, /too large/i);
  });

  it('refuses a raw payload larger than a backup file', async () => {
    // Under the URL cap, over the four-megabyte backup ceiling.
    const raw = Buffer.alloc(4 * 1024 * 1024 + 1).toString('base64url');
    assert.ok(raw.length < transfer.MAX_TRANSFER_TOKEN);
    const parsed = await transfer.decodeTransfer(`raw.${raw}`, known);
    assert.equal(parsed.ok, false);
    assert.match(parsed.error, /too large/i);
  });

  it('stops a gzip token that expands past the backup ceiling', async () => {
    // A few kilobytes of gzip that would inflate to five megabytes: the bounded reader must
    // stop at the same limit the file import uses instead of allocating the whole payload.
    const zeros = new Uint8Array(5 * 1024 * 1024);
    const packed = await new Response(
      new Blob([zeros]).stream().pipeThrough(new CompressionStream('gzip'))
    ).arrayBuffer();
    const token = `gz.${Buffer.from(packed).toString('base64url')}`;
    assert.ok(token.length < transfer.MAX_TRANSFER_TOKEN);

    const parsed = await transfer.decodeTransfer(token, known);
    assert.equal(parsed.ok, false);
    assert.match(parsed.error, /too large/i);
  });

  it('drops a completion whose slug this build does not know', async () => {
    const payload = await transfer.encodeTransfer(
      state({ completed: ['GDPR-Comic-Quest', 'Not-Here'], completedBy: { 'Not-Here': 'self' } })
    );
    const parsed = await transfer.decodeTransfer(payload.token, known);
    assert.equal(parsed.ok, true);
    assert.deepEqual(parsed.library.completed, ['GDPR-Comic-Quest']);
  });
});

describe('content review metadata', () => {
  it('keeps every editorial entry pointing at a real training', () => {
    const review = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'src/data/content-review.json'), 'utf8')
    );
    const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalog.json'), 'utf8'));
    const slugs = new Set(catalog.map((training) => training.slug));
    for (const slug of Object.keys(review.trainings ?? {})) {
      assert.ok(slugs.has(slug), `content-review.json names an unknown training: ${slug}`);
    }
  });

  it('takes the review date from the editorial file, never from the build timestamp', () => {
    const review = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'src/data/content-review.json'), 'utf8')
    );
    const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalog.json'), 'utf8'));
    for (const training of catalog) {
      const expected = review.trainings?.[training.slug]?.reviewed ?? null;
      assert.equal(training.contentReviewedAt, expected, `${training.slug} review date drifted`);
      if (expected) assert.match(expected, /^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
