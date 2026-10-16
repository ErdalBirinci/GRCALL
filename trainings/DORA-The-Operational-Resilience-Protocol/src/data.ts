import { Chapter, DeepDive, Achievement } from './types';

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export const glossary: GlossaryTerm[] = [
  { term: 'Digital Operational Resilience', definition: 'The ability of a financial entity to build, assure and review its operational integrity and reliability by ensuring that it can withstand, respond to, and recover from all types of ICT-related disruptions.' },
  { term: 'ICT Third-Party Risk', definition: 'The risk that may arise in relation to the use of ICT services provided by third-party service providers, such as cloud computing, data analytics, and software.' },
  { term: 'Threat-Led Penetration Testing (TLPT)', definition: 'A framework that mimics the tactics, techniques and procedures (TTPs) of real-life threat actors perceived as posing a genuine cyber threat, to test resilience of critical functions.' },
  { term: 'Management Body', definition: 'The governing body of a financial entity, empowered to set the entity\'s strategy, objectives and overall direction, and which oversees and monitors management decision-making.' },
  { term: 'Major ICT-related Incident', definition: 'An ICT-related incident that has a high adverse impact on the network and information systems that support critical or important functions of the financial entity.' },
  { term: 'Critical ICT Third-Party Provider (CTPP)', definition: 'An ICT third-party service provider designated as critical by the European Supervisory Authorities based on the systemic impact of its failure.' },
  { term: 'Information Sharing Arrangements', definition: 'Agreements between financial entities to exchange cyber threat information and intelligence, including indicators of compromise, tactics, and procedures.' }
];

export const achievements: Achievement[] = [
  { id: 'first_step', title: 'First Step', description: 'Start the simulation.', icon: '🚀' },
  { id: 'scholar', title: 'The Scholar', description: 'Read all DORA Deep Dives.', icon: '📚' },
  { id: 'perfect', title: 'Flawless Execution', description: 'Complete the simulation with a perfect score.', icon: '🌟' },
  { id: 'survivor', title: 'Survivor', description: 'Complete the simulation successfully.', icon: '🛡️' },
  { id: 'speed', title: 'Speed Demon', description: 'Complete the simulation in under 15 minutes.', icon: '⚡' },
];

export const deepDives: Record<string, DeepDive> = {
  dd_scope: {
    id: 'dd_scope',
    title: 'DORA Scope and Purpose',
    content: [
      'The Digital Operational Resilience Act (DORA) - Regulation (EU) 2022/2554 - aims to harmonize digital resilience rules across the European Union.',
      'Unlike previous directives that focused heavily on financial capital requirements, DORA explicitly targets ICT (Information and Communication Technology) risk.',
      'It applies to a vast array of financial entities, including:',
      '- Credit institutions (Banks)',
      '- Payment institutions',
      '- Electronic money institutions',
      '- Investment firms',
      '- Crypto-asset service providers',
      '- Insurance and reinsurance undertakings',
      '- ICT third-party service providers (crucially, cloud providers and data centers).',
      'The ultimate goal is to ensure that all participants in the financial system can withstand, respond to, and recover from all types of ICT-related disruptions and threats.'
    ]
  },
  dd_governance: {
    id: 'dd_governance',
    title: 'Governance and Organization',
    content: [
      'DORA places the ultimate responsibility for managing ICT risk directly on the Management Body of the financial entity.',
      'Key requirements for the Management Body:',
      '1. They must define, approve, oversee, and be accountable for the implementation of all arrangements related to the ICT risk management framework.',
      '2. They cannot delegate this accountability to IT or Security departments.',
      '3. Members of the management body must regularly follow specific training to gain and keep up-to-date knowledge to understand and assess ICT risks and their impact on the operations.',
      '4. They must allocate appropriate budgets and ensure sufficient personnel are dedicated to ICT risk management.'
    ]
  },
  dd_risk_framework: {
    id: 'dd_risk_framework',
    title: 'ICT Risk Management Framework',
    content: [
      'Financial entities must have a sound, comprehensive, and well-documented ICT risk management framework.',
      'This framework must include:',
      '- Identification: Mapping all information assets and ICT systems, including their interconnections and dependencies on third parties.',
      '- Protection & Prevention: Implementing robust security measures, identity management, and continuous monitoring.',
      '- Detection: Mechanisms to promptly detect anomalous activities and potential incidents.',
      '- Response & Recovery: Dedicated business continuity policies and disaster recovery plans, ensuring minimal downtime and data loss.',
      '- Learning & Evolution: Post-incident reviews and integrating lessons learned into future defenses.',
      'The framework must be reviewed at least once a year, or upon occurrence of major ICT-related incidents or significant supervisory instructions.'
    ]
  },
  dd_incident_reporting: {
    id: 'dd_incident_reporting',
    title: 'ICT-Related Incident Reporting',
    content: [
      'DORA harmonizes how incidents are classified and reported to competent authorities to prevent fragmentation across the EU.',
      'Classification Criteria for a "Major" incident include:',
      '- The number of clients or financial counterparts affected.',
      '- The duration of the incident.',
      '- The geographical spread of the affected areas.',
      '- The data losses that the incident entails.',
      '- The criticality of the services affected.',
      '- The economic impact.',
      'Reporting Timelines for Major Incidents:',
      '1. Initial Notification: Immediately upon classifying the incident as major (usually within 4-24 hours depending on regulatory technical standards).',
      '2. Intermediate Report: When the status changes significantly or when requested by the authority.',
      '3. Final Report: When the root cause is resolved and operations are fully restored (typically within 1 month).'
    ]
  },
  dd_resilience_testing: {
    id: 'dd_resilience_testing',
    title: 'Digital Operational Resilience Testing',
    content: [
      'Financial entities must establish a proportionate and risk-based digital operational resilience testing programme.',
      'Basic Testing:',
      'To be conducted at least yearly for all ICT systems supporting critical or important functions. Includes vulnerability assessments, network security assessments, physical security reviews, and scenario-based testing.',
      'Advanced Testing (TLPT):',
      'Significant financial entities must conduct Threat-Led Penetration Testing (TLPT) at least every 3 years.',
      'TLPT involves simulated cyberattacks using real-world threat intelligence to test the live production systems (Red Teaming).',
      'Crucially, TLPT must also include the ICT third-party service providers if they support the critical functions being tested. If the provider cannot participate directly for security reasons, pooled testing or alternative arrangements must be made.'
    ]
  },
  dd_third_party: {
    id: 'dd_third_party',
    title: 'ICT Third-Party Risk Management',
    content: [
      'Financial entities rely heavily on external vendors (e.g., Cloud Service Providers). DORA mandates strict oversight of these relationships.',
      'Key Contractual Requirements:',
      '- Clear descriptions of all functions and services provided.',
      '- Locations where data is processed and stored.',
      '- Full service level descriptions with quantitative performance targets.',
      '- Accessibility, availability, integrity, security, and protection of personal data guarantees.',
      '- Rights of access, inspection, and audit by the financial entity and the competent authority.',
      '- Clear exit strategies to ensure services can be transitioned to another provider or brought in-house without disruption.',
      'Critical ICT Third-Party Providers (CTPPs):',
      'The European Supervisory Authorities (ESAs) will designate certain providers as "Critical". These CTPPs will be directly overseen by a Lead Overseer (one of the ESAs) and subject to direct recommendations and potential fines for non-compliance.'
    ]
  },
  dd_info_sharing: {
    id: 'dd_info_sharing',
    title: 'Information Sharing Arrangements',
    content: [
      'DORA encourages financial entities to share cyber threat information and intelligence with each other to enhance the overall resilience of the sector.',
      'Conditions for Sharing:',
      '- Must be done within trusted communities of financial entities.',
      '- Must aim to enhance digital operational resilience.',
      '- Must strictly comply with business confidentiality, protection of personal data (GDPR), and guidelines from competition authorities.',
      'Information to share includes Indicators of Compromise (IoCs), tactics, techniques, procedures (TTPs), and cybersecurity alerts.'
    ]
  }
};

