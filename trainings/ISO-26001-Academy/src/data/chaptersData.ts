import { Chapter } from '../types';

export const chapters: Chapter[] = [
  {
    id: 'ch-1',
    number: 1,
    title: 'The ApexCorp Awakening: What is ISO 26001?',
    subtitle: 'From Profit-Only to Purpose & Social Responsibility',
    estimatedMinutes: 8,
    description: 'Witness the boardroom crisis at ApexCorp where quarterly profits hide environmental and social disasters. Meet Captain Compliance and learn the foundational pillars of ISO 26001.',
    panels: [
      {
        id: 'p1-1',
        speaker: 'CEO Victor Vance',
        speakerRole: 'ApexCorp Chief Executive',
        avatarType: 'villain',
        emotion: 'shocked',
        dialogue: 'Stock prices are up 10%! Why are global activists picketing outside our headquarters?! What is this "Social Responsibility" uproar?!',
        soundEffect: 'CRASH!',
        backgroundMood: 'boardroom'
      },
      {
        id: 'p1-2',
        speaker: 'Captain Compliance (Alex)',
        speakerRole: 'ISO 26001 Lead Auditor',
        avatarType: 'hero',
        emotion: 'confident',
        dialogue: 'Because profit without principle is a ticking time bomb, Victor. Welcome to the era of ISO 26001! Society no longer tolerates blind growth.',
        soundEffect: 'BAM!',
        backgroundMood: 'boardroom'
      },
      {
        id: 'p1-3',
        speaker: 'Elena',
        speakerRole: 'Sustainability Director',
        avatarType: 'mentor',
        emotion: 'thinking',
        dialogue: 'ISO 26001 isn’t just a badge. It’s the definitive international framework for integrating social responsibility, transparency, and ethical governance across all operations.',
        backgroundMood: 'office'
      },
      {
        id: 'p1-4',
        speaker: 'Captain Compliance (Alex)',
        speakerRole: 'ISO 26001 Lead Auditor',
        avatarType: 'hero',
        emotion: 'triumph',
        dialogue: 'Let’s examine the core principles and scope of ISO 26001. Your survival as a global enterprise depends on mastering every single one!',
        soundEffect: 'ZAP!',
        backgroundMood: 'office'
      }
    ],
    scenarios: [
      {
        id: 'sc-1a',
        title: 'The Executive Dilemma: Fast-Tracking vs. Community Rights',
        situation: 'ApexCorp is planning a major new factory in a developing region. Local officials hint that environmental impact assessments can be fast-tracked if ApexCorp waives community consultation meetings. What do you advise?',
        options: [
          {
            id: 'opt-1a-1',
            text: 'Accept the shortcut. Speed to market is critical for quarterly shareholder targets.',
            isCorrect: false,
            ethicalImpact: -25,
            feedback: 'Catastrophic failure! Violates stakeholder engagement and transparency principles. Activists will shut down the plant within months.',
            isoClause: 'ISO 26001 Clause 4.3 & 7.3 - Stakeholder Identification and Engagement'
          },
          {
            id: 'opt-1a-2',
            text: 'Reject the shortcut immediately. Initiate full community consultations and rigorous environmental vetting.',
            isCorrect: true,
            ethicalImpact: 25,
            feedback: 'Brilliant! True social responsibility starts with transparent dialogue and respecting local community rights.',
            isoClause: 'ISO 26001 Clause 6.8 - Community Involvement & Development'
          },
          {
            id: 'opt-1a-3',
            text: 'Proceed with the plant but hire a PR firm to spin the local community backlash positively.',
            isCorrect: false,
            ethicalImpact: -15,
            feedback: 'Greenwashing! ISO 26001 strictly condemns deceptive communication and lack of genuine accountability.',
            isoClause: 'ISO 26001 Principle 3 - Transparency & Ethical Behavior'
          }
        ]
      },
      {
        id: 'sc-1b',
        title: 'The Boardroom Briefing on Accountability',
        situation: 'Board members argue that social responsibility is a distraction from maximizing shareholder value. How should Captain Compliance frame the business case for ISO 26001?',
        options: [
          {
            id: 'opt-1b-1',
            text: 'Agree to dilute the sustainability budget to appease short-term investors.',
            isCorrect: false,
            ethicalImpact: -20,
            feedback: 'Short-sighted! Ignoring social responsibility creates massive regulatory, legal, and reputational liabilities.',
            isoClause: 'ISO 26001 Principle 1 - Accountability'
          },
          {
            id: 'opt-1b-2',
            text: 'Present data showing how ethical governance prevents catastrophic boycotts, lowers cost of capital, and ensures long-term resilience.',
            isCorrect: true,
            ethicalImpact: 25,
            feedback: 'Spot on! Sustainable organizations outperform peers by aligning profitability with societal well-being.',
            isoClause: 'ISO 26001 Principle 1 & 2 - Accountability & Transparency'
          }
        ]
      },
      {
        id: 'sc-1c',
        title: 'Defining the Organizational Boundary',
        situation: 'When establishing the ISO 26001 management system, the operations team wants to exclude overseas subsidiaries with poor labor standards to make the audit easier. What is your decision?',
        options: [
          {
            id: 'opt-1c-1',
            text: 'Exclude subsidiaries to present an artificially clean report.',
            isCorrect: false,
            ethicalImpact: -30,
            feedback: 'Severe violation! ISO 26001 requires organizations to address impacts across their entire sphere of influence and supply chain.',
            isoClause: 'ISO 26001 Clause 7.2 - Sphere of Influence'
          },
          {
            id: 'opt-1c-2',
            text: 'Include all subsidiaries and initiate immediate compliance mentoring across the entire operational footprint.',
            isCorrect: true,
            ethicalImpact: 30,
            feedback: 'Exemplary leadership! True social responsibility encompasses all entities within the organization’s sphere of influence.',
            isoClause: 'ISO 26001 Clause 7.2 - Sphere of Influence & Control'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1-1',
        question: 'What is the primary objective of ISO 26001?',
        options: [
          'To maximize short-term share buybacks and executive bonuses.',
          'To assist organizations in contributing to sustainable development by addressing social, environmental, and ethical impacts.',
          'To replace national labor and tax laws with international arbitration.',
          'To certify that a company emits zero carbon emissions from day one.'
        ],
        correctIndex: 1,
        explanation: 'ISO 26001 provides guidance on how organizations can operate in a socially responsible way by integrating ethical behavior, transparency, and sustainable practices.',
        isoReference: 'ISO 26001 Scope & Purpose'
      },
      {
        id: 'q1-2',
        question: 'Which of the following is NOT one of the core principles of ISO 26001?',
        options: [
          'Accountability',
          'Transparency',
          'Maximizing Shareholder Dividend Priority over all else',
          'Respect for the rule of law'
        ],
        correctIndex: 2,
        explanation: 'ISO 26001 emphasizes stakeholder interests over narrow shareholder primacy, balancing impacts across society and environment.',
        isoReference: 'ISO 26001 Clause 4 - Principles of Social Responsibility'
      },
      {
        id: 'q1-3',
        question: 'What does "Sphere of Influence" mean in ISO 26001 context?',
        options: [
          'The social media follower count of the CEO.',
          'The range of relationships where an organization has the ability to affect decisions or activities.',
          'The physical property radius around a warehouse.',
          'The legal jurisdiction where corporate taxes are filed.'
        ],
        correctIndex: 1,
        explanation: 'Sphere of influence refers to relationships through which the organization can affect the decisions or activities of individuals or entities.',
        isoReference: 'ISO 26001 Definitions & Concepts'
      },
      {
        id: 'q1-4',
        question: 'How does ISO 26001 define the relationship between compliance with law and social responsibility?',
        options: [
          'Compliance with law is a mandatory minimum, but social responsibility goes beyond legal compliance.',
          'Compliance with law is optional if social initiatives are funded.',
          'International standards supersede national laws in every case.',
          'Legal compliance is irrelevant as long as profits grow.'
        ],
        correctIndex: 0,
        explanation: 'Respect for the rule of law is fundamental; an organization must comply with all applicable laws while exceeding them through ethical commitment.',
        isoReference: 'ISO 26001 Principle 4 - Respect for Rule of Law'
      },
      {
        id: 'q1-5',
        question: 'Why is stakeholder engagement critical during the inception of an ISO 26001 program?',
        options: [
          'It is merely a PR checkbox to satisfy auditors.',
          'It identifies affected parties, uncovers hidden risks, and builds legitimate mutual trust.',
          'It allows the company to bypass local environmental regulations.',
          'It guarantees tax exemptions from local governments.'
        ],
        correctIndex: 1,
        explanation: 'Stakeholder engagement ensures that organizational decisions account for those impacted, mitigating conflict and fostering sustainable trust.',
        isoReference: 'ISO 26001 Clause 5 & 7 - Stakeholder Identification'
      },
      {
        id: 'q1-6',
        question: 'What is the role of top management in ISO 26001 implementation?',
        options: [
          'Delegating all responsibility to junior interns.',
          'Demonstrating active leadership, ethical commitment, and resource allocation for social responsibility.',
          'Signing checks without reviewing operational practices.',
          'Focusing exclusively on stock market valuation.'
        ],
        correctIndex: 1,
        explanation: 'Top management must lead by example and integrate social responsibility into core corporate strategy and governance.',
        isoReference: 'ISO 26001 Clause 5 - Leadership and Governance'
      }
    ],
    keyTakeaways: [
      'Social responsibility is no longer optional; it is fundamental to business continuity.',
      'ISO 26001 balances economic goals with environmental and societal well-being.',
      'Transparency and accountability replace corporate secrecy and greenwashing.'
    ]
  },
  {
    id: 'ch-2',
    number: 2,
    title: 'Organizational Governance & The Ethical Compass',
    subtitle: 'Building Trust from the Boardroom Down',
    estimatedMinutes: 8,
    description: 'An anonymous whistleblower leaks financial irregularities in ApexCorp. Learn how ISO 26001 governs decision-making structures, anti-corruption policies, and whistleblower protection.',
    panels: [
      {
        id: 'p2-1',
        speaker: 'Whistleblower "Anon"',
        speakerRole: 'ApexCorp Internal Accountant',
        avatarType: 'worker',
        emotion: 'shocked',
        dialogue: 'They are hiding millions in offshore slush funds to bribe regulators! I had to leak the files. Someone has to stop them!',
        soundEffect: 'GASP!',
        backgroundMood: 'office'
      },
      {
        id: 'p2-2',
        speaker: 'Captain Compliance (Alex)',
        speakerRole: 'ISO 26001 Lead Auditor',
        avatarType: 'hero',
        emotion: 'determined',
        dialogue: 'Whistleblowers are the immune system of an ethical corporation! Under ISO 26001 Clause 6.2, retaliation is the ultimate governance failure.',
        soundEffect: 'BOOM!',
        backgroundMood: 'boardroom'
      }
    ],
    scenarios: [
      {
        id: 'sc-2a',
        title: 'Handling the Whistleblower Leak',
        situation: 'Internal audit discovers that an executive authorized secret payments to secure a municipal contract. The executive demands you bury the report. What do you do?',
        options: [
          {
            id: 'opt-2a-1',
            text: 'Bury the report to protect executive reputation and short-term stock price.',
            isCorrect: false,
            ethicalImpact: -30,
            feedback: 'Corrupt cover-up! Violates anti-corruption, accountability, and governance principles.',
            isoClause: 'ISO 26001 Clause 6.2 - Anti-Corruption & Governance'
          },
          {
            id: 'opt-2a-2',
            text: 'Escalate immediately to the Board Audit Committee and initiate an independent forensic investigation.',
            isCorrect: true,
            ethicalImpact: 25,
            feedback: 'Outstanding! Robust governance requires independent oversight and zero tolerance for corruption.',
            isoClause: 'ISO 26001 Clause 6.2 - Organizational Governance'
          }
        ]
      },
      {
        id: 'sc-2b',
        title: 'Designing the Anonymous Reporting Channel',
        situation: 'ApexCorp needs to set up a grievance mechanism for employees to report ethical breaches safely. Management wants reports routed directly to the CEO’s personal email. What is your recommendation?',
        options: [
          {
            id: 'opt-2b-1',
            text: 'Approve CEO routing for direct executive visibility.',
            isCorrect: false,
            ethicalImpact: -20,
            feedback: 'Flawed! Employees will fear retaliation if reports go to the executive suite. Independent channels are mandatory.',
            isoClause: 'ISO 26001 Clause 6.2.3 - Whistleblower Protection & Grievance Mechanisms'
          },
          {
            id: 'opt-2b-2',
            text: 'Establish an independent, encrypted third-party hotline with guaranteed anonymity and anti-retaliation safeguards.',
            isCorrect: true,
            ethicalImpact: 25,
            feedback: 'Perfect! Confidentiality and independence encourage genuine reporting and protect whistleblowers.',
            isoClause: 'ISO 26001 Clause 6.2.3 - Fair & Secure Grievance Resolution'
          }
        ]
      },
      {
        id: 'sc-2c',
        title: 'Executive Compensation Alignment',
        situation: 'ApexCorp shareholders propose tying executive bonuses strictly to quarterly earnings per share (EPS), ignoring environmental and social metrics. How do you respond?',
        options: [
          {
            id: 'opt-2c-1',
            text: 'Accept EPS-only bonuses to keep investors happy.',
            isCorrect: false,
            ethicalImpact: -15,
            feedback: 'Short-termism! Financial-only incentives encourage reckless cost-cutting on safety and ethics.',
            isoClause: 'ISO 26001 Clause 6.2 - Governance & Incentive Structures'
          },
          {
            id: 'opt-2c-2',
            text: 'Incorporate ESG (Environmental, Social, Governance) key performance indicators into executive compensation formulas.',
            isCorrect: true,
            ethicalImpact: 25,
            feedback: 'Exemplary! Aligning executive pay with ethical and social metrics ensures long-term sustainable stewardship.',
            isoClause: 'ISO 26001 Clause 6.2 - Incentive Alignment & Governance'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q2-1',
        question: 'What is the cornerstone of effective organizational governance under ISO 26001?',
        options: [
          'Absolute centralized control by the CEO with zero oversight.',
          'Accountability, transparency, ethical behavior, and respect for stakeholder interests.',
          'Minimizing transparency to protect trade secrets.',
          'Relying solely on external audits once a decade.'
        ],
        correctIndex: 1,
        explanation: 'Organizational governance under ISO 26001 requires accountability, transparency, ethical conduct, and consideration of stakeholder expectations.',
        isoReference: 'ISO 26001 Clause 6.2 - Organizational Governance'
      },
      {
        id: 'q2-2',
        question: 'How should an organization handle reports of corruption or ethical breaches?',
        options: [
          'Dismiss them if the employee is junior.',
          'Establish secure, confidential, and accessible grievance mechanisms with strict anti-retaliation protections.',
          'Publicly shame the reporter to deter others.',
          'Handle them informally without documentation.'
        ],
        correctIndex: 1,
        explanation: 'ISO 26001 mandates secure grievance mechanisms and robust whistleblower protection against retaliation.',
        isoReference: 'ISO 26001 Clause 6.2.3 - Anti-Corruption & Grievance'
      },
      {
        id: 'q2-3',
        question: 'What is the role of the board of directors in social responsibility governance?',
        options: [
          'To rubber-stamp management decisions without review.',
          'To provide independent oversight, ethical leadership, and ensure social responsibility is integrated into strategy.',
          'To handle day-to-day customer service complaints.',
          'To avoid legal liability by staying uninformed.'
        ],
        correctIndex: 1,
        explanation: 'The board holds ultimate governance responsibility for ensuring ethical integrity and social responsibility integration.',
        isoReference: 'ISO 26001 Clause 6.2 - Board Governance'
      },
      {
        id: 'q2-4',
        question: 'Why is transparency essential in organizational decision-making?',
        options: [
          'It allows competitors to copy proprietary formulas.',
          'It builds stakeholder trust, deters corruption, and enables informed scrutiny.',
          'It is required only when facing lawsuits.',
          'It replaces the need for financial statements.'
        ],
        correctIndex: 1,
        explanation: 'Transparency enables stakeholders to understand organizational activities and verify ethical commitment.',
        isoReference: 'ISO 26001 Principle 3 - Transparency'
      },
      {
        id: 'q2-5',
        question: 'What does "due diligence" mean in the governance of supply chains?',
        options: [
          'Checking supplier credit scores only.',
          'Proactively identifying, preventing, and mitigating adverse social and environmental impacts across operations and suppliers.',
          'Waiting until a supplier is sued before taking action.',
          'Accepting supplier self-certification without verification.'
        ],
        correctIndex: 1,
        explanation: 'Due diligence is a comprehensive, proactive process to identify and address actual and potential negative impacts.',
        isoReference: 'ISO 26001 Clause 6.2 & 7.3 - Due Diligence'
      },
      {
        id: 'q2-6',
        question: 'How does ISO 26001 address conflicts of interest in governance?',
        options: [
          'Conflicts of interest are encouraged if they increase profits.',
          'They must be identified, disclosed, and managed or avoided to maintain impartial decision-making.',
          'They can be ignored if approved by a manager.',
          'They only apply to public sector entities.'
        ],
        correctIndex: 1,
        explanation: 'Transparent disclosure and proactive management of conflicts of interest are vital for ethical governance.',
        isoReference: 'ISO 26001 Clause 6.2 - Conflict of Interest Management'
      }
    ],
    keyTakeaways: [
      'Effective governance requires accountability, transparency, and ethical leadership.',
      'Whistleblower protection and confidential grievance mechanisms are essential for uncovering corruption.',
      'Board oversight and ESG-aligned incentives ensure long-term corporate integrity.'
    ]
  },
  {
    id: 'ch-3',
    number: 3,
    title: 'Human Rights & Fair Labor Practices',
    subtitle: 'Dignity in the Workplace and Supply Chain',
    estimatedMinutes: 8,
    description: 'An investigative report reveals sweatshop conditions and forced overtime in ApexCorp’s tier-2 textile suppliers. Learn the stringent human rights and labor standards mandated by ISO 26001.',
    panels: [
      {
        id: 'p3-1',
        speaker: 'Factory Inspector Maya',
        speakerRole: 'Labor Rights Advocate',
        avatarType: 'worker',
        emotion: 'shocked',
        dialogue: 'Workers are locked in dormitories, working 16-hour shifts with confiscated passports! This is modern indentured servitude!',
        soundEffect: 'SLAM!',
        backgroundMood: 'factory'
      },
      {
        id: 'p3-2',
        speaker: 'Captain Compliance (Alex)',
        speakerRole: 'ISO 26001 Lead Auditor',
        avatarType: 'hero',
        emotion: 'determined',
        dialogue: 'Unacceptable! ISO 26001 places absolute zero tolerance on forced labor, child labor, and unsafe working conditions across the entire supply chain.',
        soundEffect: 'ZAP!',
        backgroundMood: 'factory'
      }
    ],
    scenarios: [
      {
        id: 'sc-3a',
        title: 'The Tier-2 Supplier Labor Scandal',
        situation: 'You discover that a major supplier uses underage workers to meet holiday delivery crunches. Cutting ties immediately will cause the supplier to bankrupt and lay off hundreds. What is the ISO 26001 corrective action?',
        options: [
          {
            id: 'opt-3a-1',
            text: 'Terminate the contract instantly and walk away without remediation.',
            isCorrect: false,
            ethicalImpact: -15,
            feedback: 'Incomplete! Simply walking away leaves vulnerable children stranded without support or education.',
            isoClause: 'ISO 26001 Clause 6.3 - Human Rights Due Diligence'
          },
          {
            id: 'opt-3a-2',
            text: 'Demand immediate remediation, safe removal of underage workers, funding for their education, and rigorous audit oversight.',
            isCorrect: true,
            ethicalImpact: 30,
            feedback: 'Exemplary! ISO 26001 remediation prioritizes human rights restoration, safe work, and supplier capacity building.',
            isoClause: 'ISO 26001 Clause 6.3 & 6.4 - Human Rights & Labor Practices'
          }
        ]
      },
      {
        id: 'sc-3b',
        title: 'Freedom of Association & Collective Bargaining',
        situation: 'Factory management in an overseas plant locks out workers trying to form a union. Management asks you to support their anti-union campaign. How do you respond?',
        options: [
          {
            id: 'opt-3b-1',
            text: 'Support management to prevent labor strikes and production delays.',
            isCorrect: false,
            ethicalImpact: -25,
            feedback: 'Severe violation! Freedom of association and collective bargaining are core human rights under ISO 26001.',
            isoClause: 'ISO 26001 Clause 6.4 - Employment & Labor Practices'
          },
          {
            id: 'opt-3b-2',
            text: 'Condemn the lockout and facilitate peaceful, good-faith collective bargaining negotiations.',
            isCorrect: true,
            ethicalImpact: 25,
            feedback: 'Brilliant! Respecting worker representation and dialogue builds harmonious and productive labor relations.',
            isoClause: 'ISO 26001 Clause 6.4.3 - Collective Bargaining'
          }
        ]
      },
      {
        id: 'sc-3c',
        title: 'Workplace Health and Safety (H&S)',
        situation: 'Warehouse workers report extreme temperatures and lack of safety gear. Management claims upgrading HVAC and PPE is too expensive this quarter. What is your ruling?',
        options: [
          {
            id: 'opt-3c-1',
            text: 'Delay safety upgrades until next fiscal year.',
            isCorrect: false,
            ethicalImpact: -20,
            feedback: 'Unethical and illegal! Worker health and safety is a non-negotiable fundamental human right.',
            isoClause: 'ISO 26001 Clause 6.4.5 - Health and Safety at Work'
          },
          {
            id: 'opt-3c-2',
            text: 'Mandate immediate safety equipment procurement and facility climate control enhancements.',
            isCorrect: true,
            ethicalImpact: 25,
            feedback: 'Spot on! Safe and healthy working conditions are paramount under ISO 26001.',
            isoClause: 'ISO 26001 Clause 6.4.5 - Occupational Health & Safety'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q3-1',
        question: 'What is an organization’s responsibility regarding human rights under ISO 26001?',
        options: [
          'To respect human rights, avoid complicity, and address adverse impacts across operations and supply chains.',
          'To rely solely on local government enforcement without independent checks.',
          'To waive human rights standards in developing nations to stimulate local economies.',
          'To treat human rights as optional charitable goals.'
        ],
        correctIndex: 0,
        explanation: 'Organizations must respect human rights independently of state action and avoid any complicity in human rights abuses.',
        isoReference: 'ISO 26001 Clause 6.3 - Human Rights'
      },
      {
        id: 'q3-2',
        question: 'Which of the following is considered a core labor practice under ISO 26001?',
        options: [
          'Elimination of all forms of forced and compulsory labor.',
          'Mandatory 80-hour workweeks during peak seasons.',
          'Restricting workers from drinking water during shifts.',
          'Confiscating employee passports to prevent turnover.'
        ],
        correctIndex: 0,
        explanation: 'Forced labor, child labor, discrimination, and denial of freedom of association are strictly prohibited.',
        isoReference: 'ISO 26001 Clause 6.4 - Labor Practices'
      },
      {
        id: 'q3-3',
        question: 'What does "complicity" in human rights violations mean?',
        options: [
          'Directly committing a crime with a weapon.',
          'Knowingly aiding, abetting, or benefiting from human rights abuses committed by third parties or governments.',
          'Failing to meet quarterly sales quotas.',
          'Paying corporate income taxes on time.'
        ],
        correctIndex: 1,
        explanation: 'Complicity occurs when an organization contributes to, benefits from, or turns a blind eye to human rights abuses by others.',
        isoReference: 'ISO 26001 Clause 6.3.3 - Avoidance of Complicity'
      },
      {
        id: 'q3-4',
        question: 'How should fair remuneration and wages be determined under ISO 26001?',
        options: [
          'By paying the absolute legal minimum regardless of living costs.',
          'By ensuring living wages that cover basic needs for workers and their families, alongside fair working hours.',
          'By paying employees entirely in company merchandise.',
          'By letting employees bid against each other for hourly rates.'
        ],
        correctIndex: 1,
        explanation: 'Fair labor standards require living wages, reasonable working hours, and safe conditions.',
        isoReference: 'ISO 26001 Clause 6.4.4 - Conditions of Work & Social Protection'
      },
      {
        id: 'q3-5',
        question: 'What is the role of worker representation in occupational health and safety?',
        options: [
          'Workers should be excluded from safety committees to avoid delays.',
          'Workers must be actively consulted, trained, and involved in hazard identification and safety committees.',
          'Safety is strictly a management responsibility requiring no worker input.',
          'Workers sign waivers accepting workplace risks.'
        ],
        correctIndex: 1,
        explanation: 'Effective safety management relies on active worker participation, open communication, and joint safety committees.',
        isoReference: 'ISO 26001 Clause 6.4.5 - Health & Safety Participation'
      },
      {
        id: 'q3-6',
        question: 'Why must due diligence extend to tier-2 and tier-3 suppliers?',
        options: [
          'It is unnecessary as long as tier-1 suppliers sign contracts.',
          'Abuses frequently occur deep in supply chains where visibility is lowest; accountability cannot be outsourced.',
          'Only tier-3 suppliers are legally liable for labor abuses.',
          'Consumers never inquire about supply chain origins.'
        ],
        correctIndex: 1,
        explanation: 'Supply chain visibility is critical because severe labor and human rights violations often hide in lower tiers.',
        isoReference: 'ISO 26001 Clause 6.3 & 7.3 - Supply Chain Due Diligence'
      }
    ],
    keyTakeaways: [
      'Human rights due diligence is mandatory across all tiers of the supply chain.',
      'Forced labor, child labor, and unsafe conditions have zero tolerance under ISO 26001.',
      'Fair wages, collective bargaining, and occupational health protect workforce dignity.'
    ]
  },
  {
    id: 'ch-4',
    number: 4,
    title: 'Environmental Stewardship & Climate Action',
    subtitle: 'Protecting the Planet for Future Generations',
    estimatedMinutes: 8,
    description: 'ApexCorp’s manufacturing plant is caught dumping untreated chemical waste into a municipal river. Learn the rigorous environmental principles, lifecycle assessments, and climate mitigation required by ISO 26001.',
    panels: [
      {
        id: 'p4-1',
        speaker: 'Eco-Activist Sam',
        speakerRole: 'River Guardian',
        avatarType: 'villain',
        emotion: 'shocked',
        dialogue: 'Look at the toxic foam and dead fish in the river! ApexCorp’s chemical dumping is poisoning our entire ecosystem!',
        soundEffect: 'SPLASH!',
        backgroundMood: 'factory'
      },
      {
        id: 'p4-2',
        speaker: 'Captain Compliance (Alex)',
        speakerRole: 'ISO 26001 Lead Auditor',
        avatarType: 'hero',
        emotion: 'determined',
        dialogue: 'Environmental stewardship is a sacred trust. ISO 26001 demands pollution prevention, sustainable resource use, and rigorous climate mitigation!',
        soundEffect: 'ZAP!',
        backgroundMood: 'office'
      }
    ],
    scenarios: [
      {
        id: 'sc-4a',
        title: 'The Chemical Effluent Crisis',
        situation: 'Plant managers admit that upgrading the wastewater filtration system will halt production for two weeks and reduce quarterly profits. What is your directive?',
        options: [
          {
            id: 'opt-4a-1',
            text: 'Keep dumping at night to maintain production targets while installing filters slowly over a year.',
            isCorrect: false,
            ethicalImpact: -30,
            feedback: 'Criminal environmental crime! Violates pollution prevention and environmental stewardship principles.',
            isoClause: 'ISO 26001 Clause 6.5.2 - Pollution Prevention'
          },
          {
            id: 'opt-4a-2',
            text: 'Halt polluting operations immediately, install advanced filtration, and remediate the affected river ecosystem.',
            isCorrect: true,
            ethicalImpact: 30,
            feedback: 'Exemplary stewardship! Pollution prevention and ecosystem restoration take precedence over short-term profits.',
            isoClause: 'ISO 26001 Clause 6.5.2 & 6.5.5 - Pollution Prevention & Environmental Protection'
          }
        ]
      },
      {
        id: 'sc-4b',
        title: 'Lifecycle Assessment (LCA) of Products',
        situation: 'ApexCorp is launching a new electronic device designed with built-in obsolescence, ensuring it breaks after two years so customers buy replacements. How does ISO 26001 evaluate this?',
        options: [
          {
            id: 'opt-4b-1',
            text: 'Approve the design. Planned obsolescence drives repeat sales and revenue.',
            isCorrect: false,
            ethicalImpact: -20,
            feedback: 'Unsustainable! ISO 26001 mandates sustainable resource use, durability, and waste minimization.',
            isoClause: 'ISO 26001 Clause 6.5.3 - Sustainable Resource Use'
          },
          {
            id: 'opt-4b-2',
            text: 'Redesign the product for modular repairability, recyclability, and longevity.',
            isCorrect: true,
            ethicalImpact: 25,
            feedback: 'Brilliant! Lifecycle thinking and circular economy principles minimize environmental footprints.',
            isoClause: 'ISO 26001 Clause 6.5.3 - Lifecycle Perspective & Sustainable Design'
          }
        ]
      },
      {
        id: 'sc-4c',
        title: 'Climate Change Mitigation & Carbon Targets',
        situation: 'ApexCorp’s board asks if they can purchase cheap, unverified carbon offsets on the spot market instead of actually reducing factory emissions. What do you advise?',
        options: [
          {
            id: 'opt-4c-1',
            text: 'Buy cheap offsets and claim carbon neutrality without changing factory operations.',
            isCorrect: false,
            ethicalImpact: -15,
            feedback: 'Greenwashing! Offsets are no substitute for direct emission reductions and climate mitigation.',
            isoClause: 'ISO 26001 Clause 6.5.4 - Climate Change Mitigation'
          },
          {
            id: 'opt-4c-2',
            text: 'Prioritize direct energy efficiency and renewable power investments, using verified offsets only for residual emissions.',
            isCorrect: true,
            ethicalImpact: 25,
            feedback: 'Exemplary! Authentic climate action requires direct emissions reduction first.',
            isoClause: 'ISO 26001 Clause 6.5.4 - Climate Change Mitigation & Adaptation'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q4-1',
        question: 'What is the core focus of ISO 26001 Environmental Stewardship (Clause 6.5)?',
        options: [
          'Maximizing resource consumption to boost industrial output.',
          'Pollution prevention, sustainable resource use, climate mitigation, and protection of biodiversity.',
          'Replacing natural parks with corporate parking lots.',
          'Trading carbon credits for speculative financial gain.'
        ],
        correctIndex: 1,
        explanation: 'Environmental responsibility under ISO 26001 encompasses pollution prevention, sustainable resource use, climate action, and biodiversity protection.',
        isoReference: 'ISO 26001 Clause 6.5 - Environment'
      },
      {
        id: 'q4-2',
        question: 'What does "Lifecycle Perspective" mean in environmental impact evaluation?',
        options: [
          'Evaluating environmental impacts only while the product sits on store shelves.',
          'Assessing environmental impacts from raw material extraction, manufacturing, distribution, use, through to final disposal or recycling.',
          'Tracking the lifespan of corporate employees.',
          'Measuring quarterly warranty claims.'
        ],
        correctIndex: 1,
        explanation: 'A lifecycle perspective ensures organizations account for environmental consequences across all stages of a product or service lifecycle.',
        isoReference: 'ISO 26001 Clause 6.5.3 - Lifecycle Perspective'
      },
      {
        id: 'q4-3',
        question: 'How does ISO 26001 define pollution prevention?',
        options: [
          'Moving polluting factories to countries with weaker enforcement.',
          'Using processes, practices, materials, or energy that avoid, reduce, or control pollution rather than treating it after creation.',
          'Paying government fines as a cost of doing business.',
          'Hiding waste in sealed underground barrels.'
        ],
        correctIndex: 1,
        explanation: 'Pollution prevention prioritizes source reduction and elimination over end-of-pipe cleanup.',
        isoReference: 'ISO 26001 Clause 6.5.2 - Pollution Prevention'
      },
      {
        id: 'q4-4',
        question: 'What is climate change adaptation versus mitigation?',
        options: [
          'They are identical terms with no practical difference.',
          'Mitigation addresses the causes of climate change (reducing emissions); adaptation addresses the impacts of climate change (resilience).',
          'Mitigation is for governments; adaptation is for corporations.',
          'Adaptation means ignoring weather forecasts.'
        ],
        correctIndex: 1,
        explanation: 'Mitigation focuses on reducing greenhouse gas emissions; adaptation focuses on adjusting to climate impacts and building operational resilience.',
        isoReference: 'ISO 26001 Clause 6.5.4 - Climate Change Mitigation and Adaptation'
      },
      {
        id: 'q4-5',
        question: 'Why is biodiversity and natural habitat protection emphasized in ISO 26001?',
        options: [
          'Ecosystems and biodiversity underpin clean water, climate stability, and planetary health upon which all enterprise depends.',
          'It is only relevant for forestry companies.',
          'It prevents companies from building any facilities outdoors.',
          'It is a cosmetic requirement with no operational impact.'
        ],
        correctIndex: 0,
        explanation: 'Protection of biodiversity and restoration of natural habitats are essential components of sustainable development.',
        isoReference: 'ISO 26001 Clause 6.5.6 - Protection of Biodiversity'
      },
      {
        id: 'q4-6',
        question: 'What is the danger of greenwashing in environmental communications?',
        options: [
          'It uses too much green ink in annual reports.',
          'It misleads consumers and stakeholders with false environmental claims, destroying trust and violating transparency principles.',
          'It lowers energy bills at manufacturing plants.',
          'It accelerates recycling programs.'
        ],
        correctIndex: 1,
        explanation: 'Greenwashing undermines genuine environmental progress and breaches ethical transparency.',
        isoReference: 'ISO 26001 Principle 3 & Clause 6.5 - Transparent Environmental Claims'
      }
    ],
    keyTakeaways: [
      'Pollution prevention and source reduction take precedence over end-of-pipe cleanup.',
      'Lifecycle perspective ensures sustainable resource use and circular economy design.',
      'Authentic climate action requires direct greenhouse gas reductions and habitat protection.'
    ]
  },
  {
    id: 'ch-5',
    number: 5,
    title: 'Fair Operating Practices & Consumer Protection',
    subtitle: 'Anti-Corruption, Fair Competition, and Safe Products',
    estimatedMinutes: 8,
    description: 'ApexCorp is accused of price-fixing bids and marketing unsafe consumer electronics that overheat. Learn the rigorous standards of fair operating practices and consumer rights under ISO 26001.',
    panels: [
      {
        id: 'p5-1',
        speaker: 'Consumer Advocate Dr. Chen',
        speakerRole: 'Product Safety Inspector',
        avatarType: 'mentor',
        emotion: 'shocked',
        dialogue: 'ApexCorp’s lithium batteries are catching fire in customers’ homes! And leaked emails prove price-fixing collusion with competitors!',
        soundEffect: 'WARNING!',
        backgroundMood: 'office'
      },
      {
        id: 'p5-2',
        speaker: 'Captain Compliance (Alex)',
        speakerRole: 'ISO 26001 Lead Auditor',
        avatarType: 'hero',
        emotion: 'determined',
        dialogue: 'Unconscionable! Fair operating practices and consumer safety are absolute pillars of ISO 26001. No cartels, no unsafe products, full transparency!',
        soundEffect: 'BAM!',
        backgroundMood: 'boardroom'
      }
    ],
    scenarios: [
      {
        id: 'sc-5a',
        title: 'The Price-Fixing Cartel Invitation',
        situation: 'Competitors invite ApexCorp executives to a secret dinner to fix market prices and divide up regional contracts. What do you instruct the executive team?',
        options: [
          {
            id: 'opt-5a-1',
            text: 'Attend the dinner quietly to secure high profit margins and avoid price wars.',
            isCorrect: false,
            ethicalImpact: -30,
            feedback: 'Illegal cartel collusion! Violates anti-trust laws and fair competition principles.',
            isoClause: 'ISO 26001 Clause 6.6.2 - Anti-Corruption & Fair Competition'
          },
          {
            id: 'opt-5a-2',
            text: 'Refuse the invitation immediately, leave the meeting, and report the collusion attempt to legal counsel.',
            isCorrect: true,
            ethicalImpact: 30,
            feedback: 'Exemplary integrity! Fair competition is non-negotiable under ISO 26001.',
            isoClause: 'ISO 26001 Clause 6.6.2 - Fair Competition & Anti-Corruption'
          }
        ]
      },
      {
        id: 'sc-5b',
        title: 'Defective Product Recall Dilemma',
        situation: 'A product defect causes minor overheating in 0.1% of sold devices. Management wants to issue a quiet software patch without recalling devices or warning the public to avoid stock drops. What is your ruling?',
        options: [
          {
            id: 'opt-5b-1',
            text: 'Keep quiet and push a silent patch to protect stock price.',
            isCorrect: false,
            ethicalImpact: -25,
            feedback: 'Dangerous and deceptive! Consumer health, safety, and transparent warnings are mandatory.',
            isoClause: 'ISO 26001 Clause 6.7.2 - Consumer Health and Safety'
          },
          {
            id: 'opt-5b-2',
            text: 'Issue an immediate public product safety advisory, voluntary recall, and free hardware replacement.',
            isCorrect: true,
            ethicalImpact: 25,
            feedback: 'Spot on! Consumer safety and transparent communication override brand defensiveness.',
            isoClause: 'ISO 26001 Clause 6.7 - Consumer Protection & Safety'
          }
        ]
      },
      {
        id: 'sc-5c',
        title: 'Data Privacy & Consumer Information',
        situation: 'Marketing wants to secretly harvest and sell customer smart-device usage data to third-party data brokers without clear consent. How do you respond?',
        options: [
          {
            id: 'opt-5c-1',
            text: 'Approve data monetization. Customers never read privacy policies anyway.',
            isCorrect: false,
            ethicalImpact: -20,
            feedback: 'Unethical data privacy breach! Violates consumer rights to privacy and transparent information.',
            isoClause: 'ISO 26001 Clause 6.7.5 - Consumer Data Protection & Privacy'
          },
          {
            id: 'opt-5c-2',
            text: 'Enforce strict opt-in consent, transparent data usage policies, and robust cybersecurity safeguards.',
            isCorrect: true,
            ethicalImpact: 25,
            feedback: 'Exemplary! Consumer privacy and transparent data handling are paramount.',
            isoClause: 'ISO 26001 Clause 6.7.5 - Consumer Privacy & Transparent Information'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q5-1',
        question: 'What is a core tenet of Fair Operating Practices in ISO 26001 (Clause 6.6)?',
        options: [
          'Undercutting competitors by any means necessary including industrial espionage.',
          'Promoting ethical conduct, anti-corruption, fair competition, and respect for property rights.',
          'Keeping trade secrets hidden forever regardless of public safety.',
          'Offering kickbacks to secure government contracts.'
        ],
        correctIndex: 1,
        explanation: 'Fair operating practices cover anti-corruption, responsible political involvement, fair competition, and respect for property rights.',
        isoReference: 'ISO 26001 Clause 6.6 - Fair Operating Practices'
      },
      {
        id: 'q5-2',
        question: 'How should organizations treat consumer health, safety, and privacy (Clause 6.7)?',
        options: [
          'As secondary priorities after sales volume.',
          'As fundamental obligations requiring safe products, accurate marketing, and robust data protection.',
          'By letting consumers sign liability waivers for defective products.',
          'By selling customer lists to third-party advertisers.'
        ],
        correctIndex: 1,
        explanation: 'Consumer issues under ISO 26001 mandate safety, fair marketing, transparent information, and privacy protection.',
        isoReference: 'ISO 26001 Clause 6.7 - Consumer Issues'
      },
      {
        id: 'q5-3',
        question: 'Why are anti-corruption policies critical in fair operating practices?',
        options: [
          'Corruption distorts markets, undermines fair competition, misallocates resources, and breeds systemic poverty.',
          'They only apply to government agencies.',
          'They help companies secure secret monopolies.',
          'They are optional guidelines with no legal weight.'
        ],
        correctIndex: 0,
        explanation: 'Anti-corruption safeguards preserve fair markets, economic efficiency, and institutional integrity.',
        isoReference: 'ISO 26001 Clause 6.6.2 - Anti-Corruption'
      },
      {
        id: 'q5-4',
        question: 'What is required regarding truthful marketing and transparent consumer information?',
        options: [
          'Exaggerating product benefits is standard industry practice.',
          'Providing clear, accurate, and non-deceptive information so consumers can make informed choices.',
          'Using fine print to hide hidden fees and liabilities.',
          'Making claims that cannot be independently verified.'
        ],
        correctIndex: 1,
        explanation: 'Honest marketing and transparent consumer information empower buyers and uphold ethical standards.',
        isoReference: 'ISO 26001 Clause 6.7.3 - Fair Marketing & Information'
      },
      {
        id: 'q5-5',
        question: 'How should an organization handle consumer complaints and dispute resolution?',
        options: [
          'Ignore complaints and block disgruntled customers.',
          'Provide accessible, fair, prompt, and responsive consumer dispute resolution mechanisms without unreasonable cost or burden.',
          'Charge customers a fee to submit complaints.',
          'Refer all complaints to external courts only.'
        ],
        correctIndex: 1,
        explanation: 'Accessible consumer dispute resolution is a key pillar of consumer trust and satisfaction.',
        isoReference: 'ISO 26001 Clause 6.7.6 - Consumer Dispute Resolution'
      },
      {
        id: 'q5-6',
        question: 'What does respect for property rights mean in fair operating practices?',
        options: [
          'Stealing competitor patents.',
          'Honouring intellectual property rights, physical property rights, and avoiding piracy or misappropriation.',
          'Claiming public lands for private parking.',
          'Ignoring copyright laws on software.'
        ],
        correctIndex: 1,
        explanation: 'Respect for intellectual and physical property rights is essential for fair and orderly commercial relations.',
        isoReference: 'ISO 26001 Clause 6.6.4 - Respect for Property Rights'
      }
    ],
    keyTakeaways: [
      'Fair competition and anti-corruption safeguards protect markets and society from abuse.',
      'Consumer protection requires honest marketing, product safety, and rigorous data privacy.',
      'Accessible dispute resolution and respect for property rights foster long-term industry trust.'
    ]
  },
  {
    id: 'ch-6',
    number: 6,
    title: 'Community Involvement & Social Development',
    subtitle: 'Being a Good Corporate Citizen',
    estimatedMinutes: 8,
    description: 'ApexCorp expands into indigenous lands without consultation, triggering severe protests. Learn how ISO 26001 guides meaningful community engagement, philanthropy, and social impact.',
    panels: [
      {
        id: 'p6-1',
        speaker: 'Community Elder',
        speakerRole: 'Local Indigenous Leader',
        avatarType: 'worker',
        emotion: 'warning',
        dialogue: 'You built your facility over our ancestral water source without our consent! Your philanthropy checks cannot wash away our ruined heritage.',
        soundEffect: 'THUD!',
        backgroundMood: 'community'
      },
      {
        id: 'p6-2',
        speaker: 'Captain Compliance (Alex)',
        speakerRole: 'ISO 26001 Lead Auditor',
        avatarType: 'hero',
        emotion: 'confident',
        dialogue: 'The elder is right! Philanthropy is no substitute for prior consultation and genuine respect for indigenous rights and community development.',
        soundEffect: 'ZAP!',
        backgroundMood: 'community'
      }
    ],
    scenarios: [
      {
        id: 'sc-6a',
        title: 'The Community Investment Strategy',
        situation: 'ApexCorp has budgeted $1M for local community development near its operations. Management wants to spend it entirely on billboards advertising ApexCorp brand logos in the town square. What is the ISO 26001 recommendation?',
        options: [
          {
            id: 'opt-6a-1',
            text: 'Spend it on billboards. Self-promotion is the best return on investment for community funds.',
            isCorrect: false,
            ethicalImpact: -15,
            feedback: 'Self-serving marketing disguised as philanthropy violates community development ethics.',
            isoClause: 'ISO 26001 Clause 6.8 - Community Involvement & Development'
          },
          {
            id: 'opt-6a-2',
            text: 'Consult community leaders to co-create educational programs, healthcare access, and sustainable local job training.',
            isCorrect: true,
            ethicalImpact: 25,
            feedback: 'Superb! True community involvement focuses on empowerment, education, and sustainable social impact.',
            isoClause: 'ISO 26001 Clause 6.8.4 - Community Involvement & Education'
          }
        ]
      },
      {
        id: 'sc-6b',
        title: 'Indigenous Land Consent (FPIC)',
        situation: 'ApexCorp wants to drill for minerals on indigenous ancestral lands. Local leaders request free, prior, and informed consent (FPIC). Executives want to bypass FPIC using government permits. What is your ruling?',
        options: [
          {
            id: 'opt-6b-1',
            text: 'Bypass FPIC and rely solely on government mining permits.',
            isCorrect: false,
            ethicalImpact: -30,
            feedback: 'Severe violation of indigenous rights! ISO 26001 demands FPIC and profound respect for cultural heritage.',
            isoClause: 'ISO 26001 Clause 6.8.3 - Cultural Heritage & Indigenous Rights'
          },
          {
            id: 'opt-6b-2',
            text: 'Respect FPIC fully, engage in transparent negotiations, and halt projects if consent is withheld.',
            isCorrect: true,
            ethicalImpact: 30,
            feedback: 'Exemplary! Respecting indigenous land rights and FPIC is paramount for ethical operations.',
            isoClause: 'ISO 26001 Clause 6.8.3 - Indigenous Rights & FPIC'
          }
        ]
      },
      {
        id: 'sc-6c',
        title: 'Philanthropy vs. Social Investment',
        situation: 'Management proposes cutting local vocational training grants to fund a luxury VIP lounge at the corporate headquarters. How do you advise them?',
        options: [
          {
            id: 'opt-6c-1',
            text: 'Approve the VIP lounge. Executives deserve comfortable perks.',
            isCorrect: false,
            ethicalImpact: -15,
            feedback: 'Self-indulgent misuse of corporate resources that should support community empowerment.',
            isoClause: 'ISO 26001 Clause 6.8 - Community Involvement & Social Investment'
          },
          {
            id: 'opt-6c-2',
            text: 'Maintain and expand vocational training grants for local youth empowerment.',
            isCorrect: true,
            ethicalImpact: 20,
            feedback: 'Spot on! Strategic social investment fosters long-term community prosperity and shared value.',
            isoClause: 'ISO 26001 Clause 6.8.5 - Employment Creation & Skills Development'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q6-1',
        question: 'What distinguishes true community involvement under ISO 26001 from mere public relations?',
        options: [
          'Placing larger corporate logos on sponsored events.',
          'Engaging in respectful dialogue, supporting education and health, and empowering local economic development.',
          'Donating only when negative press threatens stock prices.',
          'Requiring local citizens to buy company products.'
        ],
        correctIndex: 1,
        explanation: 'ISO 26001 emphasizes genuine community participation, capacity building, and respect for cultural heritage.',
        isoReference: 'ISO 26001 Clause 6.8 - Community Involvement'
      },
      {
        id: 'q6-2',
        question: 'What does FPIC stand for in indigenous rights?',
        options: [
          'Fast Processing of Industrial Contracts',
          'Free, Prior, and Informed Consent',
          'Financial Profitability in Communities',
          'Federal Permits for International Commerce'
        ],
        correctIndex: 1,
        explanation: 'FPIC (Free, Prior, and Informed Consent) is the cornerstone principle for engaging with indigenous communities.',
        isoReference: 'ISO 26001 Clause 6.8.3 - Indigenous Rights'
      },
      {
        id: 'q6-3',
        question: 'How should organizations approach local employment and skills development?',
        options: [
          'By importing all workers from overseas and ignoring local populations.',
          'By prioritizing local hiring, vocational training, capacity building, and technology transfer.',
          'By paying sub-minimum wages to local apprentices.',
          'By outsourcing hiring to unregulated staffing agencies.'
        ],
        correctIndex: 1,
        explanation: 'Empowering local communities through skills development and employment creates sustainable shared prosperity.',
        isoReference: 'ISO 26001 Clause 6.8.5 - Employment Creation & Skills Development'
      },
      {
        id: 'q6-4',
        question: 'What is social investment as opposed to traditional charity?',
        options: [
          'Social investment focuses on sustainable, long-term community capacity building and measurable social impact.',
          'Charity is illegal under ISO 26001.',
          'Social investment is a tax evasion scheme.',
          'Charity requires no accountability while social investment requires board approval.'
        ],
        correctIndex: 0,
        explanation: 'Social investment aims to foster sustainable development and empower communities rather than temporary handouts.',
        isoReference: 'ISO 26001 Clause 6.8.6 - Social Investment'
      },
      {
        id: 'q6-5',
        question: 'Why is respect for cultural heritage important in community relations?',
        options: [
          'It is irrelevant to commercial operations.',
          'Indigenous and local cultural heritage forms the identity and dignity of communities; destroying it causes irreparable harm.',
          'It allows companies to sell cultural artifacts for profit.',
          'It is only a tourism consideration.'
        ],
        correctIndex: 1,
        explanation: 'Respecting local cultural heritage prevents alienation and honors community dignity.',
        isoReference: 'ISO 26001 Clause 6.8.3 - Cultural Heritage'
      },
      {
        id: 'q6-6',
        question: 'How should grievance mechanisms be structured for local communities?',
        options: [
          'Accessible, culturally appropriate, transparent, and responsive to community concerns.',
          'Hidden behind complex legal jargon to discourage complaints.',
          'Managed exclusively by company PR teams without independent review.',
          'Ignored unless lawsuits are filed.'
        ],
        correctIndex: 0,
        explanation: 'Effective community grievance mechanisms ensure timely and fair resolution of local concerns.',
        isoReference: 'ISO 26001 Clause 6.8 - Community Dispute Resolution'
      }
    ],
    keyTakeaways: [
      'Organizations are integral members of the communities where they operate.',
      'Consultation, FPIC, and respect for indigenous rights precede any development.',
      'Strategic social investment empowers education, health, and sustainable local economies.'
    ]
  },
  {
    id: 'ch-7',
    number: 7,
    title: 'The Grand ISO 26001 Compliance Audit (Boss Battle)',
    subtitle: 'Put Your Knowledge to the Ultimate Test',
    estimatedMinutes: 10,
    description: 'Welcome to the final audit simulation. You are the Lead ISO 26001 Inspector. Review 6 critical corporate case files, identify non-conformities, and prescribe correct corrective actions (CAPA) to certify ApexCorp!',
    panels: [
      {
        id: 'p7-1',
        speaker: 'Captain Compliance (Alex)',
        speakerRole: 'Lead Inspector',
        avatarType: 'hero',
        emotion: 'triumph',
        dialogue: 'This is it! You’ve journeyed through all 6 core subjects. Now, preside over the final audit board and prove your mastery of ISO 26001!',
        soundEffect: 'VICTORY!',
        backgroundMood: 'boardroom'
      }
    ],
    scenarios: [
      {
        id: 'sc-7a',
        title: 'The Final Audit Board Decision',
        situation: 'During the final audit review, ApexCorp has resolved 90% of non-conformities but minor supply chain traceability gaps remain in tier-3 suppliers. CEO Victor Vance begs you to grant full certification today so he can announce it at the shareholder meeting. What is your audit verdict?',
        options: [
          {
            id: 'opt-7a-1',
            text: 'Grant full unconditional certification immediately to please executive leadership.',
            isCorrect: false,
            ethicalImpact: -30,
            feedback: 'Compromised audit integrity! ISO 26001 certification requires complete closure of non-conformities and robust CAPA.',
            isoClause: 'ISO 26001 Clause 9 - Audit & Certification Compliance'
          },
          {
            id: 'opt-7a-2',
            text: 'Issue conditional certification pending a verified 60-day corrective action plan (CAPA) for tier-3 supply chain gaps.',
            isCorrect: true,
            ethicalImpact: 35,
            feedback: 'Masterclass audit judgment! Rigorous, principled, and committed to genuine compliance maturity.',
            isoClause: 'ISO 26001 Clause 9 & 10 - Corrective Action & Continuous Improvement'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q7-1',
        question: 'During an audit, you discover ApexCorp has no recorded stakeholder consultation process for its new overseas logistics hub. Which ISO 26001 clause is violated?',
        options: [
          'Clause 4.3 & 7.3 - Stakeholder Identification and Engagement',
          'Clause 6.5.1 - Office Ergonomics',
          'Clause 6.1.2 - Cafeteria Menu Standards',
          'Clause 8.1 - IT Password Policies'
        ],
        correctIndex: 0,
        explanation: 'Failing to identify and engage stakeholders violates core ISO 26001 stakeholder principles.',
        isoReference: 'ISO 26001 Clause 4.3 & 7.3'
      },
      {
        id: 'q7-2',
        question: 'An executive suggests that paying a minor facilitation fee to customs agents is acceptable because "everyone does it in that port." What is your audit ruling?',
        options: [
          'Pass the audit with a minor observation note.',
          'Issue a Major Non-Conformity for bribery/anti-corruption breach.',
          'Join the practice to expedite shipments.',
          'Ignore it if the amount is under $500.'
        ],
        correctIndex: 1,
        explanation: 'Facilitation payments are forms of bribery and represent a severe violation of ISO 26001 anti-corruption provisions.',
        isoReference: 'ISO 26001 Clause 6.2 - Anti-Corruption'
      },
      {
        id: 'q7-3',
        question: 'ApexCorp claims its products are 100% eco-friendly, but independent testing shows toxic heavy metals in disposal components. What corrective action is required?',
        options: [
          'Continue marketing as eco-friendly while filing patents.',
          'Issue an immediate corrective action (CAPA) to eliminate toxic materials, halt deceptive marketing, and restate environmental claims.',
          'Fire the testing laboratory.',
          'Rename the toxic components with a greener sounding trade name.'
        ],
        correctIndex: 1,
        explanation: 'Greenwashing and toxic product components require immediate CAPA, transparent disclosure, and lifecycle redesign.',
        isoReference: 'ISO 26001 Clause 6.5 & 6.7'
      },
      {
        id: 'q7-4',
        question: 'What is the ultimate benefit of achieving ISO 26001 compliance maturity?',
        options: [
          'Immunity from all future government taxes.',
          'Sustainable long-term resilience, robust stakeholder trust, mitigated legal risks, and positive societal impact.',
          'Guaranteed 100% quarterly stock price surges.',
          'Elimination of the need for internal audits.'
        ],
        correctIndex: 1,
        explanation: 'ISO 26001 maturity builds durable organizational resilience, trust, and ethical leadership.',
        isoReference: 'ISO 26001 Summary & Business Value'
      },
      {
        id: 'q7-5',
        question: 'What is the purpose of continuous improvement (Clause 10) in ISO 26001?',
        options: [
          'To keep auditors busy with endless paperwork.',
          'To constantly enhance social responsibility performance, adapt to emerging risks, and foster an organizational culture of learning.',
          'To lower employee wages every year.',
          'To replace management every quarter.'
        ],
        correctIndex: 1,
        explanation: 'Continuous improvement ensures organizations evolve proactively in response to changing societal expectations and operational risks.',
        isoReference: 'ISO 26001 Clause 10 - Continuous Improvement'
      },
      {
        id: 'q7-6',
        question: 'Why is management review of the social responsibility management system essential?',
        options: [
          'It is a social gathering for executives.',
          'It ensures top leadership evaluates the continuing suitability, adequacy, and effectiveness of the ISO 26001 system.',
          'It allows executives to bypass internal audits.',
          'It determines annual executive bonuses.'
        ],
        correctIndex: 1,
        explanation: 'Regular management reviews ensure leadership maintains oversight and drives strategic alignment with social responsibility goals.',
        isoReference: 'ISO 26001 Clause 9.3 - Management Review'
      }
    ],
    keyTakeaways: [
      'ISO 26001 compliance is an ongoing cycle of audits, continuous improvement, and ethical vigilance.',
      'Non-conformities require immediate corrective and preventive actions (CAPA).',
      'You are now ready to champion social responsibility as a certified ISO 26001 expert!'
    ]
  }
];
