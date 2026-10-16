import { GameEvent } from "./types";

export const events: Record<string, GameEvent> = {
  start: {
    id: "start",
    title: "The Board Mandate",
    description:
      'You stand in the hyper-modern boardroom of FinBank, overlooking the financial district. The Digital Operational Resilience Act (DORA) enforcement date is precisely 24 months away. The Chairman, a stern figure known for ruthlessly cutting underperforming executives, steeples his fingers. "We need a robust ICT risk management framework," he states flatly. "We cannot afford the regulatory fines, nor the reputational damage of an outage. However, our operating margins are already compressed. How do you intend to approach this massive compliance undertaking?"',
    choices: [
      {
        id: "start_aggressive",
        text: "Propose an Aggressive Transformation. (High Cost, High Impact)",
        consequence: {
          budgetChange: -100000,
          complianceChange: 20,
          boardChange: 10,
          moraleChange: -15,
          monthsPassed: 1,
          setFlags: { STRATEGY_AGGRESSIVE: true },
          unlocksPolicy: "policy_ict_risk",
        },
        nextEventId: "ciso_conflict",
      },
      {
        id: "start_pragmatic",
        text: "Suggest a Pragmatic Adaptation. (Balanced, Resource-conscious)",
        consequence: {
          budgetChange: -20000,
          complianceChange: 10,
          boardChange: 5,
          moraleChange: 5,
          monthsPassed: 2,
          setFlags: { STRATEGY_PRAGMATIC: true },
          unlocksPolicy: "policy_ict_risk",
        },
        nextEventId: "ciso_conflict",
      },
      {
        id: "start_minimal",
        text: "Recommend Minimal Compliance. (Low Cost, High Regulatory Risk)",
        consequence: {
          budgetChange: 0,
          complianceChange: 0,
          boardChange: -10,
          moraleChange: 10,
          monthsPassed: 1,
          setFlags: { STRATEGY_MINIMAL: true },
        },
        nextEventId: "ciso_conflict",
      },
    ],
  },
  ciso_conflict: {
    id: "ciso_conflict",
    title: "Turf War: The CISO's Resistance",
    description:
      'Day 3 on the job. You are grabbing an espresso when the Chief Information Security Officer (CISO) corners you. They look exhausted and defensive. "Let\'s get one thing straight," they say, voice low. "DORA is just repackaged cybersecurity. My team already handles this. We don\'t need a massive new compliance overlay disrupting our sprint cycles and stealing my budget. Stay out of my way, and we won\'t have a problem." The tension is palpable. How you handle the CISO will dictate the success of your implementation.',
    choices: [
      {
        id: "ciso_collaborate",
        text: "Collaborate and Delegate: Offer to fund their initiatives in exchange for compliance reporting.",
        consequence: {
          budgetChange: -50000,
          complianceChange: 5,
          boardChange: -5,
          moraleChange: 15,
          monthsPassed: 1,
          setFlags: { CISO_ALLIED: true },
        },
        nextEventId: "legacy_discovery",
      },
      {
        id: "ciso_assert",
        text: "Assert Authority: Remind them that DORA supersedes standard infosec and mandate immediate audits.",
        consequence: {
          budgetChange: 0,
          complianceChange: 15,
          boardChange: 0,
          moraleChange: -20,
          monthsPassed: 1,
          setFlags: { CISO_HOSTILE: true },
        },
        nextEventId: "legacy_discovery",
      },
      {
        id: "ciso_escalate",
        text: "Escalate to the CEO: Request a formal directive forcing the CISO to comply with your framework.",
        consequence: {
          budgetChange: 0,
          complianceChange: 20,
          boardChange: -15,
          moraleChange: -25,
          monthsPassed: 2,
          setFlags: { CISO_HOSTILE: true },
        },
        nextEventId: "legacy_discovery",
      },
    ],
  },
  legacy_discovery: {
    id: "legacy_discovery",
    title: "Ghosts in the Machine",
    description:
      "While reviewing the preliminary asset inventory with a junior analyst, you uncover an undocumented IBM AS/400 mainframe tucked away in a regional datacenter. It is running a critical batch processing module for legacy corporate accounts. The original developer retired six years ago, and there is zero documentation. Under DORA (Article 8), all critical systems must have strict operational resilience, continuous monitoring, and disaster recovery plans. This black box is a massive compliance violation waiting to happen.",
    choices: [
      {
        id: "legacy_modernize",
        text: "Initiate immediate modernization project. (High Cost, Slow)",
        conditions: [{ type: "minBudget", value: 150000 }],
        consequence: {
          budgetChange: -150000,
          complianceChange: 25,
          boardChange: 5,
          moraleChange: -10,
          monthsPassed: 3,
          setFlags: { LEGACY_MODERNIZED: true },
        },
        nextEventId: "vendor_mapping_initial",
      },
      {
        id: "legacy_contain",
        text: "Build a containment and monitoring wrapper around it. (Medium Cost, Pragmatic)",
        conditions: [{ type: "minBudget", value: 50000 }],
        consequence: {
          budgetChange: -50000,
          complianceChange: 10,
          boardChange: 0,
          moraleChange: 5,
          monthsPassed: 1,
          setFlags: { LEGACY_CONTAINED: true },
        },
        nextEventId: "vendor_mapping_initial",
      },
      {
        id: "legacy_ignore",
        text: "Accept the risk and bury it deep in the risk register. (Free, Highly Risky)",
        consequence: {
          budgetChange: 0,
          complianceChange: -15,
          boardChange: -5,
          moraleChange: 0,
          monthsPassed: 1,
          setFlags: { LEGACY_IGNORED: true },
        },
        nextEventId: "vendor_mapping_initial",
      },
    ],
  },
  vendor_mapping_initial: {
    id: "vendor_mapping_initial",
    title: "The Vendor Labyrinth",
    description:
      "DORA Chapter V demands strict management of third-party ICT service providers. You ask the Procurement department for a list of all critical vendors supporting essential functions. A week later, they hand you a sprawling, corrupted Excel spreadsheet with over 400 entries. Many lack active contact details, SLAs, or recent risk assessments. The European Supervisory Authorities (ESAs) will tear this apart during an audit. You need to map the supply chain, fast.",
    choices: [
      {
        id: "vendor_platform",
        text: "Procure a dedicated GRC Vendor Management Platform.",
        conditions: [{ type: "minBudget", value: 120000 }],
        consequence: {
          budgetChange: -120000,
          complianceChange: 25,
          boardChange: -5,
          moraleChange: 15,
          monthsPassed: 2,
          unlocksPolicy: "policy_third_party",
        },
        nextEventId: "cloud_concentration_risk",
      },
      {
        id: "vendor_contractors",
        text: "Hire temporary contractors to manually audit and update the spreadsheet.",
        conditions: [{ type: "minBudget", value: 40000 }],
        consequence: {
          budgetChange: -40000,
          complianceChange: 10,
          boardChange: 0,
          moraleChange: -5,
          monthsPassed: 3,
          unlocksPolicy: "policy_third_party",
        },
        nextEventId: "cloud_concentration_risk",
      },
      {
        id: "vendor_push",
        text: "Force internal business owners to self-certify their vendors.",
        consequence: {
          budgetChange: 0,
          complianceChange: -5,
          boardChange: 5,
          moraleChange: -25,
          monthsPassed: 1,
        },
        nextEventId: "shadow_it_revelation",
      },
    ],
  },
  shadow_it_revelation: {
    id: "shadow_it_revelation",
    title: "Shadow IT: The Marketing Debacle",
    description:
      'Because you pushed responsibility to the business lines, a panicked junior data privacy officer comes to your desk. They discovered that the Marketing department has been using an unauthorized, unvetted cloud CRM to store sensitive High-Net-Worth client data. It has no SLA, no encryption at rest, and completely violates DORA\'s third-party risk principles. The Chief Marketing Officer (CMO) is furious about your "interference" and claims shutting it down will ruin the Q3 campaign.',
    choices: [
      {
        id: "shadow_shutdown",
        text: "Shut down the CRM immediately. Security trumps marketing.",
        consequence: {
          budgetChange: 0,
          complianceChange: 20,
          boardChange: -15, // Board hates losing money
          moraleChange: -20,
          monthsPassed: 1,
          setFlags: { SHUT_DOWN_CRM: true },
        },
        nextEventId: "cloud_concentration_risk",
      },
      {
        id: "shadow_vet",
        text: "Retroactively vet and approve the vendor, paying for expedited security upgrades.",
        conditions: [{ type: "minBudget", value: 30000 }],
        consequence: {
          budgetChange: -30000,
          complianceChange: 5,
          boardChange: 5,
          moraleChange: 5,
          monthsPassed: 1,
        },
        nextEventId: "cloud_concentration_risk",
      },
      {
        id: "shadow_ignore",
        text: "Issue a formal warning but allow continued use to save the Q3 campaign.",
        consequence: {
          budgetChange: 0,
          complianceChange: -25,
          boardChange: 10,
          moraleChange: 10,
          monthsPassed: 1,
        },
        nextEventId: "cloud_concentration_risk",
      },
    ],
  },
  cloud_concentration_risk: {
    id: "cloud_concentration_risk",
    title: "The Single Point of Failure",
    description:
      "Your initial vendor mapping exercise reveals a terrifying reality: 85% of FinBank's critical infrastructure—including core banking, mobile apps, and databases—is hosted on a single hyperscale cloud provider. If that provider experiences a severe regional outage, the bank goes entirely dark. DORA explicitly requires managing concentration risk. The board is blissfully unaware of this existential single point of failure.",
    choices: [
      {
        id: "cloud_multicloud",
        text: "Propose a massive Multi-Cloud Strategy (Migrate 30% of workloads to a secondary provider).",
        conditions: [{ type: "minBudget", value: 250000 }],
        consequence: {
          budgetChange: -250000,
          complianceChange: 35,
          boardChange: -20,
          moraleChange: -15,
          monthsPassed: 4,
        },
        nextEventId: "incident_response_gap",
      },
      {
        id: "cloud_slas",
        text: "Negotiate stricter SLAs and elaborate exit strategies with the current provider.",
        conditions: [{ type: "minBudget", value: 50000 }],
        consequence: {
          budgetChange: -50000,
          complianceChange: 15,
          boardChange: 5,
          moraleChange: 0,
          monthsPassed: 2,
        },
        nextEventId: "incident_response_gap",
      },
      {
        id: "cloud_document",
        text: "Document the concentration risk in the register but take no immediate technical action.",
        consequence: {
          budgetChange: 0,
          complianceChange: -20,
          boardChange: 10,
          moraleChange: 5,
          monthsPassed: 1,
        },
        nextEventId: "incident_response_gap",
      },
    ],
  },
  incident_response_gap: {
    id: "incident_response_gap",
    title: "The Paper Tiger",
    description:
      "You decide to review the bank's ICT Incident Response Plan (IRP). You track down the documentation: a dusty, 5-year-old Word document saved on a shared drive. It lists phone numbers of executives who no longer work here. DORA Chapter III requires a robust, tested, and automated incident response mechanism with strict reporting timelines (initial notification within hours) to competent authorities. If a breach happens today, the bank will be paralyzed and heavily fined.",
    choices: [
      {
        id: "ir_external",
        text: "Hire an elite external cybersecurity firm to rewrite and test the IRP.",
        conditions: [{ type: "minBudget", value: 80000 }],
        consequence: {
          budgetChange: -80000,
          complianceChange: 20,
          boardChange: -5,
          moraleChange: 10,
          monthsPassed: 2,
        },
        nextEventId: "cfo_budget_battle",
      },
      {
        id: "ir_tooling",
        text: "Purchase and integrate an automated incident orchestration and reporting tool.",
        conditions: [{ type: "minBudget", value: 150000 }],
        consequence: {
          budgetChange: -150000,
          complianceChange: 30,
          boardChange: -10,
          moraleChange: 15,
          monthsPassed: 2,
        },
        nextEventId: "cfo_budget_battle",
      },
      {
        id: "ir_internal",
        text: "Draft a new plan internally using existing staff, stretching them thin.",
        consequence: {
          budgetChange: 0,
          complianceChange: 10,
          boardChange: 5,
          moraleChange: -20,
          monthsPassed: 3,
        },
        nextEventId: "cfo_budget_battle",
      },
    ],
  },
  cfo_budget_battle: {
    id: "cfo_budget_battle",
    title: "The Q2 Budget Squeeze",
    description:
      'It is the end of the second quarter, and retail banking revenues are down. The CFO calls you into their glass-walled office. They do not offer you a seat. "We need to tighten our belts bank-wide," they state bluntly. "Your DORA implementation budget is a prime target. It produces no revenue. I need you to surrender €100,000 back to the central pool immediately, or justify to the CEO why your compliance project is more important than our core business margins."',
    choices: [
      {
        id: "cfo_yield",
        text: "Yield and surrender €100,000. It's better not to make enemies in finance.",
        conditions: [{ type: "minBudget", value: 100000 }],
        consequence: {
          budgetChange: -100000,
          complianceChange: -10,
          boardChange: 15,
          moraleChange: -10,
          monthsPassed: 1,
        },
        nextEventId: "board_update_q1",
      },
      {
        id: "cfo_fight",
        text: "Fight back with projections of ESA fines (up to 2% of global turnover). Refuse to cut.",
        conditions: [{ type: "minBoard", value: 60 }], // Need board support to win this
        consequence: {
          budgetChange: 0,
          complianceChange: 5,
          boardChange: -15, // CFO is mad, board is annoyed by the fight
          moraleChange: 10,
          monthsPassed: 1,
        },
        nextEventId: "board_update_q1",
      },
      {
        id: "cfo_compromise",
        text: "Compromise: Surrender €50,000 and delay key resilience projects by a quarter.",
        conditions: [{ type: "minBudget", value: 50000 }],
        consequence: {
          budgetChange: -50000,
          complianceChange: -5,
          boardChange: 5,
          moraleChange: -5,
          monthsPassed: 3,
        },
        nextEventId: "board_update_q1",
      },
    ],
  },
  board_update_q1: {
    id: "board_update_q1",
    title: "The Executive Interrogation",
    description:
      'It is time for your formal progress report to the Board Risk Committee. The mahogany table feels excessively large. The board members look impatient; they want to see tangible Return on Investment for the DORA budget spent so far. The Chairman leans forward, piercing you with a stare. "Are we actually more operationally resilient today, or are you just generating expensive paperwork? Prove your value."',
    choices: [
      {
        id: "board_tech_dashboard",
        text: "Present a highly technical, data-driven GRC dashboard demonstrating reduced risk metrics.",
        conditions: [{ type: "minCompliance", value: 40 }], // Need decent compliance to have data
        consequence: {
          budgetChange: 50000, // Reward
          complianceChange: 5,
          boardChange: 20,
          moraleChange: 10,
          monthsPassed: 1,
        },
        nextEventId: "act1_conclusion",
      },
      {
        id: "board_cost_focus",
        text: "Focus on cost-efficiency and how you've minimized business disruption.",
        conditions: [{ type: "minBudget", value: 200000 }], // Look good if you saved money
        consequence: {
          budgetChange: 0,
          complianceChange: -5,
          boardChange: 15,
          moraleChange: 0,
          monthsPassed: 1,
        },
        nextEventId: "act1_conclusion",
      },
      {
        id: "board_admit_struggle",
        text: "Admit the severe structural challenges and formally request more time and executive support.",
        consequence: {
          budgetChange: 100000, // They give money but are unhappy
          complianceChange: 5,
          boardChange: -25,
          moraleChange: -10,
          monthsPassed: 1,
        },
        nextEventId: "act1_conclusion",
      },
    ],
  },
  act1_conclusion: {
    id: "act1_conclusion",
    title: "Act 1: The Foundation is Set",
    description:
      "You return to your office and collapse into your chair. The initial assessment phase is over. The ICT mapping is largely complete, the critical gaps are identified, and the political battle lines within FinBank have been drawn. You have secured the foundation, but the hardest part is yet to come: actual technical remediation and the dreaded Threat-Led Penetration Testing (TLPT). The regulator's shadow looms large. The clock is ticking.",
    choices: [
      {
        id: "proceed_to_act2",
        text: "Initialize Act 2: Remediation & Testing",
        consequence: {
          monthsPassed: 1,
        },
        nextEventId: "act2_penetration_testing",
      },
    ],
  },
  act2_penetration_testing: {
    id: "act2_penetration_testing",
    title: "Threat-Led Penetration Testing (TLPT)",
    description:
      "Act 2 begins. DORA strictly requires advanced Threat-Led Penetration Testing (TLPT) for critical financial institutions. The regulators expect a highly sophisticated, intelligence-led red team engagement simulating a state-sponsored attack on your live production systems. The CISO is terrified this will cause a massive outage and wants to scope it down to a basic vulnerability scan. The Board is asking for your recommendation.",
    choices: [
      {
        id: "do_full_tlpt",
        text: "Commission a full, aggressive TLPT engagement. (High Cost, High Risk of Outage)",
        conditions: [{ type: "minBudget", value: 200000 }],
        consequence: {
          budgetChange: -200000,
          complianceChange: 30,
          boardChange: 5,
          moraleChange: -10,
          monthsPassed: 2,
          setFlags: { DID_TLPT: true },
          unlocksPolicy: "policy_tlpt",
        },
        nextEventId: "act2_vendor_audit",
      },
      {
        id: "do_scoped_tlpt",
        text: "Scope the TLPT to non-production environments to avoid outages. (Medium Cost, Moderate Compliance)",
        conditions: [{ type: "minBudget", value: 80000 }],
        consequence: {
          budgetChange: -80000,
          complianceChange: 15,
          boardChange: 10,
          moraleChange: 5,
          monthsPassed: 1,
          setFlags: { SCOPED_TLPT: true },
          unlocksPolicy: "policy_tlpt",
        },
        nextEventId: "act2_vendor_audit",
      },
      {
        id: "basic_vuln_scan",
        text: "Stick to basic vulnerability scanning and claim a waiver. (Low Cost, High Regulatory Risk)",
        consequence: {
          budgetChange: -20000,
          complianceChange: -20,
          boardChange: -10,
          moraleChange: 10,
          monthsPassed: 1,
        },
        nextEventId: "act2_vendor_audit",
      },
    ],
  },
  act2_vendor_audit: {
    id: "act2_vendor_audit",
    title: "The Critical Vendor Audit",
    description:
      "A major cloud provider supporting FinBank's payment gateway refuses to sign your updated DORA-compliant Standard Contractual Clauses (SCCs), claiming their global terms are non-negotiable. Without their signature, you are technically non-compliant with Article 30 (Key contractual provisions).",
    choices: [
      {
        id: "vendor_audit_sue",
        text: "Threaten legal action and escalate to the European Supervisory Authorities (ESAs).",
        consequence: {
          budgetChange: -50000,
          complianceChange: 20,
          boardChange: -15,
          moraleChange: -5,
          monthsPassed: 2,
        },
        nextEventId: "act3_red_team_start",
      },
      {
        id: "vendor_audit_accept",
        text: "Accept the risk, sign their standard terms, and document the gap.",
        consequence: {
          budgetChange: 0,
          complianceChange: -25,
          boardChange: 10,
          moraleChange: 5,
          monthsPassed: 1,
        },
        nextEventId: "act3_red_team_start",
      },
      {
        id: "vendor_audit_migrate",
        text: "Initiate a costly migration to a compliant competitor.",
        conditions: [{ type: "minBudget", value: 300000 }],
        consequence: {
          budgetChange: -300000,
          complianceChange: 25,
          boardChange: -25,
          moraleChange: -20,
          monthsPassed: 4,
        },
        nextEventId: "act3_red_team_start",
      },
    ],
  },
  act3_red_team_start: {
    id: "act3_red_team_start",
    title: "Act 3: The Red Team Engagement",
    description:
      'The Threat-Led Penetration Testing (TLPT) engagement kicks off. You’ve contracted a boutique offensive security firm composed of ex-intelligence operatives. They are ruthless. For the Rules of Engagement (RoE), they demand "White-Box" access (full architecture knowledge) and permission to actively socially engineer the executive suite. The Board is extremely nervous about business disruption.',
    choices: [
      {
        id: "redteam_full_whitebox",
        text: "Approve White-Box testing and executive phishing. Full realism.",
        consequence: {
          budgetChange: 0,
          complianceChange: 15,
          boardChange: -15,
          moraleChange: -5,
          monthsPassed: 1,
          setFlags: { TLPT_WHITEBOX: true },
        },
        nextEventId: "act3_zero_day",
      },
      {
        id: "redteam_blackbox",
        text: "Restrict them to Black-Box (no insider knowledge) and exempt the C-Suite from phishing.",
        consequence: {
          budgetChange: 0,
          complianceChange: -5,
          boardChange: 15,
          moraleChange: 5,
          monthsPassed: 1,
        },
        nextEventId: "act3_zero_day",
      },
      {
        id: "redteam_cancel",
        text: "Cancel the engagement entirely. It's too risky. (Severe Compliance Penalty)",
        consequence: {
          budgetChange: 50000, // Refund
          complianceChange: -40,
          boardChange: -20, // Board realizes you wasted time
          moraleChange: 10,
          monthsPassed: 1,
        },
        nextEventId: "act3_regulator_checkin", // Skip the red team events
      },
    ],
  },
  act3_zero_day: {
    id: "act3_zero_day",
    title: "The Unseen Vector",
    description:
      "Two weeks into the engagement, the Red Team breaches your perimeter. They didn't use a sophisticated exploit; they found an unpatched, internet-facing dev server that a junior engineer spun up over the weekend. They now have a foothold in the corporate network. The CISO wants to immediately shut down the affected VLAN, which would stop the test but violate the DORA principle of observing lateral movement under controlled conditions.",
    choices: [
      {
        id: "zeroday_observe",
        text: "Let them proceed. Observe their lateral movement to map your internal weaknesses.",
        consequence: {
          budgetChange: 0,
          complianceChange: 15,
          boardChange: -5,
          moraleChange: -10,
          monthsPassed: 1,
        },
        nextEventId: "act3_production_outage",
      },
      {
        id: "zeroday_contain",
        text: "Contain the breach immediately. Shut down the VLAN.",
        consequence: {
          budgetChange: -10000, // Cost of emergency response
          complianceChange: -10, // Diminished testing value
          boardChange: 5,
          moraleChange: 5,
          monthsPassed: 1,
        },
        nextEventId: "act3_ciso_resignation", // Avoided the outage, but CISO is stressed
      },
    ],
  },
  act3_production_outage: {
    id: "act3_production_outage",
    title: "Code Red: Production Impact",
    description:
      "Disaster strikes. The Red Team attempts to pivot through a legacy database using a known vulnerability, but the fragile AS/400 system panics and crashes. The core payment gateway goes offline for 42 minutes. Retail customers are locked out of their accounts. Twitter is blowing up. The CEO is screaming on the phone. This is exactly what DORA is supposed to prevent.",
    choices: [
      {
        id: "outage_transparency",
        text: "Invoke the Incident Response Plan and report the outage to the regulator immediately.",
        consequence: {
          budgetChange: -50000, // PR and emergency technical support
          complianceChange: 20, // Points for following the IRP
          boardChange: -25,
          moraleChange: -15,
          monthsPassed: 1,
          unlocksPolicy: "policy_incident_reporting",
        },
        nextEventId: "act3_ciso_resignation",
      },
      {
        id: "outage_coverup",
        text: 'Classify it as "unscheduled maintenance" to avoid regulatory scrutiny. Hide the Red Team\'s involvement.',
        consequence: {
          budgetChange: 0,
          complianceChange: -40, // Massive risk if caught
          boardChange: 10,
          moraleChange: -20, // Staff knows you lied
          monthsPassed: 1,
          setFlags: { COVERED_UP_OUTAGE: true },
        },
        nextEventId: "act3_ciso_resignation",
      },
      {
        id: "outage_blame",
        text: "Publicly fire the junior engineer who left the dev server exposed to appease the board.",
        consequence: {
          budgetChange: 0,
          complianceChange: -5, // Doesn't fix the systemic issue
          boardChange: 15,
          moraleChange: -40, // Toxicity spikes
          monthsPassed: 1,
        },
        nextEventId: "act3_ciso_resignation",
      },
    ],
  },
  act3_ciso_resignation: {
    id: "act3_ciso_resignation",
    title: "The Breaking Point",
    description:
      "The CISO slams their badge on your desk. \"I'm done. My team is working 90-hour weeks putting out fires you started with this draconian compliance exercise. The board is looking for a scapegoat, and I won't be it.\" If the CISO walks, your DORA program loses its technical leadership right before the deadline.",
    choices: [
      {
        id: "ciso_bribe",
        text: "Offer an emergency retention bonus out of your budget and promise board protection.",
        conditions: [{ type: "minBudget", value: 75000 }],
        consequence: {
          budgetChange: -75000,
          complianceChange: 5,
          boardChange: -10,
          moraleChange: 15,
          monthsPassed: 0, // Instant
        },
        nextEventId: "act3_ransomware_sim",
      },
      {
        id: "ciso_let_go",
        text: "Let them walk. Take over as interim CISO yourself.",
        consequence: {
          budgetChange: 0,
          complianceChange: -15, // Loss of expertise
          boardChange: 5,
          moraleChange: -20,
          monthsPassed: 1,
        },
        nextEventId: "act3_ransomware_sim",
      },
    ],
  },
  act3_ransomware_sim: {
    id: "act3_ransomware_sim",
    title: "The Final Payload",
    description:
      'In the final days of the TLPT, the Red Team successfully deploys simulated ransomware across the primary domain controllers. They have effectively "encrypted" the bank. The simulation now transitions to the disaster recovery phase. Can FinBank restore from immutable backups within the Maximum Tolerable Downtime (MTD)?',
    choices: [
      {
        id: "ransom_restore_fast",
        text: "Execute the automated disaster recovery failover to the secondary datacenter.",
        conditions: [{ type: "minBudget", value: 100000 }], // Requires prior investment
        consequence: {
          budgetChange: -50000, // Activation costs
          complianceChange: 25,
          boardChange: 15,
          moraleChange: 10,
          monthsPassed: 1,
        },
        nextEventId: "act3_blue_team_burnout",
      },
      {
        id: "ransom_restore_slow",
        text: "Attempt a manual restoration from tape backups. It will take 72 hours.",
        consequence: {
          budgetChange: -10000,
          complianceChange: -10, // Fails DORA recovery timelines
          boardChange: -15,
          moraleChange: -15,
          monthsPassed: 1,
        },
        nextEventId: "act3_blue_team_burnout",
      },
    ],
  },
  act3_blue_team_burnout: {
    id: "act3_blue_team_burnout",
    title: "The Human Cost",
    description:
      "The Red Team engagement is over, but the internal Security Operations Center (Blue Team) is completely shattered. Two senior analysts have submitted medical leave for severe burnout. DORA requires continuous monitoring, but your team is running on empty.",
    choices: [
      {
        id: "blue_team_mss",
        text: "Emergency outsource Tier 1 monitoring to a Managed Security Service Provider (MSSP).",
        conditions: [{ type: "minBudget", value: 120000 }],
        consequence: {
          budgetChange: -120000,
          complianceChange: 15,
          boardChange: -10,
          moraleChange: 25,
          monthsPassed: 1,
        },
        nextEventId: "act3_tlpt_report",
      },
      {
        id: "blue_team_pizza",
        text: "Buy them pizza and push through. The deadline is too close to onboard a vendor.",
        consequence: {
          budgetChange: -500,
          complianceChange: -5,
          boardChange: 5,
          moraleChange: -30,
          monthsPassed: 1,
        },
        nextEventId: "act3_tlpt_report",
      },
    ],
  },
  act3_tlpt_report: {
    id: "act3_tlpt_report",
    title: "The Reckoning",
    description:
      "The final 400-page TLPT report drops on your desk. It outlines 12 Critical findings, 34 Highs, and a systemic failure in Identity and Access Management (IAM). The regulators will request this report. You must formulate a Remediation Plan (CAP).",
    choices: [
      {
        id: "report_comprehensive",
        text: "Draft a comprehensive, multi-year remediation plan requiring a massive budget increase.",
        consequence: {
          budgetChange: -200000, // Committing future budget
          complianceChange: 20,
          boardChange: -25, // Board hates the price tag
          moraleChange: 5,
          monthsPassed: 2,
        },
        nextEventId: "act3_regulator_checkin",
      },
      {
        id: "report_bandaids",
        text: "Apply quick fixes to the Criticals and risk-accept the rest to save money.",
        consequence: {
          budgetChange: -30000,
          complianceChange: -15,
          boardChange: 15,
          moraleChange: -10,
          monthsPassed: 1,
        },
        nextEventId: "act3_regulator_checkin",
      },
    ],
  },
  act3_regulator_checkin: {
    id: "act3_regulator_checkin",
    title: "The Joint Supervisory Team",
    description:
      "The European Central Bank (ECB) Joint Supervisory Team sends an unexpected email. They want a preliminary 2-hour virtual check-in to discuss your DORA readiness before the formal deadline. This is a massive test of your narrative.",
    choices: [
      {
        id: "jst_honest",
        text: "Present an honest, transparent view of the massive gaps and your roadmap to fix them.",
        consequence: {
          budgetChange: 0,
          complianceChange: 15, // Regulators love transparency
          boardChange: -10,
          moraleChange: 5,
          monthsPassed: 1,
        },
        nextEventId: "act3_remediation_sprint",
      },
      {
        id: "jst_spin",
        text: "Spin the metrics. Present the successes and heavily downplay the TLPT findings.",
        consequence: {
          budgetChange: 0,
          complianceChange: -20, // If they find out, you are dead
          boardChange: 10,
          moraleChange: -5,
          monthsPassed: 1,
        },
        nextEventId: "act3_remediation_sprint",
      },
    ],
  },
  act3_remediation_sprint: {
    id: "act3_remediation_sprint",
    title: "The Final Sprint",
    description:
      "Only a few weeks remain until the absolute DORA deadline. The board has frozen all new spending. You have to use whatever budget and willpower is left to close the final documentation gaps.",
    choices: [
      {
        id: "sprint_all_nighters",
        text: "Force the entire compliance and IT teams into weekend all-nighters to finalize the paperwork.",
        consequence: {
          budgetChange: 0,
          complianceChange: 10,
          boardChange: 5,
          moraleChange: -35, // Utter destruction of morale
          monthsPassed: 1,
        },
        nextEventId: "act3_final_audit",
      },
      {
        id: "sprint_consultant_rescue",
        text: "Blow the very last of your budget on emergency contract writers.",
        conditions: [{ type: "minBudget", value: 50000 }],
        consequence: {
          budgetChange: -50000,
          complianceChange: 15,
          boardChange: -5,
          moraleChange: 15,
          monthsPassed: 1,
        },
        nextEventId: "act3_final_audit",
      },
      {
        id: "sprint_give_up",
        text: "We are out of time and money. Submit what we have.",
        consequence: {
          budgetChange: 0,
          complianceChange: -5,
          boardChange: 0,
          moraleChange: 10,
          monthsPassed: 1,
        },
        nextEventId: "act3_final_audit",
      },
    ],
  },
  act3_final_audit: {
    id: "act3_final_audit",
    title: "The Submission Dossier",
    description:
      'The DORA enforcement date has arrived. You stand before the board one last time before hitting "Submit" on the massive encrypted compliance dossier bound for the European Supervisory Authorities.',
    choices: [
      {
        id: "submit_dossier",
        text: "Submit the Dossier and face the judgment of the Regulators.",
        consequence: {
          monthsPassed: 24, // Forces the engine to calculate the ending
        },
        nextEventId: "end_game_trigger",
      },
    ],
  },
  end_game_trigger: {
    id: "end_game_trigger",
    title: "Time Passes...",
    description: "The days tick down to the deadline...",
    choices: [
      {
        id: "continue_to_end",
        text: "Face the regulator.",
        consequence: {
          monthsPassed: 24, // Forces game over
        },
        nextEventId: "dummy", // Engine will override based on compliance
      },
    ],
  },
  ending_fired: {
    id: "ending_fired",
    title: "TERMINATED: The Board's Scapegoat",
    description:
      'Your poor management, massive budget drains, and inability to handle internal politics cost you the confidence of the board. You were unceremoniously removed from your position before the DORA deadline even arrived. FinBank failed the audit, and the Chairman blamed it entirely on your "incompetence" during the shareholder call. Your career in GRC is effectively over.',
    choices: [],
    isEnding: true,
  },
  ending_success: {
    id: "ending_success",
    title: "DORA MASTER: Operational Resilience Achieved",
    description:
      "Outstanding execution. The Joint Supervisory Team reviewed your ICT risk framework, third-party vendor management, and the grueling TLPT results, finding your transparency and remediation plans exemplary. FinBank is hailed as a gold standard for DORA compliance in the EU. You have been promoted to Global Chief Risk Officer, complete with a massive stock package.",
    choices: [],
    isEnding: true,
  },
  ending_partial_success: {
    id: "ending_partial_success",
    title: "SURVIVED: The Brutal Remediation Plan",
    description:
      "You managed to put the absolute basics in place and survived the Threat-Led Penetration Testing, but there are massive, bleeding gaps in your framework. The regulator issued several formal warnings and placed FinBank under a strict 12-month remediation plan with monthly check-ins. You kept your job, but your budget is frozen, and the next year of your life will be a living hell of endless audits.",
    choices: [],
    isEnding: true,
  },
  ending_failure: {
    id: "ending_failure",
    title: "CATASTROPHE: Regulatory Fines and Sanctions",
    description:
      "A complete and total disaster. FinBank fundamentally failed the core requirements of the Digital Operational Resilience Act. The ESAs found systemic negligence in your third-party risk management and incident reporting. The regulator has issued massive fines—nearing 2% of total annual worldwide turnover. The CEO was forced to resign, and you are currently seeking legal counsel to defend against personal liability claims.",
    choices: [],
    isEnding: true,
  },
};
