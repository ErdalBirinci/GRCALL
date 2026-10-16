export interface DailyMission {
  id: string;
  title: string;
  chapterNumber: number;
  isoClause: string;
  pointsReward: number;
  estimatedMinutes: number;
  objective: string;
  reflectionPrompt: string;
  keyTakeaway: string;
}

export const DAILY_MISSIONS: DailyMission[] = [
  {
    id: 'm1',
    title: 'PII Identification & Classification Run',
    chapterNumber: 1,
    isoClause: 'ISO 29151 Clause 5.2',
    pointsReward: 50,
    estimatedMinutes: 5,
    objective: 'Distinguish direct PII (e.g., SSN, biometric hash) from indirect PII (e.g., IP addresses, device identifiers) in raw server payloads.',
    reflectionPrompt: 'Why is an IP address considered PII under ISO 29151 even when not paired with a user’s legal name?',
    keyTakeaway: 'In modern distributed applications, any metadata that can be linked back to an individual via reasonable effort is legally protected PII.',
  },
  {
    id: 'm2',
    title: 'Consent & Anti-Dark Pattern Audit',
    chapterNumber: 2,
    isoClause: 'ISO 29151 Clause 6.2',
    pointsReward: 60,
    estimatedMinutes: 7,
    objective: 'Audit user registration forms for pre-checked boxes, hidden opt-outs, or coercive language ("Confirmshaming").',
    reflectionPrompt: 'How does unbundled, granular consent protect both the user and Nova Corp from regulatory fines?',
    keyTakeaway: 'Consent must be freely given, specific, informed, and unambiguous. Pre-selected checkboxes violate ISO 29151 principles.',
  },
  {
    id: 'm3',
    title: 'Data Minimization & Purge Verification',
    chapterNumber: 3,
    isoClause: 'ISO 29151 Clause 7.1',
    pointsReward: 50,
    estimatedMinutes: 6,
    objective: 'Review data retention schedules and verify automated destruction of expired customer logs.',
    reflectionPrompt: 'What risks arise when an enterprise retains raw transaction logs indefinitely past their accounting lifecycle?',
    keyTakeaway: 'Retaining unnecessary data increases breach exposure, storage overhead, and liability. Delete PII as soon as the purpose expires.',
  },
  {
    id: 'm4',
    title: 'Access Control & Zero-Trust Matrix Check',
    chapterNumber: 4,
    isoClause: 'ISO 29151 Clause 8.1',
    pointsReward: 70,
    estimatedMinutes: 8,
    objective: 'Verify that customer service representatives only hold read-only masked views instead of full database access.',
    reflectionPrompt: 'How does Multi-Factor Authentication (MFA) combined with Role-Based Access Control (RBAC) enforce Zero-Trust for PII?',
    keyTakeaway: 'Principle of Least Privilege: No employee should access PII beyond what is strictly necessary to perform their immediate assigned duty.',
  },
  {
    id: 'm5',
    title: 'Breach Response & 72-Hour SLA Simulation',
    chapterNumber: 5,
    isoClause: 'ISO 29151 Clause 16.1',
    pointsReward: 80,
    estimatedMinutes: 10,
    objective: 'Simulate a unauthorized API breach, isolate compromised endpoints, and draft notification alerts for affected principals.',
    reflectionPrompt: 'Why is speed and transparent communication critical during the first 72 hours of a PII security incident?',
    keyTakeaway: 'Early detection and rapid containment reduce harm to data subjects and fulfill mandatory regulatory reporting timelines.',
  },
  {
    id: 'm6',
    title: 'Privacy Impact Assessment (PIA) Workbench',
    chapterNumber: 6,
    isoClause: 'ISO 29151 Clause 6.1',
    pointsReward: 90,
    estimatedMinutes: 9,
    objective: 'Conduct a formal PIA before introducing a new AI-powered facial recognition or behavioral analytics feature.',
    reflectionPrompt: 'How does completing a PIA prior to software deployment prevent catastrophic privacy redesigns later in production?',
    keyTakeaway: 'Privacy Impact Assessments embed privacy controls into the SDLC lifecycle before lines of code are written.',
  },
];
