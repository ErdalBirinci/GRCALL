import { Chapter, ChapterId, CharacterId } from '../types';

export const CHAPTERS: Chapter[] = [
  {
    id: ChapterId.CHAPTER_1,
    number: 1,
    title: 'Episode 1: The Fire & The Standard',
    subtitle: 'Context of the Organization (Clause 4)',
    clauseCovered: 'ISO 22301 Clause 4: Context of the Organization & Scope',
    estimatedMinutes: 15,
    unlocked: true,
    completed: false,
    badgeReward: 'Context Hero',
    badgeIcon: 'ShieldAlert',
    description: 'A sudden server room fire threatens GlobalTech Solutions! Learn why traditional DR fails without ISO 22301 BCMS, establish internal/external context, define interested parties, and set strict BCMS boundaries.',
    panels: [
      {
        id: 'c1-p1',
        panelNumber: 1,
        title: 'GLOBALTECH HQ - 09:14 AM',
        soundEffect: 'KABOOM!',
        characterId: CharacterId.CEO_VICTOR,
        dialogue: 'ALEX! The server room at HQ is spewing smoke! The payment gateway is DOWN! Our global e-commerce customers are screaming! We are losing $50,000 every minute!! DO SOMETHING!',
        contextText: 'A massive transformer overload sparked a fire in the main server hall. Fire fighters have cut off power to the building.',
        clauseTag: 'Incident Trigger',
      },
      {
        id: 'c1-p2',
        panelNumber: 2,
        title: 'ENTER CAPTAIN CONTINUITY',
        soundEffect: 'WHOOSH!',
        characterId: CharacterId.CAPTAIN_CONTINUITY,
        dialogue: 'Hold your horses, Victor! Don\'t panic. I am Captain Continuity, ISO 22301 Lead Implementer. Alex, this is why organizations need a formal Business Continuity Management System (BCMS)—not just IT backups!',
        contextText: 'Captain Continuity steps into the smoke-filled lobby with a glowing ISO 22301 playbook.',
        clauseTag: 'ISO 22301 Introduction',
        choices: [
          {
            id: 'c1-c1-a',
            text: 'Isn\'t Disaster Recovery (DR) enough to fix this fire?',
            isCorrect: false,
            points: 5,
            explanation: 'DR only recovers IT servers and data. ISO 22301 BCMS covers people, supply chains, customer communications, alternate workspaces, and legal compliance across the entire business!',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'No! DR only recovers technology. BCMS protects your PEOPLE, legal contracts, supply chain, reputation, and customer operations!',
              soundEffect: 'BUZZER!'
            }
          },
          {
            id: 'c1-c1-b',
            text: 'Captain! Where do we start building our ISO 22301 BCMS shield?',
            isCorrect: true,
            points: 20,
            explanation: 'Spot on! Under ISO 22301 Clause 4, we must FIRST understand our Organization\'s Context, Interested Parties, and BCMS Scope!',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Great mindset! Under Clause 4, we start by mapping internal/external context, interested parties, and setting BCMS scope boundaries!',
              soundEffect: 'DING DING!'
            }
          }
        ]
      },
      {
        id: 'c1-p3',
        panelNumber: 3,
        title: 'CLAUSE 4.1 - INTERNAL & EXTERNAL ISSUES',
        characterId: CharacterId.CAPTAIN_CONTINUITY,
        dialogue: 'Before drawing scope boundaries (Clause 4.3), we must analyze internal and external issues under Clause 4.1. Which factor must GlobalTech evaluate first?',
        clauseTag: 'Clause 4.1 Context',
        choices: [
          {
            id: 'c1-c1.5-a',
            text: 'Regulatory data residency laws, cloud provider SLA dependencies, and aging legacy server hardware.',
            isCorrect: true,
            points: 20,
            clauseRef: 'Clause 4.1',
            explanation: 'Correct! Clause 4.1 requires identifying relevant internal issues (infrastructure, competence) and external issues (legal, technological, market).',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Spot on! Comprehensive context analysis ensures we don\'t miss hidden regulatory or technological risks.',
              soundEffect: 'EXCELLENT!'
            }
          },
          {
            id: 'c1-c1.5-b',
            text: 'The interior wall color of the boardroom.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 4.1',
            explanation: 'Interior decor has zero impact on business continuity context.',
            characterReaction: {
              characterId: CharacterId.AUDITOR_ALICE,
              dialogue: 'Wall paint is irrelevant to ISO 22301 Clause 4 context!',
              soundEffect: 'FAIL!'
            }
          }
        ]
      },
      {
        id: 'c1-p4',
        panelNumber: 4,
        title: 'CLAUSE 4.2 - INTERESTED PARTIES',
        characterId: CharacterId.CAPTAIN_CONTINUITY,
        dialogue: 'Under Clause 4.2, we must determine interested parties and their requirements. Who depends on GlobalTech during a crisis?',
        clauseTag: 'Clause 4.2 Interested Parties',
        choices: [
          {
            id: 'c1-c2-a',
            text: 'Customers, Regulatory authorities, Employees, Cloud Suppliers, and Financial Investors.',
            isCorrect: true,
            points: 20,
            clauseRef: 'Clause 4.2',
            explanation: 'Correct! Interested parties include internal (employees, executive board) and external stakeholders (customers, regulators, key suppliers, emergency services).',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Bullseye! ISO 22301 requires mapping requirements for ALL interested parties, including legal regulations and customer SLAs!',
              soundEffect: 'AUDIT PASSED!'
            }
          },
          {
            id: 'c1-c2-b',
            text: 'Only the shareholders who want quarterly profits.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 4.2',
            explanation: 'Incorrect. Focusing solely on shareholders ignores regulatory mandates, customer contracts, and employee safety during disruptions.',
            characterReaction: {
              characterId: CharacterId.CEO_VICTOR,
              dialogue: 'I love profits, but if regulators fine us for offline data protection, shareholders won\'t be happy either!',
              soundEffect: 'FAIL!'
            }
          }
        ]
      },
      {
        id: 'c1-p5',
        panelNumber: 5,
        title: 'CLAUSE 4.3 - DEFINING THE BCMS SCOPE',
        soundEffect: 'POW!',
        characterId: CharacterId.DISASTER_DAN,
        dialogue: 'HA HA HA! Good luck trying to protect EVERYTHING at once! I’ll target your un-scoped secondary offices and crash your supplier chain!',
        contextText: 'Disaster Dan lurks in the shadows, waiting for scope ambiguities.',
        clauseTag: 'Clause 4.3',
        choices: [
          {
            id: 'c1-c3-a',
            text: 'We should include vital core services (E-Commerce Platform & Payment API), document the scope boundaries, and justify any exclusions in writing.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 4.3',
            explanation: 'ISO 22301 Clause 4.3 requires the scope to be available as documented information, clearly identifying included products, services, sites, and justifying exclusions.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Masterful choice! By documenting clear boundaries, Disaster Dan can\'t exploit ambiguous grey zones!',
              soundEffect: 'SHIELD UP!'
            }
          },
          {
            id: 'c1-c3-b',
            text: 'Let\'s keep the scope vague so we can change it whenever something breaks.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 4.3',
            explanation: 'Vague scopes lead to audit failure and unmanaged operational risks during real crises.',
            characterReaction: {
              characterId: CharacterId.AUDITOR_ALICE,
              dialogue: 'Vague scope? That is an instant Major Non-Conformity during Stage 1 audit!',
              soundEffect: 'WHACK!'
            }
          }
        ]
      },
      {
        id: 'c1-p6',
        panelNumber: 6,
        title: 'CLAUSE 4.4 - BCMS PROCESS INTEGRATION',
        characterId: CharacterId.CAPTAIN_CONTINUITY,
        dialogue: 'Finally, under Clause 4.4, we must establish, implement, maintain, and continually improve our BCMS processes. What is the key to successful integration?',
        clauseTag: 'Clause 4.4 BCMS Processes',
        choices: [
          {
            id: 'c1-c4-a',
            text: 'Integrating business continuity requirements into routine daily business processes and operational management frameworks.',
            isCorrect: true,
            points: 20,
            clauseRef: 'Clause 4.4',
            explanation: 'Correct! BCMS processes must be embedded into the organization\'s core operating rhythm, not treated as isolated paperwork.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Brilliant! Clause 4.4 mastery completed. Episode 1 conquered with flying colors!',
              soundEffect: 'LEVEL UP!'
            }
          },
          {
            id: 'c1-c4-b',
            text: 'Keeping processes locked in a safe and never looking at them.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 4.4',
            explanation: 'Locked away processes fail to integrate into operational workflows.',
            characterReaction: {
              characterId: CharacterId.DISASTER_DAN,
              dialogue: 'Yes! Hide them in the safe where nobody can use them!',
              soundEffect: 'EVIL LAUGH!'
            }
          }
        ]
      }
    ]
  },
  {
    id: ChapterId.CHAPTER_2,
    number: 2,
    title: 'Episode 2: Boardroom Battle',
    subtitle: 'Leadership & Planning (Clauses 5 & 6)',
    clauseCovered: 'ISO 22301 Clauses 5 & 6: Leadership, Policy, Roles, Risk & Objectives',
    estimatedMinutes: 15,
    unlocked: false,
    completed: false,
    badgeReward: 'Boardroom Commander',
    badgeIcon: 'Award',
    description: 'Face CEO Victor Sterling in the executive suite! Secure top management commitment (Clause 5.1), draft the official BC Policy (Clause 5.2), establish roles & authorities (Clause 5.3), and set SMART objectives (Clause 6.2).',
    panels: [
      {
        id: 'c2-p1',
        panelNumber: 1,
        title: 'EXECUTIVE SUITE - 14:00 PM',
        soundEffect: 'SLAM!',
        characterId: CharacterId.CEO_VICTOR,
        dialogue: 'Alex, Captain Continuity says ISO 22301 requires MY active leadership and a formal BC Policy. Why can\'t I just delegate this to the IT manager and focus on sales?',
        clauseTag: 'Clause 5.1 Leadership',
        choices: [
          {
            id: 'c2-c1-a',
            text: 'Because Clause 5.1 mandates that Top Management MUST demonstrate active leadership, ensure resource allocation, and align BC policy with business strategy!',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 5.1',
            explanation: 'ISO 22301 Clause 5.1 explicitly forbids delegating ultimate leadership responsibility away. Top management must direct, support, and review the BCMS.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Boom! Exactly. Without executive backing, the BCMS lacks authority and budget!',
              soundEffect: 'VICTORY!'
            }
          },
          {
            id: 'c2-c1-b',
            text: 'You\'re right CEO, IT can sign everything for you.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 5.1',
            explanation: 'Incorrect. If top management is absent, auditors will immediately issue a Major Non-Conformity.',
            characterReaction: {
              characterId: CharacterId.AUDITOR_ALICE,
              dialogue: 'Delegating Clause 5 leadership is an automatic audit fail!',
              soundEffect: 'BUZZ!'
            }
          }
        ]
      },
      {
        id: 'c2-p2',
        panelNumber: 2,
        title: 'CLAUSE 5.2 - DRAFTING THE BC POLICY',
        characterId: CharacterId.ALEX_MERCER,
        dialogue: 'CEO Victor is ready to sign! Which statements MUST be included in GlobalTech\'s official Business Continuity Policy?',
        clauseTag: 'Clause 5.2 BC Policy',
        choices: [
          {
            id: 'c2-c2-a',
            text: 'Commitment to satisfy legal/regulatory requirements, framework for setting BC objectives, and commitment to continual improvement of the BCMS.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 5.2',
            explanation: 'Clause 5.2 requires the policy to provide a framework for setting objectives, include commitments to requirements satisfaction and continual improvement, and be documented/communicated.',
            characterReaction: {
              characterId: CharacterId.CEO_VICTOR,
              dialogue: 'I like this policy! It protects our legal standing and sets clear performance standards. *PEN SCRATCHES*',
              soundEffect: 'SIGNED!'
            }
          },
          {
            id: 'c2-c2-b',
            text: 'A promise that GlobalTech will double its profits every quarter regardless of disasters.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 5.2',
            explanation: 'BC Policy governs business continuity principles and compliance, not financial sales projections.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Nice sales goal, but that belongs in an investor pitch, not an ISO BC Policy!',
              soundEffect: 'FAIL!'
            }
          }
        ]
      },
      {
        id: 'c2-p3',
        panelNumber: 3,
        title: 'CLAUSE 5.3 - ROLES, RESPONSIBILITIES & AUTHORITIES',
        characterId: CharacterId.CAPTAIN_CONTINUITY,
        dialogue: 'Under Clause 5.3, we must assign roles and authorities. Why is it crucial to designate deputies for critical incident management roles?',
        clauseTag: 'Clause 5.3 Roles & Authorities',
        choices: [
          {
            id: 'c2-c2.5-a',
            text: 'To ensure continuous command capability if primary leaders are on vacation or incapacitated during a crisis.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 5.3',
            explanation: 'Correct! Deputies ensure operational redundancy in leadership during emergencies.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Spot on! Redundancy in command roles prevents leadership paralysis.',
              soundEffect: 'APPROVED!'
            }
          },
          {
            id: 'c2-c2.5-b',
            text: 'To give everyone the title of CEO.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 5.3',
            explanation: 'Multiple CEOs create command confusion, not structured continuity.',
            characterReaction: {
              characterId: CharacterId.CEO_VICTOR,
              dialogue: 'There can only be one Victor in the executive suite!',
              soundEffect: 'DENIED!'
            }
          }
        ]
      },
      {
        id: 'c2-p4',
        panelNumber: 4,
        title: 'CLAUSE 6.1 - ACTIONS TO ADDRESS RISKS',
        characterId: CharacterId.DISASTER_DAN,
        dialogue: 'Hehehe! While you argue in the boardroom, I am plotting physical security vulnerabilities at your secondary data warehouse!',
        clauseTag: 'Clause 6.1 Risk Planning',
        choices: [
          {
            id: 'c2-c2.8-a',
            text: 'Apply Clause 6.1 risk planning: identify threats, evaluate risks, plan mitigation treatments, and integrate actions into BCMS processes.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 6.1',
            explanation: 'Correct! Clause 6.1 requires planning actions to address risks and opportunities and integrating them into operations.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Warehouse security upgraded! Disaster Dan\'s physical exploits are blocked.',
              soundEffect: 'BLOCK!'
            }
          },
          {
            id: 'c2-c2.8-b',
            text: 'Ignore warehouse security and leave doors unlocked.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 6.1',
            explanation: 'Leaving physical assets unprotected invites disaster.',
            characterReaction: {
              characterId: CharacterId.DISASTER_DAN,
              dialogue: 'Jackpot! Unlocked doors are my favorite!',
              soundEffect: 'CHAOS!'
            }
          }
        ]
      },
      {
        id: 'c2-p5',
        panelNumber: 5,
        title: 'CLAUSE 6.2 - SETTING SMART BC OBJECTIVES',
        soundEffect: 'BEEP BEEP!',
        characterId: CharacterId.CAPTAIN_CONTINUITY,
        dialogue: 'Under Clause 6.2, our Business Continuity Objectives must be measurable, monitored, and communicated. Which objective meets ISO 22301 requirements?',
        clauseTag: 'Clause 6.2 Objectives',
        choices: [
          {
            id: 'c2-c3-a',
            text: 'Ensure core payment processing resumes within RTO < 2 hours during any disruption, with bi-annual testing.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 6.2',
            explanation: 'This objective is SMART (Specific, Measurable, Achievable, Relevant, Time-bound) and aligns directly with BIA targets.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Perfect! Measurable targets with defined timeframes ensure audit compliance and real operational recovery!',
              soundEffect: 'CHECKMARK!'
            }
          },
          {
            id: 'c2-c3-b',
            text: 'Try our best to fix things quickly when bad stuff happens.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 6.2',
            explanation: '"Try our best" is vague and impossible to audit or measure quantitatively.',
            characterReaction: {
              characterId: CharacterId.AUDITOR_ALICE,
              dialogue: '"Try our best" is not a measurable objective. Audit finding logged!',
              soundEffect: 'X MARKS THE SPOT!'
            }
          }
        ]
      },
      {
        id: 'c2-p6',
        panelNumber: 6,
        title: 'CLAUSE 6.3 - PLANNING OF CHANGES',
        characterId: CharacterId.CAPTAIN_CONTINUITY,
        dialogue: 'Finally, under Clause 6.3, when planning changes to the BCMS, what must we evaluate to prevent unintended consequences?',
        clauseTag: 'Clause 6.3 Planning Changes',
        choices: [
          {
            id: 'c2-c4-a',
            text: 'The purpose of changes, potential consequences, BCMS integrity, resource availability, and responsibilities.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 6.3',
            explanation: 'Correct! Clause 6.3 ensures changes are planned systematically without breaking existing resilience.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Magnificent! Episode 2 leadership and planning mastered.',
              soundEffect: 'VICTORY!'
            }
          },
          {
            id: 'c2-c4-b',
            text: 'Nothing; make random secret changes on Friday afternoons.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 6.3',
            explanation: 'Uncontrolled changes cause systemic failures.',
            characterReaction: {
              characterId: CharacterId.AUDITOR_ALICE,
              dialogue: 'Uncontrolled changes violate Clause 6.3!',
              soundEffect: 'FAIL!'
            }
          }
        ]
      }
    ]
  },
  {
    id: ChapterId.CHAPTER_3,
    number: 3,
    title: 'Episode 3: Mobilizing the Squad',
    subtitle: 'Support & Infrastructure (Clause 7)',
    clauseCovered: 'ISO 22301 Clause 7: Resources, Competence, Awareness, Communication & Document Control',
    estimatedMinutes: 15,
    unlocked: false,
    completed: false,
    badgeReward: 'Support Master',
    badgeIcon: 'Users',
    description: 'Build your workforce resilience engine! Master Clause 7 requirements: Resources (7.1), Competence (7.2), Staff Awareness (7.3), Emergency Communications (7.4), and Document Control (7.5).',
    panels: [
      {
        id: 'c3-p1',
        panelNumber: 1,
        title: 'GLOBALTECH TRAINING HALL - 10:30 AM',
        soundEffect: 'ATTENTION!',
        characterId: CharacterId.CAPTAIN_CONTINUITY,
        dialogue: 'A plan is only as good as the team executing it! Under Clause 7.2 (Competence) and 7.3 (Awareness), what must we ensure for all GlobalTech staff?',
        clauseTag: 'Clause 7.2 & 7.3',
        choices: [
          {
            id: 'c3-c1-a',
            text: 'Ensure staff in BC roles are competent through training/experience, and all employees know the BC Policy and their personal incident duties.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 7.2 & 7.3',
            explanation: 'ISO 22301 requires documented training records for key roles, and broad awareness across all personnel regarding emergency procedures.',
            characterReaction: {
              characterId: CharacterId.ALEX_MERCER,
              dialogue: 'We just scheduled mandatory incident response training for all 500 GlobalTech employees!',
              soundEffect: 'LEVEL UP!'
            }
          },
          {
            id: 'c3-c1-b',
            text: 'Hide the emergency plans so employees don\'t panic before a disaster.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 7.3',
            explanation: 'Secrecy breeds chaos during real emergencies. Employees must be aware of their role beforehand.',
            characterReaction: {
              characterId: CharacterId.DISASTER_DAN,
              dialogue: 'Hahaha! Yes! Keep them in the dark! That makes my job so much easier!',
              soundEffect: 'CHAOS!'
            }
          }
        ]
      },
      {
        id: 'c3-p2',
        panelNumber: 2,
        title: 'CLAUSE 7.1 - RESOURCE PROVISIONING',
        characterId: CharacterId.CAPTAIN_CONTINUITY,
        dialogue: 'Under Clause 7.1, what resources must the organization determine and provide for the BCMS?',
        clauseTag: 'Clause 7.1 Resources',
        choices: [
          {
            id: 'c3-c1.5-a',
            text: 'People, infrastructure, technology, financial resources, and specialized tools needed for continuity.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 7.1',
            explanation: 'Correct! Clause 7.1 mandates providing necessary operational resources.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Resource allocation approved! Our support foundation is solid.',
              soundEffect: 'CHECK!'
            }
          },
          {
            id: 'c3-c1.5-b',
            text: 'Zero financial investment and no tools.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 7.1',
            explanation: 'Zero resources leads to guaranteed BCMS failure.',
            characterReaction: {
              characterId: CharacterId.DISASTER_DAN,
              dialogue: 'Zero resources? Perfect for my attacks!',
              soundEffect: 'WIN!'
            }
          }
        ]
      },
      {
        id: 'c3-p3',
        panelNumber: 3,
        title: 'CLAUSE 7.4 - EMERGENCY CRISIS COMMUNICATION',
        soundEffect: 'SIREN!',
        characterId: CharacterId.DISASTER_DAN,
        dialogue: 'BOOM! I just leaked a fake rumor on Twitter that GlobalTech’s servers are permanently erased! Media reporters are storming your gates!',
        clauseTag: 'Clause 7.4 Communication',
        choices: [
          {
            id: 'c3-c2-a',
            text: 'Activate Clause 7.4 procedures: Deploy designated PR spokesperson, issue verified status updates to customers, and notify regulators.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 7.4',
            explanation: 'Clause 7.4 mandates clear internal and external communication protocols, specifying WHO speaks to press, WHAT is communicated, and HOW.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Brilliant! Controlled, transparent communication destroys rumors and safeguards brand reputation!',
              soundEffect: 'SPEAKER POP!'
            }
          },
          {
            id: 'c3-c2-b',
            text: 'Let any employee tweet whatever opinion they have.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 7.4',
            explanation: 'Uncoordinated messaging creates PR disaster, panic, and potential legal non-compliance.',
            characterReaction: {
              characterId: CharacterId.CEO_VICTOR,
              dialogue: 'NO! Uncontrolled tweets will destroy our stock value in 5 minutes!',
              soundEffect: 'CRASH!'
            }
          }
        ]
      },
      {
        id: 'c3-p4',
        panelNumber: 4,
        title: 'CLAUSE 7.5 - DOCUMENTED INFORMATION CONTROL',
        characterId: CharacterId.AUDITOR_ALICE,
        dialogue: 'Alex Mercer! Where are your BCP documents stored, and how are version controls maintained?',
        clauseTag: 'Clause 7.5 Document Control',
        choices: [
          {
            id: 'c3-c3-a',
            text: 'In a secure cloud repository with offline encrypted copies, version control, access permissions, and approval workflows.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 7.5',
            explanation: 'Clause 7.5 requires documents to be controlled regarding distribution, access, security, versioning, and availability when needed (including offline!).',
            characterReaction: {
              characterId: CharacterId.AUDITOR_ALICE,
              dialogue: 'Impressive! Document control requirements under 7.5.3 are fully satisfied.',
              soundEffect: 'APPROVED!'
            }
          },
          {
            id: 'c3-c3-b',
            text: 'Saved on a USB flash drive sitting on my desk with sticky notes.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 7.5',
            explanation: 'Unsecured USB drives risk loss, theft, lack of versioning, and unavailability during remote crises.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'If the office burns, that USB stick melts! Always maintain secure, available document controls.',
              soundEffect: 'MELT!'
            }
          }
        ]
      }
    ]
  },
  {
    id: ChapterId.CHAPTER_4,
    number: 4,
    title: 'Episode 4: Trial By Fire',
    subtitle: 'Operation: BIA, Risk & Strategy (Clause 8)',
    clauseCovered: 'ISO 22301 Clause 8: Operational Planning, BIA, Risk, Strategy, Plans & Exercises',
    estimatedMinutes: 20,
    unlocked: false,
    completed: false,
    badgeReward: 'Crisis Strategist',
    badgeIcon: 'Zap',
    description: 'The operational core of ISO 22301! Perform Business Impact Analysis (8.2.2), calculate MTPD, RTO, RPO & MBCO metrics, conduct Risk Assessments (8.2.3), formulate BC Strategies (8.3), establish BCP (8.4), and execute drills (8.5).',
    panels: [
      {
        id: 'c4-p1',
        panelNumber: 1,
        title: 'CLAUSE 8.2.2 - THE BIA MATRIX ROOM',
        soundEffect: 'CALCULATING...',
        characterId: CharacterId.CAPTAIN_CONTINUITY,
        dialogue: 'Alex, welcome to the Business Impact Analysis (BIA) laboratory! We must map parameters for GlobalTech\'s Payment Engine:',
        contextText: 'BIA metrics define your survival limits during disruptions.',
        clauseTag: 'Clause 8.2.2 BIA',
        choices: [
          {
            id: 'c4-c1-a',
            text: 'MTPD = 4 hrs (Max tolerable outage), RTO = 2 hrs (Target recovery time), RPO = 15 mins (Max data loss gap).',
            isCorrect: true,
            points: 30,
            clauseRef: 'Clause 8.2.2',
            explanation: 'Perfect alignment! RTO (2h) < MTPD (4h) ensures recovery completes before intolerable disruption occurs. RPO (15m) safeguards transaction integrity.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Golden rule mastered! RTO is always strictly smaller than MTPD!',
              soundEffect: 'BULLSEYE!'
            }
          },
          {
            id: 'c4-c1-b',
            text: 'MTPD = 2 hrs, RTO = 6 hrs, RPO = 3 days.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 8.2.2',
            explanation: 'Fatal error! If RTO is 6 hours and MTPD is 2 hours, the business collapses 4 hours before systems recover!',
            characterReaction: {
              characterId: CharacterId.DISASTER_DAN,
              dialogue: 'HA HA HA! Setting RTO longer than MTPD guarantees your bankruptcy! I win!',
              soundEffect: 'KABOOM!'
            }
          }
        ]
      },
      {
        id: 'c4-p2',
        panelNumber: 2,
        title: 'CLAUSE 8.2.3 - OPERATIONAL RISK ASSESSMENT',
        characterId: CharacterId.CAPTAIN_CONTINUITY,
        dialogue: 'Under Clause 8.2.3, we must evaluate threats and vulnerabilities for critical activities. What is the goal of operational risk assessment?',
        clauseTag: 'Clause 8.2.3 Risk Assessment',
        choices: [
          {
            id: 'c4-c1.5-a',
            text: 'Identify disruption scenarios, rate likelihood/impact, and prioritize treatments to protect critical processes.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 8.2.3',
            explanation: 'Correct! Risk assessment connects threats to operational impacts.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Spot on! Risk assessment focuses our defenses where they matter most.',
              soundEffect: 'SECURE!'
            }
          },
          {
            id: 'c4-c1.5-b',
            text: 'Ignore all operational threats.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 8.2.3',
            explanation: 'Ignoring operational risk guarantees disaster.',
            characterReaction: {
              characterId: CharacterId.DISASTER_DAN,
              dialogue: 'Ignore risks? Music to my ears!',
              soundEffect: 'LAUGH!'
            }
          }
        ]
      },
      {
        id: 'c4-p3',
        panelNumber: 3,
        title: 'CLAUSE 8.3 - BUSINESS CONTINUITY STRATEGIES',
        soundEffect: 'ALERT!',
        characterId: CharacterId.DISASTER_DAN,
        dialogue: 'I just launched a Ransomware attack that encrypted GlobalTech’s primary cloud cluster! What’s your Clause 8.3 Strategy, hero?',
        clauseTag: 'Clause 8.3 Strategy',
        choices: [
          {
            id: 'c4-c2-a',
            text: 'Activate redundant hot-site cloud failover in region B, restore Immutable Backups (RPO < 15m), and switch DNS routes.',
            isCorrect: true,
            points: 30,
            clauseRef: 'Clause 8.3',
            explanation: 'Clause 8.3 requires pre-established strategies and technical/operational solutions based on BIA outputs.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Region B failover engaged! Systems restored in 48 minutes — well inside our 2-hour RTO!',
              soundEffect: 'SUCCESS CHIME!'
            }
          },
          {
            id: 'c4-c2-b',
            text: 'Pay Disaster Dan 1,000 Bitcoins and pray he sends a working decryption key.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 8.3',
            explanation: 'Paying ransom is NOT a valid ISO 22301 Business Continuity Strategy and offers zero operational guarantees.',
            characterReaction: {
              characterId: CharacterId.CEO_VICTOR,
              dialogue: 'We don\'t pay criminals! Activate the backup failover strategy immediately!',
              soundEffect: 'DENIED!'
            }
          }
        ]
      },
      {
        id: 'c4-p4',
        panelNumber: 4,
        title: 'CLAUSE 8.4 - BUSINESS CONTINUITY PLANS (BCP)',
        characterId: CharacterId.CAPTAIN_CONTINUITY,
        dialogue: 'Under Clause 8.4, what must our Business Continuity Plans provide during an active incident?',
        clauseTag: 'Clause 8.4 BCP Procedures',
        choices: [
          {
            id: 'c4-c2.5-a',
            text: 'Clear, actionable procedures, roles, responsibilities, and communication steps to manage and recover operations.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 8.4',
            explanation: 'Correct! BCPs must offer step-by-step guidance for emergency response teams.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Actionable plans deployed! Teams know exactly what to do.',
              soundEffect: 'READY!'
            }
          },
          {
            id: 'c4-c2.5-b',
            text: 'Vague motivational quotes with no instructions.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 8.4',
            explanation: 'Motivational quotes do not recover servers during a fire.',
            characterReaction: {
              characterId: CharacterId.AUDITOR_ALICE,
              dialogue: 'Quotes are nice, but where are the recovery procedures? Non-conformity!',
              soundEffect: 'FAIL!'
            }
          }
        ]
      },
      {
        id: 'c4-p5',
        panelNumber: 5,
        title: 'CLAUSE 8.5 - EXERCISING & TESTING PROGRAM',
        characterId: CharacterId.AUDITOR_ALICE,
        dialogue: 'You have a written BCP plan, but how often do you test it under Clause 8.5?',
        clauseTag: 'Clause 8.5 Testing',
        choices: [
          {
            id: 'c4-c3-a',
            text: 'We run planned exercises (Tabletop scenarios, technical failover simulations, and annual full-scale drills) and update plans based on findings.',
            isCorrect: true,
            points: 30,
            clauseRef: 'Clause 8.5',
            explanation: 'Clause 8.5 requires regular exercise programs to validate continuity arrangements and update documented plans.',
            characterReaction: {
              characterId: CharacterId.AUDITOR_ALICE,
              dialogue: 'Solid exercise records! You proved your BCP works in practice, not just on paper.',
              soundEffect: 'EXAM PASS!'
            }
          },
          {
            id: 'c4-c3-b',
            text: 'We never test because testing takes too much time.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 8.5',
            explanation: 'Untested plans are major non-conformities under Clause 8.5.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'An untested plan is a fairy tale. You must exercise regularly!',
              soundEffect: 'ERROR!'
            }
          }
        ]
      }
    ]
  },
  {
    id: ChapterId.CHAPTER_5,
    number: 5,
    title: 'Episode 5: The Aftermath & Continuous Armor',
    subtitle: 'Performance & Improvement (Clauses 9 & 10)',
    clauseCovered: 'ISO 22301 Clauses 9 & 10: Performance Evaluation, Internal Audit, Management Review & Corrective Action',
    estimatedMinutes: 15,
    unlocked: false,
    completed: false,
    badgeReward: 'Audit Commander',
    badgeIcon: 'CheckCircle2',
    description: 'Evaluate BCMS health! Master Clause 9 performance metrics, execute Internal Audits (9.2), conduct Management Reviews (9.3), and apply Corrective Actions (10.1) for continual enhancement.',
    panels: [
      {
        id: 'c5-p1',
        panelNumber: 1,
        title: 'CLAUSE 9.1 - MONITORING & MEASUREMENT',
        characterId: CharacterId.CAPTAIN_CONTINUITY,
        dialogue: 'Under Clause 9.1, how must we evaluate the performance and effectiveness of our BCMS?',
        clauseTag: 'Clause 9.1 Monitoring',
        choices: [
          {
            id: 'c5-c0.5-a',
            text: 'Through robust KPIs, metrics, operational testing evaluations, and regular performance analysis.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 9.1',
            explanation: 'Correct! Clause 9.1 mandates measuring BCMS performance and effectiveness.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Metrics locked in! We measure what matters.',
              soundEffect: 'TRACKING!'
            }
          },
          {
            id: 'c5-c0.5-b',
            text: 'By guessing how well we feel things are going.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 9.1',
            explanation: 'Guessing is not metric evaluation.',
            characterReaction: {
              characterId: CharacterId.AUDITOR_ALICE,
              dialogue: 'Guesses are not measurable performance data!',
              soundEffect: 'FAIL!'
            }
          }
        ]
      },
      {
        id: 'c5-p2',
        panelNumber: 2,
        title: 'CLAUSE 9.2 - INTERNAL AUDIT DAY',
        soundEffect: 'CLIPBOARD CHECK',
        characterId: CharacterId.AUDITOR_ALICE,
        dialogue: 'Under Clause 9.2, GlobalTech must conduct internal audits at planned intervals. Who selected the internal audit team?',
        clauseTag: 'Clause 9.2 Internal Audit',
        choices: [
          {
            id: 'c5-c1-a',
            text: 'Independent, trained auditors from our Risk & Quality department who do not audit their own work.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 9.2',
            explanation: 'ISO 22301 requires internal auditors to be objective and impartial, ensuring they do not audit their own activities.',
            characterReaction: {
              characterId: CharacterId.AUDITOR_ALICE,
              dialogue: 'Auditor independence verified! That complies with Clause 9.2 requirements.',
              soundEffect: 'PASSED!'
            }
          },
          {
            id: 'c5-c1-b',
            text: 'Alex Mercer audited his own written BCP plans.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 9.2',
            explanation: 'Auditing your own work violates auditor impartiality rules under Clause 9.2.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'You can\'t grade your own exam paper! Select an impartial internal auditor.',
              soundEffect: 'FAIL!'
            }
          }
        ]
      },
      {
        id: 'c5-p3',
        panelNumber: 3,
        title: 'CLAUSE 9.3 - MANAGEMENT REVIEW BOARD',
        soundEffect: 'GAVEL SOUND!',
        characterId: CharacterId.CEO_VICTOR,
        dialogue: 'Top management is convened for our annual Clause 9.3 Management Review! What agenda items must we evaluate?',
        clauseTag: 'Clause 9.3 Management Review',
        choices: [
          {
            id: 'c5-c2-a',
            text: 'Status of previous review actions, BIA updates, audit results, exercise outcomes, non-conformities, and resource adequacy.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 9.3',
            explanation: 'Clause 9.3 specifies mandatory review inputs including audit findings, exercise results, risk changes, and improvement opportunities.',
            characterReaction: {
              characterId: CharacterId.CEO_VICTOR,
              dialogue: 'Review complete! Budget approved for automated disaster failover upgrades next quarter!',
              soundEffect: 'BUDGET APPROVED!'
            }
          },
          {
            id: 'c5-c2-b',
            text: 'Just ordering pizza and discussing office sports pools.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 9.3',
            explanation: 'Management review requires formal documented agendas reviewing BCMS performance.',
            characterReaction: {
              characterId: CharacterId.AUDITOR_ALICE,
              dialogue: 'Pizza is delicious, but it won\'t pass an ISO 22301 Clause 9.3 audit review!',
              soundEffect: 'NO NO NO!'
            }
          }
        ]
      },
      {
        id: 'c5-p4',
        panelNumber: 4,
        title: 'CLAUSE 10.1 - CORRECTIVE ACTION LOOP',
        soundEffect: 'FIX IT!',
        characterId: CharacterId.CAPTAIN_CONTINUITY,
        dialogue: 'During our drill, we discovered that secondary staff were 15 minutes late to log into emergency portals. How do we apply Clause 10.1?',
        clauseTag: 'Clause 10.1 Corrective Action',
        choices: [
          {
            id: 'c5-c3-a',
            text: 'Investigate root cause (lack of single sign-on access), issue Corrective Action Plan (CAP), deploy SSO tokens, and verify effectiveness.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 10.1',
            explanation: 'Clause 10.1 requires root cause analysis, implementing corrective actions, and evaluating their effectiveness to prevent recurrence.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'That is the essence of continual improvement! Turning weaknesses into unshakeable armor.',
              soundEffect: 'ARMOR UP!'
            }
          },
          {
            id: 'c5-c3-b',
            text: 'Ignore the 15-minute delay and hope it disappears next time.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 10.1',
            explanation: 'Ignoring operational failures violates Clause 10.1 and guarantees recurrence during real disasters.',
            characterReaction: {
              characterId: CharacterId.DISASTER_DAN,
              dialogue: 'Yes! Ignore it! Next time I\'ll use that 15-minute delay to destroy your databases!',
              soundEffect: 'EVIL LAUGH!'
            }
          }
        ]
      },
      {
        id: 'c5-p5',
        panelNumber: 5,
        title: 'CLAUSE 10.2 - CONTINUAL IMPROVEMENT',
        characterId: CharacterId.CAPTAIN_CONTINUITY,
        dialogue: 'Finally, under Clause 10.2, what must the organization continually improve?',
        clauseTag: 'Clause 10.2 Continual Improvement',
        choices: [
          {
            id: 'c5-c4-a',
            text: 'Continually improve the suitability, adequacy, and effectiveness of the Business Continuity Management System.',
            isCorrect: true,
            points: 25,
            clauseRef: 'Clause 10.2',
            explanation: 'Correct! Clause 10.2 mandates proactive continual enhancement of the BCMS.',
            characterReaction: {
              characterId: CharacterId.CAPTAIN_CONTINUITY,
              dialogue: 'Magnificent! Episode 5 mastered. We are ready for final certification!',
              soundEffect: 'TRIUMPH!'
            }
          },
          {
            id: 'c5-c4-b',
            text: 'Stop improving once certified and never review anything again.',
            isCorrect: false,
            points: 0,
            clauseRef: 'Clause 10.2',
            explanation: 'Stagnation leads to certification revocation during surveillance audits.',
            characterReaction: {
              characterId: CharacterId.AUDITOR_ALICE,
              dialogue: 'Stopping improvement is an automatic surveillance failure!',
              soundEffect: 'FAIL!'
            }
          }
        ]
      }
    ]
  },
  {
    id: ChapterId.CHAPTER_6,
    number: 6,
    title: 'Episode 6: The Auditor\'s Verdict',
    subtitle: 'Final ISO 22301 Lead Implementer Certification',
    clauseCovered: 'Full Standard Certification Audit (Clauses 4 to 10 - 100 Question Exam)',
    estimatedMinutes: 30,
    unlocked: false,
    completed: false,
    badgeReward: 'ISO 22301 Lead Implementer Legend',
    badgeIcon: 'Trophy',
    description: 'Auditor Alice has arrived with her official accreditation clipboard! Take the comprehensive 100-question scenario exam (80% pass mark) to earn your official ISO 22301 Lead Implementer Certificate.',
    panels: [
      {
        id: 'c6-p1',
        panelNumber: 1,
        title: 'AUDIT DAY HAS ARRIVED',
        soundEffect: 'DRUMROLL...',
        characterId: CharacterId.AUDITOR_ALICE,
        dialogue: 'Alex Mercer! You have journeyed through Context (Clause 4), Leadership (Clause 5), Planning (Clause 6), Support (Clause 7), Operations & BIA (Clause 8), Performance (Clause 9), and Improvement (Clause 10). Now, prove your mastery in the 100-question Lead Implementer Certification Exam!',
        contextText: 'Pass threshold: 80% (80/100 correct answers). Earn your official ISO 22301 Certificate of Completion!',
        clauseTag: 'ISO 22301 Certification Exam'
      }
    ]
  }
];
