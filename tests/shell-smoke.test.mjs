/**
 * Smoke tests for the shell — the landing page, the hub and the runner.
 *
 * These are checks on the sources rather than on a rendered page, deliberately: this
 * repository has no DOM test environment and no headless browser, and the failures worth
 * catching at this level are textual. The landing page spent a long time promising things
 * that did not exist — a client list of eight companies, three dated articles, a compliance
 * score of 98.5%, a user base of "+2k", a sign-up flow with plans, prices and a verification
 * code of 123456 — and every one of them was a sentence in a .tsx file. A claim that quietly
 * comes back is the regression this file exists to stop.
 *
 * Alongside that it pins the accessibility and resilience wiring that is easy to drop in a
 * refactor: the skip link, the dialog semantics, the form labels, the reduced-motion
 * handling, and the error boundary that keeps a crashed route from blanking the shell.
 *
 *   npm test
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

function walk(dir, match, out = []) {
  for (const entry of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist') continue;
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(rel, match, out);
    else if (match(entry.name)) out.push(rel);
  }
  return out;
}

/**
 * Every first-party file a reader can see the output of.
 *
 * `src/data/catalog.ts` is excluded on purpose: it is generated from the trainings'
 * upstream metadata, and a training description is not a claim this shell makes.
 */
const SHELL_FILES = [
  ...walk('src', (n) => /\.tsx?$/.test(n)).filter((f) => !f.startsWith(path.join('src', 'data'))),
  'index.html',
  'src/index.css',
];

/**
 * Strip comments before looking for claims.
 *
 * Every removed claim is quoted in the doc comment that explains its removal, and that
 * record is worth keeping. Reading the code instead of the commentary is the whole point:
 * `// this used to say "Trusted by Industry Leaders"` is documentation, not a claim.
 */
function stripComments(text) {
  return text
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    // `//` inside a URL is not a comment.
    .replace(/(^|[^:])\/\/[^\n]*/g, '$1 ');
}

const shellSources = () => SHELL_FILES.map((file) => ({ file, code: stripComments(read(file)) }));

describe('the shell does not make claims it cannot support', () => {
  /**
   * Phrases that were removed because nothing in this repository backs them. Each entry
   * carries the reason, so a future reader knows whether the ban still applies.
   */
  const BANNED = [
    { re: /Jane Doe/i, why: 'no account exists, so no learner can be named' },
    { re: /\+\s?2k\b/, why: 'an invented user base' },
    { re: /Trusted by Industry Leaders/i, why: 'a client list with no clients in it' },
    { re: /98\.5/, why: 'a compliance score that nothing measures' },
    { re: /GRCHub v2\.0/i, why: 'a version claim matching no release in this repository' },
    { re: /Claim Your (First )?Badge/i, why: 'an award this site cannot issue' },
    { re: /AI[- ]powered/i, why: 'there is no AI service behind this repository' },
    { re: /Read Full Article/i, why: 'there are no articles' },
    { re: /Watch a Sample Lesson/i, why: 'there is no video' },
    { re: /grchub\.eu community/i, why: 'there is no community, forum or mailing list' },
    { re: /enterprise plans/i, why: 'there is no enterprise tier, price list or sales team' },
    { re: /certified professional/i, why: 'nothing here certifies anybody' },
    { re: /real corporate scenarios/i, why: 'the trainings are fictional simulations' },
    { re: /Lvl \d/i, why: 'a level system that does not exist' },
    { re: /450 \/ 1000/, why: 'invented XP' },
    { re: /Newsletter signup|Subscribe\b/i, why: 'there is no mailing list to join' },
    { re: /AI Summary/i, why: 'no model provider is wired up' },
    { re: /\b123456\b/, why: 'the fake verification code of the removed join flow' },
    { re: /Learn More/i, why: 'a dead affordance: the card was never a link' },
    { re: /Oct \d{1,2}, 20\d\d/, why: 'a publication date for an article that does not exist' },
  ];

  it('carries none of the fabricated evidence', () => {
    const findings = [];

    for (const { file, code } of shellSources()) {
      for (const { re, why } of BANNED) {
        const match = code.match(re);
        if (match) findings.push(`${file}: "${match[0]}" — ${why}`);
      }
    }

    assert.deepEqual(findings, [], 'a removed claim is back in the shell');
  });
});

