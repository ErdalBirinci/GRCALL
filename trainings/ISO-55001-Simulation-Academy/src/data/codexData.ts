import { CodexEntry } from '../types';

export const CODEX_ENTRIES: CodexEntry[] = [
  {
    id: 'asset',
    term: 'Asset',
    clause: 'Clause 3.1.1',
    definition: 'An item, thing or entity that has potential or actual value to an organization.',
    practicalExample: 'Physical machinery, IT servers, intellectual property, brand reputation, or real estate infrastructure.',
    examTip: 'Remember that value can be tangible or intangible, financial or non-financial.'
  },
  {
    id: 'asset-management',
    term: 'Asset Management',
    clause: 'Clause 3.3.3',
    definition: 'Coordinated activity of an organization to realize value from assets.',
    practicalExample: 'Balancing costs, risks, opportunities, and performance of physical assets over their entire life cycle.',
    examTip: 'It is about realizing value, not just maintaining equipment!'
  },
  {
    id: 'ams',
    term: 'Asset Management System (AMS)',
    clause: 'Clause 3.4.4',
    definition: 'Management system for asset management whose function is to establish the asset management policy and asset management objectives.',
    practicalExample: 'The integrated set of policies, processes, plans, and responsibilities that govern how assets are managed.',
    examTip: 'The AMS is the framework; asset management is the set of coordinated activities within that framework.'
  },
  {
    id: 'samp',
    term: 'Strategic Asset Management Plan (SAMP)',
    clause: 'Clause 4.4.1 & 6.2.2',
    definition: 'Documented information that specifies how organizational objectives are converted into asset management objectives.',
    practicalExample: 'A 5-to-10-year master plan detailing how the company will maintain, upgrade, and replace its fleet to meet corporate goals.',
    examTip: 'SAMP bridges top-level organizational strategy and day-to-day asset management plans.'
  },
  {
    id: 'lifecycle',
    term: 'Life Cycle',
    clause: 'Clause 3.1.3',
    definition: 'Stages involved in the management of an asset, from conception to disposal.',
    practicalExample: 'Plan -> Design -> Acquire/Build -> Commission -> Operate -> Maintain -> Decommission -> Dispose.',
    examTip: 'Total Cost of Ownership (TCO) considers all stages of the asset life cycle.'
  },
  {
    id: 'risk',
    term: 'Risk (in Asset Management)',
    clause: 'Clause 3.2.1',
    definition: 'Effect of uncertainty on objectives, often expressed in terms of a combination of the consequences of an event and the associated likelihood of occurrence.',
    practicalExample: 'The probability of a critical transformer blowing up multiplied by the financial and safety consequences of a blackout.',
    examTip: 'ISO 55001 requires organizations to manage risks related to asset failure, compliance, and financial loss.'
  },
  {
    id: 'context',
    term: 'Context of the Organization',
    clause: 'Clause 4',
    definition: 'Understanding internal and external issues that affect the organization ability to achieve the intended outcomes of its AMS.',
    practicalExample: 'Analyzing regulatory changes, aging workforce, competitor pressures, and internal plant condition.',
    examTip: 'Always start with Clause 4: determining internal and external stakeholder requirements.'
  },
  {
    id: 'leadership',
    term: 'Leadership & Commitment',
    clause: 'Clause 5',
    definition: 'Top management must demonstrate leadership and commitment with respect to the asset management system.',
    practicalExample: 'CEO allocating adequate budget for preventive maintenance and endorsing the Asset Management Policy.',
    examTip: 'Top management cannot fully delegate asset management accountability; they must lead from the top.'
  },
  {
    id: 'competence',
    term: 'Competence & Awareness',
    clause: 'Clause 7.2 & 7.3',
    definition: 'Ensuring that persons doing work under the organizations control are competent on the basis of appropriate education, training, or experience.',
    practicalExample: 'Certified technicians operating high-voltage switchgear with verified training records.',
    examTip: 'Training alone is not enough; competence must be evaluated for effectiveness.'
  },
  {
    id: 'moC',
    term: 'Management of Change (MoC)',
    clause: 'Clause 8.2',
    definition: 'Controlled process to evaluate and approve modifications to assets, systems, processes, or organizational structures before implementation.',
    practicalExample: 'Reviewing safety and reliability impacts before swapping a pump model on a chemical pipeline.',
    examTip: 'Uncontrolled changes are one of the leading causes of catastrophic asset failures.'
  },
  {
    id: 'performance',
    term: 'Performance Evaluation',
    clause: 'Clause 9',
    definition: 'Monitoring, measurement, analysis, evaluation, internal audit, and management review of the AMS.',
    practicalExample: 'Calculating Asset Availability, conducting annual ISO 55001 internal audits, and holding executive review meetings.',
    examTip: 'Clause 9 checks if your AMS is both suitable and effective.'
  },
  {
    id: 'continual-improvement',
    term: 'Continual Improvement',
    clause: 'Clause 10',
    definition: 'Recurring activity to enhance performance via corrective actions, preventive actions, and innovation.',
    practicalExample: 'Investigating root causes of bearing failures and updating lubrication schedules across all plants.',
    examTip: 'ISO 55001 does not demand perfection; it demands relentless continual improvement.'
  }
];
