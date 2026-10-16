import { CrisisEvent } from '../types';

export const crises: CrisisEvent[] = [
  {
    id: 'crisis_1',
    title: 'Secondary Backup Corrupted',
    description: 'The automated integrity check just failed on the secondary backup server. The primary backup is still restoring, but if it fails, we have no fallback.',
    choices: [
      {
        id: 'c1_1',
        text: 'Divert resources to repair secondary backup (Slows current RTO)',
        modifiers: { rto_hours: 4, reputation_percent: 0, financial_loss_dollars: 50000, data_loss_hours: 0 }
      },
      {
        id: 'c1_2',
        text: 'Ignore secondary and focus entirely on primary restore (High risk)',
        modifiers: { rto_hours: -2, reputation_percent: -10, financial_loss_dollars: 0, data_loss_hours: 12 }
      }
    ]
  },
  {
    id: 'crisis_2',
    title: 'Media Leak Detected',
    description: 'A tech journalist has got wind of the incident and is threatening to publish a story claiming customer data was exfiltrated.',
    choices: [
      {
        id: 'c2_1',
        text: 'Issue a preemptive, transparent public statement',
        modifiers: { rto_hours: 2, reputation_percent: 15, financial_loss_dollars: 100000, data_loss_hours: 0 }
      },
      {
        id: 'c2_2',
        text: 'Deny the rumors and threaten legal action',
        modifiers: { rto_hours: 0, reputation_percent: -25, financial_loss_dollars: 250000, data_loss_hours: 0 }
      }
    ]
  },
  {
    id: 'crisis_3',
    title: 'Critical Vendor Outage',
    description: 'Our primary cloud forensics vendor just experienced an outage. They cannot process the memory dumps we sent.',
    choices: [
      {
        id: 'c3_1',
        text: 'Wait for them to come back online',
        modifiers: { rto_hours: 8, reputation_percent: -5, financial_loss_dollars: 0, data_loss_hours: 0 }
      },
      {
        id: 'c3_2',
        text: 'Engage expensive emergency fallback vendor',
        modifiers: { rto_hours: -1, reputation_percent: 5, financial_loss_dollars: 400000, data_loss_hours: 0 }
      }
    ]
  }
];