describe('the shell is navigable', () => {
  it('every in-page link points at an id that exists', () => {
    const ids = new Set();
    const links = [];

    for (const file of SHELL_FILES) {
      const code = read(file);
      for (const match of code.matchAll(/\sid="([^"]+)"/g)) ids.add(match[1]);
      for (const match of code.matchAll(/href="#([^"]+)"/g)) links.push({ file, target: match[1] });
    }

    const broken = links
      .filter(({ target }) => !ids.has(target))
      .map(({ file, target }) => `${file} -> #${target}`);

    assert.ok(links.length > 0, 'no in-page links found — did the landing page change shape?');
    assert.deepEqual(broken, [], 'an in-page link points at a section id that does not exist');
  });

  it('uses each id once', () => {
    const seen = new Map();
    const duplicates = [];

    for (const file of SHELL_FILES) {
      for (const match of read(file).matchAll(/\sid="([^"]+)"/g)) {
        if (seen.has(match[1])) duplicates.push(`${match[1]} (${seen.get(match[1])}, ${file})`);
        else seen.set(match[1], file);
      }
    }

    assert.deepEqual(duplicates, [], 'two elements share an id');
  });

  it('offers a skip link into a real main landmark', () => {
    const home = read(path.join('src', 'routes', 'Home.tsx'));
    assert.ok(/href="#main"/.test(home), 'the landing page has no skip link');
    assert.ok(/<main[^>]*\sid="main"/.test(home), 'the skip link has no #main to land on');
  });
});

describe('controls announce themselves', () => {
  it('gives every image an alt attribute', () => {
    const missing = [];

    for (const file of SHELL_FILES) {
      for (const match of read(file).matchAll(/<img\b[^>]*>/g)) {
        if (!/\balt=/.test(match[0])) missing.push(`${file}: ${match[0].slice(0, 70)}`);
      }
    }

    assert.deepEqual(missing, [], 'an image has no alt attribute');
  });

  it('labels the contact form programmatically', () => {
    const contact = read(path.join('src', 'landing', 'components', 'Contact.tsx'));

    for (const field of ['contact-name', 'contact-email', 'contact-message']) {
      assert.ok(contact.includes(`id="${field}"`), `${field} has no id`);
      assert.ok(contact.includes(`htmlFor="${field}"`), `${field} has no <label htmlFor>`);
    }
  });

  it('labels the footer address field', () => {
    const footer = read(path.join('src', 'landing', 'components', 'Footer.tsx'));
    assert.ok(footer.includes('id="footer-email"'), 'the footer input has no id');
    assert.ok(footer.includes('htmlFor="footer-email"'), 'the footer input has no label');
  });

  it('keeps the "how this works" dialog a real dialog', () => {
    const modal = read(path.join('src', 'landing', 'components', 'JoinModal.tsx'));
    assert.ok(modal.includes('role="dialog"'), 'the dialog lost role="dialog"');
    assert.ok(modal.includes('aria-modal="true"'), 'the dialog lost aria-modal');
    assert.ok(modal.includes('aria-labelledby'), 'the dialog is not labelled by its heading');
    assert.ok(/aria-label="[^"]+"/.test(modal), 'the close button has no accessible name');
  });

  it('keeps the open state of each FAQ item announced', () => {
    const faq = read(path.join('src', 'landing', 'components', 'FAQ.tsx'));
    assert.ok(faq.includes('aria-expanded={isOpen}'), 'the FAQ button does not report its state');
    assert.ok(faq.includes('aria-controls='), 'the FAQ button is not tied to its answer');
  });
});

describe('the shell degrades instead of dying', () => {
  it('wraps the routes in an error boundary', () => {
    const app = read(path.join('src', 'App.tsx'));
    assert.ok(app.includes('ErrorBoundary'), 'the shell has no error boundary');
    assert.ok(app.includes('resetKey'), 'the boundary never resets, so a crash sticks');
    assert.ok(app.includes('role="status"'), 'the lazy-route fallback is not announced');
  });

  it('loads the hub and the runner on demand', () => {
    const app = read(path.join('src', 'App.tsx'));
    const lazyCount = [...app.matchAll(/\blazy\(/g)].length;
    assert.ok(lazyCount >= 2, `expected the catalog and the runner to be split (found ${lazyCount})`);
    assert.ok(app.includes("import('./routes/Catalog')"), 'the catalog is not code-split');
    assert.ok(app.includes("import('./routes/TrainingRunner')"), 'the runner is not code-split');
  });

  it('honours prefers-reduced-motion in both JavaScript and CSS', () => {
    const main = read(path.join('src', 'main.tsx'));
    const css = read(path.join('src', 'index.css'));
    assert.ok(main.includes('MotionConfig reducedMotion="user"'), 'motion does not follow the reader');
    assert.ok(css.includes('prefers-reduced-motion'), 'CSS animations ignore the reader');
  });

  it('bridges Escape and the arrow keys into the training frame', () => {
    const runner = read(path.join('src', 'routes', 'TrainingRunner.tsx'));
    assert.ok(runner.includes('contentDocument'), 'the runner cannot reach into the training');
    assert.ok(/navigate\('\/trainings'\)/.test(runner), 'no shortcut returns to the hub');
  });

  it('declares the chrome colour and the reading direction', () => {
    const html = read('index.html');
    assert.ok(html.includes('name="theme-color"'), 'no theme-color');
    assert.ok(/<html lang="[a-z-]+"/i.test(html), 'the document has no lang');
  });
});
