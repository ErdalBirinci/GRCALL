import { Chapter, AspectItem, AuditItem } from '../types';

export const simulationChapters: Chapter[] = [
  {
    id: 1,
    title: "Chapter 1: The Awakening of Eco-Corp (Clauses 1-4)",
    clauseRange: "Clauses 1 - 4: Context of the Organization & Scope",
    summary: "Meet Alex, the newly appointed Environmental Officer at Apex Industrial Ltd. The factory is dumping chemical waste, and Blue River is foaming! Learn how to define the Scope, understand Context (PESTLE / SWOT), map Interested Parties, and establish EMS boundaries.",
    estimatedMinutes: 8,
    badgeName: "Context Commander",
    badgeIcon: "🌍",
    scenes: [
      {
        id: "s1_1",
        title: "The Foaming River Incident",
        subtitle: "Apex Industrial Ltd. - Monday Morning",
        backgroundMood: "factory",
        dialogues: [
          {
            id: "d1",
            speaker: "narrator",
            speakerName: "Narrator",
            avatar: "📜",
            expression: "neutral",
            text: "Welcome to Apex Industrial Ltd., a booming manufacturing plant making gearboxes and hydraulic pumps. But behind the shiny brochures lies a toxic reality..."
          },
          {
            id: "d2",
            speaker: "alex",
            speakerName: "Alex (Eco-Officer)",
            avatar: "👨‍🔬",
            expression: "surprised",
            text: "Good grief! Look at Blue River right behind our coolant discharge pipe! It looks like a bubble bath of industrial chemicals!"
          },
          {
            id: "carl",
            speaker: "carl",
            speakerName: "Carl (Operations Chief)",
            avatar: "👷‍♂️",
            expression: "neutral",
            text: "Relax, Alex! That's just standard machining suds. The regulators haven't knocked on our door in three years. Why panic now?"
          },
          {
            id: "d4",
            speaker: "alex",
            speakerName: "Alex",
            avatar: "👨‍🔬",
            expression: "determined",
            text: "Because, Carl, the fines under environmental laws can bankrupt us overnight, not to mention destroying our community reputation. We need ISO 14001:2015! And we need it yesterday!"
          }
        ],
        interactiveChoice: {
          question: "Alex wants to convince plant management to adopt ISO 14001. Where should Alex start according to Clause 4 (Context of the Organization)?",
          choices: [
            {
              id: "c1",
              text: "Immediately buy expensive solar panels without checking factory processes.",
              feedback: "Incorrect! Clause 4 requires understanding internal and external issues and interested parties first before throwing money at solutions.",
              isCorrect: false,
              points: 0,
              explanation: "ISO 14001 Clause 4 mandates determining external and internal issues relevant to your purpose and strategic direction."
            },
            {
              id: "c2",
              text: "Analyze internal/external issues, identify interested parties (regulators, neighbors, workers), and set the EMS scope.",
              feedback: "Spot on! That is the exact starting point of Clause 4: Context of the Organization.",
              isCorrect: true,
              points: 100,
              explanation: "Clause 4 sets the foundation by defining organizational context, interested parties' needs, and boundaries/applicability (Scope) of the EMS."
            },
            {
              id: "c3",
              text: "Wait for an environmental disaster to happen and respond reactively.",
              feedback: "Terrible idea! ISO 14001 is built on proactive risk management and continuous improvement, not reactive chaos.",
              isCorrect: false,
              points: 0,
              explanation: "Reactive approaches lead to severe legal liabilities and environmental harm."
            }
          ]
        }
      },
      {
        id: "s1_2",
        title: "Meeting the Board & Defining Scope",
        subtitle: "Boardroom Debate",
        backgroundMood: "office",
        dialogues: [
          {
            id: "d5",
            speaker: "brenda",
            speakerName: "Brenda (Managing Director)",
            avatar: "👩‍💼",
            expression: "concerned",
            text: "Alex, our major client in Germany is demanding ISO 14001 certification by end of year, or they walk. But what exactly is the 'Scope' of our EMS? Does it cover our warehouse across town?"
          },
          {
            id: "d6",
            speaker: "alex",
            speakerName: "Alex",
            avatar: "👨‍🔬",
            expression: "genius",
            text: "Brenda, the scope defines our physical boundaries, activities, products, and services. We must include the main plant AND the logistics warehouse because their forklift battery charging creates wastewater risks!"
          }
        ],
        interactiveChoice: {
          question: "What is a critical requirement when defining the Scope of an ISO 14001 EMS (Clause 4.3)?",
          choices: [
            {
              id: "sc1",
              text: "It can exclude any department that has high pollution risks to keep scores looking good.",
              feedback: "False! You cannot exclude activities, products, or services that can have an environmental impact.",
              isCorrect: false,
              points: 0,
              explanation: "The scope must not be used to exclude activities with significant environmental impacts."
            },
            {
              id: "sc2",
              text: "It must consider external and internal issues, compliance obligations, and organizational units/activities.",
              feedback: "Correct! The scope must accurately reflect all boundaries where the organization exerts control or influence.",
              isCorrect: true,
              points: 100,
              explanation: "Clause 4.3 requires boundaries and applicability of the EMS to be defined and documented."
            }
          ]
        }
      },
      {
        id: "s1_3",
        title: "Mapping Interested Parties (Clause 4.2)",
        subtitle: "Stakeholder Workshop",
        backgroundMood: "office",
        dialogues: [
          {
            id: "d7",
            speaker: "alex",
            speakerName: "Alex",
            avatar: "👨‍🔬",
            expression: "determined",
            text: "We need to list all 'Interested Parties' under Clause 4.2. Who cares about our environmental footprint?"
          },
          {
            id: "d8",
            speaker: "carl",
            speakerName: "Carl",
            avatar: "👷‍♂️",
            expression: "neutral",
            text: "Obviously the local environmental protection agency, our neighboring residents, our employees, and our investors!"
          }
        ],
        interactiveChoice: {
          question: "Once interested parties are identified under Clause 4.2, what must the organization determine regarding them?",
          choices: [
            {
              id: "ip1",
              text: "Their relevant needs and expectations (which of these become compliance obligations).",
              feedback: "Spot on! You must determine which of their expectations become compliance obligations.",
              isCorrect: true,
              points: 100,
              explanation: "Clause 4.2 requires determining relevant interested parties and their relevant requirements (needs and expectations)."
            },
            {
              id: "ip2",
              text: "Their favorite coffee brands and weekend hobbies.",
              feedback: "Irrelevant! Focus on environmental requirements and legal expectations.",
              isCorrect: false,
              points: 0,
              explanation: "Interested parties analysis focuses strictly on relevant environmental expectations and legal obligations."
            }
          ]
        }
      }
    ],
    quiz: [
      {
        id: "q1_1",
        question: "What does ISO 14001:2015 Clause 4 require an organization to determine first?",
        options: [
          "External and internal issues relevant to its purpose and environmental performance",
          "The exact brand of fire extinguishers to purchase",
          "The stock price forecast for the next 5 years",
          "Employee shoe size requirements"
        ],
        correctIndex: 0,
        explanation: "Clause 4.1 requires determining external and internal issues that affect the organization's ability to achieve intended outcomes of its EMS.",
        clauseRef: "Clause 4.1"
      },
      {
        id: "q1_2",
        question: "Who are 'Interested Parties' in the context of ISO 14001?",
        options: [
          "Only shareholders interested in dividends",
          "Person or organization that can affect, be affected by, or perceive themselves affected by environmental decisions (e.g. neighbors, regulators, employees, customers)",
          "Only government environmental inspectors",
          "External catering companies"
        ],
        correctIndex: 1,
        explanation: "Clause 4.2 defines interested parties broadly to include anyone affected by or affecting the organization's environmental performance.",
        clauseRef: "Clause 4.2"
      },
      {
        id: "q1_3",
        question: "Which high-level structure principle underpins ISO 14001:2015?",
        options: [
          "Plan-Do-Check-Act (PDCA)",
          "Trial and Error",
          "Strict Top-Down Dictatorship",
          "Zero Documentation"
        ],
        correctIndex: 0,
        explanation: "ISO 14001 follows the Annex SL High Level Structure, anchored firmly on the PDCA (Plan-Do-Check-Act) framework.",
        clauseRef: "Introduction"
      },
      {
        id: "q1_4",
        question: "Can an organization arbitrarily exclude critical manufacturing lines from its EMS Scope to avoid compliance?",
        options: [
          "Yes, management can choose any scope they like without justification",
          "No, the scope must not be used to exclude activities, products, or services that can have significant environmental impacts",
          "Only if the auditors agree to take a bribe",
          "Only during leap years"
        ],
        correctIndex: 1,
        explanation: "Clause 4.3 explicitly states that the scope must be available as documented information and must not mislead or exclude significant impacts.",
        clauseRef: "Clause 4.3"
      }
    ]
  },
  {
    id: 2,
    title: "Chapter 2: Leadership & Environmental Policy (Clause 5)",
    clauseRange: "Clause 5: Leadership, Commitment & Policy",
    summary: "Brenda must step up as CEO and sign the official Environmental Policy. No more greenwashing! Learn how top management accountability, organizational roles, and worker consultation are vital under Clause 5.",
    estimatedMinutes: 7,
    badgeName: "Green Leader",
    badgeIcon: "👑",
    scenes: [
      {
        id: "s2_1",
        title: "The CEO's Dilemma",
        subtitle: "Executive Office",
        backgroundMood: "office",
        dialogues: [
          {
            id: "d2_1",
            speaker: "brenda",
            speakerName: "Brenda",
            avatar: "👩‍💼",
            expression: "concerned",
            text: "Alex, I found a draft environmental policy that says 'We will sort our coffee cups sometimes.' Is that enough for ISO 14001?"
          },
          {
            id: "d2_2",
            speaker: "alex",
            speakerName: "Alex",
            avatar: "👨‍🔬",
            expression: "surprised",
            text: "Not even close, Brenda! Clause 5 requires top management to commit to protection of the environment, prevention of pollution, fulfillment of compliance obligations, and continuous improvement."
          }
        ],
        interactiveChoice: {
          question: "What is a mandatory commitment that must be included in the ISO 14001 Environmental Policy (Clause 5.2)?",
          choices: [
            {
              id: "p1",
              text: "Commitment to maximize shareholder quarterly dividends at all environmental costs.",
              feedback: "Incorrect! Profit cannot override environmental compliance in the policy.",
              isCorrect: false,
              points: 0,
              explanation: "The policy must include specific commitments to environmental protection and pollution prevention."
            },
            {
              id: "p2",
              text: "Commitment to protection of the environment, including prevention of pollution, and fulfillment of compliance obligations.",
              feedback: "Spot on! These are non-negotiable core pillars of Clause 5.2.",
              isCorrect: true,
              points: 100,
              explanation: "Clause 5.2 explicitly requires commitments to protection of the environment, pollution prevention, and compliance."
            }
          ]
        }
      },
      {
        id: "s2_2",
        title: "Assigning Roles & Responsibilities (Clause 5.3)",
        subtitle: "Plant Floor",
        backgroundMood: "factory",
        dialogues: [
          {
            id: "d2_3",
            speaker: "carl",
            speakerName: "Carl",
            avatar: "👷‍♂️",
            expression: "neutral",
            text: "Alex, everyone is busy making pumps. Who is actually responsible for ensuring the EMS conforms to ISO 14001 requirements?"
          },
          {
            id: "d2_4",
            speaker: "alex",
            speakerName: "Alex",
            avatar: "👨‍🔬",
            expression: "determined",
            text: "Top management must assign specific roles and responsibilities, but ultimate accountability remains with Brenda as CEO! Furthermore, we must empower workers to report hazards without fear."
          }
        ],
        interactiveChoice: {
          question: "Can top management delegate all environmental accountability to the junior environmental officer and walk away?",
          choices: [
            {
              id: "r1",
              text: "Yes, once assigned, the CEO has zero further responsibility.",
              feedback: "False! Clause 5.1 explicitly states top management shall demonstrate leadership and accountability for the effectiveness of the EMS.",
              isCorrect: false,
              points: 0,
              explanation: "Top management retains ultimate accountability for the EMS."
            },
            {
              id: "r2",
              text: "No, top management must take active accountability while delegating operational duties.",
              feedback: "Correct! Leadership accountability cannot be outsourced.",
              isCorrect: true,
              points: 100,
              explanation: "Clause 5.1 places accountability squarely on top management."
            }
          ]
        }
      }
    ],
    quiz: [
      {
        id: "q2_1",
        question: "Under Clause 5.1 (Leadership and Commitment), who bears ultimate accountability for the effectiveness of the EMS?",
        options: [
          "The junior environmental intern",
          "Top management (CEO, Board of Directors)",
          "The external certification auditor",
          "The local municipality"
        ],
        correctIndex: 1,
        explanation: "ISO 14001:2015 places strong emphasis on leadership accountability. Top management cannot delegate ultimate responsibility.",
        clauseRef: "Clause 5.1"
      },
      {
        id: "q2_2",
        question: "What must happen to the Environmental Policy after it is approved?",
        options: [
          "Lock it in a safe so no one steals the text",
          "Communicate it within the organization, make it available to interested parties, and keep it as documented information",
          "Translate it into ancient Latin",
          "Post it exclusively on the CEO's personal social media"
        ],
        correctIndex: 1,
        explanation: "Clause 5.2.2 requires the policy to be available as documented information, communicated within the organization, and available to interested parties.",
        clauseRef: "Clause 5.2"
      },
      {
        id: "q2_3",
        question: "Which of the following is NOT a required commitment in the ISO 14001 Environmental Policy?",
        options: [
          "Protection of the environment, including prevention of pollution",
          "Fulfillment of compliance obligations",
          "Continual improvement of the EMS to enhance environmental performance",
          "Guaranteed annual pay raise of 20% for all staff"
        ],
        correctIndex: 3,
        explanation: "Financial compensation is unrelated to ISO 14001 policy requirements. The policy focuses on environmental protection, compliance, and continual improvement.",
        clauseRef: "Clause 5.2"
      }
    ]
  },
  {
    id: 3,
    title: "Chapter 3: The Risk Matrix & Environmental Aspects (Clause 6)",
    clauseRange: "Clause 6: Planning - Aspects, Impacts & Risks",
    summary: "Welcome to the core heart of ISO 14001! Every factory action has an Environmental Aspect (cause) and an Environmental Impact (effect). Master significance evaluation, legal compliance obligations, and environmental objectives under Clause 6.",
    estimatedMinutes: 9,
    badgeName: "Aspect Master",
    badgeIcon: "⚡",
    scenes: [
      {
        id: "s3_1",
        title: "The Chemical Drum Mystery",
        subtitle: "Paint Shop & Storage Yard",
        backgroundMood: "warehouse",
        dialogues: [
          {
            id: "d3_1",
            speaker: "carl",
            speakerName: "Carl",
            avatar: "👷‍♂️",
            expression: "concerned",
            text: "Alex is always nagging about our solvent drums stored on bare concrete without secondary containment trays."
          },
          {
            id: "d3_2",
            speaker: "alex",
            speakerName: "Alex",
            avatar: "👨‍🔬",
            expression: "surprised",
            text: "Carl! That's an Environmental Aspect! The aspect is 'storage of liquid chemicals on unsealed ground', and the potential impact is 'soil and groundwater contamination'!"
          }
        ],
        interactiveChoice: {
          question: "How does ISO 14001 define an 'Environmental Aspect' (Clause 3.2.2)?",
          choices: [
            {
              id: "a1",
              text: "An element of an organization's activities, products, or services that interacts or can interact with the environment.",
              feedback: "Correct! That is the exact ISO definition.",
              isCorrect: true,
              points: 100,
              explanation: "Aspect = cause/interaction; Impact = change to the environment (positive or negative)."
            },
            {
              id: "a2",
              text: "The financial tax penalty received for polluting a river.",
              feedback: "Incorrect! That is a financial consequence, not an environmental aspect.",
              isCorrect: false,
              points: 0,
              explanation: "Aspects are the organizational activities that interact with the environment."
            }
          ]
        }
      },
      {
        id: "s3_2",
        title: "Compliance Obligations & Risk Assessment (Clause 6.1.3)",
        subtitle: "Compliance Office",
        backgroundMood: "office",
        dialogues: [
          {
            id: "d3_3",
            speaker: "alex",
            speakerName: "Alex",
            avatar: "👨‍🔬",
            expression: "determined",
            text: "Under Clause 6.1.3, we must maintain a comprehensive register of all legal and other compliance obligations. If the EPA sets a wastewater pH limit between 6.5 and 8.5, we must know it!"
          }
        ],
        interactiveChoice: {
          question: "What must an organization do with its 'Compliance Obligations' (Clause 6.1.3)?",
          choices: [
            {
              id: "co1",
              text: "Determine and have access to compliance obligations, and know how they apply to the organization.",
              feedback: "Spot on! Compliance obligations must be identified, accessed, and factored into the EMS.",
              isCorrect: true,
              points: 100,
              explanation: "Clause 6.1.3 requires determining compliance obligations and how they apply."
            },
            {
              id: "co2",
              text: "Ignore them unless local police show up with a warrant.",
              feedback: "Terrible! Non-compliance leads to criminal prosecution and fines.",
              isCorrect: false,
              points: 0,
              explanation: "Organizations must proactively manage compliance obligations."
            }
          ]
        }
      }
    ],
    quiz: [
      {
        id: "q3_1",
        question: "What is the difference between an Environmental Aspect and an Environmental Impact?",
        options: [
          "They are the exact same thing",
          "Aspect is the cause (activity/interaction); Impact is the resulting change to the environment (positive or negative)",
          "Impact is what we do; Aspect is what the government does",
          "Aspect is only for air pollution; Impact is only for water"
        ],
        correctIndex: 1,
        explanation: "Aspect = Cause (e.g. discharging wastewater); Impact = Effect (e.g. degradation of aquatic life).",
        clauseRef: "Clause 6.1.2"
      },
      {
        id: "q3_2",
        question: "What must an organization do with its 'Significant Environmental Aspects'?",
        options: [
          "Ignore them and pay insurance",
          "Manage them through operational controls, objectives, and emergency preparedness",
          "Hide them from the internal auditor",
          "Sell them to another factory"
        ],
        correctIndex: 1,
        explanation: "Significant aspects must be controlled, factored into objectives, and addressed in operational planning.",
        clauseRef: "Clause 6.1.2"
      },
      {
        id: "q3_3",
        question: "When evaluating environmental aspects, what life cycle stages should be considered (Clause 6.1.2)?",
        options: [
          "Only what happens inside the factory gates between 9 AM and 5 PM",
          "From raw material acquisition through design, production, transportation, use, treatment, and final disposal",
          "Only product packaging color",
          "Only employee commuting habits"
        ],
        correctIndex: 1,
        explanation: "Clause 6.1.2 requires taking a life cycle perspective when determining environmental aspects.",
        clauseRef: "Clause 6.1.2"
      }
    ]
  },
  {
    id: 4,
    title: "Chapter 4: Resources, Competence & Awareness (Clause 7)",
    clauseRange: "Clause 7: Support - Resources, Competence, Communication",
    summary: "Training day at Apex! Can Carl and the warehouse team learn proper spill kit deployment before the auditor arrives? Discover competency requirements, documented information control, and internal/external communication under Clause 7.",
    estimatedMinutes: 7,
    badgeName: "Eco Trainer",
    badgeIcon: "📚",
    scenes: [
      {
        id: "s4_1",
        title: "The Spill Kit Panic",
        subtitle: "Warehouse Zone B",
        backgroundMood: "warehouse",
        dialogues: [
          {
            id: "d4_1",
            speaker: "alex",
            speakerName: "Alex",
            avatar: "👨‍🔬",
            expression: "surprised",
            text: "Carl! Why is the emergency spill kit stuffed with old greasy rags and empty soda cans?"
          },
          {
            id: "d4_2",
            speaker: "carl",
            speakerName: "Carl",
            avatar: "👷‍♂️",
            expression: "surprised",
            text: "Oops... nobody told the night shift it was sacred equipment! They thought it was a trash bin."
          }
        ],
        interactiveChoice: {
          question: "Under Clause 7.2 (Competence), what is required for employees performing tasks that can cause significant environmental impacts?",
          choices: [
            {
              id: "cp1",
              text: "They must be competent on the basis of appropriate education, training, or experience, and we must retain records as evidence.",
              feedback: "Spot on! Competence must be proven and documented.",
              isCorrect: true,
              points: 100,
              explanation: "Clause 7.2 requires ensuring competence, providing training where necessary, and retaining appropriate documented information."
            },
            {
              id: "cp2",
              text: "They just need to promise they will be careful.",
              feedback: "Incorrect! Promises do not satisfy ISO 14001 competence verification.",
              isCorrect: false,
              points: 0,
              explanation: "Verifiable competence and training records are mandatory."
            }
          ]
        }
      },
      {
        id: "s4_2",
        title: "Documented Information Control (Clause 7.5)",
        subtitle: "Document Control Center",
        backgroundMood: "office",
        dialogues: [
          {
            id: "d4_3",
            speaker: "alex",
            speakerName: "Alex",
            avatar: "👨‍🔬",
            expression: "genius",
            text: "Clause 7.5 requires us to control our documented information. Every procedure must have version numbers, approval sign-offs, and secure backups so no one edits SOPs on random sticky notes!"
          }
        ],
        interactiveChoice: {
          question: "What is essential for controlling documented information in an EMS?",
          choices: [
            {
              id: "di1",
              text: "Ensuring adequate identification, format, review/approval for suitability, and protection from loss or unauthorized alteration.",
              feedback: "Correct! Documented information control ensures integrity and availability.",
              isCorrect: true,
              points: 100,
              explanation: "Clause 7.5 specifies creation, update, and control of documented information."
            },
            {
              id: "di2",
              text: "Writing procedures in invisible ink on factory walls.",
              feedback: "Ridiculous! Procedures must be legible and accessible.",
              isCorrect: false,
              points: 0,
              explanation: "Legibility, version control, and protection are mandatory."
            }
          ]
        }
      }
    ],
    quiz: [
      {
        id: "q4_1",
        question: "What does ISO 14001:2015 mean by 'Documented Information'?",
        options: [
          "Only paper documents signed in purple ink",
          "Information required to be controlled and maintained by the organization (includes digital files, procedures, logs, manuals)",
          "Personal diaries of the cleaning staff",
          "Marketing flyers distributed at trade shows"
        ],
        correctIndex: 1,
        explanation: "Documented information replaces old terms like 'documents' and 'records' and can be in any format or medium.",
        clauseRef: "Clause 7.5"
      },
      {
        id: "q4_2",
        question: "Which clause governs internal and external communication about the EMS?",
        options: [
          "Clause 7.4 Communication",
          "Clause 10.9 Gossip",
          "Clause 4.1 Telepathy",
          "Clause 8.5 Social Media"
        ],
        correctIndex: 0,
        explanation: "Clause 7.4 specifies that the organization shall establish, implement, and maintain internal and external communications relevant to the EMS.",
        clauseRef: "Clause 7.4"
      },
      {
        id: "q4_3",
        question: "What must workers be aware of under Clause 7.3 (Awareness)?",
        options: [
          "The environmental policy, significant aspects, their contribution to EMS effectiveness, and implications of non-conforming",
          "The CEO's home address",
          "The stock market ticker symbol",
          "The cafeteria lunch menu for next month"
        ],
        correctIndex: 0,
        explanation: "Clause 7.3 requires persons doing work under the organization's control to be aware of the policy, aspects/impacts, and benefits of improved performance.",
        clauseRef: "Clause 7.3"
      }
    ]
  },
  {
    id: 5,
    title: "Chapter 5: Operational Control & Life Cycle Thinking (Clause 8)",
    clauseRange: "Clause 8: Operation - Operational Planning & Emergency Prep",
    summary: "From design to delivery! Clause 8 introduces Life Cycle Perspective, supplier environmental controls, operational procedures, and emergency preparedness. Watch out for sudden chemical leaks and contractor compliance!",
    estimatedMinutes: 9,
    badgeName: "Life Cycle Expert",
    badgeIcon: "🔄",
    scenes: [
      {
        id: "s5_1",
        title: "The Life Cycle Lens",
        subtitle: "Product Design Studio",
        backgroundMood: "office",
        dialogues: [
          {
            id: "d5_1",
            speaker: "alex",
            speakerName: "Alex",
            avatar: "👨‍🔬",
            expression: "genius",
            text: "When designing our new hydraulic pump, we cannot just look at factory assembly. We must apply a life cycle perspective from raw material acquisition to end-of-life treatment!"
          }
        ],
        interactiveChoice: {
          question: "What does applying a 'life cycle perspective' (Clause 8.1) mean for procurement and suppliers?",
          choices: [
            {
              id: "lc1",
              text: "We only buy from suppliers who give us free coffee mugs.",
              feedback: "Incorrect! Supplier evaluation must focus on environmental requirements.",
              isCorrect: false,
              points: 0,
              explanation: "Life cycle perspective requires considering environmental requirements in procurement of products and services."
            },
            {
              id: "lc2",
              text: "We communicate relevant environmental requirements to external providers, including contractors and transport partners.",
              feedback: "Correct! You must influence environmental impacts across the product life cycle stages.",
              isCorrect: true,
              points: 100,
              explanation: "Clause 8.1 requires controls for outsourced processes and environmental requirements across design, delivery, use, and disposal."
            }
          ]
        }
      },
      {
        id: "s5_2",
        title: "Emergency Preparedness & Response (Clause 8.2)",
        subtitle: "Warehouse Sector B",
        backgroundMood: "factory",
        dialogues: [
          {
            id: "d5_2",
            speaker: "carl",
            speakerName: "Carl",
            avatar: "👷‍♂️",
            expression: "concerned",
            text: "Alex, what if a chemical spill happens on a Saturday night when no one is in the office?"
          },
          {
            id: "d5_3",
            speaker: "alex",
            speakerName: "Alex",
            avatar: "👨‍🔬",
            expression: "determined",
            text: "That's why Clause 8.2 requires us to maintain emergency preparedness procedures, test them periodically through drills, and review our response capability!"
          }
        ],
        interactiveChoice: {
          question: "How should an organization verify its emergency preparedness procedures (Clause 8.2)?",
          choices: [
            {
              id: "ep1",
              text: "Periodically test planned response actions through simulated drills.",
              feedback: "Spot on! Regular emergency drills test response readiness.",
              isCorrect: true,
              points: 100,
              explanation: "Clause 8.2 requires organizations to periodically test planned response actions where practicable."
            },
            {
              id: "ep2",
              text: "Wait for a real catastrophe and hope for the best.",
              feedback: "Terrible! Untested emergency procedures lead to disasters.",
              isCorrect: false,
              points: 0,
              explanation: "Proactive testing and drills are mandatory under Clause 8.2."
            }
          ]
        }
      }
    ],
    quiz: [
      {
        id: "q5_1",
        question: "What is the primary purpose of Clause 8.2 (Emergency Preparedness and Response)?",
        options: [
          "To plan fancy office parties",
          "To prepare for and respond to potential emergency situations and accidental environmental impacts",
          "To evacuate the building whenever someone burns toast",
          "To avoid buying first aid kits"
        ],
        correctIndex: 1,
        explanation: "Clause 8.2 ensures organizations are ready to prevent or mitigate adverse environmental impacts from emergency incidents.",
        clauseRef: "Clause 8.2"
      },
      {
        id: "q5_2",
        question: "Under Clause 8.1 (Operational Planning and Control), what must organizations establish regarding outsourced processes?",
        options: [
          "Outsourced processes are completely exempt from ISO 14001",
          "Controls or influence over outsourced processes within the defined EMS scope",
          "Only financial invoicing controls",
          "Strict dress codes for contractors"
        ],
        correctIndex: 1,
        explanation: "The organization must control or influence outsourced processes in accordance with a life cycle perspective.",
        clauseRef: "Clause 8.1"
      }
    ]
  },
  {
    id: 6,
    title: "Chapter 6: Performance Evaluation & The Internal Audit (Clause 9)",
    clauseRange: "Clause 9: Performance Evaluation - Monitoring, Audits & Review",
    summary: "Auditor Arthur has arrived with his clipboard! Can Apex Industrial pass the internal audit and management review? Learn how monitoring, measurement, compliance evaluation, and management review work under Clause 9.",
    estimatedMinutes: 8,
    badgeName: "Audit Ace",
    badgeIcon: "🕵️‍♂️",
    scenes: [
      {
        id: "s6_1",
        title: "The Auditor's Clipboard",
        subtitle: "Conference Room B",
        backgroundMood: "audit-room",
        dialogues: [
          {
            id: "d6_1",
            speaker: "arthur",
            speakerName: "Arthur (Lead Auditor)",
            avatar: "🧐",
            expression: "concerned",
            text: "Good morning, Alex. I'm reviewing your compliance obligations evaluation (Clause 9.1.2). Show me the calibration records for your wastewater flow meters."
          },
          {
            id: "d6_2",
            speaker: "alex",
            speakerName: "Alex",
            avatar: "👨‍🔬",
            expression: "surprised",
            text: "Um... calibration records? Let me check drawer number 4 under 'miscellaneous paperwork'!"
          }
        ],
        interactiveChoice: {
          question: "If calibration records are missing during an internal or certification audit, what kind of finding is typically raised?",
          choices: [
            {
              id: "f1",
              text: "Non-Conformity (NCR) because monitoring equipment must be calibrated and records maintained.",
              feedback: "Spot on! Uncalibrated measuring equipment invalidates monitoring data and constitutes a non-conformity.",
              isCorrect: true,
              points: 100,
              explanation: "Clause 9.1 requires monitoring and measurement equipment to be calibrated or verified, with records retained."
            },
            {
              id: "f2",
              text: "A gold star for creativity.",
              feedback: "Absurd! Auditors don't hand out gold stars for missing compliance records.",
              isCorrect: false,
              points: 0,
              explanation: "Missing critical calibration records violates Clause 9.1 monitoring requirements."
            }
          ]
        }
      },
      {
        id: "s6_2",
        title: "Management Review (Clause 9.3)",
        subtitle: "Executive Boardroom",
        backgroundMood: "office",
        dialogues: [
          {
            id: "d6_3",
            speaker: "brenda",
            speakerName: "Brenda",
            avatar: "👩‍💼",
            expression: "determined",
            text: "Alex, Arthur says we need a formal Management Review meeting (Clause 9.3) before certification. What inputs must I review as CEO?"
          },
          {
            id: "d6_4",
            speaker: "alex",
            speakerName: "Alex",
            avatar: "👨‍🔬",
            expression: "genius",
            text: "You must review audit results, compliance evaluation status, environmental objectives progress, communication from interested parties, and past review action items!"
          }
        ],
        interactiveChoice: {
          question: "What is the primary objective of Clause 9.3 (Management Review)?",
          choices: [
            {
              id: "mr1",
              text: "To ensure the continuing suitability, adequacy, and effectiveness of the EMS.",
              feedback: "Correct! That is the core purpose of top management review.",
              isCorrect: true,
              points: 100,
              explanation: "Clause 9.3 requires top management to review the EMS at planned intervals to ensure ongoing effectiveness."
            },
            {
              id: "mr2",
              text: "To celebrate birthdays with cake and balloons.",
              feedback: "Nice, but not what ISO 14001 audit auditors look for in management reviews!",
              isCorrect: false,
              points: 0,
              explanation: "Management review is a formal evaluation of EMS performance against strategic goals."
            }
          ]
        }
      }
    ],
    quiz: [
      {
        id: "q6_1",
        question: "How often should Top Management review the organization's Environmental Management System (Clause 9.3)?",
        options: [
          "Once every 50 years",
          "At planned intervals (typically annually) to ensure its continuing suitability, adequacy, and effectiveness",
          "Only when the CEO feels like it",
          "Every Tuesday afternoon"
        ],
        correctIndex: 1,
        explanation: "Clause 9.3 mandates management review at planned intervals to evaluate EMS performance and alignment with strategic direction.",
        clauseRef: "Clause 9.3"
      },
      {
        id: "q6_2",
        question: "What is the goal of an Internal Audit program under Clause 9.2?",
        options: [
          "To fire employees who make mistakes",
          "To provide information on whether the EMS conforms to organization requirements and ISO 14001, and is effectively implemented",
          "To test who can drink the most coffee",
          "To delay production schedules"
        ],
        correctIndex: 1,
        explanation: "Internal audits verify conformity and effective implementation of the EMS independently.",
        clauseRef: "Clause 9.2"
      },
      {
        id: "q6_3",
        question: "What must be evaluated under Clause 9.1.2 (Evaluation of Compliance)?",
        options: [
          "Employee fashion choices",
          "The organization's fulfillment of its legal and other compliance obligations",
          "The coffee machine water temperature",
          "Office supply inventory"
        ],
        correctIndex: 1,
        explanation: "Clause 9.1.2 requires organizations to establish, implement, and maintain frequencies for evaluating compliance with compliance obligations.",
        clauseRef: "Clause 9.1.2"
      }
    ]
  },
  {
    id: 7,
    title: "Chapter 7: Non-Conformity, Corrective Action & Improvement (Clause 10)",
    clauseRange: "Clause 10: Improvement - Non-Conformity & Corrective Action",
    summary: "An oil spill occurred in Sector 4! Time to trigger Clause 10: Contain the non-conformity, find root causes with the 5 Whys, implement corrective actions, and drive continual improvement across Apex Industrial.",
    estimatedMinutes: 7,
    badgeName: "Improvement Guru",
    badgeIcon: "📈",
    scenes: [
      {
        id: "s7_1",
        title: "The 5 Whys Root Cause Detective",
        subtitle: "Sector 4 Yard",
        backgroundMood: "factory",
        dialogues: [
          {
            id: "d7_1",
            speaker: "alex",
            speakerName: "Alex",
            avatar: "👨‍🔬",
            expression: "determined",
            text: "Oil leaked from valve #12. Carl, just wiping up the oil isn't enough. We must find the ROOT CAUSE so it never happens again!"
          },
          {
            id: "carl",
            speaker: "carl",
            speakerName: "Carl",
            avatar: "👷‍♂️",
            expression: "neutral",
            text: "Okay Alex, let's play the 5 Whys game!"
          }
        ],
        interactiveChoice: {
          question: "What is the correct sequence when handling a Non-Conformity under Clause 10.1?",
          choices: [
            {
              id: "nc1",
              text: "Hide the spill under a rug and pretend nothing happened.",
              feedback: "Terrible! Covering up non-conformities is a major violation and breach of integrity.",
              isCorrect: false,
              points: 0,
              explanation: "Non-conformities must be reacted to, corrected, and dealt with transparently."
            },
            {
              id: "nc2",
              text: "React to the non-conformity, take action to control/correct it, deal with consequences, evaluate root cause, and implement corrective action.",
              feedback: "Perfect! That is the exact ISO 14001 Corrective Action lifecycle.",
              isCorrect: true,
              points: 100,
              explanation: "Clause 10.1 requires taking action to control and correct non-conformities and evaluating root causes to prevent recurrence."
            }
          ]
        }
      },
      {
        id: "s7_2",
        title: "Continual Improvement (Clause 10.3)",
        subtitle: "Innovation Lab",
        backgroundMood: "office",
        dialogues: [
          {
            id: "d7_2",
            speaker: "brenda",
            speakerName: "Brenda",
            avatar: "👩‍💼",
            expression: "happy",
            text: "Alex, now that we fixed the leaks, how do we ensure continual improvement (Clause 10.3) isn't just a buzzword?"
          },
          {
            id: "d7_3",
            speaker: "alex",
            speakerName: "Alex",
            avatar: "👨‍🔬",
            expression: "genius",
            text: "We continually enhance environmental performance by upgrading wastewater filters, reducing energy waste, and challenging ourselves with ambitious annual targets!"
          }
        ],
        interactiveChoice: {
          question: "What does Clause 10.3 require regarding continual improvement?",
          choices: [
            {
              id: "ci1",
              text: "The organization shall continually improve the suitability, adequacy, and effectiveness of the EMS to enhance environmental performance.",
              feedback: "Correct! That is the definitive requirement of Clause 10.3.",
              isCorrect: true,
              points: 100,
              explanation: "Continual improvement is the hallmark of a mature ISO 14001 system."
            },
            {
              id: "ci2",
              text: "Stopping all manufacturing to rest forever.",
              feedback: "Incorrect! Continual improvement drives better environmental performance while operating.",
              isCorrect: false,
              points: 0,
              explanation: "Continual improvement enhances environmental performance continuously."
            }
          ]
        }
      }
    ],
    quiz: [
      {
        id: "q7_1",
        question: "What is the ultimate objective of ISO 14001 continual improvement (Clause 10.3)?",
        options: [
          "To make office walls painted green",
          "To enhance environmental performance continually",
          "To increase paper consumption",
          "To eliminate all employees"
        ],
        correctIndex: 1,
        explanation: "Continual improvement aims to enhance overall environmental performance in line with the organization's environmental policy.",
        clauseRef: "Clause 10.3"
      },
      {
        id: "q7_2",
        question: "When a non-conformity occurs, what must be evaluated under Clause 10.1 before taking corrective action?",
        options: [
          "The astrological sign of the machine operator",
          "The need for action to eliminate causes of non-conformity, review past incidents, and check if similar non-conformities exist",
          "Who can be blamed first",
          "Whether to cancel lunch breaks"
        ],
        correctIndex: 1,
        explanation: "Clause 10.1 requires reviewing non-conformities, determining root causes, and checking if similar non-conformities exist elsewhere.",
        clauseRef: "Clause 10.1"
      }
    ]
  },
  {
    id: 8,
    title: "Chapter 8: The Grand Certification Audit & Mastery Exam",
    clauseRange: "Final Simulation & Comprehensive Exam",
    summary: "The certification body has arrived! Put everything you learned into practice across all 8 chapters. Pass the final audit simulation and earn your official ISO 14001 Master Certificate!",
    estimatedMinutes: 8,
    badgeName: "ISO 14001 Master",
    badgeIcon: "🏆",
    scenes: [
      {
        id: "s8_1",
        title: "The Closing Meeting",
        subtitle: "Apex Auditorium",
        backgroundMood: "office",
        dialogues: [
          {
            id: "d8_1",
            speaker: "arthur",
            speakerName: "Arthur (Lead Auditor)",
            avatar: "🧐",
            expression: "happy",
            text: "Brenda, Alex, and the team at Apex Industrial... I am delighted to announce that following our rigorous 3-day stage 2 audit across all clauses, ZERO major non-conformities were found!"
          },
          {
            id: "brenda",
            speaker: "brenda",
            speakerName: "Brenda",
            avatar: "👩‍💼",
            expression: "happy",
            text: "We did it! Blue River is crystal clean, our employees are trained, and Apex Industrial is officially ISO 14001 Certified!"
          }
        ]
      },
      {
        id: "s8_2",
        title: "The Legacy of Eco-Corp",
        subtitle: "Celebration Courtyard",
        backgroundMood: "nature",
        dialogues: [
          {
            id: "d8_2",
            speaker: "alex",
            speakerName: "Alex",
            avatar: "👨‍🔬",
            expression: "genius",
            text: "Remember commanders: ISO 14001 isn't just a certificate on the wall. It's a mindset of continuous environmental stewardship, risk-based thinking, and sustainability for future generations!"
          }
        ]
      }
    ],
    quiz: [
      {
        id: "q8_1",
        question: "Which standard version of ISO 14001 introduced Annex SL and mandatory risk-based thinking?",
        options: ["ISO 14001:1996", "ISO 14001:2004", "ISO 14001:2015", "ISO 14001:2030"],
        correctIndex: 2,
        explanation: "ISO 14001:2015 is the current standard incorporating Annex SL high-level structure and risk-based thinking.",
        clauseRef: "Introduction"
      },
      {
        id: "q8_2",
        question: "What does PDCA stand for?",
        options: [
          "Plan-Deliver-Control-Auditing",
          "Plan-Do-Check-Act",
          "Prevent-Direct-Clean-Approve",
          "Produce-Document-Certify-Audit"
        ],
        correctIndex: 1,
        explanation: "PDCA = Plan, Do, Check, Act. The dynamic iterative process used by organizations for continuous improvement.",
        clauseRef: "Introduction"
      },
      {
        id: "q8_3",
        question: "Who conducts internal audits under ISO 14001 Clause 9.2?",
        options: [
          "Only external government inspectors",
          "Competent and impartial internal auditors designated by the organization",
          "Random passersby on the street",
          "Competitor companies"
        ],
        correctIndex: 1,
        explanation: "Clause 9.2 requires internal audits to be conducted at planned intervals by competent and impartial auditors.",
        clauseRef: "Clause 9.2"
      },
      {
        id: "q8_4",
        question: "What is the primary benefit of achieving ISO 14001 certification?",
        options: [
          "Enhanced environmental performance, fulfillment of compliance obligations, and meeting customer requirements",
          "Free parking permits in all cities",
          "Exemption from paying all municipal taxes",
          "Permission to dump plastic in oceans"
        ],
        correctIndex: 0,
        explanation: "ISO 14001 certification proves environmental leadership, risk mitigation, and compliance.",
        clauseRef: "Introduction"
      }
    ]
  }
];

