#!/usr/bin/env node
/**
 * Build data/catalog.json — the single source of truth that wires every training
 * into the GRCALL shell.
 *
 * Three inputs are joined:
 *   1. trainings/<slug>/              — the vendored training applications
 *   2. data/upstream-catalog.json     — the human-curated categories/titles/tags
 *                                       that the legacy grchub.eu portal used
 *   3. the GRCHub landing page        — whose framework names (Glossary.tsx and the
 *                                       regulatory copy in Features/Roadmap/Progress)
 *                                       are matched against each training
 *
 * Output entries are consumed by src/data/catalog.ts and the training hub UI.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TRAININGS = path.join(ROOT, 'trainings');
const LANDING_SRC = path.join(ROOT, 'src', 'landing');

/**
 * Where the finished site is mounted: `/` normally, `/GRCALL-demo/` on a GitHub Pages project
 * host. A training's `href` is a real URL the shell links to and saves offline, so it has to
 * carry the mount point; `route` deliberately does not, because it is an application path that
 * `navigate()` prefixes for us. Same normalisation as `vite.config.ts`.
 */
const RAW_BASE = process.env.GRCALL_BASE_PATH ?? '/';
const SITE_BASE =
  RAW_BASE === '/' || RAW_BASE === '' ? '/' : `/${RAW_BASE.replace(/^\/+|\/+$/g, '')}/`;

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));

/* ------------------------------------------------------------------ landing page terms */

/**
 * Framework / regulation names that the landing page itself talks about. Each entry
 * records exactly where on the landing page the name appears, so the catalog can show
 * "this training covers a term the home page promises".
 */
const LANDING_TERMS = [
  { label: 'GDPR', where: 'Glossary, Roadmap, Features, FAQ', patterns: [/\bgdpr\b/i, /\bkvkk\b/i] },
  { label: 'CCPA', where: 'Glossary, Roadmap, Features, Achievements', patterns: [/\bccpa\b/i, /california consumer privacy/i] },
  { label: 'ISO 27001', where: 'Glossary, TrainingCatalog', patterns: [/iso[\s/]*27001\b/i, /\bisms\b/i, /iso 27000/i, /lumina/i, /splendid iso/i] },
  { label: 'ISO', where: 'Roadmap, Features, FAQ', patterns: [/\biso\b/i] },
  { label: 'PCI DSS', where: 'Glossary', patterns: [/pci[\s-]*dss/i, /\bpci\b/i, /cardholder/i] },
  { label: 'ERM', where: 'Glossary', patterns: [/\berm\b/i, /enterprise risk/i, /risk management/i, /iso 31000/i] },
  { label: 'ESG', where: 'Glossary, Insights', patterns: [/\besg\b/i, /sustainab/i, /environmental management/i, /iso 14001/i, /iso 14064/i, /iso 26001/i, /social responsibility/i, /climate/i] },
  { label: 'AML', where: 'Glossary', patterns: [/\baml\b/i, /anti-money/i, /anti-bribery/i, /iso 37001/i, /bribery/i] },
  { label: 'KYC', where: 'Glossary', patterns: [/\bkyc\b/i, /know your customer/i, /\bcdd\b/i] },
  { label: 'SOX', where: 'Glossary', patterns: [/\bsox\b/i, /sarbanes/i, /financial reporting/i] },
  { label: 'BCP', where: 'Glossary', patterns: [/\bbcp\b/i, /business continuity/i, /iso 22301/i, /disaster recovery/i, /\brto\b/i] },
  { label: 'COSO', where: 'Training module card ("Risk Management Frameworks and COSO")', patterns: [/\bcoso\b/i, /internal control/i] },
  { label: 'Risk Assessment', where: 'Roadmap step 2, Features', patterns: [/risk assess/i, /risk analy/i, /\bfair\b/i, /\brisk\b/i] },
  { label: 'Compliance Frameworks', where: 'Roadmap step 3', patterns: [/compliance/i, /framework/i, /\bgrc\b/i] },
  { label: 'Audit Preparation', where: 'Features, Achievements', patterns: [/audit/i, /evidence/i, /assurance/i] },
  { label: 'Advanced Governance', where: 'Roadmap step 4', patterns: [/governance/i, /\bcissp\b/i, /\bcism\b/i, /\bcrisc\b/i, /\bcisa\b/i] },
  { label: 'Data Protection', where: 'Glossary, Features, JoinModal', patterns: [/privacy/i, /personal data/i, /data protection/i, /\bpii\b/i] },
];

