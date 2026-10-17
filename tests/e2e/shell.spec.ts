import fs from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { BACKUP_VERSION } from '../../src/lib/progressBackup';

/**
 * The flows a reader actually performs, in a real browser.
 *
 * Each test asserts the observable outcome (URL, visible chrome, what landed in localStorage)
 * rather than internal state, so a refactor is free as long as the behaviour survives. The
 * failure modes they are aimed at are the ones the source tests cannot see: a lazy route that
 * never mounts, a same-origin frame that is not scriptable, an import that writes nothing, a
 * service worker that caches the wrong document.
 */

const TRAINING = '/trainings/GDPR-Comic-Quest';
const REPORTS_FINISH = '/trainings/ISO-21434-Academy';

async function library(page: Page): Promise<Record<string, unknown>> {
  return page.evaluate(() => JSON.parse(window.localStorage.getItem('grcall:library:v1') ?? 'null'));
}

test('a shared hub URL restores its filters and stays shareable', async ({ page }) => {
  // Everything here is written by hand, the way a copied link would arrive.
  await page.goto(
    '/trainings?q=iso&category=Audit%20%26%20Information%20Security%20Management&sort=title'
  );

  const search = page.getByLabel('Search trainings');
  await expect(search).toHaveValue('iso');
  await expect(page.getByText(/trainings? in Audit & Information Security Management/)).toBeVisible();
  await expect(page.locator('article').first()).toBeVisible();

  await search.fill('gdpr');
  await expect(page).toHaveURL(/q=gdpr/);
  // Category and sort survive a search edit: the URL is the state, not a snapshot at mount.
  await expect(page).toHaveURL(/category=Audit/);
  await expect(page).toHaveURL(/sort=title/);

  await page.getByRole('button', { name: /clear filters/i }).click();
  await expect(page).not.toHaveURL(/q=/);
  await expect(search).toHaveValue('');
});

test('a completion is saved and survives a reload', async ({ page }) => {
  await page.goto(TRAINING);

  const mark = page.getByRole('button', { name: /mark complete/i });
  await expect(mark).toBeVisible({ timeout: 30_000 });
  await mark.click();

  await expect(page.getByRole('button', { name: /completed/i }).first()).toBeVisible();
  const stored = await library(page);
  expect(stored.completed).toContain('GDPR-Comic-Quest');
  expect((stored.completedBy as Record<string, string>)['GDPR-Comic-Quest']).toBe('self');

  await page.reload();
  await expect(page.getByRole('button', { name: /completed/i }).first()).toBeVisible();
});

test('a simulation that reports its own finish is marked, labelled and undoable', async ({ page }) => {
  await page.goto(REPORTS_FINISH);
  await expect(page.locator('iframe.grcall-frame')).toBeVisible({ timeout: 30_000 });

  // Write the same value the training writes when its exam is passed.
  await page.evaluate(() => window.localStorage.setItem('iso21434_examPassed', 'true'));

  await expect(page.getByText(/the simulation reported a finished run/i)).toBeVisible();
  const reported = page.getByRole('button', { name: /completed/i }).first();
  await expect(reported).toBeVisible();
  expect((await library(page)).completedBy).toMatchObject({ 'ISO-21434-Academy': 'simulation' });

  await page.getByRole('button', { name: /^undo$/i }).click();
  await expect(page.getByText(/the simulation reported a finished run/i)).toBeHidden();

  // The undo must not be overwritten by the next poll.
  await page.waitForTimeout(3_000);
  expect((await library(page)).completed).not.toContain('ISO-21434-Academy');
});

test('undoing a reported completion from the chip sticks', async ({ page }) => {
  await page.goto('/trainings/ISO-31000-Risk-Academy');
  await expect(page.locator('iframe.grcall-frame')).toBeVisible({ timeout: 30_000 });

  await page.evaluate(() =>
    window.localStorage.setItem(
      'iso31000_risk_academy_progress_v2',
      JSON.stringify({ examSubmitted: true })
    )
  );
  await expect(page.getByText(/the simulation reported a finished run/i)).toBeVisible();

  // The chip itself promises "Click to undo", so it has to stop the poll as well.
  await page.getByRole('button', { name: /completed.*reported/i }).first().click();
  await expect(page.getByText(/the simulation reported a finished run/i)).toBeHidden();
  await page.waitForTimeout(3_000);

  expect((await library(page)).completed).not.toContain('ISO-31000-Risk-Academy');
  await expect(page.getByRole('button', { name: /mark complete/i })).toBeVisible();
});

