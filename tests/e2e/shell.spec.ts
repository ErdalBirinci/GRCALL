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

  await expect(page.getByRole('status')).toContainText(/Added 1 completion/);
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

  await expect(page.getByRole('status')).toContainText(/not a GRCALL progress record/i);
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
