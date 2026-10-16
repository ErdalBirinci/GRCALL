import { ChapterData, GlossaryTerm } from '../types';

export const ISO_CHAPTERS: ChapterData[] = [
  {
    id: 1,
    title: "Chapter 1: The Genesis of Integrity",
    subtitle: "Understanding ISO 37001 & Organizational Context",
    isoClause: "Clauses 4 & 5: Context of the Organization & Leadership",
    estimatedMinutes: 12,
    summary: "Meet Clara, Chief Compliance Officer at Apex Global, as she uncovers hidden risks in a foreign port expansion project. Learn what ISO 37001 is and how establishing organizational context, scope, and stakeholder expectations forms the first line of defense against bribery.",
    panels: [
      {
        id: "ch1_p1",
        speaker: "Narrator",
        avatarBg: "bg-amber-500",
        avatarIcon: "BookOpen",
        text: "Port City, 08:30 AM. Apex Global Engineering has just won a multi-million dollar port tender in the emerging republic of Valoria. But winning the contract is only half the battle...",
        soundEffect: "TICK-TOCK!",
        bgTint: "bg-amber-50"
      },
      {
        id: "ch1_p2",
        speaker: "Clara (Compliance Officer)",
        avatarBg: "bg-blue-600",
        avatarIcon: "ShieldAlert",
        text: "Leo! Have you reviewed the local subcontractor background checks for the Valoria dock project? Clause 4.1 requires us to understand external and internal issues affecting our anti-bribery objectives!",
        soundEffect: "SLAM!",
        bgTint: "bg-blue-50"
      },
      {
        id: "ch1_p3",
        speaker: "Leo (Project Manager)",
        avatarBg: "bg-emerald-600",
        avatarIcon: "User",
        text: "Relax, Clara! Valoria is fast-paced. If we don't hire local fixer firm 'SwiftLogistics' right now, the customs clearance will stall for six months. Everyone uses them!",
        bgTint: "bg-emerald-50"
      },
      {
        id: "ch1_p4",
        speaker: "Clara (Compliance Officer)",
        avatarBg: "bg-blue-600",
        avatarIcon: "Shield",
        text: "That 'everyone' argument is our biggest red flag! ISO 37001 mandates that we assess bribery risks, know who our business associates are, and enforce zero tolerance regardless of local pressure.",
        soundEffect: "STOP!",
        bgTint: "bg-blue-50"
      }
    ],
    scenarios: [
      {
        id: "scen_1a",
        title: "The Urgent Customs Clearance Dilemma",
        subtitle: "Navigating Context & Stakeholder Expectations (Clause 4.1 & 4.2)",
        characterName: "Leo (Project Manager)",
        characterRole: "Wants immediate approval for an unverified local expediting agency to bypass customs delay.",
        situation: "SwiftLogistics demands a $15,000 'expediting fee' paid in cash with no itemized invoice to release critical heavy machinery held at the port. Leo asks you to sign off as an urgent operational expense.",
        choices: [
          {
            id: "choice_1a_1",
            text: "Refuse the cash payment, demand an itemized contract with due diligence screening, and escalate through proper legal channels.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 20,
            feedback: "Spot on! ISO 37001 Clause 4 requires identifying bribery risks and stakeholder expectations. Cash expediting payments without invoices are classic bribery red flags.",
            clauseReference: "ISO 37001 Clause 4.1 & 8.2"
          },
          {
            id: "choice_1a_2",
            text: "Approve the payment under 'emergency operational contingency' to keep the project timeline on track.",
            isCompliant: false,
            complianceScoreImpact: -30,
            riskAwarenessImpact: -25,
            feedback: "Violation! Bypassing controls for expediency creates corporate and personal criminal liability under anti-bribery laws and ISO 37001.",
            clauseReference: "ISO 37001 Clause 4.1 (Failure to manage external risk)"
          },
          {
            id: "choice_1a_3",
            text: "Ask SwiftLogistics to issue an invoice marked 'consulting services' so accounting can process it quietly.",
            isCompliant: false,
            complianceScoreImpact: -40,
            riskAwarenessImpact: -30,
            feedback: "Severe violation! Falsifying accounting records to disguise corrupt payments is active bribery concealment and direct breach of anti-bribery management systems.",
            clauseReference: "ISO 37001 Clause 8.8 (Financial controls)"
          }
        ]
      },
      {
        id: "scen_1b",
        title: "Defining the Scope of the ABMS",
        subtitle: "Determining Boundaries & Applicability (Clause 4.3)",
        characterName: "Marcus (CEO)",
        characterRole: "Questions whether newly acquired subsidiaries should be immediately covered under ISO 37001.",
        situation: "Apex Global recently acquired a smaller software startup in a jurisdiction with high corruption indices. Marcus suggests excluding them from the ABMS for the first year to ease administrative burdens.",
        choices: [
          {
            id: "choice_1b_1",
            text: "Include the subsidiary within the ABMS scope immediately, conducting a rapid risk assessment and integration plan.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 20,
            feedback: "Correct! Clause 4.3 requires defining boundaries and applicability of the ABMS. Excluding high-risk subsidiaries creates major compliance blind spots.",
            clauseReference: "ISO 37001 Clause 4.3 (Scope determination)"
          },
          {
            id: "choice_1b_2",
            text: "Exclude them for 12 months as suggested by the CEO, relying on local management self-governance.",
            isCompliant: false,
            complianceScoreImpact: -35,
            riskAwarenessImpact: -25,
            feedback: "Violation! Carve-outs for newly acquired entities undermine organizational integrity and violate comprehensive scope standards.",
            clauseReference: "ISO 37001 Clause 4.3 (Incomplete scope)"
          },
          {
            id: "choice_1b_3",
            text: "Spin off the subsidiary into an independent shell company to distance Apex from its liabilities.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical criminal violation! Purposely shielding high-risk affiliates through convoluted structures is deliberate evasion.",
            clauseReference: "ISO 37001 Clause 4.3 & 8.5"
          }
        ]
      },
      {
        id: "scen_1c",
        title: "The Local Regulatory Conflict",
        subtitle: "Addressing Conflicting Legal Requirements (Clause 4.1)",
        characterName: "Valoria Legal Counsel",
        characterRole: "Advises that local custom requires presenting traditional gifts to municipal inspectors.",
        situation: "Local counsel warns that refusing traditional gift exchanges with municipal registry officials will result in bureaucratic boycotts of Apex's building permits.",
        choices: [
          {
            id: "choice_1c_1",
            text: "Establish a strict company policy prohibiting any gifts to public officials, offering transparent public fee schedules instead.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 25,
            feedback: "Exemplary! ISO 37001 supersedes local customary practices where they conflict with anti-bribery standards.",
            clauseReference: "ISO 37001 Clause 4.1 & 8.7"
          },
          {
            id: "choice_1c_2",
            text: "Comply with local customs by providing low-value branded pens and notebooks to all inspecting officials.",
            isCompliant: false,
            complianceScoreImpact: -15,
            riskAwarenessImpact: -10,
            feedback: "Cautionary: While low-value promotional items may sometimes be permissible under strict gift thresholds, offering gifts to active inspectors during active permitting creates perceived undue influence.",
            clauseReference: "ISO 37001 Clause 8.7 (Gift controls)"
          },
          {
            id: "choice_1c_3",
            text: "Hand cash envelopes directly to the inspectors disguised as 'inspection coordination fees'.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Severe bribery violation! Direct cash payments to public officials for routine duties are illegal facilitation payments and active corruption.",
            clauseReference: "ISO 37001 Clause 3.23 & 8.7"
          }
        ]
      },
      {
        id: "scen_1d",
        title: "Stakeholder Expectation Mapping",
        subtitle: "Identifying External & Internal Needs (Clause 4.2)",
        characterName: "Union Representative",
        characterRole: "Demands donations to the union's annual charity gala in exchange for labor peace.",
        situation: "The port workers' union leader hints that labor strikes can be avoided if Apex sponsors their charity golf tournament with a $10,000 corporate donation.",
        choices: [
          {
            id: "choice_1d_1",
            text: "Decline the targeted sponsorship, ensuring labor negotiations adhere strictly to collective bargaining agreements without quid-pro-quo donations.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 20,
            feedback: "Spot on! Charitable donations tied to operational favors or labor concessions are disguised bribery channels.",
            clauseReference: "ISO 37001 Clause 4.2 & 8.7"
          },
          {
            id: "choice_1d_2",
            text: "Pay the sponsorship fee to guarantee uninterrupted construction schedules.",
            isCompliant: false,
            complianceScoreImpact: -30,
            riskAwarenessImpact: -25,
            feedback: "Violation! Yielding to pressure through financial contributions creates a corrupt precedent.",
            clauseReference: "ISO 37001 Clause 4.2"
          },
          {
            id: "choice_1d_3",
            text: "Funnel the funds through a third-party subcontractor so it doesn't appear on Apex's charitable ledger.",
            isCompliant: false,
            complianceScoreImpact: -45,
            riskAwarenessImpact: -35,
            feedback: "Critical violation! Concealing payments through intermediaries is active corruption conspiracy.",
            clauseReference: "ISO 37001 Clause 8.5"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "q1_1",
        question: "What is the primary objective of ISO 37001?",
        options: [
          "To guarantee 100% profit growth in international markets",
          "To help organizations implement an Anti-Bribery Management System (ABMS) to prevent, detect, and address bribery",
          "To replace local criminal laws with international arbitration",
          "To certify that a company has zero legal disputes"
        ],
        correctIndex: 1,
        explanation: "ISO 37001 specifies requirements and provides guidance for establishing, implementing, maintaining, reviewing, and improving an anti-bribery management system.",
        clause: "ISO 37001 Clause 1 (Scope)"
      },
      {
        id: "q1_2",
        question: "Under Clause 4.1 (Understanding the organization and its context), what must an organization determine?",
        options: [
          "Only competitor pricing strategies",
          "External and internal issues that are relevant to its purpose and that affect its ability to achieve the anti-bribery objectives",
          "Employee personal political affiliations",
          "Stock market fluctuations"
        ],
        correctIndex: 1,
        explanation: "Clause 4.1 requires determining external and internal issues relevant to anti-bribery, including industry sector risks, geographic location of operations, and nature of business associates.",
        clause: "ISO 37001 Clause 4.1"
      },
      {
        id: "q1_3",
        question: "What does Clause 4.3 require regarding the scope of the Anti-Bribery Management System?",
        options: [
          "It must apply only to headquarters staff",
          "The organization must determine the boundaries and applicability of the ABMS to establish its scope",
          "It is optional for foreign branches",
          "It must cover every competitor in the market"
        ],
        correctIndex: 1,
        explanation: "Clause 4.3 requires the organization to define the scope and boundaries of the ABMS considering all company activities and locations.",
        clause: "ISO 37001 Clause 4.3"
      },
      {
        id: "q1_4",
        question: "How should an organization address conflicting local laws or customs that encourage bribery?",
        options: [
          "Always follow local custom regardless of ISO standards",
          "Comply with ISO 37001 zero-tolerance standards and seek lawful alternatives or legal counsel",
          "Bribe officials covertly to avoid friction",
          "Ignore local laws entirely"
        ],
        correctIndex: 1,
        explanation: "ISO 37001 requires upholding anti-bribery standards even in challenging jurisdictions.",
        clause: "ISO 37001 Clause 4.1 & 5.1"
      },
      {
        id: "q1_5",
        question: "What constitutes a relevant interested party under Clause 4.2?",
        options: [
          "Only shareholders",
          "Employees, customers, suppliers, business associates, regulators, and the local community",
          "Social media influencers",
          "Competitor executive boards"
        ],
        correctIndex: 1,
        explanation: "Interested parties include any group or individual whose expectations affect or are affected by the ABMS.",
        clause: "ISO 37001 Clause 4.2"
      },
      {
        id: "q1_6",
        question: "Why is establishing organizational context critical before designing anti-bribery controls?",
        options: [
          "It lowers office rent costs",
          "It ensures controls are tailored to specific sector, geographic, and operational bribery risks",
          "It guarantees tax exemptions",
          "It replaces the need for internal audits"
        ],
        correctIndex: 1,
        explanation: "Context analysis ensures risk assessments address real-world operational vulnerabilities.",
        clause: "ISO 37001 Clause 4.1"
      },
      {
        id: "q1_7",
        question: "Can an organization exclude a high-risk joint venture from its ABMS scope?",
        options: [
          "Yes, if joint venture partners object",
          "Only if the organization does not have control or legal ability to apply the ABMS, otherwise exclusions must be justified and documented",
          "Always, to avoid liability",
          "Never under any circumstances"
        ],
        correctIndex: 1,
        explanation: "Scope exclusions must be rigorously justified and cannot be used to bypass high-risk operations.",
        clause: "ISO 37001 Clause 4.3"
      },
      {
        id: "q1_8",
        question: "What role do internal issues play in Clause 4.1?",
        options: [
          "They govern office snack selection",
          "They include organizational structure, corporate culture, and governance effectiveness impacting anti-bribery compliance",
          "They dictate marketing color schemes",
          "They have no impact on bribery risk"
        ],
        correctIndex: 1,
        explanation: "Internal issues encompass culture, governance, and organizational structure.",
        clause: "ISO 37001 Clause 4.1"
      }
    ],
    badgeReward: {
      id: "badge_context",
      name: "Context Navigator",
      icon: "Compass",
      description: "Mastered organizational context & bribery risk scoping."
    }
  },
  {
    id: 2,
    title: "Chapter 2: Tone from the Top",
    subtitle: "Leadership, Governing Body & Compliance Function",
    isoClause: "Clause 5: Leadership & Anti-Bribery Policy",
    estimatedMinutes: 12,
    summary: "The Board of Directors faces a crucial test. When a major VIP investor hints at offering favors in exchange for fast-tracked licensing, leadership must demonstrate absolute integrity and empower the anti-bribery compliance function.",
    panels: [
      {
        id: "ch2_p1",
        speaker: "Narrator",
        avatarBg: "bg-purple-600",
        avatarIcon: "Building",
        text: "Apex Global Boardroom. CEO Marcus Sterling is reviewing the quarterly compliance dashboard when billionaire investor Lord Covington enters unannounced.",
        soundEffect: "KNOCK!",
        bgTint: "bg-purple-50"
      },
      {
        id: "ch2_p2",
        speaker: "Lord Covington (VIP Investor)",
        avatarBg: "bg-rose-600",
        avatarIcon: "UserCheck",
        text: "Marcus, my friend! I can secure the municipal zoning permits for our new logistics hub in 48 hours—if you quietly award the security contract to my nephew's shell company. Win-win, right?",
        bgTint: "bg-rose-50"
      },
      {
        id: "ch2_p3",
        speaker: "Marcus (CEO)",
        avatarBg: "bg-indigo-600",
        avatarIcon: "Award",
        text: "Lord Covington, Apex Global operates under ISO 37001. Our governing body and top management are committed to zero tolerance. We don't shortcut due process for anyone.",
        soundEffect: "SHOCK!",
        bgTint: "bg-indigo-50"
      },
      {
        id: "ch2_p4",
        speaker: "Clara (Compliance Officer)",
        avatarBg: "bg-blue-600",
        avatarIcon: "Shield",
        text: "And under Clause 5.3, my compliance function has direct access to the Board's Audit Committee without interference or fear of retaliation. Your proposal has been logged as a bribery attempt.",
        bgTint: "bg-blue-50"
      }
    ],
    scenarios: [
      {
        id: "scen_2a",
        title: "The VIP Investor's Quid Pro Quo",
        subtitle: "Leadership Commitment & Governing Body Oversight (Clause 5.1 & 5.3)",
        characterName: "Lord Covington (VIP Investor)",
        characterRole: "Tries to trade political zoning favors for an unvetted security contract.",
        situation: "Lord Covington threatens to withdraw $50M in funding if the compliance team investigates his nephew's company. The Board is watching to see how leadership responds.",
        choices: [
          {
            id: "choice_2a_1",
            text: "Back the compliance officer publicly, reject the deal, and report the attempted undue influence to the Audit Committee.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 25,
            feedback: "Exemplary! ISO 37001 Clause 5.1 requires top management to demonstrate leadership and commitment by enforcing the anti-bribery policy and supporting compliance personnel.",
            clauseReference: "ISO 37001 Clause 5.1 & 5.3"
          },
          {
            id: "choice_2a_2",
            text: "Compromise by awarding a smaller sub-contract to the nephew while keeping the main permit fast-tracked.",
            isCompliant: false,
            complianceScoreImpact: -35,
            riskAwarenessImpact: -30,
            feedback: "Violation! Partial corruption is still corruption. Leadership capitulation destroys the anti-bribery management system's credibility.",
            clauseReference: "ISO 37001 Clause 5.1 (Failure of leadership commitment)"
          },
          {
            id: "choice_2a_3",
            text: "Ignore the incident privately and tell Clara to drop the investigation to protect the stock price.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical failure! Interfering with the compliance function violates Clause 5.3 and exposes executives to severe personal criminal prosecution.",
            clauseReference: "ISO 37001 Clause 5.3 (Independence of compliance function)"
          }
        ]
      },
      {
        id: "scen_2b",
        title: "Allocating Compliance Resources",
        subtitle: "Resourcing the Anti-Bribery Function (Clause 5.1 & 5.3)",
        characterName: "CFO",
        characterRole: "Proposes cutting the compliance department budget by 40% during an economic downturn.",
        situation: "The CFO argues that compliance staff and automated screening software are overhead costs that can be safely reduced without impacting engineering output.",
        choices: [
          {
            id: "choice_2b_1",
            text: "Defend the compliance budget, demonstrating that adequate resourcing is mandatory under ISO 37001 to maintain effective bribery prevention.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 20,
            feedback: "Spot on! Top management must ensure adequate resources are allocated for the ABMS.",
            clauseReference: "ISO 37001 Clause 5.1 (Resource allocation)"
          },
          {
            id: "choice_2b_2",
            text: "Accept the budget cut and lay off half the compliance audit team to preserve quarterly earnings.",
            isCompliant: false,
            complianceScoreImpact: -40,
            riskAwarenessImpact: -30,
            feedback: "Violation! Starving the compliance function of necessary resources breaches leadership commitments.",
            clauseReference: "ISO 37001 Clause 5.1"
          },
          {
            id: "choice_2b_3",
            text: "Eliminate compliance monitoring entirely and rely on employee self-reporting.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -45,
            feedback: "Critical failure! Complete abandonment of oversight guarantees undetected corruption.",
            clauseReference: "ISO 37001 Clause 5.1 & 5.3"
          }
        ]
      },
      {
        id: "scen_2c",
        title: "Drafting the Anti-Bribery Policy",
        subtitle: "Policy Communication & Requirements (Clause 5.2)",
        characterName: "HR Director",
        characterRole: "Wants to publish a summarized, watered-down version of the anti-bribery policy on the employee intranet.",
        situation: "HR argues that full ISO 37001 policy text is too legalistic and dense for factory workers and field engineers, proposing a one-sentence poster instead.",
        choices: [
          {
            id: "choice_2c_1",
            text: "Ensure the policy is comprehensive, clearly prohibits bribery, explains consequences, and is accessible and communicated to all personnel in understandable terms.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 20,
            feedback: "Correct! Clause 5.2 requires the anti-bribery policy to be communicated, understood, and available to all employees and relevant business associates.",
            clauseReference: "ISO 37001 Clause 5.2 (Anti-bribery policy)"
          },
          {
            id: "choice_2c_2",
            text: "Publish the dense legal text in a password-protected PDF that workers rarely check.",
            isCompliant: false,
            complianceScoreImpact: -20,
            riskAwarenessImpact: -15,
            feedback: "Inadequate communication fails to ensure effective policy awareness across all operational levels.",
            clauseReference: "ISO 37001 Clause 5.2"
          },
          {
            id: "choice_2c_3",
            text: "Omit the anti-bribery policy for overseas subsidiaries to prevent cultural friction.",
            isCompliant: false,
            complianceScoreImpact: -45,
            riskAwarenessImpact: -35,
            feedback: "Violation! The anti-bribery policy must apply universally across all controlled entities.",
            clauseReference: "ISO 37001 Clause 5.2"
          }
        ]
      },
      {
        id: "scen_2d",
        title: "Governing Body Oversight Review",
        subtitle: "Board Review of ABMS Effectiveness (Clause 5.1)",
        characterName: "Audit Committee Chair",
        characterRole: "Asks if the board can rubber-stamp the annual compliance report without reviewing underlying incident logs.",
        situation: "The Board is pressed for time during their quarterly meeting and considers approving the compliance report via unanimous consent without reading the detailed risk and incident logs.",
        choices: [
          {
            id: "choice_2d_1",
            text: "Insist on a thorough review of compliance metrics, incident investigations, and audit findings by the governing body before approval.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 25,
            feedback: "Exemplary! The governing body must exercise active oversight and review of the ABMS performance.",
            clauseReference: "ISO 37001 Clause 5.1 (Governing body oversight)"
          },
          {
            id: "choice_2d_2",
            text: "Approve the report blindly to save meeting time for financial revenue discussions.",
            isCompliant: false,
            complianceScoreImpact: -30,
            riskAwarenessImpact: -25,
            feedback: "Violation! Passive board oversight invalidates governance accountability under ISO 37001.",
            clauseReference: "ISO 37001 Clause 5.1"
          },
          {
            id: "choice_2d_3",
            text: "Abolish the compliance committee to streamline executive decision-making.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical violation! Removing oversight structures directly violates governance requirements.",
            clauseReference: "ISO 37001 Clause 5.1 & 5.3"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "q2_1",
        question: "According to ISO 37001 Clause 5.1, what must top management demonstrate?",
        options: [
          "Ability to maximize quarterly share dividends above all else",
          "Leadership and commitment with respect to the anti-bribery management system",
          "Personal immunity from local legal prosecution",
          "Exclusivity in approving petty cash"
        ],
        correctIndex: 1,
        explanation: "Top management must lead by example, ensure resources are allocated, and promote an anti-bribery culture throughout the organization.",
        clause: "ISO 37001 Clause 5.1"
      },
      {
        id: "q2_2",
        question: "What is required regarding the independence of the anti-bribery compliance function (Clause 5.3)?",
        options: [
          "It must report directly to the Chief Marketing Officer",
          "It must have adequate resources, competence, and direct access to the governing body",
          "It must be outsourced to an external law firm with no internal staff",
          "It is optional for companies with under 500 employees"
        ],
        correctIndex: 1,
        explanation: "The compliance function must be adequately staffed, competent, and have direct, unhindered access to the governing body (Board) to report issues.",
        clause: "ISO 37001 Clause 5.3"
      },
      {
        id: "q2_3",
        question: "What must the anti-bribery policy (Clause 5.2) explicitly include?",
        options: [
          "A prohibition of bribery and commitment to comply with anti-bribery laws",
          "Guaranteed salary increments for sales teams",
          "Stock trading tips",
          "Competitor pricing agreements"
        ],
        correctIndex: 0,
        explanation: "The policy must set out zero-tolerance for bribery and outline consequences for non-compliance.",
        clause: "ISO 37001 Clause 5.2"
      },
      {
        id: "q2_4",
        question: "Who holds ultimate responsibility for the implementation and effectiveness of the ABMS?",
        options: [
          "The junior office receptionist",
          "Top management and the governing body",
          "The external auditor",
          "The local police department"
        ],
        correctIndex: 1,
        explanation: "Top management and the governing body retain ultimate accountability for the ABMS.",
        clause: "ISO 37001 Clause 5.1"
      },
      {
        id: "q2_5",
        question: "What should happen if a member of top management is implicated in a bribery allegation?",
        options: [
          "The investigation must be suppressed immediately",
          "The compliance function must investigate independently and report directly to the governing body without executive interference",
          "The employee who reported it should be terminated",
          "The matter should be posted on social media"
        ],
        correctIndex: 1,
        explanation: "Independence of the compliance function ensures investigations occur without executive obstruction.",
        clause: "ISO 37001 Clause 5.3"
      },
      {
        id: "q2_6",
        question: "How should the anti-bribery policy be made available to business associates?",
        options: [
          "Kept strictly confidential from all outsiders",
          "Communicated and made available where appropriate (e.g., in contracts, tenders, or vendor portals)",
          "Published only in ancient languages",
          "Mailed in invisible ink"
        ],
        correctIndex: 1,
        explanation: "Relevant business associates must be informed of the organization's anti-bribery stance and policy expectations.",
        clause: "ISO 37001 Clause 5.2"
      },
      {
        id: "q2_7",
        question: "What is the governing body's role if the organization is structured without a traditional board?",
        options: [
          "The role is assumed by the equivalent management or ownership authority",
          "The ABMS is exempt from governance requirements",
          "The role falls to the marketing team",
          "No governance is required"
        ],
        correctIndex: 0,
        explanation: "Equivalent governing authorities assume board responsibilities in alternative corporate structures.",
        clause: "ISO 37001 Clause 3.5 & 5.1"
      },
      {
        id: "q2_8",
        question: "Why does ISO 37001 require tone from the top?",
        options: [
          "To entertain employees during lunch breaks",
          "Because ethical culture and bribery prevention depend heavily on visible leadership commitment and modeling integrity",
          "To satisfy tax auditors",
          "To boost stock price volatility"
        ],
        correctIndex: 1,
        explanation: "Leadership sets the ethical tone and expectations that cascade throughout the organization.",
        clause: "ISO 37001 Clause 5.1"
      }
    ],
    badgeReward: {
      id: "badge_leadership",
      name: "Tone from the Top",
      icon: "Crown",
      description: "Demonstrated executive leadership & compliance independence."
    }
  },
  {
    id: 3,
    title: "Chapter 3: The Risk Radar",
    subtitle: "Bribery Risk Assessment & Objectives",
    isoClause: "Clause 6: Planning & Bribery Risk Assessment",
    estimatedMinutes: 12,
    summary: "Apex Global expands into high-risk sectors. Clara trains project managers on how to conduct rigorous bribery risk assessments, set measurable anti-bribery objectives, and evaluate inherent vs. residual risks.",
    panels: [
      {
        id: "ch3_p1",
        speaker: "Clara (Compliance Officer)",
        avatarBg: "bg-blue-600",
        avatarIcon: "Search",
        text: "Welcome to the quarterly risk workshop! Under Clause 6.1, we cannot just guess where bribery might occur. We must systematically assess risks across geography, sector, transaction type, and business associate relationships.",
        soundEffect: "CLICK!",
        bgTint: "bg-blue-50"
      },
      {
        id: "ch3_p2",
        speaker: "Tom (Sales Director)",
        avatarBg: "bg-amber-600",
        avatarIcon: "TrendingUp",
        text: "Clara, our competitors are wining and dining government procurement officers in Sector 7 every Friday. If we don't match their hospitality budget, we'll lose the bid!",
        bgTint: "bg-amber-50"
      },
      {
        id: "ch3_p3",
        speaker: "Clara (Compliance Officer)",
        avatarBg: "bg-blue-600",
        avatarIcon: "AlertTriangle",
        text: "That is an inherent high bribery risk! Clause 6 requires us to evaluate if hospitality creates an improper influence. We must establish controls, thresholds, or outright bans on extravagant entertainment.",
        soundEffect: "WARNING!",
        bgTint: "bg-blue-50"
      }
    ],
    scenarios: [
      {
        id: "scen_3a",
        title: "The High-Stakes Tender Dinner",
        subtitle: "Assessing Bribery Risk & Setting Thresholds (Clause 6.1 & 6.2)",
        characterName: "Tom (Sales Director)",
        characterRole: "Wants to sponsor an exclusive luxury weekend retreat for the state procurement committee.",
        situation: "Tom argues that a $20,000 luxury hunting lodge weekend for five key public officials is standard industry practice to build relationships before the final tender vote.",
        choices: [
          {
            id: "choice_3a_1",
            text: "Prohibit the luxury hunting weekend entirely as an unacceptable bribery risk under ISO 37001 risk evaluation criteria.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 25,
            feedback: "Brilliant! High-value recreational retreats for public officials are classic corrupt inducements, regardless of 'relationship building' excuses.",
            clauseReference: "ISO 37001 Clause 6.1 & 8.7"
          },
          {
            id: "choice_3a_2",
            text: "Allow it as long as the officials sign a declaration that the retreat doesn't influence their official duties.",
            isCompliant: false,
            complianceScoreImpact: -30,
            riskAwarenessImpact: -25,
            feedback: "Violation! Self-serving declarations do not neutralize the objective corrupt intent or legal prohibition of providing luxury gifts to public officials.",
            clauseReference: "ISO 37001 Clause 6.1 (Inadequate risk mitigation)"
          },
          {
            id: "choice_3a_3",
            text: "Book the retreat under 'marketing research expenses' to obscure the nature of the event in financial ledgers.",
            isCompliant: false,
            complianceScoreImpact: -45,
            riskAwarenessImpact: -35,
            feedback: "Critical criminal violation! Intentional misclassification of bribery expenses in accounting records is direct falsification.",
            clauseReference: "ISO 37001 Clause 8.8 (Anti-bribery controls - Financial)"
          }
        ]
      },
      {
        id: "scen_3b",
        title: "Evaluating Inherent vs. Residual Risk",
        subtitle: "Risk Assessment Methodology (Clause 6.1)",
        characterName: "Risk Analyst",
        characterRole: "Proposes skipping risk assessments for low-budget service contracts.",
        situation: "The risk team is overwhelmed with thousands of small vendor requests and suggests exempting any contract under $5,000 from bribery risk scoring.",
        choices: [
          {
            id: "choice_3b_1",
            text: "Implement a risk-based tiering approach where even small transactions undergo automated baseline screening for high-risk flags.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 20,
            feedback: "Correct! Clause 6.1 requires systematic assessment across all operations, utilizing risk-based tiering rather than arbitrary blind spots.",
            clauseReference: "ISO 37001 Clause 6.1"
          },
          {
            id: "choice_3b_2",
            text: "Exempt all contracts under $5,000 to reduce administrative friction for project managers.",
            isCompliant: false,
            complianceScoreImpact: -30,
            riskAwarenessImpact: -20,
            feedback: "Violation! Bribery can occur in small transactions (e.g., petty cash kickbacks or small local permits).",
            clauseReference: "ISO 37001 Clause 6.1"
          },
          {
            id: "choice_3b_3",
            text: "Abolish formal risk assessments entirely to speed up vendor onboarding.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical failure! Eliminating risk assessments destroys the foundational planning phase of the ABMS.",
            clauseReference: "ISO 37001 Clause 6.1"
          }
        ]
      },
      {
        id: "scen_3c",
        title: "Setting Measurable Anti-Bribery Objectives",
        subtitle: "Planning Objectives & Targets (Clause 6.2)",
        characterName: "HR & Compliance Lead",
        characterRole: "Drafts vague anti-bribery objectives for the annual corporate scorecard.",
        situation: "The proposed objective is simply: 'Be ethical and follow laws.' Clara reviews it to ensure compliance with ISO 37001 Clause 6.2 requirements.",
        choices: [
          {
            id: "choice_3c_1",
            text: "Revise objectives to be specific and measurable, such as '100% completion of anti-bribery training for high-risk staff by Q3 and zero overdue due-diligence reviews.'",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 20,
            feedback: "Exemplary! Clause 6.2 requires anti-bribery objectives to be measurable (where practicable), monitored, and updated.",
            clauseReference: "ISO 37001 Clause 6.2 (Anti-bribery objectives)"
          },
          {
            id: "choice_3c_2",
            text: "Keep the vague statement so everyone feels good without being tied to specific metrics.",
            isCompliant: false,
            complianceScoreImpact: -20,
            riskAwarenessImpact: -15,
            feedback: "Vague objectives fail to meet audit standards for measurable performance evaluation.",
            clauseReference: "ISO 37001 Clause 6.2"
          },
          {
            id: "choice_3c_3",
            text: "Replace anti-bribery objectives entirely with quarterly sales revenue targets.",
            isCompliant: false,
            complianceScoreImpact: -45,
            riskAwarenessImpact: -35,
            feedback: "Violation! Prioritizing sales over compliance objectives breaches ABMS planning requirements.",
            clauseReference: "ISO 37001 Clause 6.2"
          }
        ]
      },
      {
        id: "scen_3d",
        title: "Periodic Risk Assessment Updates",
        subtitle: "Reassessing Risk on Market Expansion (Clause 6.1)",
        characterName: "Expansion Director",
        characterRole: "Wants to use last year's domestic risk assessment for a new venture in a conflict zone.",
        situation: "The director claims risk assessments are a one-time setup task and need not be repeated when entering entirely new geographic and political markets.",
        choices: [
          {
            id: "choice_3d_1",
            text: "Mandate a fresh, localized bribery risk assessment before entering the conflict zone, updating the risk register accordingly.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 25,
            feedback: "Spot on! Risk assessments must be updated regularly and whenever operational changes or new markets introduce new exposures.",
            clauseReference: "ISO 37001 Clause 6.1 (Risk assessment updates)"
          },
          {
            id: "choice_3d_2",
            text: "Copy and paste the domestic risk report with a changed title to save time.",
            isCompliant: false,
            complianceScoreImpact: -35,
            riskAwarenessImpact: -30,
            feedback: "Violation! Reusing irrelevant risk assessments creates dangerous operational blind spots.",
            clauseReference: "ISO 37001 Clause 6.1"
          },
          {
            id: "choice_3d_3",
            text: "Ignore risk assessments completely in fast-growing emerging markets.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical failure! Ignoring risk assessments in high-risk markets guarantees legal catastrophe.",
            clauseReference: "ISO 37001 Clause 6.1"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "q3_1",
        question: "What is the key difference between inherent risk and residual risk in ISO 37001?",
        options: [
          "Inherent risk is risk before controls; residual risk is risk remaining after anti-bribery controls are applied.",
          "Inherent risk applies only to executives; residual risk applies only to interns.",
          "Inherent risk is legal; residual risk is illegal.",
          "There is no difference in ISO 37001 terminology."
        ],
        correctIndex: 0,
        explanation: "Inherent risk is evaluated prior to controls. Organizations must implement controls to reduce it to an acceptable residual risk level.",
        clause: "ISO 37001 Clause 6.1"
      },
      {
        id: "q3_2",
        question: "Under Clause 6.2, what must anti-bribery objectives be?",
        options: [
          "Secret and confidential to management",
          "Consistent with the anti-bribery policy, measurable (if practicable), and monitored",
          "Focused solely on maximizing sales volume",
          "Optional recommendations"
        ],
        correctIndex: 1,
        explanation: "Anti-bribery objectives must be measurable, tracked, updated, and aligned with the organizational anti-bribery policy.",
        clause: "ISO 37001 Clause 6.2"
      },
      {
        id: "q3_3",
        question: "What factors must be considered during a bribery risk assessment (Clause 6.1)?",
        options: [
          "Country of operation, sector, nature of business associates, and type of transactions",
          "Employee shoe size and favorite music genre",
          "Office coffee brand preferences",
          "Color of company delivery trucks"
        ],
        correctIndex: 0,
        explanation: "Risk assessment must analyze country corruption indices, industry risks, third-party relationships, and transaction complexities.",
        clause: "ISO 37001 Clause 6.1"
      },
      {
        id: "q3_4",
        question: "How often should bribery risk assessments be reviewed or updated?",
        options: [
          "Never once established",
          "Regularly, and when there is a significant change in organizational structure or operations",
          "Only after a criminal indictment",
          "Every 50 years"
        ],
        correctIndex: 1,
        explanation: "Risk assessments must be dynamic and updated when new projects, regions, or business associates are introduced.",
        clause: "ISO 37001 Clause 6.1"
      },
      {
        id: "q3_5",
        question: "What is the purpose of establishing planned actions to address bribery risks (Clause 6.1.4)?",
        options: [
          "To create decorative paperwork for the lobby",
          "To integrate risk mitigation into operational processes and determine how to implement controls",
          "To increase executive bonuses",
          "To delay project delivery"
        ],
        correctIndex: 1,
        explanation: "Planned actions ensure identified risks are actively mitigated through implemented controls.",
        clause: "ISO 37001 Clause 6.1.4"
      },
      {
        id: "q3_6",
        question: "Can bribery risk assessment be identical across different business units?",
        options: [
          "Yes, all departments face identical risks",
          "No, risks vary significantly depending on whether a unit engages in government procurement, licensing, or private sales",
          "Only if approved by HR",
          "Yes, to save time"
        ],
        correctIndex: 1,
        explanation: "Risk profiles differ across divisions; assessments must reflect specific operational realities.",
        clause: "ISO 37001 Clause 6.1"
      },
      {
        id: "q3_7",
        question: "What happens to residual risk after adequate anti-bribery controls are implemented?",
        options: [
          "It increases",
          "It should be reduced to a low, acceptable level",
          "It disappears entirely from reality",
          "It becomes illegal"
        ],
        correctIndex: 1,
        explanation: "Effective controls lower inherent risk down to an acceptable residual risk level.",
        clause: "ISO 37001 Clause 6.1"
      },
      {
        id: "q3_8",
        question: "Who should participate in conducting bribery risk assessments?",
        options: [
          "Only external consultants with no company knowledge",
          "Competent personnel representing relevant departments (compliance, finance, legal, operations)",
          "Interns on their first day",
          "Competitor executives"
        ],
        correctIndex: 1,
        explanation: "Cross-functional involvement ensures comprehensive operational risk visibility.",
        clause: "ISO 37001 Clause 6.1 & 7.2"
      }
    ],
    badgeReward: {
      id: "badge_risk",
      name: "Risk Radar Expert",
      icon: "Target",
      description: "Mastered bribery risk assessment and mitigation planning."
    }
  },
  {
    id: 4,
    title: "Chapter 4: The Third-Party Web",
    subtitle: "Due Diligence on Business Associates & Supply Chain",
    isoClause: "Clause 8.2 & 8.5: Due Diligence & Business Associate Controls",
    estimatedMinutes: 14,
    summary: "Apex Global needs local distributors across three continents. Clara implements rigorous due diligence protocols to ensure intermediaries don't act as conduits for hidden kickbacks and bribes.",
    panels: [
      {
        id: "ch4_p1",
        speaker: "Narrator",
        avatarBg: "bg-teal-600",
        avatarIcon: "Globe",
        text: "Global Procurement Department. A prospective agent, 'AlphaPrime Advisors', applies to represent Apex in a lucrative public infrastructure bid.",
        soundEffect: "RING!",
        bgTint: "bg-teal-50"
      },
      {
        id: "ch4_p2",
        speaker: "Leo (Project Manager)",
        avatarBg: "bg-emerald-600",
        avatarIcon: "User",
        text: "AlphaPrime has amazing political connections! They want a 15% success fee paid offshore to an anonymous Cayman Islands bank account.",
        bgTint: "bg-emerald-50"
      },
      {
        id: "ch4_p3",
        speaker: "Clara (Compliance Officer)",
        avatarBg: "bg-blue-600",
        avatarIcon: "ShieldAlert",
        text: "Stop right there! Offshore payment to an anonymous account + exorbitant success fee + political ties = textbook conduit for bribery! Clause 8.2 requires thorough due diligence before onboarding.",
        soundEffect: "HALT!",
        bgTint: "bg-blue-50"
      }
    ],
    scenarios: [
      {
        id: "scen_4a",
        title: "The Offshore Agent Red Flag",
        subtitle: "Business Associate Due Diligence (Clause 8.2 & 8.5)",
        characterName: "AlphaPrime Agent",
        characterRole: "Third-party intermediary demanding unusual payment terms for winning public tenders.",
        situation: "Background checks reveal AlphaPrime's ultimate beneficial owner is the cousin of the Minister of Public Works, and they refuse to sign Apex's anti-bribery contractual covenants.",
        choices: [
          {
            id: "choice_4a_1",
            text: "Reject AlphaPrime immediately, blacklist the entity, and document the due diligence findings in the compliance register.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 25,
            feedback: "Outstanding! Red flags like PEP (Politically Exposed Person) connections, refusal of anti-bribery covenants, and offshore accounts mandate termination of negotiations.",
            clauseReference: "ISO 37001 Clause 8.2 & 8.5"
          },
          {
            id: "choice_4a_2",
            text: "Proceed with the contract but reduce their success fee to 10% to lower financial exposure.",
            isCompliant: false,
            complianceScoreImpact: -35,
            riskAwarenessImpact: -30,
            feedback: "Violation! Negotiating a lower fee does not remove the underlying bribery risk of a politically connected intermediary with opaque payment demands.",
            clauseReference: "ISO 37001 Clause 8.2 (Inadequate due diligence)"
          },
          {
            id: "choice_4a_3",
            text: "Allow local management to handle the payments through a separate unrecorded local fund so headquarters isn't implicated.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical criminal conspiracy! Creating off-book accounts to evade compliance oversight is willful facilitation of bribery.",
            clauseReference: "ISO 37001 Clause 8.8 (Financial controls violation)"
          }
        ]
      },
      {
        id: "scen_4b",
        title: "The Subcontractor's Vague Background",
        subtitle: "Tier-2 Supply Chain Due Diligence (Clause 8.2)",
        characterName: "Procurement Lead",
        characterRole: "Wants to hire an unverified subcontractor recommended by a key client.",
        situation: "A major client insists Apex use their preferred logistics sub-contractor without undergoing standard compliance vetting to save time.",
        choices: [
          {
            id: "choice_4b_1",
            text: "Insist on conducting proportional due diligence on the subcontractor regardless of client pressure before awarding work.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 20,
            feedback: "Correct! Clause 8.2 applies to business associates across the supply chain. Client pressure does not exempt due diligence.",
            clauseReference: "ISO 37001 Clause 8.2"
          },
          {
            id: "choice_4b_2",
            text: "Bypass vetting because the client vouched for them personally.",
            isCompliant: false,
            complianceScoreImpact: -30,
            riskAwarenessImpact: -25,
            feedback: "Violation! Client vouchers do not replace mandatory compliance vetting.",
            clauseReference: "ISO 37001 Clause 8.2"
          },
          {
            id: "choice_4b_3",
            text: "Hire them under the client's name so Apex has no formal contract record.",
            isCompliant: false,
            complianceScoreImpact: -45,
            riskAwarenessImpact: -35,
            feedback: "Critical failure! Structuring contracts to evade liability is corrupt concealment.",
            clauseReference: "ISO 37001 Clause 8.5"
          }
        ]
      },
      {
        id: "scen_4c",
        title: "Contractual Anti-Bribery Covenants",
        subtitle: "Implementing Controls on Business Associates (Clause 8.5)",
        characterName: "Legal Associate",
        characterRole: "Drafts standard vendor contracts.",
        situation: "A foreign supplier refuses to sign the clause granting Apex the right to audit their financial books for anti-bribery compliance.",
        choices: [
          {
            id: "choice_4c_1",
            text: "Refuse to execute the contract until the supplier agrees to audit rights and anti-bribery compliance covenants.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 20,
            feedback: "Exemplary! Clause 8.5 requires organizations to implement controls (including contractual audit rights) on business associates posing more than low risk.",
            clauseReference: "ISO 37001 Clause 8.5 (Business associate controls)"
          },
          {
            id: "choice_4c_2",
            text: "Waive the audit clause to secure the low-cost supplier pricing.",
            isCompliant: false,
            complianceScoreImpact: -35,
            riskAwarenessImpact: -30,
            feedback: "Violation! Waiving contractual controls for cost savings exposes the company to unmitigated third-party bribery liability.",
            clauseReference: "ISO 37001 Clause 8.5"
          },
          {
            id: "choice_4c_3",
            text: "Remove anti-bribery covenants from all foreign supplier contracts to increase closing speed.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical failure! Eliminating contractual safeguards violates core ABMS requirements.",
            clauseReference: "ISO 37001 Clause 8.5"
          }
        ]
      },
      {
        id: "scen_4d",
        title: "Monitoring Ongoing Third-Party Behavior",
        subtitle: "Continuous Associate Monitoring (Clause 8.5)",
        characterName: "Compliance Monitor",
        characterRole: "Notices an approved agent has been charged with tax evasion in a local newspaper.",
        situation: "An approved logistics agent is recently linked in investigative news reports to public corruption allegations in a neighboring province.",
        choices: [
          {
            id: "choice_4d_1",
            text: "Immediately suspend the agent, launch an independent review, and exercise contractual termination rights if allegations are substantiated.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 25,
            feedback: "Spot on! Ongoing monitoring under Clause 8.5 requires taking immediate corrective action when red flags emerge during the relationship lifecycle.",
            clauseReference: "ISO 37001 Clause 8.5 (Ongoing monitoring)"
          },
          {
            id: "choice_4d_2",
            text: "Wait until their contract expires naturally in two years before reviewing their status.",
            isCompliant: false,
            complianceScoreImpact: -35,
            riskAwarenessImpact: -30,
            feedback: "Violation! Ignoring active corruption allegations involving business associates creates massive legal liability.",
            clauseReference: "ISO 37001 Clause 8.5"
          },
          {
            id: "choice_4d_3",
            text: "Help the agent issue a PR denial statement paid from Apex's marketing budget.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical violation! Assisting corrupt associates in evading public scrutiny is active complicity.",
            clauseReference: "ISO 37001 Clause 8.5"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "q4_1",
        question: "Under ISO 37001 Clause 8.2, what is the purpose of due diligence on business associates?",
        options: [
          "To check their social media follower count",
          "To assess the nature and extent of bribery risk associated with the business associate and determine appropriate controls",
          "To negotiate the lowest possible service price",
          "To verify their office interior design standards"
        ],
        correctIndex: 1,
        explanation: "Due diligence evaluates whether business associates pose bribery risks, ensuring the organization does not engage with corrupt intermediaries.",
        clause: "ISO 37001 Clause 8.2"
      },
      {
        id: "q4_2",
        question: "Which of the following is a classic red flag when onboarding a third-party agent?",
        options: [
          "Transparent invoicing with detailed hourly timesheets",
          "Request for payment to a third-party country or offshore bank account unrelated to the agent's domicile",
          "Comprehensive audited financial statements",
          "Willingness to sign rigorous anti-bribery contract clauses"
        ],
        correctIndex: 1,
        explanation: "Offshore payments to unrelated jurisdictions are classic indicators designed to hide corrupt fund routing.",
        clause: "ISO 37001 Annex A.8"
      },
      {
        id: "q4_3",
        question: "What must an organization do if a business associate refuses to implement anti-bribery controls (Clause 8.5)?",
        options: [
          "Award them double the contract value",
          "Decline or terminate the relationship with the business associate",
          "Hide their refusal from auditors",
          "Pay them in unmarked cash"
        ],
        correctIndex: 1,
        explanation: "If controls cannot be implemented due to associate refusal, the organization must not proceed with or must terminate the relationship.",
        clause: "ISO 37001 Clause 8.5"
      },
      {
        id: "q4_4",
        question: "What is a Politically Exposed Person (PEP) in the context of due diligence?",
        options: [
          "An employee who enjoys office politics",
          "An individual entrusted with a prominent public function, posing higher bribery/corruption risk",
          "A corporate accountant",
          "An external IT consultant"
        ],
        correctIndex: 1,
        explanation: "PEPs hold public office or close ties to government officials, representing elevated corruption risk.",
        clause: "ISO 37001 Annex A.4"
      },
      {
        id: "q4_5",
        question: "Does due diligence apply equally to all business associates?",
        options: [
          "Yes, exactly identical vetting for a paperclip supplier and a multi-million-dollar government lobbying agent",
          "No, due diligence must be proportional to the assessed bribery risk of each associate",
          "No, due diligence is completely optional",
          "Yes, but only for domestic partners"
        ],
        correctIndex: 1,
        explanation: "Proportionality is core: high-risk agents receive deep scrutiny; low-risk routine vendors receive basic checks.",
        clause: "ISO 37001 Clause 8.2"
      },
      {
        id: "q4_6",
        question: "Why are success fees paid to intermediaries flagged as high risk?",
        options: [
          "They encourage high performance",
          "They can create an incentive for the intermediary to secure business through improper or corrupt means",
          "Banks charge higher transfer fees for success payments",
          "They violate currency exchange rates"
        ],
        correctIndex: 1,
        explanation: "Success fees tied directly to winning bids can incentivize bribery by agents desperate for the payout.",
        clause: "ISO 37001 Annex A.8"
      },
      {
        id: "q4_7",
        question: "What should be included in contracts with high-risk business associates (Clause 8.5)?",
        options: [
          "Secret handshake instructions",
          "Commitment to comply with anti-bribery laws, audit rights, and termination rights upon breach",
          "Guaranteed exemption from local taxes",
          "Personal immunity clauses"
        ],
        correctIndex: 1,
        explanation: "Contracts must include binding anti-bribery covenants and audit rights.",
        clause: "ISO 37001 Clause 8.5"
      },
      {
        id: "q4_8",
        question: "How does ongoing monitoring (Clause 8.5) differ from initial due diligence (Clause 8.2)?",
        options: [
          "Initial due diligence occurs before onboarding; ongoing monitoring reviews the relationship lifecycle and changes in risk over time",
          "Ongoing monitoring is done only by external auditors",
          "There is no difference whatsoever",
          "Initial due diligence is illegal"
        ],
        correctIndex: 0,
        explanation: "Due diligence precedes contracting, while ongoing monitoring ensures continuous compliance throughout execution.",
        clause: "ISO 37001 Clause 8.2 & 8.5"
      }
    ],
    badgeReward: {
      id: "badge_duediligence",
      name: "Due Diligence Detective",
      icon: "SearchCode",
      description: "Mastered third-party risk screening & anti-bribery covenants."
    }
  },
  {
    id: 5,
    title: "Chapter 5: The Financial Fortress",
    subtitle: "Financial, Commercial & Non-Financial Controls",
    isoClause: "Clause 8.7 & 8.8: Financial & Non-Financial Controls",
    estimatedMinutes: 12,
    summary: "Apex Global's finance department implements airtight accounting controls, segregation of duties, and gift/hospitality approval workflows to prevent slush funds and disguised expenditures.",
    panels: [
      {
        id: "ch5_p1",
        speaker: "Elena (Senior Accountant)",
        avatarBg: "bg-indigo-600",
        avatarIcon: "FileText",
        text: "Clara, I found an expense claim submitted by the regional sales team for 'Client Relations - Miscellaneous Consulting' totaling $12,500 with no receipts attached!",
        soundEffect: "GASP!",
        bgTint: "bg-indigo-50"
      },
      {
        id: "ch5_p2",
        speaker: "Clara (Compliance Officer)",
        avatarBg: "bg-blue-600",
        avatarIcon: "Shield",
        text: "Clause 8.8 requires strict financial controls. No vague consulting expenses without deliverables, dual authorizations, and verified receipts. Let's trace this immediately.",
        bgTint: "bg-blue-50"
      },
      {
        id: "ch5_p3",
        speaker: "Narrator",
        avatarBg: "bg-slate-700",
        avatarIcon: "Lock",
        text: "An internal audit reveals the expense was intended to cover unofficial holiday gifts for customs inspectors. The payment is blocked instantly.",
        soundEffect: "BLOCKED!",
        bgTint: "bg-slate-50"
      }
    ],
    scenarios: [
      {
        id: "scen_5a",
        title: "The Vague Consulting Invoice",
        subtitle: "Enforcing Financial & Accounting Controls (Clause 8.8)",
        characterName: "Elena (Senior Accountant)",
        characterRole: "Flagging suspicious undocumented expenses submitted by regional managers.",
        situation: "A regional manager pressures accounting to bypass standard receipt requirements for a quick advisory fee, claiming 'it's how business is done in this region to keep projects moving.'",
        choices: [
          {
            id: "choice_5a_1",
            text: "Reject the invoice pending full supporting documentation, proof of service delivery, and compliance sign-off.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 20,
            feedback: "Correct! Rigorous financial controls prevent petty cash abuse and slush funds disguised as general consulting.",
            clauseReference: "ISO 37001 Clause 8.8"
          },
          {
            id: "choice_5a_2",
            text: "Approve it as a one-off exception since the amount is under the director's spending threshold.",
            isCompliant: false,
            complianceScoreImpact: -30,
            riskAwarenessImpact: -25,
            feedback: "Violation! Financial thresholds do not exempt transactions from anti-bribery verification and documentation requirements.",
            clauseReference: "ISO 37001 Clause 8.8 (Control bypass)"
          },
          {
            id: "choice_5a_3",
            text: "Split the invoice into three smaller amounts so it bypasses automatic senior audit review.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Severe violation! Structuring invoices to evade internal controls (invoice splitting) is fraudulent concealment and active corruption.",
            clauseReference: "ISO 37001 Clause 8.8 (Evasion of financial controls)"
          }
        ]
      },
      {
        id: "scen_5b",
        title: "Controlling Gifts and Hospitality",
        subtitle: "Gifts, Hospitality & Donations Controls (Clause 8.7)",
        characterName: "Marketing Manager",
        characterRole: "Wants to hand out expensive branded watches to visiting regulators.",
        situation: "Marketing proposes giving Swiss luxury watches inscribed with Apex's logo to visiting government inspectors to celebrate the project launch.",
        choices: [
          {
            id: "choice_5b_1",
            text: "Enforce the gift policy threshold, prohibiting luxury items and permitting only modest, transparent promotional items.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 25,
            feedback: "Exemplary! Clause 8.7 requires gifts and hospitality to be reasonable, proportionate, and transparent.",
            clauseReference: "ISO 37001 Clause 8.7 (Gifts & Hospitality)"
          },
          {
            id: "choice_5b_2",
            text: "Allow the luxury watches as long as they are engraved with company logos.",
            isCompliant: false,
            complianceScoreImpact: -35,
            riskAwarenessImpact: -30,
            feedback: "Violation! Engraving a luxury item does not transform it into an acceptable, proportionate corporate gift.",
            clauseReference: "ISO 37001 Clause 8.7"
          },
          {
            id: "choice_5b_3",
            text: "Distribute envelopes of cash instead so regulators can buy whatever watch they prefer.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical criminal violation! Cash gifts to public officials are active bribery.",
            clauseReference: "ISO 37001 Clause 8.7"
          }
        ]
      },
      {
        id: "scen_5c",
        title: "Segregation of Duties in Procurement",
        subtitle: "Financial Authorization Controls (Clause 8.8)",
        characterName: "Procurement Officer",
        characterRole: "Requests sole authority to approve and disburse vendor payments up to $100,000.",
        situation: "To speed up operations, a procurement officer asks to be granted unilateral authority to both select vendors and authorize wire transfers without secondary sign-offs.",
        choices: [
          {
            id: "choice_5c_1",
            text: "Deny unilateral authority, enforcing strict segregation of duties requiring independent financial sign-offs for all disbursements.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 20,
            feedback: "Spot on! Segregation of duties is a core financial control preventing unilateral fraudulent disbursements.",
            clauseReference: "ISO 37001 Clause 8.8 (Segregation of duties)"
          },
          {
            id: "choice_5c_2",
            text: "Grant unilateral authority for amounts under $100,000 to improve administrative agility.",
            isCompliant: false,
            complianceScoreImpact: -35,
            riskAwarenessImpact: -30,
            feedback: "Violation! Removing dual authorization creates severe embezzlement and bribery vulnerabilities.",
            clauseReference: "ISO 37001 Clause 8.8"
          },
          {
            id: "choice_5c_3",
            text: "Allow off-book petty cash disbursements with no receipt verification.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical violation! Unrecorded petty cash funds are classic slush funds.",
            clauseReference: "ISO 37001 Clause 8.8"
          }
        ]
      },
      {
        id: "scen_5d",
        title: "Charitable Donations and Sponsorships",
        subtitle: "Controlling Non-Commercial Payments (Clause 8.7)",
        characterName: "Community Relations Lead",
        characterRole: "Wants to donate $50,000 to a charity run by the mayor's spouse.",
        situation: "The donation is requested just weeks before the city council votes on Apex's zoning variance application.",
        choices: [
          {
            id: "choice_5d_1",
            text: "Reject the donation due to clear conflict of interest and temporal proximity to pending regulatory decisions.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 25,
            feedback: "Outstanding! Charitable contributions tied temporally or politically to pending decisions are corrupt conduits.",
            clauseReference: "ISO 37001 Clause 8.7 (Charitable contributions)"
          },
          {
            id: "choice_5d_2",
            text: "Approve the donation but make sure it is listed under 'general community outreach' in the annual report.",
            isCompliant: false,
            complianceScoreImpact: -40,
            riskAwarenessImpact: -35,
            feedback: "Violation! Disguising politically motivated donations as general outreach is deceptive and corrupt.",
            clauseReference: "ISO 37001 Clause 8.7 & 8.8"
          },
          {
            id: "choice_5d_3",
            text: "Pay the mayor's spouse in cash personally to ensure fast zoning approval.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical criminal violation! Direct payments to public officials or their family members are textbook bribes.",
            clauseReference: "ISO 37001 Clause 3.2 & 8.7"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "q5_1",
        question: "What type of financial controls does ISO 37001 require organizations to implement?",
        options: [
          "Only quarterly profit projections",
          "Controls such as segregation of duties, dual signatures for high payments, restricted cash use, and sample testing of transactions",
          "Exemption of overseas branch accounts from auditing",
          "Cash-only petty funds with no receipt tracking"
        ],
        correctIndex: 1,
        explanation: "Financial controls must prevent the use of slush funds, unrecorded transactions, fake invoices, and improper cash disbursements.",
        clause: "ISO 37001 Clause 8.8"
      },
      {
        id: "q5_2",
        question: "How should gifts, hospitality, and donations be managed under ISO 37001?",
        options: [
          "They should be lavish enough to impress clients",
          "They must be reasonable, proportionate, transparent, and not intended to obtain or retain an improper advantage",
          "They are strictly banned in all circumstances worldwide",
          "They can be given in cash without documentation"
        ],
        correctIndex: 1,
        explanation: "Gifts and hospitality must be controlled, recorded, and kept within reasonable, transparent limits to prevent corrupt influence.",
        clause: "ISO 37001 Clause 8.7"
      },
      {
        id: "q5_3",
        question: "Why is segregation of duties important in financial transactions?",
        options: [
          "It doubles office paperwork",
          "It ensures no single individual has unilateral control over initiating, approving, and disbursing funds, reducing fraud risk",
          "It slows down bank transfers",
          "It is required only for payroll"
        ],
        correctIndex: 1,
        explanation: "Segregation of duties prevents single-point financial embezzlement and unauthorized corrupt payments.",
        clause: "ISO 37001 Clause 8.8"
      },
      {
        id: "q5_4",
        question: "What must accompany any expense claim for client entertainment or hospitality?",
        options: [
          "A handwritten sticky note",
          "Detailed receipts, names of attendees, business purpose, and appropriate management sign-off",
          "Nothing if under $10,000",
          "A selfie with the client"
        ],
        correctIndex: 1,
        explanation: "Transparent documentation must establish the legitimate business purpose and attendee identities.",
        clause: "ISO 37001 Clause 8.7 & 8.8"
      },
      {
        id: "q5_5",
        question: "Are facilitation payments permitted under ISO 37001?",
        options: [
          "Yes, if under $50",
          "No, facilitation payments are prohibited as a form of bribery",
          "Yes, in developing countries only",
          "Only with CEO written permission"
        ],
        correctIndex: 1,
        explanation: "ISO 37001 prohibits facilitation payments entirely, aligning with global anti-bribery legislation.",
        clause: "ISO 37001 Clause 3.23 & 8.1"
      },
      {
        id: "q5_6",
        question: "How should charitable donations be vetted to prevent bribery?",
        options: [
          "Donated anonymously with no tracking",
          "Verified to ensure the charity is legitimate, transparent, and not a conduit for political kickbacks",
          "Approved solely by regional sales reps",
          "Paid in cryptocurrency"
        ],
        correctIndex: 1,
        explanation: "Charitable donations must undergo due diligence to ensure they are genuine and not corrupt inducements.",
        clause: "ISO 37001 Clause 8.7"
      },
      {
        id: "q5_7",
        question: "What is the danger of maintaining off-book or undocumented accounts?",
        options: [
          "They save bank fees",
          "They facilitate slush funds, disguise bribes, and violate core accounting and ISO 37001 controls",
          "They speed up bookkeeping",
          "They improve tax returns"
        ],
        correctIndex: 1,
        explanation: "Off-book accounts are illegal and are primary vehicles for hiding corrupt payments.",
        clause: "ISO 37001 Clause 8.8"
      },
      {
        id: "q5_8",
        question: "What role do non-financial controls play in ISO 37001 (Clause 8.7)?",
        options: [
          "Controlling operational processes, procurement workflows, delegation of authority, and commercial negotiations",
          "Managing office furniture design",
          "Selecting cafeteria menus",
          "Setting Wi-Fi passwords"
        ],
        correctIndex: 1,
        explanation: "Non-financial controls govern commercial processes, approvals, and operational integrity.",
        clause: "ISO 37001 Clause 8.7"
      }
    ],
    badgeReward: {
      id: "badge_finance",
      name: "Financial Fortress Guardian",
      icon: "Vault",
      description: "Mastered anti-bribery financial controls & accounting integrity."
    }
  },
  {
    id: 6,
    title: "Chapter 6: The Whistleblower's Call",
    subtitle: "Reporting, Investigation & Corrective Action",
    isoClause: "Clause 8.9 & 8.10: Raising Concerns & Investigating Bribery",
    estimatedMinutes: 12,
    summary: "An anonymous whistleblower report drops into the secure compliance portal alleging kickbacks in the supply chain. Clara leads a confidential, impartial investigation while protecting the whistleblower from retaliation.",
    panels: [
      {
        id: "ch6_p1",
        speaker: "Clara (Compliance Officer)",
        avatarBg: "bg-blue-600",
        avatarIcon: "Mail",
        text: "An encrypted tip just arrived on our whistleblower hotline. A warehouse supervisor claims procurement managers are taking kickbacks from steel suppliers.",
        soundEffect: "BEEP!",
        bgTint: "bg-blue-50"
      },
      {
        id: "ch6_p2",
        speaker: "Leo (Project Manager)",
        avatarBg: "bg-amber-600",
        avatarIcon: "AlertOctagon",
        text: "Whoa! If this leaks to the press, our stock will plummet! Can we trace who sent it and quiet them down?",
        bgTint: "bg-amber-50"
      },
      {
        id: "ch6_p3",
        speaker: "Clara (Compliance Officer)",
        avatarBg: "bg-blue-600",
        avatarIcon: "ShieldCheck",
        text: "Never! Clause 8.9 guarantees confidentiality and absolute protection against retaliation for whistleblowers. We must investigate impartially and thoroughly.",
        soundEffect: "PROTECT!",
        bgTint: "bg-blue-50"
      }
    ],
    scenarios: [
      {
        id: "scen_6a",
        title: "The Anonymous Whistleblower Alert",
        subtitle: "Handling Reports & Investigating Allegations (Clause 8.9 & 8.10)",
        characterName: "Anonymous Informant",
        characterRole: "Whistleblower reporting systemic procurement kickbacks.",
        situation: "The accused procurement manager discovers an investigation is underway and demands to know the whistleblower's identity to file a defamation suit.",
        choices: [
          {
            id: "choice_6a_1",
            text: "Maintain strict whistleblower confidentiality, ensure zero retaliation, and conduct an independent impartial investigation.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 25,
            feedback: "Exemplary! ISO 37001 mandates secure, anonymous reporting channels and rigorous protection against retaliation for anyone reporting suspected bribery in good faith.",
            clauseReference: "ISO 37001 Clause 8.9 & 8.10"
          },
          {
            id: "choice_6a_2",
            text: "Disclose the informant's department to appease the manager and avoid internal team conflict.",
            isCompliant: false,
            complianceScoreImpact: -40,
            riskAwarenessImpact: -35,
            feedback: "Severe violation! Revealing whistleblower details destroys reporting trust, violates ISO 37001, and exposes the organization to legal retaliation claims.",
            clauseReference: "ISO 37001 Clause 8.9 (Breach of confidentiality)"
          },
          {
            id: "choice_6a_3",
            text: "Dismiss the anonymous tip as unsubstantiated gossip to prevent negative publicity.",
            isCompliant: false,
            complianceScoreImpact: -45,
            riskAwarenessImpact: -40,
            feedback: "Violation! Ignoring reports without assessment violates Clause 8.10 and allows active bribery schemes to continue unchecked.",
            clauseReference: "ISO 37001 Clause 8.10 (Failure to investigate)"
          }
        ]
      },
      {
        id: "scen_6b",
        title: "Retaliation Allegation Handling",
        subtitle: "Protecting Reporters from Retaliation (Clause 8.9)",
        characterName: "Whistleblower Employee",
        characterRole: "Reports that their direct supervisor is demoting them following the kickback tip.",
        situation: "The warehouse supervisor who filed the anonymous tip is suddenly transferred to night shift and stripped of performance bonuses by the accused managers.",
        choices: [
          {
            id: "choice_6b_1",
            text: "Immediately investigate the retaliation claim, reinstate the employee, and take disciplinary action against the retaliating managers.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 25,
            feedback: "Spot on! Clause 8.9 requires mechanisms to protect whistleblowers and reporters from retaliation.",
            clauseReference: "ISO 37001 Clause 8.9 (Anti-retaliation)"
          },
          {
            id: "choice_6b_2",
            text: "Tell the employee to work things out with their supervisor locally.",
            isCompliant: false,
            complianceScoreImpact: -35,
            riskAwarenessImpact: -30,
            feedback: "Violation! Failing to protect whistlebrokers from retaliation destroys reporting integrity.",
            clauseReference: "ISO 37001 Clause 8.9"
          },
          {
            id: "choice_6b_3",
            text: "Terminate the whistleblower to eliminate the source of internal conflict.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical criminal violation! Retaliating against whistleblowers is illegal and severely penalised under global laws.",
            clauseReference: "ISO 37001 Clause 8.9"
          }
        ]
      },
      {
        id: "scen_6c",
        title: "Impartial Investigation Independence",
        subtitle: "Conducting Investigations (Clause 8.10)",
        characterName: "Accused Executive",
        characterRole: "Demands to investigate himself to clear his name quickly.",
        situation: "The senior executive accused of accepting kickbacks offers to review his own department's ledgers and report back to the CEO.",
        choices: [
          {
            id: "choice_6c_1",
            text: "Deny self-investigation, assigning an independent, competent investigator or external forensic auditor.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 20,
            feedback: "Correct! Clause 8.10 requires investigations to be conducted by impartial, competent personnel independent of the matter.",
            clauseReference: "ISO 37001 Clause 8.10 (Investigation independence)"
          },
          {
            id: "choice_6c_2",
            text: "Allow him to review his own team's files under casual supervision.",
            isCompliant: false,
            complianceScoreImpact: -40,
            riskAwarenessImpact: -30,
            feedback: "Violation! Self-investigation guarantees concealment of illicit activities.",
            clauseReference: "ISO 37001 Clause 8.10"
          },
          {
            id: "choice_6c_3",
            text: "Shred all financial records in his department to avoid any findings.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical criminal obstruction of justice and evidence destruction.",
            clauseReference: "ISO 37001 Clause 8.8 & 8.10"
          }
        ]
      },
      {
        id: "scen_6d",
        title: "Reporting Investigation Findings to Authorities",
        subtitle: "External Reporting & Legal Cooperation (Clause 8.10)",
        characterName: "Legal Counsel",
        characterRole: "Advises whether to report confirmed criminal bribery to law enforcement.",
        situation: "An internal investigation confirms that two senior managers systematically took $100,000 in kickbacks from steel suppliers.",
        choices: [
          {
            id: "choice_6d_1",
            text: " Cooperate with relevant law enforcement authorities, take disciplinary action, and implement systemic corrective measures.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 25,
            feedback: "Exemplary! Confirmed criminal bribery must be addressed through appropriate legal and disciplinary channels.",
            clauseReference: "ISO 37001 Clause 8.10 & 10.1"
          },
          {
            id: "choice_6d_2",
            text: "Allow the managers to resign quietly in exchange for returning the bribe money silently.",
            isCompliant: false,
            complianceScoreImpact: -35,
            riskAwarenessImpact: -30,
            feedback: "Violation! Sweeping criminal bribery under the rug by letting offenders resign without reporting enables repeat offenses elsewhere.",
            clauseReference: "ISO 37001 Clause 8.10"
          },
          {
            id: "choice_6d_3",
            text: "Promote the corrupt managers to distant overseas branches to keep the scandal quiet.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical failure! Exporting corrupt personnel to other branches spreads criminal liability.",
            clauseReference: "ISO 37001 Clause 8.10"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "q6_1",
        question: "What does ISO 37001 require regarding reporting suspected bribery (whistleblowing)?",
        options: [
          "Employees must report concerns publicly on social media",
          "Organizations must provide secure, confidential reporting channels and protect whistleblowers from retaliation",
          "Reports must be submitted only in notarized paper form",
          "Whistleblowers must be offered financial bounties funded by executive salaries"
        ],
        correctIndex: 1,
        explanation: "Clause 8.9 requires confidential channels allowing staff and associates to report suspected bribery without fear of retaliation.",
        clause: "ISO 37001 Clause 8.9"
      },
      {
        id: "q6_2",
        question: "How should an investigation into a bribery allegation be conducted?",
        options: [
          "By the accused employee's direct supervisor",
          "Impartially, by competent personnel independent of the activity being investigated",
          "By public vote on the company intranet",
          "Quickly swept under the rug if profits are high"
        ],
        correctIndex: 1,
        explanation: "Investigations must be handled impartially by competent investigators to ensure objective findings and appropriate corrective action.",
        clause: "ISO 37001 Clause 8.10"
      },
      {
        id: "q6_3",
        question: "What is anti-retaliation protection under Clause 8.9?",
        options: [
          "Protection ensuring individuals reporting suspected bribery in good faith suffer no adverse employment consequences",
          "Protection for executives against lawsuits",
          "Immunity from all parking tickets",
          "Guaranteed annual bonuses"
        ],
        correctIndex: 0,
        explanation: "Reporters must be shielded from demotion, harassment, or termination for raising compliance concerns.",
        clause: "ISO 37001 Clause 8.9"
      },
      {
        id: "q6_4",
        question: "Can anonymous reports be submitted under ISO 37001 whistleblowing channels?",
        options: [
          "No, anonymity is strictly forbidden",
          "Yes, organizations must allow anonymous reporting where permitted by local law",
          "Only if accompanied by a $100 fee",
          "Yes, but they are automatically deleted unread"
        ],
        correctIndex: 1,
        explanation: "Anonymous reporting channels encourage disclosure when employees fear personal exposure.",
        clause: "ISO 37001 Clause 8.9"
      },
      {
        id: "q6_5",
        question: "What action must be taken if an investigation reveals a confirmed bribery violation?",
        options: [
          "Reward the offender for entrepreneurial spirit",
          "Take appropriate disciplinary and corrective action, and report to authorities where required",
          "Ignore it if it's a top seller",
          "Blame the external auditors"
        ],
        correctIndex: 1,
        explanation: "Confirmed violations require swift disciplinary measures, legal reporting, and process correction.",
        clause: "ISO 37001 Clause 8.10 & 10.1"
      },
      {
        id: "q6_6",
        question: "Why must investigators be independent of the activity under review?",
        options: [
          "To ensure objective, unbiased fact-finding without conflicts of interest",
          "To increase consulting billing hours",
          "To ensure the accused person chooses the outcome",
          "There is no requirement for independence"
        ],
        correctIndex: 0,
        explanation: "Independence prevents cover-ups and bias during investigations.",
        clause: "ISO 37001 Clause 8.10"
      },
      {
        id: "q6_7",
        question: "What should be done with investigation records and findings?",
        options: [
          "Burn them immediately after reading",
          "Document them securely and maintain appropriate confidentiality",
          "Post them on public billboards",
          "Broadcast them on company radio"
        ],
        correctIndex: 1,
        explanation: "Investigation reports must be documented and securely retained as evidence of ABMS operation.",
        clause: "ISO 37001 Clause 8.10"
      },
      {
        id: "q6_8",
        question: "How does Clause 8.9 handle reports made in bad faith or maliciously?",
        options: [
          "Malicious false reporting can be addressed through disciplinary action, though good-faith reports must be protected",
          "All reports are assumed fake",
          "The whistleblower gets a medal",
          "The company closes down"
        ],
        correctIndex: 0,
        explanation: "Good-faith reports are protected; malicious fabrication can be disciplined according to policy.",
        clause: "ISO 37001 Clause 8.9"
      }
    ],
    badgeReward: {
      id: "badge_whistleblower",
      name: "Whistleblower Protector",
      icon: "ShieldQuestion",
      description: "Mastered secure reporting channels & anti-retaliation protocols."
    }
  },
  {
    id: 7,
    title: "Chapter 7: The ISO Certification Triumph",
    subtitle: "Internal Audit, Management Review & Continuous Improvement",
    isoClause: "Clause 9 & 10: Performance Evaluation, Audit & Improvement",
    estimatedMinutes: 14,
    summary: "The external ISO 37001 certification auditors arrive at Apex Global. After rigorous testing of policies, risk registers, financial controls, and whistleblower logs, the final verdict is delivered.",
    panels: [
      {
        id: "ch7_p1",
        speaker: "Lead External Auditor",
        avatarBg: "bg-slate-800",
        avatarIcon: "Award",
        text: "Apex Global Management Team. We have completed our stage 2 certification audit across all departments. We evaluated your risk assessments, due diligence, and financial controls.",
        soundEffect: "DRUMROLL...",
        bgTint: "bg-slate-50"
      },
      {
        id: "ch7_p2",
        speaker: "Clara (Compliance Officer)",
        avatarBg: "bg-blue-600",
        avatarIcon: "Smile",
        text: "We implemented continuous monitoring, root-cause analysis on past near-misses, and regular management reviews under Clauses 9 and 10.",
        bgTint: "bg-blue-50"
      },
      {
        id: "ch7_p3",
        speaker: "Lead External Auditor",
        avatarBg: "bg-emerald-700",
        avatarIcon: "CheckCircle",
        text: "Congratulations! Apex Global is officially ISO 37001 Certified! Your anti-bribery management system is robust, operational, and exemplary.",
        soundEffect: "SUCCESS! 🎉",
        bgTint: "bg-emerald-50"
      }
    ],
    scenarios: [
      {
        id: "scen_7a",
        title: "The Continuous Improvement Action Plan",
        subtitle: "Corrective Action & Management Review (Clause 10.1 & 10.2)",
        characterName: "Lead External Auditor",
        characterRole: "Presenting audit findings and non-conformity corrective requirements.",
        situation: "The audit identified a minor gap: regional branch training records were delayed by two weeks. How should management respond?",
        choices: [
          {
            id: "choice_7a_1",
            text: "Perform root cause analysis, implement corrective action to automate training tracking, and document it in the management review.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 25,
            feedback: "Perfect! ISO 37001 Clause 10 requires addressing non-conformities with root-cause correction and continuous system improvement.",
            clauseReference: "ISO 37001 Clause 10.1 & 10.2"
          },
          {
            id: "choice_7a_2",
            text: "Backdate the training attendance sheets so the audit report shows 100% on-time completion.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical criminal fraud! Falsifying records during an external ISO audit invalidates certification and constitutes severe professional misconduct.",
            clauseReference: "ISO 37001 Clause 10.2 (Falsification of audit records)"
          },
          {
            id: "choice_7a_3",
            text: "Ignore the finding since it was classified as a minor observation rather than a major non-conformity.",
            isCompliant: false,
            complianceScoreImpact: -30,
            riskAwarenessImpact: -25,
            feedback: "Violation! Ignoring audit observations misses opportunities for continuous improvement and can lead to major non-conformities in subsequent audits.",
            clauseReference: "ISO 37001 Clause 10.1 (Failure to improve)"
          }
        ]
      },
      {
        id: "scen_7b",
        title: "Internal Audit Program Scheduling",
        subtitle: "Internal Audit Execution (Clause 9.2)",
        characterName: "Internal Audit Director",
        characterRole: "Proposes skipping internal audits for profitable foreign branches.",
        situation: "The audit director suggests that branches exceeding sales targets should be exempt from internal ABMS audits to avoid disturbing their sales momentum.",
        choices: [
          {
            id: "choice_7b_1",
            text: "Maintain a rigorous, independent internal audit schedule across all operating units regardless of profitability.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 20,
            feedback: "Correct! Clause 9.2 requires planned internal audits to evaluate ABMS effectiveness across all relevant operations.",
            clauseReference: "ISO 37001 Clause 9.2 (Internal audit)"
          },
          {
            id: "choice_7b_2",
            text: "Exempt top-performing branches from audits to reward their commercial success.",
            isCompliant: false,
            complianceScoreImpact: -35,
            riskAwarenessImpact: -30,
            feedback: "Violation! Profitability does not exempt units from compliance auditing.",
            clauseReference: "ISO 37001 Clause 9.2"
          },
          {
            id: "choice_7b_3",
            text: "Abolish internal audits entirely once external certification is achieved.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical failure! Internal audits are mandatory ongoing monitoring requirements.",
            clauseReference: "ISO 37001 Clause 9.2"
          }
        ]
      },
      {
        id: "scen_7c",
        title: "Management Review of the ABMS",
        subtitle: "Top Management Review (Clause 9.3)",
        characterName: "CEO",
        characterRole: "Asks if management review meetings can be conducted via email sign-off.",
        situation: "The CEO wants to bypass the formal management review meeting required by Clause 9.3 by circulating an email saying 'LGTM (Looks Good To Me)' for executives to sign.",
        choices: [
          {
            id: "choice_7c_1",
            text: "Convene a formal management review meeting evaluating audit results, risk changes, feedback, and objective progress.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 20,
            feedback: "Exemplary! Clause 9.3 requires top management to review the ABMS at planned intervals based on structured inputs and outputs.",
            clauseReference: "ISO 37001 Clause 9.3 (Management review)"
          },
          {
            id: "choice_7c_2",
            text: "Use the email sign-off shortcut to save executive time.",
            isCompliant: false,
            complianceScoreImpact: -30,
            riskAwarenessImpact: -25,
            feedback: "Violation! Informal email approvals fail formal management review standards.",
            clauseReference: "ISO 37001 Clause 9.3"
          },
          {
            id: "choice_7c_3",
            text: "Skip management reviews permanently.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical failure! Management reviews are vital for continual system evaluation.",
            clauseReference: "ISO 37001 Clause 9.3"
          }
        ]
      },
      {
        id: "scen_7d",
        title: "Continual Improvement Implementation",
        subtitle: "Enhancing ABMS Performance (Clause 10.2)",
        characterName: "Compliance Manager",
        characterRole: "Proposes updating compliance controls based on industry peer scandals.",
        situation: "Following a major bribery scandal at a competitor firm, Clara suggests reviewing Apex's controls in that specific risk area proactively.",
        choices: [
          {
            id: "choice_7d_1",
            text: "Proactively analyze the peer scandal, assess Apex's exposure, and enhance controls as part of continual improvement.",
            isCompliant: true,
            complianceScoreImpact: 25,
            riskAwarenessImpact: 25,
            feedback: "Spot on! Clause 10.2 requires continual improvement of the suitability, adequacy, and effectiveness of the ABMS.",
            clauseReference: "ISO 37001 Clause 10.2 (Continual improvement)"
          },
          {
            id: "choice_7d_2",
            text: "Ignore the peer scandal unless Apex gets directly investigated.",
            isCompliant: false,
            complianceScoreImpact: -35,
            riskAwarenessImpact: -30,
            feedback: "Violation! Waiting for an incident rather than learning proactively violates continual improvement principles.",
            clauseReference: "ISO 37001 Clause 10.2"
          },
          {
            id: "choice_7d_3",
            text: "Weaken controls to match the competitor's lower standards.",
            isCompliant: false,
            complianceScoreImpact: -50,
            riskAwarenessImpact: -40,
            feedback: "Critical failure! Weakening controls contradicts the fundamental goal of anti-bribery management.",
            clauseReference: "ISO 37001 Clause 10.2"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "q7_1",
        question: "What is the purpose of an internal audit under ISO 37001 Clause 9.2?",
        options: [
          "To find employees to fire",
          "To provide information on whether the ABMS conforms to requirements and is effectively implemented and maintained",
          "To calculate holiday bonuses",
          "To negotiate tax write-offs"
        ],
        correctIndex: 1,
        explanation: "Internal audits verify that the anti-bribery management system functions effectively and conforms to ISO 37001 standards.",
        clause: "ISO 37001 Clause 9.2"
      },
      {
        id: "q7_2",
        question: "When a non-conformity occurs, what does ISO 37001 Clause 10.1 require the organization to do?",
        options: [
          "Hide the evidence before auditors return",
          "React to the non-conformity, take action to control and correct it, and deal with consequences",
          "Blame the junior intern",
          "Dissolve the company"
        ],
        correctIndex: 1,
        explanation: "Organizations must react to non-conformities, take corrective actions, evaluate root causes, and update risk assessments.",
        clause: "ISO 37001 Clause 10.1"
      },
      {
        id: "q7_3",
        question: "What is the objective of a management review under ISO 37001 Clause 9.3?",
        options: [
          "To review the suitability, adequacy, and effectiveness of the ABMS at planned intervals",
          "To plan company holiday parties",
          "To renegotiate office lease rates",
          "To elect employee representatives"
        ],
        correctIndex: 0,
        explanation: "Top management must evaluate ABMS performance to ensure ongoing suitability and effectiveness.",
        clause: "ISO 37001 Clause 9.3"
      },
      {
        id: "q7_4",
        question: "What does continual improvement (Clause 10.2) require of an organization?",
        options: [
          "Remaining stagnant once certified",
          "Continually improving the suitability, adequacy, and effectiveness of the anti-bribery management system",
          "Reducing staff headcount annually",
          "Lowering product quality"
        ],
        correctIndex: 1,
        explanation: "Organizations must constantly refine and improve their ABMS in response to changing risks.",
        clause: "ISO 37001 Clause 10.2"
      },
      {
        id: "q7_5",
        question: "Who must conduct internal audits (Clause 9.2)?",
        options: [
          "Auditors who are objective and impartial (independent of the activity being audited)",
          "The employees whose work is being evaluated",
          "External competitors",
          "Social media influencers"
        ],
        correctIndex: 0,
        explanation: "Internal auditors must be objective and independent of the processes they audit.",
        clause: "ISO 37001 Clause 9.2"
      },
      {
        id: "q7_6",
        question: "What is the difference between a non-conformity and a continuous improvement opportunity?",
        options: [
          "A non-conformity is a failure to meet a requirement; an improvement opportunity is a proactive enhancement to system performance",
          "They are identical terms",
          "Non-conformities are illegal; improvements are optional",
          "There are no non-conformities in ISO 37001"
        ],
        correctIndex: 0,
        explanation: "Non-conformities require corrective action; improvements enhance overall system robustness.",
        clause: "ISO 37001 Clause 10.1 & 10.2"
      },
      {
        id: "q7_7",
        question: "What inputs are typically required for a management review (Clause 9.3)?",
        options: [
          "Status of previous actions, audit results, whistleblower reports, risk assessment updates, and feedback",
          "Only stock market ticker prices",
          "Local weather forecasts",
          "Employee lunch schedules"
        ],
        correctIndex: 0,
        explanation: "Management reviews rely on comprehensive compliance performance data.",
        clause: "ISO 37001 Clause 9.3"
      },
      {
        id: "q7_8",
        question: "What is the ultimate benefit of achieving ISO 37001 certification?",
        options: [
          "Immunity from all future lawsuits",
          "Demonstrating internationally recognized anti-bribery controls, mitigating legal liability, and fostering an ethical culture",
          "Guaranteed government subsidies",
          "Automatic exemption from taxes"
        ],
        correctIndex: 1,
        explanation: "Certification validates robust compliance systems and provides legal and reputational defense.",
        clause: "ISO 37001 Clause 1"
      }
    ],
    badgeReward: {
      id: "badge_certified",
      name: "ISO 37001 Master Practitioner",
      icon: "Award",
      description: "Successfully completed all 7 chapters and earned ISO 37001 certification mastery."
    }
  }
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: "Anti-Bribery Management System (ABMS)",
    definition: "A structured management system designed to help an organization prevent, detect, and address bribery.",
    isoReference: "ISO 37001 Clause 3.1"
  },
  {
    term: "Bribery",
    definition: "Offering, promising, giving, accepting, or soliciting of an undue advantage of any value, directly or indirectly, inducing an improper performance.",
    isoReference: "ISO 37001 Clause 3.2"
  },
  {
    term: "Business Associate",
    definition: "External party with which the organization has, or plans to establish, a business relationship (e.g., agents, contractors, suppliers, consultants).",
    isoReference: "ISO 37001 Clause 3.8"
  },
  {
    term: "Due Diligence",
    definition: "Process of assessing the nature and extent of bribery risk in order to make informed decisions about relationships and transactions.",
    isoReference: "ISO 37001 Clause 3.17 & 8.2"
  },
  {
    term: "Facilitation Payment",
    definition: "A form of non-official payment made to expedite or secure routine governmental actions (illegal under ISO 37001 and most global laws).",
    isoReference: "ISO 37001 Clause 3.23"
  },
  {
    term: "Top Management",
    definition: "Person or group of people who directs and controls an organization at the highest level (e.g., Board of Directors, CEO, Executive Committee).",
    isoReference: "ISO 37001 Clause 3.5"
  },
  {
    term: "Politically Exposed Person (PEP)",
    definition: "An individual who holds a prominent public function, posing higher inherent corruption risk due to potential political influence.",
    isoReference: "ISO 37001 Annex A.4"
  },
  {
    term: "Non-Conformity",
    definition: "Non-fulfillment of a requirement specified in ISO 37001 or organizational anti-bribery policies.",
    isoReference: "ISO 37001 Clause 3.25"
  },
  {
    term: "Corrective Action",
    definition: "Action to eliminate the cause of a detected non-conformity and prevent recurrence.",
    isoReference: "ISO 37001 Clause 3.14"
  },
  {
    term: "Governing Body",
    definition: "Person or group of people with ultimate accountability for the organization's governance (e.g., Board of Directors).",
    isoReference: "ISO 37001 Clause 3.6"
  }
];
