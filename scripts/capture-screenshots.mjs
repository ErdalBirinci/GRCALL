/**
 * Regenerate the screenshots used by README.md.
 *
 * The images show the real build, not a mockup. The script opens a fresh browser context,
 * seeds a small illustrative record (four completions, two notes, a weekly goal) into
 * localStorage, and captures the landing page, the hub, the palette, a training's detail
 * dialog, its printable record, the runner, the backup panel and a phone viewport.
 *
 * Nothing here touches a real learner's data: the context is new and discarded afterwards.
 *
 * Usage:
 *   npm run build && npm run preview       # or any server serving the build
 *   npm run screenshots -- http://127.0.0.1:4173
 *
 * The default base is http://127.0.0.1:4173. Run it against a production build so the
 * screenshots match what is deployed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const BASE = process.argv[2] ?? process.env.GRCALL_BASE ?? 'http://127.0.0.1:4173';
const OUT = path.join('docs', 'screenshots');
const NOW = Date.now();
const DAY = 86_400_000;

fs.mkdirSync(OUT, { recursive: true });

// A believable record, so the hub is not photographed empty. Dates are relative to the run,
// which keeps the dashboard, review queue and backup age consistent.
const seed = {
  'grcall:locale:v1': 'en',
  'grcall:library:v1': JSON.stringify({
    visited: [
      'GDPR-Comic-Quest',
      'ISO-21434-Academy',
      'Master-Of-Risk',
      'PIPEDA-Guardian',
      'SOC-It-To-Em',
      'ISO-27701-Master---Privacy-Training-Simulation',
    ],
    completed: ['GDPR-Comic-Quest', 'ISO-21434-Academy', 'Master-Of-Risk', 'PIPEDA-Guardian'],
    completedBy: {
      'GDPR-Comic-Quest': 'self',
      'ISO-21434-Academy': 'simulation',
      'Master-Of-Risk': 'self',
      'PIPEDA-Guardian': 'simulation',
    },
    completedAt: {
      'GDPR-Comic-Quest': NOW - 5 * DAY,
      'ISO-21434-Academy': NOW - 3 * DAY,
      'Master-Of-Risk': NOW - 2 * DAY,
      'PIPEDA-Guardian': NOW - 4 * 3600_000,
    },
    favorites: ['GDPR-Comic-Quest', 'SOC-It-To-Em'],
    lastOpened: {
      'GDPR-Comic-Quest': NOW - 4 * 3600_000,
      'ISO-21434-Academy': NOW - 2 * DAY,
      'SOC-It-To-Em': NOW - 6 * DAY,
    },
  }),
  'grcall:notes:v1': JSON.stringify({
    'GDPR-Comic-Quest': {
      text: 'Revisit clause 8 before the audit. Ask the DPO who signs off on the transfer impact assessment.',
      updatedAt: NOW - 4 * 3600_000,
    },
    'ISO-21434-Academy': {
      text: 'TARA steps: asset identification → threat analysis → risk → treatment. Compare with the internal checklist.',
      updatedAt: NOW - 2 * DAY,
    },
  }),
  'grcall:goal:v1': JSON.stringify({
    weekly: 4,
    lastExportedAt: NOW - 6 * DAY,
    lastExportedCompleted: 1,
  }),
  'grcall:reviews:v1': JSON.stringify({}),
};

async function seedContext(browser, options) {
  const context = await browser.newContext(options);
  await context.addInitScript((values) => {
    for (const [key, value] of Object.entries(values)) window.localStorage.setItem(key, value);
  }, seed);
  return context;
}

const browser = await chromium.launch();
const context = await seedContext(browser, {
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
});
const page = await context.newPage();

const settle = (ms = 1500) => page.waitForTimeout(ms);
const shot = (name) => page.screenshot({ path: path.join(OUT, `${name}.png`) });
const elementShot = (selector, name) =>
  page.locator(selector).screenshot({ path: path.join(OUT, `${name}.png`) });

// Landing page: the hero, then the library band it gained when the trainings moved in.
await page.goto(BASE, { waitUntil: 'networkidle' });
await settle(2200);
await shot('home');

await page.locator('#trainings').scrollIntoViewIfNeeded();
await page.evaluate(() => window.scrollBy(0, -70));
await settle(900);
await shot('home-library');

// Hub: header, counters and the week at a glance.
await page.goto(`${BASE}/trainings`, { waitUntil: 'networkidle' });
await settle(1800);
await page.evaluate(() => window.scrollTo(0, 0));
await shot('hub');

// Component shots below this point: hide the sticky chrome so it is not baked into a tall
// element screenshot, and pad the targets so headings and offset shadows are not clipped.
const chromeHidden = [
  '.grcall-skip-link, header.grcall-no-print { display: none !important; }',
  'section[aria-labelledby="paths-heading"], section[aria-labelledby="backup-heading"],',
  'section[aria-labelledby="dashboard-heading"] > div.grid { padding: 22px; margin: -22px; }',
].join('\n');
await page.addStyleTag({ content: chromeHidden });

// The continue panel + weekly goal.
await elementShot('section[aria-labelledby="dashboard-heading"] > div.grid', 'progress');

// Explorer with a query, so the filters and result cards share one frame.
const search = page.getByRole('searchbox', { name: /search trainings/i });
await search.scrollIntoViewIfNeeded();
await search.fill('GDPR');
await settle(900);
await page.evaluate(() => window.scrollBy(0, -50));
await settle(400);
await shot('explorer');

// The palette, from a page with no dialog open.
await page.goto(`${BASE}/trainings`, { waitUntil: 'networkidle' });
await settle(1500);
await page.keyboard.press('Control+k');
await settle(600);
await page.keyboard.type('GDPR');
await settle(800);
await shot('palette');
await page.keyboard.press('Escape');
await settle(400);
await page.addStyleTag({ content: chromeHidden });

await elementShot('section[aria-labelledby="paths-heading"]', 'paths');

// Detail dialog for a completed training.
await page.getByRole('button', { name: /details and notes for gdpr comic quest/i }).first().click();
await settle(900);
await shot('training-detail');

// Its printable completion record, from the same dialog.
await page.getByRole('button', { name: /^print record$/i }).click();
await settle(900);
await shot('completion-record');
await page.keyboard.press('Escape');
await page.keyboard.press('Escape');
await settle(500);

await elementShot('section[aria-labelledby="backup-heading"]', 'backup');

// The runner, with the simulation actually running inside the frame.
await page.goto(`${BASE}/trainings/GDPR-Comic-Quest`, { waitUntil: 'domcontentloaded' });
await settle(5500);
const frame = page.frameLocator('iframe');
// This comic opens on a challenge modal; close it so the simulation is visible. The close
// control has no accessible name (it belongs to the training, not the shell), so it is
// addressed by its position in that training's modal.
const close = frame.locator('button.absolute.top-4.right-4').first();
if (await close.count()) {
  await close.click().catch(() => {});
  await settle(1400);
}
await shot('runner');

// A phone viewport, at 2x for a legible image.
const phone = await seedContext(browser, {
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const mobile = await phone.newPage();
await mobile.goto(`${BASE}/trainings`, { waitUntil: 'networkidle' });
await mobile.waitForTimeout(1800);
await mobile.screenshot({ path: path.join(OUT, 'mobile-hub.png') });
await phone.close();

await context.close();
await browser.close();
console.log(`Screenshots written to ${OUT}/`);