test('a training opened online reopens with the network down', async ({ page, context }) => {
  await page.goto('/trainings/ISO-31000-Risk-Academy');
  await expect(page.locator('iframe.grcall-frame')).toBeVisible({ timeout: 30_000 });
  await page.evaluate(() => navigator.serviceWorker.ready);
  // Second online load, now controlled: the document and its chunks enter the worker's cache.
  await page.reload();
  await expect(page.locator('iframe.grcall-frame')).toBeVisible({ timeout: 30_000 });

  await context.setOffline(true);
  try {
    await page.reload();
    // The HEAD preflight cannot reach the network offline; that must not be read as "missing".
    await expect(page.locator('iframe.grcall-frame')).toBeVisible({ timeout: 30_000 });
    await expect(page.getByText(/the simulation did not load/i)).toBeHidden();
  } finally {
    await context.setOffline(false);
  }
});

test('a missing hashed chunk is a 404, never the shell document', async ({ request }) => {
  const response = await request.get('/assets/__grcall-missing__.js');
  expect(response.status()).toBe(404);
  expect(response.headers()['content-type'] ?? '').not.toContain('text/html');
});

test('a training route has a main landmark and focuses its heading', async ({ page }) => {
  await page.goto('/trainings');
  await page.evaluate(() => {
    history.pushState({}, '', '/trainings/ISO-31000-Risk-Academy');
    window.dispatchEvent(new Event('grcall:navigate'));
  });

  const heading = page.locator('main h1');
  await expect(heading).toBeVisible();
  await expect(heading).toHaveText(/ISO 31000/i);
  await expect(page.locator('iframe.grcall-frame')).toBeVisible({ timeout: 30_000 });
  expect(await page.evaluate(() => document.activeElement?.tagName ?? '')).toBe('H1');
});

test('a nested stored field is read by the probe table, not just a top-level flag', async ({ page }) => {
  // ISO 31000 keeps its whole progress object under one key, so the probe has to walk into it.
  await page.goto('/trainings/ISO-31000-Risk-Academy');
  await expect(page.locator('iframe.grcall-frame')).toBeVisible({ timeout: 30_000 });

  await page.evaluate(() =>
    window.localStorage.setItem(
      'iso31000_risk_academy_progress_v2',
      JSON.stringify({ examSubmitted: true, examScore: 82, completedChapters: [1, 2, 3] })
    )
  );

  await expect(page.getByText(/the simulation reported a finished run/i)).toBeVisible();
  expect((await library(page)).completedBy).toMatchObject({
    'ISO-31000-Risk-Academy': 'simulation',
  });
});

test('backup export writes a file and import restores record and session', async ({ page }) => {
  await page.goto('/trainings');
  const backup = page.locator('section[aria-labelledby="backup-heading"]');

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: /export progress/i }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('grcall-progress.json');

  const payload = {
    format: 'grcall-progress',
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    library: {
      visited: ['ISO-9001-Quality-Mastery-Simulation'],
      completed: ['ISO-9001-Quality-Mastery-Simulation'],
      completedBy: { 'ISO-9001-Quality-Mastery-Simulation': 'simulation' },
      favorites: [],
      lastOpened: { 'ISO-9001-Quality-Mastery-Simulation': Date.now() },
    },
    sessions: { iso9001_test_session: '{"chapter":3}' },
  };

  await page.setInputFiles('#progress-backup-file', {
    name: 'backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(payload)),
  });

  await expect(backup.getByRole('status')).toContainText(/Imported 1 completion/);
  const state = await page.evaluate(() => ({
    library: JSON.parse(window.localStorage.getItem('grcall:library:v1') ?? 'null'),
    session: window.localStorage.getItem('iso9001_test_session'),
  }));
  expect(state.library.completed).toContain('ISO-9001-Quality-Mastery-Simulation');
  expect(state.library.completedBy['ISO-9001-Quality-Mastery-Simulation']).toBe('simulation');
  expect(state.session).toBe('{"chapter":3}');
});

