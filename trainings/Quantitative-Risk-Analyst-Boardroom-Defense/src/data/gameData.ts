import { DialogueNode, MitigationOption } from '../types';

export const MODULE_TITLES = [
  { id: 1, title: "The Death of Subjective Heatmaps", subtitle: "Moving from Red/Yellow/Green guesswork to empirical probability." },
  { id: 2, title: "The FAIR Model Engine", subtitle: "Calculating Loss Event Frequency (LEF) and Probable Loss Magnitude (PLM)." },
  { id: 3, title: "Translating Tech to Boardroom", subtitle: "Converting CVEs and zero-days into downtime, churn, and regulatory fines." },
  { id: 4, title: "The Boardroom Pitch & CFO Grilling", subtitle: "Defending €100k budget against skepticism and cyber insurance proposals." },
  { id: 5, title: "Risk Reduction Verification", subtitle: "Post-investment Monte Carlo verification & Performance Report Card." },
];

export const BOARD_MEMBERS: Record<string, { name: string; title: string; avatar: string; personality: string }> = {
  ceo: {
    name: "Elena Vance",
    title: "Chief Executive Officer",
    avatar: "👑",
    personality: "Strategic, impatient with tech jargon, demands clear ROI and shareholder protection."
  },
  cfo: {
    name: "Marcus Sterling",
    title: "Chief Financial Officer",
    avatar: "💰",
    personality: "Obsessed with capital efficiency, skeptical of risk numbers, favors insurance over remediation."
  },
  ciso: {
    name: "David Chen",
    title: "Chief Information Security Officer",
    avatar: "🛡️",
    personality: "Technical ally, frustrated by past board rejections of security upgrades."
  },
  legal: {
    name: "Sarah Lin",
    title: "General Counsel",
    avatar: "⚖️",
    personality: "Focused on regulatory fines (GDPR/NIS2) and personal board liability."
  }
};

