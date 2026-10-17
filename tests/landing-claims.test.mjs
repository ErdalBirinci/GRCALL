/**
 * Guards the rule this project's own subject demands: the interface may not assert anything
 * the repository cannot back up.
 *
 * The landing page shipped with invented evidence — a testimonial carousel with named clients
 * and logos, a "Trusted by Industry Leaders" strip of companies that do not exist, three dated
 * articles with an "AI Summary" badge and no article behind them, badges already earned before
 * the reader arrived, a learner called Jane Doe with 450 XP, a %98.5 compliance score, and a
 * sign-up funnel with monthly and annual prices that ended in a fake payment step. None of it
 * came from anything, and on a platform about compliance that is a worse failure than a
 * missing feature.
 *
 * These tests read the shipped sources, strip comments and assert the invariants that replaced
 * it, so the fabrications cannot come back through a copy-paste or a revert. Comments are
 * stripped because the honest comments deliberately name what was removed.
 *
 *   npm test
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const exists = (p) => fs.existsSync(path.join(ROOT, p));

/** Source with comments removed: the copy explaining what was deleted names the deleted strings. */
function code(p) {
  return fs
    .readFileSync(path.join(ROOT, p), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^[ \t]*\/\/.*$/gm, '');
}

function walk(dir, match, out = []) {
  for (const entry of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist') continue;
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(rel, match, out);
    else if (match(entry.name)) out.push(rel);
  }
  return out;
}

const LANDING_FILES = walk('src/landing', (n) => /\.(tsx?|css)$/.test(n));
const SHELL_FILES = [...LANDING_FILES, ...walk('src/routes', (n) => /\.tsx?$/.test(n)), ...walk('src/lib', (n) => /\.tsx?$/.test(n))];

/** Claims that would need data this repository does not have. */
const FABRICATED = /Trusted by Industry Leaders|ShieldGuard|SecureCorp|TrustBank|RiskZero|AuditFlow|VaultTech|DefendIt|Lvl 1 Analyst|1000 XP|Jane Doe|AI Summary|Read Full Article|Watch a Sample Lesson|Join the Platform|Claim Your First Badge|Compliancy/;

/** Hosts nothing in the shell may load from; the build vendors every one of them. */
const THIRD_PARTY = /fonts\.googleapis\.com|fonts\.gstatic\.com|api\.dicebear\.com|cdnjs\.cloudflare\.com|cdn\.tailwindcss\.com|google-analytics\.com|googletagmanager\.com/;

describe('landing page claims', () => {
  it('no longer ships the invented testimonial carousel', () => {
    assert.equal(exists('src/landing/components/Testimonials.tsx'), false);
    for (const file of SHELL_FILES) {
      assert.doesNotMatch(code(file), /Testimonials/, `${file} still references Testimonials`);
    }
  });

  it('asserts no invented clients, learners, articles or prices', () => {
    for (const file of SHELL_FILES) {
      assert.doesNotMatch(code(file), FABRICATED, `${file} contains a fabricated claim`);
    }
  });

  it('has no signed-in state to fake', () => {
    for (const file of SHELL_FILES) {
      assert.doesNotMatch(
        code(file),
        /isLoggedIn|onLogout|onSuccess|sign out/i,
        `${file} still models an account`
      );
    }
  });

  it('loads nothing from a third party', () => {
    for (const file of SHELL_FILES) {
      assert.doesNotMatch(code(file), THIRD_PARTY, `${file} loads a third-party asset`);
    }
  });

  it('takes every number it prints from the catalog or the local store', () => {
    // Sections that show counts must read them, not type them in.
    const fromCatalog = [
      'src/landing/components/Hero.tsx',
      'src/landing/components/Features.tsx',
      'src/landing/components/Insights.tsx',
      'src/landing/components/WhyGrc.tsx',
      'src/landing/components/TrainingCatalog.tsx',
    ];
    for (const file of fromCatalog) {
      assert.match(code(file), /from '\.\.\/\.\.\/data\/catalog'/, `${file} does not read the catalog`);
    }

    // Anything that shows learner progress must read the store.
    const fromStore = [
      'src/landing/components/Achievements.tsx',
      'src/landing/components/Learn.tsx',
      'src/landing/components/ProgressReport.tsx',
      'src/landing/components/UserProfilePreview.tsx',
    ];
    for (const file of fromStore) {
      assert.match(code(file), /useProgress\(\)/, `${file} does not read the progress store`);
    }
  });

  it('labels the printable record as self-reported, not a certificate', () => {
    const report = code('src/landing/components/ProgressReport.tsx');
    assert.match(report, /self-reported/i);
    // `\s+` because JSX wraps this sentence across source lines; the rendered text is one
    // string either way, and the claim is what is being asserted, not the formatting.
    assert.match(report, /not an accredited\s+certificate/i);
  });

  it('keeps the dialog describing how things work, not a sign-up funnel', () => {
    const dialog = code('src/landing/components/JoinModal.tsx');
    assert.match(dialog, /no sign-up/i);
    assert.doesNotMatch(dialog, /password|credit card|per month|annual plan/i);
  });
});