test('a rejected backup leaves the record untouched', async ({ page }) => {
  await page.goto('/trainings');
  const before = await page.evaluate(() => window.localStorage.getItem('grcall:library:v1'));

  await page.setInputFiles('#progress-backup-file', {
    name: 'random.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{"hello":"world"}'),
  });

  await expect(
    page.locator('section[aria-labelledby="backup-heading"]').getByRole('status')
  ).toContainText(/not a GRCALL progress record/i);
  expect(await page.evaluate(() => window.localStorage.getItem('grcall:library:v1'))).toBe(before);
});

test('Escape inside the training returns to the hub', async ({ page }) => {
  await page.goto(TRAINING);
  const frame = page.frameLocator('iframe.grcall-frame');
  await expect(frame.locator('body')).toBeVisible({ timeout: 30_000 });

  // The shell attaches this listener to the training's own document; dispatching from inside
  // the frame is what a key press there produces.
  await frame.locator('body').evaluate((body) => {
    body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  });

  await expect(page).toHaveURL(/\/trainings$/);
});

test('the runner fits a phone viewport without sideways scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(TRAINING);
  // The label is screen-reader-only at this width; the link itself must still be on screen.
  await expect(page.getByRole('link', { name: /open the simulation full screen/i })).toBeVisible();

  const overflow = await page.evaluate(() => {
    const root = document.documentElement;
    return root.scrollWidth - root.clientWidth;
  });
  expect(overflow).toBeLessThanOrEqual(1);

  await page.goto('/trainings');
  const hubOverflow = await page.evaluate(() => {
    const root = document.documentElement;
    return root.scrollWidth - root.clientWidth;
  });
  expect(hubOverflow).toBeLessThanOrEqual(1);
});

test('the production headers do not block the shell or a training', async ({ page }) => {
  const violations: string[] = [];
  page.on('console', (message) => {
    const text = message.text();
    if (/Content Security Policy|Refused to (load|execute|apply)/i.test(text)) violations.push(text);
  });

  await page.goto('/');
  await page.goto(TRAINING);
  await expect(page.locator('iframe.grcall-frame')).toBeVisible({ timeout: 30_000 });
  await page.waitForTimeout(1_500);

  expect(violations, 'the CSP blocks code the app needs').toEqual([]);
});

test('every shell response carries the hardening headers', async ({ request }) => {
  const response = await request.get('/trainings');
  expect(response.status()).toBe(200);
  const headers = response.headers();
  const csp = headers['content-security-policy'] ?? '';

  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain("object-src 'none'");
  expect(csp).toContain("base-uri 'none'");
  expect(csp).toContain("frame-ancestors 'self'");
  expect(csp).not.toContain('https:');
  expect(headers['referrer-policy']).toBe('no-referrer');
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['x-frame-options']).toBe('SAMEORIGIN');
  expect(headers['cross-origin-opener-policy']).toBe('same-origin');
  expect(headers['cross-origin-resource-policy']).toBe('same-origin');
});

test('encoded traversal cannot escape the bundle or asset roots', async ({ request }) => {
  const paths = [
    '/t/%2e%2e%2fpackage.json/',
    '/t/%2e%2e/%2e%2e/package.json',
    '/assets/%2e%2e/%2e%2e/package.json',
  ];
  for (const path of paths) {
    const response = await request.get(path);
    expect([400, 404], `${path} answered ${response.status()}`).toContain(response.status());
  }
});

test('learner-supplied text is rendered as text, never as markup', async ({ page }) => {
  const payload = '<img src=x onerror="window.__grcallXss = 1">';
  await page.addInitScript((text) => {
    window.localStorage.setItem(
      'grcall:notes:v1',
      JSON.stringify({ 'GDPR-Comic-Quest': { text, updatedAt: 1 } })
    );
  }, payload);

  await page.goto('/trainings');
  await page.getByRole('button', { name: /details and notes for gdpr comic quest/i }).first().click();
  await expect(
    page.getByRole('textbox', { name: /notes for gdpr comic quest/i })
  ).toHaveValue(payload);
  expect(
    await page.evaluate(() => (window as unknown as { __grcallXss?: number }).__grcallXss)
  ).toBeUndefined();

  await page.keyboard.press('Escape');
  await page.goto(`/trainings?q=${encodeURIComponent(payload)}`);
  await expect(page.getByRole('searchbox', { name: /search trainings/i })).toHaveValue(payload);
  expect(
    await page.evaluate(() => (window as unknown as { __grcallXss?: number }).__grcallXss)
  ).toBeUndefined();
});