export const sampleAspectsData: AspectItem[] = [
  {
    id: "asp_1",
    activity: "Degreasing metal parts with solvent",
    aspect: "Volatile Organic Compound (VOC) emissions into air",
    impact: "Air pollution and potential respiratory health risks",
    severity: 4,
    probability: 4,
    isSignificantCorrect: true
  },
  {
    id: "asp_2",
    activity: "Using office paper for printing daily memos",
    aspect: "Consumption of renewable cellulose paper",
    impact: "Minor resource depletion (if unmanaged)",
    severity: 2,
    probability: 2,
    isSignificantCorrect: false
  },
  {
    id: "asp_3",
    activity: "Storing waste hydraulic oil in unbunded drums",
    aspect: "Potential chemical leakage onto soil",
    impact: "Soil and groundwater contamination",
    severity: 5,
    probability: 3,
    isSignificantCorrect: true
  },
  {
    id: "asp_4",
    activity: "Turning off cafeteria lights during lunch break",
    aspect: "Electricity consumption reduction",
    impact: "Positive reduction in carbon footprint",
    severity: 1,
    probability: 5,
    isSignificantCorrect: false
  },
  {
    id: "asp_5",
    activity: "Washing wastewater discharge from parts cleaning without oil separator",
    aspect: "Discharge of oily wastewater into Blue River",
    impact: "Severe aquatic ecosystem damage and toxicity",
    severity: 5,
    probability: 4,
    isSignificantCorrect: true
  }
];

