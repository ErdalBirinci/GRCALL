import { ModuleScenario } from '../../types';

export const MODULE_5: ModuleScenario = {
  id: 'module-5-management',
  title: 'Module 5: Management Review & Continuous Improvement',
  subtitle: 'The Executive Cross-Examination & KPI Dashboard',
  framework: 'ISO 27001:2022',
  clause: 'Clause 9.3 / SOC 2 CC1.2, CC2.1',
  estimatedTime: '8-10 min',
  difficulty: 'Expert',
  bgGradient: 'from-emerald-600 to-teal-900',
  badgeColor: 'bg-emerald-400 text-slate-950',
  summary: 'In the final module, Auditor Vance scrutinizes ISO 27001 Clause 9.3 (Management Review). He demands proof that C-Level Executives (CEO, CTO, CISO) actively evaluated ISMS metrics, residual risk treatment, internal audit findings, and resource allocation during their annual ISMS review meeting.',
  steps: [
    {
      id: 'step-5-1',
      phase: 'interrogation',
      auditorStatement: 'Finally, let us examine Top Management Governance under ISO 27001:2022 Clause 9.3 and SOC 2 CC1.2. Show me the Annual ISMS Management Review Meeting Package. I need to see executive attendance verification, evaluation of security KPIs (e.g. SLA metrics, risk changes, training compliance %), internal audit results, and documented resource decisions.',
      auditorExpression: 'stern',
      mentorTip: 'Elena whispers: "Auditor Vance wants to see that C-Suite didn\'t just sign a template. He will look for specific evidence of executive discussions, risk acceptance decisions, and budget approvals!"',
      clauseReference: 'ISO 27001:2022 Clause 9.3 & SOC 2 CC1.2',
      framework: 'ISO 27001:2022',
      evidenceOptions: [
        {
          id: 'ev-5-a',
          title: 'Evidence A: Complete Signed Executive Management Review Dossier',
          type: 'report',
          description: 'Official ISMS Management Review Package featuring meeting minutes signed by CEO, CTO, and CISO, detailed KPI dashboard, risk treatment plan updates, and budget allocation for security tooling.',
          isStrong: true,
          contentSnippet: `===============================================================
ANNUAL ISMS MANAGEMENT REVIEW BOARD MINUTES - MAY 14, 2026
Location: Executive Boardroom | Chair: CEO Sarah Jenkins
===============================================================
ATTENDANCE & SIGN-OFFS:
[X] Sarah Jenkins (CEO) - Cryptographic Token ID #CEO-1029
[X] Dave Miller (CTO) - Cryptographic Token ID #CTO-8812
[X] Elena Rostova (VP Security) - Token ID #CISO-4401

AGENDA & DECISIONS EVALUATED (Clause 9.3 Mandatory Inputs):
1. Review of Security Performance & KPIs:
   - Security Awareness Training Completion: 98.4% (Passed Target 95%)
   - Critical Patch SLA Compliance: 99.1% within 14 days
2. Internal Audit & Non-Conformity Status:
   - 2 Minor NCs closed from Q1 internal audit (CAPA-01, CAPA-02)
3. Residual Risk Treatment & Resource Approvals:
   - Executive Board approved $120k budget for SOC 2 Type II external audit
   - Accepted residual risk RR-104 (Third-party cloud downtime risk)`,
          hotspots: [
            { x: 80, y: 25, label: 'Executive Token Signatures', description: 'Cryptographic tokens prove real executive attendance and sign-off.', isFlaw: false },
            { x: 50, y: 75, label: 'Resource & Budget Approval', description: 'Fulfills Clause 9.3 requirement for executive resource allocation.', isFlaw: false }
          ]
        },
        {
          id: 'ev-5-b',
          title: 'Evidence B: Brief Calendar Invite Screenshot "ISMS Chat"',
          type: 'screenshot',
          description: 'A 15-minute calendar invite titled "Quick ISMS Sync" with no agenda or attached board minutes.',
          isStrong: false,
          contentSnippet: `Google Calendar: "Quick ISMS Sync"
Date: May 14, 2026 (15 mins)
Attendees: Elena Rostova, Dave Miller
Description: "Let's quickly chat about ISO audit paperwork."`,
          flawReason: 'Fails Clause 9.3 requirements! 15-minute meeting lacks CEO attendance, mandatory agenda topics, or documented risk decisions.',
          hotspots: [
            { x: 50, y: 40, label: 'NO CEO ATTENDANCE', description: 'Missing Chief Executive Officer sign-off or attendance.', isFlaw: true },
            { x: 75, y: 70, label: 'Missing Clause 9.3 Inputs', description: 'Does not review security KPIs, internal audit results, or resource approvals.', isFlaw: true }
          ]
        }
      ],
      objections: {
        'ev-5-a': {
          objectionText: 'The meeting minutes cover all inputs. However, let me test your CEO\'s security knowledge. In item 3, residual risk RR-104 was accepted by the board. Did your CEO document the formal Risk Acceptance criteria and threshold in accordance with your Risk Assessment Methodology?',
          auditorExpression: 'skeptical',
          defenseOptions: [
            {
              id: 'def-5a-1',
              title: 'Option 1: Present Risk Register Entry #RR-104 signed by CEO with Impact Matrix',
              strategy: 'direct_proof',
              dialogue: 'Auditor Vance, here is Risk Register Entry #RR-104. It explicitly defines the risk threshold ($50k potential impact vs $300k mitigation cost), quantifies likelihood, and contains CEO Sarah Jenkins\' explicit risk tolerance sign-off per Section 3.2 of our Risk Policy.',
              auditorResponse: 'Impeccable executive governance! Your management team actively understands and quantifies risk acceptance. FULL CONFORMITY WITH COMMENDATION FOR CLAUSE 9.3.',
              credibilityChange: 25,
              scoreChange: 170,
              finding: 'CONFORMITY',
              feedback: 'Flawless audit conclusion! Proving CEO risk acceptance was quantified satisfied Clause 9.3 with top marks.',
              mitigationTips: ['Ensure all executive risk acceptances include financial or operational impact thresholds.']
            }
          ]
        },
        'ev-5-b': {
          objectionText: 'A 15-minute calendar invite with no CEO and no meeting minutes?! ISO 27001 Clause 9.3 mandates structured management review of security performance! This is a complete failure of top management leadership under Clause 5.1 and Clause 9.3!',
          auditorExpression: 'angry',
          defenseOptions: [
            {
              id: 'def-5b-1',
              title: 'Option 1: Admit Flaw & Present Executive Dossier Package A',
              strategy: 'capa_remediation',
              dialogue: 'Auditor Vance, I accidentally showed you the preliminary prep meeting invite instead of the official Board Review Package. Here is the formal signed Board Dossier Package A.',
              auditorResponse: 'I accept Package A. Make sure your audit presentation folder is organized properly before submission.',
              credibilityChange: 10,
              scoreChange: 40,
              finding: 'CONFORMITY',
              feedback: 'Pivoted to official executive board review package.',
              mitigationTips: ['Organize audit evidence folders carefully to avoid presenting preliminary drafts.']
            }
          ]
        }
      }
    }
  ]
};