test('a blocked storage write is reported instead of pretended', async ({ page }) => {
  // Make the shell's own key reject writes, the way a full quota or a private window does.
  await page.addInitScript(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key: string, value: string) {
      if (key === 'grcall:library:v1') throw new DOMException('Quota exceeded', 'QuotaExceededError');
      return original.call(this, key, value);
    };
  });

  await page.goto(TRAINING);
  await expect(page.getByRole('alert')).toContainText(/not accepting saved data/i);
});

test('an import the browser refuses is reported as a failure, not as added', async ({ page }) => {
  await page.addInitScript(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key: string, value: string) {
      if (key === 'grcall:library:v1') throw new DOMException('Quota exceeded', 'QuotaExceededError');
      return original.call(this, key, value);
    };
  });
  await page.goto('/trainings');

  const payload = {
    format: 'grcall-progress',
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    library: {
      visited: ['GDPR-Comic-Quest'],
      completed: ['GDPR-Comic-Quest'],
      completedBy: { 'GDPR-Comic-Quest': 'self' },
      favorites: [],
      lastOpened: { 'GDPR-Comic-Quest': Date.now() },
    },
  };

  await page.setInputFiles('#progress-backup-file', {
    name: 'backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(payload)),
  });

  const backupStatus = page
    .locator('section[aria-labelledby="backup-heading"]')
    .getByRole('status');
  await expect(backupStatus).toContainText(/refused to save/i);
  await expect(backupStatus).not.toContainText(/Imported 1 completion/);
});

test('reset clears the record and the answers saved inside trainings', async ({ page }) => {
  await page.goto('/trainings');
  await page.evaluate(() => {
    window.localStorage.setItem('iso31000_risk_academy_progress_v2', '{"examSubmitted":true}');
    window.localStorage.setItem(
      'grcall:library:v1',
      JSON.stringify({
        visited: ['ISO-31000-Risk-Academy'],
        completed: ['ISO-31000-Risk-Academy'],
        completedBy: { 'ISO-31000-Risk-Academy': 'simulation' },
        favorites: [],
        lastOpened: {},
      })
    );
  });
  await page.reload();
  page.on('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: /reset my progress/i }).click();

  await expect
    .poll(() => page.evaluate(() => window.localStorage.getItem('iso31000_risk_academy_progress_v2')))
    .toBeNull();
  const stored = await library(page);
  expect(stored.completed).toEqual([]);
  expect(stored.visited).toEqual([]);
});

test('an uncaught error is kept in the local log', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    setTimeout(() => {
      throw new Error('e2e diagnostic probe');
    }, 0);
  });

  await expect
    .poll(async () =>
      page.evaluate(() => window.localStorage.getItem('grcall:errors:v1') ?? '')
    )
    .toContain('e2e diagnostic probe');
});

test('the hub shows when a bundle was built and which trainings self-report', async ({ page }) => {
  await page.goto('/trainings?q=ISO-21434');
  await expect(page.getByText('Finish reported').first()).toBeVisible();
  await expect(page.getByText(/Built \d{4}-\d{2}-\d{2}/).first()).toBeVisible();
});

