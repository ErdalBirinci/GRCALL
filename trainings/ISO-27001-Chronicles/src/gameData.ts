import { Scene } from './types';

export const initialStats = {
  security: 10,
  budget: 100,
  morale: 80,
};

export const gameScenes: Record<string, Scene> = {
  // START
  'start': {
    id: 'start',
    type: 'title',
    text: 'ISO 27001: Master Class Simulation',
    nextSceneId: 'ch1_intro',
    background: 'bg-yellow-400',
  },
  
  // CHAPTER 1
  'ch1_intro': {
    id: 'ch1_intro',
    type: 'dialogue',
    character: 'Narrator',
    text: 'Chapter 1: The Foundation. You are Alex, the new CISO at CorpNet. The Board demands ISO 27001 certification. You must establish the Context (Clause 4) and Leadership (Clause 5).',
    nextSceneId: 'ch1_context',
    background: 'bg-blue-400',
  },
  'ch1_context': {
    id: 'ch1_context',
    type: 'decision',
    character: 'Boss',
    text: 'Alex, what does "Context of the Organization" (Clause 4.1) actually mean? Should we just list our IT assets?',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Clause 4.1: Context',
      content: 'The organization must determine external and internal issues that are relevant to its purpose and that affect its ability to achieve the intended outcomes of its ISMS. (e.g., PESTLE analysis, corporate culture, legal environment).',
    },
    choices: [
      {
        id: 'c_1_1',
        text: 'Analyze external and internal issues affecting the ISMS purpose and outcomes.',
        nextSceneId: 'ch1_parties',
        statChange: { security: +5, budget: 0, morale: 0 },
        feedback: 'Correct! You cannot secure an organization without understanding its internal and external business drivers.',
        isoRef: 'Clause 4.1',
      },
      {
        id: 'c_1_2',
        text: 'Compile a comprehensive register of all IT assets and their associated vulnerabilities.',
        nextSceneId: 'ch1_parties',
        statChange: { security: -10, budget: 0, morale: 0 },
        feedback: 'Incorrect. Assets are part of the scope/inventory, but Context is about high-level business issues and strategy.',
        isoRef: 'Clause 4.1',
      },
      {
        id: 'c_1_3',
        text: 'Conduct a technical vulnerability scan across the entire corporate network infrastructure.',
        nextSceneId: 'ch1_parties',
        statChange: { security: -10, budget: -5, morale: 0 },
        feedback: 'Incorrect. Vulnerability scanning is a technical control, not an assessment of organizational context.',
        isoRef: 'Clause 4.1',
      },
      {
        id: 'c_1_4',
        text: 'List all employee roles and their physical access permissions to secure areas.',
        nextSceneId: 'ch1_parties',
        statChange: { security: -5, budget: 0, morale: 0 },
        feedback: 'Incorrect. This is part of access control (Annex A.8.3), not the context of the organization.',
        isoRef: 'Clause 4.1',
      }
    ]
  },
  'ch1_parties': {
    id: 'ch1_parties',
    type: 'decision',
    character: 'Alex',
    text: 'Next is Clause 4.2: Understanding the needs and expectations of interested parties. Who should we include?',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Clause 4.2: Interested Parties',
      content: 'Identify interested parties relevant to the ISMS and their requirements. This includes legal/regulatory bodies, customers, employees, and suppliers.',
    },
    choices: [
      {
        id: 'c_2_1',
        text: 'Identify relevant internal and external parties and document their specific security requirements.',
        nextSceneId: 'ch1_scope',
        statChange: { security: +5, budget: 0, morale: 0 },
        feedback: 'Excellent! Documenting these needs ensures the ISMS is designed to meet them.',
        isoRef: 'Clause 4.2',
      },
      {
        id: 'c_2_2',
        text: 'Focus exclusively on top management and the IT department to streamline ISMS governance.',
        nextSceneId: 'ch1_scope',
        statChange: { security: -10, budget: 0, morale: 0 },
        feedback: 'Missing key parties! You must include customers, regulators, and partners who have security expectations.',
        isoRef: 'Clause 4.2',
      },
      {
        id: 'c_2_3',
        text: 'Identify all third-party vendors and ensure they have signed standard non-disclosure agreements.',
        nextSceneId: 'ch1_scope',
        statChange: { security: -5, budget: 0, morale: 0 },
        feedback: 'Incomplete. While vendors are important, you missed regulators, employees, and customers.',
        isoRef: 'Clause 4.2',
      },
      {
        id: 'c_2_4',
        text: 'Restrict the scope to external regulatory bodies to ensure strict legal compliance only.',
        nextSceneId: 'ch1_scope',
        statChange: { security: -10, budget: 0, morale: -5 },
        feedback: 'Too narrow. Business needs and internal stakeholders are just as critical as regulatory bodies.',
        isoRef: 'Clause 4.2',
      }
    ]
  },
  'ch1_scope': {
    id: 'ch1_scope',
    type: 'decision',
    character: 'Boss',
    text: 'Okay, let us define the Scope (Clause 4.3). Let\'s just say "The whole company" and be done with it.',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Clause 4.3: Scope',
      content: 'Scope must be defined considering internal/external issues (4.1), interested parties (4.2), and interfaces/dependencies. It must be available as documented information.',
    },
    choices: [
      {
        id: 'c_3_1',
        text: 'Define boundaries considering context and interested parties, maintaining it as documented information.',
        nextSceneId: 'ch1_policy',
        statChange: { security: +5, budget: 0, morale: 0 },
        feedback: 'Correct! A poorly defined scope makes certification impossible and leaves gaps in security.',
        isoRef: 'Clause 4.3',
      },
      {
        id: 'c_3_2',
        text: 'Define the scope as "the entire organization" to ensure no systems are left without protection.',
        nextSceneId: 'ch1_policy',
        statChange: { security: -10, budget: 0, morale: 0 },
        feedback: 'Wrong. The scope MUST be retained as documented information and clearly define specific boundaries and interfaces.',
        isoRef: 'Clause 4.3',
      },
      {
        id: 'c_3_3',
        text: 'Exclude all third-party cloud services since they manage their own physical and logical security.',
        nextSceneId: 'ch1_policy',
        statChange: { security: -15, budget: 0, morale: 0 },
        feedback: 'Dangerous! You cannot completely exclude dependencies. You must manage third-party risks within your ISMS.',
        isoRef: 'Clause 4.3',
      },
      {
        id: 'c_3_4',
        text: 'Define the scope based solely on the IT department\'s budget constraints and available personnel.',
        nextSceneId: 'ch1_policy',
        statChange: { security: -10, budget: 0, morale: 0 },
        feedback: 'Incorrect. Scope must be based on business context and risks, not just current IT limitations.',
        isoRef: 'Clause 4.3',
      }
    ]
  },
  'ch1_policy': {
    id: 'ch1_policy',
    type: 'document-review',
    character: 'Alex',
    text: 'Time for Clause 5.2: The Information Security Policy. Review the draft from the CEO: "We will keep data safe." What is missing?',
    background: 'bg-purple-400',
    isoKnowledge: {
      title: 'Clause 5.2: Policy',
      content: 'The policy must be appropriate to the purpose of the org, include objectives (or a framework to set them), and include commitments to satisfy applicable requirements and to continual improvement.',
    },
    choices: [
      {
        id: 'c_4_1',
        text: 'Include objectives framework, commitment to satisfy requirements, and continual improvement.',
        nextSceneId: 'ch1_roles',
        statChange: { security: +10, budget: 0, morale: 0 },
        feedback: 'Spot on! Clause 5.2 explicitly requires these elements. It must also be formally communicated.',
        isoRef: 'Clause 5.2',
      },
      {
        id: 'c_4_2',
        text: 'Detail specific firewall configurations, encryption standards, and password complexity rules.',
        nextSceneId: 'ch1_roles',
        statChange: { security: -5, budget: 0, morale: 0 },
        feedback: 'Incorrect. High-level policy should not contain technical details, which belong in standards or procedures.',
        isoRef: 'Clause 5.2',
      },
      {
        id: 'c_4_3',
        text: 'Assign specific daily operational tasks to all IT staff and outline the disciplinary procedures.',
        nextSceneId: 'ch1_roles',
        statChange: { security: -5, budget: 0, morale: -5 },
        feedback: 'Incorrect. Operational tasks belong in procedures, and disciplinary actions in HR policies, not the overarching InfoSec policy.',
        isoRef: 'Clause 5.2',
      },
      {
        id: 'c_4_4',
        text: 'Provide a comprehensive list of all identified information security risks and their treatments.',
        nextSceneId: 'ch1_roles',
        statChange: { security: -5, budget: 0, morale: 0 },
        feedback: 'Incorrect. Risk registers and SoA handle risks and treatments. The policy is a high-level directional document.',
        isoRef: 'Clause 5.2',
      }
    ]
  },
  'ch1_roles': {
    id: 'ch1_roles',
    type: 'decision',
    character: 'Boss',
    text: 'For Clause 5.3 (Organizational roles, responsibilities and authorities), I am assigning ALL security responsibilities to you, Alex. Good luck!',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Clause 5.3: Roles',
      content: 'Top management must ensure responsibilities and authorities for relevant roles are assigned and communicated. Information security is everyone\'s responsibility, not just the CISO.',
    },
    choices: [
      {
        id: 'c_5_1',
        text: 'Top management must ensure roles are assigned, communicated, and understood across the organization.',
        nextSceneId: 'ch2_intro',
        statChange: { security: +10, budget: 0, morale: +5 },
        feedback: 'Correct! Security cannot be siloed. Top management must allocate roles across the organization.',
        isoRef: 'Clause 5.3',
      },
      {
        id: 'c_5_2',
        text: 'The CISO must personally assume all responsibilities for data protection and risk management.',
        nextSceneId: 'ch2_intro',
        statChange: { security: -15, budget: 0, morale: -20 },
        feedback: 'A recipe for burnout and failure. One person cannot own all data and processes.',
        isoRef: 'Clause 5.3',
      },
      {
        id: 'c_5_3',
        text: 'Roles should only be assigned within the IT department to centralize information security control.',
        nextSceneId: 'ch2_intro',
        statChange: { security: -10, budget: 0, morale: -10 },
        feedback: 'Incorrect. Information security is a business issue, not just an IT issue. Business owners must also hold roles.',
        isoRef: 'Clause 5.3',
      },
      {
        id: 'c_5_4',
        text: 'External consultants must be hired to take full responsibility for all ISMS operational roles.',
        nextSceneId: 'ch2_intro',
        statChange: { security: -5, budget: -20, morale: -5 },
        feedback: 'Incorrect. While consultants can advise, management cannot outsource accountability for information security.',
        isoRef: 'Clause 5.3',
      }
    ]
  },

  // CHAPTER 2
  'ch2_intro': {
    id: 'ch2_intro',
    type: 'dialogue',
    character: 'Narrator',
    text: 'Chapter 2: Planning. You must address risks and opportunities (Clause 6.1) and set objectives (Clause 6.2).',
    nextSceneId: 'ch2_risk_criteria',
    background: 'bg-blue-500',
  },
  'ch2_risk_criteria': {
    id: 'ch2_risk_criteria',
    type: 'decision',
    character: 'Alex',
    text: 'Before identifying risks, Clause 6.1.2 requires us to establish risk criteria. What does this involve?',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Clause 6.1.2: Risk Assessment Criteria',
      content: 'You must establish risk acceptance criteria and criteria for performing assessments. The process must produce consistent, valid, and comparable results.',
    },
    choices: [
      {
        id: 'c_6_1',
        text: 'Establish risk acceptance criteria and criteria for performing consistent, valid risk assessments.',
        nextSceneId: 'ch2_risk_id',
        statChange: { security: +10, budget: 0, morale: 0 },
        feedback: 'Correct! Establishing clear criteria ensures everyone assesses risk the same way.',
        isoRef: 'Clause 6.1.2',
      },
      {
        id: 'c_6_2',
        text: 'Purchase an automated risk management tool and strictly follow its default scoring algorithms.',
        nextSceneId: 'ch2_risk_id',
        statChange: { security: -10, budget: -10, morale: 0 },
        feedback: 'Incorrect. The organization must define its OWN criteria based on its context, not just rely on a tool.',
        isoRef: 'Clause 6.1.2',
      },
      {
        id: 'c_6_3',
        text: 'Adopt a zero-tolerance policy where all identified risks must be completely eliminated.',
        nextSceneId: 'ch2_risk_id',
        statChange: { security: -5, budget: -20, morale: -10 },
        feedback: 'Impractical. Completely eliminating all risks is impossible and not required. You must define what is acceptable.',
        isoRef: 'Clause 6.1.2',
      },
      {
        id: 'c_6_4',
        text: 'Delegate the creation of risk criteria exclusively to external auditors to ensure objectivity.',
        nextSceneId: 'ch2_risk_id',
        statChange: { security: -10, budget: -5, morale: 0 },
        feedback: 'Incorrect. Management must define and own risk criteria; auditors can only assess against them.',
        isoRef: 'Clause 6.1.2',
      }
    ]
  },
  'ch2_risk_id': {
    id: 'ch2_risk_id',
    type: 'decision',
    character: 'Alex',
    text: 'Now we identify risks. The standard says we must identify risks associated with the loss of what?',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Clause 6.1.2 (c): Risk Identification',
      content: 'Identify risks associated with the loss of confidentiality, integrity, and availability for information within the scope. Also, identify risk owners.',
    },
    choices: [
      {
        id: 'c_7_1',
        text: 'Identify risks associated with the loss of confidentiality, integrity, and availability of information.',
        nextSceneId: 'ch2_risk_treatment',
        statChange: { security: +10, budget: 0, morale: 0 },
        feedback: 'Perfect! The CIA triad is the core of information security risk assessment.',
        isoRef: 'Clause 6.1.2',
      },
      {
        id: 'c_7_2',
        text: 'Identify risks solely related to direct financial losses and potential reputational damage.',
        nextSceneId: 'ch2_risk_treatment',
        statChange: { security: -5, budget: 0, morale: 0 },
        feedback: 'Incomplete. While those are impacts, you must assess risks to Confidentiality, Integrity, and Availability (CIA).',
        isoRef: 'Clause 6.1.2',
      },
      {
        id: 'c_7_3',
        text: 'Focus only on external cyber threats such as malware, ransomware, and nation-state attackers.',
        nextSceneId: 'ch2_risk_treatment',
        statChange: { security: -10, budget: 0, morale: 0 },
        feedback: 'Too narrow. Internal threats, accidental errors, and physical threats must also be identified.',
        isoRef: 'Clause 6.1.2',
      },
      {
        id: 'c_7_4',
        text: 'Identify risks exclusively related to physical security breaches and natural environmental disasters.',
        nextSceneId: 'ch2_risk_treatment',
        statChange: { security: -10, budget: 0, morale: 0 },
        feedback: 'Incomplete. You must look at logical, organizational, and physical risks across the CIA triad.',
        isoRef: 'Clause 6.1.2',
      }
    ]
  },
  'ch2_risk_treatment': {
    id: 'ch2_risk_treatment',
    type: 'decision',
    character: 'Boss',
    text: 'We found a major risk: Our legacy database is vulnerable, but upgrading costs $50k. How do we treat this (Clause 6.1.3)?',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Clause 6.1.3: Risk Treatment',
      content: 'Select risk treatment options (mitigate, accept, transfer, avoid), determine controls, compare with Annex A, produce SoA, and get risk owner approval.',
    },
    choices: [
      {
        id: 'c_8_1',
        text: 'Formulate a treatment plan, select controls, produce SoA, and obtain risk owner approval.',
        nextSceneId: 'ch2_soa',
        statChange: { security: +10, budget: -5, morale: 0 },
        feedback: 'Correct! The Risk Owner must formally approve the risk treatment plan and accept residual risks.',
        isoRef: 'Clause 6.1.3',
      },
      {
        id: 'c_8_2',
        text: 'Immediately implement all possible technical controls regardless of cost to eliminate the risk.',
        nextSceneId: 'ch2_soa',
        statChange: { security: -5, budget: -30, morale: -10 },
        feedback: 'Unrealistic. Security controls must be proportionate to the risk. Spending unlimited money is poor management.',
        isoRef: 'Clause 6.1.3',
      },
      {
        id: 'c_8_3',
        text: 'Accept all risks implicitly if the mitigation cost exceeds the IT department\'s annual budget.',
        nextSceneId: 'ch2_soa',
        statChange: { security: -15, budget: 0, morale: 0 },
        feedback: 'Wrong. Acceptance must be explicit and formally approved by the designated risk owner, not implied by budget constraints.',
        isoRef: 'Clause 6.1.3',
      },
      {
        id: 'c_8_4',
        text: 'Transfer all identified risks to a third-party insurance provider without implementing controls.',
        nextSceneId: 'ch2_soa',
        statChange: { security: -20, budget: -10, morale: 0 },
        feedback: 'Incorrect. Insurance covers financial loss, but you still suffer the data breach. You must also implement controls.',
        isoRef: 'Clause 6.1.3',
      }
    ]
  },
  'ch2_soa': {
    id: 'ch2_soa',
    type: 'document-review',
    character: 'Auditor',
    text: 'During an audit, I will ask for your Statement of Applicability (SoA). What must it contain?',
    background: 'bg-purple-400',
    isoKnowledge: {
      title: 'Clause 6.1.3 (d): Statement of Applicability',
      content: 'The SoA must contain: The necessary controls, justification for inclusion, whether they are implemented, and justification for excluding any Annex A controls.',
    },
    choices: [
      {
        id: 'c_9_1',
        text: 'Necessary controls, inclusion justifications, implementation status, and exclusions justifications.',
        nextSceneId: 'ch2_objectives',
        statChange: { security: +10, budget: 0, morale: 0 },
        feedback: 'Exactly. The SoA is the most critical document bridging your risk assessment and your actual security controls.',
        isoRef: 'Clause 6.1.3(d)',
      },
      {
        id: 'c_9_2',
        text: 'A detailed inventory of all hardware, software, and physical assets within the ISMS scope.',
        nextSceneId: 'ch2_objectives',
        statChange: { security: -10, budget: 0, morale: 0 },
        feedback: 'Incorrect. That is an asset inventory (Annex A.5.9). The SoA is a comprehensive map of ISO 27001 Annex A compliance.',
        isoRef: 'Clause 6.1.3(d)',
      },
      {
        id: 'c_9_3',
        text: 'A comprehensive list of all employee security training completion records and test scores.',
        nextSceneId: 'ch2_objectives',
        statChange: { security: -5, budget: 0, morale: 0 },
        feedback: 'Incorrect. That relates to Competence and Awareness (Clauses 7.2 & 7.3), not the Statement of Applicability.',
        isoRef: 'Clause 6.1.3(d)',
      },
      {
        id: 'c_9_4',
        text: 'The complete technical configuration details for firewalls, routers, and intrusion detection systems.',
        nextSceneId: 'ch2_objectives',
        statChange: { security: -10, budget: 0, morale: 0 },
        feedback: 'Incorrect. Technical configurations are operational documents. The SoA is a high-level mapping of controls.',
        isoRef: 'Clause 6.1.3(d)',
      }
    ]
  },
  'ch2_objectives': {
    id: 'ch2_objectives',
    type: 'decision',
    character: 'Alex',
    text: 'We need Information Security Objectives (Clause 6.2). The Boss suggests: "Make the company completely secure." Is this valid?',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Clause 6.2: Objectives',
      content: 'Objectives must be consistent with the policy, MEASURABLE (if practicable), monitored, communicated, and updated. They should be SMART.',
    },
    choices: [
      {
        id: 'c_10_1',
        text: 'Objectives must be measurable, consistent with the policy, monitored, and regularly updated.',
        nextSceneId: 'ch3_intro',
        statChange: { security: +10, budget: 0, morale: 0 },
        feedback: 'Correct! Objectives must be measurable so you can evaluate performance (Clause 9).',
        isoRef: 'Clause 6.2',
      },
      {
        id: 'c_10_2',
        text: 'Objectives should be broad and aspirational, such as "achieving absolute system security."',
        nextSceneId: 'ch3_intro',
        statChange: { security: -10, budget: 0, morale: -5 },
        feedback: 'Wrong. You cannot measure "completely secure," making it impossible to evaluate or audit.',
        isoRef: 'Clause 6.2',
      },
      {
        id: 'c_10_3',
        text: 'Objectives must only focus on technical metrics like "zero malware infections this year."',
        nextSceneId: 'ch3_intro',
        statChange: { security: -5, budget: 0, morale: 0 },
        feedback: 'Incomplete. Objectives should cover technical, organizational, and human elements of the ISMS, not just IT metrics.',
        isoRef: 'Clause 6.2',
      },
      {
        id: 'c_10_4',
        text: 'Objectives should be defined solely by the IT department without top management input.',
        nextSceneId: 'ch3_intro',
        statChange: { security: -10, budget: 0, morale: -5 },
        feedback: 'Incorrect. Objectives must align with the policy approved by top management, and they must be integrated into business processes.',
        isoRef: 'Clause 6.2',
      }
    ]
  },

  // CHAPTER 3
  'ch3_intro': {
    id: 'ch3_intro',
    type: 'dialogue',
    character: 'Narrator',
    text: 'Chapter 3: Support. Clause 7 ensures you have the resources, competence, awareness, communication, and documented information to run the ISMS.',
    nextSceneId: 'ch3_resources',
    background: 'bg-blue-500',
  },
  'ch3_resources': {
    id: 'ch3_resources',
    type: 'decision',
    character: 'Boss',
    text: 'Alex, you have no budget for training this year (Clause 7.1 & 7.2). Just tell people to be careful.',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Clause 7.1 (Resources) & 7.2 (Competence)',
      content: 'The organization must determine and provide resources needed for the ISMS. It must ensure persons are competent (education, training, experience) and retain documented evidence.',
    },
    choices: [
      {
        id: 'c_11_1',
        text: 'Provide necessary resources and ensure persons are competent based on education, training, or experience.',
        nextSceneId: 'ch3_awareness',
        statChange: { security: +5, budget: -10, morale: +5 },
        feedback: 'Correct. You pushed back to secure necessary resources and fulfill competence requirements.',
        isoRef: 'Clause 7.1 & 7.2',
      },
      {
        id: 'c_11_2',
        text: 'Rely entirely on free, open-source security tools and informal, peer-to-peer knowledge sharing.',
        nextSceneId: 'ch3_awareness',
        statChange: { security: -10, budget: +5, morale: -5 },
        feedback: 'Risky. While open-source is fine, informal peer sharing does not satisfy the requirement to retain documented evidence of competence.',
        isoRef: 'Clause 7.1 & 7.2',
      },
      {
        id: 'c_11_3',
        text: 'Assume that all employees with a technical background already possess the required competence.',
        nextSceneId: 'ch3_awareness',
        statChange: { security: -15, budget: 0, morale: -5 },
        feedback: 'Wrong. Technical skills do not equal information security competence. You must verify and document it.',
        isoRef: 'Clause 7.1 & 7.2',
      },
      {
        id: 'c_11_4',
        text: 'Outsource all security tasks to avoid the need for internal resources or competence management.',
        nextSceneId: 'ch3_awareness',
        statChange: { security: -10, budget: -15, morale: -10 },
        feedback: 'Incorrect. You still need internal competence to manage and evaluate the outsourced providers.',
        isoRef: 'Clause 7.1 & 7.2',
      }
    ]
  },
  'ch3_awareness': {
    id: 'ch3_awareness',
    type: 'decision',
    character: 'Employee',
    text: 'I did the security training (Clause 7.3). I know not to click phishing links. Do I need to know anything else?',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Clause 7.3: Awareness',
      content: 'Persons must be aware of the security policy, their contribution to ISMS effectiveness, AND the implications of not conforming to requirements.',
    },
    choices: [
      {
        id: 'c_12_1',
        text: 'Personnel must be aware of the policy, their contribution, and the implications of non-conformance.',
        nextSceneId: 'ch3_communication',
        statChange: { security: +10, budget: 0, morale: +5 },
        feedback: 'Spot on! Awareness is not just "how to spot a phish"; it is understanding the ISMS context and consequences.',
        isoRef: 'Clause 7.3',
      },
      {
        id: 'c_12_2',
        text: 'Personnel only need to know how to identify phishing emails and report suspicious activities.',
        nextSceneId: 'ch3_communication',
        statChange: { security: -10, budget: 0, morale: 0 },
        feedback: 'Incorrect. Awareness (7.3) explicitly requires understanding the policy and implications of non-conformance.',
        isoRef: 'Clause 7.3',
      },
      {
        id: 'c_12_3',
        text: 'Personnel must memorize the entire ISO 27001 standard and be able to quote all clauses.',
        nextSceneId: 'ch3_communication',
        statChange: { security: -5, budget: -5, morale: -15 },
        feedback: 'Overkill. Awareness is about practical contribution and policy understanding, not memorizing the standard.',
        isoRef: 'Clause 7.3',
      },
      {
        id: 'c_12_4',
        text: 'Awareness is only required for IT staff and top management who handle sensitive data.',
        nextSceneId: 'ch3_communication',
        statChange: { security: -15, budget: 0, morale: 0 },
        feedback: 'Dangerous! All persons doing work under the organization\'s control must have awareness training.',
        isoRef: 'Clause 7.3',
      }
    ]
  },
  'ch3_communication': {
    id: 'ch3_communication',
    type: 'decision',
    character: 'Alex',
    text: 'Clause 7.4 requires a Communication Plan. What elements MUST be included in this plan?',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Clause 7.4: Communication',
      content: 'The organization must determine internal and external communications relevant to the ISMS, including: on what to communicate, when, with whom, who communicates, and the processes by which communication is effected.',
    },
    choices: [
      {
        id: 'c_13_1',
        text: 'Determine what to communicate, when to communicate, with whom, who communicates, and the processes.',
        nextSceneId: 'ch3_doc_control',
        statChange: { security: +10, budget: 0, morale: 0 },
        feedback: 'Correct! This ensures orderly communication, especially crucial during an incident.',
        isoRef: 'Clause 7.4',
      },
      {
        id: 'c_13_2',
        text: 'Maintain a simple email distribution list for the IT department to share security updates.',
        nextSceneId: 'ch3_doc_control',
        statChange: { security: -5, budget: 0, morale: 0 },
        feedback: 'Incorrect. The standard mandates specific details (what, when, whom, who, how) for a compliant communication plan.',
        isoRef: 'Clause 7.4',
      },
      {
        id: 'c_13_3',
        text: 'Rely exclusively on an annual company-wide meeting to discuss information security issues.',
        nextSceneId: 'ch3_doc_control',
        statChange: { security: -10, budget: 0, morale: -5 },
        feedback: 'Insufficient. Communication needs to be timely and structured according to specific events, not just an annual meeting.',
        isoRef: 'Clause 7.4',
      },
      {
        id: 'c_13_4',
        text: 'Ensure all communications are handled exclusively by external public relations consultants.',
        nextSceneId: 'ch3_doc_control',
        statChange: { security: -5, budget: -10, morale: 0 },
        feedback: 'Incorrect. Internal communication is a major requirement. PR handles external media, not internal staff communication.',
        isoRef: 'Clause 7.4',
      }
    ]
  },
  'ch3_doc_control': {
    id: 'ch3_doc_control',
    type: 'decision',
    character: 'Employee',
    text: 'I printed the incident response plan and put it in my drawer so I have it. Is that okay (Clause 7.5)?',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Clause 7.5: Documented Information',
      content: 'Documented info must be controlled to ensure availability, suitability, and protection. You must control distribution, access, retrieval, versioning, preservation, and disposition.',
    },
    choices: [
      {
        id: 'c_14_1',
        text: 'Ensure documented information is controlled for availability, suitability, protection, and versioning.',
        nextSceneId: 'ch4_intro',
        statChange: { security: +10, budget: 0, morale: -5 },
        feedback: 'Correct! Version control (7.5.3.e) is vital so everyone follows the current procedure.',
        isoRef: 'Clause 7.5',
      },
      {
        id: 'c_14_2',
        text: 'Print physical copies of all procedures and distribute them directly to every employee\'s desk.',
        nextSceneId: 'ch4_intro',
        statChange: { security: -15, budget: -5, morale: 0 },
        feedback: 'Wrong. Uncontrolled copies violate document control principles, leading to chaos and outdated practices.',
        isoRef: 'Clause 7.5',
      },
      {
        id: 'c_14_3',
        text: 'Store all documents on a shared network drive with full read/write access for all personnel.',
        nextSceneId: 'ch4_intro',
        statChange: { security: -20, budget: 0, morale: 0 },
        feedback: 'Disastrous. Giving everyone write access violates document integrity and protection requirements (7.5.2).',
        isoRef: 'Clause 7.5',
      },
      {
        id: 'c_14_4',
        text: 'Allow each department to manage its own documents using whatever format they prefer.',
        nextSceneId: 'ch4_intro',
        statChange: { security: -10, budget: 0, morale: 0 },
        feedback: 'Incorrect. Documented information must follow standardized identification, format, and review processes (7.5.2).',
        isoRef: 'Clause 7.5',
      }
    ]
  },

  // CHAPTER 4
  'ch4_intro': {
    id: 'ch4_intro',
    type: 'dialogue',
    character: 'Narrator',
    text: 'Chapter 4: Operation & Organizational Controls. You must execute your plans (Clause 8.1) and implement Annex A Organizational and People controls.',
    nextSceneId: 'ch4_threat_intel',
    background: 'bg-blue-500',
  },
  'ch4_threat_intel': {
    id: 'ch4_threat_intel',
    type: 'decision',
    character: 'Alex',
    text: 'The new Annex A.5.7 requires Threat Intelligence. How do we implement this?',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Annex A.5.7: Threat Intelligence',
      content: 'Information relating to information security threats shall be collected and analyzed to produce threat intelligence. This helps in proactive defense.',
    },
    choices: [
      {
        id: 'c_15_1',
        text: 'Collect and analyze information relating to threats to produce actionable threat intelligence.',
        nextSceneId: 'ch4_classification',
        statChange: { security: +10, budget: -5, morale: 0 },
        feedback: 'Excellent! Threat intel must be collected AND analyzed to be useful for risk assessments.',
        isoRef: 'Annex A.5.7',
      },
      {
        id: 'c_15_2',
        text: 'Rely on employees occasionally reading mainstream tech news sites to stay informed on threats.',
        nextSceneId: 'ch4_classification',
        statChange: { security: -10, budget: 0, morale: 0 },
        feedback: 'Too informal. Threat intelligence requires structured collection, analysis, and production.',
        isoRef: 'Annex A.5.7',
      },
      {
        id: 'c_15_3',
        text: 'Purchase raw threat data feeds without any internal analysis or contextual application.',
        nextSceneId: 'ch4_classification',
        statChange: { security: -5, budget: -10, morale: 0 },
        feedback: 'Incomplete. Raw data is not intelligence. It must be analyzed for relevance to your organization.',
        isoRef: 'Annex A.5.7',
      },
      {
        id: 'c_15_4',
        text: 'Focus exclusively on analyzing internal application logs, ignoring external threat landscapes.',
        nextSceneId: 'ch4_classification',
        statChange: { security: -10, budget: 0, morale: 0 },
        feedback: 'Incorrect. Threat intelligence must look externally at attacker motives, methods, and trends.',
        isoRef: 'Annex A.5.7',
      }
    ]
  },
  'ch4_classification': {
    id: 'ch4_classification',
    type: 'decision',
    character: 'Employee',
    text: 'I am sending the Q3 Financial Report to a vendor. Should I label it something? (Annex A.5.12 & A.5.13)',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Annex A.5.12 (Classification) & A.5.13 (Labelling)',
      content: 'Information shall be classified based on confidentiality, integrity, availability needs. An appropriate set of procedures for labelling shall be developed and implemented.',
    },
    choices: [
      {
        id: 'c_16_1',
        text: 'Classify information based on needs and implement an appropriate set of procedures for labelling.',
        nextSceneId: 'ch4_remote',
        statChange: { security: +10, budget: 0, morale: 0 },
        feedback: 'Perfect! Classification and labelling tell handlers how to protect the data during transfer.',
        isoRef: 'Annex A.5.12 / A.5.13',
      },
      {
        id: 'c_16_2',
        text: 'Classify everything as "Top Secret" to ensure maximum protection across the organization.',
        nextSceneId: 'ch4_remote',
        statChange: { security: -5, budget: 0, morale: -10 },
        feedback: 'Overclassification leads to unworkable processes, causing employees to bypass security controls.',
        isoRef: 'Annex A.5.12',
      },
      {
        id: 'c_16_3',
        text: 'Avoid classification and labelling for trusted third-party vendors to streamline operations.',
        nextSceneId: 'ch4_remote',
        statChange: { security: -15, budget: 0, morale: +5 },
        feedback: 'Terrible! Data must be classified and labelled regardless of destination to enforce handling rules.',
        isoRef: 'Annex A.5.12',
      },
      {
        id: 'c_16_4',
        text: 'Rely solely on automated tools to classify data without any defined organizational policy.',
        nextSceneId: 'ch4_remote',
        statChange: { security: -10, budget: -10, morale: 0 },
        feedback: 'Incorrect. Tools enforce policy, they do not replace the need for an organizationally defined classification scheme.',
        isoRef: 'Annex A.5.12',
      }
    ]
  },
  'ch4_remote': {
    id: 'ch4_remote',
    type: 'decision',
    character: 'Employee',
    text: 'I am working from a coffee shop today on public Wi-Fi. What do I need to do? (Annex A.6.7)',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Annex A.6.7: Remote Working',
      content: 'Security measures shall be implemented when personnel are working remotely to protect information accessed, processed or stored outside the organization’s premises.',
    },
    choices: [
      {
        id: 'c_17_1',
        text: 'Implement security measures to protect information accessed, processed, or stored outside premises.',
        nextSceneId: 'ch4_disciplinary',
        statChange: { security: +10, budget: 0, morale: -5 },
        feedback: 'Correct! Remote working requires specific technical (VPN) and physical (privacy screens) controls.',
        isoRef: 'Annex A.6.7',
      },
      {
        id: 'c_17_2',
        text: 'Assume all cloud-based applications are inherently secure for remote work on public networks.',
        nextSceneId: 'ch4_disciplinary',
        statChange: { security: -15, budget: 0, morale: +5 },
        feedback: 'Wrong. Public networks expose you to Man-in-the-Middle attacks and shoulder surfing. Measures are mandatory.',
        isoRef: 'Annex A.6.7',
      },
      {
        id: 'c_17_3',
        text: 'Prohibit remote work entirely because it is impossible to secure off-site environments.',
        nextSceneId: 'ch4_disciplinary',
        statChange: { security: -5, budget: 0, morale: -20 },
        feedback: 'Draconian. ISO 27001 requires managing remote work risks, not necessarily banning it outright.',
        isoRef: 'Annex A.6.7',
      },
      {
        id: 'c_17_4',
        text: 'Only require security measures for executives, as regular employees do not access sensitive data.',
        nextSceneId: 'ch4_disciplinary',
        statChange: { security: -20, budget: 0, morale: 0 },
        feedback: 'False. All personnel working remotely must comply with remote working security measures.',
        isoRef: 'Annex A.6.7',
      }
    ]
  },
  'ch4_disciplinary': {
    id: 'ch4_disciplinary',
    type: 'decision',
    character: 'Boss',
    text: 'An employee intentionally leaked client data to a competitor. What do we do? (Annex A.6.4)',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Annex A.6.4: Disciplinary Process',
      content: 'A disciplinary process shall be formalized and communicated to take action against personnel who have committed an information security policy violation.',
    },
    choices: [
      {
        id: 'c_18_1',
        text: 'Formalize and communicate a disciplinary process for personnel who commit security policy violations.',
        nextSceneId: 'ch5_intro',
        statChange: { security: +10, budget: 0, morale: -10 },
        feedback: 'Correct. A formalized disciplinary process deters malicious behavior and ensures fair, legal handling of breaches.',
        isoRef: 'Annex A.6.4',
      },
      {
        id: 'c_18_2',
        text: 'Handle all violations informally to maintain high morale and avoid involving the HR department.',
        nextSceneId: 'ch5_intro',
        statChange: { security: -15, budget: 0, morale: +10 },
        feedback: 'Wrong. Informal actions bypass legal requirements and fail to provide a deterrent or audit trail.',
        isoRef: 'Annex A.6.4',
      },
      {
        id: 'c_18_3',
        text: 'Immediately terminate any employee involved in a security incident without formal investigation.',
        nextSceneId: 'ch5_intro',
        statChange: { security: -5, budget: -10, morale: -20 },
        feedback: 'Risky. Without a formal process and investigation, immediate termination can lead to legal liability.',
        isoRef: 'Annex A.6.4',
      },
      {
        id: 'c_18_4',
        text: 'Focus solely on technical remediation and ignore the human element of security violations.',
        nextSceneId: 'ch5_intro',
        statChange: { security: -20, budget: 0, morale: 0 },
        feedback: 'Incorrect. The standard explicitly requires a disciplinary process for human violations.',
        isoRef: 'Annex A.6.4',
      }
    ]
  },

  // CHAPTER 5
  'ch5_intro': {
    id: 'ch5_intro',
    type: 'dialogue',
    character: 'Narrator',
    text: 'Chapter 5: Physical and Technological Defenses. Let\'s inspect the environment.',
    nextSceneId: 'ch5_investigation',
    background: 'bg-blue-500',
  },
  'ch5_investigation': {
    id: 'ch5_investigation',
    type: 'investigation',
    character: 'Alex',
    text: 'Inspect the office for Physical & Tech Control violations.',
    background: 'bg-gray-200',
    isoKnowledge: {
      title: 'Annex A: Physical & Tech',
      content: 'A.7.7 Clear desk/screen. A.7.2 Physical entry. A.8.1 User endpoints. A.7.13 Equipment maintenance.',
    },
    investigationItems: [
      {
        id: 'inv_1',
        label: 'Unlocked Server Room',
        icon: 'UserX',
        isViolation: true,
        feedback: 'Violation! Annex A.7.2 (Physical entry). Secure areas must be protected by entry controls.',
        isoRef: 'Annex A.7.2',
      },
      {
        id: 'inv_2',
        label: 'Unattended Unlocked PC',
        icon: 'Monitor',
        isViolation: true,
        feedback: 'Violation! Annex A.7.7 (Clear screen). Screens must lock automatically.',
        isoRef: 'Annex A.7.7',
      },
      {
        id: 'inv_3',
        label: 'Fire Extinguisher Checked',
        icon: 'ClipboardCheck',
        isViolation: false,
        feedback: 'Good! Annex A.7.5 (Protection against environmental threats) and A.7.13 (Equipment maintenance).',
        isoRef: 'Annex A.7.5',
      },
      {
        id: 'inv_4',
        label: 'Passwords on Whiteboard',
        icon: 'StickyNote',
        isViolation: true,
        feedback: 'Violation! Annex A.7.7 (Clear desk). Sensitive info must not be left out.',
        isoRef: 'Annex A.7.7',
      }
    ],
    nextSceneId: 'ch5_dlp',
  },
  'ch5_dlp': {
    id: 'ch5_dlp',
    type: 'decision',
    character: 'Alex',
    text: 'How do we prevent employees from copying the database to a USB drive? (Annex A.8.12)',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Annex A.8.12: Data Leakage Prevention',
      content: 'Data leakage prevention measures shall be applied to systems, networks and any other devices that process, store or transmit sensitive information.',
    },
    choices: [
      {
        id: 'c_19_1',
        text: 'Apply data leakage prevention measures to systems and networks processing sensitive information.',
        nextSceneId: 'ch5_crypto',
        statChange: { security: +15, budget: -10, morale: -5 },
        feedback: 'Correct! Technological DLP controls are required for sensitive data environments.',
        isoRef: 'Annex A.8.12',
      },
      {
        id: 'c_19_2',
        text: 'Rely exclusively on employees signing strict non-disclosure agreements during onboarding.',
        nextSceneId: 'ch5_crypto',
        statChange: { security: -15, budget: 0, morale: +5 },
        feedback: 'Wrong. NDAs are organizational; A.8.12 specifically requires technical/preventative measures for sensitive data.',
        isoRef: 'Annex A.8.12',
      },
      {
        id: 'c_19_3',
        text: 'Block all external email communications and disable internet access for all standard users.',
        nextSceneId: 'ch5_crypto',
        statChange: { security: +5, budget: 0, morale: -30 },
        feedback: 'Extreme and disruptive. Controls must balance security with business operability.',
        isoRef: 'Annex A.8.12',
      },
      {
        id: 'c_19_4',
        text: 'Assume that perimeter firewalls provide sufficient protection against internal data leakage.',
        nextSceneId: 'ch5_crypto',
        statChange: { security: -20, budget: 0, morale: 0 },
        feedback: 'Incorrect. Firewalls protect against external ingress/egress, not an internal user copying data to a USB.',
        isoRef: 'Annex A.8.12',
      }
    ]
  },
  'ch5_crypto': {
    id: 'ch5_crypto',
    type: 'decision',
    character: 'Employee',
    text: 'Our developers are building the new app. Should they encrypt the customer passwords in the database? (Annex A.8.24)',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Annex A.8.24: Use of Cryptography',
      content: 'Rules for the effective use of cryptography, including cryptographic key management, shall be defined and implemented.',
    },
    choices: [
      {
        id: 'c_20_1',
        text: 'Define and implement rules for the effective use of cryptography, including cryptographic key management.',
        nextSceneId: 'ch6_intro',
        statChange: { security: +10, budget: 0, morale: 0 },
        feedback: 'Perfect! Cryptography must be governed by policy and strong key management rules.',
        isoRef: 'Annex A.8.24',
      },
      {
        id: 'c_20_2',
        text: 'Use basic encoding methods like Base64 because the internal network is protected by a firewall.',
        nextSceneId: 'ch6_intro',
        statChange: { security: -20, budget: 0, morale: 0 },
        feedback: 'Disastrous! Base64 is encoding, not encryption. Defense in depth requires cryptographic protection for sensitive data at rest.',
        isoRef: 'Annex A.8.24',
      },
      {
        id: 'c_20_3',
        text: 'Allow each development team to choose their own encryption algorithms and key management.',
        nextSceneId: 'ch6_intro',
        statChange: { security: -10, budget: 0, morale: 0 },
        feedback: 'Incorrect. Cryptography rules and key management must be centrally defined and implemented to ensure strength and recovery.',
        isoRef: 'Annex A.8.24',
      },
      {
        id: 'c_20_4',
        text: 'Avoid cryptography entirely as it negatively impacts system performance and user experience.',
        nextSceneId: 'ch6_intro',
        statChange: { security: -25, budget: 0, morale: 0 },
        feedback: 'Unacceptable. The performance overhead is negligible compared to the risk of exposing plaintext customer passwords.',
        isoRef: 'Annex A.8.24',
      }
    ]
  },

  // CHAPTER 6
  'ch6_intro': {
    id: 'ch6_intro',
    type: 'dialogue',
    character: 'Narrator',
    text: 'Chapter 6: The Attack. A zero-day exploit has breached the firewall. Ransomware is spreading!',
    nextSceneId: 'ch6_attack',
    background: 'bg-red-600',
  },
  'ch6_attack': {
    id: 'ch6_attack',
    type: 'decision',
    character: 'Alex',
    text: 'The screens are locked. A skull appears demanding Bitcoin. What is your first step? (Annex A.5.24 & A.5.26)',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Annex A.5.24 - A.5.26: Incident Management',
      content: 'Assess the event (5.25). Respond to incidents according to documented procedures (5.26), which usually means Isolate, Contain, Eradicate, Recover.',
    },
    choices: [
      {
        id: 'c_21_1',
        text: 'Activate the Incident Response Plan, isolate affected networks, and contain the threat spread.',
        nextSceneId: 'ch6_bcp',
        statChange: { security: +15, budget: 0, morale: 0 },
        feedback: 'Correct! Following the documented procedure and containing the threat is vital.',
        isoRef: 'Annex A.5.26',
      },
      {
        id: 'c_21_2',
        text: 'Immediately reboot all servers and workstations to disrupt the ransomware\'s execution process.',
        nextSceneId: 'ch6_bcp',
        statChange: { security: -20, budget: 0, morale: 0 },
        feedback: 'Terrible! Rebooting destroys volatile memory evidence (A.5.28) and often accelerates the encryption process.',
        isoRef: 'Annex A.5.26',
      },
      {
        id: 'c_21_3',
        text: 'Pay the ransom immediately to minimize downtime and prevent data from being published online.',
        nextSceneId: 'ch6_bcp',
        statChange: { security: -30, budget: -50, morale: -20 },
        feedback: 'Catastrophic choice. Paying funds criminals, does not guarantee decryption, and violates standard incident response.',
        isoRef: 'Annex A.5.26',
      },
      {
        id: 'c_21_4',
        text: 'Wait for the IT department to finish their current tasks before investigating the suspicious activity.',
        nextSceneId: 'ch6_bcp',
        statChange: { security: -25, budget: 0, morale: -10 },
        feedback: 'Fatal delay. Incident response must be immediate and prioritize containment over standard operations.',
        isoRef: 'Annex A.5.26',
      }
    ]
  },
  'ch6_bcp': {
    id: 'ch6_bcp',
    type: 'decision',
    character: 'Boss',
    text: 'The database is fully encrypted. We are losing $10k a minute. What now? (Annex A.8.13 & A.5.30)',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Annex A.8.13 (Backups) & A.5.30 (ICT Readiness for BCP)',
      content: 'Backup copies of information, software and systems shall be maintained and regularly tested (A.8.13). ICT readiness shall be planned, implemented, maintained and tested based on business continuity objectives (A.5.30).',
    },
    choices: [
      {
        id: 'c_22_1',
        text: 'Maintain and test backup copies, and ensure ICT readiness based on business continuity objectives.',
        nextSceneId: 'ch7_intro',
        statChange: { security: +20, budget: -10, morale: +10 },
        feedback: 'Excellent! Tested, offline backups are the ultimate defense against ransomware. BCP keeps the business running.',
        isoRef: 'Annex A.8.13 / A.5.30',
      },
      {
        id: 'c_22_2',
        text: 'Rely on untested backups created several months ago and hope they restore successfully.',
        nextSceneId: 'ch7_intro',
        statChange: { security: -30, budget: -20, morale: -20 },
        feedback: 'Catastrophic failure. Untested backups violate A.8.13 and usually fail during a crisis.',
        isoRef: 'Annex A.8.13',
      },
      {
        id: 'c_22_3',
        text: 'Focus entirely on negotiating with the attackers, as backups are generally unreliable.',
        nextSceneId: 'ch7_intro',
        statChange: { security: -25, budget: -30, morale: -15 },
        feedback: 'Incorrect. Reliable backups are a core requirement of ISO 27001. Negotiation is a last, unrecommended resort.',
        isoRef: 'Annex A.8.13',
      },
      {
        id: 'c_22_4',
        text: 'Initiate a complete redesign of the network architecture before attempting any data recovery.',
        nextSceneId: 'ch7_intro',
        statChange: { security: -10, budget: -20, morale: -20 },
        feedback: 'Wrong priority. Business continuity dictates recovering services first, then improving architecture (Clause 10) later.',
        isoRef: 'Annex A.5.30',
      }
    ]
  },

  // CHAPTER 7
  'ch7_intro': {
    id: 'ch7_intro',
    type: 'dialogue',
    character: 'Narrator',
    text: 'Chapter 7: Evaluation and Improvement. The dust has settled. It is time for the ISO 27001 Certification Audit (Clauses 9 & 10).',
    nextSceneId: 'ch7_audit_1',
    background: 'bg-blue-500',
  },
  'ch7_audit_1': {
    id: 'ch7_audit_1',
    type: 'decision',
    character: 'Auditor',
    text: 'Hello. I need to verify Clause 9.1 (Monitoring, measurement, analysis and evaluation). How do you know your ISMS is working?',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Clause 9.1: Monitoring & Measurement',
      content: 'You must determine what needs monitoring, methods, when to monitor, when to analyze, and retain documented information as evidence.',
    },
    choices: [
      {
        id: 'c_23_1',
        text: 'Determine what needs monitoring, methods, timing, and retain documented information as evidence.',
        nextSceneId: 'ch7_audit_2',
        statChange: { security: +10, budget: 0, morale: 0 },
        feedback: 'Perfect. Documented evidence of monitoring and evaluation satisfies the auditor.',
        isoRef: 'Clause 9.1',
      },
      {
        id: 'c_23_2',
        text: 'Point to the lack of successful cyberattacks over the past year as proof of effectiveness.',
        nextSceneId: 'ch7_audit_2',
        statChange: { security: -15, budget: 0, morale: 0 },
        feedback: 'Nonconformity! Absence of incidents does not equal proactive monitoring and measurement.',
        isoRef: 'Clause 9.1',
      },
      {
        id: 'c_23_3',
        text: 'Provide a list of all security software licenses currently active within the organization.',
        nextSceneId: 'ch7_audit_2',
        statChange: { security: -10, budget: 0, morale: 0 },
        feedback: 'Incorrect. Owning tools is not evidence that the ISMS is effectively achieving its objectives.',
        isoRef: 'Clause 9.1',
      },
      {
        id: 'c_23_4',
        text: 'State that all employees have verbally confirmed they are following the security policies.',
        nextSceneId: 'ch7_audit_2',
        statChange: { security: -15, budget: 0, morale: 0 },
        feedback: 'Nonconformity. Clause 9.1 requires retaining documented information as evidence of results.',
        isoRef: 'Clause 9.1',
      }
    ]
  },
  'ch7_audit_2': {
    id: 'ch7_audit_2',
    type: 'decision',
    character: 'Boss',
    text: 'The auditor wants the minutes from our "Management Review" (Clause 9.3). What did we discuss in that meeting?',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Clause 9.3: Management Review',
      content: 'Top management must review the ISMS at planned intervals. Inputs: audit results, risk assessment status, objective achievement, nonconformities, continuous improvement opportunities.',
    },
    choices: [
      {
        id: 'c_24_1',
        text: 'Review audit results, risk assessments, objective achievement, and continuous improvement opportunities.',
        nextSceneId: 'ch7_ncr',
        statChange: { security: +10, budget: 0, morale: 0 },
        feedback: 'Correct! These are the mandatory inputs and outputs of a Management Review.',
        isoRef: 'Clause 9.3',
      },
      {
        id: 'c_24_2',
        text: 'Discuss the upcoming year\'s marketing budget and plan the annual company holiday party.',
        nextSceneId: 'ch7_ncr',
        statChange: { security: -15, budget: 0, morale: 0 },
        feedback: 'Major Nonconformity. Management review has specific mandatory information security inputs.',
        isoRef: 'Clause 9.3',
      },
      {
        id: 'c_24_3',
        text: 'Review individual employee performance appraisals and discuss potential promotions and bonuses.',
        nextSceneId: 'ch7_ncr',
        statChange: { security: -10, budget: 0, morale: 0 },
        feedback: 'Incorrect. This belongs in HR reviews. Management Review focuses on the performance of the ISMS itself.',
        isoRef: 'Clause 9.3',
      },
      {
        id: 'c_24_4',
        text: 'Focus exclusively on reviewing the technical specifications of newly proposed hardware purchases.',
        nextSceneId: 'ch7_ncr',
        statChange: { security: -10, budget: 0, morale: 0 },
        feedback: 'Incomplete. Hardware may be discussed under resources, but you missed risk, audits, and objectives.',
        isoRef: 'Clause 9.3',
      }
    ]
  },
  'ch7_ncr': {
    id: 'ch7_ncr',
    type: 'document-review',
    character: 'Alex',
    text: 'The auditor found a Minor Nonconformity: We missed an internal audit. What is the process for Clause 10.2 (Corrective Action)?',
    background: 'bg-purple-400',
    isoKnowledge: {
      title: 'Clause 10.2: Nonconformity and Corrective Action',
      content: 'React to it, evaluate the need for action to eliminate root cause (so it does not recur), implement action, review effectiveness, and update the ISMS if needed.',
    },
    choices: [
      {
        id: 'c_25_1',
        text: 'Evaluate the need for action to eliminate the root cause, implement action, and review effectiveness.',
        nextSceneId: 'ch7_improvement',
        statChange: { security: +10, budget: 0, morale: 0 },
        feedback: 'Spot on! Corrective action is about fixing the root cause, not just putting a band-aid on it.',
        isoRef: 'Clause 10.2',
      },
      {
        id: 'c_25_2',
        text: 'Quickly perform the missed audit retroactively and alter the dates to appear compliant.',
        nextSceneId: 'ch7_improvement',
        statChange: { security: -20, budget: 0, morale: -10 },
        feedback: 'Unethical and a violation. Falsifying records destroys the integrity of the ISMS and leads to failure.',
        isoRef: 'Clause 10.2',
      },
      {
        id: 'c_25_3',
        text: 'Ignore the minor nonconformity, as it does not severely impact overall system security.',
        nextSceneId: 'ch7_improvement',
        statChange: { security: -15, budget: 0, morale: 0 },
        feedback: 'Nonconformity. You are explicitly required to react to all nonconformities and take corrective action.',
        isoRef: 'Clause 10.2',
      },
      {
        id: 'c_25_4',
        text: 'Immediately fire the employee responsible for scheduling the internal audit to show strictness.',
        nextSceneId: 'ch7_improvement',
        statChange: { security: -5, budget: 0, morale: -25 },
        feedback: 'Toxic approach. Corrective action targets process root causes (e.g., lack of resources/reminders), not just punishing individuals.',
        isoRef: 'Clause 10.2',
      }
    ]
  },
  'ch7_improvement': {
    id: 'ch7_improvement',
    type: 'decision',
    character: 'Boss',
    text: 'We passed! We are certified. Now we can fire the security team and relax, right? (Clause 10.1)',
    background: 'bg-green-400',
    isoKnowledge: {
      title: 'Clause 10.1: Continual Improvement',
      content: 'The organization shall continually improve the suitability, adequacy and effectiveness of the information security management system.',
    },
    choices: [
      {
        id: 'c_26_1',
        text: 'Continually improve the suitability, adequacy, and effectiveness of the information security management system.',
        nextSceneId: 'end_game',
        statChange: { security: +10, budget: 0, morale: +5 },
        feedback: 'Exactly! ISO 27001 is a living management system based on the Plan-Do-Check-Act cycle.',
        isoRef: 'Clause 10.1',
      },
      {
        id: 'c_26_2',
        text: 'Consider the certification as the final goal and freeze all security policies and procedures indefinitely.',
        nextSceneId: 'end_game',
        statChange: { security: -20, budget: 0, morale: 0 },
        feedback: 'Fatal error. The ISMS must evolve as the business and threat landscape evolve.',
        isoRef: 'Clause 10.1',
      },
      {
        id: 'c_26_3',
        text: 'Disband the security team, as the external auditors have confirmed the system is perfectly secure.',
        nextSceneId: 'end_game',
        statChange: { security: -50, budget: 0, morale: -30 },
        feedback: 'Catastrophic. You will lose your certificate at the first surveillance audit next year without a team to run the ISMS.',
        isoRef: 'Clause 10.1',
      },
      {
        id: 'c_26_4',
        text: 'Wait until the next recertification audit in three years before making any changes to the ISMS.',
        nextSceneId: 'end_game',
        statChange: { security: -30, budget: 0, morale: 0 },
        feedback: 'Wrong. Improvement must be continual, not something done once every three years.',
        isoRef: 'Clause 10.1',
      }
    ]
  },
  'end_game': {
    id: 'end_game',
    type: 'end',
    text: 'Simulation Complete! Let\'s see your final assessment.',
    background: 'bg-yellow-400',
  }
};