export const MODULE_1_CHALLENGES = [
  {
    id: 'heatmap_flaw',
    question: "CFO Marcus Sterling puts up a traditional 5x5 Risk Heatmap with 12 'High (Red)' risks and says: 'We have 12 High risks. Why should I give you €100,000 for just one of them when management says everything is High?'",
    options: [
      {
        text: "Insist that red means danger and we must fix all 12 immediately.",
        rationale: "Treating all high qualitative risks equally ignores actual probability.",
        credibilityChange: -20,
        accuracyChange: -15,
        feedback: "The Board groans. 'If everything is high priority, nothing is high priority.' You failed to demonstrate loss distribution.",
        isCorrect: false
      },
      {
        text: "Explain that qualitative heatmaps conflate frequency and magnitude, masking true financial loss exposure. Offer to show empirical ALE (Annual Loss Expectancy).",
        rationale: "Empirical ALE separates frequency and magnitude for defensible ROI.",
        credibilityChange: 25,
        accuracyChange: 30,
        feedback: "Brilliant! The CEO nods. 'At last, someone who speaks about financial reality instead of arbitrary color charts.'",
        isCorrect: true
      },
      {
        text: "Agree with the CFO and ask for a smaller €20k budget for awareness training.",
        rationale: "Unfocused spending fails to address core technical vulnerabilities.",
        credibilityChange: -10,
        accuracyChange: -20,
        feedback: "You caved under pressure. Awareness training alone leaves the legacy core exposed to ransomware.",
        isCorrect: false
      }
    ]
  },
  {
    id: 'probability_shift',
    question: "General Counsel Sarah Lin asks: 'How do you know our legacy AS/400 core system will fail this year instead of next year?'",
    options: [
      {
        text: "Use Monte Carlo probabilistic ranges (min, most likely, max frequency) rather than a single false point estimate.",
        rationale: "Probabilistic ranges account for uncertainty without false precision.",
        credibilityChange: 25,
        accuracyChange: 25,
        feedback: "Spot on! Using probabilistic ranges aligns with NIST SP 800-30 and Open FAIR standards.",
        isCorrect: true
      },
      {
        text: "State with 100% certainty that it will crash on October 12th due to old firmware.",
        rationale: "False precision destroys credibility under audit.",
        credibilityChange: -25,
        accuracyChange: -30,
        feedback: "False precision destroys credibility in front of auditors and executives.",
        isCorrect: false
      }
    ]
  },
  {
    id: 'ordinal_trap',
    question: "During committee review, a board member asks: 'Why is Risk #4 rated 'Medium' while Risk #9 is 'High' on our current matrix?'",
    options: [
      {
        text: "Explain that ordinal scales (Low/Medium/High) are mathematically arbitrary and cannot be added or prioritized without financial conversion.",
        rationale: "Ordinal numbers lack mathematical distance, making prioritization flawed.",
        credibilityChange: 25,
        accuracyChange: 25,
        feedback: "Excellent observation. The board appreciates abandoning ordinal ambiguity for cardinal financial metrics.",
        isCorrect: true
      },
      {
        text: "Guess that Risk #9 has more red tags attached to it.",
        rationale: "Guessing destroys executive trust.",
        credibilityChange: -20,
        accuracyChange: -25,
        feedback: "Marcus Sterling sighs. 'Guesswork is why internal audit flagged our risk methodology last quarter.'",
        isCorrect: false
      }
    ]
  },
  {
    id: 'frequency_vs_magnitude',
    question: "CFO Marcus Sterling asks: 'Is a risk with 10% probability of losing €10,000,000 worse than a risk with 90% probability of losing €50,000?'",
    options: [
      {
        text: "Calculate expected values: €10M × 10% = €1M ALE vs €50k × 90% = €45k ALE. The €10M low-frequency risk has vastly higher financial exposure.",
        rationale: "Expected loss calculation (ALE) correctly weighs impact against probability.",
        credibilityChange: 30,
        accuracyChange: 30,
        feedback: "Spot on! Math proves the low-frequency high-impact risk is 22x more financially damaging.",
        isCorrect: true
      },
      {
        text: "Focus only on the 90% probability risk because it happens more often.",
        rationale: "Ignoring high-magnitude tail risk leads to catastrophic corporate failure.",
        credibilityChange: -25,
        accuracyChange: -30,
        feedback: "The CEO shakes her head. 'Ignoring low-probability tail risk is how companies go bankrupt overnight.'",
        isCorrect: false
      }
    ]
  },
  {
    id: 'cognitive_bias',
    question: "CISO David Chen notes that management often over-allocates budget to the most recent news headline rather than data-driven risk.",
    options: [
      {
        text: "Institute empirical loss modeling to overcome availability bias and media-driven panic.",
        rationale: "Empirical modeling grounds decisions in statistics rather than headlines.",
        credibilityChange: 25,
        accuracyChange: 25,
        feedback: "Well stated! Empirical rigor neutralizes availability bias.",
        isCorrect: true
      },
      {
        text: "Buy whatever security tool is trending on Twitter this week.",
        rationale: "Trend-based security is a waste of capital.",
        credibilityChange: -20,
        accuracyChange: -20,
        feedback: "Marcus Sterling objects: 'We aren't running an IT boutique; we need risk-adjusted ROI.'",
        isCorrect: false
      }
    ]
  },
  {
    id: 'risk_appetite_alignment',
    question: "The Board asks: 'What is our corporate risk appetite threshold for unmitigated financial loss?'",
    options: [
      {
        text: "Establish a quantitative risk tolerance threshold of €500,000 maximum single loss expectancy without mandatory mitigation.",
        rationale: "Quantifying risk appetite aligns security investment with board governance.",
        credibilityChange: 25,
        accuracyChange: 25,
        feedback: "Excellent! Setting a cardinal monetary threshold clarifies decision-making.",
        isCorrect: true
      },
      {
        text: "Say our risk appetite is 'as low as reasonably possible' with no numeric definition.",
        rationale: "Vague appetite statements leave managers guessing.",
        credibilityChange: -15,
        accuracyChange: -15,
        feedback: "Sarah Lin notes: 'Without numbers, appetite is legally meaningless.'",
        isCorrect: false
      }
    ]
  },
  {
    id: 'confidence_intervals',
    question: "When presenting loss estimates, a director asks why you give ranges instead of a single exact euro amount.",
    options: [
      {
        text: "Explain that point estimates in cybersecurity are false precision. Confidence intervals reflect irreducible uncertainty.",
        rationale: "Ranges honesty reflect real-world uncertainty in cyber loss forecasting.",
        credibilityChange: 25,
        accuracyChange: 25,
        feedback: "Correct! Executives respect intellectual honesty over fake exactness.",
        isCorrect: true
      },
      {
        text: "Promise that the exact loss will be precisely €452,110 if breached.",
        rationale: "Exact figures without uncertainty bounds are indefensible.",
        credibilityChange: -25,
        accuracyChange: -25,
        feedback: "The CFO laughs. 'No auditor will believe you can predict cyber losses down to the euro.'",
        isCorrect: false
      }
    ]
  },
  {
    id: 'moving_forward_fair',
    question: "With qualitative heatmaps successfully debunked, the board authorizes moving to the FAIR modeling engine.",
    options: [
      {
        text: "Proceed to Module 2 to calculate Loss Event Frequency and Probable Loss Magnitude.",
        rationale: "Transition to quantitative FAIR modeling.",
        credibilityChange: 15,
        accuracyChange: 15,
        feedback: "Transitioning to quantitative FAIR framework...",
        isCorrect: true
      }
    ]
  }
];