export const sampleAuditItemsData: AuditItem[] = [
  {
    id: "aud_1",
    department: "Maintenance",
    finding: "Forklift battery charging station lacks acid spill kit and eyewash station.",
    description: "During inspection, no emergency neutralization materials were present near hazardous electrolyte handling.",
    isNonConformance: true,
    relatedClause: "Clause 8.2 (Emergency Preparedness & Response)",
    correctiveActionHint: "Procure and install an approved acid spill kit and conduct refresher training for warehouse staff."
  },
  {
    id: "aud_2",
    department: "Human Resources",
    finding: "All 120 employees completed mandatory environmental awareness induction training, with attendance sheets signed.",
    description: "Records verified against training matrix in HR database.",
    isNonConformance: false,
    relatedClause: "Clause 7.2 & 7.3 (Competence & Awareness)",
    correctiveActionHint: "None required. Conforming process."
  },
  {
    id: "aud_3",
    department: "Quality / R&D",
    finding: "Stack emission analyzer calibration certificate expired 4 months ago.",
    description: "The continuous emission monitoring system (CEMS) sensor was last calibrated in March 2025; no recalibration scheduled.",
    isNonConformance: true,
    relatedClause: "Clause 9.1 (Monitoring, Measurement, Analysis & Evaluation)",
    correctiveActionHint: "Immediately commission certified calibration laboratory and verify past data validity."
  },
  {
    id: "aud_4",
    department: "Production",
    finding: "Standard operating procedure SOP-PROD-12 for chemical handling is available at workstation #4, fully revised and version-controlled.",
    description: "Operator demonstrated correct understanding of safe handling steps.",
    isNonConformance: false,
    relatedClause: "Clause 7.5 & 8.1 (Documented Information & Operational Control)",
    correctiveActionHint: "None required. Conforming process."
  }
];

