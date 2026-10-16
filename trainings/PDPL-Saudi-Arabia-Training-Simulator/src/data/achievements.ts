import { Badge } from '../types';

export const BADGES: Record<string, Badge> = {
  SCOPE_MASTER: {
    id: 'SCOPE_MASTER',
    title: 'PDPL Scope Pioneer',
    description: 'Mastered territorial scope & classified personal vs sensitive data under Article 1.',
    icon: '🧭',
    category: 'Story'
  },
  CONSENT_CHAMPION: {
    id: 'CONSENT_CHAMPION',
    title: 'Explicit Consent Guardian',
    description: 'Eliminated pre-checked boxes and built fully compliant opt-in flows under Article 6.',
    icon: '✍️',
    category: 'Skill'
  },
  RIGHTS_DEFENDER: {
    id: 'RIGHTS_DEFENDER',
    title: 'Data Rights Defender',
    description: 'Handled complex Data Subject Requests (DSR) within statutory 30-day deadlines.',
    icon: '🛡️',
    category: 'Skill'
  },
  ROPA_ARCHITECT: {
    id: 'ROPA_ARCHITECT',
    title: 'RoPA & DPIA Architect',
    description: 'Structured comprehensive Record of Processing Activities and high-risk DPIA evaluations.',
    icon: '📋',
    category: 'Story'
  },
  BREACH_HERO: {
    id: 'BREACH_HERO',
    title: '72-Hour Breach Crisis Hero',
    description: 'Successfully navigated a major security breach, notifying SDAIA within 72 hours.',
    icon: '🚨',
    category: 'Mastery'
  },
  CROSS_BORDER_NAVIGATOR: {
    id: 'CROSS_BORDER_NAVIGATOR',
    title: 'Cross-Border Transfer Specialist',
    description: 'Executed lawful international transfers using Standard Contractual Clauses (SCC).',
    icon: '🌐',
    category: 'Skill'
  },
  ADTECH_COMPLIANT: {
    id: 'ADTECH_COMPLIANT',
    title: 'Ethical Marketing Guru',
    description: 'Protected consumer privacy during direct marketing campaigns under Article 11.',
    icon: '🎯',
    category: 'Skill'
  },
  SDAIA_AUDIT_PASS: {
    id: 'SDAIA_AUDIT_PASS',
    title: 'SDAIA Gold Shield',
    description: 'Passed an unannounced SDAIA compliance audit with ZERO administrative fines!',
    icon: '🏅',
    category: 'Mastery'
  },
  PDPL_CERTIFIED_EXPERT: {
    id: 'PDPL_CERTIFIED_EXPERT',
    title: 'PDPL Grand Compliance Specialist',
    description: 'Achieved top marks on the Capstone Master Audit & Certification Exam!',
    icon: '🎓',
    category: 'Mastery'
  }
};
