import { Character } from '../types';

export const CHARACTERS: Record<string, Character> = {
  captain_privacy: {
    id: 'captain_privacy',
    name: 'Captain Privacy (ISO Agent)',
    roleTitle: 'PIMS Lead Superhero & ISO Specialist',
    avatarColor: 'bg-cyan-500 text-slate-900 border-slate-900',
    iconName: 'ShieldCheck',
    quote: 'Data protection is not a burden—it is a superpower!',
    description: 'Guiding organizations through ISO/IEC 27701 certification with high-voltage clarity and unshakeable compliance standards.'
  },
  dpo_diana: {
    id: 'dpo_diana',
    name: 'DPO Diana',
    roleTitle: 'Chief Data Protection Officer',
    avatarColor: 'bg-amber-400 text-slate-900 border-slate-900',
    iconName: 'UserCheck',
    quote: 'Every byte of PII represents a human life. Guard it fiercely!',
    description: 'Expert in PII Principal Rights, Consent management, and regulatory compliance (GDPR, CCPA, ISO 27701 Clause 7).'
  },
  auditor_vance: {
    id: 'auditor_vance',
    name: 'Lead Auditor Vance',
    roleTitle: 'ISO 27701 Senior Assessor',
    avatarColor: 'bg-emerald-400 text-slate-900 border-slate-900',
    iconName: 'ClipboardCheck',
    quote: 'Show me the documented evidence, or it did not happen!',
    description: 'Analytical lead auditor who evaluates non-conformities, root-cause analyses, and management system effectiveness.'
  },
  dev_derek: {
    id: 'dev_derek',
    name: 'Dev Derek',
    roleTitle: 'Lead Software & Cloud Architect',
    avatarColor: 'bg-purple-400 text-slate-900 border-slate-900',
    iconName: 'Code',
    quote: 'Privacy by Design? We build encryption into the code pipelines!',
    description: 'Builds systems with pseudonymization, zero-trust access control, and automated data minimization.'
  },
  processor_pete: {
    id: 'processor_pete',
    name: 'Processor Pete',
    roleTitle: 'SaaS Sub-Processor Manager',
    avatarColor: 'bg-rose-400 text-slate-900 border-slate-900',
    iconName: 'Server',
    quote: 'We process PII strictly on documented instructions from our Controller!',
    description: 'Specialist in Clause 8 processor requirements, sub-processor vetting, and contractual data processing agreements.'
  },
  shadow_leak: {
    id: 'shadow_leak',
    name: 'The Data Leak Spectre',
    roleTitle: 'Cyber Threat & Insider Risk',
    avatarColor: 'bg-rose-600 text-white border-slate-900',
    iconName: 'AlertTriangle',
    quote: 'Unencrypted backup tapes and missing DPIAs are my favorite playground!',
    description: 'Represents compliance failures, unauthorized disclosures, and privacy breaches waiting to happen.'
  }
};
