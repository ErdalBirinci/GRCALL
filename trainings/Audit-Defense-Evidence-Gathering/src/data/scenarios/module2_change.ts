import { ModuleScenario } from '../../types';

export const MODULE_2: ModuleScenario = {
  id: 'module-2-change',
  title: 'Module 2: The Change Management Trap',
  subtitle: 'Friday Night Hotfix & Timestamp Discrepancy',
  framework: 'SOC 2 Type II',
  clause: 'CC8.1 / ISO 27001:2022 A.8.25 - A.8.32',
  estimatedTime: '8-10 min',
  difficulty: 'Intermediate',
  bgGradient: 'from-blue-600 to-indigo-800',
  badgeColor: 'bg-cyan-400 text-slate-950',
  summary: 'A critical database memory leak triggered production outages on Friday night. Dave deployed emergency patch v2.4.1 at 11:14 PM. However, the Jira change ticket #HOTFIX-402 was approved on Monday morning at 09:30 AM! Auditor Vance spots the timestamp mismatch during sample testing.',
  steps: [
    {
      id: 'step-2-1',
      phase: 'interrogation',
      auditorStatement: 'Now let us examine Change Management under SOC 2 CC8.1 and ISO 27001:2022 A.8.25. I selected production deployment sample #402 (Release v2.4.1). Show me the change request ticket, peer review approval logs, automated test execution reports, and authorization before deployment.',
      auditorExpression: 'stern',
      mentorTip: 'Elena whispers: "Dave deployed this under emergency conditions on Friday night. Look carefully at the evidence options! If there is an emergency change management policy, make sure our submission references the emergency escalation protocol and retrospective approval window!"',
      clauseReference: 'SOC 2 Criteria CC8.1 & ISO 27001:2022 Control A.8.25',
      framework: 'SOC 2 Type II',
      evidenceOptions: [
        {
          id: 'ev-2-a',
          title: 'Evidence A: Jira Ticket #HOTFIX-402 with GitHub Merge Log',
          type: 'ticket',
          description: 'Jira Change Ticket showing approval status "APPROVED" on Monday July 20th at 09:30 AM, attached to GitHub PR #1089 merged Friday July 17th at 11:14 PM.',
          isStrong: false,
          contentSnippet: `JIRA ISSUE #HOTFIX-402: Production DB Memory Leak Fix
Created: Monday, July 20, 2026 - 09:15 AM
Status: APPROVED by Dave Miller on Monday July 20 - 09:30 AM
----------------------------------------------------------------
ATTACHED GITHUB PR #1089:
Merged By: dave-m (DevOps) | Date: Friday, July 17, 2026 - 11:14 PM
Branch Protection Bypass: Executed via Admin Credentials`,
          flawReason: 'Timestamp gap! GitHub commit merged Friday 11:14 PM, but Jira ticket created & approved Monday 9:30 AM. Bypassed peer review branch protection.',
          hotspots: [
            { x: 35, y: 35, label: 'TIMESTAMP GAP', description: 'GitHub merge was Friday night, Jira approval was Monday morning!', isFlaw: true },
            { x: 80, y: 75, label: 'Unapproved Bypass', description: 'Branch protection was bypassed using admin credentials.', isFlaw: true }
          ]
        },
        {
          id: 'ev-2-b',
          title: 'Evidence B: Emergency Change Authorization Protocol & Incident Log #INC-882',
          type: 'report',
          description: 'Official Emergency Incident Log showing verbal VP authorization at 11:05 PM Friday, automated CI/CD SAST test pass logs, and 72-hour retrospective Jira approval clause execution.',
          isStrong: true,
          contentSnippet: `===============================================================
ISMS EMERGENCY CHANGE MANAGEMENT RECORD - INCIDENT #INC-882
Event: Production Database Outage (P1 Severity - Memory Exhaustion)
Date: Friday, July 17, 2026 - 11:00 PM
===============================================================
EMERGENCY ESCALATION TIMELINE:
- 11:02 PM: Incident Commander Dave Miller declared P1 emergency.
- 11:05 PM: Verbal approval granted by VP Elena Rostova via PagerDuty Incident Bridge.
- 11:10 PM: Automated GitHub Actions CI/CD Pipeline Executed:
  * Unit Tests: 412/412 PASSED
  * SAST Security Scan (SonarQube): 0 High/Critical Vulnerabilities
- 11:14 PM: Hotfix v2.4.1 deployed to Production cluster.
- 09:30 AM (Monday): Retrospective Jira Ticket #HOTFIX-402 formally documented & closed per Emergency Change Policy (Section 4.3 - 72h SLA).`,
          hotspots: [
            { x: 50, y: 35, label: 'Emergency Protocol SLA', description: 'Retrospective approval within 72h complies with Emergency Policy Sec 4.3.', isFlaw: false },
            { x: 85, y: 65, label: 'Automated CI/CD Proof', description: 'Proves automated security scans ran before emergency deployment.', isFlaw: false }
          ]
        },
        {
          id: 'ev-2-c',
          title: 'Evidence C: GitHub Release Notes v2.4.1',
          type: 'log',
          description: 'Public GitHub release notes stating "v2.4.1: Emergency bugfix for DB leak. Thanks Dave!"',
          isStrong: false,
          contentSnippet: `GitHub Release v2.4.1
Published: July 17, 2026 by @dave-m
Notes: Quick patch for DB memory leak. Fixed bug in query pooler.`,
          flawReason: 'Release notes contain zero approval evidence, test execution outputs, or risk evaluations.',
          hotspots: [
            { x: 50, y: 50, label: 'No Approval Evidence', description: 'Lacks change request IDs, ticket numbers, or management approvals.', isFlaw: true }
          ]
        }
      ],
      objections: {
        'ev-2-a': {
          objectionText: 'AHA! Look at these timestamps! GitHub PR #1089 was merged Friday at 11:14 PM, but Jira ticket #HOTFIX-402 wasn\'t even CREATED until Monday at 09:15 AM! You deployed unapproved code to production and created a fake approval ticket on Monday morning to cover your tracks! This is a severe CC8.1 failure!',
          auditorExpression: 'angry',
          defenseOptions: [
            {
              id: 'def-2a-1',
              title: 'Option 1: Invoke Emergency Change Management Policy & Produce Incident Bridge Transcript',
              strategy: 'compensating_control',
              dialogue: 'Auditor Vance, this deployment was governed by Section 4.3 of our ISMS Emergency Change Procedure. Under P1 outages, verbal authorization by executive leadership permits immediate deployment, provided retrospective ticketing is completed within 72 business hours. Here is PagerDuty Incident Log #INC-882 proving Elena approved the change at 11:05 PM Friday.',
              auditorResponse: 'Hmm. Let me check Section 4.3 of your ISMS policy... Ah, yes. The 72-hour retrospective ticketing rule is documented, and the PagerDuty audit log confirms verbal approval before deployment. However, bypassing branch protection without automated CI/CD gating is risky. CONFORMITY WITH OFI.',
              credibilityChange: 15,
              scoreChange: 110,
              finding: 'CONFORMITY',
              feedback: 'Brilliant defense! Pointing to the formal Emergency Change Policy clause and PagerDuty logs proved the change was authorized.',
              mitigationTips: ['Configure GitHub Actions to require emergency break-glass tokens instead of full admin bypass.']
            },
            {
              id: 'def-2a-2',
              title: 'Option 2: Claim Jira\'s Server Clock was Out of Sync',
              strategy: 'bluff',
              dialogue: 'Oh! Jira\'s server clock is in UTC-8 while GitHub is in UTC+0! The ticket was actually approved on Friday, Jira just rendered the wrong timestamp!',
              auditorResponse: 'Nice try, but both timestamps include ISO 8601 offset tags (UTC). Do not insult my intelligence with fake time-zone excuses! MAJOR NON-CONFORMITY!',
              credibilityChange: -35,
              scoreChange: -190,
              finding: 'MAJOR_NC',
              feedback: 'Attempting to deceive an auditor regarding automated timestamps will ruin your credibility.',
              mitigationTips: ['Always synchronize server clocks via NTP and never invent fake time-zone excuses.']
            }
          ]
        },
        'ev-2-b': {
          objectionText: 'Your Emergency Record #INC-882 shows automated security scans passed at 11:10 PM. But Dave was the person who wrote the emergency code AND deployed it! Where is the separation of duties required under SOC 2 CC8.1?',
          auditorExpression: 'skeptical',
          defenseOptions: [
            {
              id: 'def-2a-3',
              title: 'Option 1: Present Automated CI/CD Peer Approval & Post-Deploy Automated Rollback Monitoring',
              strategy: 'direct_proof',
              dialogue: 'In standard changes, separation of duties is strictly enforced via GitHub branch protection. Under emergency P1 protocol, automated SAST analysis combined with executive sign-off acts as the compensating control. Furthermore, post-deployment monitoring triggered automated health checks for 6 hours.',
              auditorResponse: 'Fair point. In genuine emergency conditions, compensating automated testing and post-incident review satisfy separation of duty requirements. FULL CONFORMITY.',
              credibilityChange: 20,
              scoreChange: 140,
              finding: 'CONFORMITY',
              feedback: 'Exemplary explanation of compensating controls during high-severity emergency changes.',
              mitigationTips: ['Document post-incident review requirements in your emergency change playbook.']
            },
            {
              id: 'def-2a-4',
              title: 'Option 2: Argue that Dave is CTO so Separation of Duties doesn\'t apply to him',
              strategy: 'bluff',
              dialogue: 'Dave is our CTO and lead developer! As C-suite, he has ultimate authority to write and deploy code whenever he wants without needing anyone else\'s approval!',
              auditorResponse: 'NO ONE is exempt from SOC 2 separation of duties! Executive override without compensating controls is a fundamental security flaw! MINOR NON-CONFORMITY!',
              credibilityChange: -15,
              scoreChange: -90,
              finding: 'MINOR_NC',
              feedback: 'Executives are NOT exempt from compliance controls. Always demonstrate compensating controls.',
              mitigationTips: ['Ensure executive actions follow break-glass approval procedures.']
            }
          ]
        },
        'ev-2-c': {
          objectionText: 'GitHub Release Notes?! This is a marketing log, not evidence of change authorization! Where are the peer code reviews, SAST scans, or ticket approvals required under ISO 27001 A.8.25?',
          auditorExpression: 'angry',
          defenseOptions: [
            {
              id: 'def-2c-1',
              title: 'Option 1: Apologize and Switch to Emergency Incident Record #INC-882',
              strategy: 'capa_remediation',
              dialogue: 'My apologies Auditor Vance, I selected the wrong document from our repository. Here is the formal Emergency Incident & Change Record #INC-882 containing the full audit trail and automated scan results.',
              auditorResponse: 'Better. Always provide formal governance records first. I will accept this evidence without penalty.',
              credibilityChange: 5,
              scoreChange: 10,
              finding: 'CONFORMITY',
              feedback: 'Recovered gracefully by providing formal incident records.',
              mitigationTips: ['Never present release notes as change management evidence.']
            }
          ]
        }
      }
    }
  ]
};