export const MODULE_3_TRANSLATIONS = [
  {
    techTerm: "CVE-2026-9999: Remote Code Execution in Legacy Authentication Gateway",
    components: [
      { type: 'downtime', label: 'Hourly Core Business Downtime Cost', defaultVal: 45000, unit: '€/hr' },
      { type: 'regulatory', label: 'NIS2 / GDPR Max Regulatory Penalty Exposure', defaultVal: 2000000, unit: '€' },
      { type: 'churn', label: 'Customer Churn & Brand Reputational Damage', defaultVal: 350000, unit: '€' }
    ],
    correctExplanation: "An exploit on the authentication gateway allows threat actors to bypass MFA, encrypting core transaction databases and halting operations for an estimated 14 hours."
  },
  {
    techTerm: "Unpatched SQL Injection in Legacy Customer Portal",
    components: [
      { type: 'downtime', label: 'E-commerce Checkout Outage Cost', defaultVal: 12000, unit: '€/hr' },
      { type: 'regulatory', label: 'Data Breach Notification & Legal Fees', defaultVal: 500000, unit: '€' },
      { type: 'churn', label: 'Loss of Customer Trust & Class Action Risk', defaultVal: 800000, unit: '€' }
    ],
    correctExplanation: "Exfiltration of 250,000 customer PII records triggers mandatory GDPR notification, forensic investigation fees, and churn."
  },
  {
    techTerm: "Zero-Day Privilege Escalation in Active Directory Domain Controllers",
    components: [
      { type: 'downtime', label: 'Enterprise-wide IT Halt Cost', defaultVal: 80000, unit: '€/hr' },
      { type: 'regulatory', label: 'Critical Infrastructure Regulatory Sanctions', defaultVal: 3000000, unit: '€' },
      { type: 'churn', label: 'Enterprise Client Breach Notification & Loss', defaultVal: 1500000, unit: '€' }
    ],
    correctExplanation: "Domain controller compromise gives adversaries enterprise-wide root access, necessitating full hardware replacement and reconstruction."
  },
  {
    techTerm: "Unencrypted Database Backup S3 Bucket Exposure",
    components: [
      { type: 'downtime', label: 'Operational Investigation & Audit Stoppage', defaultVal: 20000, unit: '€/hr' },
      { type: 'regulatory', label: 'Data Privacy Enforcement Fine (GDPR Article 32)', defaultVal: 1200000, unit: '€' },
      { type: 'churn', label: 'Public Media Backlash & Competitor Defection', defaultVal: 600000, unit: '€' }
    ],
    correctExplanation: "Public exposure of intellectual property and financial ledgers leads to immediate regulatory scrutiny and competitive disadvantage."
  },
  {
    techTerm: "Supply Chain Dependency Compromise in NPM Log4j Wrapper",
    components: [
      { type: 'downtime', label: 'Emergency Patching & Code Freeze Downtime', defaultVal: 30000, unit: '€/hr' },
      { type: 'regulatory', label: 'Software Bill of Materials (SBOM) Compliance Penalties', defaultVal: 400000, unit: '€' },
      { type: 'churn', label: 'SaaS Customer SLA Breach Penalties', defaultVal: 450000, unit: '€' }
    ],
    correctExplanation: "Malicious package insertion executes remote commands across all microservices, requiring emergency rollback and validation."
  },
  {
    techTerm: "Phishing Credential Harvesting Targeting Finance Executives",
    components: [
      { type: 'downtime', label: 'Wire Transfer Fraud Investigation & Freeze', defaultVal: 15000, unit: '€/hr' },
      { type: 'regulatory', label: 'SOX / Financial Controls Compliance Penalties', defaultVal: 800000, unit: '€' },
      { type: 'churn', label: 'Investor Trust & Shareholder Derivative Suit Risk', defaultVal: 1000000, unit: '€' }
    ],
    correctExplanation: "Fraudulent CEO impersonation leads to unauthorized €750k wire transfer and disclosure of confidential earnings data."
  },
  {
    techTerm: "API Endpoint Broken Object Level Authorization (BOLA)",
    components: [
      { type: 'downtime', label: 'API Gateway Rate-Limiting & Forensic Triage', defaultVal: 25000, unit: '€/hr' },
      { type: 'regulatory', label: 'Consumer Protection & Privacy Fines', defaultVal: 900000, unit: '€' },
      { type: 'churn', label: 'Account Takeover & User Attrition', defaultVal: 500000, unit: '€' }
    ],
    correctExplanation: "Unauthenticated API queries allow attackers to scrape profiles of all active users, triggering massive privacy violations."
  },
  {
    techTerm: "Insecure Deserialization in Legacy ERP Middleware",
    components: [
      { type: 'downtime', label: 'Supply Chain & Inventory ERP Freeze', defaultVal: 60000, unit: '€/hr' },
      { type: 'regulatory', label: 'Critical Supply Chain Interruption Penalties', defaultVal: 1500000, unit: '€' },
      { type: 'churn', label: 'OEM Partner Contract Cancellation Risk', defaultVal: 2000000, unit: '€' }
    ],
    correctExplanation: "Exploitation of ERP middleware halts manufacturing order processing for 3 days, halting shipments to key enterprise clients."
  }
];