export const glossaryTerms = [
  { term: "Environmental Aspect", definition: "Element of an organization's activities, products, or services that interacts or can interact with the environment (Clause 3.2.2)." },
  { term: "Environmental Impact", definition: "Change to the environment, whether adverse or beneficial, resulting wholly or partially from an organization's environmental aspects (Clause 3.2.4)." },
  { term: "Compliance Obligations", definition: "Legal requirements and other requirements that an organization has to comply with (Clause 3.2.9)." },
  { term: "Non-conformity", definition: "Non-fulfillment of a requirement (Clause 3.4.11)." },
  { term: "Corrective Action", definition: "Action to eliminate the cause of a non-conformity and to prevent recurrence (Clause 3.4.12)." },
  { term: "Life Cycle", definition: "Consecutive and interlinked stages of a product system, from raw material acquisition or generation from natural resources to final disposal (Clause 3.5.3)." },
  { term: "Significant Environmental Aspect", definition: "An environmental aspect that has or can have one or more significant environmental impacts, determined by evaluation criteria." },
  { term: "Top Management", definition: "Person or group of people who directs and controls an organization at the highest level (Clause 3.1.5)." },
  { term: "Scope of EMS", definition: "Physical boundaries, activities, products, and services within which the Environmental Management System is applied." },
  { term: "Interested Party", definition: "Person or organization that can affect, be affected by, or perceive themselves affected by a decision or activity." },
  { term: "Internal Audit", definition: "Systematic, independent and documented process for obtaining audit evidence and evaluating it objectively." }
];