export const gameData: Chapter[] = [
  {
    id: 'ch1',
    title: 'Chapter 1: The Boardroom Blitz',
    description: 'You are Alex, the new Head of ICT Risk at EuropaBank. Your first task is to establish the DORA governance framework before the regulators arrive.',
    scenes: [
      {
        id: 's1_intro',
        characterEmoji: '👩‍💼',
        characterName: 'CEO Sarah',
        dialogue: 'Welcome aboard, Alex! We have 6 months until the DORA regulation is fully enforced. Are you ready to lead our transition?',
        narration: 'EuropaBank is a mid-sized credit institution. The stakes are high.',
        backgroundClass: 'bg-blue-200',
        deepDiveId: 'dd_scope',
        takeaway: 'DORA applies broadly to financial entities and ICT third-party service providers.',
        hint: 'Think about whether DORA is limited to just traditional tech companies or if it has a wider scope in the financial sector.',
        choices: [
          {
            id: 'c1',
            text: 'I am ready. Let\'s review our framework.',
            consequenceText: 'Good proactive attitude.',
            scoreChange: 10,
            nextSceneId: 's1_budget'
          },
          {
            id: 'c2',
            text: 'DORA? I thought that was just for tech companies?',
            consequenceText: 'The CEO looks concerned. DORA applies to all financial entities.',
            scoreChange: -10,
            nextSceneId: 's1_budget'
          }
        ]
      },
      {
        id: 's1_budget',
        characterEmoji: '💰',
        characterName: 'CFO Mark',
        dialogue: 'Alex, we are tight on budget this quarter. Can we just use our existing IT budget for DORA compliance?',
        narration: 'DORA requires dedicated resources for ICT risk management.',
        backgroundClass: 'bg-green-100',
        deepDiveId: 'dd_governance',
        takeaway: 'The Management Body must allocate appropriate budgets and ensure sufficient personnel are dedicated to ICT risk management.',
        hint: 'Can ICT risk management be an afterthought in the IT budget?',
        choices: [
          {
            id: 'c1',
            text: 'We need a dedicated, proportionate budget specifically for ICT risk management as mandated by DORA.',
            consequenceText: 'Correct. You secure the necessary resources.',
            scoreChange: 15,
            nextSceneId: 's1_training'
          },
          {
            id: 'c2',
            text: 'Sure, we will just squeeze it in. No new money needed.',
            consequenceText: 'BAD IDEA! DORA explicitly requires appropriate budget allocation for ICT risk.',
            scoreChange: -15,
            nextSceneId: 's1_training'
          }
        ]
      },
      {
        id: 's1_training',
        characterEmoji: '🎓',
        characterName: 'HR Director',
        dialogue: 'The board members are complaining about the mandatory DORA training. They say they are too busy.',
        narration: 'DORA requires the management body to actively understand ICT risks.',
        backgroundClass: 'bg-yellow-200',
        deepDiveId: 'dd_governance',
        takeaway: 'Members of the management body must regularly follow specific training to gain and keep up-to-date knowledge on ICT risks.',
        hint: 'Is board training optional under DORA?',
        choices: [
          {
            id: 'c1',
            text: 'Cancel the training. We can\'t upset the board.',
            consequenceText: 'VIOLATION! Board training on ICT risk is a strict DORA requirement.',
            scoreChange: -20,
            nextSceneId: 's1_board'
          },
          {
            id: 'c2',
            text: 'The training is mandatory under DORA. They must attend to legally fulfill their roles.',
            consequenceText: 'Tough but true. The board attends the training.',
            scoreChange: 15,
            nextSceneId: 's1_board'
          }
        ]
      },
      {
        id: 's1_board',
        characterEmoji: '👔',
        characterName: 'Board Member Thomas',
        dialogue: 'Look, Alex, IT risk is an IT problem. Just build a firewall and let the Board focus on finance. We delegate this accountability to you.',
        narration: 'The Board is trying to pass the buck on ICT Risk Management.',
        backgroundClass: 'bg-red-100',
        deepDiveId: 'dd_governance',
        takeaway: 'The Management Body bears ultimate, un-delegable responsibility for ICT risk under DORA.',
        hint: 'Look at the core principles of DORA governance. Can the board outsource their final responsibility?',
        choices: [
          {
            id: 'c1',
            text: 'Accept the responsibility completely to save them time.',
            consequenceText: 'BAM! VIOLATION! Under DORA, the Management Body bears ultimate, un-delegable responsibility for ICT risk.',
            scoreChange: -20,
            nextSceneId: 's1_mapping_assets'
          },
          {
            id: 'c2',
            text: 'Inform them that DORA strictly forbids delegating accountability. The Board MUST oversee this.',
            consequenceText: 'Correct. The Board groans but accepts their responsibility.',
            scoreChange: 20,
            nextSceneId: 's1_mapping_assets'
          }
        ]
      },
      {
        id: 's1_mapping_assets',
        characterEmoji: '🗺️',
        characterName: 'IT Asset Manager',
        dialogue: 'We have thousands of servers and applications. Do we really need to map all of them and their interconnections?',
        narration: 'Mapping the IT landscape is a massive undertaking.',
        backgroundClass: 'bg-blue-100',
        deepDiveId: 'dd_risk_framework',
        takeaway: 'Financial entities must map all information assets, including interconnections and third-party dependencies.',
        hint: 'Can you protect what you don\'t know you have?',
        choices: [
          {
            id: 'c1',
            text: 'Yes, full identification and mapping is the foundational step of the DORA risk framework.',
            consequenceText: 'Excellent. You begin the massive but necessary mapping project.',
            scoreChange: 15,
            nextSceneId: 's1_critical_functions'
          },
          {
            id: 'c2',
            text: 'No, just map the top 10 systems. That\'s enough.',
            consequenceText: 'INCOMPLETE! DORA requires a comprehensive mapping of all information assets.',
            scoreChange: -15,
            nextSceneId: 's1_critical_functions'
          }
        ]
      },
      {
        id: 's1_critical_functions',
        characterEmoji: '⚖️',
        characterName: 'Risk Analyst',
        dialogue: 'Should we treat all our business functions with the exact same level of security and resilience requirements?',
        narration: 'Not all systems are created equal.',
        backgroundClass: 'bg-purple-100',
        deepDiveId: 'dd_risk_framework',
        takeaway: 'DORA requires identifying and prioritizing "critical or important functions" to apply proportionate risk management.',
        hint: 'Does a cafeteria menu app need the same resilience as the core payment gateway?',
        choices: [
          {
            id: 'c1',
            text: 'Yes, treat everything equally to be safe.',
            consequenceText: 'Inefficient! DORA emphasizes a proportionate approach, focusing heavily on critical or important functions.',
            scoreChange: -10,
            nextSceneId: 's1_framework'
          },
          {
            id: 'c2',
            text: 'No, we must classify our functions and prioritize the "critical or important functions".',
            consequenceText: 'Smart allocation of resources. You prioritize effectively.',
            scoreChange: 15,
            nextSceneId: 's1_framework'
          }
        ]
      },
      {
        id: 's1_framework',
        characterEmoji: '🧠',
        characterName: 'Alex (You)',
        dialogue: 'Now, I need to design our ICT Risk Management Framework. Where do I start?',
        narration: 'You are drafting the core document that will dictate the bank\'s resilience strategy.',
        backgroundClass: 'bg-yellow-100',
        deepDiveId: 'dd_risk_framework',
        takeaway: 'Identifying and mapping all information assets is the foundational step of the DORA risk framework.',
        hint: 'Before you can protect or recover, what do you need to know about your environment?',
        choices: [
          {
            id: 'c1',
            text: 'Start by finalizing the documentation of our asset mapping and protection strategies.',
            consequenceText: 'Excellent! The framework is taking shape based on solid foundations.',
            scoreChange: 15,
            nextSceneId: 's1_review_policy'
          },
          {
            id: 'c2',
            text: 'Start by buying the most expensive antivirus software available.',
            consequenceText: 'Tools are useless without a framework. You must document your strategy first under DORA.',
            scoreChange: -15,
            nextSceneId: 's1_review_policy'
          }
        ]
      },
      {
        id: 's1_review_policy',
        characterEmoji: '📅',
        characterName: 'Compliance Officer',
        dialogue: 'Once the ICT Risk Management Framework is approved, how often do we need to review it?',
        narration: 'A framework is a living document, not a "set and forget" policy.',
        backgroundClass: 'bg-gray-200',
        deepDiveId: 'dd_risk_framework',
        takeaway: 'The ICT risk management framework must be reviewed at least once a year, or upon occurrence of major incidents.',
        hint: 'Cyber threats change rapidly. Should your framework stay static?',
        choices: [
          {
            id: 'c1',
            text: 'We should review it at least annually, or immediately after any major ICT-related incident.',
            consequenceText: 'Spot on. Continuous improvement is key to DORA.',
            scoreChange: 15,
            nextSceneId: 'NEXT_CHAPTER'
          },
          {
            id: 'c2',
            text: 'Every 5 years should be fine unless a regulator asks for it.',
            consequenceText: 'WAY TOO LONG! DORA mandates at least annual reviews.',
            scoreChange: -15,
            nextSceneId: 'NEXT_CHAPTER'
          }
        ]
      }
    ],
    knowledgeCheck: {
      question: 'Under DORA, how often must the ICT risk management framework be reviewed?',
      options: ['Only when a major incident occurs', 'At least once every 3 years', 'At least once a year, or upon occurrence of major ICT-related incidents', 'It never needs to be reviewed once approved'],
      correctOptionIndex: 2,
      explanation: 'DORA requires continuous evolution of defenses. The framework must be reviewed at least annually or after major incidents.'
    }
  },
  {
    id: 'ch2',
    title: 'Chapter 2: The Midnight Breach',
    description: 'A major security alert wakes you up at 3:00 AM. It\'s time to test your incident reporting procedures.',
    scenes: [
      {
        id: 's2_intro',
        characterEmoji: '🚨',
        characterName: 'SOC Analyst',
        dialogue: 'Alex! Our core payment gateway just went offline. It looks like a targeted DDoS attack combined with data exfiltration!',
        narration: 'Red lights are flashing. Millions of euros in transactions are halted.',
        backgroundClass: 'bg-red-400',
        deepDiveId: 'dd_incident_reporting',
        takeaway: 'Major incidents must be reported immediately according to DORA\'s classification criteria.',
        hint: 'DORA requires immediate transparency for major incidents. Hiding it is never the right answer.',
        choices: [
          {
            id: 'c1',
            text: 'Wait a few days to see if we can fix it quietly before telling anyone.',
            consequenceText: 'CRITICAL FAILURE! DORA mandates immediate notification for major incidents.',
            scoreChange: -30,
            nextSceneId: 's2_triage'
          },
          {
            id: 'c2',
            text: 'Assess against DORA criteria. If it\'s a major incident, prepare the initial notification immediately.',
            consequenceText: 'Perfect. You quickly verify the impact is widespread and draft the notification.',
            scoreChange: 20,
            nextSceneId: 's2_triage'
          }
        ]
      },
      {
        id: 's2_triage',
        characterEmoji: '👥',
        characterName: 'Incident Commander',
        dialogue: 'Who needs to be in the war room right now?',
        narration: 'Assembling the right team is crucial during a crisis.',
        backgroundClass: 'bg-orange-200',
        takeaway: 'Incident response requires a coordinated effort across IT, security, legal, and communications.',
        hint: 'Is a cyber incident purely an IT problem?',
        choices: [
          {
            id: 'c1',
            text: 'Just IT and Security. Keep the circle small.',
            consequenceText: 'Incorrect. You need legal, comms, and management for a major DORA incident.',
            scoreChange: -10,
            nextSceneId: 's2_classification'
          },
          {
            id: 'c2',
            text: 'IT, Security, Legal, Comms, and a liaison for the Management Body.',
            consequenceText: 'Excellent cross-functional approach.',
            scoreChange: 15,
            nextSceneId: 's2_classification'
          }
        ]
      },
      {
        id: 's2_classification',
        characterEmoji: '📋',
        characterName: 'Risk Analyst',
        dialogue: 'Before we notify, we need to formally classify this. Is it a "Major" incident?',
        narration: 'DORA has specific criteria for what constitutes a "major" incident.',
        backgroundClass: 'bg-yellow-100',
        deepDiveId: 'dd_incident_reporting',
        takeaway: 'Classification relies on factors like duration, geographical spread, data loss, and economic impact.',
        hint: 'Look at the deep dive for incident reporting criteria.',
        choices: [
          {
            id: 'c1',
            text: 'Yes, the downtime and data loss threshold clearly make it Major under DORA criteria.',
            consequenceText: 'Correct classification. This triggers the formal reporting timelines.',
            scoreChange: 15,
            nextSceneId: 's2_communication'
          },
          {
            id: 'c2',
            text: 'No, let\'s call it "Moderate" so we have more time to fix it.',
            consequenceText: 'Regulators will fine you for misclassification and hiding severity.',
            scoreChange: -20,
            nextSceneId: 's2_communication'
          }
        ]
      },
      {
        id: 's2_communication',
        characterEmoji: '📢',
        characterName: 'Head of PR',
        dialogue: 'The press is calling. What do we tell our clients and the public?',
        narration: 'External communication must be managed carefully.',
        backgroundClass: 'bg-blue-100',
        takeaway: 'Clients must be informed if a major incident has an impact on their financial interests.',
        hint: 'Can you keep clients in the dark if their money is at risk?',
        choices: [
          {
            id: 'c1',
            text: 'Deny everything. Say it\'s routine maintenance.',
            consequenceText: 'DISASTROUS! DORA requires informing clients if their interests are impacted.',
            scoreChange: -25,
            nextSceneId: 's2_reporting'
          },
          {
            id: 'c2',
            text: 'Issue a transparent statement acknowledging the disruption and our mitigation efforts.',
            consequenceText: 'Honesty is the best policy. Clients are informed.',
            scoreChange: 15,
            nextSceneId: 's2_reporting'
          }
        ]
      },
      {
        id: 's2_reporting',
        characterEmoji: '📞',
        characterName: 'Regulator Rep',
        dialogue: 'EuropaBank, we received your initial notification. When can we expect the intermediate report?',
        narration: 'The competent authority is breathing down your neck.',
        backgroundClass: 'bg-gray-200',
        deepDiveId: 'dd_incident_reporting',
        takeaway: 'Incident reporting involves initial notification, intermediate updates, and a final report once resolved.',
        hint: 'Regulators expect updates throughout the lifecycle of an incident, not just at the end.',
        choices: [
          {
            id: 'c1',
            text: 'We will send a Final Report next year when the audit is done.',
            consequenceText: 'Too slow! DORA requires intermediate reports when status changes, and a final report promptly.',
            scoreChange: -15,
            nextSceneId: 's2_containment'
          },
          {
            id: 'c2',
            text: 'We will provide an Intermediate Report as soon as the status changes significantly, and a Final Report once operations are fully restored.',
            consequenceText: 'Spot on. The regulator appreciates your strict adherence to DORA timelines.',
            scoreChange: 20,
            nextSceneId: 's2_containment'
          }
        ]
      },
      {
        id: 's2_containment',
        characterEmoji: '🛑',
        characterName: 'SOC Analyst',
        dialogue: 'Should we wipe the compromised servers immediately to stop the attack, or isolate them to preserve forensic evidence?',
        narration: 'A classic incident response dilemma.',
        backgroundClass: 'bg-red-200',
        takeaway: 'Preserving evidence is crucial for the post-incident review and root cause analysis required by DORA.',
        hint: 'If you destroy the evidence, how will you learn how they got in?',
        choices: [
          {
            id: 'c1',
            text: 'Wipe everything right now! Stop the bleeding!',
            consequenceText: 'You stopped the attack, but destroyed all forensic evidence. DORA requires root cause analysis.',
            scoreChange: -10,
            nextSceneId: 's2_recovery'
          },
          {
            id: 'c2',
            text: 'Isolate the servers from the network to contain the threat, but preserve the evidence for forensics.',
            consequenceText: 'Textbook response. You contain the threat and save the logs.',
            scoreChange: 15,
            nextSceneId: 's2_recovery'
          }
        ]
      },
      {
        id: 's2_recovery',
        characterEmoji: '🔄',
        characterName: 'IT Operations Lead',
        dialogue: 'We are ready to restore services from our immutable backups. Should we bring everything online at once?',
        narration: 'Recovery must be careful to avoid reinfection.',
        backgroundClass: 'bg-green-200',
        takeaway: 'Recovery processes must ensure that restored systems are clean and secure.',
        hint: 'If you restore without checking, you might just restore the malware too.',
        choices: [
          {
            id: 'c1',
            text: 'Yes, flip the switch! Get us back online ASAP!',
            consequenceText: 'Reinfection! You didn\'t verify the backups were clean.',
            scoreChange: -20,
            nextSceneId: 's2_post_mortem'
          },
          {
            id: 'c2',
            text: 'No, restore in a staged manner, verifying the integrity of the backups before going live.',
            consequenceText: 'Safe and steady. Services are restored securely.',
            scoreChange: 15,
            nextSceneId: 's2_post_mortem'
          }
        ]
      },
      {
        id: 's2_post_mortem',
        characterEmoji: '📝',
        characterName: 'Alex (You)',
        dialogue: 'The incident is resolved. Operations are normal. Are we done?',
        narration: 'DORA focuses heavily on learning from mistakes.',
        backgroundClass: 'bg-blue-100',
        deepDiveId: 'dd_risk_framework',
        takeaway: 'Post-incident reviews are mandatory to integrate lessons learned into future defenses.',
        hint: 'What is the "Learning & Evolution" phase of the risk framework?',
        choices: [
          {
            id: 'c1',
            text: 'No, we must conduct a thorough post-incident review and update our framework with lessons learned.',
            consequenceText: 'Excellent. You embody the DORA principle of continuous improvement.',
            scoreChange: 20,
            nextSceneId: 'NEXT_CHAPTER'
          },
          {
            id: 'c2',
            text: 'Yes, let\'s all go to sleep. Thank goodness that\'s over.',
            consequenceText: 'Missing a crucial step! Post-incident reviews are mandatory.',
            scoreChange: -15,
            nextSceneId: 'NEXT_CHAPTER'
          }
        ]
      }
    ],
    knowledgeCheck: {
      question: 'What is the correct sequence of reporting for a major ICT-related incident under DORA?',
      options: ['Final report, then intermediate report, then initial notification', 'Initial notification, intermediate report(s), final report', 'A single comprehensive report within 24 hours', 'Only an initial notification is required'],
      correctOptionIndex: 1,
      explanation: 'DORA requires a structured reporting process starting with an initial notification, followed by intermediate updates as the situation evolves, and concluding with a final report once resolved.'
    }
  },
  {
    id: 'ch3',
    title: 'Chapter 3: The Red Team Approaches',
    description: 'The regulators have deemed EuropaBank a "significant financial entity". It\'s time for advanced testing.',
    scenes: [
      {
        id: 's3_intro',
        characterEmoji: '🥷',
        characterName: 'Lead Pentester',
        dialogue: 'We are here to conduct your Threat-Led Penetration Test (TLPT). We plan to simulate a sophisticated state-sponsored attack on your live production systems.',
        narration: 'This is not a drill. TLPT involves actual simulated attacks on critical live environments.',
        backgroundClass: 'bg-purple-200',
        deepDiveId: 'dd_resilience_testing',
        takeaway: 'Significant financial entities must conduct Threat-Led Penetration Testing (TLPT) on live production systems.',
        hint: 'TLPT is designed to be as realistic as possible. Staging environments might not reflect reality.',
        choices: [
          {
            id: 'c1',
            text: 'No way! Only test our staging environment. Production is too risky.',
            consequenceText: 'WRONG! DORA TLPT specifically requires testing on live production systems supporting critical functions.',
            scoreChange: -20,
            nextSceneId: 's3_scope_definition'
          },
          {
            id: 'c2',
            text: 'Approved. Proceed with testing the live production systems under strict risk controls.',
            consequenceText: 'Correct. You establish safeguards and let the Red Team proceed on production.',
            scoreChange: 20,
            nextSceneId: 's3_scope_definition'
          }
        ]
      },
      {
        id: 's3_scope_definition',
        characterEmoji: '🎯',
        characterName: 'TLPT Manager',
        dialogue: 'How should we define the scope of this TLPT?',
        narration: 'Scoping is critical to ensure the test is both safe and effective.',
        backgroundClass: 'bg-blue-100',
        takeaway: 'TLPT scope must cover critical or important functions and the underlying systems.',
        hint: 'Should you test the cafeteria app or the core banking ledger?',
        choices: [
          {
            id: 'c1',
            text: 'Scope it to cover our identified critical or important functions and their supporting ICT systems.',
            consequenceText: 'Perfect scoping. You focus on what matters most.',
            scoreChange: 15,
            nextSceneId: 's3_threat_intel'
          },
          {
            id: 'c2',
            text: 'Test everything, all at once. No restrictions.',
            consequenceText: 'Too chaotic and risky for live production!',
            scoreChange: -15,
            nextSceneId: 's3_threat_intel'
          }
        ]
      },
      {
        id: 's3_threat_intel',
        characterEmoji: '🕵️',
        characterName: 'Threat Intel Analyst',
        dialogue: 'Should we base the red team scenarios on generic malware, or specific threat actors known to target European banks?',
        narration: 'TLPT is "Threat-Led" for a reason.',
        backgroundClass: 'bg-gray-200',
        takeaway: 'TLPT scenarios must be based on up-to-date threat intelligence relevant to the entity.',
        hint: 'What does the "Threat-Led" part of TLPT mean?',
        choices: [
          {
            id: 'c1',
            text: 'Use generic, off-the-shelf malware scripts. Keep it simple.',
            consequenceText: 'Boring and non-compliant. DORA requires Threat-Led scenarios based on real intelligence.',
            scoreChange: -15,
            nextSceneId: 's3_blue_team'
          },
          {
            id: 'c2',
            text: 'Use specific, real-world tactics, techniques, and procedures (TTPs) currently targeting our sector.',
            consequenceText: 'Excellent. The test will mimic a realistic threat.',
            scoreChange: 15,
            nextSceneId: 's3_blue_team'
          }
        ]
      },
      {
        id: 's3_blue_team',
        characterEmoji: '🛡️',
        characterName: 'SOC Manager (Blue Team)',
        dialogue: 'Are you going to tell us exactly when the Red Team is attacking and how?',
        narration: 'The essence of a Red Team engagement is testing the Blue Team\'s detection capabilities.',
        backgroundClass: 'bg-blue-200',
        takeaway: 'The Blue Team should generally not be informed of the exact details of the TLPT to test their genuine reaction.',
        hint: 'If they know the answers to the test, is it a real test?',
        choices: [
          {
            id: 'c1',
            text: 'Yes, I will give you the full script so you can catch them easily.',
            consequenceText: 'You ruined the test! The Blue Team must respond naturally.',
            scoreChange: -20,
            nextSceneId: 's3_vendor_test'
          },
          {
            id: 'c2',
            text: 'No, this is a blind test. We need to see if our real-world detection works.',
            consequenceText: 'Correct. This ensures a valid assessment of your defenses.',
            scoreChange: 15,
            nextSceneId: 's3_vendor_test'
          }
        ]
      },
      {
        id: 's3_vendor_test',
        characterEmoji: '☁️',
        characterName: 'CloudProvider Inc.',
        dialogue: 'Wait, EuropaBank, you want us to participate in your TLPT? We host your critical databases, but we are too busy to be penetration tested right now.',
        narration: 'Your critical functions rely heavily on this third-party cloud provider.',
        backgroundClass: 'bg-orange-100',
        deepDiveId: 'dd_resilience_testing',
        takeaway: 'Third-party providers supporting critical functions MUST participate in TLPT, either directly or via pooled/alternative testing.',
        hint: 'If a third party is critical, they cannot just opt out of testing. There are ways to test them safely.',
        choices: [
          {
            id: 'c1',
            text: 'Okay, we will exclude you from the test.',
            consequenceText: 'FAIL! If a third-party supports a critical function, DORA mandates they MUST be included in the TLPT.',
            scoreChange: -20,
            nextSceneId: 's3_pooled_testing'
          },
          {
            id: 'c2',
            text: 'DORA requires your participation. If direct testing risks your other clients, we must arrange a pooled test or alternative supervised scenario.',
            consequenceText: 'Nailed it. You push for compliance while acknowledging their operational constraints.',
            scoreChange: 25,
            nextSceneId: 's3_pooled_testing'
          }
        ]
      },
      {
        id: 's3_pooled_testing',
        characterEmoji: '🤝',
        characterName: 'CloudProvider Legal',
        dialogue: 'We agree to a "pooled test" where multiple banks test us at once. Who manages this?',
        narration: 'Pooled testing requires coordination.',
        backgroundClass: 'bg-green-100',
        takeaway: 'Pooled testing allows third parties to be tested collectively by several financial entities to reduce impact.',
        hint: 'It\'s a collaborative effort organized by the entities or the provider.',
        choices: [
          {
            id: 'c1',
            text: 'We will coordinate with the other banks and jointly define the scope with you.',
            consequenceText: 'Great coordination. A successful pooled test is planned.',
            scoreChange: 15,
            nextSceneId: 's3_remediation'
          },
          {
            id: 'c2',
            text: 'Just run your own internal scan and send us a PDF.',
            consequenceText: 'Not sufficient! A pooled test must still involve actual TLPT methodologies, not just a basic scan.',
            scoreChange: -15,
            nextSceneId: 's3_remediation'
          }
        ]
      },
      {
        id: 's3_remediation',
        characterEmoji: '🔧',
        characterName: 'IT Remediation Lead',
        dialogue: 'The TLPT is over. The Red Team found several high-severity vulnerabilities. Do we have to fix them right away?',
        narration: 'Finding vulnerabilities is only half the battle.',
        backgroundClass: 'bg-red-100',
        takeaway: 'Entities must have a remediation plan to address vulnerabilities identified during testing.',
        hint: 'What good is a test if you ignore the results?',
        choices: [
          {
            id: 'c1',
            text: 'No, just add them to the backlog for next year.',
            consequenceText: 'Unacceptable risk. DORA requires timely remediation of critical findings.',
            scoreChange: -20,
            nextSceneId: 's3_attestation'
          },
          {
            id: 'c2',
            text: 'Draft a remediation plan immediately and prioritize fixing the high-severity findings.',
            consequenceText: 'Prompt action. Your defenses are strengthening.',
            scoreChange: 15,
            nextSceneId: 's3_attestation'
          }
        ]
      },
      {
        id: 's3_attestation',
        characterEmoji: '📝',
        characterName: 'Regulator Rep',
        dialogue: 'We need the final summary report of the TLPT. Who signs off on it?',
        narration: 'Accountability returns to the top.',
        backgroundClass: 'bg-yellow-100',
        deepDiveId: 'dd_governance',
        takeaway: 'The Management Body must be informed of TLPT results and ensure remediation plans are executed.',
        hint: 'Who has ultimate accountability for ICT risk?',
        choices: [
          {
            id: 'c1',
            text: 'The Management Body must review the findings and oversee the remediation plan.',
            consequenceText: 'Correct. The board stays engaged and accountable.',
            scoreChange: 15,
            nextSceneId: 'NEXT_CHAPTER'
          },
          {
            id: 'c2',
            text: 'I will sign it as Head of IT Risk. The Board doesn\'t need the technical details.',
            consequenceText: 'Wrong. The board MUST be informed of major test outcomes under DORA.',
            scoreChange: -15,
            nextSceneId: 'NEXT_CHAPTER'
          }
        ]
      }
    ],
    knowledgeCheck: {
      question: 'Which of the following is true regarding Threat-Led Penetration Testing (TLPT) under DORA?',
      options: ['It only requires scanning non-critical development environments.', 'It is optional for all financial entities.', 'It involves actual simulated attacks on critical live production environments.', 'Third-party providers are exempt from participating.'],
      correctOptionIndex: 2,
      explanation: 'TLPT under DORA is rigorous and requires mimicking real-life threat actors on live production systems that support critical functions.'
    }
  },
  {
    id: 'ch4',
    title: 'Chapter 4: The Vendor Squeeze',
    description: 'You are reviewing your third-party dependencies and a massive contract renewal for your primary core banking software provider.',
    scenes: [
      {
        id: 's4_inventory',
        characterEmoji: '📊',
        characterName: 'Procurement Manager',
        dialogue: 'Alex, do we really need a centralized register of every single software vendor we use?',
        narration: 'Vendor sprawl is a major risk factor.',
        backgroundClass: 'bg-gray-100',
        deepDiveId: 'dd_third_party',
        takeaway: 'Financial entities must maintain and update at entity level, and at sub-consolidated and consolidated levels, a Register of Information in relation to all contractual arrangements on the use of ICT services.',
        hint: 'Can you manage third-party risk without a comprehensive list of third parties?',
        choices: [
          {
            id: 'c1',
            text: 'Yes, DORA mandates a comprehensive Register of Information for all ICT third-party arrangements.',
            consequenceText: 'Correct. You initiate the creation of the Register.',
            scoreChange: 15,
            nextSceneId: 's4_intro'
          },
          {
            id: 'c2',
            text: 'No, just track the top 5 biggest contracts in a spreadsheet.',
            consequenceText: 'Non-compliant! The Register must cover all ICT third-party arrangements.',
            scoreChange: -15,
            nextSceneId: 's4_intro'
          }
        ]
      },
      {
        id: 's4_intro',
        characterEmoji: '📜',
        characterName: 'Vendor Lawyer',
        dialogue: 'Here is the standard contract for our core banking software. We removed the "exit strategy" and "audit rights" clauses because they are too cumbersome for us.',
        narration: 'The vendor is pushing back on DORA\'s stringent third-party risk management rules.',
        backgroundClass: 'bg-orange-100',
        deepDiveId: 'dd_third_party',
        takeaway: 'Contracts with ICT third-party providers must guarantee full access, audit rights, and documented exit strategies.',
        hint: 'Vendor convenience does not override regulatory requirements for oversight and exit strategies.',
        choices: [
          {
            id: 'c1',
            text: 'Sign it anyway. They are a big vendor, we can\'t afford to lose them.',
            consequenceText: 'MASSIVE VIOLATION! DORA explicitly requires full audit rights and clear exit strategies in contracts.',
            scoreChange: -25,
            nextSceneId: 's4_concentration_risk'
          },
          {
            id: 'c2',
            text: 'Reject it. DORA mandates that contracts MUST include full access/audit rights and documented exit strategies.',
            consequenceText: 'Strong negotiation! The vendor relents and amends the contract to be DORA-compliant.',
            scoreChange: 20,
            nextSceneId: 's4_concentration_risk'
          }
        ]
      },
      {
        id: 's4_concentration_risk',
        characterEmoji: '⚠️',
        characterName: 'Risk Analyst',
        dialogue: 'Looking at our new Register, I see 80% of our critical apps are hosted on a single cloud provider. Is that an issue?',
        narration: 'Putting all your eggs in one basket.',
        backgroundClass: 'bg-yellow-200',
        takeaway: 'Entities must assess ICT concentration risk, especially multi-vendor reliance on the same underlying provider.',
        hint: 'If that one cloud goes down, what happens to your bank?',
        choices: [
          {
            id: 'c1',
            text: 'It\'s fine, they are a massive tech company, they never go down.',
            consequenceText: 'Naive! DORA requires active management of ICT concentration risk.',
            scoreChange: -15,
            nextSceneId: 's4_subcontracting'
          },
          {
            id: 'c2',
            text: 'Yes, this is severe concentration risk. We need a multi-cloud strategy or robust failovers.',
            consequenceText: 'Excellent risk identification. You start drafting a diversification plan.',
            scoreChange: 15,
            nextSceneId: 's4_subcontracting'
          }
        ]
      },
      {
        id: 's4_subcontracting',
        characterEmoji: '🔗',
        characterName: 'Vendor Account Manager',
        dialogue: 'Just a heads up, we are subcontracting some of your data processing to a smaller company in another region to save costs.',
        narration: 'Nth-party risk: the risks introduced by your vendor\'s vendors.',
        backgroundClass: 'bg-blue-100',
        takeaway: 'Contracts must specify conditions under which subcontracting of critical functions is permitted.',
        hint: 'Can your vendor just outsource your critical data without your permission?',
        choices: [
          {
            id: 'c1',
            text: 'Our contract must grant us the right to review and approve any subcontracting of critical functions.',
            consequenceText: 'Correct. You maintain control over your data chain.',
            scoreChange: 15,
            nextSceneId: 's4_ctpp'
          },
          {
            id: 'c2',
            text: 'Okay, whatever saves you money.',
            consequenceText: 'Careless! You just lost visibility into who handles your critical data.',
            scoreChange: -15,
            nextSceneId: 's4_ctpp'
          }
        ]
      },
      {
        id: 's4_ctpp',
        characterEmoji: '🏛️',
        characterName: 'ESA Lead Overseer',
        dialogue: 'Attention EuropaBank! We have designated your cloud provider as a Critical ICT Third-Party Provider (CTPP). We will now be directly overseeing them.',
        narration: 'The European Supervisory Authorities are flexing their DORA powers.',
        backgroundClass: 'bg-purple-100',
        deepDiveId: 'dd_third_party',
        takeaway: 'Even with ESA oversight of Critical ICT Third-Party Providers (CTPPs), the financial entity remains fully responsible for its risk management.',
        hint: 'Even if a regulator watches your vendor, whose data and business is ultimately at risk?',
        choices: [
          {
            id: 'c1',
            text: 'Great! That means we no longer have to monitor them ourselves, the ESA will do it.',
            consequenceText: 'DANGEROUS ASSUMPTION! Even with ESA oversight of CTPPs, the financial entity remains fully responsible for its own risk management.',
            scoreChange: -20,
            nextSceneId: 's4_inspection_rights'
          },
          {
            id: 'c2',
            text: 'Understood. We will cooperate with your oversight but will maintain our own strict monitoring of their SLAs as required.',
            consequenceText: 'Perfectly balanced. You understand that accountability always stays with the bank.',
            scoreChange: 20,
            nextSceneId: 's4_inspection_rights'
          }
        ]
      },
      {
        id: 's4_inspection_rights',
        characterEmoji: '🔍',
        characterName: 'Internal Auditor',
        dialogue: 'We want to exercise our audit rights and inspect the CTPP\'s data center next week.',
        narration: 'Having audit rights on paper is one thing; using them is another.',
        backgroundClass: 'bg-green-100',
        takeaway: 'Audit rights should be exercised proportionately and based on risk.',
        hint: 'Can you just show up at a massive cloud provider\'s data center unannounced every week?',
        choices: [
          {
            id: 'c1',
            text: 'Yes, show up unannounced. We have the right!',
            consequenceText: 'Unrealistic. Complex providers often require pooled audits or reliance on third-party certifications (like SOC2) for physical data centers.',
            scoreChange: -10,
            nextSceneId: 's4_exit_strategy'
          },
          {
            id: 'c2',
            text: 'Let\'s review their latest independent audit reports (e.g., SOC2) first. Direct audits should be coordinated and proportionate to the risk.',
            consequenceText: 'Pragmatic and compliant approach.',
            scoreChange: 15,
            nextSceneId: 's4_exit_strategy'
          }
        ]
      },
      {
        id: 's4_exit_strategy',
        characterEmoji: '🚪',
        characterName: 'Chief Operating Officer',
        dialogue: 'We need to document the "Exit Strategy" for our core banking vendor. How detailed does it need to be?',
        narration: 'Breaking up is hard to do, especially with core systems.',
        backgroundClass: 'bg-blue-200',
        takeaway: 'Exit strategies must be comprehensive, documented, and tested where possible, ensuring no disruption of service during transition.',
        hint: 'If the vendor goes bankrupt tomorrow, how will the bank function?',
        choices: [
          {
            id: 'c1',
            text: 'Just write "We will migrate to Vendor B". That\'s enough.',
            consequenceText: 'Insufficient. DORA requires detailed transition plans, data retrieval procedures, and timelines.',
            scoreChange: -15,
            nextSceneId: 's4_termination'
          },
          {
            id: 'c2',
            text: 'It must include detailed transition plans, data retrieval procedures, resource requirements, and timelines without service disruption.',
            consequenceText: 'Thorough planning. You are prepared for the worst.',
            scoreChange: 15,
            nextSceneId: 's4_termination'
          }
        ]
      },
      {
        id: 's4_termination',
        characterEmoji: '✂️',
        characterName: 'Legal Counsel',
        dialogue: 'A minor vendor refused to comply with our DORA-mandated security clauses. Do we really have to terminate the contract?',
        narration: 'Enforcing the rules sometimes means walking away.',
        backgroundClass: 'bg-red-200',
        takeaway: 'Financial entities must have the right to terminate contracts if the provider breaches DORA requirements.',
        hint: 'Can you stay compliant if your vendors refuse to be?',
        choices: [
          {
            id: 'c1',
            text: 'Yes, DORA mandates we have the right to terminate, and we should exercise it if they refuse compliance on critical security matters.',
            consequenceText: 'Tough but correct. You enforce the DORA standards.',
            scoreChange: 15,
            nextSceneId: 'NEXT_CHAPTER'
          },
          {
            id: 'c2',
            text: 'No, let it slide. They are just a minor vendor.',
            consequenceText: 'Weak enforcement sets a bad precedent. DORA requires strict third-party management.',
            scoreChange: -15,
            nextSceneId: 'NEXT_CHAPTER'
          }
        ]
      }
    ],
    knowledgeCheck: {
      question: 'What MUST be included in a contract with an ICT third-party service provider under DORA?',
      options: ['A guarantee that the software will never have bugs', 'Full access, inspection, and audit rights for the financial entity', 'A clause allowing the vendor to sell the entity\'s data', 'A promise of indefinite free support'],
      correctOptionIndex: 1,
      explanation: 'DORA demands transparency and oversight. Contracts must explicitly grant the financial entity and competent authorities full access and audit rights.'
    }
  },
  {
    id: 'ch5',
    title: 'Chapter 5: The Information Alliance',
    description: 'Your threat intelligence team discovers a novel phishing campaign targeting EU banks. What is your next move?',
    scenes: [
      {
        id: 's5_intro',
        characterEmoji: '🕵️',
        characterName: 'Threat Intel Lead',
        dialogue: 'Boss, we isolated the malware signature. It is highly sophisticated. Should we warn our competitors?',
        narration: 'In the past, banks kept quiet about threats. DORA changes the paradigm.',
        backgroundClass: 'bg-green-100',
        deepDiveId: 'dd_info_sharing',
        takeaway: 'DORA encourages establishing trusted intelligence sharing communities to elevate sector-wide operational resilience.',
        hint: 'DORA promotes a collaborative defense strategy against cyber threats.',
        choices: [
          {
            id: 'c1',
            text: 'Keep it a secret. It gives us a competitive advantage if they get hit and we don\'t.',
            consequenceText: 'Missed opportunity! DORA strongly encourages establishing trusted intelligence sharing communities.',
            scoreChange: -15,
            nextSceneId: 's5_validation'
          },
          {
            id: 'c2',
            text: 'Yes, share the Indicators of Compromise (IoCs) within our trusted financial sector sharing community.',
            consequenceText: 'A true leader! You elevate the operational resilience of the entire European financial sector.',
            scoreChange: 25,
            nextSceneId: 's5_validation'
          }
        ]
      },
      {
        id: 's5_validation',
        characterEmoji: '🔬',
        characterName: 'Security Analyst',
        dialogue: 'Before we share this threat intel, should we verify it\'s actually a real threat and not a false positive?',
        narration: 'Sharing bad intel causes panic and wastes resources.',
        backgroundClass: 'bg-blue-100',
        takeaway: 'Information shared must be actionable and validated to be useful to the community.',
        hint: 'Quality over quantity in threat intelligence.',
        choices: [
          {
            id: 'c1',
            text: 'Share it instantly without checking. Speed is everything!',
            consequenceText: 'You shared a false positive, causing panic at other banks. Validate first!',
            scoreChange: -10,
            nextSceneId: 's5_gdpr'
          },
          {
            id: 'c2',
            text: 'Validate the intel first to ensure it is accurate and actionable before sharing.',
            consequenceText: 'Professional approach. You provide high-quality intel.',
            scoreChange: 15,
            nextSceneId: 's5_gdpr'
          }
        ]
      },
      {
        id: 's5_gdpr',
        characterEmoji: '⚖️',
        characterName: 'Data Protection Officer',
        dialogue: 'Wait! Before we share this validated intel, it contains some personal IP addresses of suspected attackers. What about GDPR?',
        narration: 'Information sharing under DORA must not violate other regulations.',
        backgroundClass: 'bg-yellow-200',
        deepDiveId: 'dd_info_sharing',
        takeaway: 'Information sharing must strictly comply with the protection of personal data (GDPR) and business confidentiality.',
        hint: 'Cybersecurity regulations and data privacy regulations are complementary, not mutually exclusive.',
        choices: [
          {
            id: 'c1',
            text: 'DORA overrides GDPR for cybersecurity. Send it all out immediately.',
            consequenceText: 'LAW BREAKING! DORA info sharing must strictly comply with the protection of personal data (GDPR).',
            scoreChange: -25,
            nextSceneId: 's5_competition_law'
          },
          {
            id: 'c2',
            text: 'Anonymize or scrub the personal data first. The sharing must comply strictly with GDPR.',
            consequenceText: 'Excellent legal awareness. You share the intel safely and legally.',
            scoreChange: 20,
            nextSceneId: 's5_competition_law'
          }
        ]
      },
      {
        id: 's5_competition_law',
        characterEmoji: '👔',
        characterName: 'Legal Counsel',
        dialogue: 'We are sharing this intel with our direct banking competitors. Could this be seen as collusion or anti-competitive behavior?',
        narration: 'Sharing information with competitors is a legal minefield.',
        backgroundClass: 'bg-gray-100',
        takeaway: 'Information sharing arrangements must be conducted in compliance with guidelines from competition authorities.',
        hint: 'Are you sharing pricing strategies or cyber threats?',
        choices: [
          {
            id: 'c1',
            text: 'Ensure the sharing agreement explicitly restricts information to cyber threats, avoiding any commercial or pricing data.',
            consequenceText: 'Correct. You navigate competition law safely.',
            scoreChange: 15,
            nextSceneId: 's5_sharing_platform'
          },
          {
            id: 'c2',
            text: 'It\'s fine, let\'s just share everything, including our IT budgets and vendor pricing.',
            consequenceText: 'ILLEGAL CARTEL BEHAVIOR! Stick strictly to cyber threat intel.',
            scoreChange: -25,
            nextSceneId: 's5_sharing_platform'
          }
        ]
      },
      {
        id: 's5_sharing_platform',
        characterEmoji: '🌐',
        characterName: 'Network Architect',
        dialogue: 'How should we physically send this intel to the other banks? Just email it to their CEOs?',
        narration: 'Secure transmission is essential.',
        backgroundClass: 'bg-blue-200',
        takeaway: 'Information sharing should occur within trusted communities using secure, dedicated platforms (like MISP).',
        hint: 'Is regular email secure enough for sensitive threat intel?',
        choices: [
          {
            id: 'c1',
            text: 'Use our established, secure Information Sharing and Analysis Center (ISAC) platform.',
            consequenceText: 'Perfect. You use the proper secure channels.',
            scoreChange: 15,
            nextSceneId: 's5_receiving_intel'
          },
          {
            id: 'c2',
            text: 'Just post it on Twitter/X to warn everyone quickly.',
            consequenceText: 'Reckless! You just tipped off the attackers that you detected them.',
            scoreChange: -20,
            nextSceneId: 's5_receiving_intel'
          }
        ]
      },
      {
        id: 's5_receiving_intel',
        characterEmoji: '📥',
        characterName: 'SOC Analyst',
        dialogue: 'We just received an alert from the sharing community about a new ransomware strain hitting Italian banks. What do we do?',
        narration: 'Sharing is a two-way street.',
        backgroundClass: 'bg-orange-100',
        takeaway: 'Entities must have procedures to receive, ingest, and act upon shared threat intelligence.',
        hint: 'Intel is useless if you don\'t use it to defend yourself.',
        choices: [
          {
            id: 'c1',
            text: 'Immediately ingest the Indicators of Compromise (IoCs) into our firewalls and endpoint protection to block it preemptively.',
            consequenceText: 'Proactive defense! You stop the attack before it hits you.',
            scoreChange: 20,
            nextSceneId: 's5_automation'
          },
          {
            id: 'c2',
            text: 'File the report away. We are in Germany, not Italy, so it\'s not our problem.',
            consequenceText: 'Short-sighted! Cyber threats cross borders instantly.',
            scoreChange: -15,
            nextSceneId: 's5_automation'
          }
        ]
      },
      {
        id: 's5_automation',
        characterEmoji: '🤖',
        characterName: 'Security Engineer',
        dialogue: 'Manually adding these IoCs from the sharing community is taking hours. Can we automate this?',
        narration: 'Speed is critical in cyber defense.',
        backgroundClass: 'bg-purple-100',
        takeaway: 'Automating the ingestion of threat intelligence improves response times and operational resilience.',
        hint: 'Should humans do a machine\'s job during a cyber attack?',
        choices: [
          {
            id: 'c1',
            text: 'Yes, integrate the ISAC threat feed directly into our SIEM/SOAR platforms for automated blocking.',
            consequenceText: 'Modern security architecture applied correctly.',
            scoreChange: 15,
            nextSceneId: 's5_board_update'
          },
          {
            id: 'c2',
            text: 'No, manual entry is safer so we can double check every IP address.',
            consequenceText: 'Too slow! By the time you manually enter it, the attack has already happened.',
            scoreChange: -10,
            nextSceneId: 's5_board_update'
          }
        ]
      },
      {
        id: 's5_board_update',
        characterEmoji: '📈',
        characterName: 'Alex (You)',
        dialogue: 'It\'s the end of the year. Do I need to tell the Board about our information sharing activities?',
        narration: 'Closing the governance loop.',
        backgroundClass: 'bg-green-200',
        deepDiveId: 'dd_governance',
        takeaway: 'The Management Body must be kept informed of the entity\'s participation in information sharing arrangements.',
        hint: 'Does the board need to know about strategic resilience initiatives?',
        choices: [
          {
            id: 'c1',
            text: 'Yes, include a summary of the intel shared and received in the annual ICT risk report to the Board.',
            consequenceText: 'Excellent governance. The Board is fully informed. You have successfully implemented DORA!',
            scoreChange: 20,
            nextSceneId: 'VICTORY'
          },
          {
            id: 'c2',
            text: 'No, information sharing is a technical detail. The Board doesn\'t need to know.',
            consequenceText: 'Incorrect. The Board must oversee all major elements of the ICT risk framework.',
            scoreChange: -15,
            nextSceneId: 'VICTORY'
          }
        ]
      }
    ],
    knowledgeCheck: {
      question: 'When engaging in information sharing arrangements under DORA, what other major regulation must be strictly respected?',
      options: ['The Payment Services Directive (PSD2)', 'The General Data Protection Regulation (GDPR)', 'The Markets in Financial Instruments Directive (MiFID II)', 'The Digital Services Act (DSA)'],
      correctOptionIndex: 1,
      explanation: 'Information sharing to enhance resilience must always be balanced with the strict protection of personal data as required by GDPR.'
    }
  }
];