/** Acronyms actually declared in the landing page glossary, extracted from its source. */
function landingGlossaryAcronyms() {
  const file = path.join(LANDING_SRC, 'components', 'Glossary.tsx');
  if (!fs.existsSync(file)) return [];
  const src = fs.readFileSync(file, 'utf8');
  return [...src.matchAll(/acronym:\s*"([^"]+)"/g)].map((m) => m[1]);
}

/* ------------------------------------------------------------------ matching helpers */

const STOP = new Set(['the', 'a', 'an', 'of', 'and', 'for', 'to', 'in', 'on', 'with', 'comic', 'simulation', 'simulator', 'training', 'master', 'academy', 'masterclass', 'mastery', 'quest', 'chronicles', 'compliance']);

const tokens = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9+& ]+/g, ' ')
    .split(/\s+/)
    .filter((t) => t && !STOP.has(t));

const key = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');

function jaccard(a, b) {
  const A = new Set(a);
  const B = new Set(b);
  if (!A.size || !B.size) return 0;
  let inter = 0;
  for (const t of A) if (B.has(t)) inter += 1;
  return inter / new Set([...A, ...B]).size;
}

/** Curated entries whose upstream URL cannot be matched automatically. */
const MANUAL_MATCHES = {
  'To Be A ....?': 'To-Be-A',
  'ISO 21434 Academy': 'ISO-21434-Academy',
  'M365 Security Simulator': 'M365-Security-Simulator',
  'EU AI Act Compliance & Classification Simulation': 'EU-AI-Act-Compliance-Classification-Simulation',
  'ISO 27701 Master - Privacy Training Simulation': 'ISO-27701-Master---Privacy-Training-Simulation',
  'PIPL Compliance Quest': 'PIPL-Compliance-Quest',
  'PCI-DSS: The Compliance Chronicles': 'PCI-DSS-The-Compliance-Chronicles',
  'Terms of In-security': 'Terms-of-In-security',
  'CloudComply: The GRC Sandbox': 'CloudComply-The-GRC-Sandbox',
  'ISO 27001 Chronicles': 'ISO-27001-Chronicles',
  'NESA UAE Cybersecurity Training Simulator': 'NESA-UAE-Cybersecurity-Training-Simulator',
  'IEC 62443: Cyber Guardian Simulation': 'IEC-62443-Cyber-Guardian-Simulation',
  'Policy Exception & Business Unit Conflict Management': 'Policy-Exception-Business-Unit-Conflict-Management',
  'TPRM & Third-Party Vendor Risk Assessment': 'TPRM-Third-Party-Vendor-Risk-Assessment',
  'Quantitative Risk Analyst: Boardroom Defense': 'Quantitative-Risk-Analyst-Boardroom-Defense',
  'Incident Response & Regulatory Notification': 'Incident-Response-Regulatory-Notification',
  'Crisis Protocol: RTO Zero': 'Crisis-Protocol-RTO-Zero',
  'Lumina: ISMS Architect': 'Lumina-The-ISMS-Architect',
  'Core Guard: The Prompt Defender': 'CoreGuard-The-Prompt-Defender',
  'Wazuh Warden': 'Wazuh-Warden',
  'SOC It To \'Em': 'SOC-It-To-Em',
  'DPDP Act 2023 India - Training Simulation': 'DPDP-Act-2023-India---Training-Simulation',
  'ISO 22301 Resilience Heroes Training Simulation': 'ISO-22301-Resilience-Heroes-Training-Simulation',
  'ISO 27017 & 27018 Master Training Simulation': 'ISO-27017-27018-Master-Training-Simulation',
  'ISO 9001 Quality Mastery Simulation': 'ISO-9001-Quality-Mastery-Simulation',
  'ISO 37001 Illustrated Compliance Masterclass': 'ISO-37001-Illustrated-Compliance-Masterclass',
  'ISO 29151:2026 Privacy Protection Simulator': 'ISO-29151-2026-Privacy-Protection-Simulator',
  'PDPA Master: Singapore Data Protection Simulation': 'PDPA-Master-Singapore-Data-Protection-Simulation',
  'IRAP & ISM Cyber Assessor Training Simulator': 'IRAP-ISM-Cyber-Assessor-Training-Simulator',
  'K-ISMS & ISMS-P Masterclass Simulation': 'K-ISMS-ISMS-P-Masterclass-Simulation',
  'CyberLaw Academy: IT Act & DPDP Mastery': 'CyberLaw-Academy-IT-Act-DPDP-Mastery',
  'LGPD Hero: Brazil Data Protection Quest': 'LGPD-Hero-Brazil-Data-Protection-Quest',
  'Master of Risk': 'Master-Of-Risk',
};

