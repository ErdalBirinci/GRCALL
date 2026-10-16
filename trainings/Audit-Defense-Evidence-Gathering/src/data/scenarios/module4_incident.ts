import { ModuleScenario } from '../../types';

export const MODULE_4: ModuleScenario = {
  id: 'module-4-incident',
  title: 'Module 4: Incident Response Evidence Integrity',
  subtitle: 'The Staging Server Wipe & Chain-of-Custody Test',
  framework: 'ISO 27001:2022',
  clause: 'Annex A.5.24 - A.5.28 / SOC 2 CC7.3, CC7.4',
  estimatedTime: '8-10 min',
  difficulty: 'Advanced',
  bgGradient: 'from-rose-600 to-amber-700',
  badgeColor: 'bg-rose-400 text-slate-950',
  summary: 'In May, a suspicious crypto-miner binary was executed inside staging container node #stg-app-04. Dave terminated and wiped the container instance within 3 minutes to stop spread. However, Auditor Vance asks for forensic memory dumps, SIEM central log exports, and Chain-of-Custody hashes under ISO 27001 A.5.28.',
  steps: [
    {
      id: 'step-4-1',
      phase: 'interrogation',
      auditorStatement: 'Let us turn to Information Security Incident Management under ISO 27001:2022 Control A.5.28 and SOC 2 CC7.3. I reviewed your Q2 incident log and noticed Incident #INC-502 ("Staging Container Anomalous Process Execution"). Show me the incident post-mortem, forensic memory dump, SIEM log exports, and evidence chain-of-custody preservation records.',
      auditorExpression: 'stern',
      mentorTip: 'Dave whispers panicking: "I wiped the container in 3 minutes so the malware couldn\'t touch production! But I streamed all container stdout logs live to Datadog WORM storage before killing the instance!"',
      clauseReference: 'ISO 27001:2022 Control A.5.28 & SOC 2 CC7.3',
      framework: 'ISO 27001:2022',
      evidenceOptions: [
        {
          id: 'ev-4-a',
          title: 'Evidence A: Post-Mortem PDF with Datadog WORM Centralized Logs',
          type: 'report',
          description: 'Incident Post-Mortem Report #INC-502 featuring Datadog immutable WORM log stream exports, memory snapshot hash, and root cause analysis.',
          isStrong: true,
          contentSnippet: `===============================================================
ISMS INCIDENT POST-MORTEM & EVIDENCE RECORD - #INC-502
Target: Staging Kubernetes Pod (stg-app-04) | Severity: Medium
===============================================================
FORENSIC EVIDENCE PRESERVATION:
- 14:02:10 UTC: GuardDuty alert triggered: Crypto-miner binary download.
- 14:02:12 UTC: Automated AWS Lambda snapshot generated RAM & EBS volume dump (#SNAP-9021).
  * SHA-256 Hash: 0x4a91b...f88 (Stored in Write-Once-Read-Many S3 Glacier Vault)
- 14:02:15 UTC: Datadog SIEM log stream immutable capture completed.
- 14:03:00 UTC: Pod isolated & terminated.
CHAIN OF CUSTODY VERIFICATION:
Forensic Analyst: Maya Lin | Verified Cryptographic Signature: VALID`,
          hotspots: [
            { x: 80, y: 35, label: 'WORM Vault Hash', description: 'Write-Once-Read-Many storage guarantees evidence tamper-resistance.', isFlaw: false },
            { x: 40, y: 70, label: 'Automated Snapshot SLA', description: 'Proves RAM dump snapshot was captured prior to container termination.', isFlaw: false }
          ]
        },
        {
          id: 'ev-4-b',
          title: 'Evidence B: Terminal History Text File "history_dump.txt"',
          type: 'log',
          description: 'A text file containing local bash history from Dave\'s laptop showing commands used to delete the container.',
          isStrong: false,
          contentSnippet: `history_dump.txt
1001 docker stop stg-app-04
1002 docker rm -f stg-app-04
1003 echo "All clean! Malware gone!" >> notes.txt`,
          flawReason: 'Destructive deletion without preserving forensic evidence or chain-of-custody logs. Local text file is easily edited.',
          hotspots: [
            { x: 50, y: 30, label: 'EVIDENCE DESTRUCTION', description: 'Container forcefully wiped without taking memory/EBS snapshot first!', isFlaw: true },
            { x: 75, y: 70, label: 'No Cryptographic Chain', description: 'Plain text file lacks tamper-evident signatures or timestamps.', isFlaw: true }
          ]
        }
      ],
      objections: {
        'ev-4-a': {
          objectionText: 'The forensic snapshot #SNAP-9021 was saved to S3 Glacier Vault. Show me proof that your S3 bucket policy strictly enforces Write-Once-Read-Many (WORM) Object Lock to prevent an attacker or rouge admin from deleting incident evidence!',
          auditorExpression: 'skeptical',
          defenseOptions: [
            {
              id: 'def-4a-1',
              title: 'Option 1: Present AWS S3 Object Lock Legal Hold Policy JSON',
              strategy: 'direct_proof',
              dialogue: 'Auditor Vance, here is the Terraform IAM and S3 Bucket Policy snippet for bucket `isms-forensic-vault`. Object Lock is enabled in Compliance Mode with a mandatory 7-year retention period and MFA Delete enforcement.',
              auditorResponse: 'Exemplary evidence preservation architecture! Compliance Mode Object Lock with MFA Delete guarantees chain-of-custody integrity under Control A.5.28. FULL CONFORMITY WITH COMMENDATION.',
              credibilityChange: 25,
              scoreChange: 150,
              finding: 'CONFORMITY',
              feedback: 'Outstanding technical proof! Demonstrating AWS S3 WORM Object Lock verified evidence integrity.',
              mitigationTips: ['Use WORM storage modes for all security incident forensic artifacts.']
            }
          ]
        },
        'ev-4-b': {
          objectionText: 'YOU WIPED THE CONTAINER INSTANCE WITHOUT TAKING A FORENSIC SNAPSHOT?! You destroyed the malware sample, memory traces, and execution context! Under ISO 27001 A.5.28, failing to preserve evidence during incident handling is a critical breakdown!',
          auditorExpression: 'angry',
          defenseOptions: [
            {
              id: 'def-4b-1',
              title: 'Option 1: Rely on Datadog Centralized Immutable Stream as Compensating Log',
              strategy: 'compensating_control',
              dialogue: 'Auditor Vance, while the ephemerality of Kubernetes containers led to pod destruction, all container system calls, network sockets, and stdout streams were captured live by eBPF agents and streamed to Datadog WORM storage. Here is the full eBPF telemetry log.',
              auditorResponse: 'Live eBPF system call capture provides strong compensating visibility into process execution. However, container wiping without automated snapshotting remains a flaw. MINOR NON-CONFORMITY ISSUED.',
              credibilityChange: 5,
              scoreChange: -30,
              finding: 'MINOR_NC',
              feedback: 'Demonstrating eBPF live telemetry stream prevented a Major NC.',
              mitigationTips: ['Implement automated memory snapshot triggers prior to container termination scripts.']
            },
            {
              id: 'def-4b-2',
              title: 'Option 2: Claim Staging environments don\'t require incident evidence preservation',
              strategy: 'bluff',
              dialogue: 'Staging contains zero customer data! Why waste time and storage preserving malware logs on a staging server when we can just wipe it in 3 seconds?',
              auditorResponse: 'Malware executing in staging can pivot laterally into production CI/CD pipelines! Treating staging incidents casually demonstrates poor threat containment maturity! MAJOR NON-CONFORMITY!',
              credibilityChange: -30,
              scoreChange: -170,
              finding: 'MAJOR_NC',
              feedback: 'Treating staging environment compromises as exempt from incident handling is a dangerous misconception.',
              mitigationTips: ['Apply incident response and evidence preservation controls across all staging & production assets.']
            }
          ]
        }
      }
    }
  ]
};
