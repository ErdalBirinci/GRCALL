import { Chapter, GlossaryTerm } from '../types';

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: 'TARA',
    definition: 'Threat Analysis and Risk Assessment. A structured process to identify, analyze, and evaluate cybersecurity risks for vehicle items.',
    clause: 'Clause 15'
  },
  {
    term: 'CSMS',
    definition: 'Cybersecurity Management System. A structured system of organizational processes, policies, responsibilities, and tools to manage cybersecurity across the lifecycle.',
    clause: 'Clause 5'
  },
  {
    term: 'CSAL',
    definition: 'Cybersecurity Assurance Level. Corresponds to the rigor required to demonstrate that cybersecurity claims are achieved (CSAL 1 to CSAL 4).',
    clause: 'Clause 9'
  },
  {
    term: 'Item Definition',
    definition: 'A description of the item, its functionality, dependencies, and interactions with its environment and other systems.',
    clause: 'Clause 8'
  },
  {
    term: 'Cybersecurity Goal',
    definition: 'Top-level cybersecurity requirement necessary to prevent a cybersecurity risk from materializing or to mitigate its impact.',
    clause: 'Clause 10'
  },
  {
    term: 'Attack Path',
    definition: 'A sequence of exploitation steps starting from an attack potential to achieve a successful cyber attack.',
    clause: 'Clause 15.4'
  },
  {
    term: 'Vulnerability',
    definition: 'A weakness in an asset, system, design, or implementation that can be exploited by one or more threats.',
    clause: 'Clause 3.1.58'
  },
  {
    term: 'CAL',
    definition: 'Cybersecurity Alert Level or Claim. Specifies the degree of confidence required that cybersecurity goals are met.',
    clause: 'Clause 9'
  },
  {
    term: 'DIA',
    definition: 'Cybersecurity Interface Agreement. Formal agreement between customer and supplier defining shared cybersecurity responsibilities.',
    clause: 'Clause 6.2'
  },
  {
    term: 'HSM',
    definition: 'Hardware Security Module. Dedicated tamper-resistant hardware cryptographic processor for keys and secure boot.',
    clause: 'Clause 12'
  },
  {
    term: 'VSOC',
    definition: 'Vehicle Security Operations Center. Organizational entity for continuous monitoring and incident response post-production.',
    clause: 'Clause 16'
  }
];