/* ------------------------------------------------------------------ build */

const upstreamName = (() => {
  const p = path.join(ROOT, 'data', 'upstream-metadata.json');
  return fs.existsSync(p) ? readJson(p) : {};
})();

const slugs = fs
  .readdirSync(TRAININGS, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort();

const upstream = readJson(path.join(ROOT, 'data', 'upstream-catalog.json'));

const curated = [];
for (const cat of upstream) {
  if (cat.games?.length) {
    for (const g of cat.games) curated.push({ category: cat.name, ...g });
  } else if (cat.url) {
    curated.push({ category: 'Executive Scenarios & Certifications', title: cat.name, description: '', url: cat.url, tags: [] });
  }
}

const bySlug = new Map(slugs.map((s) => [s, { slug: s, curated: null }]));

// explicit overrides first
for (const [title, slug] of Object.entries(MANUAL_MATCHES)) {
  const entry = bySlug.get(slug);
  const match = curated.find((c) => c.title === title);
  if (entry && match) {
    entry.curated = match;
    match.__slug = slug;
  }
}

// fuzzy pass for the rest
for (const c of curated) {
  if (c.__slug) continue;
  let best = null;
  let bestScore = 0;
  for (const slug of slugs) {
    if (c.__slug) break;
    const entry = bySlug.get(slug);
    if (entry.curated) continue;
    const meta = upstreamName[slug] || {};
    const urlKey = key((c.url || '').replace(/^https?:\/\//, '').replace(/\.ai\.studio.*$/, ''));
    const slugKey = key(slug);
    let score = 0;
    if (urlKey && urlKey === slugKey) score = 1;
    score = Math.max(
      score,
      0.85 * jaccard(tokens(c.title), tokens(meta.name || slug)) +
        0.15 * jaccard(tokens(c.title), tokens(slug))
    );
    if (score > bestScore) {
      bestScore = score;
      best = slug;
    }
  }
  if (best && bestScore >= 0.5) {
    bySlug.get(best).curated = c;
    c.__slug = best;
  } else {
    console.warn(`! unmatched curated entry (best ${bestScore.toFixed(2)}): "${c.title}"`);
  }
}

const unmatchedTrainings = [...bySlug.values()].filter((e) => !e.curated).map((e) => e.slug);
if (unmatchedTrainings.length) {
  console.warn(`! trainings without curated metadata: ${unmatchedTrainings.join(', ')}`);
}

/* ------------------------------------------------------------------ emit */

const catalog = [...bySlug.values()].map(({ slug, curated: c }) => {
  const meta = upstreamName[slug] || {};
  const title = c?.title || meta.name || slug.replace(/-/g, ' ');
  const description = c?.description || meta.description || '';
  const tags = c?.tags || [];
  const haystack = [title, description, slug, tags.join(' ')].join(' ');
  const landingTerms = LANDING_TERMS.filter((t) => t.patterns.some((p) => p.test(haystack))).map((t) => t.label);
  const roles = tags.filter((t) => ['Intern', 'Junior', 'Specialist', 'Senior', 'Manager', 'Lead Auditor'].includes(t));
  return {
    slug,
    repo: `GRCHUB-NATION/${slug}`,
    title,
    description,
    category: c?.category || 'Compliance, Risk & Governance',
    tags: tags.filter((t) => !roles.includes(t)),
    roles,
    landingTerms,
    theme: c?.colorTheme || 'teal',
    badge: c?.badge || null,
  };
});

catalog.sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title));

const categories = [...new Set(catalog.map((c) => c.category))];

// A training is only launchable once its bundle exists under public/t/<slug>/.
const buildReportFile = path.join(ROOT, 'data', 'build-report.json');
const failedSlugs = new Set(
  fs.existsSync(buildReportFile) ? (readJson(buildReportFile).failed ?? []).map((f) => f.slug) : []
);
/**
 * Editorial content review dates and minute estimates.
 *
 * These cannot be generated: a bundle's mtime says when it was compiled, not when a human last
 * checked the regulation it teaches. The file is intentionally sparse — an omitted training is
 * reported as "not recorded" instead of being given an inferred date.
 */
const reviewFile = path.join(ROOT, 'src', 'data', 'content-review.json');
const reviewMeta = new Map();
if (fs.existsSync(reviewFile)) {
  const payload = readJson(reviewFile);
  const entries = payload?.trainings && typeof payload.trainings === 'object' ? payload.trainings : {};
  for (const [slug, meta] of Object.entries(entries)) {
    const reviewed =
      typeof meta?.reviewed === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(meta.reviewed)
        ? meta.reviewed
        : null;
    const minutes =
      typeof meta?.minutes === 'number' && Number.isFinite(meta.minutes) && meta.minutes >= 5 && meta.minutes <= 600
        ? Math.round(meta.minutes)
        : null;
    if (reviewed || minutes) reviewMeta.set(slug, { reviewed, minutes });
  }
}

/**
 * Which trainings report their own finish.
 *
 * The reviewed table in `src/data/completion-probes.json` is the source of truth; the flag is
 * copied onto the catalog entry so a card can show it without every page importing the probe
 * table (and its evidence strings) into the landing bundle.
 */
const probesFile = path.join(ROOT, 'src', 'data', 'completion-probes.json');
const probeSlugs = new Set(
  fs.existsSync(probesFile)
    ? JSON.parse(fs.readFileSync(probesFile, 'utf8')).map((entry) => entry.slug)
    : []
);

/**
 * The storage keys a training writes, read from its own sources.
 *
 * The shell needs this to tell a started run from a finished one: `visited` only says a route
 * was opened, while these keys say the simulation actually saved something. Literal
 * `localStorage.getItem/setItem('key')` calls are the only form that can be attributed to one
 * training; dynamically built keys stay out rather than being guessed.
 */
function sessionKeysFor(slug) {
  const found = new Set();
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (!/\.(tsx?|jsx?|mjs)$/.test(entry.name)) continue;
      const text = fs.readFileSync(full, 'utf8');
      for (const match of text.matchAll(/localStorage\.(?:getItem|setItem)\(\s*['"`]([^'"`$]{1,120})['"`]/g)) {
        const key = match[1];
        if (!key.startsWith('grcall:')) found.add(key);
      }
    }
  };
  try {
    walk(path.join(ROOT, 'trainings', slug));
  } catch {
    return [];
  }
  return [...found].sort();
}

for (const entry of catalog) {
  const bundle = path.join(ROOT, 'public', 't', entry.slug, 'index.html');
  const built = fs.existsSync(bundle) ? fs.statSync(bundle) : null;
  entry.available = Boolean(built) && !failedSlugs.has(entry.slug);
  // When the bundle was compiled. This is not a content review date; the card and the detail
  // dialog label it as a build date and read the review date from the editorial file.
  entry.builtAt = built ? new Date(built.mtimeMs).toISOString() : null;
  entry.contentReviewedAt = reviewMeta.get(entry.slug)?.reviewed ?? null;
  entry.estimatedMinutes = reviewMeta.get(entry.slug)?.minutes ?? null;
  entry.reportsCompletion = probeSlugs.has(entry.slug);
  entry.sessionKeys = sessionKeysFor(entry.slug);
  entry.href = `${SITE_BASE}t/${entry.slug}/`;
  entry.route = `/trainings/${encodeURIComponent(entry.slug)}`;
}

fs.mkdirSync(path.join(ROOT, 'data'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'data', 'catalog.json'), `${JSON.stringify(catalog, null, 2)}\n`);

const glossary = landingGlossaryAcronyms();
const summary = {
  trainingCount: catalog.length,
  categoryCount: categories.length,
  categories,
  landingPageTerms: LANDING_TERMS.map((t) => ({ label: t.label, where: t.where })),
  landingGlossaryAcronyms: glossary,
};
fs.writeFileSync(path.join(ROOT, 'data', 'catalog-summary.json'), `${JSON.stringify(summary, null, 2)}\n`);

// Emit a typed module so the shell imports the catalog without JSON-module config.
const tsModule = `/*
 * AUTO-GENERATED by scripts/build-catalog.mjs — do not edit by hand.
 * Regenerate with: npm run build:catalog
 */

export interface Training {
  /** Directory name under trainings/, also the upstream repository name. */
  slug: string;
  /** Upstream repository, e.g. GRCHUB-NATION/GDPR-Comic-Quest. */
  repo: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  /** Seniority/role tags curated upstream. */
  roles: string[];
  /** Framework names that also appear on the GRCHub landing page. */
  landingTerms: string[];
  theme: string;
  badge: string | null;
  /** Absolute path of the built training bundle. */
  href: string;
  /** In-app route that opens the training inside the GRCALL shell. */
  route: string;
  /** False when the bundle is missing, i.e. that training failed to build. */
  available: boolean;
  /** ISO timestamp of the bundle's last build, or null when there is no bundle. */
  builtAt: string | null;
  /**
   * ISO date a human last checked the training's regulation content, or null when the review is
   * not recorded. Deliberately separate from builtAt: a rebuild does not review anything.
   */
  contentReviewedAt: string | null;
  /** Editorial estimate in minutes, or null when nobody has entered one. */
  estimatedMinutes: number | null;
  /** True when the simulation records its own finish and the shell can auto-mark it. */
  reportsCompletion: boolean;
  /**
   * Literal localStorage keys this training writes, from its own sources. Used to tell whether
   * a run has saved answers, and to clear exactly those keys on request.
   */
  sessionKeys: string[];
}

export interface CatalogSummary {
  trainingCount: number;
  categoryCount: number;
  categories: string[];
  landingPageTerms: { label: string; where: string }[];
  landingGlossaryAcronyms: string[];
}

export const CATEGORIES = ${JSON.stringify(categories, null, 2)} as const;

export const TRAININGS: readonly Training[] = ${JSON.stringify(catalog, null, 2)};

export const CATALOG_SUMMARY: CatalogSummary = ${JSON.stringify(summary, null, 2)};

export const TRAININGS_BY_SLUG = new Map(TRAININGS.map((t) => [t.slug, t]));

export const TRAININGS_BY_CATEGORY = CATEGORIES.map((category) => ({
  category,
  trainings: TRAININGS.filter((t) => t.category === category),
}));
`;

const tsDir = path.join(ROOT, 'src', 'data');
fs.mkdirSync(tsDir, { recursive: true });
fs.writeFileSync(path.join(tsDir, 'catalog.ts'), tsModule);

// Human-readable map: which landing-page names each training answers.
const cell = (s) => String(s).replace(/\|/g, '\\|');
const mapLines = [
  '<!-- AUTO-GENERATED by scripts/build-catalog.mjs — do not edit by hand. -->',
  '',
  '# Training map',
  '',
  `All ${catalog.length} trainings in the GRCHUB-NATION organization, mapped to the framework names`,
  'that appear on the GRCHub landing page and to the category curated upstream.',
  '',
  '`Landing page terms` lists the names the home page itself uses (its glossary and its',
  'regulatory copy) that this training covers. `Build` reports whether the last',
  '`npm run build:trainings` produced a launchable bundle.',
  '',
  '| Training | Category | Landing page terms | Roles | Build |',
  '| --- | --- | --- | --- | --- |',
];
for (const t of catalog) {
  mapLines.push(
    `| [${cell(t.title)}](../trainings/${t.slug}) | ${cell(t.category)} | ${
      t.landingTerms.length ? t.landingTerms.map(cell).join(', ') : '—'
    } | ${t.roles.length ? t.roles.map(cell).join(', ') : '—'} | ${t.available ? 'ok' : 'failed'} |`
  );
}
mapLines.push(
  '',
  '## Landing page names with no matching training',
  '',
  (() => {
    const covered = new Set(catalog.flatMap((t) => t.landingTerms));
    const gap = LANDING_TERMS.map((t) => t.label).filter((l) => !covered.has(l));
    return gap.length ? gap.map((l) => `- ${l}`).join('\n') : '- none';
  })(),
  ''
);
fs.mkdirSync(path.join(ROOT, 'docs'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'docs', 'TRAINING-MAP.md'), `${mapLines.join('\n')}\n`);

const unavailable = catalog.filter((c) => !c.available).map((c) => c.slug);
console.log(`\nCatalog: ${catalog.length} trainings in ${categories.length} categories`);
console.log(
  `Bundles available: ${catalog.length - unavailable.length}/${catalog.length}` +
    (unavailable.length ? ` (missing: ${unavailable.join(', ')})` : '')
);
console.log(`Landing page terms matched: ${[...new Set(catalog.flatMap((c) => c.landingTerms))].sort().join(', ')}`);
console.log(`Landing glossary acronyms found in source: ${glossary.join(', ')}`);
