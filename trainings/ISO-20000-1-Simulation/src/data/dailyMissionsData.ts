import { DailyMission } from '../types';

export const DAILY_MISSIONS: DailyMission[] = [
  {
    id: 'dm-1',
    title: 'Emergency Change Protocol',
    clauseRef: 'ISO 20000-1:2018 Clause 8.5.1.3',
    scenario: 'A major payment database cluster went offline during peak business hours. The Lead DBA proposes an emergency index configuration patch without standard CAB approval.',
    question: 'How should Captain ISO handle this emergency change according to Clause 8.5.1.3?',
    options: [
      {
        text: 'Bypass all change records completely to prioritize rapid recovery speed.',
        isCorrect: false,
        feedback: 'Incorrect! Emergency changes must still be recorded, documented, and reviewed post-implementation.'
      },
      {
        text: 'Execute under the designated Emergency Change procedure with expedited approval, then perform post-implementation review.',
        isCorrect: true,
        feedback: 'Spot on! Clause 8.5.1.3 requires a documented emergency change procedure with post-implementation review.'
      },
      {
        text: 'Wait 3 business days for the next weekly Change Advisory Board (CAB) meeting.',
        isCorrect: false,
        feedback: 'Incorrect! Delayed recovery violates availability targets and business continuity objectives.'
      }
    ],
    explanation: 'Clause 8.5.1.3 mandates defined procedures for emergency changes, ensuring speed without sacrificing audit traceability and post-incident verification.',
    xpReward: 100,
    smsImpact: 10,
    auditImpact: 5
  },
  {
    id: 'dm-2',
    title: 'Root Cause Breakdown',
    clauseRef: 'ISO 20000-1:2018 Clause 8.7',
    scenario: 'The IT Service Desk logged 14 recurring printer spooler crashes across regional branches this week.',
    question: 'What is the correct ISO 20000-1 process to handle these recurring incidents?',
    options: [
      {
        text: 'Keep restarting the spooler service manually whenever incidents are raised.',
        isCorrect: false,
        feedback: 'Incorrect! Repeated workarounds do not solve the underlying defect.'
      },
      {
        text: 'Log a Problem record, analyze root cause, establish a workaround, and submit a RFC if needed.',
        isCorrect: true,
        feedback: 'Exact answer! Problem Management (Clause 8.7) identifies root causes to prevent incident recurrence.'
      },
      {
        text: 'Reclassify all spooler crashes as Service Requests to improve SLA closure stats.',
        isCorrect: false,
        feedback: 'Incorrect! Misclassifying incidents violates Clause 8.6 standards and hides genuine operational issues.'
      }
    ],
    explanation: 'Problem Management (Clause 8.7) investigates root cause, logs known errors, and works proactively to eliminate recurring incidents.',
    xpReward: 100,
    smsImpact: 10,
    auditImpact: 5
  },
  {
    id: 'dm-3',
    title: 'SLA Target Negotiation',
    clauseRef: 'ISO 20000-1:2018 Clause 8.3.2',
    scenario: 'The Marketing Director requests 99.999% uptime for a non-critical blog site, but IT infrastructure budget only supports 99.5%.',
    question: 'What should the Service Level Manager do under Service Level Management principles?',
    options: [
      {
        text: 'Agree verbally to 99.999% SLA to satisfy the customer, then hope servers do not crash.',
        isCorrect: false,
        feedback: 'Incorrect! SLAs must reflect realistic, agreed-upon, and measurable service capabilities.'
      },
      {
        text: 'Conduct SLA negotiation, align targets with business priorities, cost constraints, and document in a formal SLA.',
        isCorrect: true,
        feedback: 'Perfect! Clause 8.3.2 requires mutually agreed, documented SLAs aligned with underlying capacity.'
      },
      {
        text: 'Unilaterally assign a 95% SLA without customer agreement.',
        isCorrect: false,
        feedback: 'Incorrect! SLAs require mutual agreement with service customers.'
      }
    ],
    explanation: 'Clause 8.3.2 dictates that SLAs must be agreed, documented, regularly reviewed, and supported by underlying contracts and OLAs.',
    xpReward: 100,
    smsImpact: 10,
    auditImpact: 5
  },
  {
    id: 'dm-4',
    title: 'CMDB Integrity Check',
    clauseRef: 'ISO 20000-1:2018 Clause 8.2.6',
    scenario: 'During a server migration, engineers discovered 35 physical blade servers that were not recorded in the Configuration Management Database (CMDB).',
    question: 'What immediate compliance risk does this present under Configuration Management?',
    options: [
      {
        text: 'Configuration item (CI) inaccuracy leading to unmanaged changes and failed impact assessments.',
        isCorrect: true,
        feedback: 'Spot on! Inaccurate CIs prevent reliable change impact analysis and breach Clause 8.2.6.'
      },
      {
        text: 'No compliance risk; physical hardware does not need to be tracked in CMDB.',
        isCorrect: false,
        feedback: 'Incorrect! All key infrastructure items providing services must be recorded as Configuration Items.'
      },
      {
        text: 'It is strictly an incident management defect.',
        isCorrect: false,
        feedback: 'Incorrect! Missing baseline CIs is a Configuration Management non-conformity.'
      }
    ],
    explanation: 'Configuration Management (Clause 8.2.6) requires maintaining accurate configuration information to control service components and dependencies.',
    xpReward: 100,
    smsImpact: 10,
    auditImpact: 5
  },
  {
    id: 'dm-5',
    title: 'Capacity & Demand Forecasting',
    clauseRef: 'ISO 20000-1:2018 Clause 8.4.1',
    scenario: 'A upcoming Black Friday sales event is projected to surge web traffic by 400%. Current cloud compute nodes run at 75% average utilization.',
    question: 'Which proactive measure aligns with Capacity Management Clause 8.4.1?',
    options: [
      {
        text: 'Wait for servers to overload during Black Friday, then order hardware express.',
        isCorrect: false,
        feedback: 'Incorrect! Reactive capacity management causes service outages and SLA failures.'
      },
      {
        text: 'Develop a Capacity Plan, model workload forecasts, adjust resource allocations, and monitor performance parameters.',
        isCorrect: true,
        feedback: 'Heroic choice! Clause 8.4.1 requires monitoring capacity, forecasting future demands, and preparing capacity plans.'
      },
      {
        text: 'Disable customer logging to free up 5% CPU.',
        isCorrect: false,
        feedback: 'Incorrect! Disabling audit logs degrades compliance and security controls.'
      }
    ],
    explanation: 'Capacity Management (Clause 8.4.1) ensures adequate resources exist to meet current and future agreed service performance demands.',
    xpReward: 100,
    smsImpact: 10,
    auditImpact: 5
  },
  {
    id: 'dm-6',
    title: 'Internal Audit Independence',
    clauseRef: 'ISO 20000-1:2018 Clause 9.2',
    scenario: 'The Head of Incident Management offers to perform the internal audit of the Incident Management process herself to save time.',
    question: 'Is this practice compliant with ISO 20000-1 Clause 9.2?',
    options: [
      {
        text: 'Yes, because process owners understand their own procedures best.',
        isCorrect: false,
        feedback: 'Incorrect! Clause 9.2 strictly requires auditor objectivity and independence.'
      },
      {
        text: 'No! Auditors must be independent and cannot audit their own work.',
        isCorrect: true,
        feedback: 'Correct! Clause 9.2 mandates selecting objective auditors who do not audit their own work.'
      },
      {
        text: 'Yes, provided the audit is completed within 1 hour.',
        isCorrect: false,
        feedback: 'Incorrect! Independence is mandatory regardless of audit duration.'
      }
    ],
    explanation: 'Clause 9.2 stipulates that internal auditors must be objective and impartial; self-auditing destroys audit objectivity.',
    xpReward: 100,
    smsImpact: 10,
    auditImpact: 5
  },
  {
    id: 'dm-7',
    title: 'Continual Improvement Register (CIR)',
    clauseRef: 'ISO 20000-1:2018 Clause 10.1',
    scenario: 'A technician suggests an automated script to reduce password reset ticket times by 80%.',
    question: 'Where should this improvement opportunity be logged and evaluated?',
    options: [
      {
        text: 'In a personal sticky note on the desk.',
        isCorrect: false,
        feedback: 'Incorrect! Informal notes are lost and lack governance.'
      },
      {
        text: 'In the Continual Improvement Register (CIR) to evaluate, prioritize, and track improvement opportunities.',
        isCorrect: true,
        feedback: 'Spot on! Clause 10.1 requires managing opportunities for improvement systematically.'
      },
      {
        text: 'Directly in the Emergency RFC log without review.',
        isCorrect: false,
        feedback: 'Incorrect! CIR prioritizes opportunities before RFC creation.'
      }
    ],
    explanation: 'Continual Improvement (Clause 10.1) mandates capturing, evaluating, and prioritizing improvement opportunities in a CIR.',
    xpReward: 100,
    smsImpact: 10,
    auditImpact: 5
  },
  {
    id: 'dm-8',
    title: 'Third-Party Supplier SLA Alignment',
    clauseRef: 'ISO 20000-1:2018 Clause 8.2.4',
    scenario: 'Your cloud provider contract promises 99.0% uptime, but your customer SLA promises 99.9% uptime for the hosted app.',
    question: 'What fundamental governance risk exists in this configuration?',
    options: [
      {
        text: 'Underpinning contract mismatch where supplier SLA cannot support customer SLA commitments.',
        isCorrect: true,
        feedback: 'Exactly right! Supplier commitments must align with or exceed customer SLA requirements.'
      },
      {
        text: 'No risk; cloud providers automatically guarantee 100% uptime regardless of contract terms.',
        isCorrect: false,
        feedback: 'Incorrect! Legal contract terms determine provider accountability.'
      },
      {
        text: 'It is an acceptable approach as long as no incidents occur.',
        isCorrect: false,
        feedback: 'Incorrect! Misaligned underpinning agreements create catastrophic SLA breach risks.'
      }
    ],
    explanation: 'Supplier Management (Clause 8.2.4) requires underpinning contracts to align with service levels offered to customers.',
    xpReward: 100,
    smsImpact: 10,
    auditImpact: 5
  }
];

export function getTodayMission(lastMissionId?: string): DailyMission {
  const todayStr = new Date().toISOString().split('T')[0]; // "YYYY-MM-DD"
  
  // Calculate a deterministic index based on date string characters sum
  let hash = 0;
  for (let i = 0; i < todayStr.length; i++) {
    hash = (hash * 31 + todayStr.charCodeAt(i)) % DAILY_MISSIONS.length;
  }

  let selected = DAILY_MISSIONS[hash];

  // If same as last completed mission and we have multiple missions, pick next
  if (selected.id === lastMissionId && DAILY_MISSIONS.length > 1) {
    selected = DAILY_MISSIONS[(hash + 1) % DAILY_MISSIONS.length];
  }

  return selected;
}
