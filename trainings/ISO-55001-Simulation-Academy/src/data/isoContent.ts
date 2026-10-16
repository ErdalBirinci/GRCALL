import { Chapter, Character } from '../types';

export const CHARACTERS: Record<string, Character> = {
  alex: {
    name: 'Alex Rivera',
    role: 'Lead Asset Manager',
    avatar: '👨‍💼',
    color: 'bg-amber-100 border-amber-500'
  },
  vance: {
    name: 'Director Vance',
    role: 'Operations Executive',
    avatar: '👩‍✈️',
    color: 'bg-blue-100 border-blue-500'
  },
  maya: {
    name: 'Maya Lin',
    role: 'ISO 55001 Lead Auditor',
    avatar: '👩‍⚖️',
    color: 'bg-purple-100 border-purple-500'
  },
  leo: {
    name: 'Leo Thorne',
    role: 'Senior Reliability Engineer',
    avatar: '👨‍🔧',
    color: 'bg-emerald-100 border-emerald-500'
  }
};

export const ISO_CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: 'Chapter 1: The Alarm at Apex Industries',
    subtitle: 'Context of the Organization (Clause 4) & Leadership (Clause 5)',
    clauseRef: 'Clauses 4 & 5',
    description: 'Understand organizational context, stakeholder expectations, scope definition, leadership commitment, and the Asset Management Policy across 12 deep operational scenarios.',
    iconName: 'Building2',
    steps: [
      {
        id: 'c1-s1',
        title: 'Scene 1: The Midnight Breakdown',
        dialogues: [
          {
            id: 'd1',
            speaker: CHARACTERS.vance,
            text: 'Alex! Main Turbine #3 just seized up at 2 AM! Production is halted, and shipping deadlines are wrecked. We are losing $50,000 every hour!',
            expression: 'shocked'
          },
          {
            id: 'd2',
            speaker: CHARACTERS.alex,
            text: 'Director Vance, this is the third breakdown this month. We are trapped in firefighter mode—always reacting, never planning. We need an ISO 55001 Asset Management System (AMS).',
            expression: 'serious'
          },
          {
            id: 'd3',
            speaker: CHARACTERS.leo,
            text: 'He is right. We have no clear asset register, no lifecycle cost tracking, and technicians are just guessing when to grease bearings.',
            expression: 'thinking'
          }
        ],
        question: 'According to ISO 55001 Clause 4.1 (Understanding the organization and its context), what is Alex’s first necessary step to fix this systemic failure?',
        choices: [
          {
            id: 'ch1',
            text: 'Determine external and internal issues relevant to our purpose and strategic objectives that affect our asset portfolio.',
            isCorrect: true,
            feedback: 'Spot on! Clause 4.1 requires identifying internal (staff, aging equipment, culture) and external (regulations, supply chain, market demands) factors.',
            xpGain: 100
          },
          {
            id: 'ch2',
            text: 'Fire the maintenance crew and buy brand new turbines immediately without checking budget.',
            isCorrect: false,
            feedback: 'Incorrect. Rash spending without understanding context and lifecycle costs leads back to financial waste.',
            xpGain: 10
          },
          {
            id: 'ch3',
            text: 'Ignore ISO standards and keep repairing when things break.',
            isCorrect: false,
            feedback: 'That is the old reactive firefighting mode that caused the crisis in the first place.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c1-s2',
        title: 'Scene 2: Stakeholder Expectations (Clause 4.2)',
        dialogues: [
          {
            id: 'd4',
            speaker: CHARACTERS.alex,
            text: 'Before we draft policies, we must map out who cares about our assets. Who are our key stakeholders, Leo?',
            expression: 'normal'
          },
          {
            id: 'd5',
            speaker: CHARACTERS.leo,
            text: 'Well, shareholders want ROI, regulators want safety compliance, insurance companies want low risk, and our operators want safe, reliable machines.',
            expression: 'happy'
          }
        ],
        question: 'Under ISO 55001 Clause 4.2, why must the organization determine the requirements of stakeholders regarding asset management?',
        choices: [
          {
            id: 'ch4',
            text: 'To ensure stakeholder needs and legal/regulatory requirements regarding asset performance and risk are met and integrated into the AMS.',
            isCorrect: true,
            feedback: 'Exactly right! Stakeholder requirements shape your Asset Management objectives and risk criteria.',
            xpGain: 100
          },
          {
            id: 'ch5',
            text: 'Only to satisfy external auditors so they give us a paper certificate.',
            isCorrect: false,
            feedback: 'Incorrect. ISO 55001 is about creating genuine organizational value, not just collecting paper certificates.',
            xpGain: 10
          }
        ]
      },
      {
        id: 'c1-s3',
        title: 'Scene 3: Defining AMS Scope (Clause 4.3)',
        dialogues: [
          {
            id: 'd6',
            speaker: CHARACTERS.maya,
            text: 'Good morning. As your auditor, I am reviewing your AMS scope. Does it cover just the main plant, or also the remote warehouses and logistics fleet?',
            expression: 'normal'
          },
          {
            id: 'd7',
            speaker: CHARACTERS.alex,
            text: 'We have defined boundaries that include all production facilities, substations, and transport assets that deliver value to our core manufacturing line.',
            expression: 'happy'
          }
        ],
        question: 'What is required when establishing the scope of the Asset Management System under Clause 4.3?',
        choices: [
          {
            id: 'ch6',
            text: 'Determine the boundaries and applicability of the AMS, considering internal/external issues and stakeholder requirements.',
            isCorrect: true,
            feedback: 'Correct! The scope must be explicitly documented and justified.',
            xpGain: 100
          },
          {
            id: 'ch7',
            text: 'Exclude any departments that might fail the audit.',
            isCorrect: false,
            feedback: 'Excluding problematic areas deliberately violates ISO integrity and scope rules.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c1-s4',
        title: 'Scene 4: Asset Management System Processes (Clause 4.4)',
        dialogues: [
          {
            id: 'd8',
            speaker: CHARACTERS.leo,
            text: 'How do all our maintenance, procurement, and engineering procedures link together?',
            expression: 'thinking'
          },
          {
            id: 'd9',
            speaker: CHARACTERS.alex,
            text: 'Clause 4.4 requires us to establish, implement, maintain, and continually improve the AMS as an interconnected network of processes.',
            expression: 'happy'
          }
        ],
        question: 'Under Clause 4.4, how should the processes of the Asset Management System be managed?',
        choices: [
          {
            id: 'ch8',
            text: 'As an integrated system, ensuring interaction between processes, inputs, outputs, and performance measures.',
            isCorrect: true,
            feedback: 'Spot on! Process interaction is key to systematic asset management.',
            xpGain: 100
          },
          {
            id: 'ch9',
            text: 'As completely isolated silos where departments never talk to each other.',
            isCorrect: false,
            feedback: 'Silos destroy asset management efficiency.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c1-s5',
        title: 'Scene 5: Leadership Commitment (Clause 5.1)',
        dialogues: [
          {
            id: 'd10',
            speaker: CHARACTERS.vance,
            text: 'As CEO, I want to ensure my leadership team is fully backing this initiative.',
            expression: 'normal'
          },
          {
            id: 'd11',
            speaker: CHARACTERS.maya,
            text: 'Top management must demonstrate active leadership by ensuring resources are available and integrating AMS requirements into business strategies.',
            expression: 'happy'
          }
        ],
        question: 'Which action demonstrates true leadership commitment under Clause 5.1?',
        choices: [
          {
            id: 'ch10',
            text: 'Ensuring integration of asset management requirements into organizational business processes.',
            isCorrect: true,
            feedback: 'Correct! Leadership is demonstrated through strategic integration and resource provision.',
            xpGain: 100
          },
          {
            id: 'ch11',
            text: 'Delegating all responsibility to junior interns while taking credit for success.',
            isCorrect: false,
            feedback: 'Accountability cannot be delegated away by top management.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c1-s6',
        title: 'Scene 6: Crafting the Asset Management Policy (Clause 5.2)',
        dialogues: [
          {
            id: 'd12',
            speaker: CHARACTERS.alex,
            text: 'We need to write our corporate Asset Management Policy. What must it include?',
            expression: 'thinking'
          },
          {
            id: 'd13',
            speaker: CHARACTERS.leo,
            text: 'It must be appropriate to the purpose of the organization, provide a framework for setting objectives, and include a commitment to continual improvement.',
            expression: 'happy'
          }
        ],
        question: 'According to Clause 5.2, what is a mandatory characteristic of the Asset Management Policy?',
        choices: [
          {
            id: 'ch12',
            text: 'It must include a commitment to satisfy applicable requirements and continual improvement of the AMS.',
            isCorrect: true,
            feedback: 'Spot on! The policy anchors the organizations commitment to excellence.',
            xpGain: 100
          },
          {
            id: 'ch13',
            text: 'It should be kept secret and only viewed by board members.',
            isCorrect: false,
            feedback: 'Policies must be available as documented information and communicated.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c1-s7',
        title: 'Scene 7: Organizational Roles, Responsibilities & Authorities (Clause 5.3)',
        dialogues: [
          {
            id: 'd14',
            speaker: CHARACTERS.vance,
            text: 'Who is accountable if a critical valve fails during inspection?',
            expression: 'serious'
          },
          {
            id: 'd15',
            speaker: CHARACTERS.alex,
            text: 'Clause 5.3 requires top management to assign and communicate responsibilities and authorities for ensuring the AMS conforms to ISO 55001.',
            expression: 'normal'
          }
        ],
        question: 'Why does Clause 5.3 require clearly assigned roles and responsibilities?',
        choices: [
          {
            id: 'ch14',
            text: 'To ensure accountability, reporting clarity, and that everyone knows their part in maintaining asset integrity.',
            isCorrect: true,
            feedback: 'Correct! Clear authorities prevent gaps and confusion during critical operations.',
            xpGain: 100
          },
          {
            id: 'ch15',
            text: 'So managers can blame subordinates when things break.',
            isCorrect: false,
            feedback: 'Roles are designed for effective governance, not finger-pointing.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c1-s8',
        title: 'Scene 8: Communication Strategy for Context (Clause 7.4)',
        dialogues: [
          {
            id: 'd16',
            speaker: CHARACTERS.leo,
            text: 'The shop floor operators do not even know what our asset policy is about.',
            expression: 'thinking'
          },
          {
            id: 'd17',
            speaker: CHARACTERS.alex,
            text: 'We must establish internal and external communications relevant to the AMS, including what is communicated, when, and to whom.',
            expression: 'happy'
          }
        ],
        question: 'How should communication regarding the Asset Management System be handled?',
        choices: [
          {
            id: 'ch16',
            text: 'Systematically planned and executed across all relevant levels and external parties as required.',
            isCorrect: true,
            feedback: 'Exactly right! Communication ensures alignment across the entire organization.',
            xpGain: 100
          },
          {
            id: 'ch17',
            text: 'Posted once on a dusty bulletin board in the basement parking lot.',
            isCorrect: false,
            feedback: 'That does not ensure effective communication.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c1-s9',
        title: 'Scene 9: Managing Documented Information (Clause 7.5)',
        dialogues: [
          {
            id: 'd18',
            speaker: CHARACTERS.maya,
            text: 'Where are your latest maintenance SOPs stored? Are they version-controlled?',
            expression: 'normal'
          },
          {
            id: 'd19',
            speaker: CHARACTERS.alex,
            text: 'Yes Maya, Clause 7.5 requires us to control all documented information to ensure it is legible, updated, and protected from unauthorized alteration.',
            expression: 'happy'
          }
        ],
        question: 'What is required for documented information under Clause 7.5?',
        choices: [
          {
            id: 'ch18',
            text: 'Creation, updating, and control of documents to ensure availability, suitability, and protection.',
            isCorrect: true,
            feedback: 'Correct! Document control ensures staff always follow current, approved procedures.',
            xpGain: 100
          },
          {
            id: 'ch19',
            text: 'Storing random sticky notes on computer screens.',
            isCorrect: false,
            feedback: 'Informal sticky notes lack version control and formal approval.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c1-s10',
        title: 'Scene 10: Legal and Other Requirements (Clause 4.2 / 6.1)',
        dialogues: [
          {
            id: 'd20',
            speaker: CHARACTERS.leo,
            text: 'We have new environmental safety regulations coming into effect next month for our pressure vessels.',
            expression: 'serious'
          },
          {
            id: 'd21',
            speaker: CHARACTERS.alex,
            text: 'We must maintain a register of all legal and regulatory requirements and ensure our asset plans comply fully.',
            expression: 'happy'
          }
        ],
        question: 'Why must organizations track legal and other requirements related to their assets?',
        choices: [
          {
            id: 'ch20',
            text: 'To ensure legal compliance and mitigate regulatory risks associated with asset operation.',
            isCorrect: true,
            feedback: 'Spot on! Non-compliance with legal standards can shut down operations instantly.',
            xpGain: 100
          },
          {
            id: 'ch21',
            text: 'To ignore them whenever fines are cheaper than compliance.',
            isCorrect: false,
            feedback: 'Violating legal requirements is a major non-conformity.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c1-s11',
        title: 'Scene 11: Management Commitment Review',
        dialogues: [
          {
            id: 'd22',
            speaker: CHARACTERS.vance,
            text: 'I am reviewing our Clause 4 and Clause 5 readiness. Are we ready for the internal audit?',
            expression: 'happy'
          },
          {
            id: 'd23',
            speaker: CHARACTERS.alex,
            text: 'Context is defined, stakeholders are mapped, scope is set, and leadership policy is signed and communicated. We are fully prepared!',
            expression: 'happy'
          }
        ],
        question: 'What is the primary benefit of establishing strong context and leadership foundations?',
        choices: [
          {
            id: 'ch22',
            text: 'Aligns asset management with strategic organizational goals and ensures executive backing.',
            isCorrect: true,
            feedback: 'Correct! Strong foundations make the entire AMS robust and sustainable.',
            xpGain: 100
          },
          {
            id: 'ch23',
            text: 'Allows management to relax and ignore daily operations.',
            isCorrect: false,
            feedback: 'Management must remain actively engaged.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c1-s12',
        title: 'Scene 12: Chapter 1 Summary & Transition',
        dialogues: [
          {
            id: 'd24',
            speaker: CHARACTERS.maya,
            text: 'Excellent work establishing Clauses 4 and 5. You are now ready to tackle Chapter 2: Planning and Risk Management.',
            expression: 'happy'
          }
        ],
        question: 'Ready to proceed to Chapter 2 Planning & Risk Management?',
        choices: [
          {
            id: 'ch24',
            text: 'Complete Chapter 1 and advance to Chapter 2!',
            isCorrect: true,
            feedback: 'Great job completing Chapter 1!',
            xpGain: 150
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1-1',
        question: 'What does ISO 55001 Clause 4.3 require regarding the scope of the Asset Management System?',
        options: [
          'The scope must be determined, documented, and available to the organization.',
          'The scope must only cover IT servers.',
          'The scope is optional for private companies.',
          'The scope only includes assets purchased in the last 2 years.'
        ],
        correctIndex: 0,
        explanation: 'Clause 4.3 states the organization shall determine the boundaries and applicability of the AMS to establish its scope.',
        clause: 'Clause 4.3'
      },
      {
        id: 'q1-2',
        question: 'In ISO 55001, what is the definition of an "Asset"?',
        options: [
          'Only physical manufacturing equipment worth over $10,000.',
          'An item, thing or entity that has potential or actual value to an organization.',
          'Purely financial cash reserves in the bank.',
          'Stockholder equity shares.'
        ],
        correctIndex: 1,
        explanation: 'Clause 3.1.1 defines an asset as an item, thing or entity that has potential or actual value to an organization.',
        clause: 'Clause 3.1.1'
      },
      {
        id: 'q1-3',
        question: 'Who holds ultimate accountability for the effectiveness of the Asset Management System under Clause 5?',
        options: [
          'The lead maintenance technician',
          'The external ISO auditor',
          'Top management',
          'The software vendor'
        ],
        correctIndex: 2,
        explanation: 'Top management must demonstrate leadership, commitment, and ultimate accountability for the AMS.',
        clause: 'Clause 5.1'
      },
      {
        id: 'q1-4',
        question: 'Which of the following represents an internal issue under Clause 4.1?',
        options: [
          'Global currency inflation rates',
          'Organizational culture, competency levels, and aging asset condition',
          'New government tax policies',
          'Competitor marketing campaigns'
        ],
        correctIndex: 1,
        explanation: 'Internal context includes organizational culture, capabilities, and asset condition.',
        clause: 'Clause 4.1'
      },
      {
        id: 'q1-5',
        question: 'What is the primary purpose of the Asset Management Policy (Clause 5.2)?',
        options: [
          'To provide a framework for setting objectives and commitment to continual improvement',
          'To decorate office walls',
          'To restrict employee promotions',
          'To calculate tax deductions'
        ],
        correctIndex: 0,
        explanation: 'Clause 5.2 mandates that policy provides a framework for setting objectives and continual improvement.',
        clause: 'Clause 5.2'
      },
      {
        id: 'q1-6',
        question: 'How should stakeholder requirements (Clause 4.2) be utilized in the AMS?',
        options: [
          'Ignored completely',
          'Determined and considered when establishing the AMS and objectives',
          'Handed over to legal counsel without action',
          'Published on social media'
        ],
        correctIndex: 1,
        explanation: 'Stakeholder requirements inform asset management objectives and risk criteria.',
        clause: 'Clause 4.2'
      },
      {
        id: 'q1-7',
        question: 'Under Clause 4.4, how must the AMS processes be structured?',
        options: [
          'As a connected system of processes and their interactions',
          'As independent spreadsheets in separate folders',
          'As optional guidelines',
          'As a paper archive'
        ],
        correctIndex: 0,
        explanation: 'Clause 4.4 requires managing the AMS as an integrated system of processes.',
        clause: 'Clause 4.4'
      },
      {
        id: 'q1-8',
        question: 'What is required for roles, responsibilities, and authorities under Clause 5.3?',
        options: [
          'Assigned, communicated, and understood within the organization',
          'Kept secret from workers',
          'Rotated randomly every week',
          'Assigned only to external consultants'
        ],
        correctIndex: 0,
        explanation: 'Responsibilities and authorities must be assigned and communicated.',
        clause: 'Clause 5.3'
      },
      {
        id: 'q1-9',
        question: 'What type of information must be controlled under Clause 7.5?',
        options: [
          'Documented information determined by the organization as necessary for AMS effectiveness',
          'Only personal emails',
          'Only financial tax receipts',
          'Printed newspapers'
        ],
        correctIndex: 0,
        explanation: 'Clause 7.5 governs all documented information required by ISO 55001 and the organization.',
        clause: 'Clause 7.5'
      },
      {
        id: 'q1-10',
        question: 'Can top management delegate ultimate responsibility for the AMS?',
        options: [
          'Yes, to any junior contractor',
          'No, top management retains ultimate accountability',
          'Yes, to the external auditor',
          'Only on weekends'
        ],
        correctIndex: 1,
        explanation: 'Ultimate accountability rests with top management under Clause 5.1.',
        clause: 'Clause 5.1'
      },
      {
        id: 'q1-11',
        question: 'Which external factor is relevant under Clause 4.1?',
        options: [
          'Regulatory requirements, market conditions, and stakeholder pressures',
          'Office coffee machine brand preference',
          'Employee birthdates',
          'Internal cafeteria menu'
        ],
        correctIndex: 0,
        explanation: 'External context covers legal, regulatory, financial, and market conditions.',
        clause: 'Clause 4.1'
      },
      {
        id: 'q1-12',
        question: 'Why is defining the scope of the AMS critical (Clause 4.3)?',
        options: [
          'To clearly establish what assets and operations are covered by the management system',
          'To reduce company tax liability',
          'To hide equipment failures',
          'To reduce employee headcount'
        ],
        correctIndex: 0,
        explanation: 'Scope definition sets the exact boundaries of the AMS.',
        clause: 'Clause 4.3'
      }
    ]
  },
  {
    id: 2,
    title: 'Chapter 2: The Blueprint of Value',
    subtitle: 'Planning (Clause 6) & SAMP',
    clauseRef: 'Clause 6',
    description: 'Master risk management, addressing risks and opportunities, asset management objectives, and the Strategic Asset Management Plan (SAMP) across 12 deep scenarios.',
    iconName: 'Compass',
    steps: [
      {
        id: 'c2-s1',
        title: 'Scene 1: Actions to Address Risks and Opportunities (Clause 6.1)',
        interactiveType: 'risk-matrix',
        dialogues: [
          {
            id: 'd20',
            speaker: CHARACTERS.alex,
            text: 'Now that we have defined our context, we must plan for risks. What keeps you awake at night regarding our plant assets, Leo?',
            expression: 'thinking'
          },
          {
            id: 'd21',
            speaker: CHARACTERS.leo,
            text: 'Our aging electrical transformers! If one fails, the entire plant goes dark for a week. The likelihood is medium, but the consequence is catastrophic.',
            expression: 'serious'
          }
        ],
        question: 'Under ISO 55001 Clause 6.1, when planning for the AMS, what must the organization take into account?',
        choices: [
          {
            id: 'ch20',
            text: 'The issues referred to in 4.1 (context) and requirements referred to in 4.2 (stakeholders), and determine risks and opportunities that need to be addressed.',
            isCorrect: true,
            feedback: 'Spot on! Risk management in ISO 55001 is tied directly to organizational context and stakeholder needs.',
            xpGain: 100
          },
          {
            id: 'ch21',
            text: 'Only stock market fluctuations and competitor stock prices.',
            isCorrect: false,
            feedback: 'Incorrect. Clause 6.1 specifically focuses on asset risks, failures, and operational hazards.',
            xpGain: 10
          }
        ]
      },
      {
        id: 'c2-s2',
        title: 'Scene 2: Asset Management Objectives (Clause 6.2)',
        dialogues: [
          {
            id: 'd22',
            speaker: CHARACTERS.vance,
            text: 'We need clear targets. Vague goals like "try harder" will not cut it for ISO certification.',
            expression: 'normal'
          },
          {
            id: 'd23',
            speaker: CHARACTERS.alex,
            text: 'Right! Clause 6.2 requires measurable asset management objectives established for relevant functions and levels. For instance: "Increase Overall Equipment Effectiveness (OEE) from 68% to 85% within 18 months."',
            expression: 'happy'
          }
        ],
        question: 'Which of the following characteristics MUST asset management objectives possess under ISO 55001 Clause 6.2?',
        choices: [
          {
            id: 'ch22',
            text: 'Consistent with the Asset Management Policy, measurable (if practicable), monitored, and communicated.',
            isCorrect: true,
            feedback: 'Correct! Objectives must align with policy and be tracked over time.',
            xpGain: 100
          },
          {
            id: 'ch23',
            text: 'Kept secret from operational staff so they do not feel pressured.',
            isCorrect: false,
            feedback: 'No! Objectives must be communicated and understood across relevant levels.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c2-s3',
        title: 'Scene 3: The Strategic Asset Management Plan - SAMP (Clause 4.4 / 6.2.2)',
        dialogues: [
          {
            id: 'd24',
            speaker: CHARACTERS.maya,
            text: 'Hello team. As your auditor, I will be inspecting your Strategic Asset Management Plan (SAMP). Can you explain how your SAMP connects corporate goals to day-to-day work?',
            expression: 'normal'
          },
          {
            id: 'd25',
            speaker: CHARACTERS.alex,
            text: 'The SAMP outlines our 5-year roadmap. It shows how top-level financial and sustainability targets translate into specific maintenance budgets, capital replacement schedules, and operational workflows.',
            expression: 'happy'
          }
        ],
        question: 'What is the primary function of the Strategic Asset Management Plan (SAMP)?',
        choices: [
          {
            id: 'ch24',
            text: 'To specify how the organization will convert its organizational objectives into asset management objectives and action plans.',
            isCorrect: true,
            feedback: 'Spot on! The SAMP bridges high-level strategy with tactical asset execution.',
            xpGain: 100
          },
          {
            id: 'ch25',
            text: 'To serve as a decorative coffee table book.',
            isCorrect: false,
            feedback: 'The SAMP is a living strategic document that drives real operational decisions.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c2-s4',
        title: 'Scene 4: Planning Actions to Address Risk (Clause 6.1.2)',
        dialogues: [
          {
            id: 'd26',
            speaker: CHARACTERS.leo,
            text: 'We identified 15 high-priority asset risks. How do we plan actions for them?',
            expression: 'thinking'
          },
          {
            id: 'd27',
            speaker: CHARACTERS.alex,
            text: 'Clause 6.1.2 requires us to plan actions to address these risks, integrate them into AMS processes, and evaluate the effectiveness of these actions.',
            expression: 'happy'
          }
        ],
        question: 'When planning actions for asset risks under Clause 6.1.2, what must be evaluated?',
        choices: [
          {
            id: 'ch26',
            text: 'The effectiveness of the actions taken to mitigate the identified risks.',
            isCorrect: true,
            feedback: 'Correct! Risk mitigation measures must be monitored for actual effectiveness.',
            xpGain: 100
          },
          {
            id: 'ch27',
            text: 'Whether we can ignore risks if insurance covers them.',
            isCorrect: false,
            feedback: 'Insurance does not replace proactive risk mitigation and asset integrity.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c2-s5',
        title: 'Scene 5: Asset Portfolio Valuation and Life Cycle Planning',
        dialogues: [
          {
            id: 'd28',
            speaker: CHARACTERS.vance,
            text: 'Are we factoring in whole-life costs when buying new machinery, or just the initial purchase price?',
            expression: 'normal'
          },
          {
            id: 'd29',
            speaker: CHARACTERS.alex,
            text: 'ISO 55001 emphasizes Life Cycle Costing (LCC)—accounting for acquisition, operation, maintenance, and disposal.',
            expression: 'happy'
          }
        ],
        question: 'Why is Life Cycle Costing (LCC) crucial in asset management planning?',
        choices: [
          {
            id: 'ch28',
            text: 'Because initial purchase price is often only 20% of total ownership cost over an asset’s lifetime.',
            isCorrect: true,
            feedback: 'Spot on! Operating and maintenance costs dwarf initial acquisition expenses.',
            xpGain: 100
          },
          {
            id: 'ch29',
            text: 'It is only used for tax accounting purposes.',
            isCorrect: false,
            feedback: 'LCC is a core engineering and strategic asset management decision tool.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c2-s6',
        title: 'Scene 6: Risk Evaluation Criteria',
        dialogues: [
          {
            id: 'd30',
            speaker: CHARACTERS.leo,
            text: 'How do we decide if a risk is acceptable or unacceptable?',
            expression: 'thinking'
          },
          {
            id: 'd31',
            speaker: CHARACTERS.alex,
            text: 'We establish organizational risk evaluation criteria based on safety, environmental impact, financial loss, and operational downtime.',
            expression: 'happy'
          }
        ],
        question: 'What determines risk acceptance criteria under ISO 55001?',
        choices: [
          {
            id: 'ch30',
            text: 'Organizational risk appetite, legal standards, and stakeholder expectations.',
            isCorrect: true,
            feedback: 'Correct! Risk criteria must align with organizational context and legal thresholds.',
            xpGain: 100
          },
          {
            id: 'ch31',
            text: 'Whatever the shift supervisor feels like on a Monday morning.',
            isCorrect: false,
            feedback: 'Risk criteria must be objective, standardized, and documented.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c2-s7',
        title: 'Scene 7: Establishing Asset Management Plans (Clause 6.2.1)',
        dialogues: [
          {
            id: 'd32',
            speaker: CHARACTERS.maya,
            text: 'Do your asset management plans specify who is responsible, what resources are needed, and when activities will occur?',
            expression: 'normal'
          },
          {
            id: 'd33',
            speaker: CHARACTERS.alex,
            text: 'Yes Maya, every asset plan includes timelines, resource allocations, responsibilities, and performance milestones.',
            expression: 'happy'
          }
        ],
        question: 'What must asset management plans contain according to Clause 6.2.1?',
        choices: [
          {
            id: 'ch32',
            text: 'Activities, resources, responsibilities, timeframes, and methods for monitoring progress.',
            isCorrect: true,
            feedback: 'Spot on! Detailed action plans ensure strategic objectives become operational reality.',
            xpGain: 100
          },
          {
            id: 'ch33',
            text: 'Vague wishes and inspirational quotes.',
            isCorrect: false,
            feedback: 'Plans must be actionable and structured.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c2-s8',
        title: 'Scene 8: Addressing Change Management in Planning',
        dialogues: [
          {
            id: 'd34',
            speaker: CHARACTERS.vance,
            text: 'We are expanding our production line next quarter. How does ISO 55001 handle change?',
            expression: 'normal'
          },
          {
            id: 'd35',
            speaker: CHARACTERS.alex,
            text: 'Changes to the AMS or asset portfolio must be planned systematically to evaluate risks and avoid unintended operational disruptions.',
            expression: 'happy'
          }
        ],
        question: 'Why is planned change management important in asset planning?',
        choices: [
          {
            id: 'ch34',
            text: 'To evaluate potential risks introduced by changes and ensure asset integrity is maintained.',
            isCorrect: true,
            feedback: 'Correct! Unplanned changes often introduce severe operational vulnerabilities.',
            xpGain: 100
          },
          {
            id: 'ch35',
            text: 'To slow down company growth.',
            isCorrect: false,
            feedback: 'Change management enables safe, controlled growth.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c2-s9',
        title: 'Scene 9: Contingency & Disaster Recovery Planning',
        dialogues: [
          {
            id: 'd36',
            speaker: CHARACTERS.leo,
            text: 'What if a severe storm knocks out our primary power substation?',
            expression: 'thinking'
          },
          {
            id: 'd37',
            speaker: CHARACTERS.alex,
            text: 'Our risk planning includes emergency preparedness and contingency protocols to ensure rapid recovery and minimal downtime.',
            expression: 'happy'
          }
        ],
        question: 'How does ISO 55001 planning address emergency scenarios?',
        choices: [
          {
            id: 'ch36',
            text: 'By identifying potential emergency situations and defining mitigation and response procedures.',
            isCorrect: true,
            feedback: 'Spot on! Emergency preparedness is a vital component of risk management.',
            xpGain: 100
          },
          {
            id: 'ch37',
            text: 'By crossing fingers and hoping bad weather never occurs.',
            isCorrect: false,
            feedback: 'Hoping is not a risk mitigation strategy.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c2-s10',
        title: 'Scene 10: Integrating Sustainability into Planning',
        dialogues: [
          {
            id: 'd38',
            speaker: CHARACTERS.vance,
            text: 'Investors are asking about our carbon footprint and sustainable asset management.',
            expression: 'normal'
          },
          {
            id: 'd39',
            speaker: CHARACTERS.alex,
            text: 'Our asset plans now incorporate energy efficiency standards and sustainable decommissioning at end-of-life.',
            expression: 'happy'
          }
        ],
        question: 'Why integrate environmental and sustainability factors into asset planning?',
        choices: [
          {
            id: 'ch38',
            text: 'To manage long-term risks, meet stakeholder expectations, and comply with evolving environmental laws.',
            isCorrect: true,
            feedback: 'Correct! Sustainable asset management protects both the environment and long-term asset value.',
            xpGain: 100
          },
          {
            id: 'ch39',
            text: 'Only for public relations marketing.',
            isCorrect: false,
            feedback: 'Sustainability is a core operational risk and value driver.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c2-s11',
        title: 'Scene 11: Reviewing the SAMP with Leadership',
        dialogues: [
          {
            id: 'd40',
            speaker: CHARACTERS.vance,
            text: 'I have reviewed the draft SAMP and risk register. Everything aligns with our 5-year business strategy.',
            expression: 'happy'
          },
          {
            id: 'd41',
            speaker: CHARACTERS.alex,
            text: 'Fantastic! Top management approval of the SAMP is a key milestone under Clause 6.',
            expression: 'happy'
          }
        ],
        question: 'What signifies successful completion of the planning phase?',
        choices: [
          {
            id: 'ch40',
            text: 'Approved risk assessment, clear objectives, and a fully endorsed Strategic Asset Management Plan (SAMP).',
            isCorrect: true,
            feedback: 'Spot on! The planning phase establishes the roadmap for asset value realization.',
            xpGain: 100
          },
          {
            id: 'ch41',
            text: 'Buying expensive new office chairs.',
            isCorrect: false,
            feedback: 'Office furniture is unrelated to strategic asset planning.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c2-s12',
        title: 'Scene 12: Chapter 2 Summary & Transition',
        dialogues: [
          {
            id: 'd42',
            speaker: CHARACTERS.maya,
            text: 'Outstanding risk analysis and SAMP structuring! You are ready to proceed to Chapter 3: Support and Resources.',
            expression: 'happy'
          }
        ],
        question: 'Ready to proceed to Chapter 3 Support & Resources?',
        choices: [
          {
            id: 'ch42',
            text: 'Complete Chapter 2 and advance to Chapter 3!',
            isCorrect: true,
            feedback: 'Great job completing Chapter 2!',
            xpGain: 150
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q2-1',
        question: 'What is the primary purpose of the Strategic Asset Management Plan (SAMP)?',
        options: [
          'To document how organizational objectives are converted into asset management objectives',
          'To record daily lunch orders',
          'To track employee attendance',
          'To list office supply vendors'
        ],
        correctIndex: 0,
        explanation: 'The SAMP translates high-level strategy into actionable asset management plans.',
        clause: 'Clause 4.4 / 6.2'
      },
      {
        id: 'q2-2',
        question: 'Under ISO 55001 Clause 6.1, what must risk management address?',
        options: [
          'Risks and opportunities that can impact the achievement of asset management outcomes',
          'Only personal health risks of executives',
          'External weather forecasts exclusively',
          'Local restaurant reviews'
        ],
        correctIndex: 0,
        explanation: 'Clause 6.1 focuses on risks and opportunities affecting asset management performance.',
        clause: 'Clause 6.1'
      },
      {
        id: 'q2-3',
        question: 'What is Life Cycle Costing (LCC)?',
        options: [
          'Assessing all costs associated with an asset from acquisition through operation to disposal',
          'Calculating only the initial purchase price',
          'Measuring electricity bills for one month',
          'Counting spare parts in the warehouse'
        ],
        correctIndex: 0,
        explanation: 'LCC evaluates total cost of ownership across the entire asset lifecycle.',
        clause: 'Clause 6.1 / 6.2'
      },
      {
        id: 'q2-4',
        question: 'How should asset management objectives (Clause 6.2) be established?',
        options: [
          'Measurable, consistent with the policy, and monitored',
          'Random and vague',
          'Changed every single day',
          ' Kept secret from department heads'
        ],
        correctIndex: 0,
        explanation: 'Objectives must be clear, measurable, and aligned with the asset policy.',
        clause: 'Clause 6.2'
      },
      {
        id: 'q2-5',
        question: 'Why are risk evaluation criteria necessary?',
        options: [
          'To determine which risks require mitigation based on organizational risk appetite',
          'To make audits more difficult',
          'To calculate employee bonuses',
          'To select company car models'
        ],
        correctIndex: 0,
        explanation: 'Criteria define acceptable vs unacceptable risk levels.',
        clause: 'Clause 6.1.1'
      },
      {
        id: 'q2-6',
        question: 'What should be included in asset management plans (Clause 6.2.1)?',
        options: [
          'What will be done, resources required, responsibilities, and timeframes',
          'Only a wish list of expensive tools',
          'Historical fiction novels',
          'Recipes for factory snacks'
        ],
        correctIndex: 0,
        explanation: 'Plans must detail activities, resources, timelines, and responsibilities.',
        clause: 'Clause 6.2.1'
      },
      {
        id: 'q2-7',
        question: 'How does planning address emergency situations?',
        options: [
          'By identifying potential emergencies and establishing response procedures',
          'By panicking when alarms sound',
          'By ignoring potential hazards',
          'By shutting down permanently at the first sign of trouble'
        ],
        correctIndex: 0,
        explanation: 'Emergency preparedness is part of proactive risk planning.',
        clause: 'Clause 6.1'
      },
      {
        id: 'q2-8',
        question: 'What role does top management play in the SAMP?',
        options: [
          'Reviewing and approving the SAMP to ensure alignment with business strategy',
          'Writing technical lubrication manuals',
          'Typing meeting notes',
          'Cleaning factory floors'
        ],
        correctIndex: 0,
        explanation: 'Top management must ensure the SAMP aligns with overall organizational strategy.',
        clause: 'Clause 5.1 / 6.2'
      },
      {
        id: 'q2-9',
        question: 'Why is change management important during asset planning?',
        options: [
          'To assess risks introduced by modifications before implementation',
          'To prevent any changes from ever happening',
          'To confuse workers',
          'To increase paperwork volume'
        ],
        correctIndex: 0,
        explanation: 'Planned change management ensures safety and integrity are preserved during transitions.',
        clause: 'Clause 6.1 / 8.1'
      },
      {
        id: 'q2-10',
        question: 'What is the relationship between the Asset Management Policy and Objectives?',
        options: [
          'Objectives must be consistent with the policy framework',
          'They have no relation to each other',
          'Objectives override the policy entirely',
          'Policy is created after objectives are forgotten'
        ],
        correctIndex: 0,
        explanation: 'Policy provides the overarching framework for setting specific objectives.',
        clause: 'Clause 5.2 / 6.2'
      },
      {
        id: 'q2-11',
        question: 'How often should asset management plans be reviewed and updated?',
        options: [
          'At planned intervals to ensure ongoing suitability and effectiveness',
          'Once every century',
          'Only when an auditor is standing at the door',
          'Never after initial creation'
        ],
        correctIndex: 0,
        explanation: 'Plans must be living documents reviewed periodically.',
        clause: 'Clause 6.2'
      },
      {
        id: 'q2-12',
        question: 'What is the ultimate outcome of effective ISO 55001 planning?',
        options: [
          'Realization of value from assets while balancing risk, cost, and performance',
          'Maximum spending of corporate budgets',
          'Zero machines running ever',
          'Endless meetings with no decisions'
        ],
        correctIndex: 0,
        explanation: 'Value, cost, and risk balance is the core objective of ISO 55001 planning.',
        clause: 'Clause 6'
      }
    ]
  },
  {
    id: 3,
    title: 'Chapter 3: The Engine of Competence',
    subtitle: 'Support (Clause 7)',
    clauseRef: 'Clause 7',
    description: 'Ensure adequate resources, competence, awareness, communication, and documented information control across 12 deep operational scenarios.',
    iconName: 'Wrench',
    steps: [
      {
        id: 'c3-s1',
        title: 'Scene 1: Resource Allocation (Clause 7.1)',
        dialogues: [
          {
            id: 'd30',
            speaker: CHARACTERS.alex,
            text: 'Leo says our vibration sensors are outdated and failing. We need budget for new IoT predictive monitors.',
            expression: 'serious'
          },
          {
            id: 'd31',
            speaker: CHARACTERS.vance,
            text: 'Under Clause 7.1 (Resources), the organization must determine and provide the resources needed for the establishment, implementation, maintenance, and continual improvement of the AMS.',
            expression: 'happy'
          }
        ],
        question: 'According to Clause 7.1, what must the organization provide for the Asset Management System?',
        choices: [
          {
            id: 'ch30',
            text: 'The resources needed for the establishment, implementation, maintenance, and continual improvement of the AMS.',
            isCorrect: true,
            feedback: 'Spot on! Without proper resources (people, tools, funds, tech), asset management fails.',
            xpGain: 100
          },
          {
            id: 'ch31',
            text: 'Whatever spare change is left over at the end of the fiscal year.',
            isCorrect: false,
            feedback: 'Resource provision must be systematic and planned, not reliant on leftover scraps.',
            xpGain: 10
          }
        ]
      },
      {
        id: 'c3-s2',
        title: 'Scene 2: Competence & Training (Clause 7.2)',
        dialogues: [
          {
            id: 'd32',
            speaker: CHARACTERS.maya,
            text: 'Show me your training records for the technicians operating the high-voltage substation switchgear.',
            expression: 'normal'
          },
          {
            id: 'd33',
            speaker: CHARACTERS.leo,
            text: 'Here are their certified high-voltage safety licenses, updated annual refresher logs, and competency evaluations.',
            expression: 'happy'
          }
        ],
        question: 'Under ISO 55001 Clause 7.2, what must an organization ensure regarding personnel competence?',
        choices: [
          {
            id: 'ch32',
            text: 'Determine necessary competence, ensure training/actions to achieve it, and retain appropriate documented information as evidence.',
            isCorrect: true,
            feedback: 'Correct! Competency must be verified and documented, especially for high-risk tasks.',
            xpGain: 100
          },
          {
            id: 'ch33',
            text: 'Assume everyone is naturally competent from birth.',
            isCorrect: false,
            feedback: 'Assumptions lead to catastrophic safety and asset failures.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c3-s3',
        title: 'Scene 3: Awareness (Clause 7.3)',
        dialogues: [
          {
            id: 'd34',
            speaker: CHARACTERS.alex,
            text: 'We asked a floor worker what the Asset Management Policy means to their job. They gave us a blank stare.',
            expression: 'serious'
          },
          {
            id: 'd35',
            speaker: CHARACTERS.maya,
            text: 'Clause 7.3 requires personnel to be aware of the policy, their contribution to AMS effectiveness, and the implications of not conforming.',
            expression: 'normal'
          }
        ],
        question: 'What must employees be aware of under ISO 55001 Clause 7.3?',
        choices: [
          {
            id: 'ch34',
            text: 'The asset management policy, their contribution to AMS effectiveness, and implications of non-conformity.',
            isCorrect: true,
            feedback: 'Spot on! Awareness ensures every worker understands their role in asset reliability.',
            xpGain: 100
          },
          {
            id: 'ch35',
            text: 'Only the CEO salary figures.',
            isCorrect: false,
            feedback: 'Executive compensation is irrelevant to operational asset awareness.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c3-s4',
        title: 'Scene 4: Communication Channels (Clause 7.4)',
        dialogues: [
          {
            id: 'd36',
            speaker: CHARACTERS.leo,
            text: 'Maintenance teams in the field need instant updates when equipment specifications change.',
            expression: 'thinking'
          },
          {
            id: 'd37',
            speaker: CHARACTERS.alex,
            text: 'We have established robust internal communication channels across shifts using digital work orders and handheld tablets.',
            expression: 'happy'
          }
        ],
        question: 'What is required for internal and external communication under Clause 7.4?',
        choices: [
          {
            id: 'ch36',
            text: 'Determine what, when, with whom, and how to communicate relevant AMS information.',
            isCorrect: true,
            feedback: 'Correct! Structured communication prevents operational miscommunication.',
            xpGain: 100
          },
          {
            id: 'ch37',
            text: 'Rely solely on carrier pigeons and rumors.',
            isCorrect: false,
            feedback: 'Communication methods must be reliable and documented.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c3-s5',
        title: 'Scene 5: Controlling Documented Information (Clause 7.5)',
        dialogues: [
          {
            id: 'd38',
            speaker: CHARACTERS.maya,
            text: 'How do you prevent technicians from using outdated maintenance manuals from 2018?',
            expression: 'normal'
          },
          {
            id: 'd39',
            speaker: CHARACTERS.alex,
            text: 'Our document control system archives obsolete manuals instantly and provides access only to current, approved revisions via tablets.',
            expression: 'happy'
          }
        ],
        question: 'How should documented information be controlled under Clause 7.5?',
        choices: [
          {
            id: 'ch38',
            text: 'Ensure availability, suitability, adequate protection, version control, and prevention of unintended use of obsolete documents.',
            isCorrect: true,
            feedback: 'Spot on! Document control is essential for standardized maintenance.',
            xpGain: 100
          },
          {
            id: 'ch39',
            text: 'Leave printed copies scattered in puddles on the shop floor.',
            isCorrect: false,
            feedback: 'That guarantees damaged and obsolete instructions.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c3-s6',
        title: 'Scene 6: Ensuring Adequate Human Resources',
        dialogues: [
          {
            id: 'd40',
            speaker: CHARACTERS.vance,
            text: 'Are our maintenance staffing levels sufficient to cover 24/7 operations?',
            expression: 'normal'
          },
          {
            id: 'd41',
            speaker: CHARACTERS.alex,
            text: 'We performed a workload analysis and hired two additional certified reliability engineers to maintain shift coverage.',
            expression: 'happy'
          }
        ],
        question: 'Why is workforce resource planning critical under Clause 7.1?',
        choices: [
          {
            id: 'ch40',
            text: 'To ensure sufficient headcount and expertise are available to execute asset management activities safely.',
            isCorrect: true,
            feedback: 'Correct! Understaffing leads to rushed maintenance and safety shortcuts.',
            xpGain: 100
          },
          {
            id: 'ch41',
            text: 'To inflate departmental budgets.',
            isCorrect: false,
            feedback: 'Resource allocation is driven by operational necessity, not inflation.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c3-s7',
        title: 'Scene 7: Identifying Training Needs',
        dialogues: [
          {
            id: 'd42',
            speaker: CHARACTERS.leo,
            text: 'We are installing new laser alignment tools next week. Nobody knows how to use them yet.',
            expression: 'thinking'
          },
          {
            id: 'd43',
            speaker: CHARACTERS.alex,
            text: 'We must identify training needs, schedule certified vendor training, and verify competence before deployment.',
            expression: 'happy'
          }
        ],
        question: 'How should training needs be identified under Clause 7.2?',
        choices: [
          {
            id: 'ch42',
            text: 'Based on the competency requirements of roles and any gaps identified during performance evaluations.',
            isCorrect: true,
            feedback: 'Spot on! Targeted training bridges operational skill gaps effectively.',
            xpGain: 100
          },
          {
            id: 'ch43',
            text: 'By drawing names out of a hat.',
            isCorrect: false,
            feedback: 'Training must address actual competency needs.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c3-s8',
        title: 'Scene 8: Evaluating Training Effectiveness',
        dialogues: [
          {
            id: 'd44',
            speaker: CHARACTERS.maya,
            text: 'How do you know if your training programs actually worked?',
            expression: 'normal'
          },
          {
            id: 'd45',
            speaker: CHARACTERS.alex,
            text: 'We evaluate training effectiveness by observing practical job performance and reviewing post-training error rates.',
            expression: 'happy'
          }
        ],
        question: 'Why evaluate the effectiveness of training actions taken (Clause 7.2)?',
        choices: [
          {
            id: 'ch44',
            text: 'To ensure personnel have genuinely acquired the required knowledge and practical skills.',
            isCorrect: true,
            feedback: 'Correct! Attendance alone does not prove competency.',
            xpGain: 100
          },
          {
            id: 'ch45',
            text: 'To give instructors grading practice.',
            isCorrect: false,
            feedback: 'Evaluation ensures real-world operational competence.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c3-s9',
        title: 'Scene 9: Fostering Asset Management Culture & Awareness',
        dialogues: [
          {
            id: 'd46',
            speaker: CHARACTERS.vance,
            text: 'How do we build a culture where everyone cares about asset care?',
            expression: 'normal'
          },
          {
            id: 'd47',
            speaker: CHARACTERS.alex,
            text: 'Through ongoing awareness campaigns, recognizing proactive hazard reporting, and leadership reinforcement.',
            expression: 'happy'
          }
        ],
        question: 'What is the goal of awareness initiatives under Clause 7.3?',
        choices: [
          {
            id: 'ch46',
            text: 'To instill a proactive safety and asset stewardship culture across all employees.',
            isCorrect: true,
            feedback: 'Spot on! Cultural alignment is the heartbeat of a successful ISO 55001 system.',
            xpGain: 100
          },
          {
            id: 'ch47',
            text: 'To make posters look colorful.',
            isCorrect: false,
            feedback: 'Awareness goes far beyond posters; it shapes daily working behaviors.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c3-s10',
        title: 'Scene 10: Infrastructure and Equipment Resources',
        dialogues: [
          {
            id: 'd48',
            speaker: CHARACTERS.leo,
            text: 'Our calibration lab standards must be maintained within strict temperature and humidity ranges.',
            expression: 'serious'
          },
          {
            id: 'd49',
            speaker: CHARACTERS.alex,
            text: 'Clause 7.1 requires providing and maintaining the physical infrastructure and environment necessary for operations.',
            expression: 'happy'
          }
        ],
        question: 'What does infrastructure resource provision entail under Clause 7.1?',
        choices: [
          {
            id: 'ch48',
            text: 'Providing and maintaining buildings, equipment, hardware, software, and supporting services.',
            isCorrect: true,
            feedback: 'Correct! Infrastructure resources ensure reliable operational environments.',
            xpGain: 100
          },
          {
            id: 'ch49',
            text: 'Buying luxury couches for executive lounges.',
            isCorrect: false,
            feedback: 'Infrastructure refers to operational tools and facilities supporting asset management.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c3-s11',
        title: 'Scene 11: Reviewing Support Readiness for Audit',
        dialogues: [
          {
            id: 'd50',
            speaker: CHARACTERS.maya,
            text: 'All resource requests, training matrices, communication plans, and document control logs are in immaculate order.',
            expression: 'happy'
          },
          {
            id: 'd51',
            speaker: CHARACTERS.alex,
            text: 'Fantastic! Our support pillar is rock-solid.',
            expression: 'happy'
          }
        ],
        question: 'What is the outcome of a robust Support system (Clause 7)?',
        choices: [
          {
            id: 'ch50',
            text: 'People are competent, resources are available, information is controlled, and communication is effective.',
            isCorrect: true,
            feedback: 'Spot on! Support provides the foundational fuel for operational execution.',
            xpGain: 100
          },
          {
            id: 'ch51',
            text: 'Infinite paperwork with no practical value.',
            isCorrect: false,
            feedback: 'Support processes directly enable operational success.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c3-s12',
        title: 'Scene 12: Chapter 3 Summary & Transition',
        dialogues: [
          {
            id: 'd52',
            speaker: CHARACTERS.maya,
            text: 'Outstanding mastery of Clause 7 Support! You are ready for Chapter 4: Operation and Control.',
            expression: 'happy'
          }
        ],
        question: 'Ready to proceed to Chapter 4 Operation & Execution?',
        choices: [
          {
            id: 'ch52',
            text: 'Complete Chapter 3 and advance to Chapter 4!',
            isCorrect: true,
            feedback: 'Great job completing Chapter 3!',
            xpGain: 150
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q3-1',
        question: 'What must the organization provide under ISO 55001 Clause 7.1 (Resources)?',
        options: [
          'The resources needed for the establishment, implementation, maintenance, and continual improvement of the AMS',
          'Free coffee for visitors',
          'Personal gym memberships for all staff',
          'Unlimited vacation days'
        ],
        correctIndex: 0,
        explanation: 'Clause 7.1 requires providing all necessary resources for the AMS.',
        clause: 'Clause 7.1'
      },
      {
        id: 'q3-2',
        question: 'What is required regarding personnel competence under Clause 7.2?',
        options: [
          'Determine necessary competence, provide training, evaluate effectiveness, and retain records',
          'Trust that everyone knows what they are doing',
          'Hire only people with PhD degrees',
          'Test employees on poetry memorization'
        ],
        correctIndex: 0,
        explanation: 'Competence must be determined, trained, evaluated, and documented.',
        clause: 'Clause 7.2'
      },
      {
        id: 'q3-3',
        question: 'What must employees be aware of under Clause 7.3?',
        options: [
          'The asset management policy, their contribution to AMS, and implications of non-conformity',
          'Local weather forecasts',
          'Stock market dividend schedules',
          'Movie release dates'
        ],
        correctIndex: 0,
        explanation: 'Awareness encompasses policy, personal contribution, and non-conformity impacts.',
        clause: 'Clause 7.3'
      },
      {
        id: 'q3-4',
        question: 'How should communication be planned under Clause 7.4?',
        options: [
          'Determine internal and external communications: what, when, with whom, and how',
          'Send random emails at midnight',
          'Write notes on paper airplanes',
          'Never communicate anything'
        ],
        correctIndex: 0,
        explanation: 'Communication must be structured and planned systematically.',
        clause: 'Clause 7.4'
      },
      {
        id: 'q3-5',
        question: 'What is the purpose of document control under Clause 7.5?',
        options: [
          'To ensure documented information is available, suitable, protected, and version-controlled',
          'To hide documents from auditors',
          'To make photocopying expensive',
          'To prevent anyone from reading instructions'
        ],
        correctIndex: 0,
        explanation: 'Document control ensures accurate, current, and protected information.',
        clause: 'Clause 7.5'
      },
      {
        id: 'q3-6',
        question: 'Why must training effectiveness be evaluated (Clause 7.2)?',
        options: [
          'To verify that trainees have genuinely acquired the required skills and knowledge',
          'To punish employees who fail tests',
          'To justify training department budgets',
          'To fill out extra forms'
        ],
        correctIndex: 0,
        explanation: 'Evaluation confirms that training successfully achieved its competence goals.',
        clause: 'Clause 7.2'
      },
      {
        id: 'q3-7',
        question: 'What does infrastructure include under Clause 7.1?',
        options: [
          'Buildings, equipment, hardware, software, and supporting services',
          'Only paper stationery',
          'Employee personal vehicles',
          'Outdoor landscaping plants'
        ],
        correctIndex: 0,
        explanation: 'Infrastructure covers all operational facilities and technical tools.',
        clause: 'Clause 7.1'
      },
      {
        id: 'q3-8',
        question: 'How are obsolete documents handled under Clause 7.5?',
        options: [
          'Prevented from unintended use and suitably identified if retained',
          'Left on shop floors for confusion',
          'Eaten by office pets',
          'Ignored completely'
        ],
        correctIndex: 0,
        explanation: 'Obsolete documents must be controlled to prevent accidental use.',
        clause: 'Clause 7.5'
      },
      {
        id: 'q3-9',
        question: 'Who is responsible for providing resources for the AMS (Clause 7.1)?',
        options: [
          'Top management',
          'The night shift janitor',
          'External audit interns',
          'Software hackers'
        ],
        correctIndex: 0,
        explanation: 'Top management is accountable for resource provision.',
        clause: 'Clause 7.1'
      },
      {
        id: 'q3-10',
        question: 'What evidence proves personnel competence for critical tasks?',
        options: [
          'Retained documented information such as qualifications, training records, and evaluations',
          'A verbal handshake',
          'A casual social media post',
          'A handwritten sticky note'
        ],
        correctIndex: 0,
        explanation: 'Auditors require documented evidence of competency.',
        clause: 'Clause 7.2'
      },
      {
        id: 'q3-11',
        question: 'Why is internal communication crucial for asset management?',
        options: [
          'To ensure cross-functional alignment between engineering, finance, and operations',
          'To spread office gossip',
          'To increase email inbox clutter',
          'To test server bandwidth limits'
        ],
        correctIndex: 0,
        explanation: 'Cross-functional communication ensures cohesive asset operations.',
        clause: 'Clause 7.4'
      },
      {
        id: 'q3-12',
        question: 'What is the overarching goal of Chapter 3 Support requirements?',
        options: [
          'To empower the organization with the people, tools, knowledge, and data needed to succeed',
          'To maximize administrative paperwork',
          'To slow down technical work',
          'To restrict tool access'
        ],
        correctIndex: 0,
        explanation: 'Support provides the essential operational backing for asset management.',
        clause: 'Clause 7'
      }
    ]
  },
  {
    id: 4,
    title: 'Chapter 4: The Operational Crucible',
    subtitle: 'Operation (Clause 8)',
    clauseRef: 'Clause 8',
    description: 'Execute operational planning and control, management of change, outsourcing, and lifecycle execution across 12 deep operational scenarios.',
    iconName: 'ShieldAlert',
    steps: [
      {
        id: 'c4-s1',
        title: 'Scene 1: Operational Planning and Control (Clause 8.1)',
        dialogues: [
          {
            id: 'd40',
            speaker: CHARACTERS.alex,
            text: 'Leo, we are starting the major overhaul of Turbine #3. Do we have our operating criteria and maintenance procedures locked in?',
            expression: 'thinking'
          },
          {
            id: 'd41',
            speaker: CHARACTERS.leo,
            text: 'Yes! Clause 8.1 requires operational planning and control: implementing processes, meeting criteria, and keeping documented info to prove control.',
            expression: 'happy'
          }
        ],
        question: 'Under ISO 55001 Clause 8.1, what must an organization establish for operational processes?',
        choices: [
          {
            id: 'ch40',
            text: 'Operating criteria, implementation of process control, and documented information to demonstrate processes have been carried out as planned.',
            isCorrect: true,
            feedback: 'Spot on! Clause 8.1 ensures day-to-day operations match design and safety standards.',
            xpGain: 100
          },
          {
            id: 'ch41',
            text: 'Just wing it and hope technicians figure it out on the fly.',
            isCorrect: false,
            feedback: 'Winged maintenance leads to catastrophic asset failures and safety incidents.',
            xpGain: 10
          }
        ]
      },
      {
        id: 'c4-s2',
        title: 'Scene 2: Management of Change (Clause 8.2)',
        dialogues: [
          {
            id: 'd42',
            speaker: CHARACTERS.vance,
            text: 'We need to swap out our old hydraulic valves for new electronic actuators on short notice.',
            expression: 'normal'
          },
          {
            id: 'c4-s2-d',
            speaker: CHARACTERS.alex,
            text: 'Hold on! Clause 8.2 (Management of Change) requires us to review potential consequences of changes and mitigate risks before altering critical assets.',
            expression: 'serious'
          }
        ],
        question: 'Why is Management of Change (MoC) critical under Clause 8.2?',
        choices: [
          {
            id: 'ch42',
            text: 'To control unintended consequences, review risks, and ensure asset integrity is not compromised by modifications.',
            isCorrect: true,
            feedback: 'Correct! Uncontrolled changes are a leading cause of industrial accidents.',
            xpGain: 100
          },
          {
            id: 'ch43',
            text: 'To make procurement take as long as humanly possible.',
            isCorrect: false,
            feedback: 'MoC is designed for safety and control, not bureaucratic delay.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c4-s3',
        title: 'Scene 3: Outsourcing Asset Activities (Clause 8.3)',
        dialogues: [
          {
            id: 'd44',
            speaker: CHARACTERS.leo,
            text: 'We just outsourced our chiller maintenance to an external contractor. Do we still retain accountability?',
            expression: 'thinking'
          },
          {
            id: 'd45',
            speaker: CHARACTERS.alex,
            text: 'Absolutely! Clause 8.3 states that outsourced processes must be controlled, but the organization retains ultimate accountability for asset performance and safety.',
            expression: 'happy'
          }
        ],
        question: 'When outsourcing asset management activities under Clause 8.3, what remains with the organization?',
        choices: [
          {
            id: 'ch44',
            text: 'Ultimate accountability for the conformity of the outsourced processes and asset outcomes.',
            isCorrect: true,
            feedback: 'Spot on! You can outsource the work, but you can never outsource ultimate accountability.',
            xpGain: 100
          },
          {
            id: 'ch45',
            text: 'Nothing. The contractor takes all legal and operational blame.',
            isCorrect: false,
            feedback: 'Incorrect. Regulatory bodies hold the asset owner accountable.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c4-s4',
        title: 'Scene 4: Asset Lifecycle Execution',
        dialogues: [
          {
            id: 'd46',
            speaker: CHARACTERS.maya,
            text: 'How do you manage assets from cradle to grave—acquisition, operation, maintenance, and disposal?',
            expression: 'normal'
          },
          {
            id: 'd47',
            speaker: CHARACTERS.alex,
            text: 'We track every asset through its lifecycle phases, ensuring optimal maintenance during operation and safe environmental disposal at end-of-life.',
            expression: 'happy'
          }
        ],
        question: 'What does lifecycle execution involve in ISO 55001?',
        choices: [
          {
            id: 'ch46',
            text: 'Managing assets across creation/acquisition, utilization, maintenance, renewal, and decommissioning/disposal.',
            isCorrect: true,
            feedback: 'Correct! Full lifecycle management maximizes return and minimizes risk.',
            xpGain: 100
          },
          {
            id: 'ch47',
            text: 'Only buying new machines and throwing old ones in the dumpster.',
            isCorrect: false,
            feedback: 'That ignores maintenance, lifecycle costing, and safe disposal regulations.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c4-s5',
        title: 'Scene 5: Preventive vs. Corrective Maintenance Strategy',
        dialogues: [
          {
            id: 'd48',
            speaker: CHARACTERS.leo,
            text: 'Should we wait for bearings to break or replace them proactively based on vibration analysis?',
            expression: 'thinking'
          },
          {
            id: 'd49',
            speaker: CHARACTERS.alex,
            text: 'ISO 55001 operational control favors condition-based and preventive maintenance over costly emergency breakdowns.',
            expression: 'happy'
          }
        ],
        question: 'Why prioritize preventive and predictive maintenance under operational control?',
        choices: [
          {
            id: 'ch48',
            text: 'To minimize unplanned downtime, reduce repair costs, and extend asset life.',
            isCorrect: true,
            feedback: 'Spot on! Proactive maintenance is vastly superior to reactive firefighting.',
            xpGain: 100
          },
          {
            id: 'ch49',
            text: 'To keep maintenance technicians perpetually busy.',
            isCorrect: false,
            feedback: 'Maintenance strategy is driven by reliability and cost efficiency.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c4-s6',
        title: 'Scene 6: Managing Critical Spares Inventory',
        dialogues: [
          {
            id: 'd50',
            speaker: CHARACTERS.vance,
            text: 'We ran out of spare turbine blades during last week emergency repair. How did that happen?',
            expression: 'serious'
          },
          {
            id: 'd51',
            speaker: CHARACTERS.alex,
            text: 'We need tighter inventory control and criticality grading for spare parts under operational planning.',
            expression: 'happy'
          }
        ],
        question: 'How should critical spare parts be managed operationally?',
        choices: [
          {
            id: 'ch50',
            text: 'Identified based on asset criticality, inventoried, inspected, and protected from degradation.',
            isCorrect: true,
            feedback: 'Correct! Critical spares prevent extended downtime during unexpected failures.',
            xpGain: 100
          },
          {
            id: 'ch51',
            text: 'Stashed randomly in dusty corners without tracking.',
            isCorrect: false,
            feedback: 'Untracked spares lead to stockouts when emergencies strike.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c4-s7',
        title: 'Scene 7: Contractor Performance Monitoring',
        dialogues: [
          {
            id: 'd52',
            speaker: CHARACTERS.maya,
            text: 'How do you verify that your outsourced maintenance contractors follow your safety and quality standards?',
            expression: 'normal'
          },
          {
            id: 'd53',
            speaker: CHARACTERS.alex,
            text: 'We conduct pre-qualification checks, supervise their work on site, and review performance KPIs quarterly.',
            expression: 'happy'
          }
        ],
        question: 'What is required when managing outsourced service providers (Clause 8.3)?',
        choices: [
          {
            id: 'ch52',
            text: 'Establish controls, communicate requirements, and monitor contractor performance against standards.',
            isCorrect: true,
            feedback: 'Spot on! Outsourcing requires rigorous oversight, not blind trust.',
            xpGain: 100
          },
          {
            id: 'ch53',
            text: 'Give them keys and hope for the best.',
            isCorrect: false,
            feedback: 'Unmonitored contractors present major operational and legal risks.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c4-s8',
        title: 'Scene 8: Operational Risk Mitigation in Hazardous Areas',
        dialogues: [
          {
            id: 'd54',
            speaker: CHARACTERS.leo,
            text: 'Hot work permits are needed before welding near fuel storage tanks.',
            expression: 'serious'
          },
          {
            id: 'd55',
            speaker: CHARACTERS.alex,
            text: 'Strict permit-to-work systems are mandatory operational controls to protect personnel and plant assets.',
            expression: 'happy'
          }
        ],
        question: 'Why are permit-to-work and safety controls essential in operational execution?',
        choices: [
          {
            id: 'ch54',
            text: 'To ensure high-risk activities are formally assessed, authorized, and executed with safety precautions.',
            isCorrect: true,
            feedback: 'Correct! Safety controls protect human life and prevent catastrophic asset destruction.',
            xpGain: 100
          },
          {
            id: 'ch55',
            text: 'To create unnecessary paperwork for welders.',
            isCorrect: false,
            feedback: 'Permit systems prevent fatal industrial accidents.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c4-s9',
        title: 'Scene 9: Managing Asset Data and Configuration',
        dialogues: [
          {
            id: 'd56',
            speaker: CHARACTERS.vance,
            text: 'Are our equipment engineering drawings up to date after last month modifications?',
            expression: 'normal'
          },
          {
            id: 'd57',
            speaker: CHARACTERS.alex,
            text: 'Configuration management requires updating all schematics, manuals, and asset register data immediately upon change.',
            expression: 'happy'
          }
        ],
        question: 'Why maintain accurate asset configuration data?',
        choices: [
          {
            id: 'ch56',
            text: 'To ensure technicians have accurate technical data for safe and effective maintenance.',
            isCorrect: true,
            feedback: 'Spot on! Outdated drawings lead to dangerous maintenance errors.',
            xpGain: 100
          },
          {
            id: 'ch57',
            text: 'It is just a nice-to-have archive.',
            isCorrect: false,
            feedback: 'Accurate data is critical for safe and efficient asset operation.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c4-s10',
        title: 'Scene 10: Decommissioning and Disposal Planning',
        dialogues: [
          {
            id: 'd58',
            speaker: CHARACTERS.leo,
            text: 'We are decommissioning old Boiler #1. How do we dispose of it safely?',
            expression: 'thinking'
          },
          {
            id: 'd59',
            speaker: CHARACTERS.alex,
            text: 'Disposal must follow environmental regulations, hazardous material handling laws, and asset retirement accounting protocols.',
            expression: 'happy'
          }
        ],
        question: 'What must be considered during asset decommissioning and disposal (Clause 8.1)?',
        choices: [
          {
            id: 'ch58',
            text: 'Environmental compliance, hazardous waste handling, residual value recovery, and safe removal.',
            isCorrect: true,
            feedback: 'Correct! Improper disposal creates severe environmental and legal liabilities.',
            xpGain: 100
          },
          {
            id: 'ch59',
            text: 'Pushing it into the nearest river at night.',
            isCorrect: false,
            feedback: 'Illegal dumping carries massive criminal penalties and environmental destruction.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c4-s11',
        title: 'Scene 11: Operational Review with Auditor Maya',
        dialogues: [
          {
            id: 'd60',
            speaker: CHARACTERS.maya,
            text: 'Your operational controls, change management logs, and contractor oversight procedures are exemplary.',
            expression: 'happy'
          },
          {
            id: 'd61',
            speaker: CHARACTERS.alex,
            text: 'Thank you Maya! Clause 8 execution is running like clockwork.',
            expression: 'happy'
          }
        ],
        question: 'What is the key takeaway of ISO 55001 Clause 8 Operation?',
        choices: [
          {
            id: 'ch60',
            text: 'Executing plans, controlling processes, managing change, and overseeing outsourced work reliably.',
            isCorrect: true,
            feedback: 'Spot on! Operation is where strategy meets the physical reality of assets.',
            xpGain: 100
          },
          {
            id: 'ch61',
            text: 'Letting machines run without supervision.',
            isCorrect: false,
            feedback: 'Unsupervised operations lead to catastrophic failures.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c4-s12',
        title: 'Scene 12: Chapter 4 Summary & Transition',
        dialogues: [
          {
            id: 'd62',
            speaker: CHARACTERS.maya,
            text: 'Brilliant execution in Chapter 4! You are ready for Chapter 5: Performance Evaluation.',
            expression: 'happy'
          }
        ],
        question: 'Ready to proceed to Chapter 5 Performance Evaluation?',
        choices: [
          {
            id: 'ch62',
            text: 'Complete Chapter 4 and advance to Chapter 5!',
            isCorrect: true,
            feedback: 'Great job completing Chapter 4!',
            xpGain: 150
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q4-1',
        question: 'What does ISO 55001 Clause 8.1 require for operational planning and control?',
        options: [
          'Establishing operating criteria, implementing process controls, and retaining documented information',
          'Guessing when maintenance is needed',
          'Ignoring equipment manuals',
          'Replacing all machines monthly'
        ],
        correctIndex: 0,
        explanation: 'Clause 8.1 mandates process control and documented evidence of execution.',
        clause: 'Clause 8.1'
      },
      {
        id: 'q4-2',
        question: 'What is the purpose of Management of Change (MoC) under Clause 8.2?',
        options: [
          'To review potential consequences of changes and mitigate risks before altering assets',
          'To stop all company innovation',
          'To make simple tasks complicated',
          'To increase equipment failure rates'
        ],
        correctIndex: 0,
        explanation: 'MoC ensures modifications do not introduce unintended vulnerabilities.',
        clause: 'Clause 8.2'
      },
      {
        id: 'q4-3',
        question: 'When an asset activity is outsourced (Clause 8.3), who retains ultimate accountability?',
        options: [
          'The organization itself',
          'The external contractor',
          'The software vendor',
          'Nobody'
        ],
        correctIndex: 0,
        explanation: 'Ultimate accountability cannot be outsourced under ISO 55001.',
        clause: 'Clause 8.3'
      },
      {
        id: 'q4-4',
        question: 'What does full asset lifecycle execution cover?',
        options: [
          'Acquisition, utilization, maintenance, renewal, and decommissioning/disposal',
          'Only the purchase transaction',
          'Only cleaning the floors',
          'Only painting exterior walls'
        ],
        correctIndex: 0,
        explanation: 'Lifecycle management spans from birth to retirement of assets.',
        clause: 'Clause 8.1'
      },
      {
        id: 'q4-5',
        question: 'Why favor preventive and predictive maintenance?',
        options: [
          'To minimize unplanned downtime, reduce costs, and maximize reliability',
          'To waste technician working hours',
          'To increase emergency repair bills',
          'To keep machines turned off'
        ],
        correctIndex: 0,
        explanation: 'Proactive maintenance prevents costly catastrophic failures.',
        clause: 'Clause 8.1'
      },
      {
        id: 'q4-6',
        question: 'How should critical spare parts be managed?',
        options: [
          'Inventoried, inspected, protected, and stocked based on criticality analysis',
          'Hidden in unmarked boxes',
          'Ordered only after a machine breaks',
          'Stored outdoors in rain'
        ],
        correctIndex: 0,
        explanation: 'Critical spares ensure rapid recovery from unexpected breakdowns.',
        clause: 'Clause 8.1'
      },
      {
        id: 'q4-7',
        question: 'What is required when overseeing outsourced service providers?',
        options: [
          'Controlling processes, communicating standards, and monitoring performance',
          'Trusting them blindly without checks',
          'Never speaking to contractors',
          'Paying them without reviewing invoices'
        ],
        correctIndex: 0,
        explanation: 'Outsourced processes require active oversight and control.',
        clause: 'Clause 8.3'
      },
      {
        id: 'q4-8',
        question: 'Why use permit-to-work systems for hazardous maintenance?',
        options: [
          'To formally assess risks and ensure safety precautions before dangerous work begins',
          'To delay work unnecessarily',
          'To collect signatures for scrap paper',
          'To increase insurance premiums'
        ],
        correctIndex: 0,
        explanation: 'Permit systems protect personnel and prevent dangerous incidents.',
        clause: 'Clause 8.1'
      },
      {
        id: 'q4-9',
        question: 'Why maintain accurate asset configuration data and drawings?',
        options: [
          'To provide technicians with accurate technical data for safe maintenance',
          'To fill database storage drives',
          'To confuse external auditors',
          'To increase printing costs'
        ],
        correctIndex: 0,
        explanation: 'Accurate data prevents dangerous operational and maintenance mistakes.',
        clause: 'Clause 8.1'
      },
      {
        id: 'q4-10',
        question: 'What must guide asset decommissioning and disposal?',
        options: [
          'Environmental regulations, hazardous waste protocols, and safe removal standards',
          'Throwing items into landfills secretly',
          'Leaving old machines in hallways',
          'Burning equipment on site'
        ],
        correctIndex: 0,
        explanation: 'Disposal must comply fully with environmental and legal standards.',
        clause: 'Clause 8.1'
      },
      {
        id: 'q4-11',
        question: 'What triggers a Management of Change (MoC) review?',
        options: [
          'Modifications to equipment, processes, software, or operating procedures',
          'Changing employee lunch breaks',
          'Buying new coffee mugs',
          'Cleaning office windows'
        ],
        correctIndex: 0,
        explanation: 'Any significant operational or asset modification requires MoC review.',
        clause: 'Clause 8.2'
      },
      {
        id: 'q4-12',
        question: 'What is the primary objective of Clause 8 Operation?',
        options: [
          'To execute asset management plans and controls effectively and safely day-to-day',
          'To write endless theoretical essays',
          'To abolish all operational activity',
          'To lock factory doors'
        ],
        correctIndex: 0,
        explanation: 'Clause 8 governs practical operational execution and control.',
        clause: 'Clause 8'
      }
    ]
  },
  {
    id: 5,
    title: 'Chapter 5: The Watchful Eye',
    subtitle: 'Performance Evaluation (Clause 9)',
    clauseRef: 'Clause 9',
    description: 'Master monitoring, measurement, analysis, evaluation, internal audit, and management review across 12 deep operational scenarios.',
    iconName: 'Compass',
    steps: [
      {
        id: 'c5-s1',
        title: 'Scene 1: Monitoring, Measurement, Analysis, and Evaluation (Clause 9.1)',
        dialogues: [
          {
            id: 'd50',
            speaker: CHARACTERS.alex,
            text: 'How do we know if our asset management objectives are actually being met?',
            expression: 'thinking'
          },
          {
            id: 'd51',
            speaker: CHARACTERS.leo,
            text: 'Clause 9.1 requires monitoring, measuring, analyzing, and evaluating asset performance, condition, and financial metrics regularly.',
            expression: 'happy'
          }
        ],
        question: 'Under ISO 55001 Clause 9.1, what must the organization monitor and measure?',
        choices: [
          {
            id: 'ch50',
            text: 'Asset performance, condition, risk, cost, and the effectiveness of the Asset Management System.',
            isCorrect: true,
            feedback: 'Spot on! You cannot improve what you do not measure.',
            xpGain: 100
          },
          {
            id: 'ch51',
            text: 'Only employee coffee consumption rates.',
            isCorrect: false,
            feedback: 'Coffee consumption has nothing to do with asset performance evaluation.',
            xpGain: 10
          }
        ]
      },
      {
        id: 'c5-s2',
        title: 'Scene 2: Internal Audit Program (Clause 9.2)',
        dialogues: [
          {
            id: 'd52',
            speaker: CHARACTERS.maya,
            text: 'Are your internal audits conducted at planned intervals to verify AMS conformance?',
            expression: 'normal'
          },
          {
            id: 'd53',
            speaker: CHARACTERS.alex,
            text: 'Yes Maya, we have an annual internal audit schedule covering all clauses and departments, conducted by certified, impartial internal auditors.',
            expression: 'happy'
          }
        ],
        question: 'What is required for the internal audit program under Clause 9.2?',
        choices: [
          {
            id: 'ch52',
            text: 'Conduct planned internal audits to provide information on whether the AMS conforms to requirements and is effectively implemented.',
            isCorrect: true,
            feedback: 'Correct! Internal audits are your vital early warning system before external certification audits.',
            xpGain: 100
          },
          {
            id: 'ch53',
            text: 'Auditing your own department and giving yourself a 100% grade.',
            isCorrect: false,
            feedback: 'Auditors must be objective and impartial; you cannot audit your own daily work.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c5-s3',
        title: 'Scene 3: Management Review (Clause 9.3)',
        dialogues: [
          {
            id: 'd54',
            speaker: CHARACTERS.vance,
            text: 'I am chairing our annual Management Review meeting next week. What agenda items are mandatory?',
            expression: 'normal'
          },
          {
            id: 'd55',
            speaker: CHARACTERS.alex,
            text: 'Clause 9.3 requires reviewing audit results, asset performance, achievement of objectives, risk updates, and resource adequacy.',
            expression: 'happy'
          }
        ],
        question: 'Who must conduct the Management Review under ISO 55001 Clause 9.3?',
        choices: [
          {
            id: 'ch54',
            text: 'Top management at planned intervals.',
            isCorrect: true,
            feedback: 'Spot on! Top management must personally review the AMS to ensure its continuing suitability, adequacy, and effectiveness.',
            xpGain: 100
          },
          {
            id: 'ch55',
            text: 'Junior interns during their lunch break.',
            isCorrect: false,
            feedback: 'Management review is an executive governance responsibility.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c5-s4',
        title: 'Scene 4: Calibration and Measurement Validity',
        dialogues: [
          {
            id: 'd56',
            speaker: CHARACTERS.leo,
            text: 'Our vibration sensors and pressure gauges must be calibrated against certified standards annually.',
            expression: 'serious'
          },
          {
            id: 'd57',
            speaker: CHARACTERS.alex,
            text: 'Clause 9.1 requires valid measurement equipment so our performance data is trustworthy.',
            expression: 'happy'
          }
        ],
        question: 'Why is calibration of monitoring equipment essential under Clause 9.1?',
        choices: [
          {
            id: 'ch56',
            text: 'To ensure measurement data is accurate, valid, and reliable for decision-making.',
            isCorrect: true,
            feedback: 'Correct! Uncalibrated sensors provide false data, leading to flawed asset decisions.',
            xpGain: 100
          },
          {
            id: 'ch57',
            text: 'To pay calibration vendor subscription fees.',
            isCorrect: false,
            feedback: 'Calibration ensures data integrity and operational safety.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c5-s5',
        title: 'Scene 5: Evaluating Asset Performance KPIs',
        dialogues: [
          {
            id: 'd58',
            speaker: CHARACTERS.vance,
            text: 'What key performance indicators (KPIs) do we track to evaluate asset health?',
            expression: 'normal'
          },
          {
            id: 'd59',
            speaker: CHARACTERS.alex,
            text: 'We track OEE, Mean Time Between Failures (MTBF), Mean Time To Repair (MTTR), and maintenance budget variance.',
            expression: 'happy'
          }
        ],
        question: 'What is the purpose of tracking asset performance KPIs (Clause 9.1)?',
        choices: [
          {
            id: 'ch58',
            text: 'To evaluate asset reliability, efficiency, and financial return against established objectives.',
            isCorrect: true,
            feedback: 'Spot on! KPIs provide objective metrics on asset management success.',
            xpGain: 100
          },
          {
            id: 'ch59',
            text: 'To decorate wall charts with colorful graphs.',
            isCorrect: false,
            feedback: 'KPIs drive operational improvements and executive decisions.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c5-s6',
        title: 'Scene 6: Impartiality in Internal Audits',
        dialogues: [
          {
            id: 'd60',
            speaker: CHARACTERS.maya,
            text: 'Leo, you are a senior reliability engineer. Can you audit your own maintenance department?',
            expression: 'normal'
          },
          {
            id: 'd61',
            speaker: CHARACTERS.leo,
            text: 'No Maya! Clause 9.2 states auditors shall not audit their own work to ensure objectivity and impartiality.',
            expression: 'happy'
          }
        ],
        question: 'Why is auditor impartiality mandatory during internal audits (Clause 9.2)?',
        choices: [
          {
            id: 'ch60',
            text: 'To ensure unbiased, objective evaluation without conflict of interest.',
            isCorrect: true,
            feedback: 'Correct! Impartiality ensures honest findings and genuine system improvement.',
            xpGain: 100
          },
          {
            id: 'ch61',
            text: 'To make auditing feel like a secret society.',
            isCorrect: false,
            feedback: 'Impartiality is fundamental to quality assurance auditing.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c5-s7',
        title: 'Scene 7: Reporting Audit Results to Management',
        dialogues: [
          {
            id: 'd62',
            speaker: CHARACTERS.leo,
            text: 'We finished the internal audit and found three minor non-conformities. Who should receive the report?',
            expression: 'thinking'
          },
          {
            id: 'd63',
            speaker: CHARACTERS.alex,
            text: 'Clause 9.2 requires reporting audit results to relevant management so corrective actions can be initiated promptly.',
            expression: 'happy'
          }
        ],
        question: 'What must happen with internal audit results under Clause 9.2?',
        choices: [
          {
            id: 'ch62',
            text: 'Reported to relevant management and retained as documented information.',
            isCorrect: true,
            feedback: 'Spot on! Audit results must trigger corrective actions and management visibility.',
            xpGain: 100
          },
          {
            id: 'ch63',
            text: 'Shredded immediately to protect feelings.',
            isCorrect: false,
            feedback: 'Shredding audit reports violates ISO compliance and hides non-conformities.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c5-s8',
        title: 'Scene 8: Management Review Outputs',
        dialogues: [
          {
            id: 'd64',
            speaker: CHARACTERS.vance,
            text: 'Our Management Review meeting just concluded. What outputs must we record?',
            expression: 'normal'
          },
          {
            id: 'd65',
            speaker: CHARACTERS.alex,
            text: 'Clause 9.3 requires decisions and actions related to continual improvement, resource needs, and policy changes.',
            expression: 'happy'
          }
        ],
        question: 'What must be retained as documented information from the Management Review (Clause 9.3)?',
        choices: [
          {
            id: 'ch64',
            text: 'Decisions and actions related to continual improvement opportunities and resource needs.',
            isCorrect: true,
            feedback: 'Correct! Management review outputs drive resource allocation and strategic evolution.',
            xpGain: 100
          },
          {
            id: 'ch65',
            text: 'Only the catering invoice from lunch.',
            isCorrect: false,
            feedback: 'Reviews must document strategic decisions, resource approvals, and improvement actions.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c5-s9',
        title: 'Scene 9: Evaluating Risk Management Effectiveness',
        dialogues: [
          {
            id: 'd66',
            speaker: CHARACTERS.maya,
            text: 'How do you evaluate whether your risk mitigation actions from Clause 6 actually reduced failures?',
            expression: 'normal'
          },
          {
            id: 'd67',
            speaker: CHARACTERS.alex,
            text: 'We analyze failure trends and risk register scores year-over-year under our Clause 9 performance evaluation.',
            expression: 'happy'
          }
        ],
        question: 'Why evaluate risk management effectiveness during performance evaluation?',
        choices: [
          {
            id: 'ch66',
            text: 'To verify that risk controls are working as intended and exposures are declining.',
            isCorrect: true,
            feedback: 'Spot on! Risk evaluation closes the loop on planning and execution.',
            xpGain: 100
          },
          {
            id: 'ch67',
            text: 'To invent new risks for fun.',
            isCorrect: false,
            feedback: 'Evaluation ensures mitigation efforts deliver real-world risk reduction.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c5-s10',
        title: 'Scene 10: Stakeholder Satisfaction Monitoring',
        dialogues: [
          {
            id: 'd68',
            speaker: CHARACTERS.vance,
            text: 'Are our internal production departments satisfied with equipment reliability?',
            expression: 'normal'
          },
          {
            id: 'd69',
            speaker: CHARACTERS.alex,
            text: 'We survey internal stakeholders and monitor asset availability metrics to gauge overall satisfaction.',
            expression: 'happy'
          }
        ],
        question: 'Why monitor stakeholder satisfaction under Clause 9.1?',
        choices: [
          {
            id: 'ch68',
            text: 'To ensure asset management outcomes meet stakeholder requirements and expectations.',
            isCorrect: true,
            feedback: 'Correct! Stakeholder alignment is a core principle of ISO 55001 value realization.',
            xpGain: 100
          },
          {
            id: 'ch69',
            text: 'To collect compliments for executive egos.',
            isCorrect: false,
            feedback: 'Stakeholder monitoring identifies service gaps and improvement areas.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c5-s11',
        title: 'Scene 11: Audit Readiness Review with Maya',
        dialogues: [
          {
            id: 'd70',
            speaker: CHARACTERS.maya,
            text: 'Monitoring logs, internal audit reports, and management review minutes are all stellar. You have mastered Clause 9!',
            expression: 'happy'
          },
          {
            id: 'd71',
            speaker: CHARACTERS.alex,
            text: 'Thank you Maya! Our performance evaluation system is robust and transparent.',
            expression: 'happy'
          }
        ],
        question: 'What is the culmination of Clause 9 Performance Evaluation?',
        choices: [
          {
            id: 'ch70',
            text: 'Comprehensive measurement, objective internal audits, and executive management review.',
            isCorrect: true,
            feedback: 'Spot on! Performance evaluation ensures the AMS remains healthy and effective.',
            xpGain: 100
          },
          {
            id: 'ch71',
            text: 'Closing down the evaluation department.',
            isCorrect: false,
            feedback: 'Performance evaluation is a continuous ongoing requirement.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c5-s12',
        title: 'Scene 12: Chapter 5 Summary & Transition',
        dialogues: [
          {
            id: 'd72',
            speaker: CHARACTERS.maya,
            text: 'Brilliant performance evaluation! You are ready for Chapter 6: Improvement and Certification.',
            expression: 'happy'
          }
        ],
        question: 'Ready to proceed to Chapter 6 Improvement & Certification?',
        choices: [
          {
            id: 'ch72',
            text: 'Complete Chapter 5 and advance to Chapter 6!',
            isCorrect: true,
            feedback: 'Great job completing Chapter 5!',
            xpGain: 150
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q5-1',
        question: 'What does ISO 55001 Clause 9.1 require regarding monitoring and measurement?',
        options: [
          'Monitor, measure, analyze, and evaluate asset performance, condition, and financial metrics',
          'Only check office room temperatures',
          'Count paperclips in desk drawers',
          'Guess equipment lifespan'
        ],
        correctIndex: 0,
        explanation: 'Clause 9.1 governs comprehensive performance and condition monitoring.',
        clause: 'Clause 9.1'
      },
      {
        id: 'q5-2',
        question: 'Why must internal auditors be impartial under Clause 9.2?',
        options: [
          'To ensure unbiased, objective evaluation without conflict of interest',
          'To make auditors feel important',
          'To slow down the manufacturing process',
          'It is not important; anyone can audit their own work.'
        ],
        correctIndex: 0,
        explanation: 'Internal auditors shall be objective and impartial to ensure honest findings.',
        clause: 'Clause 9.2'
      },
      {
        id: 'q5-3',
        question: 'Who conducts the Management Review under Clause 9.3?',
        options: [
          'The external auditor',
          'Top management',
          'Junior interns',
          'The IT helpdesk'
        ],
        correctIndex: 1,
        explanation: 'Top management reviews the organizations asset management system at planned intervals.',
        clause: 'Clause 9.3'
      },
      {
        id: 'q5-4',
        question: 'Why is calibration of monitoring equipment necessary under Clause 9.1?',
        options: [
          'To ensure measurement data is accurate, valid, and reliable',
          'To increase vendor invoice totals',
          'To make sensors look shiny',
          'To slow down operations'
        ],
        correctIndex: 0,
        explanation: 'Calibration ensures trustworthiness of performance data.',
        clause: 'Clause 9.1'
      },
      {
        id: 'q5-5',
        question: 'What is the purpose of tracking asset KPIs like MTBF and OEE?',
        options: [
          'To evaluate asset reliability, efficiency, and financial return',
          'To decorate report covers',
          'To penalize operators',
          'To confuse executives'
        ],
        correctIndex: 0,
        explanation: 'KPIs provide quantitative metrics on asset health and management success.',
        clause: 'Clause 9.1'
      },
      {
        id: 'q5-6',
        question: 'What frequency is required for internal audits under Clause 9.2?',
        options: [
          'At planned intervals to ensure the AMS conforms to requirements and is effectively implemented',
          'Once every 50 years',
          'Only when equipment explodes',
          'Never'
        ],
        correctIndex: 0,
        explanation: 'Internal audits must occur at planned intervals.',
        clause: 'Clause 9.2'
      },
      {
        id: 'q5-7',
        question: 'What happens to internal audit results?',
        options: [
          'Reported to relevant management and retained as documented information',
          'Thrown in the recycling bin',
          'Posted on public billboards',
          'Mailed to competitors'
        ],
        correctIndex: 0,
        explanation: 'Audit results must inform management and trigger corrective actions.',
        clause: 'Clause 9.2'
      },
      {
        id: 'q5-8',
        question: 'What must be documented during Management Review (Clause 9.3)?',
        options: [
          'Decisions and actions related to continual improvement and resource needs',
          'Movie reviews',
          'Grocery shopping lists',
          'Weather forecasts'
        ],
        correctIndex: 0,
        explanation: 'Management review outputs must be retained as documented information.',
        clause: 'Clause 9.3'
      },
      {
        id: 'q5-9',
        question: 'Can top management delegate the Management Review responsibility?',
        options: [
          'No, top management must personally review the AMS',
          'Yes, to any random intern',
          'Yes, to external caterers',
          'Only on holidays'
        ],
        correctIndex: 0,
        explanation: 'Management review is an executive leadership responsibility.',
        clause: 'Clause 9.3'
      },
      {
        id: 'q5-10',
        question: 'Why evaluate risk management effectiveness during performance evaluation?',
        options: [
          'To verify that risk controls are working and exposures are declining',
          'To create unnecessary paperwork',
          'To increase insurance rates',
          'To confuse technicians'
        ],
        correctIndex: 0,
        explanation: 'Evaluation verifies the success of risk mitigation strategies.',
        clause: 'Clause 9.1'
      },
      {
        id: 'q5-11',
        question: 'What is the primary benefit of a rigorous internal audit program?',
        options: [
          'Identifying non-conformities and improvement opportunities before external certification audits',
          'Finding people to fire',
          'Slowing down production schedules',
          'Increasing administrative overhead'
        ],
        correctIndex: 0,
        explanation: 'Internal audits catch issues proactively before external audit scrutiny.',
        clause: 'Clause 9.2'
      },
      {
        id: 'q5-12',
        question: 'What is the ultimate goal of Clause 9 Performance Evaluation?',
        options: [
          'Ensuring the AMS is performing effectively, conforming to ISO 55001, and delivering value',
          'Maximizing paper consumption',
          'Creating endless meeting schedules',
          'Eliminating all measurement tools'
        ],
        correctIndex: 0,
        explanation: 'Performance evaluation ensures ongoing AMS health and value realization.',
        clause: 'Clause 9'
      }
    ]
  },
  {
    id: 6,
    title: 'Chapter 6: The Evolution & Certification',
    subtitle: 'Improvement (Clause 10) & Final Audit',
    clauseRef: 'Clause 10',
    description: 'Handle non-conformities, corrective actions, continual improvement, and pass the final ISO 55001 Certification Audit across 12 deep operational scenarios.',
    iconName: 'Award',
    steps: [
      {
        id: 'c6-s1',
        title: 'Scene 1: Nonconformity and Corrective Action (Clause 10.1)',
        interactiveType: 'car-resolver',
        dialogues: [
          {
            id: 'd60',
            speaker: CHARACTERS.maya,
            text: 'During my audit, I found that safety valves on Tank #2 were not inspected on schedule. This is a non-conformity.',
            expression: 'serious'
          },
          {
            id: 'd61',
            speaker: CHARACTERS.alex,
            text: 'Under Clause 10.1, we will immediately react to control it, evaluate the root cause using the "5 Whys" method, and implement corrective actions so it never happens again.',
            expression: 'happy'
          }
        ],
        question: 'When a non-conformity occurs under Clause 10.1, what is the correct sequence of actions?',
        choices: [
          {
            id: 'ch60',
            text: 'React to the non-conformity, take action to control/correct it, evaluate root cause, implement corrective action, and review effectiveness.',
            isCorrect: true,
            feedback: 'Spot on! Corrective action requires root cause analysis, not just putting a band-aid on the symptom.',
            xpGain: 100
          },
          {
            id: 'ch61',
            text: 'Hide the non-conformity report and hope the auditor forgets about it.',
            isCorrect: false,
            feedback: 'Hiding findings leads to major audit failure and loss of certification.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c6-s2',
        title: 'Scene 2: Continual Improvement (Clause 10.2)',
        dialogues: [
          {
            id: 'd62',
            speaker: CHARACTERS.vance,
            text: 'We passed our audit with zero major non-conformities! Does this mean we can stop improving now?',
            expression: 'normal'
          },
          {
            id: 'd63',
            speaker: CHARACTERS.alex,
            text: 'Never! Clause 10.2 demands continual improvement. We must continually enhance the suitability, adequacy, and effectiveness of the AMS.',
            expression: 'happy'
          }
        ],
        question: 'What does ISO 55001 mean by Continual Improvement (Clause 10.2)?',
        choices: [
          {
            id: 'ch62',
            text: 'A recurring activity to enhance performance across the asset management system and asset portfolio.',
            isCorrect: true,
            feedback: 'Correct! Excellence is a continuous journey, not a static destination.',
            xpGain: 100
          },
          {
            id: 'ch63',
            text: 'Changing company logos every week.',
            isCorrect: false,
            feedback: 'Cosmetic changes have nothing to do with ISO 55001 continual improvement.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c6-s3',
        title: 'Scene 3: Root Cause Analysis Depth',
        dialogues: [
          {
            id: 'd64',
            speaker: CHARACTERS.leo,
            text: 'Why did the pump seal fail? Is it enough to just replace the seal?',
            expression: 'thinking'
          },
          {
            id: 'd65',
            speaker: CHARACTERS.alex,
            text: 'No! Clause 10.1 requires root cause investigation. We found the root cause was incorrect lubricant viscosity supplied last month.',
            expression: 'happy'
          }
        ],
        question: 'Why is investigating the root cause vital in corrective action?',
        choices: [
          {
            id: 'ch64',
            text: 'To eliminate the underlying source of the problem and prevent recurrence.',
            isCorrect: true,
            feedback: 'Spot on! Treating symptoms without finding root causes guarantees repeat failures.',
            xpGain: 100
          },
          {
            id: 'ch65',
            text: 'To assign blame to specific individuals.',
            isCorrect: false,
            feedback: 'Corrective action focuses on systemic process fixes, not scapegoating.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c6-s4',
        title: 'Scene 4: Preventive Actions & Risk Reduction',
        dialogues: [
          {
            id: 'd66',
            speaker: CHARACTERS.leo,
            text: 'Can we fix potential vulnerabilities before they turn into actual non-conformities?',
            expression: 'thinking'
          },
          {
            id: 'd67',
            speaker: CHARACTERS.alex,
            text: 'Yes! Proactive risk reduction and preventive actions are key components of continual improvement under Clause 10.',
            expression: 'happy'
          }
        ],
        question: 'What is the benefit of taking preventive action before non-conformity occurs?',
        choices: [
          {
            id: 'ch66',
            text: 'Eliminating potential failures before they disrupt operations or cause safety hazards.',
            isCorrect: true,
            feedback: 'Correct! Prevention is always cheaper and safer than reactive firefighting.',
            xpGain: 100
          },
          {
            id: 'ch67',
            text: 'It generates unnecessary work.',
            isCorrect: false,
            feedback: 'Preventive action saves massive downtime and repair costs.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c6-s5',
        title: 'Scene 5: Reviewing Corrective Action Effectiveness',
        dialogues: [
          {
            id: 'd68',
            speaker: CHARACTERS.maya,
            text: 'How do you verify that your corrective action for Tank #2 actually worked six months later?',
            expression: 'normal'
          },
          {
            id: 'd69',
            speaker: CHARACTERS.alex,
            text: 'We review audit logs and inspection records to confirm zero recurrence of the issue.',
            expression: 'happy'
          }
        ],
        question: 'Why must corrective action effectiveness be reviewed (Clause 10.1)?',
        choices: [
          {
            id: 'ch68',
            text: 'To verify that the corrective action successfully eliminated the root cause and prevented recurrence.',
            isCorrect: true,
            feedback: 'Spot on! Closing the loop proves the corrective action was effective.',
            xpGain: 100
          },
          {
            id: 'ch69',
            text: 'Just to satisfy auditor curiosity.',
            isCorrect: false,
            feedback: 'Effectiveness review ensures organizational learning and reliability.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c6-s6',
        title: 'Scene 6: Fostering a Culture of Innovation',
        dialogues: [
          {
            id: 'd70',
            speaker: CHARACTERS.vance,
            text: 'How can our technicians contribute to continual improvement?',
            expression: 'normal'
          },
          {
            id: 'd71',
            speaker: CHARACTERS.alex,
            text: 'By submitting Kaizen improvement suggestions, reporting near-misses, and proposing efficiency upgrades.',
            expression: 'happy'
          }
        ],
        question: 'How does staff engagement drive continual improvement (Clause 10.2)?',
        choices: [
          {
            id: 'ch70',
            text: 'Frontline workers often spot the best optimization ideas and process enhancements.',
            isCorrect: true,
            feedback: 'Correct! Empowering frontline staff supercharges continual improvement.',
            xpGain: 100
          },
          {
            id: 'ch71',
            text: 'Workers should only follow orders and never suggest improvements.',
            isCorrect: false,
            feedback: 'Top-down dictatorship stifles innovation and continuous improvement.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c6-s7',
        title: 'Scene 7: Updating Risks and Opportunities After Improvements',
        dialogues: [
          {
            id: 'd72',
            speaker: CHARACTERS.leo,
            text: 'When we upgrade our assets, do we need to update our risk register?',
            expression: 'thinking'
          },
          {
            id: 'd73',
            speaker: CHARACTERS.alex,
            text: 'Absolutely. Continual improvement often changes our risk profile, so risks and opportunities must be updated accordingly.',
            expression: 'happy'
          }
        ],
        question: 'Why update risk assessments following continual improvements?',
        choices: [
          {
            id: 'ch72',
            text: 'To reflect new risk levels, retired hazards, and newly unlocked opportunities.',
            isCorrect: true,
            feedback: 'Spot on! Risk registers must remain dynamic and up to date.',
            xpGain: 100
          },
          {
            id: 'ch73',
            text: 'To create double paperwork.',
            isCorrect: false,
            feedback: 'Dynamic risk updating keeps safety and planning accurate.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c6-s8',
        title: 'Scene 8: Preparing for the Final Stage 2 Audit',
        dialogues: [
          {
            id: 'd74',
            speaker: CHARACTERS.maya,
            text: 'Team Apex Industries, I am ready to conduct the final Stage 2 ISO 55001 Certification Audit across all clauses.',
            expression: 'normal'
          },
          {
            id: 'd75',
            speaker: CHARACTERS.vance,
            text: 'We are ready! Our context, planning, support, operation, performance evaluation, and improvement systems are fully operational.',
            expression: 'happy'
          }
        ],
        question: 'What is evaluated during the final ISO 55001 Stage 2 Certification Audit?',
        choices: [
          {
            id: 'ch74',
            text: 'The full implementation and operational effectiveness of the entire Asset Management System (Clauses 4-10).',
            isCorrect: true,
            feedback: 'Correct! Stage 2 tests whether your AMS is fully alive and functioning in practice.',
            xpGain: 100
          },
          {
            id: 'ch75',
            text: 'Only how many coffee mugs are on desks.',
            isCorrect: false,
            feedback: 'Stage 2 is a rigorous audit of all management system clauses and operational practices.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c6-s9',
        title: 'Scene 9: Resolving Final Audit Findings',
        dialogues: [
          {
            id: 'd76',
            speaker: CHARACTERS.maya,
            text: 'I found one minor observation regarding calibration tag labeling. Can you correct it immediately?',
            expression: 'normal'
          },
          {
            id: 'd77',
            speaker: CHARACTERS.alex,
            text: 'Done! Tags updated and verified within 15 minutes, adhering to Clause 10.1 corrective action.',
            expression: 'happy'
          }
        ],
        question: 'How should minor audit findings be handled during certification?',
        choices: [
          {
            id: 'ch76',
            text: 'Promptly corrected and verified by the auditor before final certificate issuance.',
            isCorrect: true,
            feedback: 'Spot on! Swift resolution of minor observations paves the way for certification success.',
            xpGain: 100
          },
          {
            id: 'ch77',
            text: 'Argue with the auditor and refuse to make changes.',
            isCorrect: false,
            feedback: 'Argumentative resistance delays or halts certification.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c6-s10',
        title: 'Scene 10: Reflecting on the ISO Journey',
        dialogues: [
          {
            id: 'd78',
            speaker: CHARACTERS.leo,
            text: 'Remember when Turbine #3 seized up in Chapter 1? Look at our plant now—smooth, reliable, and predictable.',
            expression: 'happy'
          },
          {
            id: 'd79',
            speaker: CHARACTERS.alex,
            text: 'That is the power of ISO 55001. Moving from reactive firefighting to strategic value realization.',
            expression: 'happy'
          }
        ],
        question: 'What is the ultimate transformation achieved through ISO 55001 implementation?',
        choices: [
          {
            id: 'ch78',
            text: 'Transforming asset management from reactive maintenance into a proactive value-generating strategic system.',
            isCorrect: true,
            feedback: 'Correct! Asset management is about unlocking sustainable organizational value.',
            xpGain: 100
          },
          {
            id: 'ch79',
            text: 'Creating mountains of useless paperwork.',
            isCorrect: false,
            feedback: 'ISO 55001 eliminates chaos and replaces it with structured excellence.',
            xpGain: 0
          }
        ]
      },
      {
        id: 'c6-s11',
        title: 'Scene 11: The Certification Award Ceremony',
        dialogues: [
          {
            id: 'd80',
            speaker: CHARACTERS.maya,
            text: 'Director Vance, Alex, Leo, and team. Your Asset Management System fully conforms to ISO 55001:2014. I officially award you your certification!',
            expression: 'happy'
          },
          {
            id: 'd81',
            speaker: CHARACTERS.vance,
            text: 'We did it! Apex Industries is officially ISO 55001 Certified!',
            expression: 'happy'
          }
        ],
        question: 'Congratulations! You have successfully completed all 6 chapters and mastered ISO 55001.',
        choices: [
          {
            id: 'ch80',
            text: 'Claim ISO 55001 Master Credential & Complete Simulation!',
            isCorrect: true,
            feedback: 'Phenomenal job! You have achieved ISO 55001 Master status.',
            xpGain: 300
          }
        ]
      },
      {
        id: 'c6-s12',
        title: 'Scene 12: Simulation Completion & Mastery',
        dialogues: [
          {
            id: 'd82',
            speaker: CHARACTERS.alex,
            text: 'Thank you for guiding Apex Industries to excellence. You are now a certified Asset Management Master!',
            expression: 'happy'
          }
        ],
        question: 'Ready to review your final mastery exam and certificate?',
        choices: [
          {
            id: 'ch82',
            text: 'View Certificate and Master Summary!',
            isCorrect: true,
            feedback: 'Incredible achievement!',
            xpGain: 200
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q6-1',
        question: 'What is the primary purpose of root cause analysis when handling a non-conformity (Clause 10.1)?',
        options: [
          'To find out why the failure happened so corrective action prevents recurrence',
          'To blame someone and punish them',
          'To fill out extra paperwork',
          'To slow down production'
        ],
        correctIndex: 0,
        explanation: 'Root cause analysis ensures corrective actions eliminate the underlying cause, preventing recurrence.',
        clause: 'Clause 10.1'
      },
      {
        id: 'q6-2',
        question: 'Does ISO 55001 certification last forever without review?',
        options: [
          'Yes, once certified you never have to do anything again',
          'No, organizations undergo periodic surveillance audits and recertification audits to ensure continual improvement and compliance',
          'Only if you pay an annual tip',
          'It expires every 3 weeks'
        ],
        correctIndex: 1,
        explanation: 'Certification requires ongoing surveillance audits and recertification cycles.',
        clause: 'Clause 9 & 10'
      },
      {
        id: 'q6-3',
        question: 'What is the overarching goal of the ISO 55001 standard?',
        options: [
          'To help organizations realize value from assets while managing risk and cost',
          'To eliminate all physical assets on Earth',
          'To replace human workers with robots',
          'To sell expensive consulting binders'
        ],
        correctIndex: 0,
        explanation: 'ISO 55001 is designed to help organizations realize value from their assets effectively.',
        clause: 'Introduction & Scope'
      },
      {
        id: 'q6-4',
        question: 'What does Continual Improvement (Clause 10.2) require?',
        options: [
          'A recurring activity to enhance performance across the AMS and asset portfolio',
          'Changing company logos weekly',
          'Never updating anything',
          'Firing staff annually'
        ],
        correctIndex: 0,
        explanation: 'Continual improvement is an ongoing commitment to enhance AMS performance.',
        clause: 'Clause 10.2'
      },
      {
        id: 'q6-5',
        question: 'Why must corrective action effectiveness be verified?',
        options: [
          'To confirm that the root cause was successfully eliminated and the issue will not recur',
          'To create more administrative tasks',
          'To annoy department heads',
          'To waste time'
        ],
        correctIndex: 0,
        explanation: 'Effectiveness review proves the corrective action worked in practice.',
        clause: 'Clause 10.1'
      },
      {
        id: 'q6-6',
        question: 'What is the role of frontline workers in continual improvement?',
        options: [
          'Submitting improvement ideas, reporting near-misses, and optimizing daily workflows',
          'Remaining silent and passive',
          'Only cleaning break rooms',
          'Writing external audit reports'
        ],
        correctIndex: 0,
        explanation: 'Frontline insights are invaluable for continual operational improvement.',
        clause: 'Clause 10.2'
      },
      {
        id: 'q6-7',
        question: 'What happens to risk registers after continual improvements are made?',
        options: [
          'Updated to reflect new risk levels, retired hazards, and unlocked opportunities',
          'Locked in a safe forever',
          'Deleted permanently',
          'Ignored completely'
        ],
        correctIndex: 0,
        explanation: 'Risk registers must remain dynamic and reflect current operational realities.',
        clause: 'Clause 6.1 / 10'
      },
      {
        id: 'q6-8',
        question: 'What is evaluated during the Stage 2 ISO 55001 Certification Audit?',
        options: [
          'Full implementation and operational effectiveness of the entire AMS across all clauses',
          'Only office decor',
          'Only CEO salary spreadsheets',
          'Parking lot cleanliness'
        ],
        correctIndex: 0,
        explanation: 'Stage 2 audits verify complete operational implementation of the AMS.',
        clause: 'Certification Process'
      },
      {
        id: 'q6-9',
        question: 'How should minor audit observations be resolved during certification?',
        options: [
          'Promptly corrected and verified by the auditor before final certificate issuance',
          'Ignored until the next decade',
          'Hidden from executive management',
          'Disputed aggressively'
        ],
        correctIndex: 0,
        explanation: 'Prompt correction of observations ensures smooth certification approval.',
        clause: 'Clause 10.1'
      },
      {
        id: 'q6-10',
        question: 'What is the primary cultural shift when moving to ISO 55001?',
        options: [
          'From reactive firefighting to proactive, risk-informed asset management',
          'From working to sleeping',
          'From digital systems to paper notes',
          'From planning to pure guesswork'
        ],
        correctIndex: 0,
        explanation: 'ISO 55001 replaces reactive firefighting with proactive strategic asset management.',
        clause: 'Introduction'
      },
      {
        id: 'q6-11',
        question: 'What is the benefit of ISO 55001 certification for an organization?',
        options: [
          'Enhanced reputation, reduced risk, optimized costs, and verified asset reliability',
          'Higher electricity bills',
          'Increased equipment breakdowns',
          'More regulatory fines'
        ],
        correctIndex: 0,
        explanation: 'Certification validates robust asset management and risk control.',
        clause: 'Benefits'
      },
      {
        id: 'q6-12',
        question: 'What is the final conclusion of the ISO 55001 masterclass journey?',
        options: [
          'Mastery of asset management principles, earning certification, and driving sustainable value',
          'Throwing away all standards',
          'Forgetting all operational rules',
          'Quitting your job'
        ],
        correctIndex: 0,
        explanation: 'Mastering ISO 55001 empowers sustainable asset value creation.',
        clause: 'Full Standard'
      }
    ]
  }
];
