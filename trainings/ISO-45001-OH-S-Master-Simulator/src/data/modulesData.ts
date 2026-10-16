import { ModuleData } from '../types';

export const ISO_MODULES: ModuleData[] = [
  {
    id: 'module-4',
    clauseNumber: 'Clause 4',
    title: 'Context of the Organization',
    subtitle: 'Understanding Internal/External Issues, Interested Parties, and Scope',
    estimatedMinutes: 8,
    iconName: 'Building2',
    storyPanels: [
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Welcome rookie to Apex Manufacturing! Before we write any procedures, Clause 4 demands that we map out our organization\'s exact context.',
        mood: 'normal',
        soundEffect: 'ZAP!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'Context? You mean like whether it is raining outside or if the warehouse roof leaks?',
        mood: 'thinking',
        soundEffect: 'BUZZ!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Much more than weather, Harry! We look at external issues like local OSHA regulations, supply chain steel shortages, and inflation.',
        mood: 'normal',
        soundEffect: 'INFO!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'And internally, we look at our organizational culture, worker capabilities, aging CNC stamping presses, and resource limitations.',
        mood: 'success',
        soundEffect: 'POW!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'What about the nearby residential neighborhood and our union representatives? Do they matter?',
        mood: 'thinking',
        soundEffect: 'DING!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Spot on! Clause 4.2 requires us to identify all "Interested Parties" and determine which of their needs and expectations become legal requirements.',
        mood: 'success',
        soundEffect: 'BOOM!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'Once we list internal issues, external issues, and stakeholder expectations, we define the exact physical boundaries of our OH&SMS.',
        mood: 'normal',
        soundEffect: 'CLICK!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'You mean our main plant in Chicago, but NOT our remote sales offices in Miami?',
        mood: 'alert',
        soundEffect: 'WHOOSH!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Exactly! Clause 4.3 (Scope) defines what is included and excluded. Every high-risk operational site must be fully covered.',
        mood: 'success',
        soundEffect: 'SHIELD!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'Now you are thinking like an ISO auditor. Let us examine the detailed theory and quiz for Clause 4!',
        mood: 'success',
        soundEffect: 'SUCCESS!'
      }
    ],
    theoryContent: {
      heading: 'Mastering ISO 45001 Clause 4: Context & Scope in Depth',
      paragraphs: [
        'Clause 4 sets the architectural foundation of the OH&S Management System (OH&SMS). An organization must determine external and internal issues that are relevant to its purpose and strategic direction and that affect its ability to achieve intended outcomes.',
        'External issues include cultural, social, political, legal, financial, technological, and economic factors (e.g., new labor laws, supply chain vulnerabilities, local community concerns).',
        'Internal issues include governance, organizational structure, roles, accountabilities, policies, objectives, capabilities in terms of resources, knowledge, and worker relationships.',
        'Clause 4.2 focuses on Interested Parties. Workers, contractors, suppliers, trade unions, regulatory authorities, and customers all have expectations that may become compliance obligations.',
        'Clause 4.3 (Scope) requires defining boundaries. The scope must consider activities, products, and services under the organization\'s control or influence that can impact OH&S performance.'
      ],
      keyTakeaways: [
        'Systematic scanning of internal and external issues (PESTLE / SWOT analysis)',
        'Identification of workers and interested parties and their requirements',
        'Determination of legal compliance obligations arising from stakeholders',
        'Clear documentation of OH&SMS scope across physical and operational boundaries'
      ],
      isoStandardQuote: 'ISO 45001:2018 Clause 4.3: The organization shall determine the boundaries and applicability of the OH&S management system to establish its scope.'
    },
    quiz: [
      {
        id: 'q4-1',
        question: 'According to Clause 4.1, what must an organization determine?',
        options: [
          'Only the financial profit margins of the company',
          'Internal and external issues relevant to its purpose and strategic direction affecting OH&SMS outcomes',
          'Only the personal home addresses of all employees',
          'The exact brand of coffee to stock in the breakroom'
        ],
        correctIndex: 1,
        explanation: 'Clause 4.1 requires determining external and internal issues that affect the organization\'s ability to achieve intended OH&S outcomes.',
        clauseRef: 'Clause 4.1'
      },
      {
        id: 'q4-2',
        question: 'When determining "interested parties" under Clause 4.2, who must be considered in addition to workers?',
        options: [
          'Only board of directors',
          'Contractors, legal authorities, suppliers, regulatory bodies, and trade unions',
          'Competitor companies in other countries',
          'Film studios and celebrity endorsers'
        ],
        correctIndex: 1,
        explanation: 'Interested parties include workers, contractors, regulatory authorities, suppliers, unions, and customers whose requirements impact occupational health and safety.',
        clauseRef: 'Clause 4.2'
      },
      {
        id: 'q4-3',
        question: 'What is the primary purpose of defining the "Scope" of the OH&SMS (Clause 4.3)?',
        options: [
          'To restrict workers from reporting accidents',
          'To establish the physical and operational boundaries where the OH&S management system applies',
          'To reduce insurance premiums by hiding dangerous departments',
          'To limit accountability to the CEO only'
        ],
        correctIndex: 1,
        explanation: 'The scope defines the exact boundaries and applicability of the management system, ensuring all relevant operational activities are covered.',
        clauseRef: 'Clause 4.3'
      },
      {
        id: 'q4-4',
        question: 'Which of the following is an example of an external issue under Clause 4.1?',
        options: [
          'Aging machinery inside the factory building',
          'Local municipal building codes and national OSHA labor regulations',
          'The internal company dress code policy',
          'The manager\'s personal vacation schedule'
        ],
        correctIndex: 1,
        explanation: 'External issues encompass legal, regulatory, economic, and socio-cultural factors operating outside the organization.',
        clauseRef: 'Clause 4.1'
      },
      {
        id: 'q4-5',
        question: 'Why must worker needs and expectations (Clause 4.2) be explicitly evaluated?',
        options: [
          'To ensure workers buy their own safety boots',
          'Because workers are directly affected by the OH&SMS and their feedback is critical for safety success',
          'To give executives an excuse to cut salaries',
          'It is purely optional and not required by ISO 45001'
        ],
        correctIndex: 1,
        explanation: 'Workers are the primary stakeholders of an OH&SMS; understanding their needs ensures practical and effective hazard controls.',
        clauseRef: 'Clause 4.2'
      },
      {
        id: 'q4-6',
        question: 'Can an organization exclude a remote warehouse from its OH&SMS scope?',
        options: [
          'Yes, if management simply does not like visiting that warehouse',
          'No, if workers at that warehouse perform activities under the organization\'s control or influence that impact OH&S',
          'Yes, if the warehouse is painted blue',
          'Only if the insurance company agrees to lower rates'
        ],
        correctIndex: 1,
        explanation: 'Scope boundaries cannot be used to artificially exclude high-risk operations where workers are under the organization\'s control.',
        clauseRef: 'Clause 4.3'
      },
      {
        id: 'q4-7',
        question: 'How often should the context of the organization (Clause 4.1 & 4.2) be reviewed?',
        options: [
          'Once every 50 years',
          'Periodically, as part of management reviews or when major operational changes occur',
          'Only when an inspector knocks on the door',
          'Never after initial setup'
        ],
        correctIndex: 1,
        explanation: 'Context is dynamic; changes in technology, regulations, or business strategy require ongoing monitoring and review.',
        clauseRef: 'Clause 4.1'
      },
      {
        id: 'q4-8',
        question: 'What is the relationship between Clause 4 and Clause 6 (Planning)?',
        options: [
          'There is no connection between them',
          'Context and stakeholder needs identified in Clause 4 feed directly into risk assessment and planning in Clause 6',
          'Clause 6 replaces Clause 4 entirely',
          'Clause 4 is only for accounting departments'
        ],
        correctIndex: 1,
        explanation: 'Understanding context and interested parties in Clause 4 provides the input data needed to identify risks and legal obligations in Clause 6.',
        clauseRef: 'Clause 4 & 6'
      },
      {
        id: 'q4-9',
        question: 'Are outsourced processes operating inside the facility included in the OH&SMS scope?',
        options: [
          'No, contractors are entirely responsible for themselves',
          'Yes, outsourced activities and contractors must be integrated within the scope and operational controls',
          'Only if they pay a fee',
          'Only during night shifts'
        ],
        correctIndex: 1,
        explanation: 'Clause 4.3 and 8.1.4 require organizations to maintain control or influence over outsourced functions affecting worker safety.',
        clauseRef: 'Clause 4.3'
      },
      {
        id: 'q4-10',
        question: 'Who approves the final documented scope of the OH&SMS?',
        options: [
          'The newest intern',
          'Top management',
          'The local fire chief',
          'The software vendor'
        ],
        correctIndex: 1,
        explanation: 'Top management must approve the scope as part of their leadership and governance commitment under Clause 5 and 4.',
        clauseRef: 'Clause 4.3'
      }
    ]
  },
  {
    id: 'module-5',
    clauseNumber: 'Clause 5',
    title: 'Leadership & Worker Participation',
    subtitle: 'Top Management Commitment and Frontline Worker Engagement',
    estimatedMinutes: 9,
    iconName: 'Users',
    storyPanels: [
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'Listen up team! Safety is never delegated downward. Clause 5 places ultimate accountability for worker health right here in the executive suite.',
        mood: 'success',
        soundEffect: 'BOOM!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'Does that mean if I find a broken emergency stop button, I can report it directly without fear of getting fired?',
        mood: 'alert',
        soundEffect: 'WHOOSH!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Absolute protection against reprisal! Clause 5.4 mandates active worker consultation and the complete removal of barriers to reporting.',
        mood: 'normal',
        soundEffect: 'ZAP!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'We have also established an elected OH&S Committee where non-managerial workers have equal say in hazard controls.',
        mood: 'success',
        soundEffect: 'CLAP!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'Equal say? Even on which new ergonomic chairs or safety gloves we purchase?',
        mood: 'thinking',
        soundEffect: 'DING!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Especially on personal protective equipment and hazard identification! ISO 45001 requires time, training, and resources for worker participation.',
        mood: 'normal',
        soundEffect: 'POW!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'My job as CEO is to ensure the OH&S policy is communicated, understood, and integrated into our daily business processes.',
        mood: 'success',
        soundEffect: 'SHIELD!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'What happens if a supervisor tries to punish a worker for stopping work due to imminent danger?',
        mood: 'danger',
        soundEffect: 'WHAM!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'That is a severe ISO non-conformance and labor violation! Clause 5 protects workers from reprisals when removing themselves from danger.',
        mood: 'alert',
        soundEffect: 'CRASH!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'Zero tolerance for retaliation. Now let us dive into the Clause 5 theory and comprehensive exam questions!',
        mood: 'success',
        soundEffect: 'SUCCESS!'
      }
    ],
    theoryContent: {
      heading: 'Mastering ISO 45001 Clause 5: Leadership & Worker Participation',
      paragraphs: [
        'Clause 5 places the burden of OH&S leadership squarely on Top Management. Leaders cannot simply delegate safety to an officer and walk away; they must take overall responsibility and accountability for the prevention of work-related injury and ill health.',
        'Top management must establish, implement, and maintain an OH&S policy that includes a commitment to provide safe and healthy working conditions, eliminate hazards, reduce risks, and consult workers.',
        'Crucially, ISO 45001 requires organizations to establish processes for consultation and participation of workers at all applicable levels and functions, with specific emphasis on non-managerial workers.',
        'Participation processes include providing time, training, and resources necessary for active involvement, and removing barriers and deterrents such as fear of dismissal, reprisal, or disciplinary action for reporting incidents or hazards.'
      ],
      keyTakeaways: [
        'Top management accountability for OH&S performance and policy',
        'Mandatory consultation and participation of non-managerial workers',
        'Protection against reprisals for reporting incidents, hazards, or risks',
        'Establishment of safety committees and allocation of adequate resources'
      ],
      isoStandardQuote: 'ISO 45001:2018 Clause 5.4: The organization shall establish, implement and maintain processes for consultation and participation of workers at all applicable levels and functions.'
    },
    quiz: [
      {
        id: 'q5-1',
        question: 'Who bears ultimate accountability for the prevention of work-related injury and health under ISO 45001?',
        options: [
          'The newest apprentice on the shop floor',
          'Top management',
          'The external insurance auditor',
          'The equipment manufacturer'
        ],
        correctIndex: 1,
        explanation: 'Top management must demonstrate leadership and commitment by taking ultimate accountability for OH&S performance.',
        clauseRef: 'Clause 5.1'
      },
      {
        id: 'q5-2',
        question: 'According to Clause 5.4, who specifically must be involved in consultation and participation processes?',
        options: [
          'Only executive shareholders',
          'Non-managerial workers at all applicable levels',
          'Only external legal consultants',
          'Retired former employees'
        ],
        correctIndex: 1,
        explanation: 'ISO 45001 places special emphasis on consulting and involving non-managerial workers who face daily operational risks.',
        clauseRef: 'Clause 5.4'
      },
      {
        id: 'q5-3',
        question: 'What must organizations eliminate or minimize regarding worker reporting of hazards (Clause 5.4 e)?',
        options: [
          'Incentives for safety suggestions',
          'Barriers and deterrents such as fear of reprisal, discrimination, or disciplinary action',
          'Coffee breaks',
          'Written safety instructions'
        ],
        correctIndex: 1,
        explanation: 'Organizations must remove barriers such as fear of dismissal, reprisal, or discrimination when workers report incidents, hazards, or risks.',
        clauseRef: 'Clause 5.4 e'
      },
      {
        id: 'q5-4',
        question: 'Can top management outsource their accountability for occupational health and safety?',
        options: [
          'Yes, by hiring a third-party consulting firm',
          'No, top management retains ultimate accountability for the OH&SMS',
          'Yes, if the CEO goes on vacation',
          'Only during night shifts'
        ],
        correctIndex: 1,
        explanation: 'Accountability cannot be outsourced; top management is personally responsible for the effectiveness of the OH&SMS.',
        clauseRef: 'Clause 5.1'
      },
      {
        id: 'q5-5',
        question: 'What is the difference between consultation and participation under Clause 5.4?',
        options: [
          'There is no difference; they mean the exact same thing',
          'Consultation means seeking views before decisions; participation means involvement in decision-making processes',
          'Consultation is for managers only; participation is for machines',
          'Participation is illegal in most countries'
        ],
        correctIndex: 1,
        explanation: 'Consultation involves getting feedback and views, while participation involves active engagement and involvement in framing policies and controls.',
        clauseRef: 'Clause 5.4'
      },
      {
        id: 'q5-6',
        question: 'What must be provided to workers to enable effective participation (Clause 5.4)?',
        options: [
          'Access to time, training, and necessary resources',
          'Free tickets to amusement parks',
          'Private parking spaces',
          'Stock options'
        ],
        correctIndex: 1,
        explanation: 'Organizations must provide the necessary time, training, and resources for workers to participate meaningfully.',
        clauseRef: 'Clause 5.4 b'
      },
      {
        id: 'q5-7',
        question: 'What is a key requirement of the OH&S Policy (Clause 5.2)?',
        options: [
          'It must guarantee 100% profit growth',
          'It must include commitments to provide safe/healthy working conditions and eliminate hazards',
          'It must be written in Latin',
          'It must be kept secret from employees'
        ],
        correctIndex: 1,
        explanation: 'The OH&S policy must articulate clear commitments to safe working conditions, hazard elimination, and worker consultation.',
        clauseRef: 'Clause 5.2'
      },
      {
        id: 'q5-8',
        question: 'How should the OH&S policy be communicated within the organization?',
        options: [
          'Emailed once in a password-protected zip file',
          'Available as documented information, communicated, and understood across all levels',
          'Told as a secret legend by senior workers',
          'Published only in financial newspapers'
        ],
        correctIndex: 1,
        explanation: 'The policy must be available, communicated, understood, and applied by workers at all levels.',
        clauseRef: 'Clause 5.2 e'
      },
      {
        id: 'q5-9',
        question: 'What role do safety representatives play in ISO 45001?',
        options: [
          'They clean the cafeteria',
          'They represent worker interests in consultation, hazard identification, and incident investigations',
          'They audit tax returns',
          'They manage social media channels'
        ],
        correctIndex: 1,
        explanation: 'Worker safety representatives are essential partners in hazard identification, incident investigations, and safety committees.',
        clauseRef: 'Clause 5.4'
      },
      {
        id: 'q5-10',
        question: 'What should top management do when receiving audit reports or safety performance data?',
        options: [
          'Ignore them if they look complicated',
          'Review them during management reviews and allocate necessary resources for improvements',
          'Shred them immediately',
          'Blame the safety committee'
        ],
        correctIndex: 1,
        explanation: 'Top management must review performance data and provide resources to address shortcomings and drive improvements.',
        clauseRef: 'Clause 5.1 & 9.3'
      }
    ]
  },
  {
    id: 'module-6',
    clauseNumber: 'Clause 6',
    title: 'Planning & Risk Assessment',
    subtitle: 'Proactive Hazard Identification, Risk Evaluation, and Legal Requirements',
    estimatedMinutes: 10,
    iconName: 'ShieldAlert',
    interactiveType: 'hazard_spotter',
    storyPanels: [
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Welcome to Clause 6: Planning! This is the core engine of our safety system. We must proactively identify hazards BEFORE accidents happen.',
        mood: 'alert',
        soundEffect: 'CRASH!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'Look at that chemical drum near the electrical panel and the missing machine guard on Press #3! Are those hazards?',
        mood: 'danger',
        soundEffect: 'WHAM!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Precisely! Clause 6.1.2 requires ongoing and proactive hazard identification covering routine and non-routine activities.',
        mood: 'normal',
        soundEffect: 'ZAP!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'We also have to evaluate safety risks and legal requirements under Clause 6.1.3. Do we comply with OSHA noise exposure limits?',
        mood: 'thinking',
        soundEffect: 'BUZZ!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'How do we evaluate risk? Is it just guessing or is there a formula?',
        mood: 'thinking',
        soundEffect: 'DING!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'We multiply Likelihood by Severity! High probability times fatal injury equals extreme risk requiring immediate engineering action.',
        mood: 'success',
        soundEffect: 'POW!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'And once risks are evaluated, we set measurable OH&S objectives (Clause 6.2) with clear action plans on who, what, and when.',
        mood: 'success',
        soundEffect: 'CLAP!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'What about emergency situations like a chemical spill or fire? Are those covered in planning?',
        mood: 'alert',
        soundEffect: 'WHOOSH!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Yes! Clause 6.1.2.1 specifically requires assessing potential emergency situations and unplanned events.',
        mood: 'normal',
        soundEffect: 'SHIELD!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'Let us test your skills with the Factory Hazard Spotter simulator and the rigorous Clause 6 exam!',
        mood: 'success',
        soundEffect: 'SUCCESS!'
      }
    ],
    theoryContent: {
      heading: 'Mastering ISO 45001 Clause 6: Planning for OH&S in Depth',
      paragraphs: [
        'Clause 6 focuses on proactive planning. The organization must establish, implement, and maintain processes for hazard identification (Clause 6.1.2) that are ongoing and proactive.',
        'Risk assessment must cover routine and non-routine activities, human behavior, human factors, design of work areas, equipment, and emergencies. Once risks are evaluated, organizations determine actions to address risks and opportunities.',
        'Additionally, organizations must determine and have access to legal requirements and other requirements that apply to their hazards and OH&S activities (Clause 6.1.3).',
        'Clause 6.2 requires setting measurable OH&S objectives at relevant functions and levels, specifying what will be done, what resources will be required, who will be responsible, when it will be completed, and how results will be evaluated.'
      ],
      keyTakeaways: [
        'Proactive, ongoing hazard identification (routine & non-routine)',
        'Assessment of OH&S risks and other risks to the management system',
        'Determination and access to applicable legal and regulatory requirements',
        'Setting measurable OH&S objectives and planning action programs'
      ],
      isoStandardQuote: 'ISO 45001:2018 Clause 6.1.2.1: The organization shall establish, implement and maintain processes for hazard identification that are ongoing and proactive.'
    },
    quiz: [
      {
        id: 'q6-1',
        question: 'How should hazard identification processes under Clause 6.1.2 be conducted?',
        options: [
          'Only after a fatal accident occurs',
          'On a reactive basis once per decade',
          'Ongoing and proactive',
          'Exclusively by external accountants'
        ],
        correctIndex: 2,
        explanation: 'Hazard identification must be ongoing and proactive to prevent injuries before they happen.',
        clauseRef: 'Clause 6.1.2.1'
      },
      {
        id: 'q6-2',
        question: 'What must an organization maintain regarding legal obligations under Clause 6.1.3?',
        options: [
          'A list of local restaurants',
          'Knowledge of and access to applicable legal requirements and other requirements',
          'Only tax compliance records',
          'Personal diaries of workers'
        ],
        correctIndex: 1,
        explanation: 'Organizations must determine, have access to, and keep up-to-date legal requirements and other requirements relevant to their OH&S.',
        clauseRef: 'Clause 6.1.3'
      },
      {
        id: 'q6-3',
        question: 'When assessing risks under ISO 45001, which activities should be included?',
        options: [
          'Only routine daytime office desk work',
          'Routine and non-routine activities, emergency situations, human factors, and contractor operations',
          'Only weekend sports tournaments',
          'Personal financial investments'
        ],
        correctIndex: 1,
        explanation: 'Risk assessments must comprehensively cover routine/non-routine tasks, contractor activities, human factors, and potential emergencies.',
        clauseRef: 'Clause 6.1.2.1'
      },
      {
        id: 'q6-4',
        question: 'What is the formula commonly used in risk assessment matrices?',
        options: [
          'Revenue minus Expenses',
          'Likelihood (Probability) multiplied by Severity',
          'Height plus Weight',
          'Temperature divided by Humidity'
        ],
        correctIndex: 1,
        explanation: 'Risk score is calculated by evaluating the likelihood of occurrence against the severity of potential harm.',
        clauseRef: 'Clause 6.1.2.2'
      },
      {
        id: 'q6-5',
        question: 'What are "other requirements" under Clause 6.1.3 besides legal laws?',
        options: [
          'Employee favorite music playlists',
          'Industry codes of practice, collective bargaining agreements, and corporate voluntary commitments',
          'Restaurant reservation schedules',
          'Movie ticket receipts'
        ],
        correctIndex: 1,
        explanation: 'Other requirements include standards, codes of practice, union agreements, and contractual commitments the organization subscribes to.',
        clauseRef: 'Clause 6.1.3'
      },
      {
        id: 'q6-6',
        question: 'What must OH&S Objectives (Clause 6.2) be?',
        options: [
          'Vague and impossible to achieve',
          'Consistent with the OH&S policy, measurable (if practicable), and monitored/updated',
          'Kept secret from workers',
          'Changed every 10 minutes'
        ],
        correctIndex: 1,
        explanation: 'Objectives must align with the policy, be measurable, take into account risk assessments, and be tracked.',
        clauseRef: 'Clause 6.2'
      },
      {
        id: 'q6-7',
        question: 'Who must be consulted when assessing risks in work areas?',
        options: [
          'Only remote investors',
          'Workers performing those specific operations',
          'Local real estate agents',
          'Tourists visiting the plant'
        ],
        correctIndex: 1,
        explanation: 'Workers doing the actual jobs have the best frontline insights into workplace hazards and risks.',
        clauseRef: 'Clause 6.1.2'
      },
      {
        id: 'q6-8',
        question: 'How often should legal requirements (Clause 6.1.3) be reviewed for updates?',
        options: [
          'Once a century',
          'Evaluated periodically to ensure compliance with changing laws and regulations',
          'Never, once established they never change',
          'Only after a lawsuit is filed'
        ],
        correctIndex: 1,
        explanation: 'Laws and regulations change frequently; organizations must review their legal register regularly.',
        clauseRef: 'Clause 6.1.3'
      },
      {
        id: 'q6-9',
        question: 'What should be done with identified OH&S risks after assessment?',
        options: [
          'Ignore them if they seem expensive to fix',
          'Determine actions to address risks and incorporate them into operational controls',
          'Hide them in a locked drawer',
          'Blame the workers'
        ],
        correctIndex: 1,
        explanation: 'Assessed risks must be systematically managed using the hierarchy of controls and planned actions.',
        clauseRef: 'Clause 6.1.4'
      },
      {
        id: 'q6-10',
        question: 'What role do emergency situations play in Clause 6 planning?',
        options: [
          'None, emergencies cannot be planned for',
          'Organizations must evaluate potential emergency scenarios and plan preventive/mitigation measures',
          'Only financial emergencies matter',
          'Emergencies are handled exclusively by police'
        ],
        correctIndex: 1,
        explanation: 'Potential emergencies must be identified and planned for to ensure rapid and safe responses.',
        clauseRef: 'Clause 6.1.2.1'
      }
    ]
  },
  {
    id: 'module-7',
    clauseNumber: 'Clause 7',
    title: 'Support & Competence',
    subtitle: 'Resources, Training, Awareness, Communication, and Documented Info',
    estimatedMinutes: 8,
    iconName: 'BookOpen',
    storyPanels: [
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Having a great safety policy is useless if workers lack training or resources. Welcome to Clause 7: Support!',
        mood: 'normal',
        soundEffect: 'WHIZ!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'You mean we need to ensure everyone knows what to do in a chemical spill and feels fully competent?',
        mood: 'thinking',
        soundEffect: 'DING!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Spot on! Competence, awareness, communication, and documented information control are our core support pillars.',
        mood: 'success',
        soundEffect: 'ZAP!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'Under Clause 7.2, we determine necessary competence based on education, training, and experience for every job role.',
        mood: 'success',
        soundEffect: 'CLAP!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'What about new temporary workers or contractors? Do they need safety awareness training too?',
        mood: 'alert',
        soundEffect: 'WHOOSH!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Absolutely! Clause 7.3 ensures all workers are aware of safety policies, hazards, incidents, and their right to stop work.',
        mood: 'normal',
        soundEffect: 'SHIELD!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'And Clause 7.4 governs internal and external communication protocols so safety information flows seamlessly.',
        mood: 'success',
        soundEffect: 'POW!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'What about keeping paper or digital records? How do we manage procedures and manuals?',
        mood: 'thinking',
        soundEffect: 'BUZZ!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Clause 7.5: Documented Information! We must create, update, and control availability, legibility, and version integrity.',
        mood: 'success',
        soundEffect: 'CLICK!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'Let us review the Clause 7 theory and test your knowledge with the exam questions!',
        mood: 'success',
        soundEffect: 'SUCCESS!'
      }
    ],
    theoryContent: {
      heading: 'Mastering ISO 45001 Clause 7: Support in Depth',
      paragraphs: [
        'Clause 7 ensures the organization provides the necessary resources (Clause 7.1), competence (7.2), awareness (7.3), communication (7.4), and documented information (7.5) to run the OH&SMS effectively.',
        'Resources include human resources, specialized skills, technology, infrastructure, and financial allocations necessary for safety.',
        'Competence (7.2) requires determining necessary competence based on education, training, or experience, taking actions to acquire competence, and evaluating the effectiveness of actions taken.',
        'Awareness (7.3) ensures workers are aware of the OH&S policy, their contribution to effectiveness, implications of nonconformity, incident findings, and their right to remove themselves from imminent danger.',
        'Documented Information (7.5) requires creation, updating, and strict control of documents to ensure they are legible, accessible, and protected against unauthorized alteration or loss.'
      ],
      keyTakeaways: [
        'Provision of adequate resources for the OH&SMS implementation',
        'Ensuring worker competence through verified training and experience',
        'Fostering safety awareness and understanding of the right to stop work',
        'Strict control and version management of documented information'
      ],
      isoStandardQuote: 'ISO 45001:2018 Clause 7.3: Workers shall be made aware of the OH&S policy, incidents, hazards, and their ability to remove themselves from work situations that present an imminent and serious danger.'
    },
    quiz: [
      {
        id: 'q7-1',
        question: 'What does Clause 7.2 require regarding worker competence?',
        options: [
          'Hiring workers only with university degrees in philosophy',
          'Determining necessary competence based on education, training, or experience and evaluating training effectiveness',
          'Assuming everyone is automatically an expert',
          'Testing workers\' physical running speed weekly'
        ],
        correctIndex: 1,
        explanation: 'Organizations must determine necessary competence, provide training, and evaluate whether the training was effective.',
        clauseRef: 'Clause 7.2'
      },
      {
        id: 'q7-2',
        question: 'According to Clause 7.3, what specific worker right must be emphasized in awareness training?',
        options: [
          'The right to take unlimited paid vacations',
          'The right to remove themselves from work situations presenting imminent and serious danger without undue consequences',
          'The right to operate heavy machinery without a license',
          'The right to sleep during night shifts'
        ],
        correctIndex: 1,
        explanation: 'Workers must be aware of their right to remove themselves from dangerous situations without facing retaliation.',
        clauseRef: 'Clause 7.3 e'
      },
      {
        id: 'q7-3',
        question: 'How should documented information (Clause 7.5) be handled in an OH&SMS?',
        options: [
          'Hidden in unmarked paper boxes in the basement',
          'Created, updated, controlled for availability, suitability, and protected against loss of integrity',
          'Deleted daily to save computer memory',
          'Written in secret code known only to the CEO'
        ],
        correctIndex: 1,
        explanation: 'Documented information must be controlled, kept legible, readily available when needed, and protected against loss of integrity.',
        clauseRef: 'Clause 7.5'
      },
      {
        id: 'q7-4',
        question: 'What is included in "Resources" under Clause 7.1?',
        options: [
          'People, infrastructure, technology, financial, and specialized expertise',
          'Only office stationery',
          'Only coffee machine supplies',
          'Personal social media accounts'
        ],
        correctIndex: 0,
        explanation: 'Resources encompass all physical, human, technological, and financial assets needed to establish and maintain the OH&SMS.',
        clauseRef: 'Clause 7.1'
      },
      {
        id: 'q7-5',
        question: 'What must happen if a worker lacks the required competence for a high-risk task?',
        options: [
          'Let them try and hope for the best',
          'Provide training or mentoring, supervise them, or assign qualified personnel',
          'Fire them immediately',
          'Ignore the requirement'
        ],
        correctIndex: 1,
        explanation: 'Organizations must take action (such as training or supervision) to acquire and verify competence before letting workers tackle high risks.',
        clauseRef: 'Clause 7.2 c'
      },
      {
        id: 'q7-6',
        question: 'What is the purpose of internal and external communication protocols (Clause 7.4)?',
        options: [
          'To spam employees with daily newsletters',
          'To ensure relevant, timely, and accurate safety information is communicated across all levels and stakeholders',
          'To hide accidents from the public',
          'To restrict all talking in the workplace'
        ],
        correctIndex: 1,
        explanation: 'Effective communication ensures safety policies, hazard warnings, and incident lessons are shared clearly and reliably.',
        clauseRef: 'Clause 7.4'
      },
      {
        id: 'q7-7',
        question: 'How should obsolete documents be treated under Clause 7.5 (Documented Information)?',
        options: [
          'Left scattered on desks to confuse workers',
          'Identified and prevented from unintended use (archived or destroyed securely)',
          'Framed on the office wall as artwork',
          'Emailed to competitors'
        ],
        correctIndex: 1,
        explanation: 'Obsolete documents must be marked or controlled to prevent anyone from accidentally using outdated safety instructions.',
        clauseRef: 'Clause 7.5.3'
      },
      {
        id: 'q7-8',
        question: 'Who must be aware of the OH&S policy and their contribution to OH&SMS effectiveness (Clause 7.3)?',
        options: [
          'Only the CEO and board members',
          'All workers performing work under the organization\'s control',
          'Only external auditors',
          'People living outside the factory fence'
        ],
        correctIndex: 1,
        explanation: 'Every worker under organizational control must be aware of the policy and how their actions impact safety.',
        clauseRef: 'Clause 7.3'
      },
      {
        id: 'q7-9',
        question: 'What constitutes evidence of worker competence in safety training?',
        options: [
          'A verbal promise that they watched a video',
          'Retained documented information such as training certificates, evaluations, and competency records',
          'Wearing a nice hat',
          'Having worked there for a long time'
        ],
        correctIndex: 1,
        explanation: 'Organizations must retain documented information as evidence of competence.',
        clauseRef: 'Clause 7.2 d'
      },
      {
        id: 'q7-10',
        question: 'Can contractors working on-site be included in Clause 7 awareness and training?',
        options: [
          'No, contractors are responsible for their own education',
          'Yes, contractors and visitors must receive appropriate safety awareness and induction training',
          'Only if they pay for training',
          'Only on weekends'
        ],
        correctIndex: 1,
        explanation: 'Contractors working on premises face the same hazards and must be included in safety awareness and inductions.',
        clauseRef: 'Clause 7.2 & 7.3'
      }
    ]
  },
  {
    id: 'module-8',
    clauseNumber: 'Clause 8',
    title: 'Operation & Hierarchy of Controls',
    subtitle: 'Operational Planning, Management of Change, Contractors, and Emergency Preparedness',
    estimatedMinutes: 11,
    iconName: 'Settings',
    interactiveType: 'hierarchy_puzzle',
    storyPanels: [
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Welcome to Clause 8: Operation! This is where the rubber meets the road. We must control operational processes and apply the Hierarchy of Controls.',
        mood: 'normal',
        soundEffect: 'GEAR!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'So instead of just handing out earplugs for our loud stamping press, we should first try to eliminate or substitute the noise?',
        mood: 'thinking',
        soundEffect: 'PING!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Bingo! Elimination and substitution always come before PPE. Hierarchy of Controls is absolute law in ISO 45001.',
        mood: 'success',
        soundEffect: 'ZAP!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'Clause 8.1.3 also requires Management of Change (MoC). Whenever we introduce new chemicals or machinery, we must evaluate safety risks first.',
        mood: 'success',
        soundEffect: 'CLAP!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'What about outside contractors doing roof repairs? Do they follow our rules?',
        mood: 'alert',
        soundEffect: 'WHOOSH!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Clause 8.1.4: Procurement and Contractors! We coordinate safety processes, evaluate contractor safety records, and ensure mutual protection.',
        mood: 'normal',
        soundEffect: 'SHIELD!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'And Clause 8.2 covers Emergency Preparedness and Response. We plan drills for fires, chemical leaks, and medical emergencies.',
        mood: 'success',
        soundEffect: 'BOOM!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'Do we test these emergency plans or just keep them on paper?',
        mood: 'thinking',
        soundEffect: 'DING!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'We test them regularly through live fire drills and tabletop simulations, then review performance!',
        mood: 'success',
        soundEffect: 'POW!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'Test your operational mastery with the Hierarchy of Controls sorting puzzle and the Clause 8 exam!',
        mood: 'success',
        soundEffect: 'SUCCESS!'
      }
    ],
    theoryContent: {
      heading: 'Mastering ISO 45001 Clause 8: Operation & Controls in Depth',
      paragraphs: [
        'Clause 8 covers operational planning and control (Clause 8.1), eliminating hazards using the Hierarchy of Controls (8.1.2), Management of Change (8.1.3), procurement, contractors, outsourcing (8.1.4), and emergency preparedness and response (8.2).',
        'When eliminating hazards, organizations MUST apply the Hierarchy of Controls (Clause 8.1.2): 1) Elimination, 2) Substitution, 3) Engineering controls, 4) Administrative controls, 5) Personal Protective Equipment (PPE) as last resort.',
        'Management of Change (MoC) ensures that temporary or permanent changes in processes, materials, equipment, or regulations are evaluated for new OH&S risks before implementation.',
        'Procurement and contractor management ensure purchased goods and services do not introduce unmanaged risks into the workplace.',
        'Emergency Preparedness (8.2) requires planning actions to respond to potential emergencies, testing procedures, and providing emergency training.'
      ],
      keyTakeaways: [
        'Strict application of the Hierarchy of Controls (Elimination to PPE)',
        'Management of Change (MoC) before altering processes or chemistry',
        'Rigorous control and coordination with contractors and outsourced vendors',
        'Emergency preparedness, live drills, and periodic testing'
      ],
      isoStandardQuote: 'ISO 45001:2018 Clause 8.1.2: The organization shall establish, implement and maintain a hierarchy of controls process for eliminating hazards and reducing OH&S risks.'
    },
    quiz: [
      {
        id: 'q8-1',
        question: 'According to the Hierarchy of Controls (Clause 8.1.2), what is the most effective risk control measure?',
        options: [
          'Providing safety glasses (PPE)',
          'Putting up warning signs (Administrative)',
          'Elimination of the hazard',
          'Asking workers to be careful'
        ],
        correctIndex: 2,
        explanation: 'Elimination physically removes the hazard entirely and is always the top priority in the hierarchy of controls.',
        clauseRef: 'Clause 8.1.2'
      },
      {
        id: 'q8-2',
        question: 'Where does Personal Protective Equipment (PPE) rank in the ISO 45001 Hierarchy of Controls?',
        options: [
          'First priority',
          'Second priority',
          'Last resort / lowest priority',
          'PPE is not recognized in ISO 45001'
        ],
        correctIndex: 2,
        explanation: 'PPE is considered the last line of defense when higher-level controls (elimination, substitution, engineering, administrative) are insufficient.',
        clauseRef: 'Clause 8.1.2 e'
      },
      {
        id: 'q8-3',
        question: 'What does Clause 8.2 require regarding emergency situations?',
        options: [
          'Ignoring potential fires until they happen',
          'Establishing, implementing, and maintaining emergency preparedness and response plans including periodic testing and drills',
          'Buying expensive insurance and closing the factory',
          'Leaving emergency exits locked during working hours'
        ],
        correctIndex: 1,
        explanation: 'Organizations must plan responses to emergencies, test procedures through drills, and mitigate potential consequences.',
        clauseRef: 'Clause 8.2'
      },
      {
        id: 'q8-4',
        question: 'What is the purpose of Management of Change (MoC) under Clause 8.1.3?',
        options: [
          'To make work as complicated as possible',
          'To evaluate potential OH&S risks arising from changes in products, processes, equipment, or legal requirements before implementing them',
          'To change office wallpaper colors',
          'To avoid paying taxes'
        ],
        correctIndex: 1,
        explanation: 'MoC ensures new hazards introduced by operational changes are evaluated and controlled prior to startup.',
        clauseRef: 'Clause 8.1.3'
      },
      {
        id: 'q8-5',
        question: 'How should contractors be managed under Clause 8.1.4 (Procurement)?',
        options: [
          'Ignore them once they enter the gate',
          'Coordinate OH&S processes, evaluate safety capabilities, and ensure contractor workers are protected',
          'Make them work without safety gear',
          'Charge them rent'
        ],
        correctIndex: 1,
        explanation: 'Organizations must coordinate safety with contractors and verify their safety qualifications.',
        clauseRef: 'Clause 8.1.4.2'
      },
      {
        id: 'q8-6',
        question: 'Which of the following is an example of an Engineering Control?',
        options: [
          'Telling workers to be careful',
          'Installing machine guards, local exhaust ventilation, and light curtains',
          'Wearing earplugs',
          'Canceling the shift'
        ],
        correctIndex: 1,
        explanation: 'Engineering controls isolate workers from hazards physically through machine guards, ventilation, or barriers.',
        clauseRef: 'Clause 8.1.2 c'
      },
      {
        id: 'q8-7',
        question: 'What is an example of an Administrative Control?',
        options: [
          'Safety signs, job rotation schedules, and lockout/tagout (LOTO) procedures',
          'Removing the chemical entirely',
          'Building a concrete bunker',
          'Wearing steel-toe boots'
        ],
        correctIndex: 0,
        explanation: 'Administrative controls change the way people work through policies, training, signage, and procedural controls.',
        clauseRef: 'Clause 8.1.2 d'
      },
      {
        id: 'q8-8',
        question: 'What should be done after conducting an emergency evacuation drill (Clause 8.2)?',
        options: [
          'Nothing, pretend it never happened',
          'Evaluate drill performance, identify gaps, and update emergency plans if needed',
          'Punish everyone who ran too slowly',
          'Fire the safety officer'
        ],
        correctIndex: 1,
        explanation: 'Evaluating drills ensures continuous improvement of emergency response capabilities.',
        clauseRef: 'Clause 8.2'
      },
      {
        id: 'q8-9',
        question: 'How does outsourcing affect an organization\'s OH&S responsibility (Clause 8.1.4.3)?',
        options: [
          'Outsourcing completely eliminates all responsibility',
          'The organization remains accountable for ensuring outsourced functions do not compromise OH&S performance',
          'Responsibility transfers to the weather service',
          'Only the insurance company is responsible'
        ],
        correctIndex: 1,
        explanation: 'Outsourcing activities must be controlled to ensure safety standards are maintained.',
        clauseRef: 'Clause 8.1.4.3'
      },
      {
        id: 'q8-10',
        question: 'What should precede purchasing new hazardous machinery or chemicals?',
        options: [
          'Buying the cheapest option regardless of safety',
          'Evaluating OH&S risks and ensuring safety specifications are met during procurement',
          'Hiding the purchase from workers',
          'Waiting for an accident to occur'
        ],
        correctIndex: 1,
        explanation: 'Procurement processes must integrate safety evaluations before acquiring new materials or equipment.',
        clauseRef: 'Clause 8.1.4.1'
      }
    ]
  },
  {
    id: 'module-9',
    clauseNumber: 'Clause 9',
    title: 'Performance Evaluation',
    subtitle: 'Monitoring, Measurement, Internal Audit, and Management Review',
    estimatedMinutes: 9,
    iconName: 'BarChart3',
    interactiveType: 'audit_simulator',
    storyPanels: [
      {
        speaker: 'Inspector Bolt',
        avatar: '🕵️‍♂️',
        dialogue: 'I am Inspector Bolt, the lead certification auditor. Show me your monitoring data, safety KPIs, and internal audit records! Clause 9 is under scrutiny!',
        mood: 'alert',
        soundEffect: 'SNAP!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'Uh oh! Do we check our safety performance regularly or just wait for annual audit surprises?',
        mood: 'danger',
        soundEffect: 'GASP!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'We measure proactively every single week, conduct rigorous internal audits, and top management reviews everything!',
        mood: 'success',
        soundEffect: 'SHIELD!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'Clause 9.1 requires monitoring both leading indicators (safety training hours, hazard reports) and lagging indicators (injury rates).',
        mood: 'success',
        soundEffect: 'CLAP!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'What about legal compliance evaluation (Clause 9.1.2)? Do we check if we follow all environmental and OSHA laws?',
        mood: 'thinking',
        soundEffect: 'DING!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Mandatory! We evaluate legal compliance regularly and keep documented evidence of our evaluation results.',
        mood: 'normal',
        soundEffect: 'ZAP!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'And Clause 9.2 requires planned internal audits to check whether our OH&SMS conforms to ISO 45001 and our own company rules.',
        mood: 'success',
        soundEffect: 'POW!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'Can auditors audit their own department?',
        mood: 'alert',
        soundEffect: 'WHOOSH!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Never! Auditors must be objective and impartial. You cannot audit your own work.',
        mood: 'alert',
        soundEffect: 'BUZZ!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'Finally, Management Review (Clause 9.3) ensures leadership evaluates the ongoing adequacy and effectiveness of our system. Let us test your audit skills!',
        mood: 'success',
        soundEffect: 'SUCCESS!'
      }
    ],
    theoryContent: {
      heading: 'Mastering ISO 45001 Clause 9: Performance Evaluation in Depth',
      paragraphs: [
        'Clause 9 requires the organization to monitor, measure, analyze, and evaluate its OH&S performance (Clause 9.1). This includes both leading indicators (proactive measures like safety inspections, training hours, hazard reports) and lagging indicators (reactive statistics like injury and incident rates).',
        'Organizations must evaluate their compliance with legal and other requirements (Clause 9.1.2) and maintain documented information of compliance status.',
        'Internal Audits (Clause 9.2) must be conducted at planned intervals to verify whether the OH&SMS conforms to requirements and is effectively implemented and maintained. Auditors must be objective and impartial.',
        'Top Management Review (Clause 9.3) evaluates the continuing suitability, adequacy, and effectiveness of the OH&SMS at planned intervals, reviewing previous commitments, audit results, and policy goals.'
      ],
      keyTakeaways: [
        'Monitoring and measuring performance via leading and lagging indicators',
        'Periodic evaluation of legal and regulatory compliance',
        'Executing objective, planned internal audits with impartial auditors',
        'Top management review of OH&SMS effectiveness and strategic alignment'
      ],
      isoStandardQuote: 'ISO 45001:2018 Clause 9.2.1: The organization shall conduct internal audits at planned intervals to provide information on whether the OH&S management system conforms to requirements.'
    },
    quiz: [
      {
        id: 'q9-1',
        question: 'What is the primary purpose of conducting internal audits under Clause 9.2?',
        options: [
          'To fire employees who make mistakes',
          'To verify whether the OH&SMS conforms to requirements and is effectively implemented',
          'To calculate holiday bonuses for executives',
          'To entertain visiting clients'
        ],
        correctIndex: 1,
        explanation: 'Internal audits evaluate conformance with company standards and ISO 45001 requirements and check if the system is properly implemented.',
        clauseRef: 'Clause 9.2'
      },
      {
        id: 'q9-2',
        question: 'Who must review the OH&SMS at planned intervals under Clause 9.3?',
        options: [
          'External tax auditors only',
          'Top management',
          'The cleaning crew',
          'Local fire department volunteers'
        ],
        correctIndex: 1,
        explanation: 'Top management must review the OH&SMS to ensure its continuing suitability, adequacy, and effectiveness.',
        clauseRef: 'Clause 9.3'
      },
      {
        id: 'q9-3',
        question: 'What type of performance indicators should organizations track (Clause 9.1)?',
        options: [
          'Only stock market share prices',
          'Both leading indicators (proactive safety measures) and lagging indicators (past incidents)',
          'Only cafeteria food sales',
          'Employee social media follower counts'
        ],
        correctIndex: 1,
        explanation: 'Effective OH&S monitoring includes leading indicators (inspections, training, hazard reports) and lagging indicators (injuries, near misses).',
        clauseRef: 'Clause 9.1'
      },
      {
        id: 'q9-4',
        question: 'What is a leading indicator of occupational health and safety?',
        options: [
          'Number of fatalities recorded last year',
          'Number of safety inspections conducted and hazard reports resolved proactively',
          'Workers\' shoe sizes',
          'Office electricity bills'
        ],
        correctIndex: 1,
        explanation: 'Leading indicators are proactive measures (training hours, inspections, hazard reporting) that predict and prevent future injuries.',
        clauseRef: 'Clause 9.1'
      },
      {
        id: 'q9-5',
        question: 'What is a lagging indicator?',
        options: [
          'Safety training completion rates',
          'Number of workplace injuries, illnesses, and lost-time accidents that already occurred',
          'Number of safety meetings scheduled',
          'New machine safety guard installations'
        ],
        correctIndex: 1,
        explanation: 'Lagging indicators measure historical outcomes and incidents after they have happened.',
        clauseRef: 'Clause 9.1'
      },
      {
        id: 'q9-6',
        question: 'What requirement applies to internal auditors conducting Clause 9.2 audits?',
        options: [
          'They must audit their own department to save time',
          'They must be objective and impartial to ensure unbiased audit results',
          'They must be external government officials only',
          'They must be under 25 years old'
        ],
        correctIndex: 1,
        explanation: 'Objectivity and impartiality are essential so internal auditors can report true conformance without conflict of interest.',
        clauseRef: 'Clause 9.2.2'
      },
      {
        id: 'q9-7',
        question: 'What must be retained as evidence of legal compliance evaluation under Clause 9.1.2?',
        options: [
          'Nothing, verbal assurance is sufficient',
          'Documented information of the compliance evaluation results',
          'Personal diaries of supervisors',
          'Newspaper clippings'
        ],
        correctIndex: 1,
        explanation: 'Organizations must maintain documented information as evidence of their regular evaluation of legal compliance.',
        clauseRef: 'Clause 9.1.2'
      },
      {
        id: 'q9-8',
        question: 'What inputs are required for Top Management Review (Clause 9.3)?',
        options: [
          'Only movie reviews',
          'Status of actions from previous reviews, audit results, incident investigations, and consultation feedback',
          'Employee lunch menus',
          'Weather forecasts'
        ],
        correctIndex: 1,
        explanation: 'Management review inputs include audit findings, safety performance metrics, incident investigations, and policy goal tracking.',
        clauseRef: 'Clause 9.3'
      },
      {
        id: 'q9-9',
        question: 'What must be done with internal audit results?',
        options: [
          'Shred them immediately',
          'Report findings to relevant management and workers, and take corrective actions for nonconformities',
          'Hide them from inspectors',
          'Post them on social media'
        ],
        correctIndex: 1,
        explanation: 'Audit findings must be communicated to relevant managers and workers so corrective actions can be implemented.',
        clauseRef: 'Clause 9.2.2'
      },
      {
        id: 'q9-10',
        question: 'How frequently should internal audits be conducted?',
        options: [
          'Once every 50 years',
          'At planned intervals to ensure comprehensive coverage of the entire OH&SMS',
          'Only when an accident occurs',
          'Never after initial certification'
        ],
        correctIndex: 1,
        explanation: 'Internal audits are scheduled at planned intervals (often annually or semi-annually) to audit all clauses and processes.',
        clauseRef: 'Clause 9.2.1'
      }
    ]
  },
  {
    id: 'module-10',
    clauseNumber: 'Clause 10',
    title: 'Improvement & Incident Investigation',
    subtitle: 'Corrective Actions, Root Cause Analysis, and Continual Improvement',
    estimatedMinutes: 9,
    iconName: 'TrendingUp',
    interactiveType: 'root_cause',
    storyPanels: [
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'We have reached the pinnacle! Clause 10: Improvement. An incident occurred on line 3. We cannot just patch it; we must find the ROOT CAUSE using the 5 Whys!',
        mood: 'alert',
        soundEffect: 'TARGET!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'Why did the forklift skid? Because of a hydraulic oil puddle. Why did the hose leak? Because preventive maintenance was skipped!',
        mood: 'thinking',
        soundEffect: 'LIGHTNING!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Brilliant root cause analysis! Clause 10.2 requires reacting to incidents, taking corrective action, and eliminating underlying causes.',
        mood: 'success',
        soundEffect: 'VICTORY!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'We also encourage workers to report all near-misses and incidents without fear of blame, fostering a true learning culture.',
        mood: 'success',
        soundEffect: 'CLAP!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'What is the difference between a correction and a corrective action?',
        mood: 'thinking',
        soundEffect: 'DING!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'A correction is an immediate fix (mopping the oil spill). A corrective action eliminates the root cause (fixing the maintenance schedule so hoses never rupture again)!',
        mood: 'normal',
        soundEffect: 'POW!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'And Clause 10.3 mandates Continual Improvement. Our safety system must constantly evolve to become even more robust and protective.',
        mood: 'success',
        soundEffect: 'SHIELD!'
      },
      {
        speaker: 'Hazard Harry',
        avatar: '🏃‍♂️',
        dialogue: 'So safety is never finished—it is a continuous journey of learning and upgrading?',
        mood: 'thinking',
        soundEffect: 'WHIZ!'
      },
      {
        speaker: 'Safety Sam',
        avatar: '👷‍♂️',
        dialogue: 'Spot on, Harry! Zero harm is our ultimate goal.',
        mood: 'success',
        soundEffect: 'BOOM!'
      },
      {
        speaker: 'Director Dawn',
        avatar: '👩‍💼',
        dialogue: 'Master the 5 Whys root cause analyzer and test your final exam knowledge to earn your official ISO 45001 certification!',
        mood: 'success',
        soundEffect: 'SUCCESS!'
      }
    ],
    theoryContent: {
      heading: 'Mastering ISO 45001 Clause 10: Improvement in Depth',
      paragraphs: [
        'Clause 10 addresses incidents, nonconformities, and corrective actions (Clause 10.2). When an incident or nonconformity occurs, the organization must react immediately, take action to control/correct it, and deal with immediate consequences.',
        'Crucially, organizations must investigate incidents and nonconformities to determine root causes (using tools like the 5 Whys, Fishbone diagrams, or Fault Tree Analysis) so they never happen again.',
        'Organizations must review existing risk assessments, determine corrective actions, and review the effectiveness of all corrective actions taken.',
        'Finally, Clause 10.3 requires continual improvement of the suitability, adequacy, and effectiveness of the OH&S management system.'
      ],
      keyTakeaways: [
        'Immediate reaction, containment, and correction of incidents/nonconformities',
        'Rigorous root cause analysis (e.g. 5 Whys) to prevent recurrence',
        'Distinction between immediate corrections and systemic corrective actions',
        'Commitment to continual improvement of OH&S performance'
      ],
      isoStandardQuote: 'ISO 45001:2018 Clause 10.2.1: When an incident or nonconformity occurs, the organization shall react... evaluate the need for action to eliminate the root cause(s).'
    },
    quiz: [
      {
        id: 'q10-1',
        question: 'When an incident or nonconformity occurs, what is the first required step under Clause 10.2?',
        options: [
          'Ignore it and hope nobody notices',
          'React to the incident/nonconformity, take action to control/correct it, and deal with consequences',
          'Blame the youngest worker',
          'Close down the company permanently'
        ],
        correctIndex: 1,
        explanation: 'The organization must immediately react, take control, correct the issue, and deal with immediate consequences.',
        clauseRef: 'Clause 10.2.1'
      },
      {
        id: 'q10-2',
        question: 'Why is Root Cause Analysis essential during incident investigations?',
        options: [
          'To fill out paperwork faster',
          'To identify underlying systemic failures so corrective actions prevent recurrence',
          'To punish workers more severely',
          'To increase insurance rates'
        ],
        correctIndex: 1,
        explanation: 'Root cause analysis ensures corrective actions fix the real systemic source of the problem rather than just superficial symptoms.',
        clauseRef: 'Clause 10.2.1 c'
      },
      {
        id: 'q10-3',
        question: 'What is the ultimate objective of Clause 10.3 (Continual Improvement)?',
        options: [
          'Enhancing OH&S performance continually over time',
          'Reducing safety training to zero hours',
          'Cutting safety budgets every year',
          'Avoiding all government inspectors forever'
        ],
        correctIndex: 0,
        explanation: 'Continual improvement ensures the OH&SMS constantly evolves to become more robust and protective of workers.',
        clauseRef: 'Clause 10.3'
      },
      {
        id: 'q10-4',
        question: 'What is the difference between a "Correction" and a "Corrective Action"?',
        options: [
          'They mean the exact same thing',
          'A correction is an immediate fix of the symptom; a corrective action eliminates the root cause to prevent recurrence',
          'A correction is done by workers; corrective action is done by machines',
          'Correction is illegal in ISO 45001'
        ],
        correctIndex: 1,
        explanation: 'Corrections fix immediate problems (e.g. mopping a spill); corrective actions remove the underlying cause so the spill never happens again.',
        clauseRef: 'Clause 10.2'
      },
      {
        id: 'q10-5',
        question: 'What tool is commonly used to drill down to root causes during incident investigations?',
        options: [
          'A hammer',
          'The 5 Whys technique',
          'A coin flip',
          'A crystal ball'
        ],
        correctIndex: 1,
        explanation: 'Asking "Why" five times helps investigators peel back symptoms to find the systemic root cause.',
        clauseRef: 'Clause 10.2.1'
      },
      {
        id: 'q10-6',
        question: 'What should be done after implementing a corrective action?',
        options: [
          'Forget about it forever',
          'Review its effectiveness to ensure the nonconformity or incident does not recur',
          'Double everyone\'s workload',
          'Throw a party'
        ],
        correctIndex: 1,
        explanation: 'ISO 45001 requires reviewing the effectiveness of corrective actions taken.',
        clauseRef: 'Clause 10.2.2 e'
      },
      {
        id: 'q10-7',
        question: 'How should worker reporting of near-misses be treated under Clause 10?',
        options: [
          'Punished to discourage complaining',
          'Encouraged, investigated, and used as learning opportunities to prevent future actual injuries',
          'Ignored completely',
          'Kept secret from the safety committee'
        ],
        correctIndex: 1,
        explanation: 'Near-misses provide valuable warnings of latent hazards and should be investigated without blame.',
        clauseRef: 'Clause 10.2'
      },
      {
        id: 'q10-8',
        question: 'What role does continual improvement play in the ISO 45001 PDCA (Plan-Do-Check-Act) cycle?',
        options: [
          'It is the final and ongoing objective of the entire management system',
          'It is skipped after certification',
          'It only applies to accounting',
          'It is optional'
        ],
        correctIndex: 0,
        explanation: 'Continual improvement drives the "Act" phase of the PDCA cycle, constantly elevating safety standards.',
        clauseRef: 'Clause 10.3'
      },
      {
        id: 'q10-9',
        question: 'What must be retained as documented information when an incident occurs (Clause 10.2.2)?',
        options: [
          'Nothing',
          'Nature of incidents/nonconformities and subsequent actions taken including results of corrective actions',
          'Only receipts for coffee',
          'Personal opinions about coworkers'
        ],
        correctIndex: 1,
        explanation: 'Documented records of incident investigations, root causes, and corrective actions are mandatory.',
        clauseRef: 'Clause 10.2.2'
      },
      {
        id: 'q10-10',
        question: 'Can workers participate in investigating incidents and nonconformities (Clause 10.2)?',
        options: [
          'No, only external consultants can investigate',
          'Yes, worker participation in incident investigations is essential for finding true root causes',
          'Only if they are managers',
          'Only on weekends'
        ],
        correctIndex: 1,
        explanation: 'Worker participation is required across hazard identification, risk assessment, and incident investigations.',
        clauseRef: 'Clause 10.2 & 5.4'
      }
    ]
  }
];
