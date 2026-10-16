import { Episode } from '../types';

export const EPISODES_DATABASE: Episode[] = [
  {
    id: 0,
    slug: 'orientation-tiering',
    title: 'Episode 0: The NESA Blueprint & Entity Tiering',
    subtitle: 'Determine Your Entity Tier (T1-T4) & Establish National Defense',
    estimatedMinutes: 8,
    nesaFocus: 'NESA Framework Overview & Applicability Tiering System',
    bannerColor: 'bg-amber-400 text-black',
    introPanels: [
      {
        id: 1,
        characterId: 'saeed',
        expression: 'speaking',
        speechBubbleText: "Welcome aboard, Cyber Guardian! You have been appointed to safeguard Emirates National Infrastructure.",
        narrationText: "ABU DHABI CYBER COMMAND CENTER — 09:00 AM",
        soundFx: "ALERT!",
        panelBgGradient: "from-amber-100 to-amber-200"
      },
      {
        id: 2,
        characterId: 'maya',
        expression: 'excited',
        speechBubbleText: "Before we deploy a single firewall, we must determine our entity's NESA Applicability Tier (T1 to T4)!",
        narrationText: "NESA IAS mandates different control counts based on CNI criticality.",
        soundFx: "TIER CHECK!",
        panelBgGradient: "from-cyan-100 to-cyan-200",
        knowledgeCheck: {
          question: "Which NESA Applicability Tier is mandatory for Critical National Infrastructure (CNI) entities like power grids and national banks?",
          options: [
            "Tier 4 (T4) — Baseline optional controls",
            "Tier 1 (T1) — Highest critical scope with 100% control enforcement",
            "Tier 3 (T3) — Medium vendor scope",
            "Tier 0 — Unregulated classification"
          ],
          correctIndex: 1,
          explanation: "Tier 1 (T1) applies to CNI entities where system failure directly impacts national security, public health, or economic stability.",
          nesaRef: "NESA IAS Tier Framework (CNI Mandates)",
          xpReward: 25
        }
      },
      {
        id: 3,
        characterId: 'hacker',
        expression: 'warning',
        speechBubbleText: "If they misclassify their tier, we'll exploit their unmapped controls before they even realize it!",
        narrationText: "MEANWHILE... IN THE CYBER SHADOW LAIR...",
        soundFx: "PROBLING...",
        panelBgGradient: "from-rose-100 to-rose-200"
      }
    ],
    hasMiniGame: true,
    miniGameType: 'tier_calc',
    scenarios: [
      {
        id: 'scen_0_1',
        title: 'Classification of Federal Grid Operations',
        nesaCategory: 'Tiering & Scope Assessment',
        prologuePanels: [
          {
            id: 1,
            characterId: 'maya',
            expression: 'speaking',
            speechBubbleText: "Our entity manages the SCADA power distribution network and citizen customer portals. What is our NESA Tier?",
            panelBgGradient: "from-blue-100 to-cyan-100"
          }
        ],
        question: "How should our entity's NESA IAS compliance tier be classified?",
        choices: [
          {
            id: 'c1',
            text: "Tier 4 (T4) — Since we have fewer than 200 office workers, we only need basic baseline controls.",
            characterReaction: {
              characterId: 'maya',
              text: "Incorrect! Employee count does NOT reduce CNI criticality. Power grid disruption affects the nation!",
              expression: 'warning'
            },
            complianceScoreDelta: -10,
            securityScoreDelta: -5,
            isOptimal: false,
            nesaControlRef: "NESA Tier Framework (CNI Rules)",
            explanation: "Tier classification is driven by national impact and Critical National Infrastructure (CNI) status, not office headcounts.",
            feedbackSoundFx: "MISCLASSIFIED!"
          },
          {
            id: 'c2',
            text: "Tier 1 (T1) — We operate Critical National Infrastructure (CNI); full implementation of all 188 NESA controls is mandatory.",
            characterReaction: {
              characterId: 'saeed',
              text: "Spot on! CNI entities require the highest rigor (Tier 1) to safeguard national stability.",
              expression: 'victorious'
            },
            complianceScoreDelta: 20,
            securityScoreDelta: 15,
            isOptimal: true,
            nesaControlRef: "NESA Tier 1 Applicability Mandate",
            explanation: "Tier 1 applies to critical sectors (Energy, Finance, Health, Water, Telecom) where outage directly threatens national security.",
            feedbackSoundFx: "PERFECT MATCH!"
          },
          {
            id: 'c3',
            text: "Tier 3 (T3) — We should claim Tier 3 to save budget on independent audits.",
            characterReaction: {
              characterId: 'auditor',
              text: "Under-declaring your tier during NESA audit leads to immediate compliance failure and regulatory fines!",
              expression: 'serious'
            },
            complianceScoreDelta: -15,
            securityScoreDelta: -10,
            isOptimal: false,
            nesaControlRef: "NESA M5.1 Regulatory Oversight",
            explanation: "Entities cannot self-downgrade their tier to evade regulatory requirements.",
            feedbackSoundFx: "AUDIT REJECTED!"
          }
        ]
      }
    ]
  },
  {
    id: 1,
    slug: 'management-controls',
    title: 'Episode 1: Management Controls — The Governance Fortress',
    subtitle: 'Master NESA Governance, Risk Treatment Plans (RTP), HR & Awareness (M1-M6)',
    estimatedMinutes: 12,
    nesaFocus: 'NESA Management Controls M1, M2, M3, M4, M5, M6',
    bannerColor: 'bg-cyan-400 text-black',
    introPanels: [
      {
        id: 1,
        characterId: 'saeed',
        expression: 'speaking',
        speechBubbleText: "Without strong Management Controls, technical firewalls are just expensive paperweights!",
        narrationText: "EXECUTIVE BOARDROOM — THE GOVERNANCE BRIEFING",
        soundFx: "GOVERN!",
        panelBgGradient: "from-amber-100 to-yellow-200"
      },
      {
        id: 2,
        characterId: 'maya',
        expression: 'excited',
        speechBubbleText: "We need an approved Security Strategy (M1.1), a formal Risk Treatment Plan (M2.2), and strict HR offboarding (M4.2)!",
        soundFx: "STRATEGY!",
        panelBgGradient: "from-cyan-100 to-blue-200",
        knowledgeCheck: {
          question: "Under NESA M1.1 Governance, how frequently must an entity's Information Security Strategy and Policies be formally reviewed?",
          options: [
            "At least annually, or immediately after major technical or regulatory changes",
            "Every 5 years during corporate restructuring",
            "Only when an external audit failure occurs",
            "Never once signed by the CISO"
          ],
          correctIndex: 0,
          explanation: "Annual review is mandatory under NESA M1.1 to ensure security policies stay aligned with emerging threats.",
          nesaRef: "NESA M1.1 Governance Policy",
          xpReward: 25
        }
      }
    ],
    hasMiniGame: true,
    miniGameType: 'risk_matrix',
    scenarios: [
      {
        id: 'scen_1_1',
        title: 'Unsanctioned Cloud Migration (Shadow IT)',
        nesaCategory: 'M1.1 Governance & M3.1 Project Security',
        prologuePanels: [
          {
            id: 1,
            characterId: 'maya',
            expression: 'warning',
            speechBubbleText: "The marketing team just launched a public cloud customer survey storing citizen phone numbers on an unvetted US server!",
            panelBgGradient: "from-rose-100 to-amber-100"
          }
        ],
        question: "How do you address this unsanctioned cloud project under NESA Governance?",
        choices: [
          {
            id: 'c1',
            text: "Allow it to run as long as marketing promises not to leak passwords.",
            characterReaction: {
              characterId: 'saeed',
              text: "Unacceptable! Non-vetted cloud storage violates UAE data residency and NESA M3.1 requirements!",
              expression: 'serious'
            },
            complianceScoreDelta: -15,
            securityScoreDelta: -15,
            isOptimal: false,
            nesaControlRef: "M3.1 Project Integration & M1.1 Strategy",
            explanation: "All projects handling entity data must undergo security review gates before deployment.",
            feedbackSoundFx: "SHADOW REJECTED!"
          },
          {
            id: 'c2',
            text: "Halt external access, conduct a NESA Risk Assessment (M2.1), enforce encryption, and establish a formal vendor security agreement.",
            characterReaction: {
              characterId: 'maya',
              text: "Excellent decision! Bring shadow IT into compliance through risk assessment and security controls.",
              expression: 'victorious'
            },
            complianceScoreDelta: 25,
            securityScoreDelta: 20,
            isOptimal: true,
            nesaControlRef: "M2.1 Risk Assessment & M3.1 Vendor Management",
            explanation: "Remediating unsanctioned systems via formal risk assessment and vendor evaluation satisfies NESA M2 and M3 controls.",
            feedbackSoundFx: "SECURED & COMPLIANT!"
          }
        ]
      },
      {
        id: 'scen_1_2',
        title: 'Hostile Employee Offboarding & Access Revocation',
        nesaCategory: 'M4.2 HR Security',
        prologuePanels: [
          {
            id: 1,
            characterId: 'saeed',
            expression: 'serious',
            speechBubbleText: "A disgruntled Senior Database Administrator was just terminated for policy violations. He is leaving the building right now!",
            panelBgGradient: "from-amber-100 to-rose-200"
          }
        ],
        question: "What immediate action must be taken to satisfy NESA M4.2?",
        choices: [
          {
            id: 'c1',
            text: "Schedule Active Directory account removal for Friday's routine IT maintenance batch.",
            characterReaction: {
              characterId: 'hacker',
              text: "Thanks for the delay! I'll wipe the database backups from my phone before Friday!",
              expression: 'excited'
            },
            complianceScoreDelta: -25,
            securityScoreDelta: -30,
            isOptimal: false,
            nesaControlRef: "M4.2 Immediate Access Revocation",
            explanation: "Delayed revocation allows disgruntled insiders time to wipe logs or exfiltrate sensitive data.",
            feedbackSoundFx: "DATA LOSS RISK!"
          },
          {
            id: 'c2',
            text: "Trigger immediate zero-delay account revocation across AD, VPN, PAM, cloud instances, and collect physical access badges instantly.",
            characterReaction: {
              characterId: 'tariq',
              text: "All credentials killed in 45 seconds! Zero residual access window left open!",
              expression: 'victorious'
            },
            complianceScoreDelta: 25,
            securityScoreDelta: 25,
            isOptimal: true,
            nesaControlRef: "M4.2 Offboarding & Access Revocation",
            explanation: "NESA M4.2 mandates immediate access destruction upon notification of employee departure.",
            feedbackSoundFx: "ACCESS TERMINATED!"
          }
        ]
      }
    ]
  },
  {
    id: 2,
    slug: 'technical-controls',
    title: 'Episode 2: Technical & Operational Shield',
    subtitle: 'Deploy IAM, Asset CMDB, Network Isolation, and Vulnerability SLAs (T1-T8)',
    estimatedMinutes: 12,
    nesaFocus: 'NESA Technical Controls T1, T2, T3, T4, T5, T6',
    bannerColor: 'bg-emerald-400 text-black',
    introPanels: [
      {
        id: 1,
        characterId: 'tariq',
        expression: 'excited',
        speechBubbleText: "Time to get technical! We are fortifying our Next-Gen Firewalls, PAM Vaults, and Patch Pipelines!",
        narrationText: "CYBER DEFENSE OPERATIONS CENTER (SOC)",
        soundFx: "SHIELD UP!",
        panelBgGradient: "from-emerald-100 to-teal-200",
        knowledgeCheck: {
          question: "Under NESA T2.1 & T2.2, what is strictly required for managing privileged administrative accounts?",
          options: [
            "Sharing a single admin password via email among IT staff",
            "Privileged Access Management (PAM) vaulting with hardware multi-factor authentication (MFA)",
            "Using standard 6-character single-factor passwords",
            "Disabling administrative audit logs to save disk space"
          ],
          correctIndex: 1,
          explanation: "NESA T2.1 & T2.2 mandate PAM vaults, named individual accounts, and hardware token MFA for all administrative access.",
          nesaRef: "NESA T2.1 & T2.2 IAM Mandates",
          xpReward: 25
        }
      },
      {
        id: 2,
        characterId: 'hacker',
        expression: 'warning',
        speechBubbleText: "We found an unpatched SCADA jump host running Telnet with default credentials... Let's break in!",
        soundFx: "EXPLOIT!",
        panelBgGradient: "from-rose-100 to-purple-200"
      }
    ],
    hasMiniGame: true,
    miniGameType: 'network_seg',
    scenarios: [
      {
        id: 'scen_2_1',
        title: 'Privileged Access & MFA for Domain Administrators',
        nesaCategory: 'T2.1 & T2.2 Access Control & PAM',
        prologuePanels: [
          {
            id: 1,
            characterId: 'tariq',
            expression: 'warning',
            speechBubbleText: "Three IT administrators are using a single shared 'admin_root' password without MFA to manage critical firewalls!",
            panelBgGradient: "from-emerald-100 to-rose-100"
          }
        ],
        question: "How do you restructure privileged access to conform with NESA T2.1 and T2.2?",
        choices: [
          {
            id: 'c1',
            text: "Change the shared password every 30 days and send it via WhatsApp.",
            characterReaction: {
              characterId: 'auditor',
              text: "Shared accounts destroy accountability and violate T2.2! Instant audit penalty!",
              expression: 'serious'
            },
            complianceScoreDelta: -20,
            securityScoreDelta: -20,
            isOptimal: false,
            nesaControlRef: "T2.2 Privileged Access Management",
            explanation: "Shared accounts prevent individual accountability during forensic incident investigations.",
            feedbackSoundFx: "AUDIT FAIL!"
          },
          {
            id: 'c2',
            text: "Deploy a Privileged Access Management (PAM) vault with hardware token MFA, named admin accounts, and full session recording.",
            characterReaction: {
              characterId: 'saeed',
              text: "Outstanding technical defense! Individual accountability and recorded sessions meet top T1 standards!",
              expression: 'victorious'
            },
            complianceScoreDelta: 25,
            securityScoreDelta: 25,
            isOptimal: true,
            nesaControlRef: "T2.1 & T2.2 PAM & MFA Mandates",
            explanation: "PAM vaulting with session recording and hardware MFA guarantees zero shared secret exposure.",
            feedbackSoundFx: "PAM ENFORCED!"
          }
        ]
      },
      {
        id: 'scen_2_2',
        title: 'Zero-Day Vulnerability Patching SLA Crisis',
        nesaCategory: 'T4.1 Vulnerability Management',
        prologuePanels: [
          {
            id: 1,
            characterId: 'tariq',
            expression: 'serious',
            speechBubbleText: "A Critical (CVSS 9.8) Remote Code Execution vulnerability was just released for our core perimeter web gateway!",
            panelBgGradient: "from-amber-100 to-rose-200"
          }
        ],
        question: "What patching response meets NESA T4.1 Critical SLA requirements?",
        choices: [
          {
            id: 'c1',
            text: "Wait for the quarterly scheduled patch window next month so we don't disrupt daytime operations.",
            characterReaction: {
              characterId: 'hacker',
              text: "30 days of unpatched RCE? Perfect timing for our ransomware payload!",
              expression: 'excited'
            },
            complianceScoreDelta: -25,
            securityScoreDelta: -25,
            isOptimal: false,
            nesaControlRef: "T4.1 Patching SLA Mandates",
            explanation: "Waiting 30 days for a CVSS 9.8 critical perimeter vulnerability directly violates NESA 7-14 day critical patch SLAs.",
            feedbackSoundFx: "BREACH RISK!"
          },
          {
            id: 'c2',
            text: "Trigger the Emergency Patch Procedure: test in staging immediately and apply the vendor patch within 7 days.",
            characterReaction: {
              characterId: 'tariq',
              text: "Patch tested, verified, and pushed in 48 hours! Attack vector neutralized!",
              expression: 'victorious'
            },
            complianceScoreDelta: 25,
            securityScoreDelta: 25,
            isOptimal: true,
            nesaControlRef: "T4.1 Emergency Patch Management",
            explanation: "Emergency patch protocols ensure critical perimeter vulnerabilities are remediated within NESA SLA guidelines.",
            feedbackSoundFx: "PATCHED!"
          }
        ]
      }
    ]
  },
  {
    id: 3,
    slug: 'incident-response',
    title: 'Episode 3: Emergency Incident Response & Ransomware Crisis',
    subtitle: 'Contain Ransomware Attack, Preserve Forensic Evidence, & Report to aeCERT (T7-T8)',
    estimatedMinutes: 10,
    nesaFocus: 'NESA Technical Controls T7 (Incident Mgmt) & T8 (Business Continuity)',
    bannerColor: 'bg-rose-500 text-white',
    introPanels: [
      {
        id: 1,
        characterId: 'tariq',
        expression: 'warning',
        speechBubbleText: "RED ALERT! Ransomware detected on 4 domain controllers! Files are locking down!",
        narrationText: "EMIRATES CENTRAL CNI POWER FACILITY — 02:14 AM",
        soundFx: "SIREN!!!",
        panelBgGradient: "from-rose-200 to-rose-400",
        knowledgeCheck: {
          question: "When a critical CNI cyber breach or ransomware outbreak is confirmed, within what SLA must aeCERT be notified?",
          options: [
            "Within 30 calendar days",
            "Within 24 hours of incident confirmation",
            "At the end of the quarterly reporting window",
            "Notification is optional if backups exist"
          ],
          correctIndex: 1,
          explanation: "NESA T7.1 requires rapid regulatory incident notification to aeCERT / UAE Cyber Security Council within 24 hours.",
          nesaRef: "NESA T7.1 Incident Reporting SLA",
          xpReward: 25
        }
      },
      {
        id: 2,
        characterId: 'saeed',
        expression: 'serious',
        speechBubbleText: "Execute NESA T7.1 Incident Response Playbook! Isolate affected subnets and notify aeCERT immediately!",
        soundFx: "CONTAIN!",
        panelBgGradient: "from-amber-100 to-rose-300"
      }
    ],
    hasMiniGame: true,
    miniGameType: 'incident_clock',
    scenarios: [
      {
        id: 'scen_3_1',
        title: 'Ransomware Outbreak & Mandatory Regulatory SLA',
        nesaCategory: 'T7.1 Incident Response & Reporting',
        prologuePanels: [
          {
            id: 1,
            characterId: 'maya',
            expression: 'serious',
            speechBubbleText: "The ransomware operators are demanding $5 Million USD and threatening to leak CNI operational diagrams!",
            panelBgGradient: "from-rose-100 to-rose-300"
          }
        ],
        question: "What is the mandated strategy under NESA T7.1 and T8.1?",
        choices: [
          {
            id: 'c1',
            text: "Pay the ransom secretly, wipe all server logs to hide the breach, and tell no one.",
            characterReaction: {
              characterId: 'auditor',
              text: "Paying ransoms and hiding breaches violates UAE cyber laws and NESA T7.1 mandatory reporting rules!",
              expression: 'serious'
            },
            complianceScoreDelta: -30,
            securityScoreDelta: -30,
            isOptimal: false,
            nesaControlRef: "T7.1 Mandatory Breach Notification",
            explanation: "Covering up breaches and paying ransoms without reporting violates national cyber regulations.",
            feedbackSoundFx: "LAW VIOLATION!"
          },
          {
            id: 'c2',
            text: "Isolate infected network VLANs, capture RAM/disk forensics, report to aeCERT / UAE Cyber Security Council, and restore clean systems from immutable WORM backups.",
            characterReaction: {
              characterId: 'saeed',
              text: "Masterful crisis leadership! Immutable backups restored operational control without paying a single cent!",
              expression: 'victorious'
            },
            complianceScoreDelta: 30,
            securityScoreDelta: 30,
            isOptimal: true,
            nesaControlRef: "T7.1 Incident Mgmt & T8.1 Immutable DR Vaults",
            explanation: "Isolating infected segments, reporting to aeCERT within regulatory SLAs, and restoring from air-gapped backups is the exact NESA protocol.",
            feedbackSoundFx: "INCIDENT CONTAINED!"
          }
        ]
      }
    ]
  },
  {
    id: 4,
    slug: 'audit-defense',
    title: 'Episode 4: The Audit Room Defense',
    subtitle: 'Face Senior Auditor Mansoor & Defend Your Control Evidence Artifacts (M5.1)',
    estimatedMinutes: 8,
    nesaFocus: 'NESA Compliance Audit M5.1 & Evidence Validation',
    bannerColor: 'bg-teal-400 text-black',
    introPanels: [
      {
        id: 1,
        characterId: 'auditor',
        expression: 'serious',
        speechBubbleText: "I am Auditor Mansoor. Today we review your NESA IAS evidence portfolio. Verbal promises carry zero weight!",
        narrationText: "NESA INDEPENDENT COMPLIANCE AUDIT ROOM",
        soundFx: "AUDIT TIME!",
        panelBgGradient: "from-teal-100 to-teal-300",
        knowledgeCheck: {
          question: "When facing an independent NESA compliance auditor (M5.1), which item constitutes acceptable audit evidence?",
          options: [
            "Verbal promises and unverified email commitments",
            "Automated system configuration exports, SIEM log samples, and signed meeting minutes",
            "Outdated draft policies from 4 years ago",
            "Self-declarations without supporting technical exports"
          ],
          correctIndex: 1,
          explanation: "Auditors require objective technical evidence artifacts (system rulebase exports, SIEM logs) rather than verbal assertions.",
          nesaRef: "NESA M5.1 Audit Standards",
          xpReward: 25
        }
      },
      {
        id: 2,
        characterId: 'maya',
        expression: 'excited',
        speechBubbleText: "We have compiled complete evidence folders: ISSC meeting minutes, PAM logs, Penetration test reports, and DR failover logs!",
        soundFx: "EVIDENCE READY!",
        panelBgGradient: "from-cyan-100 to-emerald-200"
      }
    ],
    scenarios: [
      {
        id: 'scen_4_1',
        title: 'Auditing Network DMZ & Firewall Rulebase',
        nesaCategory: 'M5.1 Audit & T5.1 Network Security',
        prologuePanels: [
          {
            id: 1,
            characterId: 'auditor',
            expression: 'speaking',
            speechBubbleText: "Show me your evidence that no unauthorized 'Any-Any' traffic rules exist between your IT corporate network and SCADA OT network.",
            panelBgGradient: "from-teal-100 to-indigo-100"
          }
        ],
        question: "Which evidence artifact satisfies Auditor Mansoor for NESA T5.1?",
        choices: [
          {
            id: 'c1',
            text: "A signed declaration from the network engineer stating 'All firewalls are configured safely'.",
            characterReaction: {
              characterId: 'auditor',
              text: "Declarations without technical export verification fail the audit. Show me the rulebase export!",
              expression: 'serious'
            },
            complianceScoreDelta: -15,
            securityScoreDelta: -10,
            isOptimal: false,
            nesaControlRef: "M5.1 Evidence Collection Standards",
            explanation: "Auditors require objective system evidence exports, not subjective self-declarations.",
            feedbackSoundFx: "EVIDENCE INSUFFICIENT!"
          },
          {
            id: 'c2',
            text: "Automated firewall rulebase policy export, zero 'Any-Any' permit rules, and quarterly firewall audit sign-off logs.",
            characterReaction: {
              characterId: 'auditor',
              text: "Flawless evidence package! T5.1 rulebase compliance confirmed 100%!",
              expression: 'victorious'
            },
            complianceScoreDelta: 25,
            securityScoreDelta: 20,
            isOptimal: true,
            nesaControlRef: "T5.1 Firewall Rulebase & M5.1 Evidence",
            explanation: "Automated policy exports with verified zero 'any-any' permits provide definitive proof for auditors.",
            feedbackSoundFx: "EVIDENCE ACCEPTED!"
          }
        ]
      }
    ]
  }
];