test('the training dialog keeps a note and prints its completion record', async ({ page }) => {
  await page.goto('/trainings?q=GDPR%20Comic');
  // Learning-path cards also mention trainings, so select by the card's own details button.
  const cards = page.locator('article:has(button[aria-label^="Details and notes"])');
  await cards.filter({ hasText: 'GDPR Comic Quest' }).first()
    .getByRole('button', { name: /details and notes/i }).click();

  const dialog = page.getByRole('dialog', { name: /gdpr comic quest/i });
  await expect(dialog).toBeVisible();
  await dialog.getByLabel(/notes for gdpr comic quest/i).fill('Revisit clause 8 before the audit.');

  // The note autosaves; the dialog says so, and it is in the namespaced key, not the library.
  await expect(dialog.getByText(/saved locally/i)).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => window.localStorage.getItem('grcall:notes:v1') ?? ''))
    .toContain('Revisit clause 8 before the audit.');

  await dialog.getByRole('button', { name: /^mark complete$/i }).click();
  await dialog.getByRole('button', { name: /print record/i }).click();
  const record = page.getByRole('dialog', { name: /completion record/i });
  await expect(record).toContainText(/marked complete by the reader/i);
  await expect(record).toContainText(/not a certificate/i);

  await page.keyboard.press('Escape');
  await expect(record).toBeHidden();
  await dialog.getByRole('button', { name: /close training details/i }).click();

  await page.reload();
  const reopen = page.locator('article:has(button[aria-label^="Details and notes"])')
    .filter({ hasText: 'GDPR Comic Quest' })
    .first()
    .getByRole('button', { name: /details and notes/i });
  await expect(reopen).toBeVisible();
  await reopen.click();
  const reopened = page.getByRole('dialog', { name: /gdpr comic quest/i });
  await expect(reopened).toBeVisible();
  await expect(reopened.getByLabel(/notes for gdpr comic quest/i)).toHaveValue(
    'Revisit clause 8 before the audit.'
  );
  await expect(reopened).toContainText(/you marked this training complete/i);
});

test('Ctrl+K searches the whole catalog from any route', async ({ page }) => {
  await page.goto('/trainings');
  await page.keyboard.press('Control+k');

  const search = page.getByPlaceholder('Search all trainings…');
  await expect(search).toBeFocused();
  await search.fill('ISO 27701');
  await expect(
    page.getByRole('listbox', { name: /search trainings/i }).getByRole('option').first()
  ).toContainText(/iso 27701/i);

  await search.press('Enter');
  await expect(page).toHaveURL(/\/trainings\/ISO-27701-Master---Privacy-Training-Simulation$/);
});

test('the status filter hides what the reader already did', async ({ page }) => {
  await page.goto('/trainings');
  await page.evaluate(() => {
    window.localStorage.setItem(
      'grcall:library:v1',
      JSON.stringify({
        visited: ['GDPR-Comic-Quest'],
        completed: ['GDPR-Comic-Quest'],
        completedBy: { 'GDPR-Comic-Quest': 'self' },
        completedAt: { 'GDPR-Comic-Quest': Date.now() },
        favorites: [],
        lastOpened: { 'GDPR-Comic-Quest': Date.now() },
      })
    );
  });

  const cards = page.locator('article:has(button[aria-label^="Details and notes"])');
  await page.goto('/trainings?status=not-started');
  await expect(cards.filter({ hasText: 'GDPR Comic Quest' })).toHaveCount(0);
  await expect(cards).toHaveCount(92);

  await page.goto('/trainings?status=completed');
  await expect(cards.filter({ hasText: 'GDPR Comic Quest' })).toHaveCount(1);
  await expect(cards).toHaveCount(1);
  await expect(page).toHaveURL(/status=completed/);
});

test('the installed worker serves the shell with the network down', async ({ page, context }) => {
  await page.goto('/');
  // Wait for the worker to finish precaching, then reload so the page is controlled.
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.reload();

  await context.setOffline(true);
  try {
    await page.reload();
    // The landing page, not a training document: an offline reload must not open a simulation.
    await expect(page.getByRole('heading', { level: 1, name: /corporate governance/i })).toBeVisible();
    await expect(page.locator('#root')).not.toBeEmpty();
  } finally {
    await context.setOffline(false);
  }
});

test('the hub switches to Turkish and remembers the choice', async ({ page }) => {
  await page.goto('/trainings');
  await page.getByRole('button', { name: /switch to turkish/i }).click();

  await expect(page.getByRole('heading', { level: 1, name: /eğitim merkezi/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /tüm 93 eğitim/i })).toBeVisible();
  await expect(page.getByLabel(/eğitim ara/i)).toBeVisible();
  await expect(page.getByRole('button', { name: /geç/i })).toBeVisible();

  await page.reload();
  await expect(page.getByRole('heading', { level: 1, name: /eğitim merkezi/i })).toBeVisible();
  expect(await page.evaluate(() => window.localStorage.getItem('grcall:locale:v1'))).toBe('tr');

  // Back to English, so a later test in the same profile is not surprised by Turkish.
  await page.getByRole('button', { name: /geç/i }).click();
  await expect(page.getByRole('heading', { level: 1, name: /training hub/i })).toBeVisible();
});

