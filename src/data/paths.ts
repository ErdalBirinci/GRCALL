/**
 * Learning paths: a recommended order through a subset of the catalog.
 *
 * This is editorial, not generated: the catalog knows what exists, not what belongs together.
 * Every slug here is checked against the catalog by `tests/paths.test.mjs`, so a renamed
 * training fails the suite instead of leaving a path with a dead step.
 */

export interface LearningPath {
  id: string;
  title: string;
  /** Short line shown under the title; says what the path is for, not what it certifies. */
  description: string;
  /** Accent used by the path card (the same names the training cards use). */
  theme: 'teal' | 'yellow' | 'violet' | 'red' | 'orange' | 'blue';
  slugs: string[];
}

export const PATHS: readonly LearningPath[] = [
  {
    id: 'privacy',
    title: 'Privacy & data protection',
    description: 'From GDPR foundations to national privacy regimes and a privacy management system.',
    theme: 'violet',
    slugs: [
      'GDPR-Comic-Quest',
      'DPDP-Act-2023-India---Training-Simulation',
      'LGPD-Hero-Brazil-Data-Protection-Quest',
      'PDPA-Master-Singapore-Data-Protection-Simulation',
      'PIPEDA-Guardian',
      'PIPL-Compliance-Quest',
      'ISO-27701-Master---Privacy-Training-Simulation',
    ],
  },
  {
    id: 'iso',
    title: 'ISO management systems',
    description: 'The ISO family in the order an auditor meets it: quality, environment, safety, security, continuity.',
    theme: 'teal',
    slugs: [
      'ISO-9001-Quality-Mastery-Simulation',
      'ISO-14001-Academy',
      'ISO-45001-OH-S-Master-Simulator',
      'ISO-27001-Chronicles',
      'ISO-22301-Resilience-Heroes-Training-Simulation',
      'ISO-37001-Illustrated-Compliance-Masterclass',
    ],
  },
  {
    id: 'resilience',
    title: 'Cyber resilience & incidents',
    description: 'Operational resilience rules, then the incident itself: breach, notification, recovery.',
    theme: 'red',
    slugs: [
      'DORA-The-Operational-Resilience-Protocol',
      'NIS2-Directive-Simulation',
      'NIS2-MEET-YOU',
      'Crisis-Protocol-RTO-Zero',
      'Cyber-Breach-Simulator',
      'Incident-Response-Regulatory-Notification',
    ],
  },
  {
    id: 'ai',
    title: 'AI governance',
    description: 'The AI Act, an AI management system, and the organisational dilemmas that follow.',
    theme: 'orange',
    slugs: [
      'EU-AI-Act-Compliance-Classification-Simulation',
      'Digital-Guardians-EU-AI-Act-Protocol',
      'ISO-42001-AIMS',
      'The-AI-Shadow-IT-Dilemma',
      'Neural-Net-Worth',
    ],
  },
  {
    id: 'audit',
    title: 'Audit & assurance',
    description: 'Evidence, clauses, reports: how an audit is actually run and defended.',
    theme: 'blue',
    slugs: [
      'AuditReady-ISMS',
      'Audit-Defense-Evidence-Gathering',
      'Clause-for-Alarm',
      'Splendid-ISO-lation',
      'SOC-It-To-Em',
      'TrustGuard-SOC-2-Mastery',
    ],
  },
  {
    id: 'risk',
    title: 'Risk & decision-making',
    description: 'Risk frameworks, boardroom defence and the trade-offs behind a risk decision.',
    theme: 'yellow',
    slugs: [
      'ISO-31000-Risk-Academy',
      'Master-Of-Risk',
      'Quantitative-Risk-Analyst-Boardroom-Defense',
    ],
  },
];

export const PATHS_BY_SLUG = (() => {
  const map = new Map<string, LearningPath[]>();
  for (const path of PATHS) {
    for (const slug of path.slugs) {
      const list = map.get(slug) ?? [];
      list.push(path);
      map.set(slug, list);
    }
  }
  return map;
})();

export function pathsForSlug(slug: string): LearningPath[] {
  return PATHS_BY_SLUG.get(slug) ?? [];
}
