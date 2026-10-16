import { Module } from "../types";

export const gameModules: Module[] = [
  {
    id: "module-1",
    title: "Module 1: The Midnight Alarm & Initial Triage",
    scenes: [
      {
        id: "m1-s1",
        speaker: "System",
        speakerRole: "System",
        dialogue: "02:14 AM. Your phone buzzes aggressively. PagerDuty alert: CRITICAL_INFRA_ENCRYPTION_DETECTED. You are the Lead GRC Manager.",
        nextSceneId: "m1-s2"
      },
      {
        id: "m1-s2",
        speaker: "Dave",
        speakerRole: "Tech",
        dialogue: "Boss, wake up! A ransomware variant just encrypted our primary EU cloud database clusters. Over 50 services are dead.",
        nextSceneId: "m1-s3"
      },
      {
        id: "m1-s3",
        speaker: "Player",
        speakerRole: "Player",
        dialogue: "What kind of data are we talking about? Is customer PII impacted?",
        nextSceneId: "m1-s4"
      },
      {
        id: "m1-s4",
        speaker: "Dave",
        speakerRole: "Tech",
        dialogue: "It's the core CRM database. Names, emails, phone numbers, and transaction histories for roughly 2.4 million European citizens. Financial card tokens are safe on Stripe, but we don't know if exfiltration occurred yet.",
        options: [
          {
            id: "m1-opt1",
            text: "Order immediate total network isolation of the affected VPCs, cutting off all external and internal traffic immediately.",
            complianceDelta: 15,
            reputationDelta: -10,
            feedback: "Aggressive containment executed. You stopped lateral movement, but operations are completely halted.",
            nextSceneId: "m1-s5-a"
          },
          {
            id: "m1-opt2",
            text: "Keep systems running behind a read-only honeypot proxy to watch the attacker's exfiltration routines in real time.",
            complianceDelta: -15,
            reputationDelta: 10,
            feedback: "Extremely risky! Leaving PII exposed to active threat actors violates GDPR Article 32 security principles.",
            nextSceneId: "m1-s5-b"
          },
          {
            id: "m1-opt3",
            text: "Selectively disconnect database replicas while keeping API gateways active to buy time for assessment.",
            complianceDelta: 5,
            reputationDelta: 0,
            feedback: "A moderate middle ground, though partial isolation allowed some staging directories to be copied.",
            nextSceneId: "m1-s5-c"
          }
        ]
      },
      {
        id: "m1-s5-a",
        speaker: "Dave",
        speakerRole: "Tech",
        dialogue: "Plugs pulled. Forensics team is booting up immutable backup snapshots in our clean sandbox environment.",
        nextSceneId: "m1-s6"
      },
      {
        id: "m1-s5-b",
        speaker: "Dave",
        speakerRole: "Tech",
        dialogue: "Bad move! The attacker detected our monitoring script and instantly dumped 500k records to an external C2 server before we yanked the cables.",
        nextSceneId: "m1-s6"
      },
      {
        id: "m1-s5-c",
        speaker: "Dave",
        speakerRole: "Tech",
        dialogue: "We stopped the bleed halfway, but about 20% of user profiles were accessed during the delay.",
        nextSceneId: "m1-s6"
      },
      {
        id: "m1-s6",
        speaker: "System",
        speakerRole: "System",
        dialogue: "03:45 AM. Initial technical triage concludes. The Emergency Crisis Committee convenes in the virtual war room.",
        nextSceneId: null
      }
    ]
  },
  {
    id: "module-2",
    title: "Module 2: Chain of Custody & Forensic Integrity",
    scenes: [
      {
        id: "m2-s1",
        speaker: "Marcus",
        speakerRole: "Legal",
        dialogue: "Before we do anything else, we need to ensure our forensic evidence meets ISO/IEC 27037 standards. If our server logs are contaminated during reboot, court admissibility goes out the window.",
        nextSceneId: "m2-s2"
      },
      {
        id: "m2-s2",
        speaker: "Dave",
        speakerRole: "Tech",
        dialogue: "Sysadmins want to reboot the hypervisors right now to clear stuck memory buffers and restore services faster!",
        nextSceneId: "m2-s3"
      },
      {
        id: "m2-s3",
        speaker: "Player",
        speakerRole: "Player",
        dialogue: "How do we handle the hypervisor reboot request against forensic requirements?",
        options: [
          {
            id: "m2-opt1",
            text: "Prohibit any reboots until full RAM bit-stream dumps and cryptographic hash manifests (SHA-256) are secured for every node.",
            complianceDelta: 20,
            reputationDelta: -5,
            feedback: "Perfect forensic rigor. Legal and regulators will praise your verifiable chain of custody, though downtime is extended.",
            nextSceneId: "m2-s4-a"
          },
          {
            id: "m2-opt2",
            text: "Allow immediate reboots to restore customer services. Getting back online is more important than abstract log files.",
            complianceDelta: -25,
            reputationDelta: 15,
            feedback: "Disastrous for compliance. You destroyed volatile RAM artifacts, blinding investigators and violating accountability requirements.",
            nextSceneId: "m2-s4-b"
          }
        ]
      },
      {
        id: "m2-s4-a",
        speaker: "Marcus",
        speakerRole: "Legal",
        dialogue: "Flawless execution. Cryptographic hashes recorded. We can prove exactly what happened when the DPA comes knocking.",
        nextSceneId: "m2-s5"
      },
      {
        id: "m2-s4-b",
        speaker: "Marcus",
        speakerRole: "Legal",
        dialogue: "Unbelievable. Volatile memory is wiped. We have no proof of how the attacker entered or what tokens were stolen.",
        nextSceneId: "m2-s5"
      },
      {
        id: "m2-s5",
        speaker: "System",
        speakerRole: "System",
        dialogue: "06:30 AM. Dawn breaks over corporate headquarters. External stakeholders start flooding phone lines.",
        nextSceneId: null
      }
    ]
  },
  {
    id: "module-3",
    title: "Module 3: The PR vs. Legal Crossfire",
    scenes: [
      {
        id: "m3-s1",
        speaker: "Sarah",
        speakerRole: "PR",
        dialogue: "TechCrunch just published an article saying our servers are down and customer data is for sale on Telegram! My inbox is exploding.",
        nextSceneId: "m3-s2"
      },
      {
        id: "m3-s2",
        speaker: "Sarah",
        speakerRole: "PR",
        dialogue: "We need to issue a statement immediately. I want to say it's 'scheduled infrastructure maintenance with minor caching glitches'.",
        nextSceneId: "m3-s3"
      },
      {
        id: "m3-s3",
        speaker: "Marcus",
        speakerRole: "Legal",
        dialogue: "Are you insane, Sarah? Lying to the public and capital markets about a cyberattack is securities fraud and catastrophic regulatory negligence!",
        options: [
          {
            id: "m3-opt1",
            text: "Side with PR: Publish the 'maintenance' spin to protect our stock price opening bell.",
            complianceDelta: -30,
            reputationDelta: 10,
            feedback: "Short-term stock defense, but when the truth inevitably emerges, regulatory penalties and shareholder lawsuits will be nuclear.",
            nextSceneId: "m3-s4-a"
          },
          {
            id: "m3-opt2",
            text: "Side with Legal: Absolute radio silence. Refuse all media inquiries until forensic reports are verified.",
            complianceDelta: 10,
            reputationDelta: -20,
            feedback: "Legally defensible, but the information vacuum allows hostile forums to invent terrifying rumors.",
            nextSceneId: "m3-s4-b"
          },
          {
            id: "m3-opt3",
            text: "Forge a transparent middle path: Issue a factual holding statement acknowledging a cybersecurity incident under active investigation.",
            complianceDelta: 20,
            reputationDelta: 10,
            feedback: "Exemplary crisis communications. You demonstrate integrity and control without guessing premature facts.",
            nextSceneId: "m3-s4-c"
          }
        ]
      },
      {
        id: "m3-s4-a",
        speaker: "Sarah",
        speakerRole: "PR",
        dialogue: "Statement posted. Stock opened flat, but whistleblowers inside IT are looking uneasy...",
        nextSceneId: "m3-s5"
      },
      {
        id: "m3-s4-b",
        speaker: "Marcus",
        speakerRole: "Legal",
        dialogue: "Silence maintained. Twitter is roasting us as incompetent, but legally our hands are clean.",
        nextSceneId: "m3-s5"
      },
      {
        id: "m3-s4-c",
        speaker: "Sarah",
        speakerRole: "PR",
        dialogue: "Respectable press release issued. Markets appreciate the honesty even if shares dipped 3%.",
        nextSceneId: "m3-s5"
      },
      {
        id: "m3-s5",
        speaker: "System",
        speakerRole: "System",
        dialogue: "12:00 PM. Day 1 midday review. The 72-hour GDPR Article 33 countdown clock is ticking loudly.",
        nextSceneId: null
      }
    ]
  },
  {
    id: "module-4",
    title: "Module 4: The 72-Hour GDPR Article 33 Clock",
    scenes: [
      {
        id: "m4-s1",
        speaker: "Marcus",
        speakerRole: "Legal",
        dialogue: "Let's review our statutory obligations under GDPR Article 33. We have 72 hours from first awareness to notify the Supervisory Authority. Our deadline is exactly 48 hours from now.",
        nextSceneId: "m4-s2"
      },
      {
        id: "m4-s2",
        speaker: "CEO",
        speakerRole: "CEO",
        dialogue: "Can we delay filing until we know every single impacted user's exact social security number and shoe size? I don't want to panic the DPC.",
        options: [
          {
            id: "m4-opt1",
            text: "Explain that Article 33 allows phased notification. We file the initial notification now with known facts, and submit detailed updates iteratively.",
            complianceDelta: 25,
            reputationDelta: 5,
            feedback: "Masterclass in regulatory compliance. EDPB guidelines explicitly encourage phased reporting when complete scoping takes time.",
            nextSceneId: "m4-s3-a"
          },
          {
            id: "m4-opt2",
            text: "Agree with the CEO: Wait until our forensic audit is 100% complete next week before sending any paperwork to regulators.",
            complianceDelta: -35,
            reputationDelta: 0,
            feedback: "Severe violation of Article 33. Missing the 72-hour window without justification invites maximum statutory fines (up to €10M or 2% global turnover).",
            nextSceneId: "m4-s3-b"
          },
          {
            id: "m4-opt3",
            text: "File a vague notification claiming zero personal data was accessed, just to check the bureaucratic box and avoid inquiries.",
            complianceDelta: -40,
            reputationDelta: -10,
            feedback: "Deliberately misleading a Supervisory Authority is a criminal offense under European data protection laws.",
            nextSceneId: "m4-s3-c"
          }
        ]
      },
      {
        id: "m4-s3-a",
        speaker: "Marcus",
        speakerRole: "Legal",
        dialogue: "Initial notification dispatched to the Irish DPC within 30 hours. They acknowledge receipt and appreciate our promptness.",
        nextSceneId: "m4-s4"
      },
      {
        id: "m4-s3-b",
        speaker: "Marcus",
        speakerRole: "Legal",
        dialogue: "Hour 80 arrives. We finally submit our report. The DPC immediately flags the 8-hour statutory deadline breach for formal investigation.",
        nextSceneId: "m4-s4"
      },
      {
        id: "m4-s3-c",
        speaker: "Marcus",
        speakerRole: "Legal",
        dialogue: "The DPC's technical auditors ran an independent port scan and proved exfiltration occurred. They are launching a perjury inquiry.",
        nextSceneId: "m4-s4"
      },
      {
        id: "m4-s4",
        speaker: "System",
        speakerRole: "System",
        dialogue: "Day 2, 02:00 AM. A new crisis erupts in the server room as the threat actor ups the ante.",
        nextSceneId: null
      }
    ]
  },
  {
    id: "module-5",
    title: "Module 5: The Extortion & Ransom Dilemma",
    scenes: [
      {
        id: "m5-s1",
        speaker: "Dave",
        speakerRole: "Tech",
        dialogue: "Boss, look at this Tor portal link. The 'LockBit-Alpha' gang just published 50,000 customer sample records. They are demanding $4.5 million in Monero within 24 hours or they dump the rest.",
        nextSceneId: "m5-s2"
      },
      {
        id: "m5-s2",
        speaker: "CEO",
        speakerRole: "CEO",
        dialogue: "$4.5 million is less than our insurance deductible plus brand damage! Can we just pay it quietly using cryptocurrency from our corporate treasury?",
        options: [
          {
            id: "m5-opt1",
            text: "Strictly forbid ransom payment. Cite OFAC sanctions risks, money laundering laws, and the statistical reality that extortionists rarely delete stolen data.",
            complianceDelta: 20,
            reputationDelta: 10,
            feedback: "Ethically and legally sound. Funding sanctioned cybercriminal syndicates invites federal criminal investigation.",
            nextSceneId: "m5-s3-a"
          },
          {
            id: "m5-opt2",
            text: "Authorize the ransom payment via a third-party broker to make the problem go away instantly.",
            complianceDelta: -30,
            reputationDelta: -20,
            feedback: "Illegal and catastrophic. You violated international anti-terrorism and sanctions laws, and the hackers leaked the remaining data anyway 3 days later.",
            nextSceneId: "m5-s3-b"
          },
          {
            id: "m5-opt3",
            text: "Propose negotiating down to $500k while notifying law enforcement (FBI/Europol) in parallel.",
            complianceDelta: 5,
            reputationDelta: -5,
            feedback: "A grey area. Law enforcement discourages negotiations, but keeping them briefed prevents clandestine sanctions violations.",
            nextSceneId: "m5-s3-c"
          }
        ]
      },
      {
        id: "m5-s3-a",
        speaker: "CEO",
        speakerRole: "CEO",
        dialogue: "Understood. We stand firm against extortion. Let's focus our energy on containment and notifying victims.",
        nextSceneId: "m5-s4"
      },
      {
        id: "m5-s3-b",
        speaker: "Marcus",
        speakerRole: "Legal",
        dialogue: "We just wired $4.5M to a wallet flagged by OFAC. Federal investigators are now subpoenaing our finance committee.",
        nextSceneId: "m5-s4"
      },
      {
        id: "m5-s3-c",
        speaker: "Marcus",
        speakerRole: "Legal",
        dialogue: "FBI liaison approved a monitored channel, but the hackers ghosted us after learning law enforcement was involved.",
        nextSceneId: "m5-s4"
      },
      {
        id: "m5-s4",
        speaker: "System",
        speakerRole: "System",
        dialogue: "Day 3. Attention turns to individual data subject notifications under GDPR Article 34.",
        nextSceneId: null
      }
    ]
  },
  {
    id: "module-6",
    title: "Module 6: Customer & Stakeholder Disclosure (Article 34)",
    scenes: [
      {
        id: "m6-s1",
        speaker: "Marcus",
        speakerRole: "Legal",
        dialogue: "Because forensics confirmed high risk to the rights and freedoms of natural persons, Article 34 mandates notifying all 2.4 million affected data subjects directly without undue delay.",
        nextSceneId: "m6-s2"
      },
      {
        id: "m6-s2",
        speaker: "Sarah",
        speakerRole: "PR",
        dialogue: "I drafted the email notification: 'Dear Customer, we recently experienced technical anomalies. Please reset your passwords just in case.'",
        nextSceneId: "m6-s3"
      },
      {
        id: "m6-s3",
        speaker: "Player",
        speakerRole: "Player",
        dialogue: "That draft violates Article 34's requirement for clear, plain language detailing the nature of the breach and recommended protective steps.",
        options: [
          {
            id: "m6-opt1",
            text: "Rewrite the notice: Explicitly state that names, contact info, and purchase histories were exfiltrated by ransomware actors, and provide credit monitoring resources.",
            complianceDelta: 25,
            reputationDelta: 0,
            feedback: "Exemplary compliance. Radical transparency earns long-term trust and fulfills statutory mandates.",
            nextSceneId: "m6-s4-a"
          },
          {
            id: "m6-opt2",
            text: "Approve Sarah's vague draft to prevent panic and minimize customer churn.",
            complianceDelta: -25,
            reputationDelta: 10,
            feedback: "Regulatory failure. Obfuscating breach details violates GDPR transparency requirements and invites consumer class actions.",
            nextSceneId: "m6-s4-b"
          }
        ]
      },
      {
        id: "m6-s4-a",
        speaker: "Sarah",
        speakerRole: "PR",
        dialogue: "Emails sent with identity monitoring links. Customers are angry, but support tickets praise our honest communication.",
        nextSceneId: "m6-s5"
      },
      {
        id: "m6-s4-b",
        speaker: "Sarah",
        speakerRole: "PR",
        dialogue: "Vague emails sent. Two days later, security bloggers publish our internal unedited notices, proving we lied to customers.",
        nextSceneId: "m6-s5"
      },
      {
        id: "m6-s5",
        speaker: "System",
        speakerRole: "System",
        dialogue: "Months Later. The dust settles on operational recovery, and the formal regulatory audit begins.",
        nextSceneId: null
      }
    ]
  },
  {
    id: "module-7",
    title: "Module 7: Supply Chain & Third-Party Audit",
    scenes: [
      {
        id: "m7-s1",
        speaker: "System",
        speakerRole: "System",
        dialogue: "Month 2. Forensics reveal the initial entry point wasn't our main app, but a compromised vendor VPN account belonging to our managed IT provider, 'ApexCloud'.",
        nextSceneId: "m7-s2"
      },
      {
        id: "m7-s2",
        speaker: "Marcus",
        speakerRole: "Legal",
        dialogue: "ApexCloud's contract had weak indemnity clauses and lacked mandatory SOC 2 Type II audit rights. Executive leadership skipped vendor risk reviews last year.",
        nextSceneId: "m7-s3"
      },
      {
        id: "m7-s3",
        speaker: "Player",
        speakerRole: "Player",
        dialogue: "How do we address ApexCloud's culpability in our post-incident remediation report?",
        options: [
          {
            id: "m7-opt1",
            text: "Launch an immediate legal audit of all third-party vendors, terminate non-compliant contracts, and implement zero-trust vendor access controls.",
            complianceDelta: 20,
            reputationDelta: 10,
            feedback: "Proactive governance. Regulators look favorably upon rigorous supply chain hardening after an incident.",
            nextSceneId: "m7-s4"
          },
          {
            id: "m7-opt2",
            text: "Cover up ApexCloud's involvement to avoid lawsuits with our biggest vendor partner.",
            complianceDelta: -30,
            reputationDelta: -15,
            feedback: "Cover-ups destroy institutional integrity. When auditors discover the vendor vector independently, penalties multiply.",
            nextSceneId: "m7-s4"
          }
        ]
      },
      {
        id: "m7-s4",
        speaker: "System",
        speakerRole: "System",
        dialogue: "Month 6. You receive the formal summons for the DPA Inquest Hearing in Dublin.",
        nextSceneId: null
      }
    ]
  },
  {
    id: "module-8",
    title: "Module 8: Post-Incident Regulatory Inquest",
    scenes: [
      {
        id: "m8-s1",
        speaker: "System",
        speakerRole: "System",
        dialogue: "Dublin, DPA Headquarters. You sit before a panel of three Senior Data Protection Commissioners for your formal Article 58 audit hearing.",
        nextSceneId: "m8-s2"
      },
      {
        id: "m8-s2",
        speaker: "Auditor",
        speakerRole: "DPA",
        dialogue: "Mr/Ms GRC Manager, we have reviewed your dossier. Your initial containment was swift, but we note your VPN gateway lacked Multi-Factor Authentication (MFA). How do you justify this?",
        options: [
          {
            id: "m8-opt1",
            text: "Admit the oversight transparently, present our newly deployed hardware-token MFA architecture, and submit our updated ISO 27001 risk register.",
            complianceDelta: 20,
            reputationDelta: 5,
            feedback: "Honest accountability paired with corrective action is the gold standard of regulatory defense.",
            nextSceneId: "m8-s3-a"
          },
          {
            id: "m8-opt2",
            text: "Blame the legacy software vendor for failing to support MFA out of the box.",
            complianceDelta: -20,
            reputationDelta: -10,
            feedback: "Shifting blame to vendors demonstrates a failure of organizational accountability under GDPR Article 24.",
            nextSceneId: "m8-s3-b"
          }
        ]
      },
      {
        id: "m8-s3-a",
        speaker: "Auditor",
        speakerRole: "DPA",
        dialogue: "We acknowledge your robust post-incident remediation and transparent cooperation. Final penalty assessment: Nominal administrative fine with commended compliance trajectory.",
        nextSceneId: null
      },
      {
        id: "m8-s3-b",
        speaker: "Auditor",
        speakerRole: "DPA",
        dialogue: "Unacceptable posture. Blaming third parties while holding user data without basic technical safeguards warrants a severe penalty.",
        nextSceneId: null
      }
    ]
  }
];