test('an assignment link becomes a panel with a CSV hand-in', async ({ page }) => {
  await page.goto(
    '/trainings?assign=GDPR-Comic-Quest,ISO-27001-Chronicles&due=2026-11-01&title=Q4%20onboarding'
  );

  await expect(page.getByRole('heading', { name: 'Q4 onboarding' })).toBeVisible();
  await expect(page.getByText(/0\/2 complete/)).toBeVisible();
  await expect(page.getByText(/not an enrolment or a verified record/i)).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: /export csv/i }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/^q4-onboarding-\d{4}-\d{2}-\d{2}\.csv$/);
  const csv = fs.readFileSync((await download.path())!, 'utf8');
  expect(csv.startsWith('\uFEFF')).toBe(true);
  expect(csv).toContain('slug,title,completed,recorded_by,completed_at');
  expect(csv).toContain('GDPR-Comic-Quest');
});

test('a completed training comes back for review and can be marked reviewed', async ({ page }) => {
  await page.goto('/trainings');
  await page.evaluate(() => {
    window.localStorage.setItem(
      'grcall:library:v1',
      JSON.stringify({
        visited: ['GDPR-Comic-Quest'],
        completed: ['GDPR-Comic-Quest'],
        completedBy: { 'GDPR-Comic-Quest': 'self' },
        completedAt: { 'GDPR-Comic-Quest': Date.now() - 2 * 86_400_000 },
        favorites: [],
        lastOpened: {},
      })
    );
  });
  await page.reload();

  const queue = page.locator('section[aria-labelledby="review-heading"]');
  await expect(queue).toContainText(/overdue by 1 day/i);
  await queue.getByRole('button', { name: /mark reviewed/i }).first().click();
  await expect(queue).toContainText(/no reviews due/i);

  const stored = JSON.parse(
    (await page.evaluate(() => window.localStorage.getItem('grcall:reviews:v1'))) ?? '{}'
  );
  expect(stored['GDPR-Comic-Quest'].reviews).toBe(1);
  // A review is not a completion.
  expect(await library(page)).toMatchObject({ completed: ['GDPR-Comic-Quest'] });
});

test('the backup reminder fires after three completions and then stops', async ({ page }) => {
  await page.goto('/trainings');
  await page.evaluate(() => {
    const now = Date.now();
    const slugs = ['GDPR-Comic-Quest', 'ISO-27001-Chronicles', 'Neural-Net-Worth'];
    window.localStorage.setItem(
      'grcall:library:v1',
      JSON.stringify({
        visited: slugs,
        completed: slugs,
        completedBy: Object.fromEntries(slugs.map((slug) => [slug, 'self'])),
        completedAt: Object.fromEntries(slugs.map((slug) => [slug, now])),
        favorites: [],
        lastOpened: {},
      })
    );
  });
  await page.reload();

  const reminder = page.locator('section[aria-labelledby="backup-reminder-heading"]');
  await expect(reminder).toContainText(/never exported a backup/i);

  const downloadPromise = page.waitForEvent('download');
  await reminder.getByRole('button', { name: /export now/i }).click();
  await downloadPromise;

  const goal = JSON.parse(
    (await page.evaluate(() => window.localStorage.getItem('grcall:goal:v1'))) ?? '{}'
  );
  expect(goal.lastExportedAt).toBeGreaterThan(0);
  expect(goal.lastExportedCompleted).toBe(3);
});