export const chapters: Chapter[] = [
  {
    id: 1,
    title: 'Chapter 1: The Cybersecurity Management System (CSMS)',
    subtitle: 'Laying the organizational fortress for automotive engineering',
    clauseRange: 'ISO 21434 Clauses 5 & 6',
    summary: 'Discover how top management, organizational culture, governance, and supplier relationships form the bedrock of automotive cybersecurity compliance.',
    estimatedMinutes: 10,
    scenes: [
      {
        id: 'c1_s1',
        title: 'Scene 1: The Boardroom Alert',
        subtitle: 'Apex Automotive HQ, 08:30 AM',
        dialogues: [
          {
            speaker: 'Alex (Chief Cyber Officer)',
            avatar: 'alex',
            role: 'Security Leader',
            expression: 'serious',
            text: 'Team, UN Regulation 155 (UN R155) and ISO 21434 are no longer optional. Every single Electronic Control Unit (ECU) in our upcoming electric SUV architecture must be backed by a certified CSMS.',
            soundEffect: 'BAM!'
          },
          {
            speaker: 'Nova (Lead EE Engineer)',
            avatar: 'nova',
            role: 'Engineering Lead',
            expression: 'thinking',
            text: 'Wait Alex! In the old days, we only worried about ISO 26262 functional safety. Why do we need a separate Cybersecurity Management System (CSMS) now?'
          },
          {
            speaker: 'Arthur (Lead Auditor)',
            avatar: 'arthur',
            role: 'Compliance Expert',
            expression: 'neutral',
            text: 'Because safety is about random hardware failures, Nova. Cybersecurity is about intelligent, malicious adversaries who actively adapt and attack our connected vehicles over-the-air!'
          }
        ],
        interactivePrompt: {
          question: 'According to ISO 21434 Clause 5, who bears ultimate responsibility for establishing and maintaining the Cybersecurity Management System (CSMS)?',
          options: [
            {
              id: 'opt1',
              text: 'The junior firmware developers writing CAN bus drivers.',
              isCorrect: false,
              feedback: 'Incorrect! Clause 5 states that organizational management and governance must establish the CSMS framework, not individual junior coders.',
              xpReward: 0
            },
            {
              id: 'opt2',
              text: 'Top management and organizational leadership across the enterprise.',
              isCorrect: true,
              feedback: 'Spot on! Top management ensures resources, policies, and culture are mandated across all organizational units.',
              xpReward: 100
            },
            {
              id: 'opt3',
              text: 'External third-party pen testers hired once a year.',
              isCorrect: false,
              feedback: 'Incorrect. While pen testing is part of verification, CSMS governance is an internal organizational responsibility.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c1_s2',
        title: 'Scene 2: The Tier-2 Supplier Dilemma',
        subtitle: 'Supply Chain Procurement Office',
        dialogues: [
          {
            speaker: 'Hacker Hax (Simulated Threat)',
            avatar: 'hax',
            role: 'Adversary View',
            expression: 'happy',
            text: 'Hehehe! Tier-1 builds the infotainment, Tier-2 supplies the Bluetooth chip with an unpatched 2018 firmware bug. Nobody checks the supply chain interfaces!',
            soundEffect: 'ZAP!'
          },
          {
            speaker: 'Alex (Chief Cyber Officer)',
            avatar: 'alex',
            role: 'Security Leader',
            expression: 'warning',
            text: 'Not on our watch, Hax! Clause 6 of ISO 21434 requires rigorous Supplier Cybersecurity Interface Agreements (DIA). We share responsibility, but we audit every single supplier component!'
          }
        ],
        interactivePrompt: {
          question: 'Under ISO 21434 Clause 6, what formal document governs the division of cybersecurity engineering responsibilities between OEM and supplier?',
          options: [
            {
              id: 'dia_1',
              text: 'Cybersecurity Interface Agreement (DIA)',
              isCorrect: true,
              feedback: 'Correct! The DIA specifies who delivers which work products and shares engineering data.',
              xpReward: 100
            },
            {
              id: 'dia_2',
              text: 'Casual handshake over lunch',
              isCorrect: false,
              feedback: 'Incorrect. ISO 21434 requires formal documented agreements.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c1_s3',
        title: 'Scene 3: Establishing Culture & Competence',
        subtitle: 'Engineering Training Center',
        dialogues: [
          {
            speaker: 'Arthur (Lead Auditor)',
            avatar: 'arthur',
            role: 'Compliance Expert',
            expression: 'neutral',
            text: 'Clause 5.4 mandates that all personnel involved in engineering activities must have demonstrated competence and regular cybersecurity awareness training.'
          },
          {
            speaker: 'Nova (Lead EE Engineer)',
            avatar: 'nova',
            role: 'Engineering Lead',
            expression: 'happy',
            text: 'That explains why we are taking this immersive simulation training! Continuous learning is built right into our CSMS processes.'
          }
        ],
        interactivePrompt: {
          question: 'Why is organizational culture and competence tracking critical in ISO 21434 Clause 5?',
          options: [
            {
              id: 'cul_1',
              text: 'To ensure human errors and lack of security awareness do not introduce exploitable vulnerabilities into vehicle architectures.',
              isCorrect: true,
              feedback: 'Spot on! Trained engineers prevent flawed designs before code is even written.',
              xpReward: 100
            },
            {
              id: 'cul_2',
              text: 'So managers can fill out spreadsheets faster.',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c1_s4',
        title: 'Scene 4: Audit Readiness & Continuous Improvement',
        subtitle: 'Quality Assurance Review',
        dialogues: [
          {
            speaker: 'Alex (Chief Cyber Officer)',
            avatar: 'alex',
            role: 'Security Leader',
            expression: 'serious',
            text: 'An auditor will verify our CSMS every three years for UN R155 type approval. Every policy must have a traceable audit trail!'
          },
          {
            speaker: 'Hacker Hax (Simulated Threat)',
            avatar: 'hax',
            role: 'Adversary View',
            expression: 'surprised',
            text: 'Ugh! Documentation and rigorous governance destroy all my easy backdoor entry plans!',
            soundEffect: 'BOOM!'
          }
        ],
        interactivePrompt: {
          question: 'What is the cadence and purpose of CSMS audits for UN R155 vehicle type approval?',
          options: [
            {
              id: 'aud_1',
              text: 'Periodic audits verifying that organizational processes are actively enforced and continuously improved.',
              isCorrect: true,
              feedback: 'Correct! CSMS certification is a mandatory prerequisite for vehicle type approval.',
              xpReward: 100
            },
            {
              id: 'aud_2',
              text: 'Audits happen only after a vehicle is recalled.',
              isCorrect: false,
              feedback: 'Incorrect. Audits occur proactively throughout development and lifecycle.',
              xpReward: 0
            }
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'q1_1',
        question: 'What is the primary objective of a Cybersecurity Management System (CSMS) per ISO 21434 Clause 5?',
        codeReference: 'ISO 21434 Clause 5',
        options: [
          'To ensure faster Wi-Fi speeds inside the vehicle cabin.',
          'To establish organizational processes, policies, and governance for cybersecurity throughout the vehicle lifecycle.',
          'To replace ISO 26262 functional safety standards entirely.',
          'To encrypt all infotainment audio tracks.'
        ],
        correctIndex: 1,
        explanation: 'Clause 5 focuses on organizational management, establishing cybersecurity policies, rules, culture, and governance across the entire product lifecycle.'
      },
      {
        id: 'q1_2',
        question: 'In ISO 21434, how must interactions with suppliers and external partners be handled regarding cybersecurity?',
        codeReference: 'ISO 21434 Clause 6',
        options: [
          'Suppliers are solely responsible; OEMs do not need to review them.',
          'Through a Cybersecurity Interface Agreement (DIA) and shared engineering information exchange.',
          'By verbally agreeing over email before shipping parts.',
          'By running antivirus scans on delivered microcontrollers.'
        ],
        correctIndex: 1,
        explanation: 'Clause 6 mandates formal Cybersecurity Interface Agreements (DIA) defining responsibilities between the customer and suppliers.'
      },
      {
        id: 'q1_3',
        question: 'Which organizational role is responsible for ensuring competence and awareness of cybersecurity across engineering teams?',
        codeReference: 'ISO 21434 Clause 5.4',
        options: [
          'The marketing department',
          'The organization establishing the CSMS (management and designated cybersecurity functions)',
          'Insurance companies',
          'Local traffic police'
        ],
        correctIndex: 1,
        explanation: 'The organization must ensure that all personnel involved in engineering activities have appropriate cybersecurity competence and training.'
      },
      {
        id: 'q1_4',
        question: 'What does UN R155 require automotive manufacturers to obtain before selling connected vehicles in regulated markets?',
        codeReference: 'UN Regulation 155',
        options: [
          'A Cyber Security Certificate (CSMS Compliance) and Vehicle Type Approval',
          'A racing license',
          'A social media influencer badge',
          'A parking permit'
        ],
        correctIndex: 0,
        explanation: 'UN R155 mandates both CSMS certification for the organization and vehicle type approval.'
      }
    ],
    caseStudy: {
      title: 'Case Study 1: The Supplier Audit Crisis',
      description: 'Your team is onboarding a new Telematics Control Unit (TCU) supplier. The supplier claims their modem firmware is secure because it uses standard HTTPS. As a lead cybersecurity engineer, how do you verify compliance with ISO 21434 Clause 6?',
      scenario: 'You review the Supplier Questionnaire and DIA draft. The supplier has not provided cryptographic signing keys or vulnerability disclosure policies.',
      tasks: [
        {
          id: 't1',
          prompt: 'How should you proceed with the TCU supplier onboarding?',
          options: [
            { text: 'Approve immediately to meet production deadlines.', correct: false, hint: 'Skipping supplier audits violates CSMS requirements.' },
            { text: 'Require a formal Cybersecurity Interface Agreement (DIA) defining vulnerability patch SLAs and cryptographic handover.', correct: true, hint: 'Correct! DIA ensures mutual accountability.' },
            { text: 'Ask them to delete all wireless features.', correct: false, hint: 'Telematics inherently requires wireless.' }
          ]
        },
        {
          id: 't2',
          prompt: 'The supplier asks if they can bypass vulnerability notification SLAs to save costs. What is your response?',
          options: [
            { text: 'Agree to save budget.', correct: false, hint: 'Compliance cannot be compromised for budget.' },
            { text: 'Reject the request; supply chain cybersecurity compliance is mandatory under ISO 21434 Clause 6 and UN R155.', correct: true, hint: 'Correct! Compliance is mandatory across the supply chain.' }
          ]
        }
      ]
    }
  },
  {
    id: 2,
    title: 'Chapter 2: Item Definition & Threat Analysis (TARA)',
    subtitle: 'Unmasking vulnerabilities before hackers find them',
    clauseRange: 'ISO 21434 Clauses 8 & 15',
    summary: 'Master the art of Item Definition and Threat Analysis and Risk Assessment (TARA). Learn how to rate impact across Safety, Financial, Operational, and Privacy dimensions.',
    estimatedMinutes: 10,
    scenes: [
      {
        id: 'c2_s1',
        title: 'Scene 1: Defining the Item Boundaries',
        subtitle: 'Engineering Bullpen',
        dialogues: [
          {
            speaker: 'Nova (Lead EE Engineer)',
            avatar: 'nova',
            role: 'Engineering Lead',
            expression: 'thinking',
            text: 'We are designing the new Autonomous Drive Gateway ECU. Where does our item start and end? Does it include the cloud server backend?'
          },
          {
            speaker: 'Arthur (Lead Auditor)',
            avatar: 'arthur',
            role: 'Compliance Expert',
            expression: 'serious',
            text: 'According to Clause 8, Item Definition must clearly define item boundaries, interfaces, operational environment, and interactions with external servers (like backend OTA clouds or smartphones).',
            soundEffect: 'CLICK!'
          },
          {
            speaker: 'Hacker Hax (Simulated Threat)',
            avatar: 'hax',
            role: 'Adversary View',
            expression: 'happy',
            text: 'Hehehe! If you forget the smartphone app interface in your Item Definition, I will exploit the Bluetooth Low Energy pairing process!'
          }
        ],
        interactivePrompt: {
          question: 'In ISO 21434 Clause 15, what are the four impact categories evaluated during Impact Rating in a TARA?',
          options: [
            {
              id: 'opt_s1',
              text: 'Speed, Weight, Horsepower, Aerodynamics',
              isCorrect: false,
              feedback: 'Incorrect! Those are vehicle performance specs, not cybersecurity impact criteria.',
              xpReward: 0
            },
            {
              id: 'opt_s2',
              text: 'Safety, Financial, Operational, Privacy (SFOP)',
              isCorrect: true,
              feedback: 'Spot on! ISO 21434 evaluates impact on Safety, Financial, Operational, and Privacy dimensions.',
              xpReward: 100
            },
            {
              id: 'opt_s3',
              text: 'Battery life, Screen resolution, Audio volume, Wi-Fi speed',
              isCorrect: false,
              feedback: 'Incorrect. These are infotainment UX metrics.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c2_s2',
        title: 'Scene 2: Attack Feasibility Analysis',
        subtitle: 'TARA Working Group Room',
        dialogues: [
          {
            speaker: 'Alex (Chief Cyber Officer)',
            avatar: 'alex',
            role: 'Security Leader',
            expression: 'neutral',
            text: 'Now let\'s evaluate Attack Feasibility using Attack Potential or CVSS-like vector methods. How hard is it for Hax to sniff CAN packets on the OBD-II port?'
          },
          {
            speaker: 'Hacker Hax (Simulated Threat)',
            avatar: 'hax',
            role: 'Adversary View',
            expression: 'warning',
            text: 'Very easy if there is no physical gateway protection or OBD-II port authentication!'
          }
        ],
        interactivePrompt: {
          question: 'How does ISO 21434 Clause 15 classify attack feasibility?',
          options: [
            {
              id: 'feas_1',
              text: 'Elapsed time, Expertise, Knowledge of item, Access, Equipment',
              isCorrect: true,
              feedback: 'Correct! ISO 21434 defines attack potential based on these explicit parameters.',
              xpReward: 100
            },
            {
              id: 'feas_2',
              text: 'Weather temperature outside',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c2_s3',
        title: 'Scene 3: Risk Treatment Decision Matrix',
        subtitle: 'Risk Management Review',
        dialogues: [
          {
            speaker: 'Arthur (Lead Auditor)',
            avatar: 'arthur',
            role: 'Compliance Expert',
            expression: 'serious',
            text: 'Once risk level is determined (from Low to Major/Critical), we must choose among Risk Treatment options: Avoid, Mitigate, Share, or Retain.'
          },
          {
            speaker: 'Nova (Lead EE Engineer)',
            avatar: 'nova',
            role: 'Engineering Lead',
            expression: 'happy',
            text: 'For safety-critical steering control, we cannot retain or share the risk. We must mitigate it with cryptographic authentication on every CAN message!'
          }
        ],
        interactivePrompt: {
          question: 'What is the required risk treatment for a high-severity safety risk identified in a TARA?',
          options: [
            {
              id: 'treat_1',
              text: 'Risk mitigation (reducing likelihood or impact through design engineering)',
              isCorrect: true,
              feedback: 'Spot on! Safety-critical high risks must be mitigated.',
              xpReward: 100
            },
            {
              id: 'treat_2',
              text: 'Ignore and hope drivers drive slowly',
              isCorrect: false,
              feedback: 'Incorrect and dangerous!',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c2_s4',
        title: 'Scene 4: Finalizing the TARA Report',
        subtitle: 'Engineering Sign-off',
        dialogues: [
          {
            speaker: 'Alex (Chief Cyber Officer)',
            avatar: 'alex',
            role: 'Security Leader',
            expression: 'happy',
            text: 'Our TARA report is fully complete and traceable. Every threat scenario has an associated risk level and treatment decision!'
          },
          {
            speaker: 'Hacker Hax (Simulated Threat)',
            avatar: 'hax',
            role: 'Adversary View',
            expression: 'surprised',
            text: 'Curse your thorough threat analysis! My attack paths are completely blocked!',
            soundEffect: 'ZAP!'
          }
        ],
        interactivePrompt: {
          question: 'Why is a comprehensive TARA mandatory before freezing vehicle architecture?',
          options: [
            {
              id: 'tara_end',
              text: 'To ensure all potential attack paths and vulnerabilities are identified and addressed early in design.',
              isCorrect: true,
              feedback: 'Correct! Early threat analysis is orders of magnitude cheaper than fixing bugs post-production.',
              xpReward: 100
            },
            {
              id: 'tara_end2',
              text: 'To decorate office walls with colorful charts',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'q2_1',
        question: 'What is the primary purpose of Item Definition in ISO 21434 Clause 8?',
        codeReference: 'ISO 21434 Clause 8',
        options: [
          'To list every screw and bolt in the vehicle chassis.',
          'To establish the boundaries, functions, dependencies, and interfaces of the item being engineered.',
          'To calculate retail pricing for dealerships.',
          'To determine fuel consumption.'
        ],
        correctIndex: 1,
        explanation: 'Item Definition establishes what is included in the cybersecurity scope, its interfaces, and operational context.'
      },
      {
        id: 'q2_2',
        question: 'How is Risk Level determined in a TARA under ISO 21434 Clause 15?',
        codeReference: 'ISO 21434 Clause 15.8',
        options: [
          'By coin tossing during team meetings.',
          'By combining the assessed Impact level and the Attack Potential (feasibility) level.',
          'By asking customers on social media.',
          'By the manufacturing cost of the ECU.'
        ],
        correctIndex: 1,
        explanation: 'Risk is evaluated based on the severity of the impact and the feasibility of the attack (attack potential).'
      },
      {
        id: 'q2_3',
        question: 'Which of the following represents a Privacy impact in automotive cybersecurity?',
        codeReference: 'ISO 21434 Clause 15.5',
        options: [
          'Loss of vehicle GPS location history and driver contacts database.',
          'Flat tire on the highway.',
          'Blown fuse in the windshield wiper motor.',
          'Dead key fob battery.'
        ],
        correctIndex: 0,
        explanation: 'Privacy impact deals with unauthorized disclosure of personal identifiable information (PII), such as navigation history, phonebooks, or biometric data.'
      },
      {
        id: 'q2_4',
        question: 'What are the four recognized risk treatment options in ISO 21434 Clause 15.9?',
        codeReference: 'ISO 21434 Clause 15.9',
        options: [
          'Mitigate, Avoid, Share, Retain',
          'Fast, Slow, Medium, Stop',
          'Delete, Copy, Paste, Undo',
          'Red, Yellow, Green, Blue'
        ],
        correctIndex: 0,
        explanation: 'ISO 21434 defines four risk treatment options: Mitigate, Avoid, Share, and Retain.'
      }
    ],
    caseStudy: {
      title: 'Case Study 2: The Infotainment TARA Puzzle',
      description: 'Your team is performing a TARA on a connected infotainment system equipped with Wi-Fi, Bluetooth, and USB ports. An attacker can potentially exploit a media parser vulnerability to gain root shell access.',
      scenario: 'You must assess the impact on Safety, Financial, Operational, and Privacy (SFOP).',
      tasks: [
        {
          id: 't2_1',
          prompt: 'If the infotainment root shell allows manipulation of the instrument cluster via CAN gateway misconfiguration, what is the Safety Impact?',
          options: [
            { text: 'Negligible', correct: false, hint: 'Instrument cluster manipulation can cause driver distraction or false speed displays.' },
            { text: 'Major or Critical (potentially life-threatening)', correct: true, hint: 'Correct! Driver confusion or false warnings can lead to accidents.' },
            { text: 'Only financial loss', correct: false, hint: 'Safety is directly impacted.' }
          ]
        },
        {
          id: 't2_2',
          prompt: 'How should attack feasibility be rated if exploiting the Wi-Fi stack requires specialized wireless sniffing hardware and deep protocol knowledge?',
          options: [
            { text: 'Low feasibility (high attack potential required)', correct: true, hint: 'Correct! High skill and specialized equipment make exploitation harder.' },
            { text: 'Trivial / Easy', correct: false, hint: 'Advanced Wi-Fi exploitation requires expert attack potential.' }
          ]
        }
      ]
    }
  },
  {
    id: 3,
    title: 'Chapter 3: Cybersecurity Goals & Concept Phase',
    subtitle: 'Formulating the shield before writing code',
    clauseRange: 'ISO 21434 Clauses 10 & 11',
    summary: 'Learn how to derive Cybersecurity Goals from TARA results, establish Cybersecurity Claims, and architect the Cybersecurity Concept for vehicle systems.',
    estimatedMinutes: 10,
    scenes: [
      {
        id: 'c3_s1',
        title: 'Scene 1: Translating Risks to Goals',
        subtitle: 'System Architecture Lab',
        dialogues: [
          {
            speaker: 'Nova (Lead EE Engineer)',
            avatar: 'nova',
            role: 'Engineering Lead',
            expression: 'thinking',
            text: 'We found high risk in unauthorized remote door unlocking via relay attack on the Keyless Entry system. What is our next step under Clause 10?'
          },
          {
            speaker: 'Alex (Chief Cyber Officer)',
            avatar: 'alex',
            role: 'Security Leader',
            expression: 'happy',
            text: 'We formulate a Cybersecurity Goal! For instance: "Prevent unauthorized remote unlocking of vehicle doors." Every cybersecurity requirement will trace directly back to this goal.'
          },
          {
            speaker: 'Hacker Hax (Simulated Threat)',
            avatar: 'hax',
            role: 'Adversary View',
            expression: 'surprised',
            text: 'Curses! If you implement challenge-response time-of-flight ranging, my relay attack will fail!',
            soundEffect: 'ALERT!'
          }
        ],
        interactivePrompt: {
          question: 'What is the relationship between Cybersecurity Goals and Cybersecurity Requirements in ISO 21434?',
          options: [
            {
              id: 'opt_g1',
              text: 'Requirements are completely independent of goals.',
              isCorrect: false,
              feedback: 'Incorrect! Requirements must trace to and fulfill the Cybersecurity Goals.',
              xpReward: 0
            },
            {
              id: 'opt_g2',
              text: 'Cybersecurity requirements derive from and operationalize the top-level Cybersecurity Goals.',
              isCorrect: true,
              feedback: 'Spot on! Goals state what must be achieved, while requirements specify how the system enforces it.',
              xpReward: 100
            },
            {
              id: 'opt_g3',
              text: 'Goals are only used for marketing brochures.',
              isCorrect: false,
              feedback: 'Incorrect. Goals are rigorous engineering specifications.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c3_s2',
        title: 'Scene 2: Allocating Requirements to Hardware & Software',
        subtitle: 'Architecture Design Desk',
        dialogues: [
          {
            speaker: 'Arthur (Lead Auditor)',
            avatar: 'arthur',
            role: 'Compliance Expert',
            expression: 'neutral',
            text: 'Clause 11 requires that cybersecurity requirements be allocated to specific hardware components (like HSMs) and software modules.'
          },
          {
            speaker: 'Nova (Lead EE Engineer)',
            avatar: 'nova',
            role: 'Engineering Lead',
            expression: 'happy',
            text: 'Understood! Key storage goes into the secure enclave, and TLS decryption is handled by the gateway firmware.'
          }
        ],
        interactivePrompt: {
          question: 'Why is requirement allocation essential in the Cybersecurity Concept (Clause 11)?',
          options: [
            {
              id: 'alloc_1',
              text: 'To ensure clear accountability across hardware and software subsystems for implementing security controls.',
              isCorrect: true,
              feedback: 'Correct! Clear allocation prevents security gaps between HW and SW teams.',
              xpReward: 100
            },
            {
              id: 'alloc_2',
              text: 'To make schematic diagrams look colorful.',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c3_s3',
        title: 'Scene 3: Operational Environment Assumptions',
        subtitle: 'Context Review Meeting',
        dialogues: [
          {
            speaker: 'Alex (Chief Cyber Officer)',
            avatar: 'alex',
            role: 'Security Leader',
            expression: 'serious',
            text: 'We must also document assumptions about the operational environment, such as user behavior and physical key fob custody.'
          },
          {
            speaker: 'Hacker Hax (Simulated Threat)',
            avatar: 'hax',
            role: 'Adversary View',
            expression: 'happy',
            text: 'Hehehe! If users leave key fobs near front windows, my signal amplifier will grab the code anyway!'
          }
        ],
        interactivePrompt: {
          question: 'What role do operational environment assumptions play in cybersecurity concept design?',
          options: [
            {
              id: 'op_1',
              text: 'They define the boundary conditions and user interactions upon which security claims rely.',
              isCorrect: true,
              feedback: 'Correct! Assumptions clarify what environmental security guarantees are expected.',
              xpReward: 100
            },
            {
              id: 'op_2',
              text: 'They have no engineering value.',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c3_s4',
        title: 'Scene 4: Cybersecurity Concept Sign-off',
        subtitle: 'Gateway Design Review',
        dialogues: [
          {
            speaker: 'Arthur (Lead Auditor)',
            avatar: 'arthur',
            role: 'Compliance Expert',
            expression: 'neutral',
            text: 'All cybersecurity goals are fully mapped to architectural requirements. We are ready to move into detailed design and implementation!'
          },
          {
            speaker: 'Nova (Lead EE Engineer)',
            avatar: 'nova',
            role: 'Engineering Lead',
            expression: 'happy',
            text: 'Let\'s write secure code!'
          }
        ],
        interactivePrompt: {
          question: 'What is the primary deliverable of ISO 21434 Clause 11?',
          options: [
            {
              id: 'del_1',
              text: 'The Cybersecurity Concept specification detailing goals, requirements, and architectural allocation.',
              isCorrect: true,
              feedback: 'Spot on!',
              xpReward: 100
            },
            {
              id: 'del_2',
              text: 'A television commercial',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'q3_1',
        question: 'When must the Cybersecurity Concept be established during the vehicle engineering lifecycle?',
        codeReference: 'ISO 21434 Clause 11',
        options: [
          'After vehicle mass production has ended.',
          'During the concept phase, before detailed product development begins.',
          'Only when a customer reports a hack on Twitter.',
          'During marketing promotions.'
        ],
        correctIndex: 1,
        explanation: 'The Cybersecurity Concept is established during the concept phase to define high-level security architecture and allocation to hardware/software.'
      },
      {
        id: 'q3_2',
        question: 'What does traceability mean in the context of ISO 21434 Clause 10 & 11?',
        codeReference: 'ISO 21434 Clause 10.4',
        options: [
          'Tracking vehicle shipment via GPS.',
          'Ensuring bidirectional traceability between TARA threat scenarios, cybersecurity goals, and requirements.',
          'Tracking employee working hours.',
          'Tracing coffee consumption in the office.'
        ],
        correctIndex: 1,
        explanation: 'Traceability ensures that every threat leads to a goal, which leads to requirements, architecture, and tests.'
      },
      {
        id: 'q3_3',
        question: 'To whom or what are cybersecurity requirements allocated in the cybersecurity concept?',
        codeReference: 'ISO 21434 Clause 11.3',
        options: [
          'Hardware components, software modules, and external interfaces',
          'Only paper notebooks',
          'Sales quotas',
          'Tire suppliers'
        ],
        correctIndex: 0,
        explanation: 'Requirements are allocated to items, components, hardware, and software in the architecture.'
      }
    ]
  },
  {
    id: 4,
    title: 'Chapter 4: Product Development & Implementation',
    subtitle: 'Hardening hardware, software, and interfaces',
    clauseRange: 'ISO 21434 Clauses 12, 13 & 14',
    summary: 'Dive deep into secure coding guidelines, hardware security modules (HSM), secure boot, and managing vulnerability discovery during development.',
    estimatedMinutes: 10,
    scenes: [
      {
        id: 'c4_s1',
        title: 'Scene 1: The Firmware Flaw',
        subtitle: 'Embedded Software Lab',
        dialogues: [
          {
            speaker: 'Nova (Lead EE Engineer)',
            avatar: 'nova',
            role: 'Engineering Lead',
            expression: 'warning',
            text: 'I wrote a custom string parser in C for our diagnostic CAN logger. Using `strcpy` is so convenient!'
          },
          {
            speaker: 'Arthur (Lead Auditor)',
            avatar: 'arthur',
            role: 'Compliance Expert',
            expression: 'serious',
            text: 'Stop right there, Nova! ISO 21434 Clause 13 mandates secure coding standards and prevention of vulnerabilities like buffer overflows. Use safe bounds-checked functions or Rust!',
            soundEffect: 'ZAP!'
          }
        ],
        interactivePrompt: {
          question: 'According to ISO 21434 Clause 13, how should software development mitigate common implementation vulnerabilities?',
          options: [
            {
              id: 'opt_d1',
              text: 'By ignoring compiler warnings and disabling memory safety checks for speed.',
              isCorrect: false,
              feedback: 'Incorrect! That leads directly to buffer overflows and remote code execution.',
              xpReward: 0
            },
            {
              id: 'opt_d2',
              text: 'By applying coding guidelines, static code analysis, and vulnerability mitigation techniques.',
              isCorrect: true,
              feedback: 'Correct! Static analysis and coding standards are mandatory for robust automotive software.',
              xpReward: 100
            },
            {
              id: 'opt_d3',
              text: 'By writing all code in assembly language without comments.',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c4_s2',
        title: 'Scene 2: Hardware Security Module (HSM) Integration',
        subtitle: 'Hardware Engineering Bench',
        dialogues: [
          {
            speaker: 'Alex (Chief Cyber Officer)',
            avatar: 'alex',
            role: 'Security Leader',
            expression: 'neutral',
            text: 'Where are we storing the asymmetric private keys for secure boot and V2X vehicle-to-everything communication?'
          },
          {
            speaker: 'Nova (Lead EE Engineer)',
            avatar: 'nova',
            role: 'Engineering Lead',
            expression: 'happy',
            text: 'Inside the dedicated Hardware Security Module (HSM) isolation zone, per Clause 12! No application software can read the raw keys directly.'
          }
        ],
        interactivePrompt: {
          question: 'What is the primary security advantage of using an HSM in automotive ECUs?',
          options: [
            {
              id: 'hsm_1',
              text: 'Hardware-isolated cryptographic key storage and tamper-resistant execution.',
              isCorrect: true,
              feedback: 'Spot on! HSMs protect keys even if the main application processor is compromised.',
              xpReward: 100
            },
            {
              id: 'hsm_2',
              text: 'It acts as a coffee warmer.',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c4_s3',
        title: 'Scene 3: Secure Boot Verification',
        subtitle: 'ECU Power-On Self Test Lab',
        dialogues: [
          {
            speaker: 'Hacker Hax (Simulated Threat)',
            avatar: 'hax',
            role: 'Adversary View',
            expression: 'warning',
            text: 'I flashed a modified bootloader onto the engine control unit while the car was in service!'
          },
          {
            speaker: 'Arthur (Lead Auditor)',
            avatar: 'arthur',
            role: 'Compliance Expert',
            expression: 'serious',
            text: 'Too late, Hax! Secure Boot checks digital signatures against public keys in root-of-trust ROM before executing any code. Your modified bootloader is rejected instantly!',
            soundEffect: 'BLOCKED!'
          }
        ],
        interactivePrompt: {
          question: 'What does Secure Boot achieve during ECU startup?',
          options: [
            {
              id: 'sb_1',
              text: 'Verifies the cryptographic integrity and authenticity of software before execution.',
              isCorrect: true,
              feedback: 'Correct! Secure boot prevents unauthorized firmware execution.',
              xpReward: 100
            },
            {
              id: 'sb_2',
              text: 'Speeds up dashboard boot animation.',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c4_s4',
        title: 'Scene 4: Vulnerability Management During Development',
        subtitle: 'DevSecOps Pipeline',
        dialogues: [
          {
            speaker: 'Alex (Chief Cyber Officer)',
            avatar: 'alex',
            role: 'Security Leader',
            expression: 'happy',
            text: 'Clause 14 requires continuous static analysis and vulnerability tracking throughout coding and integration sprints.'
          },
          {
            speaker: 'Nova (Lead EE Engineer)',
            avatar: 'nova',
            role: 'Engineering Lead',
            expression: 'happy',
            text: 'All pull requests now run automated SAST and dependency audits!'
          }
        ],
        interactivePrompt: {
          question: 'Why is automated static code analysis (SAST) important during software development (Clause 13/14)?',
          options: [
            {
              id: 'sast_1',
              text: 'To detect coding flaws, buffer overflows, and security vulnerabilities early before merging code.',
              isCorrect: true,
              feedback: 'Spot on!',
              xpReward: 100
            },
            {
              id: 'sast_2',
              text: 'To generate random text files',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'q4_1',
        question: 'What is the role of a Hardware Security Module (HSM) in automotive architectures per ISO 21434?',
        codeReference: 'ISO 21434 Clause 12',
        options: [
          'To cool down the processor during hot summer days.',
          'To provide a secure cryptographic processor and isolated storage for private keys and secure boot verification.',
          'To play MP3 files in high fidelity.',
          'To manage tire pressure sensors.'
        ],
        correctIndex: 1,
        explanation: 'An HSM provides a hardware-isolated secure enclave for key storage, cryptographic operations, and secure boot verification.'
      },
      {
        id: 'q4_2',
        question: 'What is required when a vulnerability is discovered during product development under ISO 21434 Clause 14?',
        codeReference: 'ISO 21434 Clause 14',
        options: [
          'Keep it secret and hope no one notices.',
          'Evaluate vulnerability impact, determine required remediation, and update security claims/requirements.',
          'Delete the git commit history.',
          'Blame the intern.'
        ],
        correctIndex: 1,
        explanation: 'Vulnerability management requires structured triage, impact evaluation, and prompt remediation before production release.'
      },
      {
        id: 'q4_3',
        question: 'Which secure coding practice helps prevent memory corruption vulnerabilities in C/C++?',
        codeReference: 'ISO 21434 Clause 13',
        options: [
          'Using unsafe string functions like strcpy and sprintf without bounds checking',
          'Applying strict coding guidelines, bounds checking, and static analysis tools',
          'Deleting all error handling',
          'Turning off compiler warnings'
        ],
        correctIndex: 1,
        explanation: 'Strict coding guidelines and bounds checking prevent buffer overflows and memory corruption.'
      }
    ]
  },
  {
    id: 5,
    title: 'Chapter 5: Verification, Validation & CSAL',
    subtitle: 'Proving security through rigorous testing and assurance',
    clauseRange: 'ISO 21434 Clauses 9 & 14',
    summary: 'Master Cybersecurity Assurance Levels (CSAL), penetration testing, fuzz testing, and verification methods to prove cybersecurity goals are successfully achieved.',
    estimatedMinutes: 10,
    scenes: [
      {
        id: 'c5_s1',
        title: 'Scene 1: The Penetration Testing Gauntlet',
        subtitle: 'Security Test Bench',
        dialogues: [
          {
            speaker: 'Hacker Hax (Simulated Threat)',
            avatar: 'hax',
            role: 'Adversary View',
            expression: 'happy',
            text: 'I am launching 10,000 fuzz packets at the gateway Ethernet port! Let\'s see if your stack crashes!',
            soundEffect: 'BAM!'
          },
          {
            speaker: 'Alex (Chief Cyber Officer)',
            avatar: 'alex',
            role: 'Security Leader',
            expression: 'happy',
            text: 'Bring it on, Hax! Our verification plan under Clause 14 includes automated fuzzing, vulnerability scanning, and rigorous penetration testing mapped to CSAL 3.'
          }
        ],
        interactivePrompt: {
          question: 'What does Cybersecurity Assurance Level (CSAL) signify in ISO 21434 Clause 9?',
          options: [
            {
              id: 'opt_cs1',
              text: 'The insurance premium cost of the vehicle.',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            },
            {
              id: 'opt_cs2',
              text: 'The degree of rigor and confidence required to demonstrate that cybersecurity claims are achieved (CSAL 1 to 4).',
              isCorrect: true,
              feedback: 'Spot on! Higher CSAL levels require deeper independent verification and testing rigor.',
              xpReward: 100
            },
            {
              id: 'opt_cs3',
              text: 'The maximum speed limit of the car.',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c5_s2',
        title: 'Scene 2: Verification vs. Validation',
        subtitle: 'Test Engineering Lab',
        dialogues: [
          {
            speaker: 'Arthur (Lead Auditor)',
            avatar: 'arthur',
            role: 'Compliance Expert',
            expression: 'neutral',
            text: 'Verification proves the implementation meets its requirements. Validation proves the vehicle item satisfies its cybersecurity goals in the real-world operational environment.'
          },
          {
            speaker: 'Nova (Lead EE Engineer)',
            avatar: 'nova',
            role: 'Engineering Lead',
            expression: 'happy',
            text: 'So verification is testing against specs, and validation is testing against real operational threat scenarios!'
          }
        ],
        interactivePrompt: {
          question: 'What is the key distinction between verification and validation in ISO 21434 Clause 14?',
          options: [
            {
              id: 'vv_1',
              text: 'Verification checks requirements; validation checks operational cybersecurity goals in the intended environment.',
              isCorrect: true,
              feedback: 'Correct! Both are essential for compliance assurance.',
              xpReward: 100
            },
            {
              id: 'vv_2',
              text: 'They mean the exact same thing.',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c5_s3',
        title: 'Scene 3: Fuzz Testing Protocol Parsers',
        subtitle: 'Automated Test Rig',
        dialogues: [
          {
            speaker: 'Nova (Lead EE Engineer)',
            avatar: 'nova',
            role: 'Engineering Lead',
            expression: 'thinking',
            text: 'We ran 50 million malformed CAN and Ethernet frames through our parser using coverage-guided fuzzing.'
          },
          {
            speaker: 'Arthur (Lead Auditor)',
            avatar: 'arthur',
            role: 'Compliance Expert',
            expression: 'neutral',
            text: 'Excellent! Clause 14 explicitly recognizes fuzz testing as a robust verification method for communication interfaces.'
          }
        ],
        interactivePrompt: {
          question: 'What is the primary objective of fuzz testing network interfaces in automotive engineering?',
          options: [
            {
              id: 'fuzz_1',
              text: 'To flood protocol parsers with malformed data to discover hidden crashes, memory leaks, or buffer overflows.',
              isCorrect: true,
              feedback: 'Spot on!',
              xpReward: 100
            },
            {
              id: 'fuzz_2',
              text: 'To clean dust off circuit boards',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c5_s4',
        title: 'Scene 4: Independent Security Assessment',
        subtitle: 'Auditor Sign-off Desk',
        dialogues: [
          {
            speaker: 'Alex (Chief Cyber Officer)',
            avatar: 'alex',
            role: 'Security Leader',
            expression: 'happy',
            text: 'For CSAL 4 components, independent vulnerability assessment and penetration testing by third-party experts is complete.'
          },
          {
            speaker: 'Hacker Hax (Simulated Threat)',
            avatar: 'hax',
            role: 'Adversary View',
            expression: 'surprised',
            text: 'Curses! Independent auditors found every vulnerability before release!',
            soundEffect: 'ZAP!'
          }
        ],
        interactivePrompt: {
          question: 'Why are higher CSAL levels (CSAL 3 and CSAL 4) subjected to independent assessment?',
          options: [
            {
              id: 'csal_ind',
              text: 'To provide higher confidence and unbiased assurance against sophisticated, highly motivated attackers.',
              isCorrect: true,
              feedback: 'Correct! Independence minimizes internal blind spots.',
              xpReward: 100
            },
            {
              id: 'csal_ind2',
              text: 'To slow down project schedules',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'q5_1',
        question: 'What is the difference between cybersecurity verification and cybersecurity validation in ISO 21434?',
        codeReference: 'ISO 21434 Clause 14',
        options: [
          'Verification proves the item meets its specified requirements; validation proves the item fulfills its intended cybersecurity goals in the operational environment.',
          'They are exact synonyms with no difference.',
          'Verification is done by marketing; validation is done by sales.',
          'Verification only applies to tires.'
        ],
        correctIndex: 0,
        explanation: 'Verification confirms requirements are met; validation confirms the operational cybersecurity goals are achieved against real-world threats.'
      },
      {
        id: 'q5_2',
        question: 'How many CSAL (Cybersecurity Assurance Level) tiers are defined in ISO 21434?',
        codeReference: 'ISO 21434 Clause 9',
        options: [
          'Two (Low / High)',
          'Four (CSAL 1 to CSAL 4)',
          'Ten',
          'None'
        ],
        correctIndex: 1,
        explanation: 'ISO 21434 defines four Cybersecurity Assurance Levels (CSAL 1, CSAL 2, CSAL 3, CSAL 4), with CSAL 4 demanding the highest rigor.'
      },
      {
        id: 'q5_3',
        question: 'Which testing technique involves feeding semi-random malformed inputs into protocol stacks to find crashes?',
        codeReference: 'ISO 21434 Clause 14',
        options: [
          'Fuzz testing',
          'Pressure washing',
          'Audio mixing',
          'Battery charging'
        ],
        correctIndex: 0,
        explanation: 'Fuzz testing is a vital automated verification technique for robust software.'
      }
    ]
  },
  {
    id: 6,
    title: 'Chapter 6: Post-Development, Production & Operations',
    subtitle: 'Guarding the vehicle across its entire lifecycle',
    clauseRange: 'ISO 21434 Clauses 15, 16 & 17',
    summary: 'Learn how vulnerability monitoring, incident response, Over-The-Air (OTA) updates, and end-of-life decommissioning keep vehicles secure long after leaving the showroom.',
    estimatedMinutes: 10,
    scenes: [
      {
        id: 'c6_s1',
        title: 'Scene 1: The Midnight CVE Alert',
        subtitle: 'Vehicle Security Operations Center (VSOC)',
        dialogues: [
          {
            speaker: 'Arthur (Lead Auditor)',
            avatar: 'arthur',
            role: 'Compliance Expert',
            expression: 'warning',
            text: 'Alert! A new zero-day vulnerability (CVE-2026-9999) has been published in our open-source TLS stack used in the telematics unit!'
          },
          {
            speaker: 'Alex (Chief Cyber Officer)',
            avatar: 'alex',
            role: 'Security Leader',
            expression: 'serious',
            text: 'Activate Post-Development Incident Response (Clause 16)! Deploy an encrypted OTA patch immediately and notify the CVE triage team.',
            soundEffect: 'ALERT!'
          },
          {
            speaker: 'Hacker Hax (Simulated Threat)',
            avatar: 'hax',
            role: 'Adversary View',
            expression: 'surprised',
            text: 'Nooo! Your continuous vulnerability monitoring and secure OTA pipeline defeated my exploit before sunset!',
            soundEffect: 'ZAP!'
          }
        ],
        interactivePrompt: {
          question: 'According to ISO 21434 Clause 16, what is required during the post-development phase when a new vulnerability is discovered?',
          options: [
            {
              id: 'opt_p1',
              text: 'Ignore it unless customers complain on social media.',
              isCorrect: false,
              feedback: 'Incorrect! Post-development vulnerability monitoring and incident response are mandatory.',
              xpReward: 0
            },
            {
              id: 'opt_p2',
              text: 'Monitor vulnerabilities continuously, analyze impact, and deploy countermeasures (such as OTA updates) via established incident response processes.',
              isCorrect: true,
              feedback: 'Spot on! Continuous monitoring and incident response ensure lifelong vehicle security.',
              xpReward: 100
            },
            {
              id: 'opt_p3',
              text: 'Recall every vehicle to the factory for a paper check.',
              isCorrect: false,
              feedback: 'Incorrect. OTA updates and digital patches are standard.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c6_s2',
        title: 'Scene 2: Secure Over-The-Air (OTA) Updates',
        subtitle: 'OTA Cloud Dispatch Center',
        dialogues: [
          {
            speaker: 'Nova (Lead EE Engineer)',
            avatar: 'nova',
            role: 'Engineering Lead',
            expression: 'thinking',
            text: 'How do we guarantee that the OTA update package is not intercepted or modified by malicious actors in transit?'
          },
          {
            speaker: 'Alex (Chief Cyber Officer)',
            avatar: 'alex',
            role: 'Security Leader',
            expression: 'happy',
            text: 'End-to-end cryptographic digital signatures verified by the hardware security module (HSM) before flashing!'
          }
        ],
        interactivePrompt: {
          question: 'What mechanism ensures authenticity and integrity of firmware updates delivered via OTA?',
          options: [
            {
              id: 'ota_sig',
              text: 'Cryptographic digital signatures verified by the ECU root-of-trust.',
              isCorrect: true,
              feedback: 'Correct! Signatures prevent tampering and unauthorized firmware installation.',
              xpReward: 100
            },
            {
              id: 'ota_sig2',
              text: 'Email confirmation',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c6_s3',
        title: 'Scene 3: Incident Response & VSOC Operations',
        subtitle: 'VSOC Monitoring Floor',
        dialogues: [
          {
            speaker: 'Arthur (Lead Auditor)',
            avatar: 'arthur',
            role: 'Compliance Expert',
            expression: 'neutral',
            text: 'Clause 16 mandates a Vehicle Security Operations Center (VSOC) to triage security alerts and coordinate incident response across the vehicle fleet.'
          },
          {
            speaker: 'Hacker Hax (Simulated Threat)',
            avatar: 'hax',
            role: 'Adversary View',
            expression: 'warning',
            text: 'Every time I probe the connected vehicle API, the VSOC detects anomalous traffic patterns!'
          }
        ],
        interactivePrompt: {
          question: 'What is the function of a Vehicle Security Operations Center (VSOC) under ISO 21434 Clause 16?',
          options: [
            {
              id: 'vsoc_1',
              text: 'To continuously monitor cybersecurity events, analyze anomalies, and coordinate incident response.',
              isCorrect: true,
              feedback: 'Spot on!',
              xpReward: 100
            },
            {
              id: 'vsoc_2',
              text: 'To wash windshields at service stations',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      },
      {
        id: 'c6_s4',
        title: 'Scene 4: Decommissioning & Retirement (Clause 17)',
        subtitle: 'Vehicle End-of-Life Facility',
        dialogues: [
          {
            speaker: 'Alex (Chief Cyber Officer)',
            avatar: 'alex',
            role: 'Security Leader',
            expression: 'happy',
            text: 'When a vehicle reaches end-of-life, Clause 17 requires secure decommissioning, wiping of cryptographic keys, and disabling cloud connectivity.'
          },
          {
            speaker: 'Nova (Lead EE Engineer)',
            avatar: 'nova',
            role: 'Engineering Lead',
            expression: 'happy',
            text: 'All private keys are securely purged from the HSM. The vehicle lifecycle is complete and secure from start to finish!'
          }
        ],
        interactivePrompt: {
          question: 'What is required during decommissioning (Clause 17) when a vehicle is permanently retired?',
          options: [
            {
              id: 'dec_1',
              text: 'Secure erasure of cryptographic keys, personal data, and disabling of remote interfaces.',
              isCorrect: true,
              feedback: 'Correct! Prevents residual data theft from scrapped vehicles.',
              xpReward: 100
            },
            {
              id: 'dec_2',
              text: 'Leaving Wi-Fi active forever',
              isCorrect: false,
              feedback: 'Incorrect.',
              xpReward: 0
            }
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'q6_1',
        question: 'What is the purpose of Clause 17 (Decommissioning) in ISO 21434?',
        codeReference: 'ISO 21434 Clause 17',
        options: [
          'To ensure secure disposal, wiping of cryptographic keys, and disabling of remote communication when a vehicle is permanently retired.',
          'To recycle the steel frame.',
          'To repaint the car.',
          'To sell old batteries on eBay.'
        ],
        correctIndex: 0,
        explanation: 'Decommissioning ensures that when a vehicle or item is taken out of service, sensitive cryptographic keys and residual data are securely purged.'
      },
      {
        id: 'q6_2',
        question: 'Why is continuous vulnerability monitoring essential under UN R155 and ISO 21434?',
        codeReference: 'ISO 21434 Clause 16.2',
        options: [
          'Because new cyber threats and vulnerabilities emerge constantly throughout the vehicle operational lifetime.',
          'To slow down internet browsing.',
          'To increase insurance rates.',
          'To check tire pressure.'
        ],
        correctIndex: 0,
        explanation: 'Threat landscapes evolve constantly; continuous monitoring ensures the vehicle remains secure against newly discovered attack vectors.'
      },
      {
        id: 'q6_3',
        question: 'What entity is responsible for monitoring cybersecurity events and coordinating incident response across vehicle fleets?',
        codeReference: 'ISO 21434 Clause 16',
        options: [
          'Vehicle Security Operations Center (VSOC)',
          'Local weather station',
          'Radio broadcast DJ',
          'Tire alignment shop'
        ],
        correctIndex: 0,
        explanation: 'VSOC handles continuous monitoring and incident response.'
      }
    ],
    caseStudy: {
      title: 'Case Study 3: The OTA Update Emergency',
      description: 'A critical security patch must be deployed via Over-The-Air (OTA) to 500,000 connected vehicles. An attacker attempts to intercept the download stream and inject malicious firmware.',
      scenario: 'You must ensure the OTA transmission mechanism complies with ISO 21434 secure software update standards.',
      tasks: [
        {
          id: 't3_1',
          prompt: 'How do you prevent malicious firmware injection during OTA transmission?',
          options: [
            { text: 'Send it over standard unencrypted HTTP for maximum speed.', correct: false, hint: 'Unencrypted updates are trivially intercepted.' },
            { text: 'Use end-to-end cryptographic digital signatures verified by the hardware security module (HSM) before installation.', correct: true, hint: 'Correct! Cryptographic signature verification ensures authenticity and integrity.' },
            { text: 'Trust that hackers will not notice.', correct: false, hint: 'Hope is not a security strategy.' }
          ]
        },
        {
          id: 't3_2',
          prompt: 'If an ECU update fails midway due to poor cellular signal, what fallback mechanism is required?',
          options: [
            { text: 'Brick the vehicle permanently.', correct: false, hint: 'Brick is unacceptable.' },
            { text: 'Dual-bank rollback flash memory architecture allowing safe fallback to the previous valid firmware image.', correct: true, hint: 'Correct! Dual-bank memory ensures reliable fail-safe updates.' }
          ]
        }
      ]
    }
  }
];

export const finalExamQuestions = [
  {
    id: 'ex_1',
    question: 'What is the primary international regulation closely tied to ISO 21434 compliance for vehicle type approval in UNECE regions?',
    options: ['UN Regulation 155 (UN R155)', 'ISO 9001', 'GDPR', 'Bluetooth 5.2'],
    correctIndex: 0,
    explanation: 'UN R155 mandates a certified CSMS and vehicle type approval for cybersecurity.'
  },
  {
    id: 'ex_2',
    question: 'Which ISO 21434 clause specifies Threat Analysis and Risk Assessment (TARA)?',
    options: ['Clause 5', 'Clause 10', 'Clause 15', 'Clause 17'],
    correctIndex: 2,
    explanation: 'Clause 15 defines the detailed requirements for TARA.'
  },
  {
    id: 'ex_3',
    question: 'What does SFOP stand for in TARA Impact Rating?',
    options: ['Software, Firmware, Operating, Protocol', 'Safety, Financial, Operational, Privacy', 'Speed, Fuel, Oil, Power', 'Secure Firewall, Open Protocol'],
    correctIndex: 1,
    explanation: 'SFOP stands for Safety, Financial, Operational, and Privacy impacts.'
  },
  {
    id: 'ex_4',
    question: 'How many Cybersecurity Assurance Levels (CSAL) are defined in ISO 21434?',
    options: ['1', '2', '4', '10'],
    correctIndex: 2,
    explanation: 'ISO 21434 defines four levels: CSAL 1 through CSAL 4.'
  },
  {
    id: 'ex_5',
    question: 'What agreement must be established between an automotive OEM and a supplier regarding cybersecurity responsibilities?',
    options: ['NDA (Non-Disclosure Agreement)', 'DIA (Cybersecurity Interface Agreement)', 'Employment Contract', 'Lease Agreement'],
    correctIndex: 1,
    explanation: 'Clause 6 mandates a Cybersecurity Interface Agreement (DIA) between customer and supplier.'
  },
  {
    id: 'ex_6',
    question: 'What is the primary role of an HSM (Hardware Security Module) in automotive cybersecurity?',
    options: ['Providing secure key storage and cryptographic isolation', 'Playing music', 'Adjusting seat temperature', 'Reading GPS coordinates without encryption'],
    correctIndex: 0,
    explanation: 'HSM provides hardware-level cryptographic isolation for keys and secure boot.'
  },
  {
    id: 'ex_7',
    question: 'When should Item Definition be performed in the vehicle development lifecycle?',
    options: ['At the end of vehicle scrapping', 'At the very beginning of the concept phase (Clause 8)', 'Only after a cyberattack occurs', 'During warranty claim processing'],
    correctIndex: 1,
    explanation: 'Item Definition is a foundational prerequisite in the concept phase.'
  },
  {
    id: 'ex_8',
    question: 'What does Clause 16 of ISO 21434 cover?',
    options: ['Cybersecurity Incident Response and Vulnerability Management in post-development', 'Painting vehicle doors', 'Tire pressure monitoring', 'Audio equalizer settings'],
    correctIndex: 0,
    explanation: 'Clause 16 deals with cybersecurity monitoring, incident response, and vulnerability management post-production.'
  },
  {
    id: 'ex_9',
    question: 'What is the relationship between a Cybersecurity Goal and a Cybersecurity Claim?',
    options: ['They are unrelated words', 'Claims state the high-level security properties, while goals and requirements operationalize them', 'Claims are only for legal marketing', 'Goals are optional recommendations'],
    correctIndex: 1,
    explanation: 'Claims state what must be assured, backed by rigorous verification against cybersecurity goals.'
  },
  {
    id: 'ex_10',
    question: 'Why is ISO 21434 essential for modern connected vehicles?',
    options: ['To prevent malicious remote attacks on safety-critical ECUs over wireless interfaces', 'To make headlights brighter', 'To improve cup holder durability', 'To reduce windshield wiper noise'],
    correctIndex: 0,
    explanation: 'Modern connected and automated vehicles face cyber threats that require rigorous engineering defenses.'
  },
  {
    id: 'ex_11',
    question: 'What is the purpose of a Cybersecurity Interface Agreement (DIA)?',
    options: ['To divide cybersecurity engineering tasks and data exchange between customer and suppliers (Clause 6)', 'To order office furniture', 'To set coffee machine schedules', 'To configure Wi-Fi routers'],
    correctIndex: 0,
    explanation: 'DIA defines supplier and OEM responsibilities under Clause 6.'
  },
  {
    id: 'ex_12',
    question: 'Which of the following is NOT one of the four risk treatment options in ISO 21434?',
    options: ['Mitigate', 'Delete', 'Avoid', 'Retain'],
    correctIndex: 1,
    explanation: 'Delete is not a risk treatment option. The four are Mitigate, Avoid, Share, Retain.'
  }
];