export const BOARDROOM_DIALOGUE_TREE: DialogueNode[] = [
  {
    id: 'intro_pitch',
    speaker: 'ceo',
    speakerName: 'Elena Vance',
    speakerTitle: 'Chief Executive Officer',
    avatar: '👑',
    dialogue: "Good morning, Risk team. I’ve reviewed your memo requesting €100,000 for legacy infrastructure overhaul. Our margins are tight this quarter. Why shouldn't we defer this to next year?",
    mood: 'skeptical',
    choices: [
      {
        id: 'p1_fair',
        text: "Present the FAIR Annual Loss Expectancy (ALE) model showing our current unmitigated risk exposure is €1.42M annually, vastly exceeding the €100k remediation cost.",
        rationale: "Quantifying risk in financial terms directly answers executive ROI concerns.",
        credibilityChange: 20,
        accuracyChange: 20,
        nextDialogueId: 'cfo_challenge_insurance',
        isCorrect: true,
        feedback: "Elena sits up straight. 'Now that is the kind of math I can take to the shareholders.'"
      },
      {
        id: 'p1_fear',
        text: "Warn them that hackers will breach our servers and shut down the company tomorrow if we don't act.",
        rationale: "Fear-mongering without empirical data alienates board members.",
        credibilityChange: -25,
        accuracyChange: -20,
        nextDialogueId: 'cfo_challenge_insurance',
        isCorrect: false,
        feedback: "Marcus Sterling frowns. 'We don't buy security based on fear and Hollywood tropes. Give me numbers.'"
      },
      {
        id: 'p1_compliance',
        text: "Argue that auditors require it for compliance checkboxes.",
        rationale: "Compliance does not equal risk reduction.",
        credibilityChange: -10,
        accuracyChange: -10,
        nextDialogueId: 'cfo_challenge_insurance',
        isCorrect: false,
        feedback: "Sarah Lin shakes her head. 'Compliance is our floor, not our ceiling. What is our actual financial exposure?'"
      }
    ]
  },
  {
    id: 'cfo_challenge_insurance',
    speaker: 'cfo',
    speakerName: 'Marcus Sterling',
    speakerTitle: 'Chief Financial Officer',
    avatar: '💰',
    dialogue: "Hold on. Why spend €100k fixing code and servers when our cyber insurance policy covers up to €5M in damages for a €15k annual premium? Isn't insurance cheaper?",
    mood: 'aggressive',
    choices: [
      {
        id: 'cfo_ins_good',
        text: "Explain that cyber insurance has exclusions for unpatched known vulnerabilities, requires due care mandates, and doesn't cover brand reputation or customer churn.",
        rationale: "Insurance transfers financial risk but doesn't eliminate operational loss or insurability cancellation.",
        credibilityChange: 25,
        accuracyChange: 25,
        nextDialogueId: 'ciso_technical_depth',
        isCorrect: true,
        feedback: "Marcus blinks, checking his notes. 'Good point—our underwriter did send a warning letter about our legacy OS last month.'"
      },
      {
        id: 'cfo_ins_bad',
        text: "You're right, let's cancel the project and buy more insurance instead.",
        rationale: "Insurance is not a silver bullet and leaves the business operationally vulnerable.",
        credibilityChange: -30,
        accuracyChange: -30,
        nextDialogueId: 'ciso_technical_depth',
        isCorrect: false,
        feedback: "David Chen (CISO) slams his binder. 'Insurance doesn't stop ransomware from locking our factory floors!'"
      }
    ]
  },
  {
    id: 'ciso_technical_depth',
    speaker: 'ciso',
    speakerName: 'David Chen',
    speakerTitle: 'Chief Information Security Officer',
    avatar: '🛡️',
    dialogue: "Marcus, even with insurance, our incident response retainer and mandatory forensics will burn through our deductible immediately. How does this €100k project specifically reduce our Loss Event Frequency?",
    mood: 'curious',
    choices: [
      {
        id: 'ciso_ans_good',
        text: "By replacing obsolete auth gateways and deploying automated patching, we reduce vulnerability probability from 70% to 15%, slashing LEF dramatically.",
        rationale: "Directly linking remediation to reduced vulnerability factor in FAIR.",
        credibilityChange: 25,
        accuracyChange: 25,
        nextDialogueId: 'legal_compliance_check',
        isCorrect: true,
        feedback: "David nods approvingly. 'That is precisely the vulnerability reduction metric we need.'"
      },
      {
        id: 'ciso_ans_bad',
        text: "It gives us better firewalls that glow green on our monitoring screens.",
        rationale: "Vulnerable aesthetic answers undermine technical credibility.",
        credibilityChange: -20,
        accuracyChange: -20,
        nextDialogueId: 'legal_compliance_check',
        isCorrect: false,
        feedback: "David groans. 'We don't need pretty screens; we need verifiable exploit mitigation.'"
      }
    ]
  },
  {
    id: 'legal_compliance_check',
    speaker: 'legal',
    speakerName: 'Sarah Lin',
    speakerTitle: 'General Counsel',
    avatar: '⚖️',
    dialogue: "Under the EU NIS2 Directive and personal liability clauses, board members can face severe scrutiny if we knowingly ignore known critical vulnerabilities. Can your quantitative model prove we exercised 'reasonable security'?",
    mood: 'curious',
    choices: [
      {
        id: 'legal_good',
        text: "Yes. Our FAIR probabilistic model documents due diligence, risk appetite thresholds, and cost-benefit optimization aligned with NIST SP 800-30.",
        rationale: "Quantitative defensibility provides robust legal protection and proves due care.",
        credibilityChange: 25,
        accuracyChange: 25,
        nextDialogueId: 'ceo_final_challenge',
        isCorrect: true,
        feedback: "Sarah smiles approvingly. 'That gives us a defensible legal posture in the event of regulatory inquiry.'"
      },
      {
        id: 'legal_bad',
        text: "Don't worry about regulations, we will just pay any fine out of the marketing budget.",
        rationale: "Dismissing regulatory compliance creates severe personal liability for executives.",
        credibilityChange: -35,
        accuracyChange: -30,
        nextDialogueId: 'ceo_final_challenge',
        isCorrect: false,
        feedback: "Sarah looks appalled. 'That is a gross breach of fiduciary duty. Meeting adjourned if this is your attitude.'"
      }
    ]
  },
  {
    id: 'ceo_final_challenge',
    speaker: 'ceo',
    speakerName: 'Elena Vance',
    speakerTitle: 'Chief Executive Officer',
    avatar: '👑',
    dialogue: "We have debated ROI, insurance limits, technical LEF, and NIS2 legal liability. Before I call the vote, summarize why this €100k spend is superior to all other capital allocation requests this quarter.",
    mood: 'impressed',
    choices: [
      {
        id: 'ceo_final_good',
        text: "Because it delivers a 14x risk reduction return on investment (saving €1.42M in potential annual loss) while safeguarding our legal compliance and operational continuity.",
        rationale: "Synthesizing financial ROI, risk reduction, and legal protection secures board consensus.",
        credibilityChange: 30,
        accuracyChange: 30,
        nextDialogueId: 'closing_approval',
        isCorrect: true,
        feedback: "Elena smiles and slams her gavel. 'Outstanding summary. Motion carried unanimously!'"
      },
      {
        id: 'ceo_final_bad',
        text: "Because everyone else is doing cybersecurity this year.",
        rationale: "Peer pressure is not a valid boardroom justification.",
        credibilityChange: -25,
        accuracyChange: -20,
        nextDialogueId: 'closing_approval',
        isCorrect: false,
        feedback: "Elena frowns. 'We run a business on strategy, not following the crowd.'"
      }
    ]
  },
  {
    id: 'closing_approval',
    speaker: 'ceo',
    speakerName: 'Elena Vance',
    speakerTitle: 'Chief Executive Officer',
    avatar: '👑',
    dialogue: "Alright team. The logic is rigorous, the FAIR math holds up, and Marcus is satisfied we aren't just wasting capital. Are we ready to allocate the €100,000 budget?",
    mood: 'impressed',
    choices: [
      {
        id: 'approve_budget',
        text: "Proceed to Risk Reduction Verification and allocate funds across optimal mitigations.",
        rationale: "Execute budget deployment.",
        credibilityChange: 20,
        accuracyChange: 20,
        nextDialogueId: 'completed',
        isCorrect: true,
        feedback: "Board approved unanimously! €100,000 budget unlocked."
      }
    ]
  }
];