test('a transfer link carries the record into a fresh browser profile', async ({ page, browser }) => {
  await page.goto('/trainings');
  await page.evaluate(() => {
    window.localStorage.setItem(
      'grcall:library:v1',
      JSON.stringify({
        visited: ['GDPR-Comic-Quest'],
        completed: ['GDPR-Comic-Quest'],
        completedBy: { 'GDPR-Comic-Quest': 'self' },
        completedAt: { 'GDPR-Comic-Quest': Date.now() },
        favorites: [],
        lastOpened: {},
      })
    );
    window.localStorage.setItem(
      'grcall:notes:v1',
      JSON.stringify({ 'GDPR-Comic-Quest': { text: 'transfer this note', updatedAt: Date.now() } })
    );
  });
  await page.reload();

  await page.getByRole('button', { name: /move to another device/i }).click();
  const dialog = page.getByRole('dialog', { name: /move your record/i });
  const link = dialog.getByLabel(/^copy link$/i);
  await expect(link).not.toHaveValue('', { timeout: 15_000 });
  const url = await link.inputValue();
  expect(url).toContain('#transfer=');

  const fresh = await browser.newContext();
  try {
    const receiver = await fresh.newPage();
    await receiver.goto(url);
    await expect(
      receiver.getByRole('heading', { name: /import progress from this link/i })
    ).toBeVisible({ timeout: 15_000 });
    await expect(receiver.getByText(/adds to what is already here/i)).toBeVisible();
    await receiver.getByRole('button', { name: /import and merge/i }).click();

    await expect(receiver).toHaveURL(/\/trainings$/);
    await expect
      .poll(() =>
        receiver.evaluate(() => {
          const record = JSON.parse(window.localStorage.getItem('grcall:library:v1') ?? '{}');
          return record.completed ?? [];
        })
      )
      .toContain('GDPR-Comic-Quest');
    expect(
      await receiver.evaluate(() => window.localStorage.getItem('grcall:notes:v1') ?? '')
    ).toContain('transfer this note');
  } finally {
    await fresh.close();
  }
});

test('a learning path prints its own summary', async ({ page }) => {
  await page.goto('/trainings');
  const card = page.locator('article').filter({ hasText: 'Privacy & data protection' }).first();
  await card.getByRole('button', { name: /print path summary/i }).click();

  const summary = page.getByRole('dialog', { name: /path summary/i });
  await expect(summary).toBeVisible();
  await expect(summary).toContainText(/not a qualification/i);
  await expect(summary.getByText(/not completed/i).first()).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(summary).toBeHidden();
});

test('the skip link is first and moves focus to the page landmark', async ({ page }) => {
  await page.goto('/trainings');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: /skip to content/i });
  await expect(skip).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

/**
 * Automated accessibility checks for the shell's own chrome.
 *
 * The simulations inside the frame are separate applications built from their own upstream
 * repositories, so the frame is excluded here — this suite guards the hub, the landing page,
 * the runner chrome and the not-found route that this repository actually owns. Entrance
 * animations fade content in, and axe reads the colour it finds mid-fade, so each page is
 * given time to settle before the scan.
 */
const AXE_ROUTES = ['/trainings', '/', TRAINING, '/no-such-route'];

async function expectNoAxeViolations(page: Page, label: string) {
  await page.waitForTimeout(1500);
  const results = await new AxeBuilder({ page }).exclude('iframe').analyze();
  const summary = results.violations
    .map((v) => `${v.id} (${v.nodes.length}): ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)
    .join('\n');
  expect(results.violations, `${label}\n${summary}`).toEqual([]);
}

test('every shell route passes an automated accessibility scan', async ({ page }) => {
  test.setTimeout(120_000);
  for (const route of AXE_ROUTES) {
    await page.goto(route);
    await expectNoAxeViolations(page, route);
  }
});

test('the hub dialogs pass an automated accessibility scan', async ({ page }) => {
  await page.goto('/trainings');
  await expect(page.getByRole('heading', { name: /training hub/i })).toBeVisible();

  await page.getByRole('button', { name: /details and notes for/i }).first().click();
  await expect(page.getByRole('dialog').first()).toBeVisible();
  await expectNoAxeViolations(page, 'training detail');
  await page.keyboard.press('Escape');

  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog', { name: /search trainings palette/i })).toBeVisible();
  await expectNoAxeViolations(page, 'command palette');
  await page.keyboard.press('Escape');

  await page.getByRole('button', { name: /move to another device/i }).click();
  await expect(page.getByRole('dialog', { name: /move your record/i })).toBeVisible();
  await expectNoAxeViolations(page, 'transfer dialog');
});
