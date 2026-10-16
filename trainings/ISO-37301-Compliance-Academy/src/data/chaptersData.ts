import { Chapter } from '../types';

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: "Chapter 1: The Compliance Awakening",
    subtitle: "Context, Governance & Leadership (ISO 37301 Clauses 4 & 5)",
    isoClauses: "Clause 4 (Context) & Clause 5 (Leadership)",
    description: "Meet Alex, the newly appointed Compliance Officer at Apex Global, and CEO Richard. Master internal/external context, stakeholder expectations, and establish the mandatory 'Tone from the Top'.",
    estimatedMinutes: 12,
    badgeName: "Compliance Vanguard",
    badgeIcon: "ShieldAlert",
    dialogues: [
      {
        id: 'c1-1',
        speaker: 'Alex (Compliance Officer)',
        avatarBg: 'bg-emerald-600',
        avatarIcon: 'UserCheck',
        text: 'Mr. Richard, our new global expansion in Southeast Asia is moving fast, but our regional partner has sent an unusual invoice marked "government liaison facilitation fee".',
        mood: 'serious'
      },
      {
        id: 'c1-2',
        speaker: 'CEO Richard',
        avatarBg: 'bg-blue-600',
        avatarIcon: 'Briefcase',
        text: 'Facilitation fee? Alex, we need those permits yesterday! Can we just pay it and worry about paperwork later?',
        mood: 'warning'
      },
      {
        id: 'c1-3',
        speaker: 'Alex (Compliance Officer)',
        avatarBg: 'bg-emerald-600',
        avatarIcon: 'ShieldAlert',
        text: 'Stop right there, Richard! Under ISO 37301 Clause 5 (Leadership) and Clause 6 (Planning), top management must lead by example. Facilitation payments are bribes in many jurisdictions and violate our Anti-Bribery Policy!',
        mood: 'excited'
      },
      {
        id: 'c1-4',
        speaker: 'CEO Richard',
        avatarBg: 'bg-blue-600',
        avatarIcon: 'CheckCircle2',
        text: 'You are right. I remember our ISO 37301 commitment: integrity over shortcuts. Let us pause the transaction and conduct proper due diligence.',
        mood: 'success'
      },
      {
        id: 'c1-5',
        speaker: 'Alex (Compliance Officer)',
        avatarBg: 'bg-emerald-600',
        avatarIcon: 'UserCheck',
        text: 'Furthermore, Clause 4 requires us to map all external issues and stakeholder expectations before entering any new market.',
        mood: 'normal'
      }
    ],
    scenarios: [
      {
        id: 'sc-1',
        title: 'Defining Organizational Context & Stakeholder Expectations',
        description: 'Apex Global is entering a new high-risk market. According to ISO 37301 Clause 4, what is your first required step?',
        question: 'Which of the following actions best fulfills ISO 37301 Clause 4.1 & 4.2 (Context and Stakeholders)?',
        isoClause: 'ISO 37301 Clause 4',
        choices: [
          {
            id: 'opt-1',
            text: 'Immediately sign the contracts and let local agents handle government relations without oversight.',
            feedback: 'Incorrect! Ignoring external context and third-party risk is a critical CMS failure.',
            isCorrect: false,
            xpBonus: 0
          },
          {
            id: 'opt-2',
            text: 'Analyze internal/external issues, identify relevant stakeholders (regulators, employees, communities), and document compliance obligations.',
            feedback: 'Spot on! Clause 4 requires understanding internal/external context and stakeholder expectations before operating.',
            isCorrect: true,
            xpBonus: 100
          },
          {
            id: 'opt-3',
            text: 'Draft a quick email to the board stating that compliance is optional in overseas emerging markets.',
            feedback: 'Incorrect! Top management commitment and adherence to laws are non-negotiable.',
            isCorrect: false,
            xpBonus: 0
          }
        ]
      },
      {
        id: 'sc-1-b',
        title: 'Establishing Top Management Commitment (Clause 5.1)',
        description: 'The board is questioning why compliance expenses are increasing while profit margins are tight.',
        question: 'How should CEO Richard respond to the board regarding leadership commitment?',
        isoClause: 'ISO 37301 Clause 5.1',
        choices: [
          {
            id: 'b-1',
            text: 'Slash the compliance budget by 80% to maximize short-term quarterly earnings.',
            feedback: 'Failure! Undermining compliance resources demonstrates lack of leadership commitment under Clause 5.',
            isCorrect: false,
            xpBonus: 0
          },
          {
            id: 'b-2',
            text: 'Reaffirm that compliance is a core strategic pillar, allocate adequate resources, and ensure the compliance officer has direct board access.',
            feedback: 'Correct! Top management must actively resource and champion the CMS.',
            isCorrect: true,
            xpBonus: 100
          },
          {
            id: 'b-3',
            text: 'Outsource all compliance liability to junior accountants.',
            feedback: 'Incorrect. Accountability remains with executive leadership.',
            isCorrect: false,
            xpBonus: 0
          }
        ]
      },
      {
        id: 'sc-1-c',
        title: 'Defining the Scope of the Compliance Management System (Clause 4.3)',
        description: 'Apex Global operates in manufacturing, logistics, and digital software. Management wonders if compliance applies equally everywhere.',
        question: 'How should you determine the boundaries and applicability of the CMS scope?',
        isoClause: 'ISO 37301 Clause 4.3',
        choices: [
          {
            id: 'c-1',
            text: 'Apply the CMS only to the legal department and ignore factory floors.',
            feedback: 'Incorrect! CMS scope must cover all relevant operational units and activities.',
            isCorrect: false,
            xpBonus: 0
          },
          {
            id: 'c-2',
            text: 'Determine organizational boundaries, geographical locations, outsourced functions, and product lines to define a comprehensive CMS scope.',
            feedback: 'Correct! Clause 4.3 requires clearly defining boundaries and applicability.',
            isCorrect: true,
            xpBonus: 100
          },
          {
            id: 'c-3',
            text: 'Leave scope definition entirely up to external auditors.',
            feedback: 'Incorrect. The organization must define its own scope.',
            isCorrect: false,
            xpBonus: 0
          }
        ]
      },
      {
        id: 'sc-1-d',
        title: 'Structuring the Compliance Function (Clause 5.3)',
        description: 'A debate arises on whether the Compliance Officer should report directly to the Chief Sales Officer.',
        question: 'What does ISO 37301 require regarding organizational roles, responsibilities, and reporting lines?',
        isoClause: 'ISO 37301 Clause 5.3',
        choices: [
          {
            id: 'd-1',
            text: 'Report to Sales so commercial targets override compliance investigations.',
            feedback: 'Incorrect! This destroys compliance independence and creates a conflict of interest.',
            isCorrect: false,
            xpBonus: 0
          },
          {
            id: 'd-2',
            text: 'Ensure the compliance function has appropriate authority, independence, and direct access to top management/governing body.',
            feedback: 'Spot on! Independence and authority are mandatory under Clause 5.3.',
            isCorrect: true,
            xpBonus: 100
          },
          {
            id: 'd-3',
            text: 'Abolish reporting lines entirely to maintain total chaos.',
            feedback: 'Incorrect!',
            isCorrect: false,
            xpBonus: 0
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1-1',
        question: 'According to ISO 37301 Clause 5, who holds ultimate responsibility for the effectiveness of the Compliance Management System (CMS)?',
        options: [
          'The external ISO auditor',
          'Top management',
          'The internal audit team',
          'HR department'
        ],
        correctIndex: 1,
        explanation: 'ISO 37301 Clause 5.1 explicitly places accountability and leadership commitment on Top Management.',
        isoClause: 'Clause 5.1'
      },
      {
        id: 'q1-2',
        question: 'What is the primary purpose of determining the "Context of the Organization" under Clause 4?',
        options: [
          'To calculate tax exemptions',
          'To understand internal/external issues and stakeholder needs that impact compliance objectives',
          'To design office seating charts',
          'To market products to consumers'
        ],
        correctIndex: 1,
        explanation: 'Clause 4 requires identifying internal and external issues and stakeholder expectations to shape the CMS scope and risk profile.',
        isoClause: 'Clause 4.1 & 4.2'
      },
      {
        id: 'q1-3',
        question: 'True or False: Top management must demonstrate leadership by establishing a Compliance Policy that is communicated throughout the organization.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'True. Clause 5.2 requires top management to establish, maintain, and communicate a clear compliance policy.',
        isoClause: 'Clause 5.2'
      },
      {
        id: 'q1-4',
        question: 'How should the compliance function be structured under ISO 37301 regarding authority and independence?',
        options: [
          'Subordinate to the marketing team with no direct board access',
          'Having appropriate authority, independence, and direct access to governing body if needed',
          'Outsourced completely with zero internal oversight',
          'Rotated among temporary interns weekly'
        ],
        correctIndex: 1,
        explanation: 'ISO 37301 emphasizes that the compliance function must have independence and adequate authority to be effective.',
        isoClause: 'Clause 5.3'
      },
      {
        id: 'q1-5',
        question: 'What does "Tone from the Top" signify in compliance governance?',
        options: [
          'The musical ringtone of executive phones',
          'Visible leadership commitment and ethical behavior modeled by executives',
          'Strict punishment for minor typos in reports',
          'Outsourcing all ethics decisions to external consultants'
        ],
        correctIndex: 1,
        explanation: 'Tone from the Top refers to executives actively demonstrating and championing ethical values and compliance culture.',
        isoClause: 'Clause 5.1'
      },
      {
        id: 'q1-6',
        question: 'Which stakeholder groups are typically analyzed under Clause 4.2 (Needs and Expectations)?',
        options: [
          'Regulators, employees, customers, suppliers, business partners, and local communities',
          'Only internal stockholders owning more than 50% shares',
          'Competitors and political lobbyists',
          'Fictional book characters'
        ],
        correctIndex: 0,
        explanation: 'Clause 4.2 requires identifying relevant interested parties and their requirements.',
        isoClause: 'Clause 4.2'
      },
      {
        id: 'q1-7',
        question: 'What should be the relationship between the Compliance Policy and the organization’s overall strategic direction?',
        options: [
          'They must be completely contradictory',
          'The Compliance Policy must be aligned with the organization’s purpose and strategic direction',
          'Compliance is independent of strategy',
          'Strategy replaces compliance'
        ],
        correctIndex: 1,
        explanation: 'Clause 5.2 requires the compliance policy to align seamlessly with organizational purpose.',
        isoClause: 'Clause 5.2'
      },
      {
        id: 'q1-8',
        question: 'True or False: The governing body (Board of Directors) has oversight responsibilities regarding the compliance management system.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'True. ISO 37301 recognizes the governing body’s role in overseeing compliance performance.',
        isoClause: 'Clause 5.1.2'
      },
      {
        id: 'q1-9',
        question: 'What must be documented regarding the scope of the CMS (Clause 4.3)?',
        options: [
          'The boundaries and applicability of the CMS',
          'Employee birthdates',
          'Office coffee brands',
          'Stock ticker prices'
        ],
        correctIndex: 0,
        explanation: 'Clause 4.3 requires maintaining the scope of the CMS as documented information.',
        isoClause: 'Clause 4.3'
      },
      {
        id: 'q1-10',
        question: 'How does ISO 37301 define "Compliance"?',
        options: [
          'Meeting all obligations that an organization has to mandatory laws and voluntary commitments',
          'Following only what managers suggest verbally',
          'Paying zero taxes',
          'Avoiding all interactions with regulators'
        ],
        correctIndex: 0,
        explanation: 'Compliance is the state of being in accordance with compliance obligations (mandatory and voluntary).',
        isoClause: 'ISO 37301 Definitions'
      },
      {
        id: 'q1-11',
        question: 'What is required when internal or external issues relevant to compliance change?',
        options: [
          'Ignore the changes',
          'Review and update the context analysis and risk profile accordingly',
          'Shut down operations',
          'Destroy all files'
        ],
        correctIndex: 1,
        explanation: 'Organizational context is dynamic and must be continually monitored and updated.',
        isoClause: 'Clause 4.1'
      },
      {
        id: 'q1-12',
        question: 'True or False: Top management must ensure that the compliance policy is available as documented information.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'True. Clause 5.2.b requires the compliance policy to be maintained as documented information.',
        isoClause: 'Clause 5.2'
      },
      {
        id: 'q1-13',
        question: 'What role does "Tone from the Middle" play in leadership?',
        options: [
          'Middle managers must reinforce and model compliance behavior set by top leadership across operational teams',
          'Middle management ignores top leadership',
          'It is irrelevant to ISO 37301',
          'It only applies to IT departments'
        ],
        correctIndex: 0,
        explanation: 'Middle management is crucial for operationalizing leadership commitments and ethical standards.',
        isoClause: 'Clause 5.1'
      },
      {
        id: 'q1-14',
        question: 'What should happen if a conflict arises between commercial pressure and compliance obligations?',
        options: [
          'Commercial pressure always wins',
          'Compliance obligations and integrity must take precedence',
          'Ignore both',
          'Consult a horoscope'
        ],
        correctIndex: 1,
        explanation: 'ISO 37301 prioritizes compliance obligations and ethical integrity over short-term commercial expedience.',
        isoClause: 'Clause 5.1'
      },
      {
        id: 'q1-15',
        question: 'What is the benefit of mapping stakeholder expectations under Clause 4.2?',
        options: [
          'Preventing unexpected regulatory backlash and building stakeholder trust',
          'Finding ways to bypass tax laws',
          'Reducing employee headcount',
          'Increasing office rent'
        ],
        correctIndex: 0,
        explanation: 'Understanding stakeholder expectations allows proactive risk management and strong governance.',
        isoClause: 'Clause 4.2'
      }
    ]
  },
  {
    id: 2,
    title: "Chapter 2: The Risk Radar",
    subtitle: "Planning & Compliance Obligations (ISO 37301 Clause 6)",
    isoClauses: "Clause 6 (Planning & Risk Assessment)",
    description: "Navigate through compliance risk identification, legal registers, risk treatment methodologies, and setting actionable compliance objectives.",
    estimatedMinutes: 12,
    badgeName: "Risk Navigator",
    badgeIcon: "Target",
    dialogues: [
      {
        id: 'c2-1',
        speaker: 'Alex (Compliance Officer)',
        avatarBg: 'bg-emerald-600',
        avatarIcon: 'UserCheck',
        text: 'Team, we are building our Compliance Risk Assessment matrix under Clause 6.1. What are our biggest legal exposure points this quarter?',
        mood: 'normal'
      },
      {
        id: 'c2-2',
        speaker: 'Marcus (Legal Counsel)',
        avatarBg: 'bg-indigo-600',
        avatarIcon: 'Scale',
        text: 'Data privacy regulations (GDPR/CCPA) in Europe and anti-corruption laws in our supply chain. If we fail, fines can reach 4% of global turnover!',
        mood: 'warning'
      },
      {
        id: 'c2-3',
        speaker: 'Alex (Compliance Officer)',
        avatarBg: 'bg-emerald-600',
        avatarIcon: 'ShieldAlert',
        text: 'Precisely. We must map every applicable law into our Compliance Obligations Register and establish mitigation controls.',
        mood: 'excited'
      },
      {
        id: 'c2-4',
        speaker: 'Marcus (Legal Counsel)',
        avatarBg: 'bg-indigo-600',
        avatarIcon: 'Scale',
        text: 'And Clause 6.2 requires us to establish measurable objectives for each risk area so we can track our performance.',
        mood: 'success'
      }
    ],
    scenarios: [
      {
        id: 'sc-2',
        title: 'Managing Compliance Risks & Objectives',
        description: 'Your risk assessment reveals high vulnerability in procurement kickbacks. According to ISO 37301 Clause 6, what is the next mandatory step?',
        question: 'How should Apex Global address identified high compliance risks?',
        isoClause: 'ISO 37301 Clause 6.1 & 6.2',
        choices: [
          {
            id: 'opt-21',
            text: 'Ignore the risks since corruption is standard practice in certain regions.',
            feedback: 'Catastrophic failure! ISO 37301 requires active risk treatment and zero tolerance for illegal acts.',
            isCorrect: false,
            xpBonus: 0
          },
          {
            id: 'opt-22',
            text: 'Plan actions to address risks, integrate them into business processes, and set measurable compliance objectives.',
            feedback: 'Excellent! Clause 6 requires structured risk treatment plans and measurable compliance objectives.',
            isCorrect: true,
            xpBonus: 100
          },
          {
            id: 'opt-23',
            text: 'Purchase insurance and assume that covers all legal penalties without changing operational behavior.',
            feedback: 'Incorrect. Insurance does not replace active compliance risk management and legal controls.',
            isCorrect: false,
            xpBonus: 0
          }
        ]
      },
      {
        id: 'sc-2-b',
        title: 'Maintaining the Compliance Obligations Register (Clause 6.1.3)',
        description: 'A new environmental regulation takes effect next month in your operational region. How do you manage this?',
        question: 'What does Clause 6.1.3 require regarding compliance obligations?',
        isoClause: 'ISO 37301 Clause 6.1.3',
        choices: [
          {
            id: '2b-1',
            text: 'Wait until regulators issue a fine before investigating new laws.',
            feedback: 'Incorrect! Clause 6.1.3 requires identifying, maintaining, and accessing applicable legal and other obligations proactively.',
            isCorrect: false,
            xpBonus: 0
          },
          {
            id: '2b-2',
            text: 'Identify new obligations, update the compliance obligations register, and evaluate how they impact operational processes.',
            feedback: 'Spot on! Proactive monitoring and register updates are mandatory.',
            isCorrect: true,
            xpBonus: 100
          },
          {
            id: '2b-3',
            text: 'Delegate legal monitoring to intern guesswork.',
            feedback: 'Incorrect.',
            isCorrect: false,
            xpBonus: 0
          }
        ]
      },
      {
        id: 'sc-2-c',
        title: 'Planning Actions to Address Risks (Clause 6.1.4)',
        description: 'You have identified 5 major compliance risks in HR recruitment. How do you plan risk treatment?',
        question: 'What must be included when planning actions for compliance risks under Clause 6.1.4?',
        isoClause: 'ISO 37301 Clause 6.1.4',
        choices: [
          {
            id: '2c-1',
            text: 'Integrating actions into CMS processes, evaluating their effectiveness, and assigning ownership.',
            feedback: 'Correct! Risk treatment must be integrated into daily operations and evaluated.',
            isCorrect: true,
            xpBonus: 100
          },
          {
            id: '2c-2',
            text: 'Writing risk notes and locking them in a secret drawer forever.',
            feedback: 'Incorrect!',
            isCorrect: false,
            xpBonus: 0
          }
        ]
      },
      {
        id: 'sc-2-d',
        title: 'Setting Compliance Objectives (Clause 6.2)',
        description: 'Management wants to set compliance objectives for the upcoming fiscal year.',
        question: 'Which objective best satisfies ISO 37301 Clause 6.2?',
        isoClause: 'ISO 37301 Clause 6.2',
        choices: [
          {
            id: '2d-1',
            text: '"Be generally ethical and hope for the best."',
            feedback: 'Too vague! Objectives must be measurable where practicable and monitored.',
            isCorrect: false,
            xpBonus: 0
          },
          {
            id: '2d-2',
            text: '"Achieve 100% completion of anti-corruption training for high-risk personnel by Q3, with zero overdue vendor due diligence files."',
            feedback: 'Excellent! Specific, measurable, and time-bound compliance objectives.',
            isCorrect: true,
            xpBonus: 100
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q2-1',
        question: 'What does ISO 37301 Clause 6.1 require organizations to do regarding compliance risks?',
        options: [
          'Hide them from the board',
          'Identify, assess, and prioritize compliance risks to determine appropriate treatment',
          'Only focus on financial profits',
          'Review them once every 10 years'
        ],
        correctIndex: 1,
        explanation: 'Clause 6.1 mandates systematic risk assessment to identify and mitigate compliance risks.',
        isoClause: 'Clause 6.1'
      },
      {
        id: 'q2-2',
        question: 'What is a "Compliance Obligations Register"?',
        options: [
          'A list of employee lunch preferences',
          'A centralized record of all applicable laws, regulations, industry standards, and commitments',
          'A register of office stationary inventory',
          'A list of competitor employee salaries'
        ],
        correctIndex: 1,
        explanation: 'Organizations must maintain a comprehensive register of all legal and other compliance obligations they must adhere to.',
        isoClause: 'Clause 6.1.3'
      },
      {
        id: 'q2-3',
        question: 'When setting compliance objectives under Clause 6.2, how should they be defined?',
        options: [
          'Vague and impossible to measure so nobody fails',
          'Measurable (if practicable), consistent with compliance policy, and updated as needed',
          'Kept secret from department heads',
          'Focused strictly on sales revenue quotas'
        ],
        correctIndex: 1,
        explanation: 'Compliance objectives must be measurable, monitored, communicated, and aligned with the compliance policy.',
        isoClause: 'Clause 6.2'
      },
      {
        id: 'q2-4',
        question: 'How often should compliance risk assessments be reviewed?',
        options: [
          'Only when the company faces bankruptcy',
          'Periodically and whenever significant operational or regulatory changes occur',
          'Never after the initial setup',
          'Every Sunday at midnight'
        ],
        correctIndex: 1,
        explanation: 'Risk assessments are dynamic and must be updated regularly in response to internal and external changes.',
        isoClause: 'Clause 6.1.1'
      },
      {
        id: 'q2-5',
        question: 'True or False: Planning actions to address compliance risks must include how those actions will be integrated into existing business processes.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'True. Clause 6.1.4 requires integrating risk treatment plans directly into daily operational workflows.',
        isoClause: 'Clause 6.1.4'
      },
      {
        id: 'q2-6',
        question: 'What is the difference between "mandatory compliance obligations" and "voluntary compliance commitments"?',
        options: [
          'Mandatory are laws/regulations; voluntary are industry codes or ethical standards the organization adopts',
          'There is no difference',
          'Voluntary obligations carry prison sentences',
          'Mandatory obligations are optional'
        ],
        correctIndex: 0,
        explanation: 'ISO 37301 recognizes both statutory laws and voluntary codes of practice as compliance obligations.',
        isoClause: 'Clause 3 & 6.1.3'
      },
      {
        id: 'q2-7',
        question: 'How should risk severity and likelihood be evaluated during compliance risk assessment?',
        options: [
          'By coin flipping',
          'Using a structured methodology assessing likelihood of occurrence and potential impact/consequences',
          'Asking random customers',
          'Ignoring past violation history'
        ],
        correctIndex: 1,
        explanation: 'Systematic risk evaluation requires assessing both likelihood and impact to prioritize treatment.',
        isoClause: 'Clause 6.1.2'
      },
      {
        id: 'q2-8',
        question: 'True or False: Compliance risk assessment should consider the behaviors of third parties and business associates.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'True. Third-party risks are often primary vectors for corruption and regulatory breach.',
        isoClause: 'Clause 6.1.2'
      },
      {
        id: 'q2-9',
        question: 'What happens to compliance objectives when organizational changes occur?',
        options: [
          'They remain frozen forever',
          'They should be reviewed and updated as necessary to reflect new operational realities',
          'They are automatically deleted',
          'They become illegal'
        ],
        correctIndex: 1,
        explanation: 'Clause 6.2 requires objectives to be updated when circumstances change.',
        isoClause: 'Clause 6.2'
      },
      {
        id: 'q2-10',
        question: 'What is the primary output of compliance risk planning under Clause 6.1?',
        options: [
          'Action plans detailing how to treat risks, who is responsible, timelines, and required resources',
          'A blank spreadsheet',
          'An invoice for legal fees',
          'A marketing brochure'
        ],
        correctIndex: 0,
        explanation: 'Risk treatment planning requires assigning clear ownership, actions, and resource allocation.',
        isoClause: 'Clause 6.1.4'
      },
      {
        id: 'q2-11',
        question: 'Why is retaining documented information of risk assessments required?',
        options: [
          'To prove to auditors and regulators that a systematic risk assessment process was executed',
          'To waste paper',
          'To start a campfire',
          'It is not required'
        ],
        correctIndex: 0,
        explanation: 'Documented information of risk assessments provides evidentiary proof of due diligence.',
        isoClause: 'Clause 6.1.1'
      },
      {
        id: 'q2-12',
        question: 'True or False: Compliance risks include both risks of breaching obligations and opportunities to improve compliance performance.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'True. Clause 6.1 addresses both risks and opportunities.',
        isoClause: 'Clause 6.1'
      },
      {
        id: 'q2-13',
        question: 'How do compliance objectives relate to the compliance policy?',
        options: [
          'Objectives must be consistent with the compliance policy',
          'They have zero relationship',
          'Objectives replace the policy',
          'Policy is optional if objectives exist'
        ],
        correctIndex: 0,
        explanation: 'Clause 6.2 explicitly requires objectives to be consistent with the compliance policy.',
        isoClause: 'Clause 6.2'
      },
      {
        id: 'q2-14',
        question: 'What is a key consideration when determining legal obligations for multinational operations?',
        options: [
          'Only local laws of headquarters apply',
          'Laws and regulations of every jurisdiction where the organization operates must be identified and satisfied',
          'No laws apply in international waters',
          'Follow employee personal opinions'
        ],
        correctIndex: 1,
        explanation: 'Multinational entities must obey local laws in all jurisdictions of operation.',
        isoClause: 'Clause 6.1.3'
      },
      {
        id: 'q2-15',
        question: 'What role does risk appetite play in compliance planning?',
        options: [
          'ISO 37301 promotes a zero-tolerance approach to illegal acts and compliance breaches, guiding risk appetite boundaries',
          'Organizations can have an unlimited appetite for bribery',
          'Risk appetite is irrelevant',
          'It applies only to stock trading'
        ],
        correctIndex: 0,
        explanation: 'Compliance management systems typically maintain strict boundaries regarding compliance obligations.',
        isoClause: 'Clause 6.1'
      }
    ]
  },
  {
    id: 3,
    title: "Chapter 3: The Support Engine & Speak-Up Culture",
    subtitle: "Support, Awareness & Whistleblowing (ISO 37301 Clause 7)",
    isoClauses: "Clause 7 (Resources, Competence & Raising Concerns)",
    description: "Build awareness training programs, manage documented information, and handle confidential whistleblowing reports with zero retaliation protection.",
    estimatedMinutes: 12,
    badgeName: "Speak-Up Champion",
    badgeIcon: "MessageSquare",
    dialogues: [
      {
        id: 'c3-1',
        speaker: 'Wendy (Whistleblower Caller)',
        avatarBg: 'bg-amber-600',
        avatarIcon: 'PhoneCall',
        text: 'Hello, is this the anonymous ethics hotline? Our regional warehouse manager is forcing staff to falsify safety inspection logs, and I am terrified of losing my job if I speak up.',
        mood: 'warning'
      },
      {
        id: 'c3-2',
        speaker: 'Alex (Compliance Officer)',
        avatarBg: 'bg-emerald-600',
        avatarIcon: 'ShieldAlert',
        text: 'Thank you for calling, Wendy. Your identity is strictly protected. Under ISO 37301 Clause 7.3 and 8.5, we enforce a strict zero-retaliation policy. We will investigate this immediately.',
        mood: 'success'
      },
      {
        id: 'c3-3',
        speaker: 'Wendy (Whistleblower Caller)',
        avatarBg: 'bg-amber-600',
        avatarIcon: 'PhoneCall',
        text: 'That gives me immense relief. Knowing our training and speak-up channels are backed by ISO 37301 standards makes me trust the process.',
        mood: 'excited'
      }
    ],
    scenarios: [
      {
        id: 'sc-3',
        title: 'Handling a Whistleblower Report',
        description: 'An anonymous report lands on your desk alleging financial fraud by a top-performing VP. What is the correct ISO 37301 approach?',
        question: 'How should you process the whistleblower report?',
        isoClause: 'ISO 37301 Clause 7.2 & 8.5',
        choices: [
          {
            id: 'opt-31',
            text: 'Ignore the report because the VP brings in millions in revenue.',
            feedback: 'Severe violation! Ignoring reports destroys speak-up culture and breaches ISO standards.',
            isCorrect: false,
            xpBonus: 0
          },
          {
            id: 'opt-32',
            text: 'Initiate a fair, objective, and confidential investigation while ensuring absolute protection against retaliation for the reporter.',
            feedback: 'Spot on! ISO 37301 requires safe reporting channels, confidentiality, and zero retaliation.',
            isCorrect: true,
            xpBonus: 100
          },
          {
            id: 'opt-33',
            text: 'Publicly announce the whistleblower’s name in the company newsletter to encourage transparency.',
            feedback: 'Reckless! Public exposure violates whistleblower confidentiality and invites illegal retaliation.',
            isCorrect: false,
            xpBonus: 0
          }
        ]
      },
      {
        id: 'sc-3-b',
        title: 'Ensuring Competence and Training (Clause 7.2 & 7.3)',
        description: 'New employees are joining Apex Global across 12 countries. How do you ensure compliance awareness?',
        question: 'What does ISO 37301 Clause 7.2 & 7.3 require regarding competence and awareness?',
        isoClause: 'ISO 37301 Clause 7.2 & 7.3',
        choices: [
          {
            id: '3b-1',
            text: 'Assume staff already know all laws and skip training entirely.',
            feedback: 'Incorrect! Competence and awareness must be actively ensured and documented.',
            isCorrect: false,
            xpBonus: 0
          },
          {
            id: '3b-2',
            text: 'Provide role-appropriate compliance training, verify competence, and ensure staff understand policies and reporting channels.',
            feedback: 'Correct! Comprehensive training and awareness are mandatory under Clause 7.',
            isCorrect: true,
            xpBonus: 100
          },
          {
            id: '3b-3',
            text: 'Hand out comic books without testing understanding.',
            feedback: 'Incorrect.',
            isCorrect: false,
            xpBonus: 0
          }
        ]
      },
      {
        id: 'sc-3-c',
        title: 'Managing Documented Information (Clause 7.5)',
        description: 'Compliance policies are currently scattered across random sticky notes and personal laptop folders.',
        question: 'How should documented information be managed under Clause 7.5?',
        isoClause: 'ISO 37301 Clause 7.5',
        choices: [
          {
            id: '3c-1',
            text: 'Keep files scattered and unversioned.',
            feedback: 'Incorrect! Clause 7.5 requires control of creation, update, approval, and secure retention.',
            isCorrect: false,
            xpBonus: 0
          },
          {
            id: '3c-2',
            text: 'Establish version-controlled repositories with secure access, review cycles, and backup procedures.',
            feedback: 'Spot on! Documented information control ensures integrity and availability.',
            isCorrect: true,
            xpBonus: 100
          }
        ]
      },
      {
        id: 'sc-3-d',
        title: 'Effective Communication (Clause 7.4)',
        description: 'You need to communicate a vital update to the Anti-Bribery policy to all global personnel.',
        question: 'What is required for internal and external communication under Clause 7.4?',
        isoClause: 'ISO 37301 Clause 7.4',
        choices: [
          {
            id: '3d-1',
            text: 'Determine what, when, with whom, and how to communicate compliance matters clearly.',
            feedback: 'Correct! Structured communication ensures message clarity across all stakeholder groups.',
            isCorrect: true,
            xpBonus: 100
          },
          {
            id: '3d-2',
            text: 'Whisper updates in the elevator.',
            feedback: 'Incorrect!',
            isCorrect: false,
            xpBonus: 0
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q3-1',
        question: 'What does ISO 37301 Clause 7.2 require regarding competence?',
        options: [
          'Employees need no training if they have university degrees',
          'Ensure that persons doing work under its control are competent on the basis of appropriate education, training, or experience',
          'Only board members need compliance training',
          'Training is entirely optional'
        ],
        correctIndex: 1,
        explanation: 'Clause 7.2 requires ensuring personnel have the necessary competence and training for compliance duties.',
        isoClause: 'Clause 7.2'
      },
      {
        id: 'q3-2',
        question: 'Why is a confidential "Speak-Up" (whistleblowing) channel vital under ISO 37301?',
        options: [
          'To generate spam emails',
          'To enable safe reporting of suspected violations without fear of retaliation',
          'To spy on employee personal lives',
          'To fulfill insurance requirements only'
        ],
        correctIndex: 1,
        explanation: 'Clause 7.3 and operational controls require safe, confidential reporting mechanisms without fear of retaliation.',
        isoClause: 'Clause 7.3 & 8.5'
      },
      {
        id: 'q3-3',
        question: 'What is required for "Documented Information" under ISO 37301 Clause 7.5?',
        options: [
          'Keeping handwritten notes on cocktail napkins',
          'Creating, updating, and controlling required documents with proper version control and security',
          'Deleting all emails after 24 hours',
          'Publishing all corporate secrets on public social media'
        ],
        correctIndex: 1,
        explanation: 'Clause 7.5 governs the control of documented information ensuring availability, integrity, and confidentiality.',
        isoClause: 'Clause 7.5'
      },
      {
        id: 'q3-4',
        question: 'True or False: Employees should be aware of the compliance policy, consequences of non-compliance, and how to report concerns.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'True. Awareness under Clause 7.3 ensures every employee understands compliance expectations and reporting channels.',
        isoClause: 'Clause 7.3'
      },
      {
        id: 'q3-5',
        question: 'What should happen if an employee experiences retaliation after reporting a compliance breach?',
        options: [
          'Ignore it',
          'Treat retaliation as a severe disciplinary offense with immediate investigation and corrective action',
          'Promote the retaliating manager',
          'Fire both employees'
        ],
        correctIndex: 1,
        explanation: 'Protection against retaliation is a core pillar of ISO 37301; retaliation must be met with swift disciplinary action.',
        isoClause: 'Clause 8.5'
      },
      {
        id: 'q3-6',
        question: 'What resources must be provided for the CMS under Clause 7.1?',
        options: [
          'Adequate financial, human, technological, and infrastructural resources necessary for establishing, maintaining, and improving the CMS',
          'Zero budget',
          'Old computers only',
          'Coffee machine rentals'
        ],
        correctIndex: 0,
        explanation: 'Clause 7.1 requires top management to determine and provide necessary resources.',
        isoClause: 'Clause 7.1'
      },
      {
        id: 'q3-7',
        question: 'How should anonymous reporting be handled by whistleblowing channels?',
        options: [
          'Allowed and investigated with the same rigor as named reports where feasible',
          'Immediately deleted as spam',
          'Ignored',
          'Punished'
        ],
        correctIndex: 0,
        explanation: 'ISO 37301 supports anonymous reporting to encourage speaking up without fear.',
        isoClause: 'Clause 7.3'
      },
      {
        id: 'q3-8',
        question: 'True or False: Training records must be retained as documented information.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'True. Proof of employee training is mandatory evidence during audits.',
        isoClause: 'Clause 7.2 & 7.5'
      },
      {
        id: 'q3-9',
        question: 'What is the role of internal communication under Clause 7.4?',
        options: [
          'Ensuring compliance policies, objectives, and updates are communicated effectively across all levels',
          'Broadcasting gossip',
          'Playing music',
          'Sending encrypted spam'
        ],
        correctIndex: 0,
        explanation: 'Effective internal communication ensures alignment and awareness throughout the organization.',
        isoClause: 'Clause 7.4'
      },
      {
        id: 'q3-10',
        question: 'What should whistleblowing policies guarantee to reporters?',
        options: [
          'Confidentiality, protection against retaliation, and accessible reporting channels',
          'Cash lottery tickets',
          'Public fame',
          'Promotion to CEO'
        ],
        correctIndex: 0,
        explanation: 'Core protections include confidentiality and zero tolerance for retaliation.',
        isoClause: 'Clause 7.3 & 8.5'
      },
      {
        id: 'q3-11',
        question: 'True or False: Contractors and external personnel working on behalf of the organization must also receive compliance awareness.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'True. Persons doing work under the organization’s control must be competent and aware.',
        isoClause: 'Clause 7.2 & 7.3'
      },
      {
        id: 'q3-12',
        question: 'What does "Control of Documented Information" (Clause 7.5.3) involve?',
        options: [
          'Ensuring documents are available, protected against loss of integrity, properly stored, and retained',
          'Locking them in a vault with no key',
          'Shredding everything on arrival',
          'Posting passwords on walls'
        ],
        correctIndex: 0,
        explanation: 'Control ensures integrity, legibility, and authorized access.',
        isoClause: 'Clause 7.5.3'
      },
      {
        id: 'q3-13',
        question: 'Why is evaluating training effectiveness important?',
        options: [
          'To ensure employees actually understood the compliance principles rather than just clicking through slides',
          'To test typing speeds',
          'To calculate internet bandwidth',
          'It is unnecessary'
        ],
        correctIndex: 0,
        explanation: 'Evaluating training ensures practical competence and comprehension.',
        isoClause: 'Clause 7.2'
      },
      {
        id: 'q3-14',
        question: 'What should happen if an investigation reveals that a whistleblower report was malicious and fabricated?',
        options: [
          'Address it according to policy while maintaining protection for genuine reporters',
          'Abolish the whistleblowing hotline',
          'Ignore all future reports',
          'Fire all employees'
        ],
        correctIndex: 0,
        explanation: 'Malicious false reporting damages trust and can be addressed under disciplinary policies, provided genuine whistleblowers remain protected.',
        isoClause: 'Clause 8.5'
      },
      {
        id: 'q3-15',
        question: 'True or False: Documented information can be in any format or medium (digital, paper, audio).',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'True. ISO standards accept digital and paper records provided they are controlled.',
        isoClause: 'Clause 3 & 7.5'
      }
    ]
  },
  {
    id: 4,
    title: "Chapter 4: Operational Integrity & Third-Party Due Diligence",
    subtitle: "Operation & Controls (ISO 37301 Clause 8)",
    isoClauses: "Clause 8 (Operational Planning, Due Diligence & Controls)",
    description: "Manage high-risk third-party vendors, evaluate luxury gift offers, manage conflicts of interest, and implement robust operational compliance controls.",
    estimatedMinutes: 12,
    badgeName: "Integrity Gatekeeper",
    badgeIcon: "Lock",
    dialogues: [
      {
        id: 'c4-1',
        speaker: 'Vendor Victor',
        avatarBg: 'bg-purple-600',
        avatarIcon: 'Briefcase',
        text: 'Alex! I sent your procurement director an all-expenses-paid weekend trip to the Maldives as a token of appreciation for renewing our logistics contract.',
        mood: 'excited'
      },
      {
        id: 'c4-2',
        speaker: 'Alex (Compliance Officer)',
        avatarBg: 'bg-emerald-600',
        avatarIcon: 'ShieldAlert',
        text: 'Stop right there, Victor. Under our Anti-Bribery Policy and ISO 37301 Clause 8, extravagant gifts and trips are prohibited conflicts of interest. We must politely return it and log the attempt.',
        mood: 'serious'
      },
      {
        id: 'c4-3',
        speaker: 'Vendor Victor',
        avatarBg: 'bg-purple-600',
        avatarIcon: 'Briefcase',
        text: 'Understood. We will respect your operational controls and gift registry thresholds from now on.',
        mood: 'success'
      }
    ],
    scenarios: [
      {
        id: 'sc-4',
        title: 'Evaluating High-Risk Third-Party Vendors',
        description: 'You are vetting a new overseas distributor with murky ownership links to a foreign minister. What does ISO 37301 Clause 8.3 require?',
        question: 'How should you proceed with this distributor?',
        isoClause: 'ISO 37301 Clause 8.3',
        choices: [
          {
            id: 'opt-41',
            text: 'Sign immediately to beat competitors to the market.',
            feedback: 'Dangerous mistake! Failing to conduct third-party due diligence invites massive corruption liability.',
            isCorrect: false,
            xpBonus: 0
          },
          {
            id: 'opt-42',
            text: 'Perform risk-based due diligence, verify beneficial ownership, include anti-corruption contract clauses, and monitor transactions.',
            feedback: 'Spot on! Clause 8.3 requires rigorous risk-based due diligence on business associates and vendors.',
            isCorrect: true,
            xpBonus: 100
          },
          {
            id: 'opt-43',
            text: 'Ask the vendor to pay in cash via cryptocurrency to keep records private.',
            feedback: 'Illegal! Untraceable cash or crypto payments violate financial controls and AML laws.',
            isCorrect: false,
            xpBonus: 0
          }
        ]
      },
      {
        id: 'sc-4-b',
        title: 'Managing Conflict of Interest (Clause 8.1)',
        description: 'A hiring manager wants to award a lucrative catering contract to their cousin’s startup without bidding.',
        question: 'How should this conflict of interest be managed under ISO 37301 Clause 8?',
        isoClause: 'ISO 37301 Clause 8.1',
        choices: [
          {
            id: '4b-1',
            text: 'Approve the contract secretly to help family.',
            feedback: 'Violation! Unmanaged conflicts of interest breach operational controls and integrity policies.',
            isCorrect: false,
            xpBonus: 0
          },
          {
            id: '4b-2',
            text: 'Disclose the conflict immediately, recuse the manager from the decision, and subject the contract to competitive bidding.',
            feedback: 'Correct! Transparent disclosure and recusal resolve conflicts of interest.',
            isCorrect: true,
            xpBonus: 100
          }
        ]
      },
      {
        id: 'sc-4-c',
        title: 'Financial & Commercial Controls (Clause 8.1)',
        description: 'An invoice for consulting services lacks supporting work deliverables and is billed to a vague account.',
        question: 'What operational control should be applied here?',
        isoClause: 'ISO 37301 Clause 8.1',
        choices: [
          {
            id: '4c-1',
            text: 'Pay immediately without verification.',
            feedback: 'Incorrect! Lack of supporting documentation is a classic indicator of slush funds or bribery.',
            isCorrect: false,
            xpBonus: 0
          },
          {
            id: '4c-2',
            text: 'Halt payment, require dual authorization, verify authentic deliverables, and review against anti-fraud controls.',
            feedback: 'Spot on! Financial controls require verifiable documentation and dual sign-offs.',
            isCorrect: true,
            xpBonus: 100
          }
        ]
      },
      {
        id: 'sc-4-d',
        title: 'Outsourced Processes and Supply Chain Controls (Clause 8.4)',
        description: 'Apex Global outsources customer data processing to a third-party cloud vendor in another country.',
        question: 'What does Clause 8.4 require regarding outsourced processes?',
        isoClause: 'ISO 37301 Clause 8.4',
        choices: [
          {
            id: '4d-1',
            text: 'Control and monitor outsourced processes within the CMS framework to ensure compliance standards are met.',
            feedback: 'Correct! Outsourced functions remain under compliance oversight.',
            isCorrect: true,
            xpBonus: 100
          },
          {
            id: '4d-2',
            text: 'Assume vendors have zero compliance obligations.',
            feedback: 'Incorrect!',
            isCorrect: false,
            xpBonus: 0
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q4-1',
        question: 'What is the primary objective of third-party compliance due diligence under ISO 37301 Clause 8.3?',
        options: [
          'To find the cheapest supplier regardless of ethics',
          'To assess the integrity and corruption risks associated with business associates and intermediaries',
          'To collect their company logo for marketing',
          'To share internal passwords'
        ],
        correctIndex: 1,
        explanation: 'Third-party due diligence ensures organizations do not partner with corrupt entities or inherit legal liabilities.',
        isoClause: 'Clause 8.3'
      },
      {
        id: 'q4-2',
        question: 'How should financial and commercial controls be designed under Clause 8?',
        options: [
          'Requiring dual authorization for high-value transactions and clear gift/entertainment thresholds',
          'Allowing any employee to approve unlimited cash transfers',
          'Eliminating all accounting receipts',
          'Leaving expense approvals to chance'
        ],
        correctIndex: 0,
        explanation: 'Robust operational controls include dual-signature approvals, gift registers, and strict financial oversight.',
        isoClause: 'Clause 8.1 & 8.2'
      },
      {
        id: 'q4-3',
        question: 'True or False: Outsourced processes and functions are exempt from the organization’s CMS requirements.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'False. Clause 8.4 requires outsourced processes to be controlled and monitored within the CMS framework.',
        isoClause: 'Clause 8.4'
      },
      {
        id: 'q4-4',
        question: 'What should be done when a gift or hospitality offer exceeds permitted company policy limits?',
        options: [
          'Accept it secretly',
          'Politely decline or return it according to the gift policy and log it in the gift register',
          'Sell it on online auction sites',
          'Eat it immediately'
        ],
        correctIndex: 1,
        explanation: 'Gifts exceeding policy thresholds must be declined and recorded to prevent perceived or actual bribery.',
        isoClause: 'Clause 8.1'
      },
      {
        id: 'q4-5',
        question: 'Why are contractual anti-corruption clauses important with business partners?',
        options: [
          'They look good on stationery',
          'They establish legal rights to audit, terminate contracts for breach, and enforce compliance standards',
          'They reduce shipping costs',
          'They are legally meaningless'
        ],
        correctIndex: 1,
        explanation: 'Contractual clauses give the organization teeth to audit and terminate relationships if partners engage in unethical conduct.',
        isoClause: 'Clause 8.3'
      },
      {
        id: 'q4-6',
        question: 'What is a "risk-based approach" to third-party due diligence?',
        options: [
          'Treating all vendors with identical minimal checks',
          'Applying deeper scrutiny and background checks to high-risk vendors (e.g., government liaisons, agents in high-corruption index countries)',
          'Checking vendor Twitter follower counts',
          'Doing zero checks'
        ],
        correctIndex: 1,
        explanation: 'Risk-based due diligence allocates compliance resources proportional to risk exposure.',
        isoClause: 'Clause 8.3'
      },
      {
        id: 'q4-7',
        question: 'True or False: Facilitation payments (small bribes to expedite routine government actions) are permitted under ISO 37301 if common locally.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'False. Facilitation payments are classified as bribes under international anti-corruption laws and ISO 37301.',
        isoClause: 'Clause 8.1 & Anti-Bribery policy'
      },
      {
        id: 'q4-8',
        question: 'What should be included in a Gift, Hospitality, and Entertainment (GHE) register?',
        options: [
          'Date, giver, receiver, description, estimated value, and approval status',
          'Employee home addresses',
          'Secret passwords',
          'Stock market tips'
        ],
        correctIndex: 0,
        explanation: 'GHE registers require full transparency of offered and received hospitality.',
        isoClause: 'Clause 8.1'
      },
      {
        id: 'q4-9',
        question: 'How should charitable donations and sponsorships be controlled operationally?',
        options: [
          'Issued without review to anyone asking',
          'Vetted to ensure they are not disguised channels for political or corrupt influence',
          'Kept entirely secret',
          'Handled via cash envelopes'
        ],
        correctIndex: 1,
        explanation: 'Charitable donations and sponsorships can be abused as bribery vehicles and require rigorous due diligence.',
        isoClause: 'Clause 8.1'
      },
      {
        id: 'q4-10',
        question: 'What is the purpose of operational planning and control under Clause 8.1?',
        options: [
          'To ensure compliance processes are executed consistently and risks are mitigated in daily operations',
          'To slow down business growth',
          'To create bureaucracy',
          'To eliminate all profits'
        ],
        correctIndex: 0,
        explanation: 'Operational planning embeds controls into daily business processes.',
        isoClause: 'Clause 8.1'
      },
      {
        id: 'q4-11',
        question: 'True or False: Mergers and acquisitions (M&A) due diligence should include compliance and integrity reviews of the target company.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'True. Acquiring a company with unaddressed corruption liabilities inherits legal liability.',
        isoClause: 'Clause 8.3'
      },
      {
        id: 'q4-12',
        question: 'What action should be taken if a third-party intermediary refuses to sign anti-corruption contractual clauses?',
        options: [
          'Proceed with business anyway',
          'Terminate or refuse the business relationship',
          'Bribe them to sign',
          'Ignore the contract'
        ],
        correctIndex: 1,
        explanation: 'Refusal to agree to anti-corruption terms is a glaring red flag requiring immediate contract termination.',
        isoClause: 'Clause 8.3'
      },
      {
        id: 'q4-13',
        question: 'How do financial controls prevent bribery and corruption?',
        options: [
          'By requiring transparent invoicing, segregating duties, restricting cash transactions, and enforcing dual sign-offs',
          'By hiding bank statements',
          'By allowing single-person cash transfers',
          'By destroying receipts'
        ],
        correctIndex: 0,
        explanation: 'Financial controls eliminate slush funds and unmonitored payments.',
        isoClause: 'Clause 8.1'
      },
      {
        id: 'q4-14',
        question: 'True or False: Employees must disclose potential conflicts of interest promptly.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'True. Prompt disclosure allows proper management and recusal where necessary.',
        isoClause: 'Clause 8.1'
      },
      {
        id: 'q4-15',
        question: 'What is the role of monitoring ongoing business relationships under Clause 8.3?',
        options: [
          'To ensure third parties continue to adhere to compliance standards throughout the contract lifecycle',
          'To spy on their personal lives',
          'To renegotiate lower prices every day',
          'It is unnecessary after signing'
        ],
        correctIndex: 0,
        explanation: 'Due diligence is an ongoing lifecycle obligation, not a one-time onboarding check.',
        isoClause: 'Clause 8.3'
      }
    ]
  },
  {
    id: 5,
    title: "Chapter 5: The Audit Gauntlet & Continual Improvement",
    subtitle: "Performance Evaluation & Improvement (ISO 37301 Clauses 9 & 10)",
    isoClauses: "Clause 9 (Evaluation) & Clause 10 (Improvement)",
    description: "Face Auditor Clara in the final ISO 37301 certification audit, analyze non-conformities, implement root-cause corrective actions, and achieve continual improvement.",
    estimatedMinutes: 12,
    badgeName: "Certified CMS Master",
    badgeIcon: "Award",
    dialogues: [
      {
        id: 'c5-1',
        speaker: 'Auditor Clara',
        avatarBg: 'bg-rose-600',
        avatarIcon: 'FileSearch',
        text: 'Good morning, Alex. I am Auditor Clara. Today I will review your entire Compliance Management System for ISO 37301 certification. Show me your internal audit records and management review minutes.',
        mood: 'serious'
      },
      {
        id: 'c5-2',
        speaker: 'Alex (Compliance Officer)',
        avatarBg: 'bg-emerald-600',
        avatarIcon: 'CheckCircle2',
        text: 'Welcome, Clara! Here is our Clause 9 internal audit report, root-cause corrective action logs from last quarter, and CEO-led management review sign-offs.',
        mood: 'success'
      },
      {
        id: 'c5-3',
        speaker: 'Auditor Clara',
        avatarBg: 'bg-rose-600',
        avatarIcon: 'Award',
        text: 'Impressed! Your evidence is pristine, root-cause analysis is thorough, and continual improvement is evident. Apex Global is ISO 37301 Certified!',
        mood: 'excited'
      },
      {
        id: 'c5-4',
        speaker: 'CEO Richard',
        avatarBg: 'bg-blue-600',
        avatarIcon: 'Briefcase',
        text: 'Thank you, Clara! This certification proves our institutional commitment to integrity, and Clause 10 ensures we will continually improve every single day.',
        mood: 'success'
      }
    ],
    scenarios: [
      {
        id: 'sc-5',
        title: 'Handling a Non-Conformity During Audit',
        description: 'Auditor Clara discovers that training records for three newly hired warehouse supervisors are missing. What does ISO 37301 Clause 10 require?',
        question: 'How should you respond to this audit finding?',
        isoClause: 'ISO 37301 Clause 9.2 & 10.1',
        choices: [
          {
            id: 'opt-51',
            text: 'Argue with the auditor and claim training logs are a waste of time.',
            feedback: 'Failure! Arguing without corrective action leads to failed certification audits.',
            isCorrect: false,
            xpBonus: 0
          },
          {
            id: 'opt-52',
            text: 'Acknowledge the finding, correct the record gap immediately, investigate the root cause, and implement corrective action.',
            feedback: 'Flawless! Clause 10 requires prompt correction, root-cause analysis, and preventive corrective action.',
            isCorrect: true,
            xpBonus: 100
          },
          {
            id: 'opt-53',
            text: 'Forgive the supervisors and delete the audit trail.',
            feedback: 'Fraudulent! Falsifying or destroying audit records is a severe ethical and legal violation.',
            isCorrect: false,
            xpBonus: 0
          }
        ]
      },
      {
        id: 'sc-5-b',
        title: 'Conducting Management Review (Clause 9.3)',
        description: 'Top management is preparing for the annual CMS Management Review meeting required by Clause 9.3.',
        question: 'What inputs must be reviewed during Top Management Review under Clause 9.3?',
        isoClause: 'ISO 37301 Clause 9.3',
        choices: [
          {
            id: '5b-1',
            text: 'Status of previous actions, changes in internal/external issues, compliance performance, audit results, and effectiveness of controls.',
            feedback: 'Spot on! Clause 9.3 outlines mandatory review inputs and outputs.',
            isCorrect: true,
            xpBonus: 100
          },
          {
            id: '5b-2',
            text: 'Only cafeteria menu prices and weekend weather forecasts.',
            feedback: 'Incorrect!',
            isCorrect: false,
            xpBonus: 0
          }
        ]
      },
      {
        id: 'sc-5-c',
        title: 'Root-Cause Corrective Action (Clause 10.1)',
        description: 'A bribery risk control failed in a regional branch. Fixing the symptom is easy, but what does Clause 10.1 demand?',
        question: 'What is the correct corrective action process under Clause 10.1?',
        isoClause: 'ISO 37301 Clause 10.1',
        choices: [
          {
            id: '5c-1',
            text: 'Take action to control and correct it, evaluate root causes to prevent recurrence, and review effectiveness.',
            feedback: 'Correct! Root-cause analysis and preventive action are mandatory.',
            isCorrect: true,
            xpBonus: 100
          },
          {
            id: '5c-2',
            text: 'Fire the local employee and change nothing in the system.',
            feedback: 'Incorrect! Blaming individuals without fixing systemic root causes leads to repeat failures.',
            isCorrect: false,
            xpBonus: 0
          }
        ]
      },
      {
        id: 'sc-5-d',
        title: 'Continual Improvement (Clause 10.2)',
        description: 'Apex Global has achieved certification. Should the compliance team now disband and rest?',
        question: 'What does ISO 37301 Clause 10.2 require regarding continual improvement?',
        isoClause: 'ISO 37301 Clause 10.2',
        choices: [
          {
            id: '5d-1',
            text: 'Continually improve the suitability, adequacy, and effectiveness of the CMS.',
            feedback: 'Spot on! Continual improvement is an ongoing obligation.',
            isCorrect: true,
            xpBonus: 100
          },
          {
            id: '5d-2',
            text: 'Stop all compliance activities forever.',
            feedback: 'Incorrect!',
            isCorrect: false,
            xpBonus: 0
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q5-1',
        question: 'What is the purpose of an internal audit under ISO 37301 Clause 9.2?',
        options: [
          'To fire employees',
          'To verify whether the CMS conforms to organizational requirements and ISO 37301, and is effectively implemented',
          'To plan office parties',
          'To calculate quarterly taxes'
        ],
        correctIndex: 1,
        explanation: 'Internal audits evaluate CMS conformity and effectiveness independently.',
        isoClause: 'Clause 9.2'
      },
      {
        id: 'q5-2',
        question: 'What must Top Management do during a "Management Review" under Clause 9.3?',
        options: [
          'Review the CMS at planned intervals to ensure its continuing suitability, adequacy, and effectiveness',
          'Delegate all review tasks to summer interns with no follow-up',
          'Review only cafeteria menu prices',
          'Ignore audit findings'
        ],
        correctIndex: 0,
        explanation: 'Management review ensures top leadership evaluates CMS performance and resource allocation regularly.',
        isoClause: 'Clause 9.3'
      },
      {
        id: 'q5-3',
        question: 'What is required when a non-conformity occurs under Clause 10.1?',
        options: [
          'Hide the evidence',
          'React to the non-conformity, take action to control/correct it, and evaluate root causes to prevent recurrence',
          'Blame the competitors',
          'Close the company'
        ],
        correctIndex: 1,
        explanation: 'Clause 10.1 mandates reactive correction and root-cause corrective action.',
        isoClause: 'Clause 10.1'
      },
      {
        id: 'q5-4',
        question: 'What does "Continual Improvement" mean in ISO 37301?',
        options: [
          'Never changing anything once written',
          'Enhancing the suitability, adequacy, and effectiveness of the CMS over time',
          'Changing company logos every week',
          'Reducing salaries annually'
        ],
        correctIndex: 1,
        explanation: 'Continual improvement ensures the compliance program evolves to meet new risks and operational changes.',
        isoClause: 'Clause 10.2'
      },
      {
        id: 'q5-5',
        question: 'True or False: Certification to ISO 37301 provides proof to regulators and stakeholders that the organization has a robust compliance management system.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'True. ISO 37301 certification demonstrates institutional commitment to effective compliance governance.',
        isoClause: 'ISO 37301 Overview'
      },
      {
        id: 'q5-6',
        question: 'What is the required independence of internal auditors under Clause 9.2?',
        options: [
          'Auditors should not audit their own work or operational units they are directly responsible for',
          'Auditors must be the CEO’s relatives',
          'Auditors must have zero training',
          'Auditors must be external police officers'
        ],
        correctIndex: 0,
        explanation: 'Internal auditors must maintain objectivity and independence from the processes they audit.',
        isoClause: 'Clause 9.2'
      },
      {
        id: 'q5-7',
        question: 'True or False: Management review outputs must include decisions related to continual improvement opportunities and resource needs.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'True. Management review outputs drive resource allocation and CMS enhancements.',
        isoClause: 'Clause 9.3'
      },
      {
        id: 'q5-8',
        question: 'What is the distinction between a "correction" and a "corrective action" under Clause 10?',
        options: [
          'Correction fixes the immediate issue; corrective action eliminates the root cause to prevent recurrence',
          'They mean the exact same thing',
          'Correction is illegal; corrective action is optional',
          'Correction is for accounting only'
        ],
        correctIndex: 0,
        explanation: 'Correction is immediate containment; corrective action addresses underlying systemic root causes.',
        isoClause: 'Clause 10.1'
      },
      {
        id: 'q5-9',
        question: 'What should trigger an internal audit of the CMS?',
        options: [
          'Planned periodic schedules and whenever significant changes or prior incidents occur',
          'Only when bankruptcy is imminent',
          'Never after initial setup',
          'Every hour'
        ],
        correctIndex: 0,
        explanation: 'Internal audits follow a planned audit program and respond to changing risk environments.',
        isoClause: 'Clause 9.2'
      },
      {
        id: 'q5-10',
        question: 'True or False: The results of internal audits must be reported to relevant management and top management.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'True. Audit results provide critical performance evaluation input for leadership.',
        isoClause: 'Clause 9.2'
      },
      {
        id: 'q5-11',
        question: 'What is the role of monitoring and measurement under Clause 9.1?',
        options: [
          'To determine what needs to be monitored, methods for analysis, and when results shall be evaluated',
          'To spy on employee coffee breaks',
          'To calculate stock dividends',
          'It has no purpose'
        ],
        correctIndex: 0,
        explanation: 'Clause 9.1 requires systematic monitoring of compliance performance and control effectiveness.',
        isoClause: 'Clause 9.1'
      },
      {
        id: 'q5-12',
        question: 'What should happen if corrective actions fail to prevent a recurrence of non-conformity?',
        options: [
          'Review the effectiveness of corrective action and investigate deeper root causes',
          'Give up entirely',
          'Hide the audit report',
          'Blame the auditor'
        ],
        correctIndex: 0,
        explanation: 'CMS continual improvement requires verifying action effectiveness and revising strategies if needed.',
        isoClause: 'Clause 10.1 & 10.2'
      },
      {
        id: 'q5-13',
        question: 'True or False: Top management must review the compliance policy during management review.',
        options: [
          'True',
          'False'
        ],
        correctIndex: 0,
        explanation: 'True. Management review evaluates policy continued suitability and alignment.',
        isoClause: 'Clause 9.3'
      },
      {
        id: 'q5-14',
        question: 'What is the ultimate objective of achieving ISO 37301 certification?',
        options: [
          'Demonstrating a robust, independently verified compliance management system that fosters integrity and trust',
          'Collecting wall decorations',
          'Avoiding all taxes',
          'Eliminating all employees'
        ],
        correctIndex: 0,
        explanation: 'Certification validates institutional integrity and effective compliance governance.',
        isoClause: 'ISO 37301 Benefits'
      },
      {
        id: 'q5-15',
        question: 'How does ISO 37301 support organizational sustainability and reputation?',
        options: [
          'By preventing legal breaches, mitigating corruption, and embedding a permanent culture of ethical behavior',
          'By hiding scandals',
          'By spending unlimited budgets on PR',
          'It does not affect reputation'
        ],
        correctIndex: 0,
        explanation: 'Robust compliance management protects reputation, prevents costly fines, and builds stakeholder trust.',
        isoClause: 'ISO 37301 Introduction'
      }
    ]
  }
];