export const MITIGATION_CATALOG: MitigationOption[] = [
  {
    id: 'm1',
    name: 'Legacy Auth Gateway Modernization',
    cost: 45000,
    riskReductionPct: 65,
    description: 'Replaces obsolete authentication daemons with zero-trust modern identity provider and hardware tokens.',
    category: 'architectural'
  },
  {
    id: 'm2',
    name: 'Automated Vulnerability Patching Pipeline',
    cost: 25000,
    riskReductionPct: 35,
    description: 'Deploys continuous vulnerability scanning and automated staging environment patching.',
    category: 'technical'
  },
  {
    id: 'm3',
    name: '24/7 Managed Detection & Response (MDR)',
    cost: 30000,
    riskReductionPct: 45,
    description: 'Outsourced SOC monitoring with active threat containment and 15-minute SLA response.',
    category: 'process'
  },
  {
    id: 'm4',
    name: 'Cyber Insurance Premium Rider',
    cost: 15000,
    riskReductionPct: 15,
    description: 'Supplemental coverage for business interruption and extortion ransomware payouts.',
    category: 'insurance'
  },
  {
    id: 'm5',
    name: 'Zero-Trust Network Microsegmentation',
    cost: 35000,
    riskReductionPct: 50,
    description: 'Isolates core AS/400 database servers from lateral movement via software-defined perimeters.',
    category: 'architectural'
  },
  {
    id: 'm6',
    name: 'Privileged Access Management (PAM) Vault',
    cost: 20000,
    riskReductionPct: 40,
    description: 'Enforces session recording, rotating credentials, and just-in-time elevation for admins.',
    category: 'technical'
  }
];
