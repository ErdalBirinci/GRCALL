import { Scene } from '../types';

export const NIS2_SCENES: Record<string, Scene> = {
  start: {
    id: 'start',
    type: 'title',
    title: 'NIS2 DIRECTIVE',
    content: 'The Ultimate Cybersecurity Simulation. Step into the shoes of a newly appointed CISO and navigate the perilous waters of EU Directive 2022/2555. Balance your Budget, Reputation, and Compliance to survive the audit!',
    nextSceneId: 'intro_1',
    backgroundClass: 'bg-comic-blue',
  },
  intro_1: {
    id: 'intro_1',
    type: 'dialogue',
    speaker: 'Alex (Lead Auditor)',
    content: "Welcome aboard, rookie! I'm Alex. You're the new CISO of 'VoltNet', a major European energy grid operator. We have a massive challenge ahead: The NIS2 Directive.",
    icon: 'ShieldAlert',
    nextSceneId: 'intro_2',
    backgroundClass: 'bg-white',
  },
  intro_2: {
    id: 'intro_2',
    type: 'dialogue',
    speaker: 'Alex (Lead Auditor)',
    content: "NIS2 (Directive 2022/2555) replaces the old NIS Directive. It expands the scope to more sectors, introduces stricter security requirements, and the fines are... well, they can ruin us. Are you ready?",
    icon: 'FileWarning',
    nextSceneId: 'dashboard_main',
  },

  // Main Dashboard
  dashboard_main: {
    id: 'dashboard_main',
    type: 'dashboard',
    title: 'VoltNet HQ - CISO Dashboard',
    content: 'Select a department or phase to focus your compliance efforts on. You must complete all phases before the final audit.',
    options: [
      { id: 'btn_ch1', text: 'Phase 1: Legal & Scoping', feedback: '', nextSceneId: 'ch1_start', phaseId: 'ch1' },
      { id: 'btn_ch2', text: 'Phase 2: Board & Governance', feedback: '', nextSceneId: 'ch2_start', phaseId: 'ch2' },
      { id: 'btn_ch3', text: 'Phase 3: Risk & Operations', feedback: '', nextSceneId: 'ch3_start', phaseId: 'ch3' },
      { id: 'btn_ch4', text: 'Phase 4: Incident Response', feedback: '', nextSceneId: 'ch4_start', phaseId: 'ch4' },
      { id: 'btn_ch5', text: 'Phase 5: Supply Chain', feedback: '', nextSceneId: 'ch5_start', phaseId: 'ch5' },
      { id: 'btn_ch6', text: 'Phase 6: Registration & Info', feedback: '', nextSceneId: 'ch6_start', phaseId: 'ch6' },
      { id: 'btn_ch7', text: 'Phase 7: HR & Training', feedback: '', nextSceneId: 'ch7_start', phaseId: 'ch7' },
      { id: 'btn_ch8', text: 'Phase 8: Business Continuity', feedback: '', nextSceneId: 'ch8_start', phaseId: 'ch8' },
      { id: 'btn_ch9', text: 'Phase 9: Jurisdiction', feedback: '', nextSceneId: 'ch9_start', phaseId: 'ch9' },
      { id: 'btn_ch10', text: 'Phase 10: Executive Liability', feedback: '', nextSceneId: 'ch10_start', phaseId: 'ch10' },
      { id: 'btn_audit', text: 'Final Phase: The Audit', feedback: '', nextSceneId: 'audit_start' },
    ],
    backgroundClass: 'bg-gray-100',
  },

  // --- CHAPTER 1: SCOPING ---
  ch1_start: {
    id: 'ch1_start',
    type: 'dialogue',
    speaker: 'Sarah (Chief Legal Officer)',
    content: "Hi CISO. Before we start spending money, we need to know exactly how NIS2 applies to us. VoltNet provides electricity, but we also have a small cloud-services subsidiary and a smart-meter manufacturing arm.",
    icon: 'Landmark',
    nextSceneId: 'ch1_q1',
  },
  ch1_q1: {
    id: 'ch1_q1',
    type: 'quiz',
    title: 'Legal Scoping: Entity Classification',
    content: "Under NIS2 Article 3, entities are classified as 'Essential' or 'Important'. VoltNet's core energy business has 4,000 employees. How is our core business classified?",
    speaker: 'Sarah',
    options: [
      { id: 'ch1_q1_a', text: "Important Entity (It's a large enterprise)", isCorrect: false, feedback: "Incorrect. Energy is highly critical.", nextSceneId: 'ch1_q2', impact: { compliance: -5 } },
      { id: 'ch1_q1_b', text: "Essential Entity (Highly critical sector + Large size)", isCorrect: true, feedback: "Correct! Energy is in Annex I (Highly Critical Sector), and we exceed the size threshold.", nextSceneId: 'ch1_q2', impact: { compliance: 10 } },
      { id: 'ch1_q1_c', text: "Exempt (Critical infrastructure has its own directive)", isCorrect: false, feedback: "No, NIS2 specifically targets critical infrastructure like us.", nextSceneId: 'ch1_q2', impact: { compliance: -5 } }
    ]
  },
  ch1_q2: {
    id: 'ch1_q2',
    type: 'quiz',
    title: 'Legal Scoping: Subsidiaries',
    content: "What about our cloud-services subsidiary? It only has 40 employees and €8M turnover.",
    speaker: 'Sarah',
    options: [
      { id: 'ch1_q2_a', text: "Exempt. It's a small enterprise.", isCorrect: false, feedback: "Incorrect! There are exceptions to the size rule.", nextSceneId: 'ch1_q3', impact: { compliance: -5 } },
      { id: 'ch1_q2_b', text: "It falls under NIS2 regardless of size because it's a digital infrastructure provider.", isCorrect: true, feedback: "Excellent! Certain digital infrastructure providers (like cloud computing) fall under the scope regardless of their size.", nextSceneId: 'ch1_q3', impact: { compliance: 10 } },
    ]
  },
  ch1_q3: {
    id: 'ch1_q3',
    type: 'quiz',
    title: 'Legal Scoping: Manufacturing',
    content: "What about our smart-meter manufacturing arm? They have 200 employees and €30M turnover.",
    speaker: 'Sarah',
    options: [
      { id: 'ch1_q3_a', text: "Essential Entity. It's related to energy.", isCorrect: false, feedback: "Incorrect. Manufacturing of electrical equipment is an 'Other Critical Sector' (Annex II), making them an Important Entity.", nextSceneId: 'ch1_q4', impact: { compliance: -5 } },
      { id: 'ch1_q3_b', text: "Important Entity. Manufacturing is Annex II and they exceed medium-enterprise thresholds.", isCorrect: true, feedback: "Spot on! They fall into the Important category.", nextSceneId: 'ch1_q4', impact: { compliance: 10 } },
    ]
  },
  ch1_q4: {
    id: 'ch1_q4',
    type: 'quiz',
    title: 'Legal Scoping: Microenterprises',
    content: "We have a tiny 5-person spin-off researching new battery tech. Are they captured?",
    speaker: 'Sarah',
    options: [
      { id: 'ch1_q4_a', text: "No, micro and small enterprises are generally exempt unless specific exceptions apply.", isCorrect: true, feedback: "Correct! Unless they are the sole provider of a critical service or a specific digital provider, they fall under the size-cap exemption.", nextSceneId: 'ch1_boss', impact: { compliance: 10 } },
      { id: 'ch1_q4_b', text: "Yes, NIS2 applies to literally every business.", isCorrect: false, feedback: "Incorrect. Proportionality matters; the size-cap rule protects very small businesses.", nextSceneId: 'ch1_boss', impact: { compliance: -5 } },
    ]
  },
  ch1_boss: {
    id: 'ch1_boss',
    type: 'decision',
    title: 'SCOPE CREEP RECKONING',
    content: "The Board wants to legally separate the cloud subsidiary to a non-EU holding company to completely evade NIS2 jurisdiction. As CISO, they demand your technical sign-off on the feasibility.",
    speaker: 'Marcus (CEO)',
    isBoss: true,
    options: [
      { id: 'ch1_boss_a', text: "Sign off. If it's technically outside the EU, NIS2 doesn't apply.", feedback: "CRITICAL FAILURE. If they offer services within the EU, Article 26 still captures them. You just signed off on a massive compliance breach!", nextSceneId: 'ch1_info', impact: { compliance: -30, reputation: -20 } },
      { id: 'ch1_boss_b', text: "Refuse. Remind them that offering services IN the Union triggers Article 26(2), requiring an EU representative. Evasion is impossible.", feedback: "BOSS DEFEATED! You saved the company from a massive legal trap. The CEO grumbles but backs down.", nextSceneId: 'ch1_info', impact: { compliance: 30, reputation: 20 } },
    ]
  },
  ch1_info: {
    id: 'ch1_info',
    type: 'info',
    title: 'NIS2 Scope (Article 2 & 3)',
    content: "The general rule of NIS2 applies to medium and large enterprises in specific sectors.\nHowever, the 'size-cap rule' has exceptions: providers of public electronic communications networks, trust service providers, top-level domain name registries, and certain digital infrastructure (like cloud providers) are included REGARDLESS of their size.\nClassification as 'Essential' vs 'Important' dictates the supervisory regime (ex-ante for Essential, ex-post for Important).",
    nextSceneId: 'dashboard_main',
    backgroundClass: 'bg-comic-yellow'
  },

  // --- CHAPTER 2: GOVERNANCE ---
  ch2_start: {
    id: 'ch2_start',
    type: 'dialogue',
    speaker: 'Marcus (CEO)',
    content: "I saw the memo about NIS2. The Board is meeting tomorrow. They think cybersecurity is just an 'IT issue' and don't want to allocate more budget. You need to convince them.",
    icon: 'Users',
    nextSceneId: 'ch2_q1',
  },
  ch2_q1: {
    id: 'ch2_q1',
    type: 'quiz',
    title: 'Board Meeting: Accountability',
    content: "The Chairman says: 'We already delegated security to you, the CISO. Why do we need to be involved?' How do you respond based on Article 20?",
    speaker: 'Marcus',
    options: [
      { id: 'ch2_q1_a', text: "'NIS2 requires the management body to approve the measures and oversee them. You can be held personally liable.'", isCorrect: true, feedback: "Exactly. The room just went dead silent. They are listening now.", nextSceneId: 'ch2_q2', impact: { compliance: 10, reputation: 5 } },
      { id: 'ch2_q1_b', text: "'It's just a formality, I just need your signature on this piece of paper.'", isCorrect: false, feedback: "Terrible response. NIS2 requires active oversight and even mandatory training for the board.", nextSceneId: 'ch2_q2', impact: { compliance: -10, reputation: -5 } },
    ]
  },
  ch2_q2: {
    id: 'ch2_q2',
    type: 'quiz',
    title: 'Board Meeting: Training',
    content: "The board agrees to sign off on policies, but refuses to take cybersecurity training because they are 'too busy'.",
    speaker: 'Marcus',
    options: [
      { id: 'ch2_q2_a', text: "Let it slide. Pushing the board too hard might cost me my job.", isCorrect: false, feedback: "Incorrect. Article 20(2) explicitly mandates training for the management body.", nextSceneId: 'ch2_q3', impact: { compliance: -10 } },
      { id: 'ch2_q2_b', text: "Inform them that Article 20(2) explicitly requires members of the management body to follow training. It is non-negotiable.", isCorrect: true, feedback: "Correct. It's an uncomfortable conversation, but necessary.", nextSceneId: 'ch2_q3', impact: { compliance: 10, reputation: 5 } },
    ]
  },
  ch2_q3: {
    id: 'ch2_q3',
    type: 'quiz',
    title: 'Organizational Structure',
    content: "To show compliance, where should the CISO role report within the organization?",
    speaker: 'Marcus',
    options: [
      { id: 'ch2_q3_a', text: "To the Head of IT Operations, to keep all tech aligned.", isCorrect: false, feedback: "Incorrect. This creates a conflict of interest. Security should oversee IT.", nextSceneId: 'ch2_d1', impact: { compliance: -5 } },
      { id: 'ch2_q3_b', text: "Directly to the Board or CEO, to ensure independent oversight and risk reporting.", isCorrect: true, feedback: "Correct! Proper governance requires direct reporting lines to the management body.", nextSceneId: 'ch2_d1', impact: { compliance: 10 } },
    ]
  },
  ch2_d1: {
    id: 'ch2_d1',
    type: 'decision',
    title: 'Board Meeting: Budget Request',
    content: "The board is now terrified of personal liability. They ask how much budget you need for NIS2 compliance this year.",
    speaker: 'Marcus',
    options: [
      { id: 'ch2_d1_a', text: "Request a massive budget overhaul (€5M) to replace all legacy systems.", feedback: "The board reluctantly agrees, but they expect perfection. Your budget takes a hit.", nextSceneId: 'ch2_boss', impact: { budget: -30, compliance: 15, reputation: -5 } },
      { id: 'ch2_d1_b', text: "Request a moderate budget (€2M) focused on risk assessments and supply chain audits.", feedback: "A sensible approach. The board appreciates your pragmatism.", nextSceneId: 'ch2_boss', impact: { budget: -15, compliance: 10, reputation: 10 } },
      { id: 'ch2_d1_c', text: "Try to do it with the existing budget to please the CFO.", feedback: "The CFO loves you, but you are taking a massive compliance risk.", nextSceneId: 'ch2_boss', impact: { budget: 0, compliance: -15, reputation: 15 } }
    ]
  },
  ch2_boss: {
    id: 'ch2_boss',
    type: 'decision',
    title: 'SHAREHOLDER MUTINY',
    content: "A major activist shareholder publicly accuses the Board of 'wasting millions on unnecessary cyber-bureaucracy' and demands your immediate firing to boost quarterly profits. The Board is wavering.",
    speaker: 'Angry Shareholder',
    isBoss: true,
    options: [
      { id: 'ch2_boss_a', text: "Quietly resign to save the Board from embarrassment.", feedback: "CRITICAL FAILURE. The company immediately fails its next audit without leadership. You abandoned ship.", nextSceneId: 'ch2_info', impact: { compliance: -40, reputation: -30 } },
      { id: 'ch2_boss_b', text: "Present a public ROI report demonstrating how a €10M NIS2 fine (2% turnover) dwarfs the €2M security budget, making your role a strict financial necessity.", feedback: "BOSS DEFEATED! The math shuts the shareholder down instantly. The Board realizes you are protecting their wallets.", nextSceneId: 'ch2_info', impact: { compliance: 20, reputation: 30, budget: 10 } },
    ]
  },
  ch2_info: {
    id: 'ch2_info',
    type: 'info',
    title: 'Governance & Management (Article 20)',
    content: "Under NIS2, the management bodies of essential and important entities must:\n1. Approve the cybersecurity risk-management measures.\n2. Oversee the implementation of these measures.\n3. Be held liable for infringements by the entity.\n4. Follow cybersecurity training, and encourage regular training for employees.",
    nextSceneId: 'dashboard_main',
    backgroundClass: 'bg-comic-yellow'
  },

  // --- CHAPTER 3: RISK MEASURES ---
  ch3_start: {
    id: 'ch3_start',
    type: 'dialogue',
    speaker: 'Elena (Head of IT Operations)',
    content: "Alright boss, we have the budget. Now we need to implement Article 21: 'Cybersecurity risk-management measures'. Where do we start?",
    icon: 'ShieldCheck',
    nextSceneId: 'ch3_q1',
  },
  ch3_q1: {
    id: 'ch3_q1',
    type: 'quiz',
    title: 'Risk Measures: Minimum Requirements',
    content: "According to Article 21(2), which of the following is NOT explicitly listed as a mandatory minimum measure?",
    speaker: 'Elena',
    options: [
      { id: 'ch3_q1_a', text: "Incident handling", isCorrect: false, feedback: "Incorrect. This is mandatory.", nextSceneId: 'ch3_q2', impact: { compliance: -5 } },
      { id: 'ch3_q1_b', text: "Supply chain security", isCorrect: false, feedback: "Incorrect. This is mandatory and a huge focus of NIS2.", nextSceneId: 'ch3_q2', impact: { compliance: -5 } },
      { id: 'ch3_q1_c', text: "Using AI-driven threat hunting", isCorrect: true, feedback: "Correct! While AI is great, the directive mandates 'policies on risk analysis and information system security', basic computer hygiene, etc., not specific AI tools.", nextSceneId: 'ch3_q2', impact: { compliance: 10 } },
      { id: 'ch3_q1_d', text: "Cryptography and encryption policies", isCorrect: false, feedback: "Incorrect. This is a mandatory measure.", nextSceneId: 'ch3_q2', impact: { compliance: -5 } },
    ]
  },
  ch3_q2: {
    id: 'ch3_q2',
    type: 'quiz',
    title: 'Risk Measures: Cryptography',
    content: "NIS2 emphasizes cryptography. Our legacy SCADA systems don't support modern encryption. What is the compliant approach?",
    speaker: 'Elena',
    options: [
      { id: 'ch3_q2_a', text: "Ignore it. Legacy systems are exempt from NIS2.", isCorrect: false, feedback: "Incorrect. There are no blanket exemptions for legacy systems. They present a major risk.", nextSceneId: 'ch3_q4', impact: { compliance: -10 } },
      { id: 'ch3_q2_b', text: "Implement network segmentation and compensating controls while planning for an upgrade.", isCorrect: true, feedback: "Correct. A risk-based approach means applying compensating controls when direct encryption isn't feasible.", nextSceneId: 'ch3_q4', impact: { compliance: 10, budget: -5 } },
    ]
  },
  ch3_q4: {
    id: 'ch3_q4',
    type: 'quiz',
    title: 'Risk Measures: Asset Management',
    content: "Article 21 requires 'asset management'. We currently track laptops in an Excel sheet. Is this sufficient?",
    speaker: 'Elena',
    options: [
      { id: 'ch3_q4_a', text: "Yes, as long as it's accurate and updated weekly.", isCorrect: false, feedback: "Incorrect. Excel doesn't provide dynamic visibility into network assets, OT devices, or software versions.", nextSceneId: 'ch3_d1', impact: { compliance: -10 } },
      { id: 'ch3_q4_b', text: "No, we need a dynamic inventory system covering hardware, software, and data flows.", isCorrect: true, feedback: "Correct! You can't secure what you can't see.", nextSceneId: 'ch3_d1', impact: { compliance: 10, budget: -5 } },
    ]
  },
  ch3_d1: {
    id: 'ch3_d1',
    type: 'decision',
    title: 'Risk Measures: Supply Chain',
    content: "We discovered that a small third-party vendor (AirCon-Tech) who manages our server room HVAC systems has terrible security. What do we do?",
    speaker: 'Elena',
    options: [
      { id: 'ch3_d1_a', text: "Terminate their contract immediately and find a secure vendor.", feedback: "Safe, but expensive and disruptive. Operations are angry.", nextSceneId: 'ch3_q3', impact: { budget: -15, compliance: 10, reputation: -10 } },
      { id: 'ch3_d1_b', text: "Enforce a security addendum to their contract and audit them.", feedback: "Balanced approach. It takes time, but aligns with NIS2 supply chain requirements.", nextSceneId: 'ch3_q3', impact: { budget: -5, compliance: 15, reputation: 5 } },
      { id: 'ch3_d1_c', text: "Ignore it. They just do air conditioning, they aren't on the IT network.", feedback: "Terrible idea! HVAC systems are a classic vector for OT/IT crossover attacks.", nextSceneId: 'ch3_q3', impact: { budget: 0, compliance: -20, reputation: -5 } }
    ]
  },
  ch3_q3: {
    id: 'ch3_q3',
    type: 'quiz',
    title: 'Risk Measures: Zero Trust & MFA',
    content: "The directive mentions Multi-Factor Authentication (MFA) and continuous authentication. Should we roll it out to everyone?",
    speaker: 'Elena',
    options: [
      { id: 'ch3_q3_a', text: "Yes, mandate MFA for all employees, especially for remote access and admin accounts.", isCorrect: true, feedback: "Correct! Article 21 explicitly requires policies for MFA or continuous authentication solutions.", nextSceneId: 'ch3_boss', impact: { compliance: 15, budget: -5 } },
      { id: 'ch3_q3_b', text: "No, it's too expensive and annoys the staff. Just use strong passwords.", isCorrect: false, feedback: "Incorrect. 'Strong passwords' are no longer enough under NIS2 for critical access.", nextSceneId: 'ch3_boss', impact: { compliance: -15, reputation: -5 } },
    ]
  },
  ch3_boss: {
    id: 'ch3_boss',
    type: 'decision',
    title: 'SCADA MELTDOWN',
    content: "A zero-day exploit just bypassed your firewalls and is targeting the unpatched legacy SCADA systems controlling the primary power grid. Automated containment failed. You have 60 seconds before grid failure.",
    speaker: 'System Alert',
    isBoss: true,
    options: [
      { id: 'ch3_boss_a', text: "Physically sever the OT network from the IT network (Air-gap), plunging HQ into darkness but saving the regional grid.", feedback: "BOSS DEFEATED! Extreme but necessary. Your quick action prevented a regional blackout and demonstrated effective 'incident handling' capabilities.", nextSceneId: 'ch3_info', impact: { compliance: 25, reputation: 15, budget: -10 } },
      { id: 'ch3_boss_b', text: "Deploy an untested hot-patch to the live SCADA controllers.", feedback: "CRITICAL FAILURE. The patch causes a cascading kernel panic. The grid goes down, and you caused it. Authorities are launching a full investigation.", nextSceneId: 'ch3_info', impact: { compliance: -30, reputation: -30, budget: -20 } },
    ]
  },
  ch3_info: {
    id: 'ch3_info',
    type: 'info',
    title: 'Risk-Management Measures (Article 21)',
    content: "Measures must be based on an 'all-hazards' approach. Minimums include:\n- Risk analysis & info security policies\n- Incident handling\n- Business continuity (backup, disaster recovery)\n- Supply chain security\n- Security in network/systems acquisition & maintenance\n- Policies on assessing effectiveness of measures\n- Basic hygiene & training\n- Cryptography/encryption\n- HR security, access control, asset management\n- Multi-factor authentication (MFA)",
    nextSceneId: 'dashboard_main',
    backgroundClass: 'bg-comic-yellow'
  },

  // --- CHAPTER 4: INCIDENT ---
  ch4_start: {
    id: 'ch4_start',
    type: 'dialogue',
    speaker: 'System Alert',
    content: "CRITICAL ALERT! Ransomware detected in the secondary grid control systems! OT networks are compromised. Operations are severely impacted.",
    icon: 'Siren',
    backgroundClass: 'bg-comic-red',
    nextSceneId: 'ch4_q1',
  },
  ch4_q1: {
    id: 'ch4_q1',
    type: 'quiz',
    title: 'Incident Response: Early Warning',
    content: "It's 2:00 PM on a Friday. We just confirmed this is a 'significant incident' under NIS2. What is your immediate reporting obligation?",
    speaker: 'Elena',
    options: [
      { id: 'ch4_q1_a', text: "Submit an 'early warning' to the CSIRT/competent authority within 24 hours.", isCorrect: true, feedback: "Correct! We must notify them by 2:00 PM Saturday. No weekends off in cybersecurity.", nextSceneId: 'ch4_q2', impact: { compliance: 10, reputation: 5 } },
      { id: 'ch4_q1_b', text: "Submit a full incident report within 72 hours.", isCorrect: false, feedback: "Wrong! 72 hours is for the full notification, but the EARLY WARNING must be within 24 hours.", nextSceneId: 'ch4_q2', impact: { compliance: -15, reputation: -5 } },
    ]
  },
  ch4_q2: {
    id: 'ch4_q2',
    type: 'quiz',
    title: 'Incident Response: The 72-Hour Mark',
    content: "We sent the early warning. The incident is still ongoing. It's now Monday 1:00 PM (71 hours later). What do we owe the authorities?",
    speaker: 'Sarah (Legal)',
    options: [
      { id: 'ch4_q2_a', text: "Nothing until the incident is resolved.", isCorrect: false, feedback: "Incorrect.", nextSceneId: 'ch4_q3', impact: { compliance: -10 } },
      { id: 'ch4_q2_b', text: "An incident notification, updating the early warning and indicating an initial assessment of severity and impact.", isCorrect: true, feedback: "Spot on! The 72-hour notification is mandatory.", nextSceneId: 'ch4_q3', impact: { compliance: 10 } },
    ]
  },
  ch4_q3: {
    id: 'ch4_q3',
    type: 'quiz',
    title: 'Incident Response: The Intermediate Report',
    content: "The national CSIRT just emailed, asking for an 'intermediate report' on our containment progress. Are we legally obligated to provide one before the 1-month final report?",
    speaker: 'Sarah (Legal)',
    options: [
      { id: 'ch4_q3_a', text: "No, we only owe them the final report after 1 month.", isCorrect: false, feedback: "Incorrect. Under Article 23(4)(c), entities must provide an intermediate report upon request.", nextSceneId: 'ch4_d0', impact: { compliance: -10 } },
      { id: 'ch4_q3_b', text: "Yes, upon the request of the CSIRT or competent authority.", isCorrect: true, feedback: "Correct! We must cooperate with their requests during the incident.", nextSceneId: 'ch4_d0', impact: { compliance: 10 } },
    ]
  },
  ch4_d0: {
    id: 'ch4_d0',
    type: 'decision',
    title: 'Incident Response: Ransom Demand',
    content: "The attackers are demanding €2 Million in Bitcoin. They threaten to release customer data if we don't pay. What is your recommendation to the CEO?",
    speaker: 'Marcus (CEO)',
    options: [
      { id: 'ch4_d0_a', text: "Pay the ransom immediately to save our reputation.", feedback: "The board refuses. Paying ransoms often doesn't guarantee data recovery and encourages more attacks. Legal is furious.", nextSceneId: 'ch4_d1', impact: { compliance: -15, reputation: -10, budget: -20 } },
      { id: 'ch4_d0_b', text: "Refuse to pay. Isolate the affected segments, initiate disaster recovery, and work with law enforcement.", feedback: "Tough choice, but the right one. It will be painful to recover, but we stay compliant and don't fund criminals.", nextSceneId: 'ch4_d1', impact: { compliance: 10, reputation: 5, budget: -10 } },
    ]
  },
  ch4_d1: {
    id: 'ch4_d1',
    type: 'decision',
    title: 'Incident Response: Public Communication',
    content: "The press has caught wind of the power fluctuations. They are asking if we've been hacked.",
    speaker: 'Marcus (CEO)',
    options: [
      { id: 'ch4_d1_a', text: "Deny everything until we have the final report in 1 month.", feedback: "Terrible for reputation and transparency. The truth always leaks.", nextSceneId: 'ch4_boss', impact: { reputation: -20, compliance: -5 } },
      { id: 'ch4_d1_b', text: "Issue a transparent statement acknowledging a cyber incident, assuring the public that backup systems are engaged.", feedback: "Good PR move. NIS2 also encourages public awareness when it helps prevent further incidents.", nextSceneId: 'ch4_boss', impact: { reputation: 15, compliance: 5 } },
    ]
  },
  ch4_boss: {
    id: 'ch4_boss',
    type: 'decision',
    title: 'THE APT RETURNS',
    content: "You thought it was over. But threat hunters just found a backdoor beaconing out to an Advanced Persistent Threat (APT) group. They are preparing a destructive wiping attack in 10 minutes.",
    speaker: 'Elena',
    isBoss: true,
    options: [
      { id: 'ch4_boss_a', text: "Panic. Shut down every single server, email, and firewall globally.", feedback: "CRITICAL FAILURE. You just performed a self-inflicted denial of service on the entire grid. Total chaos.", nextSceneId: 'ch4_info', impact: { compliance: -30, reputation: -40, budget: -10 } },
      { id: 'ch4_boss_b', text: "Deploy pre-staged Incident Response playbooks: Blackhole the C2 IP addresses at the edge routers and rotate all administrative credentials instantly.", feedback: "BOSS DEFEATED! The APT loses their foothold. Your incident response plans worked flawlessly under pressure.", nextSceneId: 'ch4_info', impact: { compliance: 30, reputation: 20, budget: -5 } },
    ]
  },
  ch4_info: {
    id: 'ch4_info',
    type: 'info',
    title: 'Reporting Obligations (Article 23)',
    content: "Multi-stage reporting for 'significant incidents':\n1. Early Warning: 24 hours (indicate if caused by unlawful/malicious acts or cross-border impact).\n2. Incident Notification: 72 hours (initial assessment of severity and impact, and Indicators of Compromise if available).\n3. Intermediate Report: Upon request of the CSIRT.\n4. Final Report: No later than 1 month after the incident notification (detailed description, root cause, mitigation applied).",
    nextSceneId: 'dashboard_main',
    backgroundClass: 'bg-comic-yellow'
  },

  // --- CHAPTER 5: SUPPLY CHAIN DEEP DIVE ---
  ch5_start: {
    id: 'ch5_start',
    type: 'dialogue',
    speaker: 'Marcus (CEO)',
    content: "Our procurement team just signed a massive contract with 'DataSync Corp', a non-EU vendor, to handle all our telemetry data. I know you said supply chain is a NIS2 focus. Does this matter?",
    icon: 'Users',
    nextSceneId: 'ch5_q1',
  },
  ch5_q1: {
    id: 'ch5_q1',
    type: 'quiz',
    title: 'Supply Chain: Vendor Risk',
    content: "Under NIS2 Article 21, how should we approach direct suppliers like DataSync Corp?",
    speaker: 'Elena',
    options: [
      { id: 'ch5_q1_a', text: "Just make them sign an NDA. That's enough for compliance.", isCorrect: false, feedback: "Incorrect. NDAs don't address cybersecurity risk.", nextSceneId: 'ch5_q2', impact: { compliance: -10 } },
      { id: 'ch5_q1_b', text: "We must assess their cybersecurity practices and include specific security requirements in the contract.", isCorrect: true, feedback: "Correct! We must take into account the vulnerabilities specific to each supplier.", nextSceneId: 'ch5_q2', impact: { compliance: 10 } },
    ]
  },
  ch5_q2: {
    id: 'ch5_q2',
    type: 'quiz',
    title: 'Supply Chain: SBOMs',
    content: "Our developers use hundreds of open-source libraries. Should we care about vulnerabilities in them?",
    speaker: 'Elena',
    options: [
      { id: 'ch5_q2_a', text: "No, open source is maintained by the community, it's out of our hands.", isCorrect: false, feedback: "Incorrect. Supply chain security includes software dependencies.", nextSceneId: 'ch5_d1', impact: { compliance: -10 } },
      { id: 'ch5_q2_b', text: "Yes, we need a Software Bill of Materials (SBOM) and vulnerability scanning for all dependencies.", isCorrect: true, feedback: "Correct! Knowing what's in your software is critical for NIS2 compliance.", nextSceneId: 'ch5_d1', impact: { compliance: 10, budget: -5 } },
    ]
  },
  ch5_d1: {
    id: 'ch5_d1',
    type: 'decision',
    title: 'Supply Chain: Coordinated Vulnerability',
    content: "DataSync Corp just announced a zero-day vulnerability in the software we use. They don't have a patch yet. What is our NIS2 obligation?",
    speaker: 'Elena',
    options: [
      { id: 'ch5_d1_a', text: "Wait for them to fix it and say nothing. It's their fault.", feedback: "Wrong. We are responsible for our own security posture.", nextSceneId: 'ch5_boss', impact: { compliance: -15, reputation: -10 } },
      { id: 'ch5_d1_b', text: "Immediately report the vulnerability to the CSIRT and implement compensating controls (like disabling the integration temporarily).", feedback: "Excellent. NIS2 strongly encourages coordinated vulnerability disclosure.", nextSceneId: 'ch5_boss', impact: { compliance: 15, reputation: 5, budget: -5 } },
    ]
  },
  ch5_boss: {
    id: 'ch5_boss',
    type: 'decision',
    title: 'THE SOLARWINDS SCENARIO',
    content: "Our primary network monitoring tool, trusted across the entire enterprise, pushes a malicious automatic update. It's a highly sophisticated supply chain attack. The tool has domain admin rights.",
    speaker: 'System Alert',
    isBoss: true,
    options: [
      { id: 'ch5_boss_a', text: "Kill the monitoring tool server immediately and revoke its domain admin rights across the forest.", feedback: "BOSS DEFEATED! You contained the blast radius instantly. You proved your incident response capabilities extend to third-party tools.", nextSceneId: 'ch5_info', impact: { compliance: 30, reputation: 10, budget: -10 } },
      { id: 'ch5_boss_b', text: "Wait and see if it's a false positive. We can't lose visibility.", feedback: "CRITICAL FAILURE. The malware deployed ransomware to every domain controller. You lost the entire network because you trusted a compromised vendor.", nextSceneId: 'ch5_info', impact: { compliance: -40, reputation: -30, budget: -30 } },
    ]
  },
  ch5_info: {
    id: 'ch5_info',
    type: 'info',
    title: 'Supply Chain Security (Article 21(3))',
    content: "NIS2 places a heavy emphasis on the supply chain.\n- Entities must address risks stemming from direct suppliers and service providers.\n- This includes evaluating the overall quality and resilience of products and cybersecurity practices of suppliers.\n- The EU may also conduct coordinated security risk assessments of critical supply chains across the Union.",
    nextSceneId: 'dashboard_main',
    backgroundClass: 'bg-comic-yellow'
  },

  // --- CHAPTER 6: REGISTRATION & INFO SHARING ---
  ch6_start: {
    id: 'ch6_start',
    type: 'dialogue',
    speaker: 'Sarah (Chief Legal Officer)',
    content: "CISO, we have a deadline coming up. Article 27 requires us to register certain details with the national competent authority.",
    icon: 'Landmark',
    nextSceneId: 'ch6_q1',
  },
  ch6_q1: {
    id: 'ch6_q1',
    type: 'quiz',
    title: 'Registration: Article 27',
    content: "Which of the following pieces of information are we NOT legally required to provide to the registry?",
    speaker: 'Sarah',
    options: [
      { id: 'ch6_q1_a', text: "Up-to-date contact details, including email addresses and telephone numbers.", isCorrect: false, feedback: "Incorrect. We definitely must provide this.", nextSceneId: 'ch6_q3', impact: { compliance: -5 } },
      { id: 'ch6_q1_b', text: "Our IP address ranges.", isCorrect: false, feedback: "Incorrect. IP address ranges are explicitly required by NIS2 for the registry.", nextSceneId: 'ch6_q3', impact: { compliance: -5 } },
      { id: 'ch6_q1_c', text: "The source code for our core billing application.", isCorrect: true, feedback: "Correct! The registry requires high-level entity info and IP ranges, not proprietary source code or deep technical configurations.", nextSceneId: 'ch6_q3', impact: { compliance: 10 } }
    ]
  },
  ch6_q3: {
    id: 'ch6_q3',
    type: 'quiz',
    title: 'Registration Deadline',
    content: "When is the absolute deadline for Member States to establish this registry and for us to submit our info?",
    speaker: 'Sarah',
    options: [
      { id: 'ch6_q3_a', text: "By April 17, 2025.", isCorrect: true, feedback: "Correct. The directive mandates the registry by April 2025.", nextSceneId: 'ch6_q2', impact: { compliance: 10 } },
      { id: 'ch6_q3_b', text: "There is no strict deadline.", isCorrect: false, feedback: "Incorrect. The timeline is strictly mandated by the EU.", nextSceneId: 'ch6_q2', impact: { compliance: -10 } },
    ]
  },
  ch6_q2: {
    id: 'ch6_q2',
    type: 'decision',
    title: 'Information Sharing: Article 29',
    content: "Another utility company just got hit by a novel malware strain. We detected similar probes on our firewall. Should we share our threat intel with them and the sector ISAC?",
    speaker: 'Elena (Head of IT Operations)',
    options: [
      { id: 'ch6_q2_a', text: "Yes, share the Indicators of Compromise (IoCs) and tactics immediately.", feedback: "Great! Article 29 strongly encourages voluntary information sharing within trusted communities to raise the baseline security.", nextSceneId: 'ch6_boss', impact: { compliance: 15, reputation: 10 } },
      { id: 'ch6_q2_b', text: "No, keep it secret. It's a competitive advantage that we survived.", feedback: "Terrible mindset. NIS2 is about collective European resilience.", nextSceneId: 'ch6_boss', impact: { compliance: -10, reputation: -15 } },
    ]
  },
  ch6_boss: {
    id: 'ch6_boss',
    type: 'decision',
    title: 'THE FOREIGN SUBPOENA',
    content: "A non-EU intelligence agency issues a secret subpoena demanding you silently hand over the IP addresses and threat intel of your European competitors shared in the trusted ISAC.",
    speaker: 'Foreign Agent',
    isBoss: true,
    options: [
      { id: 'ch6_boss_a', text: "Comply quietly to avoid international trouble.", feedback: "CRITICAL FAILURE. You just violated EU data protection laws and betrayed the trust community. When discovered, your company is heavily fined and blacklisted.", nextSceneId: 'ch6_info', impact: { compliance: -40, reputation: -40 } },
      { id: 'ch6_boss_b', text: "Refuse, cite GDPR and NIS2 info-sharing protections, and immediately notify the national competent authority.", feedback: "BOSS DEFEATED! You stood your ground. The national authority shields you, and the ISAC praises your integrity.", nextSceneId: 'ch6_info', impact: { compliance: 30, reputation: 25 } },
    ]
  },
  ch6_info: {
    id: 'ch6_info',
    type: 'info',
    title: 'Registration & Info Sharing',
    content: "Article 27: Entities must submit their name, sector, contact details, and IP address ranges to the national registry, and keep this information up to date.\nArticle 29: Entities are encouraged to voluntarily share relevant cybersecurity information (like tactics, techniques, and procedures) with each other to prevent, detect, or mitigate incidents.",
    nextSceneId: 'dashboard_main',
    backgroundClass: 'bg-comic-yellow'
  },

  // --- CHAPTER 7: HR & TRAINING ---
  ch7_start: {
    id: 'ch7_start',
    type: 'dialogue',
    speaker: 'Marcus (CEO)',
    content: "HR just sent me a massive invoice for 'Cybersecurity Awareness Training' for all 4,000 employees. Do we really need to do this? Can't we just send an email?",
    icon: 'Users',
    nextSceneId: 'ch7_q1',
  },
  ch7_q1: {
    id: 'ch7_q1',
    type: 'quiz',
    title: 'Training Requirements: Article 21',
    content: "What does NIS2 (Article 21) explicitly require regarding employee training?",
    speaker: 'Marcus',
    options: [
      { id: 'ch7_q1_a', text: "Only the IT department needs training.", isCorrect: false, feedback: "Incorrect. The risk is entity-wide.", nextSceneId: 'ch7_q3', impact: { compliance: -10 } },
      { id: 'ch7_q1_b', text: "Basic computer hygiene practices and cybersecurity training.", isCorrect: true, feedback: "Correct. We must offer training to employees to help them identify risks like phishing and social engineering.", nextSceneId: 'ch7_q3', impact: { compliance: 10, budget: -5 } },
    ]
  },
  ch7_q3: {
    id: 'ch7_q3',
    type: 'quiz',
    title: 'Access Control',
    content: "We currently allow all engineers to have local admin rights on their laptops to install software faster. Is this compliant?",
    speaker: 'Elena',
    options: [
      { id: 'ch7_q3_a', text: "No, we must implement Principle of Least Privilege and formal access control policies.", isCorrect: true, feedback: "Correct. Article 21 requires access control policies.", nextSceneId: 'ch7_q2', impact: { compliance: 10 } },
      { id: 'ch7_q3_b', text: "Yes, developer productivity is more important.", isCorrect: false, feedback: "Incorrect. This is a massive security risk.", nextSceneId: 'ch7_q2', impact: { compliance: -10 } },
    ]
  },
  ch7_q2: {
    id: 'ch7_q2',
    type: 'decision',
    title: 'HR Security',
    content: "We are hiring a new system administrator for the core grid. HR wants to skip the background check to speed up onboarding. What is your stance?",
    speaker: 'Elena (Head of IT Operations)',
    options: [
      { id: 'ch7_q2_a', text: "Allow it. We need the help immediately.", feedback: "Dangerous! Insider threats are a major risk, and NIS2 requires HR security policies.", nextSceneId: 'ch7_boss', impact: { compliance: -15, reputation: -5 } },
      { id: 'ch7_q2_b', text: "Block it. NIS2 explicitly mandates HR security, access control policies, and asset management. We must vet admins.", feedback: "Good call. Security starts with trusted personnel.", nextSceneId: 'ch7_boss', impact: { compliance: 15 } },
    ]
  },
  ch7_boss: {
    id: 'ch7_boss',
    type: 'decision',
    title: 'THE INSIDER THREAT',
    content: "A senior database admin was just fired for gross misconduct. Within 5 minutes, they log in remotely using a shared service account and begin dropping production tables.",
    speaker: 'System Alert',
    isBoss: true,
    options: [
      { id: 'ch7_boss_a', text: "Call HR to figure out what happened while watching the tables disappear.", feedback: "CRITICAL FAILURE. Shared service accounts violate basic access control. You failed to implement offboarding protocols. The data is gone.", nextSceneId: 'ch7_info', impact: { compliance: -40, reputation: -30, budget: -20 } },
      { id: 'ch7_boss_b', text: "Trigger the automated 'Kill Switch' for that service account, which you previously segmented just for this scenario, halting the deletion instantly.", feedback: "BOSS DEFEATED! Your strict access control and asset management policies paid off. The damage is minimal.", nextSceneId: 'ch7_info', impact: { compliance: 30, reputation: 15, budget: 10 } },
    ]
  },
  ch7_info: {
    id: 'ch7_info',
    type: 'info',
    title: 'HR & Training (Article 21(2))',
    content: "Entities must implement policies concerning human resources security, access control, and asset management.\nFurthermore, they must provide basic computer hygiene practices and cybersecurity training to their staff on a regular basis.",
    nextSceneId: 'dashboard_main',
    backgroundClass: 'bg-comic-yellow'
  },

  // --- CHAPTER 8: BUSINESS CONTINUITY ---
  ch8_start: {
    id: 'ch8_start',
    type: 'dialogue',
    speaker: 'Elena (Head of IT Operations)',
    content: "A massive physical storm is predicted to hit the region of our primary data center. NIS2 isn't just about hackers; it uses an 'all-hazards' approach.",
    icon: 'ShieldAlert',
    nextSceneId: 'ch8_q1',
  },
  ch8_q1: {
    id: 'ch8_q1',
    type: 'quiz',
    title: 'Business Continuity (Article 21)',
    content: "What does Article 21 explicitly require regarding business continuity?",
    speaker: 'Elena',
    options: [
      { id: 'ch8_q1_a', text: "Just ensuring we have off-site backups of our data.", isCorrect: false, feedback: "Incorrect. Backups alone are not enough for NIS2 compliance.", nextSceneId: 'ch8_q2', impact: { compliance: -5 } },
      { id: 'ch8_q1_b', text: "A comprehensive plan including backup management, disaster recovery, and crisis management.", isCorrect: true, feedback: "Correct! We must be able to sustain operations during a crisis.", nextSceneId: 'ch8_q2', impact: { compliance: 15 } },
    ]
  },
  ch8_q2: {
    id: 'ch8_q2',
    type: 'quiz',
    title: 'Business Continuity Testing',
    content: "We wrote the Disaster Recovery plan 3 years ago. Should we test it?",
    speaker: 'Elena',
    options: [
      { id: 'ch8_q2_a', text: "Yes, we must regularly test the plan to ensure it actually works in a crisis.", isCorrect: true, feedback: "Correct. A plan on paper is useless if it fails during a real incident.", nextSceneId: 'ch8_d1', impact: { compliance: 10, budget: -5 } },
      { id: 'ch8_q2_b', text: "No, testing it might cause a real outage. Let's just trust it.", isCorrect: false, feedback: "Incorrect. Untested BCPs are a major compliance failure.", nextSceneId: 'ch8_d1', impact: { compliance: -10 } },
    ]
  },
  ch8_d1: {
    id: 'ch8_d1',
    type: 'decision',
    title: 'Disaster Recovery Action',
    content: "The storm floods the data center. Primary systems are down. Failing over to our cloud 'Hot Site' will cost €50,000 in immediate compute fees, but restores services in 10 minutes.",
    speaker: 'Elena',
    options: [
      { id: 'ch8_d1_a', text: "Trigger the Hot Site failover immediately. Energy grids cannot go down.", feedback: "The CFO is annoyed by the cost, but the authorities praise your resilience. No NIS2 incident threshold crossed.", nextSceneId: 'ch8_boss', impact: { budget: -20, reputation: 15, compliance: 10 } },
      { id: 'ch8_d1_b', text: "Wait it out. Let the local team pump the water out to save money.", feedback: "Disastrous decision! The outage lasts 18 hours, crossing the 'Significant Incident' threshold and triggering a full NIS2 investigation.", nextSceneId: 'ch8_boss', impact: { budget: 10, reputation: -25, compliance: -20 } },
    ]
  },
  ch8_boss: {
    id: 'ch8_boss',
    type: 'decision',
    title: 'THE REGIONAL BLACKOUT',
    content: "The storm intensifies, taking down not just your data center, but the entire regional telecommunications grid. Your staff cannot communicate. The failover site is running, but you have no visibility.",
    speaker: 'System Alert',
    isBoss: true,
    options: [
      { id: 'ch8_boss_a', text: "Wait for the telecom companies to fix the lines.", feedback: "CRITICAL FAILURE. By doing nothing, the grid destabilizes and you fail your crisis management duties.", nextSceneId: 'ch8_info', impact: { compliance: -40, reputation: -30 } },
      { id: 'ch8_boss_b', text: "Activate the Out-of-Band (OOB) satellite communications array installed during your last BCP upgrade, re-establishing command and control.", feedback: "BOSS DEFEATED! The 'all-hazards' approach saved you. You successfully navigated a catastrophic physical disaster.", nextSceneId: 'ch8_info', impact: { compliance: 30, reputation: 30, budget: -5 } },
    ]
  },
  ch8_info: {
    id: 'ch8_info',
    type: 'info',
    title: 'All-Hazards Approach',
    content: "NIS2 mandates an 'all-hazards' approach. This means protecting network and information systems from theft, fire, flood, telecommunication outages, and cyberattacks alike.\nBusiness continuity must include concrete backup management and disaster recovery plans.",
    nextSceneId: 'dashboard_main',
    backgroundClass: 'bg-comic-yellow'
  },

  // --- CHAPTER 9: JURISDICTION ---
  ch9_start: {
    id: 'ch9_start',
    type: 'dialogue',
    speaker: 'Sarah (Chief Legal Officer)',
    content: "Our cloud-services subsidiary operates servers in France, Germany, and Spain. But our corporate headquarters—where we make all cybersecurity decisions—is in Ireland.",
    icon: 'Landmark',
    nextSceneId: 'ch9_q1',
  },
  ch9_q1: {
    id: 'ch9_q1',
    type: 'quiz',
    title: 'Jurisdiction & Main Establishment (Article 26)',
    content: "Normally, entities are regulated where they provide services. But for cloud computing providers, what is the special rule?",
    speaker: 'Sarah',
    options: [
      { id: 'ch9_q1_a', text: "They fall under the jurisdiction of the Member State where their 'main establishment' in the Union is located.", isCorrect: true, feedback: "Correct! To prevent fragmentation, digital infrastructure providers are regulated centrally by their main establishment.", nextSceneId: 'ch9_q3', impact: { compliance: 10 } },
      { id: 'ch9_q1_b', text: "They must register and be regulated by every single Member State they operate in.", isCorrect: false, feedback: "Incorrect. This would create a massive regulatory burden. The 'main establishment' rule prevents this.", nextSceneId: 'ch9_q3', impact: { compliance: -10 } },
    ]
  },
  ch9_q3: {
    id: 'ch9_q3',
    type: 'quiz',
    title: 'Non-EU Entities',
    content: "What if a cloud provider is headquartered in the USA, but offers services in Europe?",
    speaker: 'Sarah',
    options: [
      { id: 'ch9_q3_a', text: "They must designate a representative in the Union.", isCorrect: true, feedback: "Correct. Article 26(3) mandates designating a representative in a Member State where they offer services.", nextSceneId: 'ch9_q2', impact: { compliance: 10 } },
      { id: 'ch9_q3_b', text: "They are exempt from NIS2 because they are outside the EU.", isCorrect: false, feedback: "Incorrect. Offering services in the EU triggers compliance.", nextSceneId: 'ch9_q2', impact: { compliance: -10 } },
    ]
  },
  ch9_q2: {
    id: 'ch9_q2',
    type: 'quiz',
    title: 'Defining Main Establishment',
    content: "So, based on our setup (operations in FR/DE/ES, cybersecurity decisions in IE), which country is our 'Main Establishment' for the cloud subsidiary?",
    speaker: 'Sarah',
    options: [
      { id: 'ch9_q2_a', text: "France, because they have the most servers.", isCorrect: false, feedback: "Incorrect. It's not about the physical hardware.", nextSceneId: 'ch9_boss', impact: { compliance: -5 } },
      { id: 'ch9_q2_b', text: "Ireland, because that's where decisions on cybersecurity risk-management measures are taken.", isCorrect: true, feedback: "Spot on! We report to the Irish authorities for the cloud business.", nextSceneId: 'ch9_boss', impact: { compliance: 10 } },
    ]
  },
  ch9_boss: {
    id: 'ch9_boss',
    type: 'decision',
    title: 'THE CROSS-BORDER DISPUTE',
    content: "The French authorities are aggressively demanding an immediate localized audit of your cloud subsidiary, ignoring the 'main establishment' rule because they want to flex their muscles.",
    speaker: 'Sarah (Legal)',
    isBoss: true,
    options: [
      { id: 'ch9_boss_a', text: "Submit to the French audit immediately to avoid conflict.", feedback: "CRITICAL FAILURE. You just created a precedent for every Member State to audit you independently, shattering your centralized compliance strategy.", nextSceneId: 'ch9_info', impact: { compliance: -30, budget: -30, reputation: -10 } },
      { id: 'ch9_boss_b', text: "Politely decline and refer them to the Irish authorities (your Main Establishment) for mutual assistance under Article 37.", feedback: "BOSS DEFEATED! You successfully defended your jurisdictional rights and avoided double-jeopardy audits.", nextSceneId: 'ch9_info', impact: { compliance: 30, reputation: 20 } },
    ]
  },
  ch9_info: {
    id: 'ch9_info',
    type: 'info',
    title: 'Territoriality (Article 26)',
    content: "General Rule: Entities fall under the jurisdiction of the Member State where they provide services.\nException: DNS service providers, TLD name registries, cloud computing, data center, CDN, and managed service providers fall under the jurisdiction of the Member State of their 'main establishment' in the Union (where cybersecurity decisions are primarily taken).",
    nextSceneId: 'dashboard_main',
    backgroundClass: 'bg-comic-yellow'
  },

  // --- CHAPTER 10: EXECUTIVE LIABILITY ---
  ch10_start: {
    id: 'ch10_start',
    type: 'dialogue',
    speaker: 'Marcus (CEO)',
    content: "I've been reading up on NIS2 fines. €10 Million is a lot, but honestly, we have insurance. What's the absolute worst-case scenario for me personally if we ignore the auditor's instructions?",
    icon: 'Users',
    nextSceneId: 'ch10_q1',
  },
  ch10_q1: {
    id: 'ch10_q1',
    type: 'quiz',
    title: 'The Nuclear Option (Article 32)',
    content: "If VoltNet (an Essential Entity) blatantly ignores binding instructions to remedy cyber deficiencies, what extreme power do the authorities possess?",
    speaker: 'Sarah (Chief Legal Officer)',
    options: [
      { id: 'ch10_q1_a', text: "They can revoke our business license entirely.", isCorrect: false, feedback: "Incorrect. While severe, revocation of a license isn't the specific ultimate penalty mentioned for executives in NIS2.", nextSceneId: 'ch10_q2', impact: { compliance: -5 } },
      { id: 'ch10_q1_b', text: "They can temporarily suspend any person discharging managerial responsibilities at CEO or legal representative level.", isCorrect: true, feedback: "Correct! The CEO goes pale. Yes, NIS2 allows authorities to legally BAN you from being a manager temporarily.", nextSceneId: 'ch10_q2', impact: { compliance: 15, reputation: 10 } },
      { id: 'ch10_q1_c', text: "They can seize your personal bank accounts to pay the corporate fine.", isCorrect: false, feedback: "Incorrect. That's a bit too dystopian even for NIS2.", nextSceneId: 'ch10_q2', impact: { compliance: -5 } },
    ]
  },
  ch10_q2: {
    id: 'ch10_q2',
    type: 'quiz',
    title: 'Criminal Liability',
    content: "The CEO asks: 'Does NIS2 mean I can go to jail if we get hacked?'",
    speaker: 'Sarah (Legal)',
    options: [
      { id: 'ch10_q2_a', text: "No, NIS2 only introduces administrative liability and temporary bans. Criminal liability depends on national laws, not directly from NIS2.", isCorrect: true, feedback: "Correct. The directive leaves criminal penalties up to individual Member States.", nextSceneId: 'ch10_boss', impact: { compliance: 10 } },
      { id: 'ch10_q2_b', text: "Yes, NIS2 explicitly mandates a minimum of 5 years in prison for C-level executives in the event of a breach.", isCorrect: false, feedback: "Incorrect. There is no such provision in NIS2.", nextSceneId: 'ch10_boss', impact: { compliance: -10 } },
    ]
  },
  ch10_boss: {
    id: 'ch10_boss',
    type: 'decision',
    title: 'THE CEO’S ULTIMATUM',
    content: "The CEO is terrified of the management ban. He orders you to falsify the compliance reports to the national authority to guarantee he won't be suspended.",
    speaker: 'Marcus (CEO)',
    isBoss: true,
    options: [
      { id: 'ch10_boss_a', text: "Falsify the documents. You report to him.", feedback: "CRITICAL FAILURE. Fraud is a criminal offense in every Member State. You both go down, the company is fined maximally, and your career is over.", nextSceneId: 'ch10_info', impact: { compliance: -50, reputation: -50 } },
      { id: 'ch10_boss_b', text: "Refuse. State clearly that falsifying reports creates actual criminal liability for both of you, whereas honest remediation prevents the ban.", feedback: "BOSS DEFEATED! The CEO realizes you are right. Honesty and a remediation plan save the day.", nextSceneId: 'ch10_info', impact: { compliance: 30, reputation: 30 } },
    ]
  },
  ch10_info: {
    id: 'ch10_info',
    type: 'info',
    title: 'Management Bans (Article 32(5))',
    content: "If an Essential Entity fails to comply with enforcement measures, authorities can:\n1. Suspend the certification/authorization of the entity's services.\n2. Request a court to impose a TEMPORARY BAN against any natural person discharging managerial responsibilities at CEO or legal representative level.\nCybersecurity is no longer just a financial risk; it's a career risk for the C-Suite.",
    nextSceneId: 'dashboard_main',
    backgroundClass: 'bg-comic-yellow'
  },

  // --- FINAL PHASE: AUDIT & FINES ---
  audit_start: {
    id: 'audit_start',
    type: 'dialogue',
    speaker: 'Alex (Lead Auditor)',
    content: "The incident is contained, and it's been a month. We've submitted the final report. Now, the national competent authority is here to audit our overall compliance.",
    icon: 'ShieldAlert',
    nextSceneId: 'audit_q1',
  },
  audit_q1: {
    id: 'audit_q1',
    type: 'quiz',
    title: 'The Audit: Essential vs Important',
    content: "The auditor asks: 'Because you are an Essential Entity, how does our supervisory power differ compared to if you were just an Important Entity?'",
    speaker: 'Alex',
    options: [
      { id: 'audit_q1_a', text: "Essential Entities face EX-ANTE (proactive) supervision, while Important Entities face EX-POST (reactive) supervision.", isCorrect: true, feedback: "Correct! The authority can audit us at any time, even without an incident occurring.", nextSceneId: 'audit_q2', impact: { compliance: 10 } },
      { id: 'audit_q1_b', text: "There is no difference in supervision, only in fines.", isCorrect: false, feedback: "Incorrect. The supervisory regime is vastly different.", nextSceneId: 'audit_q2', impact: { compliance: -10 } },
    ]
  },
  audit_q2: {
    id: 'audit_q2',
    type: 'quiz',
    title: 'The Audit: Fines',
    content: "If the auditor finds that we were grossly negligent in implementing Article 21 measures prior to the incident, what is the maximum administrative fine for VoltNet (an Essential Entity)?",
    speaker: 'Sarah (Legal)',
    options: [
      { id: 'audit_q2_a', text: "Max €7,000,000 or 1.4% of total worldwide annual turnover.", isCorrect: false, feedback: "That's the cap for Important Entities.", nextSceneId: 'audit_q3', impact: { compliance: -5 } },
      { id: 'audit_q2_b', text: "Max €10,000,000 or 2% of total worldwide annual turnover, whichever is higher.", isCorrect: true, feedback: "Correct. A terrifying amount of money.", nextSceneId: 'audit_q3', impact: { compliance: 10 } },
      { id: 'audit_q2_c', text: "Max €20,000,000 or 4% of turnover.", isCorrect: false, feedback: "That's GDPR, not NIS2.", nextSceneId: 'audit_q3', impact: { compliance: -5 } }
    ]
  },
  audit_q3: {
    id: 'audit_q3',
    type: 'quiz',
    title: 'The Audit: Double Jeopardy',
    content: "The incident also involved personal data. Can we be fined under both GDPR and NIS2 for the exact same failure?",
    speaker: 'Alex',
    options: [
      { id: 'audit_q3_a', text: "No, Article 34 prevents imposing both administrative fines for the same conduct.", isCorrect: true, feedback: "Correct! You cannot be fined twice (double jeopardy) under GDPR and NIS2 for the exact same action, though authorities can choose which to apply.", nextSceneId: 'audit_boss', impact: { compliance: 10 } },
      { id: 'audit_q3_b', text: "Yes, you have to pay both fines fully.", isCorrect: false, feedback: "Incorrect. NIS2 explicitly tries to avoid double penalization for the same conduct.", nextSceneId: 'audit_boss', impact: { compliance: -10 } },
    ]
  },
  audit_boss: {
    id: 'audit_boss',
    type: 'decision',
    title: 'THE FINAL JUDGMENT',
    content: "The Lead Auditor reviews your entire file. Your metrics are evaluated. The auditor demands a final statement on how you view cybersecurity.",
    speaker: 'Alex (Lead Auditor)',
    isBoss: true,
    options: [
      { id: 'audit_boss_a', text: "'It is an IT problem that we solved with expensive software.'", feedback: "CRITICAL FAILURE. You learned nothing. You fail the audit on governance grounds.", nextSceneId: 'audit_info', impact: { compliance: -50 } },
      { id: 'audit_boss_b', text: "'It is a continuous, top-down risk management process integrating people, processes, and technology across the entire supply chain.'", feedback: "BOSS DEFEATED! The auditor smiles and stamps your file 'COMPLIANT'.", nextSceneId: 'audit_info', impact: { compliance: 50, reputation: 50 } },
    ]
  },
  audit_info: {
    id: 'audit_info',
    type: 'info',
    title: 'Supervision & Enforcement (Articles 31-34)',
    content: "Essential Entities (Ex-ante): Authorities can conduct regular audits, targeted security audits, request data, and issue binding instructions.\nImportant Entities (Ex-post): Authorities act when provided with evidence of non-compliance (usually after an incident).\nFines:\n- Essential: Higher of €10M or 2% global turnover.\n- Important: Higher of €7M or 1.4% global turnover.",
    nextSceneId: 'end',
    backgroundClass: 'bg-comic-yellow'
  },

  end: {
    id: 'end',
    type: 'title',
    title: 'SIMULATION COMPLETE',
    content: "You've survived the NIS2 Audit. The future of European cybersecurity is in your hands.",
    backgroundClass: 'bg-comic-blue',
  }
};
