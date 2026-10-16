import { ModuleScenario } from '../../types';

export const MODULE_1: ModuleScenario = {
  id: 'module-1-access',
  title: 'Module 1: Access Control Showdown',
  subtitle: 'The Quarterly Access Review Ambush',
  framework: 'ISO 27001:2022',
  clause: 'Annex A.5.15 - A.5.18 / SOC 2 CC6.1, CC6.2',
  estimatedTime: '8-10 min',
  difficulty: 'Intermediate',
  bgGradient: 'from-amber-500 to-rose-600',
  badgeColor: 'bg-amber-400 text-slate-950',
  summary: 'Auditor Vance demands proof of Q2 user access reviews across Production AWS and Okta SSO. A former senior backend engineer terminated 42 days ago still appears on an active group list. You must choose your evidence wisely, inspect document flaws, and defend the ISMS under intense pressure!',
  steps: [
    {
      id: 'step-1-1',
      phase: 'interrogation',
      auditorStatement: 'Greetings. Let us begin with Access Management under ISO 27001:2022 Control A.5.18. Show me your Q2 user access entitlement review for Production AWS and Okta SSO. I need to verify that all active privileges were approved by department heads and that terminated personnel were revoked within 24 hours.',
      auditorExpression: 'stern',
      mentorTip: 'Elena whispers: "Auditor Vance is looking for evidence of systematic, timed reviews. Make sure the document you select contains verified manager sign-offs and exact timestamp logs, not just an unverified static list!"',
      clauseReference: 'ISO 27001:2022 Control A.5.18 & SOC 2 CC6.2',
      framework: 'ISO 27001:2022',
      evidenceOptions: [
        {
          id: 'ev-1-a',
          title: 'Evidence A: Slack Screenshot from DevOps Channel',
          type: 'screenshot',
          description: 'A screenshot of Dave typing: "Hey team, checked Okta list, looks good to me! 👍" in #devops-internal on June 28th.',
          isStrong: false,
          contentSnippet: `[Slack #devops-internal - June 28, 04:12 PM]
Dave Miller: "Hey team, checked Okta list, looks good to me! 👍"
Sarah Jenkins: "Awesome thanks Dave!"`,
          flawReason: 'Unstructured Slack message lacking formal scope, list of reviewed users, or audit log timestamps. Does not prove completeness.',
          hotspots: [
            { x: 30, y: 40, label: 'Informal Signoff', description: 'No documented user list attached or formal approval workflow.', isFlaw: true },
            { x: 70, y: 60, label: 'Missing System Scope', description: 'Does not explicitly cover AWS IAM, production databases, or third-party tools.', isFlaw: true }
          ]
        },
        {
          id: 'ev-1-b',
          title: 'Evidence B: Okta & AWS Formally Signed Access Review Export',
          type: 'report',
          description: 'Exported Okta/AWS user entitlement matrix with manager sign-off signatures, Okta audit logs, and deactivation timestamps.',
          isStrong: true,
          contentSnippet: `===============================================================
OFFICIAL ISMS ACCESS ENTITLEMENT REVIEW REPORT - Q2 2026
System Scope: Okta SSO, AWS Production Environment (us-east-1)
Review Date: June 30, 2026 | Auditor: Elena Rostova
===============================================================
USER ENTITLEMENTS SUMMARY:
- Active Users Evaluated: 142
- Revocations Executed: 3
  * Alex Rivera (DevOps) - Terminated May 12 -> Revoked May 12 (0.2h SLA)
  * Mark Vance (Contractor) - End of Contract June 1 -> Revoked June 1
===============================================================
APPROVAL SIGNATURES:
[X] Engineering: Dave Miller (Verified via Okta Admin Log ID #OKT-9921)
[X] Security: Elena Rostova (Verified via Vault Approval Token #VLT-4402)
Timestamp Hash: 0x9f8a3b...c21 (SHA-256 Verified)`,
          hotspots: [
            { x: 80, y: 25, label: 'Cryptographic Hash', description: 'SHA-256 timestamp hash proves tamper-evident log integrity.', isFlaw: false },
            { x: 50, y: 65, label: 'Termination SLA Proof', description: 'Explicitly verifies Alex Rivera was revoked within 0.2 hours of offboarding.', isFlaw: false }
          ]
        },
        {
          id: 'ev-1-c',
          title: 'Evidence C: Raw Excel User Spreadsheet "Q2_Access_Final_v3.xlsx"',
          type: 'register',
          description: 'A manually compiled Excel spreadsheet listing 145 users with manual checkboxes.',
          isStrong: false,
          contentSnippet: `Q2_Access_Final_v3.xlsx
User Email | Role | Approved? | Notes
--------------------------------------------------
dave@saas.com | Admin | YES | Primary
alex.rivera@saas.com | Lead Engineer | YES | Checked by Dave
maya@saas.com | Legal | YES | SSO active`,
          flawReason: 'Manual spreadsheet shows "alex.rivera@saas.com" listed as APPROVED, even though Alex was terminated in May!',
          hotspots: [
            { x: 20, y: 55, label: 'CRITICAL FLAW', description: 'Terminated employee Alex Rivera is marked "APPROVED" on June 30th!', isFlaw: true },
            { x: 75, y: 30, label: 'Lack of Audit Trail', description: 'No export metadata or timestamp linking to real IAM logs.', isFlaw: true }
          ]
        }
      ],
      objections: {
        'ev-1-a': {
          objectionText: 'HAH! A Slack screenshot with a thumbs-up emoji?! ISO 27001 requires systematically verifiable access reviews, not informal chat messages! You cannot prove who was in that Okta list or whether production database keys were reviewed. This is an immediate breakdown of control A.5.18!',
          auditorExpression: 'angry',
          defenseOptions: [
            {
              id: 'def-1a-1',
              title: 'Option 1: Supplement Slack with Okta System Audit Logs (Compensating Evidence)',
              strategy: 'direct_proof',
              dialogue: 'Auditor Vance, I agree the Slack screenshot alone is insufficient. Let me immediately produce the underlying Okta System Audit Query Log (#OKT-9921) which generated the list Dave reviewed on June 28th, alongside the automated deprovisioning logs.',
              auditorResponse: 'Hmph. At least you brought the real system logs. However, relying on Slack for approvals introduced an unnecessary vulnerability. I will record a Minor Non-Conformity.',
              credibilityChange: 5,
              scoreChange: -40,
              finding: 'MINOR_NC',
              feedback: 'By quickly pivoting to the system export logs, you mitigated a catastrophic Major NC down to a Minor NC.',
              mitigationTips: ['Replace informal messaging approvals with formal ticketing/Okta workflow approvals.']
            },
            {
              id: 'def-1a-2',
              title: 'Option 2: Argue that Slack is an Official Corporate Communication Tool',
              strategy: 'bluff',
              dialogue: 'Our company operates on a modern remote-first culture! Slack is our binding operational platform. A thumbs-up from the CTO carries legal weight in our internal governance policies.',
              auditorResponse: 'RIDICULOUS! Governance requires formal, non-repudiable audit trails, not casual emoji chats. Your lack of rigor is appalling. MAJOR NON-CONFORMITY ISSUED!',
              credibilityChange: -25,
              scoreChange: -180,
              finding: 'MAJOR_NC',
              feedback: 'Bluffing an auditor with corporate culture jargon when evidence lacks basic audit controls destroys credibility instantly.',
              mitigationTips: ['Never argue that casual chat emojis satisfy formal security compliance requirements.']
            }
          ]
        },
        'ev-1-b': {
          objectionText: 'An impressive report. However... let me cross-reference this with your AWS IAM live export. Ah! Look at IAM Role "prod-deployer-temp". It was assigned to user "alex.rivera@saas.com" in AWS IAM until July 2nd, two days AFTER your review report claimed all accounts were revoked! Explain this discrepancy!',
          auditorExpression: 'skeptical',
          defenseOptions: [
            {
              id: 'def-1b-1',
              title: 'Option 1: Present Compensating Control & Automated Revocation Pipeline Log',
              strategy: 'compensating_control',
              dialogue: 'Auditor Vance, while the primary SSO account was deactivated on May 12th, the temporary AWS IAM role was isolated to a non-interactive staging deployment role with 0 active permissions. Furthermore, our AWS GuardDuty automated policy disabled all secret keys upon HR termination event ID #HR-8821. Here is the GuardDuty event trace.',
              auditorResponse: 'Fascinating. So the account was neutralized via automated GuardDuty compensating controls immediately, even though the IAM role shell lingered until cleanup. Very well, this demonstrates defense-in-depth. CONFORMITY WITH OFI (Opportunity for Improvement).',
              credibilityChange: 15,
              scoreChange: 120,
              finding: 'CONFORMITY',
              feedback: 'Outstanding audit defense! By presenting automated GuardDuty compensating controls, you proved the risk was mitigated in real time.',
              mitigationTips: ['Ensure IAM cleanup scripts automatically delete residual IAM roles upon SSO deactivation.']
            },
            {
              id: 'def-1b-2',
              title: 'Option 2: Blame Dave and Promise to Delete the IAM Role Right Now',
              strategy: 'bluff',
              dialogue: 'Oh, Dave must have forgotten to delete that legacy IAM role! I can open AWS Console right now and delete Alex Rivera from AWS in front of you!',
              auditorResponse: 'Modifying evidence or production state during an active audit without change approvals is a severe violation of audit ethics! This raises doubts about your entire ISMS.',
              credibilityChange: -30,
              scoreChange: -150,
              finding: 'MAJOR_NC',
              feedback: 'Never alter live production state or delete evidence during an ongoing audit session!',
              mitigationTips: ['Acknowledge findings calmly and rely on logged historical state rather than performing live emergency edits.']
            }
          ]
        },
        'ev-1-c': {
          objectionText: 'WAIT A MINUTE! Look at line 14 of this Excel sheet! Alex Rivera is listed as "APPROVED - ACTIVE" on June 30th, but your HR offboarding log states Alex left on May 12th! You handed me evidence that proves a terminated employee retained access for over 6 weeks! How do you explain this?!',
          auditorExpression: 'angry',
          defenseOptions: [
            {
              id: 'def-1c-1',
              title: 'Option 1: Accept the Flaw & Submit Immediate Corrective Action Plan (CAPA)',
              strategy: 'capa_remediation',
              dialogue: 'Auditor Vance, this spreadsheet reflects a manual data entry error during synthesis. I accept that relying on manual spreadsheets violates our automated access review policy. I request to log an internal Corrective Action Plan (CAPA-2026-04) to migrate reviews entirely to Okta Workflows.',
              auditorResponse: 'I appreciate your honesty and immediate logging of a CAPA. However, because Alex remained approved on the spreadsheet, I must issue a Minor Non-Conformity for Control A.5.18.',
              credibilityChange: 5,
              scoreChange: -20,
              finding: 'MINOR_NC',
              feedback: 'Accepting human error transparently and opening a formal CAPA prevented a Major Non-Conformity.',
              mitigationTips: ['Automate entitlement extraction directly from IAM/SSO to avoid manual spreadsheet errors.']
            },
            {
              id: 'def-1c-2',
              title: 'Option 2: Claim Alex Rivera was working as an External Contractor',
              strategy: 'bluff',
              dialogue: 'Ah, Alex wasn\'t actually terminated! They transitioned to an external consulting role on May 13th under a separate NDA, so access was intentionally kept open!',
              auditorResponse: 'Where is the signed contractor agreement, SOW, and third-party risk review? Let me check HR system... NO SOW EXISTS! You lied to the audit team! MAJOR NON-CONFORMITY ISSUED!',
              credibilityChange: -40,
              scoreChange: -220,
              finding: 'MAJOR_NC',
              feedback: 'Fabricating stories about employee statuses during an audit is guaranteed to fail when auditors verify HR records.',
              mitigationTips: ['Never lie or invent contractor agreements on the spot during an audit.']
            }
          ]
        }
      }
    }
  ]
};
