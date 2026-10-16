export interface CommunityNote {
  id: string;
  authorName: string;
  authorRole: string;
  avatarBg: string;
  avatarEmoji: string;
  chapterPassed: string; // e.g. "Chapter 1: PII Foundations" or "Lead Auditor Exam"
  noteText: string;
  isoClauseTip?: string;
  timeAgo: string;
  upvotes: number;
  userUpvoted?: boolean;
  isUserSubmission?: boolean;
}

export const INITIAL_COMMUNITY_NOTES: CommunityNote[] = [
  {
    id: 'note-1',
    authorName: 'Elena Rostova',
    authorRole: 'Information Security Officer • Berlin',
    avatarBg: 'bg-rose-400',
    avatarEmoji: '👩‍💻',
    chapterPassed: 'Chapter 1: PII Identification',
    noteText: 'Just cleared Chapter 1! Remember: IP logs and cookie IDs are INDIRECT PII under Clause 8.2 even if you salt them. Don’t lose points like I did on round 1!',
    isoClauseTip: 'ISO 29151 Clause 8.2 — Indirect Identifiers',
    timeAgo: '8 mins ago',
    upvotes: 42,
  },
  {
    id: 'note-2',
    authorName: 'Kenji Sato',
    authorRole: 'Compliance Lead • Tokyo',
    avatarBg: 'bg-emerald-400',
    avatarEmoji: '👨‍💼',
    chapterPassed: 'Chapter 2: Consent & Dark Patterns',
    noteText: 'Pre-ticked opt-in checkboxes are the biggest trap in privacy audits! Always make opt-in toggles explicit and defaulted to OFF.',
    isoClauseTip: 'ISO 29151 Clause 6.2 — Unbundled Consent',
    timeAgo: '24 mins ago',
    upvotes: 89,
  },
  {
    id: 'note-3',
    authorName: 'Aisha Patel',
    authorRole: 'Full Stack Engineer • London',
    avatarBg: 'bg-yellow-400',
    avatarEmoji: '🚀',
    chapterPassed: 'Chapter 4: Cryptographic Safeguards',
    noteText: 'App-layer log masking saved our audit team! Infrastructure disk encryption alone doesn’t protect JWT tokens from leaking into CloudWatch logs.',
    isoClauseTip: 'ISO 29151 Clause 10.1 — Redaction in Logs',
    timeAgo: '1 hour ago',
    upvotes: 64,
  },
  {
    id: 'note-4',
    authorName: 'Diego Morales',
    authorRole: 'DPO Candidate • Madrid',
    avatarBg: 'bg-purple-400',
    avatarEmoji: '⚖️',
    chapterPassed: 'Chapter 5: Incident Management',
    noteText: 'Never delay breach notifications to polish PR press releases. 72 hours is strict, and containment starts the second discovery happens!',
    isoClauseTip: 'ISO 29151 Clause 16.1 — Incident Reporting',
    timeAgo: '3 hours ago',
    upvotes: 112,
  },
  {
    id: 'note-5',
    authorName: 'Sofia Lindqvist',
    authorRole: 'AI Ethics Lead • Stockholm',
    avatarBg: 'bg-cyan-400',
    avatarEmoji: '🤖',
    chapterPassed: 'Chapter 6: Biometric & AI Privacy',
    noteText: 'Edge kiosk biometrics still require a full PIA! Storing face vectors on-device doesn’t bypass mandatory privacy impact documentation.',
    isoClauseTip: 'ISO 29151 Clause 11.1 — Biometric Controls',
    timeAgo: '5 hours ago',
    upvotes: 78,
  },
  {
    id: 'note-6',
    authorName: 'David Chen',
    authorRole: 'Lead Privacy Auditor • Singapore',
    avatarBg: 'bg-indigo-400',
    avatarEmoji: '🎓',
    chapterPassed: 'ISO 29151 Lead Auditor Exam',
    noteText: 'PASSED THE FINAL CERTIFICATION EXAM! 💯 The scenario-based decision trees in this simulator are ridiculously realistic. Best of luck to everyone studying!',
    isoClauseTip: 'Certified ISO 29151 Privacy Auditor',
    timeAgo: '7 hours ago',
    upvotes: 215,
  },
];
