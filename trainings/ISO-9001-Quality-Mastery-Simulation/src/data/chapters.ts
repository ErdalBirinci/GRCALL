import { Chapter } from '../types';

export const CHAPTERS: Chapter[] = [
  // CHAPTER 1
  {
    id: 1,
    title: 'The Quality Imperative & Annex SL',
    subtitle: 'High-Level Structure & The 7 Quality Principles',
    clause: 'General',
    estimatedMinutes: 6,
    comicPanels: [
      {
        id: 'c1_p1',
        title: 'PANEL 1: CRISIS AT TITAN DYNAMICS',
        bgStyle: 'rose',
        dialogues: [
          {
            characterId: 'victor',
            text: 'Inspector Nova! Help! Titan Dynamics is bleeding customers! Components are failing in the field, scrap costs are skyrocketing, and our accreditation audit is next month!',
            soundEffect: 'ALARM BEEP BEEP!',
            emotion: 'frantic',
          },
          {
            characterId: 'nova',
            text: 'Calm down, CEO Victor. Quality is not magic—it is a systematic discipline! We need to implement ISO 9001:2015 built on Annex SL High-Level Structure!',
            soundEffect: 'SWOOSH!',
            emotion: 'heroic',
          },
        ],
        keyTakeaway: 'ISO 9001:2015 is not just paper compliance; it is an integrated business framework designed to enhance customer satisfaction and deliver consistent quality.',
      },
      {
        id: 'c1_p2',
        title: 'PANEL 2: THE 10-CLAUSE ANNEX SL ARCHITECTURE',
        bgStyle: 'yellow',
        dialogues: [
          {
            characterId: 'maya',
            text: 'Inspector Nova, what is this Annex SL High-Level Structure I keep hearing about?',
            emotion: 'curious',
          },
          {
            characterId: 'nova',
            text: 'Annex SL is the universal blueprint for modern ISO management standards! Clauses 1-3 set scope, standards, and terms. Clauses 4-10 are the mandatory actionable requirements structured around the PDCA (Plan-Do-Check-Act) engine!',
            soundEffect: 'ZAP!',
            emotion: 'heroic',
          },
        ],
        clauseHighlight: 'Clauses 4-7: PLAN | Clause 8: DO | Clause 9: CHECK | Clause 10: ACT',
        keyTakeaway: 'Understanding the PDCA cycle mapped across Clauses 4 to 10 ensures your QMS continually evolves and survives operational shocks.',
      },
      {
        id: 'c1_p3',
        title: 'PANEL 3: THE 7 QUALITY MANAGEMENT PRINCIPLES',
        bgStyle: 'cyan',
        dialogues: [
          {
            characterId: 'kai',
            text: 'Is ISO 9001 just rules for factory inspectors?',
            emotion: 'skeptical',
          },
          {
            characterId: 'nova',
            text: 'Far from it, Dr. Kai! It rests on 7 core pillars: 1. Customer Focus, 2. Leadership, 3. Engagement of People, 4. Process Approach, 5. Improvement, 6. Evidence-based Decisions, and 7. Relationship Management!',
            soundEffect: 'POWER UP!',
            emotion: 'heroic',
          },
        ],
        keyTakeaway: 'Without embedding these 7 Quality Management Principles into corporate culture, documentation alone will fail.',
      },
    ],
    theorySections: [
      {
        heading: '1. What is ISO 9001:2015?',
        content: `ISO 9001:2015 is the international benchmark standard for Quality Management Systems (QMS), published by the International Organization for Standardization. It specifies requirements for an organization to demonstrate its capability to consistently provide products and services that meet customer and applicable statutory/regulatory requirements.`,
        bulletPoints: [
          'Generic Framework: Applicable to any manufacturing, tech, service, or healthcare enterprise regardless of size.',
          'Focus on Customer Satisfaction: Elevating customer confidence through effective system application.',
          'Process Approach & Risk-Based Thinking: Moving away from passive inspection toward proactive prevention.',
        ],
        isoClauseReference: 'ISO 9001:2015 Introduction Section 0.1',
      },
      {
        heading: '2. High-Level Structure (Annex SL / Harmonized Structure)',
        content: `All modern ISO management system standards (ISO 9001, ISO 14001, ISO 45001, ISO 27001) share a common structure known as Annex SL. This common structure uses identical core titles, definitions, and text to allow seamless integration of multiple standards.`,
        bulletPoints: [
          'Clause 1: Scope | Clause 2: Normative References | Clause 3: Terms and Definitions',
          'Clause 4: Context of the Organization (Plan)',
          'Clause 5: Leadership (Plan/Do/Check/Act Center)',
          'Clause 6: Planning (Plan)',
          'Clause 7: Support (Plan)',
          'Clause 8: Operation (Do)',
          'Clause 9: Performance Evaluation (Check)',
          'Clause 10: Improvement (Act)',
        ],
        comicTip: 'Remember PDCA: Plan (Clauses 4, 5, 6, 7), Do (Clause 8), Check (Clause 9), Act (Clause 10)!',
      },
      {
        heading: '3. The 7 Quality Management Principles (QMPs)',
        content: `The standard is anchored on seven foundational principles derived from global quality management best practices:`,
        bulletPoints: [
          'Customer Focus: Understand current/future customer needs.',
          'Leadership: Establish unity of purpose and direction.',
          'Engagement of People: Empower competent people at all levels.',
          'Process Approach: Manage interrelated activities as a coherent system.',
          'Improvement: Maintain an ongoing drive for Kaizen.',
          'Evidence-based Decision Making: Base decisions on data analysis.',
          'Relationship Management: Optimize value with suppliers and partners.',
        ],
      },
    ],
    interactiveExercise: {
      type: 'clause_matching',
      title: 'PDCA Clause Mapping Challenge',
      instruction: 'Match each PDCA phase to its correct ISO 9001 Clauses!',
      data: [
        { phase: 'PLAN', targetClauses: ['Clause 4', 'Clause 5', 'Clause 6', 'Clause 7'] },
        { phase: 'DO', targetClauses: ['Clause 8'] },
        { phase: 'CHECK', targetClauses: ['Clause 9'] },
        { phase: 'ACT', targetClauses: ['Clause 10'] },
      ],
    },
    quiz: [
      {
        id: 'q1_1',
        clauseRef: 'Annex SL',
        question: 'What is the primary objective of Annex SL in ISO standards?',
        options: [
          {
            id: 'a',
            text: 'To dictate exact product specs for manufacturing tools.',
            isCorrect: false,
            explanation: 'ISO 9001 does not specify technical product specifications; it governs management process requirements.',
          },
          {
            id: 'b',
            text: 'To provide a uniform High-Level Structure across all modern ISO management system standards.',
            isCorrect: true,
            explanation: 'Correct! Annex SL establishes identical clause numbering, core text, and terms across ISO 9001, 14001, 45001, etc.',
          },
          {
            id: 'c',
            text: 'To replace internal audits with external third-party software.',
            isCorrect: false,
            explanation: 'Annex SL is a structural framework for standards, not an automated auditing tool.',
          },
          {
            id: 'd',
            text: 'To eliminate the requirement for top management leadership.',
            isCorrect: false,
            explanation: 'Annex SL actually strengthens Top Management leadership under Clause 5.',
          },
        ],
      },
      {
        id: 'q1_2',
        clauseRef: 'QMP 6',
        question: 'A plant manager decides to change assembly speed based purely on a personal "hunch" without reviewing defect rate data. Which QMP is violated?',
        options: [
          {
            id: 'a',
            text: 'Evidence-based Decision Making',
            isCorrect: true,
            explanation: 'Spot on! Decisions must be based on objective data analysis and evaluation, not unverified gut feelings.',
          },
          {
            id: 'b',
            text: 'Scope of QMS',
            isCorrect: false,
            explanation: 'Scope defines boundaries of coverage, not decision analysis methodology.',
          },
          {
            id: 'c',
            text: 'Normative References',
            isCorrect: false,
            explanation: 'Normative references point to supporting standard publications.',
          },
          {
            id: 'd',
            text: 'Calibration Traceability',
            isCorrect: false,
            explanation: 'Calibration relates to measuring equipment accuracy (Clause 7.1.5).',
          },
        ],
      },
      {
        id: 'q1_3',
        clauseRef: 'PDCA',
        question: 'Under the PDCA cycle in ISO 9001, which Clause represents the "CHECK" phase?',
        options: [
          {
            id: 'a',
            text: 'Clause 6 - Planning',
            isCorrect: false,
            explanation: 'Clause 6 is part of PLAN.',
          },
          {
            id: 'b',
            text: 'Clause 8 - Operation',
            isCorrect: false,
            explanation: 'Clause 8 is DO.',
          },
          {
            id: 'c',
            text: 'Clause 9 - Performance Evaluation',
            isCorrect: true,
            explanation: 'Correct! Clause 9 (Monitoring, Internal Audits, Management Review) is where performance is CHECKED.',
          },
          {
            id: 'd',
            text: 'Clause 10 - Improvement',
            isCorrect: false,
            explanation: 'Clause 10 is ACT (taking corrective action to improve).',
          },
        ],
      },
    ],
  },

  // CHAPTER 2
  {
    id: 2,
    title: 'Clause 4: Context of the Organization',
    subtitle: 'Internal/External Issues, Interested Parties & Scope',
    clause: '4',
    estimatedMinutes: 6,
    comicPanels: [
      {
        id: 'c2_p1',
        title: 'PANEL 1: SCANNING THE RADAR',
        bgStyle: 'emerald',
        dialogues: [
          {
            characterId: 'victor',
            text: 'We make precision drone gear. Why do we need to study external political issues or supplier unions? Can’t we just focus on making parts?',
            emotion: 'concerned',
          },
          {
            characterId: 'nova',
            text: 'A superhero who ignores the weather gets struck by lightning, Victor! Clause 4.1 requires you to analyze internal culture and external market, legal, and tech environments!',
            soundEffect: 'RADAR PING!',
            emotion: 'heroic',
          },
        ],
        keyTakeaway: 'Organization Context sets the strategic foundation. Without understanding issues (4.1) and stakeholders (4.2), your QMS is built on shifting sand.',
      },
      {
        id: 'c2_p2',
        title: 'PANEL 2: WHO ARE THE INTERESTED PARTIES?',
        bgStyle: 'yellow',
        dialogues: [
          {
            characterId: 'sam',
            text: 'Clause 4.2 talks about "Interested Parties". Does that mean just our buyers?',
            emotion: 'curious',
          },
          {
            characterId: 'nova',
            text: 'Negative, Sam! Customers, investors, regulatory bodies, raw material suppliers, and shop floor employees are all interested parties with distinct expectations!',
            soundEffect: 'BAM!',
            emotion: 'heroic',
          },
        ],
        keyTakeaway: 'Organizations must determine which interested parties are relevant to the QMS and monitor their changing requirements.',
      },
      {
        id: 'c2_p3',
        title: 'PANEL 3: BOUNDARIES & SCOPE',
        bgStyle: 'cyan',
        dialogues: [
          {
            characterId: 'maya',
            text: 'Can we exclude Clause 8.3 Design if Titan Dynamics only builds according to customer-provided CAD drawings?',
            emotion: 'thoughtful',
          },
          {
            characterId: 'nova',
            text: 'Yes! Under Clause 4.3, you can justify non-applicability of requirements if they do not affect product conformity or customer satisfaction—provided you document the rationale in your QMS Scope!',
            soundEffect: 'APPROVED!',
            emotion: 'heroic',
          },
        ],
        clauseHighlight: 'Clause 4.3 Scope must be maintained as documented information!',
      },
    ],
    theorySections: [
      {
        heading: '1. Clause 4.1: Understanding the Organization & Its Context',
        content: `Organizations must determine external and internal issues relevant to their strategic direction that affect their ability to achieve intended outcomes.`,
        bulletPoints: [
          'External Factors (PESTLE): Political, Economic, Social, Technological, Legal, Environmental shifts.',
          'Internal Factors: Organizational culture, technological capability, workforce skills, governance structures.',
          'Must be systematically monitored and periodically reviewed (e.g., during Management Review).',
        ],
        isoClauseReference: 'ISO 9001:2015 Clause 4.1',
      },
      {
        heading: '2. Clause 4.2: Needs & Expectations of Interested Parties',
        content: `Because interested parties impact the organization’s capability to deliver conforming products and services, the organization must determine:`,
        bulletPoints: [
          'Who are the relevant interested parties (Customers, Shareholders, Regulators, Suppliers, Workers).',
          'What requirements do these parties have that affect QMS scope and compliance.',
          'Ongoing monitoring of stakeholder feedback and regulatory updates.',
        ],
        isoClauseReference: 'ISO 9001:2015 Clause 4.2',
      },
      {
        heading: '3. Clause 4.3 & 4.4: Determining QMS Scope & Process System',
        content: `The QMS Scope defines physical, geographical, and functional boundaries. It must state products/services covered, justify any non-applicable clauses, and be maintained as Documented Information.`,
        bulletPoints: [
          'Clause 4.3: Justifications for non-applicability (e.g., excluding Design 8.3 if customer supplies all specs).',
          'Clause 4.4: Quality Management System & Its Processes—establishing inputs, outputs, sequence, interaction, KPIs, and process owners.',
        ],
        comicTip: 'If a clause requirement can be applied, it MUST be applied! Exclusions are only allowed if product conformity is uncompromised.',
      },
    ],
    interactiveExercise: {
      type: 'scenario_decision',
      title: 'Context & Stakeholder Classification',
      instruction: 'Classify each item as either an Internal Issue (4.1), External Issue (4.1), or Interested Party Requirement (4.2).',
      data: [
        { label: 'New strict EU RoHS environmental chemical law passed', correctCategory: 'External Issue (4.1)' },
        { label: 'High turnover rate among senior CNC machine technicians', correctCategory: 'Internal Issue (4.1)' },
        { label: 'Customer demand for 24-hour delivery dispatch SLA', correctCategory: 'Interested Party Requirement (4.2)' },
        { label: 'Accreditation body requiring annual audit schedules', correctCategory: 'Interested Party Requirement (4.2)' },
      ],
    },
    quiz: [
      {
        id: 'q2_1',
        clauseRef: '4.3',
        question: 'Titan Dynamics wants to exclude Clause 8.3 (Design & Development) from its ISO 9001 Scope. Under what condition is this permissible?',
        options: [
          {
            id: 'a',
            text: 'Titan Dynamics can exclude design whenever they want to save money on design reviews.',
            isCorrect: false,
            explanation: 'Cost savings is never a valid justification for excluding a mandatory clause.',
          },
          {
            id: 'b',
            text: 'Only if Titan Dynamics strictly manufactures products to customer specs and performs zero design activities, with documented rationale in the Scope.',
            isCorrect: true,
            explanation: 'Correct! Non-applicability must be justified, documented, and must not impact product/service conformity.',
          },
          {
            id: 'c',
            text: 'Exclusions are never allowed under ISO 9001:2015 for any reason.',
            isCorrect: false,
            explanation: 'ISO 9001 allows non-applicability if justified under Clause 4.3.',
          },
          {
            id: 'd',
            text: 'Only if top management signs an oral agreement with shop technicians.',
            isCorrect: false,
            explanation: 'Oral agreements do not meet ISO documented information standards.',
          },
        ],
      },
      {
        id: 'q2_2',
        clauseRef: '4.2',
        question: 'Which of the following is considered an "Interested Party" under Clause 4.2?',
        options: [
          {
            id: 'a',
            text: 'Direct Customers',
            isCorrect: false,
            explanation: 'Customers are interested parties, but so are suppliers, regulators, and employees. The correct choice covers all.',
          },
          {
            id: 'b',
            text: 'Environmental & Safety Regulators',
            isCorrect: false,
            explanation: 'Regulators are indeed interested parties, but check option d.',
          },
          {
            id: 'c',
            text: 'Key Component Suppliers',
            isCorrect: false,
            explanation: 'Suppliers are interested parties, but check option d.',
          },
          {
            id: 'd',
            text: 'All of the above',
            isCorrect: true,
            explanation: 'Correct! Interested parties include any individual or entity that can affect or be affected by organizational decisions.',
          },
        ],
      },
    ],
  },

  // CHAPTER 3
  {
    id: 3,
    title: 'Clause 5: Leadership & Commitment',
    subtitle: 'Top Management Accountability, Quality Policy & Roles',
    clause: '5',
    estimatedMinutes: 6,
    comicPanels: [
      {
        id: 'c3_p1',
        title: 'PANEL 1: NO MORE DELEGATING THE BADGE!',
        bgStyle: 'yellow',
        dialogues: [
          {
            characterId: 'victor',
            text: 'I hired Maya to be our Quality Manager. Doesn’t that mean she is 100% accountable for our ISO 9001 performance?',
            emotion: 'thoughtful',
          },
          {
            characterId: 'nova',
            text: 'STOP RIGHT THERE, VICTOR! ISO 9001:2015 eliminated the traditional mandatory "Management Representative" requirement specifically to force TOP MANAGEMENT to take direct accountability for QMS effectiveness!',
            soundEffect: 'THUNDER CRACK!',
            emotion: 'strict',
          },
        ],
        keyTakeaway: 'Top Management (CEOs, Executives) must actively integrate QMS requirements into the business strategic processes (Clause 5.1.1).',
      },
      {
        id: 'c3_p2',
        title: 'PANEL 2: CRAFTING THE BATTLE ANTHEM (QUALITY POLICY)',
        bgStyle: 'cyan',
        dialogues: [
          {
            characterId: 'maya',
            text: 'Our Quality Policy says "We promise to make nice products." Is that enough for Clause 5.2?',
            emotion: 'concerned',
          },
          {
            characterId: 'nova',
            text: 'Negative! Clause 5.2 requires 3 mandatory commitments: 1. Appropriate to strategic purpose, 2. Commitment to satisfy applicable requirements, and 3. Commitment to CONTINUAL IMPROVEMENT!',
            soundEffect: 'CHECKMARK!',
            emotion: 'heroic',
          },
        ],
        clauseHighlight: 'Clause 5.2 Quality Policy must be available as documented info, communicated, understood, and applied!',
      },
      {
        id: 'c3_p3',
        title: 'PANEL 3: ROLES, RESPONSIBILITIES & AUTHORITIES',
        bgStyle: 'rose',
        dialogues: [
          {
            characterId: 'kai',
            text: 'What if an assembly worker sees a defective batch? Can top management empower them to halt the line?',
            emotion: 'curious',
          },
          {
            characterId: 'nova',
            text: 'That is Clause 5.3 in action! Top management MUST assign authority to stop production to protect quality integrity!',
            soundEffect: 'POW!',
            emotion: 'heroic',
          },
        ],
        keyTakeaway: 'Assigning clear responsibilities and authorities ensures everyone knows who holds the power to safeguard quality.',
      },
    ],
    theorySections: [
      {
        heading: '1. Clause 5.1: Leadership & Commitment for the QMS',
        content: `Top management must demonstrate leadership by taking accountability for system effectiveness, ensuring quality policies/objectives align with strategy, and integrating QMS requirements into corporate operational core.`,
        bulletPoints: [
          'Direct Accountability: Executive leadership cannot delegate ultimate ISO responsibility.',
          'Resource Allocation: Provisioning sufficient staff, tools, infrastructure, and training budgets.',
          'Customer Focus (5.1.2): Ensuring customer and regulatory requirements are understood, met, and risks/opportunities evaluated.',
        ],
        isoClauseReference: 'ISO 9001:2015 Clause 5.1',
      },
      {
        heading: '2. Clause 5.2: Establishing & Communicating Quality Policy',
        content: `The Quality Policy is the organization’s foundational quality mission statement. It must be created by top management and contain specific mandatory elements.`,
        bulletPoints: [
          'Mandatory Commitments: Satisfy applicable requirements & Continually improve the QMS.',
          'Framework for Objectives: Provides the overall direction to set measurable quality targets.',
          'Communication: Must be documented, understood across all levels of staff, and available to relevant interested parties.',
        ],
        isoClauseReference: 'ISO 9001:2015 Clause 5.2',
      },
      {
        heading: '3. Clause 5.3: Organizational Roles, Responsibilities & Authorities',
        content: `Top Management must ensure that responsibilities and authorities for relevant roles are assigned, communicated, and understood throughout the organization.`,
        bulletPoints: [
          'Ensuring QMS conforms to ISO 9001 requirements.',
          'Reporting on QMS performance and improvement opportunities to top management.',
          'Ensuring customer focus is promoted across the organization.',
          'Ensuring QMS integrity is maintained when changes are planned and executed.',
        ],
      },
    ],
    interactiveExercise: {
      type: 'policy_builder',
      title: 'Quality Policy Compliance Checker',
      instruction: 'Select all mandatory elements required by Clause 5.2 to construct a fully compliant Quality Policy!',
      data: [
        { text: 'Commitment to satisfy applicable customer and regulatory requirements.', mandatory: true },
        { text: 'Commitment to continual improvement of the QMS.', mandatory: true },
        { text: 'Provides a framework for setting quality objectives.', mandatory: true },
        { text: 'A guarantee that no employee will ever make a mistake.', mandatory: false },
        { text: 'Appropriate to the purpose and context of the organization.', mandatory: true },
        { text: 'A list of competitor secret prices.', mandatory: false },
      ],
    },
    quiz: [
      {
        id: 'q3_1',
        clauseRef: '5.1',
        question: 'An external auditor asks the CEO how top management demonstrates leadership in the QMS. The CEO responds: "Oh, I hire my Quality Manager for that, I don’t deal with ISO paperwork." How should the auditor classify this?',
        options: [
          {
            id: 'a',
            text: 'Fully compliant, because CEOs should only manage finance.',
            isCorrect: false,
            explanation: 'Top Management must take direct accountability under Clause 5.1.',
          },
          {
            id: 'b',
            text: 'Major Nonconformity against Clause 5.1.1 (Leadership and Commitment).',
            isCorrect: true,
            explanation: 'Correct! Top management cannot delegate accountability for QMS effectiveness; doing so breaks core Clause 5 requirements.',
          },
          {
            id: 'c',
            text: 'An Opportunity for Improvement (OFI) only.',
            isCorrect: false,
            explanation: 'Total lack of executive accountability is a major breach, not a minor recommendation.',
          },
          {
            id: 'd',
            text: 'Minor nonconformity against Clause 4.3 Scope.',
            isCorrect: false,
            explanation: 'Clause 4.3 governs QMS scope, whereas executive accountability is governed by Clause 5.1.',
          },
        ],
      },
      {
        id: 'q3_2',
        clauseRef: '5.2',
        question: 'Which of the following TWO commitments are explicitly mandatory inside a Quality Policy per Clause 5.2?',
        options: [
          {
            id: 'a',
            text: 'Satisfy applicable requirements AND Continual improvement of the QMS.',
            isCorrect: true,
            explanation: 'Bingo! Clause 5.2.1 sub-items c and d explicitly mandate these two core commitments.',
          },
          {
            id: 'b',
            text: 'Zero defects forever AND 100% market share.',
            isCorrect: false,
            explanation: 'While ambitious, these are not the mandatory commitments written in Clause 5.2.',
          },
          {
            id: 'c',
            text: 'Lowest price guarantee AND 24/7 hotline.',
            isCorrect: false,
            explanation: 'These are marketing offers, not ISO 9001 mandatory policy commitments.',
          },
          {
            id: 'd',
            text: 'Elimination of all suppliers AND automated robotics.',
            isCorrect: false,
            explanation: 'Not required by ISO 9001.',
          },
        ],
      },
    ],
  },

  // CHAPTER 4
  {
    id: 4,
    title: 'Clause 6: Planning for the QMS',
    subtitle: 'Risk-Based Thinking, Quality Objectives & Change Management',
    clause: '6',
    estimatedMinutes: 6,
    comicPanels: [
      {
        id: 'c4_p1',
        title: 'PANEL 1: THE RISK MATRIX SHIELD',
        bgStyle: 'emerald',
        dialogues: [
          {
            characterId: 'sam',
            text: 'Inspector Nova! Our sole-source supplier for titanium housing just went bankrupt! Our line is down!',
            soundEffect: 'CRASH!',
            emotion: 'frantic',
          },
          {
            characterId: 'nova',
            text: 'If Titan Dynamics had utilized Clause 6.1 Risk-Based Thinking, you would have assessed supplier vulnerability beforehand and established dual-sourcing contingency plans!',
            soundEffect: 'SHIELD UP!',
            emotion: 'heroic',
          },
        ],
        keyTakeaway: 'ISO 9001:2015 replaces legacy "preventive actions" with pervasive Risk-Based Thinking throughout the entire QMS planning phase.',
      },
      {
        id: 'c4_p2',
        title: 'PANEL 2: SMART QUALITY OBJECTIVES',
        bgStyle: 'yellow',
        dialogues: [
          {
            characterId: 'maya',
            text: 'Our quality goal for this year is "Work harder and do good." Does that meet Clause 6.2?',
            emotion: 'curious',
          },
          {
            characterId: 'nova',
            text: 'HA! Absolutely not! Objectives must be SMART: Specific, Measurable, aligned with Quality Policy, monitored, communicated, and updated!',
            soundEffect: 'BULLSEYE!',
            emotion: 'heroic',
          },
        ],
        clauseHighlight: 'Clause 6.2 Quality Objectives must define: What will be done, resources needed, who is responsible, deadline, and how results will be evaluated!',
      },
      {
        id: 'c4_p3',
        title: 'PANEL 3: PLANNING OF CHANGES (6.3)',
        bgStyle: 'cyan',
        dialogues: [
          {
            characterId: 'kai',
            text: 'We just replaced our assembly software over the weekend without telling production!',
            emotion: 'concerned',
          },
          {
            characterId: 'nova',
            text: 'DANGER! Clause 6.3 mandates that changes to the QMS must be carried out in a PLANNED manner, considering potential consequences and QMS integrity!',
            soundEffect: 'WARNING ZAP!',
            emotion: 'strict',
          },
        ],
        keyTakeaway: 'Unplanned, rogue process changes create hidden operational defects. Change management is mandatory.',
      },
    ],
    theorySections: [
      {
        heading: '1. Clause 6.1: Actions to Address Risks & Opportunities',
        content: `When planning the QMS, organizations must consider issues from 4.1 and requirements from 4.2, and determine risks and opportunities that need to be addressed to:`,
        bulletPoints: [
          'Give assurance that QMS can achieve intended results.',
          'Enhance desirable effects and prevent/reduce undesired effects.',
          'Achieve continuous improvement.',
          'Plan actions to address these risks and integrate them into QMS processes.',
        ],
        isoClauseReference: 'ISO 9001:2015 Clause 6.1',
      },
      {
        heading: '2. Clause 6.2: Quality Objectives & Planning to Achieve Them',
        content: `Quality objectives must be established at relevant functions, levels, and processes needed for the QMS.`,
        bulletPoints: [
          'Be consistent with the Quality Policy.',
          'Be measurable (quantitative or qualitative).',
          'Take into account applicable requirements.',
          'Be monitored, communicated, and updated as appropriate.',
          'Mandatory Plan Elements: What will be done? What resources? Who is responsible? When completed? How evaluated?',
        ],
        isoClauseReference: 'ISO 9001:2015 Clause 6.2',
      },
      {
        heading: '3. Clause 6.3: Planning of Changes',
        content: `When the organization determines the need for changes to the Quality Management System, the changes must be carried out in a planned manner.`,
        bulletPoints: [
          'Purpose of changes and potential consequences.',
          'Integrity of the QMS during transition.',
          'Availability of necessary resources.',
          'Allocation or reallocation of responsibilities and authorities.',
        ],
      },
    ],
    interactiveExercise: {
      type: 'risk_matrix',
      title: 'Risk Assessment & Objectives Planner',
      instruction: 'Evaluate the risk score (Probability x Severity) for each operational scenario and assign a SMART mitigation objective.',
      data: [
        {
          hazard: 'Calibration software patch corrupts torque wrench settings',
          probability: 3,
          severity: 5,
          riskScore: 15,
          action: 'Establish backup validation test prior to software deployment (Clause 6.3)',
        },
        {
          hazard: 'Key supplier delay on electronic microchips',
          probability: 4,
          severity: 4,
          riskScore: 16,
          action: 'Qualify secondary approved vendor and maintain buffer stock (Clause 6.1)',
        },
      ],
    },
    quiz: [
      {
        id: 'q4_1',
        clauseRef: '6.2',
        question: 'Which of the following quality objectives fully complies with Clause 6.2 requirement for being measurable and actionable?',
        options: [
          {
            id: 'a',
            text: '"Try our best to satisfy every customer every day."',
            isCorrect: false,
            explanation: 'Vague and non-measurable.',
          },
          {
            id: 'b',
            text: '"Reduce assembly line scrap rate from 4.2% to under 1.5% by Q4, managed by Maya Lin using weekly Pareto tracking."',
            isCorrect: true,
            explanation: 'Perfect! Specific, measurable, assigned responsibility, timeline, and tracking method.',
          },
          {
            id: 'c',
            text: '"Make sure nobody complains about product packaging."',
            isCorrect: false,
            explanation: 'Lacks quantifiable metric, timeline, and resource allocation planning.',
          },
          {
            id: 'd',
            text: '"Achieve 100% perfection across all planetary operations immediately."',
            isCorrect: false,
            explanation: 'Unrealistic and unmeasurable baseline.',
          },
        ],
      },
      {
        id: 'q4_2',
        clauseRef: '6.3',
        question: 'Titan Dynamics wants to install a new high-speed robot on the main assembly line. What does Clause 6.3 require before making this operational change?',
        options: [
          {
            id: 'a',
            text: 'Just turn it on and see if parts break.',
            isCorrect: false,
            explanation: 'Unplanned changes breach Clause 6.3.',
          },
          {
            id: 'b',
            text: 'Perform planned change management evaluating potential consequences, QMS integrity, resource needs, and staff re-training.',
            isCorrect: true,
            explanation: 'Correct! Clause 6.3 mandates planned changes assessing consequences, resources, and QMS integrity.',
          },
          {
            id: 'c',
            text: 'Change management is only required for financial accounting software.',
            isCorrect: false,
            explanation: 'ISO 9001 applies to all QMS operational processes.',
          },
          {
            id: 'd',
            text: 'Obtain oral permission from an uncertified intern.',
            isCorrect: false,
            explanation: 'Does not satisfy planned authorization requirements.',
          },
        ],
      },
    ],
  },

  // CHAPTER 5
  {
    id: 5,
    title: 'Clause 7: Support Systems',
    subtitle: 'Competence, Calibration, Awareness & Documented Information',
    clause: '7',
    estimatedMinutes: 6,
    comicPanels: [
      {
        id: 'c5_p1',
        title: 'PANEL 1: THE CALIBRATION DISASTER',
        bgStyle: 'rose',
        dialogues: [
          {
            characterId: 'kai',
            text: 'We used Caliper #X-99 to inspect 5,000 aerospace bolts last week! But wait... its calibration sticker expired 8 months ago!',
            soundEffect: 'GASP!',
            emotion: 'frantic',
          },
          {
            characterId: 'nova',
            text: 'HOLY NONCONFORMITY! Under Clause 7.1.5, when measuring equipment is found out of calibration, you MUST evaluate and record the validity of PREVIOUS measuring results!',
            soundEffect: 'SIREN SOUND!',
            emotion: 'strict',
          },
        ],
        clauseHighlight: 'Clause 7.1.5: Traceable calibration + Historical measurement validity check!',
      },
      {
        id: 'c5_p2',
        title: 'PANEL 2: COMPETENCE & AWARENESS (7.2 & 7.3)',
        bgStyle: 'yellow',
        dialogues: [
          {
            characterId: 'maya',
            text: 'How do we prove our welding team is competent under Clause 7.2?',
            emotion: 'thoughtful',
          },
          {
            characterId: 'nova',
            text: 'Maintain documented evidence of education, training, skills, and experience! Plus under 7.3, staff must be aware of the Quality Policy, their contribution to QMS, and implications of non-conformance!',
            soundEffect: 'LIGHTBULB!',
            emotion: 'heroic',
          },
        ],
        keyTakeaway: 'Training without maintained evidence of competence fails ISO audit scrutiny.',
      },
      {
        id: 'c5_p3',
        title: 'PANEL 3: CONTROL OF DOCUMENTED INFORMATION (7.5)',
        bgStyle: 'cyan',
        dialogues: [
          {
            characterId: 'sam',
            text: 'I found an old printed Work Instruction from 2018 on the shop floor! Is that bad?',
            emotion: 'concerned',
          },
          {
            characterId: 'nova',
            text: 'YES! Uncontrolled, obsolete documents cause operators to make parts to outdated revisions! Clause 7.5.3 requires strict distribution, access, retrieval, and revision control!',
            soundEffect: 'STAMP OBSOLETE!',
            emotion: 'strict',
          },
        ],
        keyTakeaway: 'Document control ensures the right version of the right document is in the right hands at the right time.',
      },
    ],
    theorySections: [
      {
        heading: '1. Clause 7.1: Resources & Calibration (7.1.5)',
        content: `Organizations must determine and provide resources needed for QMS establishment, implementation, maintenance, and continual improvement.`,
        bulletPoints: [
          'People (7.1.2), Infrastructure (7.1.3), Environment for process operation (7.1.4).',
          'Clause 7.1.5 Measurement Traceability: Measuring equipment must be calibrated against national/international standards (NIST, ISO) at specified intervals.',
          'Crucial Action: If equipment is found out of calibration, evaluate and record the validity of prior inspection results!',
        ],
        isoClauseReference: 'ISO 9001:2015 Clause 7.1.5',
      },
      {
        heading: '2. Clause 7.2 & 7.3: Competence & Awareness',
        content: `Competence ensures personnel affecting quality performance are qualified based on education, training, or experience. Awareness ensures staff understand their role in quality.`,
        bulletPoints: [
          'Clause 7.2 Competence: Identify needed skills, provide training or actions to acquire them, and retain documented evidence.',
          'Clause 7.3 Awareness: Personnel must be aware of Quality Policy, relevant Quality Objectives, their contribution to QMS effectiveness, and implications of NOT conforming.',
        ],
        isoClauseReference: 'ISO 9001:2015 Clause 7.2 & 7.3',
      },
      {
        heading: '3. Clause 7.5: Documented Information',
        content: `ISO 9001:2015 replaced terms like "documents" and "records" with the unified term Documented Information.`,
        bulletPoints: [
          'Creating & Updating (7.5.2): Identification, format, review, and approval for suitability.',
          'Control of Documented Information (7.5.3): Available, suitable for use, protected against loss of confidentiality/integrity, controlled distribution, storage, retention, and change control.',
        ],
      },
    ],
    interactiveExercise: {
      type: 'scenario_decision',
      title: 'Support Clause Detective',
      instruction: 'Match each real shop floor violation to its precise ISO 9001 sub-clause!',
      data: [
        { label: 'Micrometer caliper used for final inspection has no calibration tag and no record of verification.', correctCategory: 'Clause 7.1.5 (Monitoring & Measuring Resources)' },
        { label: 'Assembly operator does not know what the Quality Policy is or how their work affects customer defect rate.', correctCategory: 'Clause 7.3 (Awareness)' },
        { label: 'A worker is operating a laser cutter without any training record logged in HR files.', correctCategory: 'Clause 7.2 (Competence)' },
        { label: 'Shop floor operator is using Revision B drawing while engineering released Revision D electronically.', correctCategory: 'Clause 7.5.3 (Control of Documented Info)' },
      ],
    },
    quiz: [
      {
        id: 'q5_1',
        clauseRef: '7.1.5',
        question: 'During an audit, you discover a torque wrench used on critical flight control assemblies was dropped and its calibration expired 3 months ago. What MUST the organization do under Clause 7.1.5.2?',
        options: [
          {
            id: 'a',
            text: 'Simply put a new sticker on it and pretend nothing happened.',
            isCorrect: false,
            explanation: 'Falsifying records is fraud and a massive audit breach.',
          },
          {
            id: 'b',
            text: 'Assess and record the validity of previous measurement results for assemblies passed with that torque wrench.',
            isCorrect: true,
            explanation: 'Correct! When measurement equipment is invalid/expired, you MUST re-evaluate past inspection validity.',
          },
          {
            id: 'c',
            text: 'Throw the wrench away without checking past products.',
            isCorrect: false,
            explanation: 'Disposing of the tool leaves compromised products uninspected in the market.',
          },
          {
            id: 'd',
            text: 'Fire the operator who noticed the issue.',
            isCorrect: false,
            explanation: 'Violates engagement of people and basic ethics.',
          },
        ],
      },
      {
        id: 'q5_2',
        clauseRef: '7.5',
        question: 'What is the main requirement for controlling documented information under Clause 7.5.3?',
        options: [
          {
            id: 'a',
            text: 'All documents must be printed on pink paper.',
            isCorrect: false,
            explanation: 'ISO standard is format-neutral.',
          },
          {
            id: 'b',
            text: 'Documents must be available where needed, protected, and controlled for distribution, revision, retention, and disposition.',
            isCorrect: true,
            explanation: 'Exact requirement of Clause 7.5.3!',
          },
          {
            id: 'c',
            text: 'Documents must never be updated once written.',
            isCorrect: false,
            explanation: 'Documents must evolve through controlled revision management.',
          },
          {
            id: 'd',
            text: 'Only top management is allowed to read work instructions.',
            isCorrect: false,
            explanation: 'Work instructions must be accessible to operators performing the work.',
          },
        ],
      },
    ],
  },

  // CHAPTER 6
  {
    id: 6,
    title: 'Clause 8: Operation & Delivery',
    subtitle: 'Operational Control, Design Gates, Supplier Audits & Release',
    clause: '8',
    estimatedMinutes: 6,
    comicPanels: [
      {
        id: 'c6_p1',
        title: 'PANEL 1: THE DESIGN REVIEW GATE (8.3)',
        bgStyle: 'yellow',
        dialogues: [
          {
            characterId: 'kai',
            text: 'I designed a new high-speed motor! I skipped design verification and validation because I know it works in my head!',
            emotion: 'happy',
          },
          {
            characterId: 'nova',
            text: 'WHAAAT?! Clause 8.3 requires formal Design Controls: Design Inputs -> Design Reviews -> Design Verification (math/tests match inputs) -> Design Validation (works in real environment)!',
            soundEffect: 'STOP ENGINE!',
            emotion: 'strict',
          },
        ],
        clauseHighlight: 'Design Verification = Building product right | Design Validation = Building right product for customer environment!',
      },
      {
        id: 'c6_p2',
        title: 'PANEL 2: SUPPLIER CONTROL (8.4)',
        bgStyle: 'cyan',
        dialogues: [
          {
            characterId: 'sam',
            text: 'I bought 10,000 cheap microcontrollers from an unapproved pop-up website because they had a flash sale!',
            emotion: 'thoughtful',
          },
          {
            characterId: 'nova',
            text: 'HALT! Clause 8.4 mandates that external providers MUST be evaluated, selected, monitored, and re-evaluated based on their ability to provide conforming processes or products!',
            soundEffect: 'DENIED!',
            emotion: 'strict',
          },
        ],
        keyTakeaway: 'Unvetted external suppliers contaminate your entire production pipeline.',
      },
      {
        id: 'c6_p3',
        title: 'PANEL 3: CONTROL OF NONCONFORMING OUTPUTS (8.7)',
        bgStyle: 'rose',
        dialogues: [
          {
            characterId: 'maya',
            text: 'We found 50 cracked gearboxes at final inspection! Should we just slip them into the shipping container and hope the customer doesn’t notice?',
            emotion: 'concerned',
          },
          {
            characterId: 'nova',
            text: 'ABSOLUTELY NOT! Clause 8.7 mandates IMMEDIATE identification, physical segregation/quarantine, and authorized disposition (Scrap, Rework, Return)!',
            soundEffect: 'RED TAG QUARANTINE!',
            emotion: 'strict',
          },
        ],
        keyTakeaway: 'Never release nonconforming product without documented customer concession or full authorized rework.',
      },
    ],
    theorySections: [
      {
        heading: '1. Clause 8.1 & 8.2: Operational Planning & Customer Requirements',
        content: `Organization must plan, implement, and control operational processes needed to meet product/service requirements.`,
        bulletPoints: [
          'Determining product requirements, acceptance criteria, and needed resources.',
          'Review of requirements (8.2.3): Confirming capability to meet customer specs BEFORE committing to supply (contract review).',
        ],
        isoClauseReference: 'ISO 9001:2015 Clause 8.1 & 8.2',
      },
      {
        heading: '2. Clause 8.3: Design & Development Controls',
        content: `A structured 6-stage framework required whenever an organization designs original products/services:`,
        bulletPoints: [
          '8.3.2 Planning: Stages, reviews, verification, validation, responsibilities.',
          '8.3.3 Inputs: Functional, performance, regulatory, and historical specs.',
          '8.3.4 Controls: Reviews (evaluating results), Verification (ensuring outputs meet inputs), Validation (ensuring product meets intended real-use conditions).',
          '8.3.5 Outputs & 8.3.6 Changes: Documented design outputs and strict change control.',
        ],
        isoClauseReference: 'ISO 9001:2015 Clause 8.3',
      },
      {
        heading: '3. Clause 8.4, 8.5, 8.6 & 8.7: Production, Release & Nonconformance',
        content: `Controlling raw material acquisition, production, traceability, release, and bad outputs.`,
        bulletPoints: [
          '8.4 External Providers: Approved Supplier List (ASL) and incoming verification.',
          '8.5.2 Identification & Traceability: Tracking serial/lot numbers through production.',
          '8.6 Release of Products: Authorized sign-off before shipping to customer.',
          '8.7 Nonconforming Outputs: Red-tagging, quarantining, and documenting disposition.',
        ],
      },
    ],
    interactiveExercise: {
      type: 'scenario_decision',
      title: 'Operational Gatekeeper Challenge',
      instruction: 'Decide the correct ISO 8 action for each shop floor event.',
      data: [
        { label: 'Customer sends a change order asking for tighter bolt tolerance on pending order.', correctCategory: 'Clause 8.2.3 (Review of Requirements before commitment)' },
        { label: 'Testing a prototype in extreme cold chamber to verify it operates at -40°C as designed.', correctCategory: 'Clause 8.3.4 (Design Validation)' },
        { label: 'Finding a batch of misaligned circuit boards on assembly line.', correctCategory: 'Clause 8.7 (Quarantine & Control of Nonconforming Output)' },
        { label: 'Checking incoming steel bar stock against supplier Certificate of Conformance.', correctCategory: 'Clause 8.4.3 (Verification of Externally Provided Process)' },
      ],
    },
    quiz: [
      {
        id: 'q6_1',
        clauseRef: '8.3.4',
        question: 'What is the crucial distinction between Design Verification and Design Validation under Clause 8.3.4?',
        options: [
          {
            id: 'a',
            text: 'Verification confirms outputs meet design inputs (math/specs); Validation confirms product meets real user needs in intended operational environment.',
            isCorrect: true,
            explanation: 'Spot on! Verification = "Did we build it right according to specs?" Validation = "Did we build the right product for real user conditions?"',
          },
          {
            id: 'b',
            text: 'Verification is done by customers; Validation is done by sales staff.',
            isCorrect: false,
            explanation: 'Incorrect; both are internal QMS design control stages.',
          },
          {
            id: 'c',
            text: 'Verification happens after product is destroyed; Validation happens before design begins.',
            isCorrect: false,
            explanation: 'Incorrect order and definition.',
          },
          {
            id: 'd',
            text: 'There is no difference between them under ISO 9001.',
            isCorrect: false,
            explanation: 'They are two distinct, mandatory design control sub-requirements.',
          },
        ],
      },
      {
        id: 'q6_2',
        clauseRef: '8.7',
        question: 'A batch of finished drone motors fails final spin testing. Can Titan Dynamics ship them to the customer if the customer has NOT granted a written concession?',
        options: [
          {
            id: 'a',
            text: 'Yes, if the delivery deadline is today.',
            isCorrect: false,
            explanation: 'Deadlines never override quality non-conformance controls.',
          },
          {
            id: 'b',
            text: 'No! Clause 8.7 prohibits release of nonconforming product unless authorized by relevant authority or customer concession.',
            isCorrect: true,
            explanation: 'Correct! Shipping unapproved nonconforming product without concession violates Clause 8.7.',
          },
          {
            id: 'c',
            text: 'Yes, if the CEO orally says "ship it anyway".',
            isCorrect: false,
            explanation: 'Concession requires documented authorization and customer agreement if nonconformity affects requirements.',
          },
          {
            id: 'd',
            text: 'Only if they reduce the price by 5%.',
            isCorrect: false,
            explanation: 'Discounting does not resolve technical non-conformity.',
          },
        ],
      },
    ],
  },

  // CHAPTER 7
  {
    id: 7,
    title: 'Clause 9: Performance Evaluation',
    subtitle: 'KPIs, Customer Satisfaction, Internal Audit & Management Review',
    clause: '9',
    estimatedMinutes: 6,
    comicPanels: [
      {
        id: 'c7_p1',
        title: 'PANEL 1: MEASURING REAL PERFORMANCE (9.1)',
        bgStyle: 'emerald',
        dialogues: [
          {
            characterId: 'maya',
            text: 'No customers have called to scream at us this month, so customer satisfaction must be 100%, right?',
            emotion: 'happy',
          },
          {
            characterId: 'nova',
            text: 'WRONG! Clause 9.1.2 explicitly states that lack of complaints does NOT equal high customer satisfaction! You must actively monitor customer perceptions and feedback trends!',
            soundEffect: 'SURVEY DATA IN!',
            emotion: 'heroic',
          },
        ],
        keyTakeaway: 'Proactive customer perception tracking beats passive reliance on silence.',
      },
      {
        id: 'c7_p2',
        title: 'PANEL 2: THE INTERNAL AUDIT VANGUARD (9.2)',
        bgStyle: 'yellow',
        dialogues: [
          {
            characterId: 'sam',
            text: 'Can I perform an internal audit on my own procurement department?',
            emotion: 'curious',
          },
          {
            characterId: 'nova',
            text: 'NEVER! Clause 9.2.2 mandates that auditors must select auditors and conduct audits to ensure OBJECTIVITY and IMPARTIALITY! You cannot audit your own work!',
            soundEffect: 'OBJECTION!',
            emotion: 'strict',
          },
        ],
        clauseHighlight: 'Clause 9.2: Internal auditors must be objective and impartial!',
      },
      {
        id: 'c7_p3',
        title: 'PANEL 3: THE HIGH COUNCIL (MANAGEMENT REVIEW 9.3)',
        bgStyle: 'cyan',
        dialogues: [
          {
            characterId: 'victor',
            text: 'What do we discuss in Management Review meetings?',
            emotion: 'thoughtful',
          },
          {
            characterId: 'nova',
            text: 'Clause 9.3 requires mandatory inputs: Audit results, CSAT scores, objective progress, supplier performance, non-conformities/CAPA, and resource adequacy! Outputting concrete improvement decisions!',
            soundEffect: 'EXECUTIVE SUMMIT!',
            emotion: 'heroic',
          },
        ],
        keyTakeaway: 'Management Review is where data transforms into executive strategy.',
      },
    ],
    theorySections: [
      {
        heading: '1. Clause 9.1: Monitoring, Measurement, Analysis & Evaluation',
        content: `Organizations must determine what needs to be monitored and measured, methods used, and when results are analyzed.`,
        bulletPoints: [
          'Clause 9.1.2 Customer Satisfaction: Actively gather data on customer perception (surveys, meeting notes, warranty claims, market share).',
          'Clause 9.1.3 Analysis & Evaluation: Analyze data to evaluate product conformity, customer satisfaction, QMS performance, planning effectiveness, and risk mitigation.',
        ],
        isoClauseReference: 'ISO 9001:2015 Clause 9.1',
      },
      {
        heading: '2. Clause 9.2: Internal Audit Program',
        content: `Internal audits must be conducted at planned intervals to verify QMS conforms to organization’s requirements and ISO 9001, and is effectively implemented.`,
        bulletPoints: [
          'Plan, establish, implement, and maintain an audit program (frequency, methods, responsibilities, planning, reporting).',
          'Selection of Auditors: Must be objective, trained, and impartial (cannot audit own work).',
          'Reporting: Ensure results are reported to relevant management and corrective actions taken without undue delay.',
        ],
        isoClauseReference: 'ISO 9001:2015 Clause 9.2',
      },
      {
        heading: '3. Clause 9.3: Management Review',
        content: `Top management must review the organization’s QMS at planned intervals to ensure continuing suitability, adequacy, alignment, and effectiveness.`,
        bulletPoints: [
          'Mandatory Inputs (9.3.2): Status of prior actions, changes in issues/context, performance trends (CSAT, audit results, non-conformities, supplier performance), resource adequacy, risk effectiveness.',
          'Mandatory Outputs (9.3.3): Decisions on improvement opportunities, QMS change needs, and resource allocations.',
        ],
      },
    ],
    interactiveExercise: {
      type: 'scenario_decision',
      title: 'Audit & Evaluation Master',
      instruction: 'Evaluate compliance for each Clause 9 scenario.',
      data: [
        { label: 'Purchasing Manager audits the Purchasing department records during internal audit week.', correctCategory: 'Non-compliant: Breaks Auditor Impartiality (Clause 9.2.2)' },
        { label: 'Top Management holds semi-annual Management Review reviewing CSAT, internal audit findings, and scrap trends.', correctCategory: 'Fully Compliant (Clause 9.3)' },
        { label: 'Quality Dept assumes customers are happy because complaint box had zero letters.', correctCategory: 'Non-compliant: Passive assumptions violate Clause 9.1.2' },
        { label: 'Internal Auditor logs Nonconformity Report (NCR) when SOP step is skipped.', correctCategory: 'Fully Compliant (Clause 9.2)' },
      ],
    },
    quiz: [
      {
        id: 'q7_1',
        clauseRef: '9.2.2',
        question: 'Why does Clause 9.2.2 strictly forbid employees from auditing their own direct work during an internal audit?',
        options: [
          {
            id: 'a',
            text: 'To save time during audit week.',
            isCorrect: false,
            explanation: 'Time saving is not the purpose.',
          },
          {
            id: 'b',
            text: 'To ensure absolute objectivity, independence, and impartiality in audit findings.',
            isCorrect: true,
            explanation: 'Correct! Self-auditing introduces cognitive bias and destroys audit independence.',
          },
          {
            id: 'c',
            text: 'Because employees do not know how their own job works.',
            isCorrect: false,
            explanation: 'Employees know their job best, but objectivity requires an external eye.',
          },
          {
            id: 'd',
            text: 'Because internal audits must be performed by government officers only.',
            isCorrect: false,
            explanation: 'Internal audits are conducted by qualified internal personnel or hired objective auditors.',
          },
        ],
      },
      {
        id: 'q7_2',
        clauseRef: '9.3',
        question: 'Which of the following is a mandatory output of a Management Review meeting under Clause 9.3.3?',
        options: [
          {
            id: 'a',
            text: 'Decisions on improvement opportunities and any need for changes to the QMS.',
            isCorrect: true,
            explanation: 'Exact requirement of Clause 9.3.3!',
          },
          {
            id: 'b',
            text: 'Automatic firing of all low-performing staff.',
            isCorrect: false,
            explanation: 'ISO 9001 emphasizes competence development and process improvement, not punitive firing.',
          },
          {
            id: 'c',
            text: 'A press release sent to newspaper headlines.',
            isCorrect: false,
            explanation: 'Management Review outputs are internal strategic decisions.',
          },
          {
            id: 'd',
            text: 'A list of employee personal hobbies.',
            isCorrect: false,
            explanation: 'Irrelevant to QMS.',
          },
        ],
      },
    ],
  },

  // CHAPTER 8
  {
    id: 8,
    title: 'Clause 10: Continual Improvement & CAPA',
    subtitle: 'NC Classification, 5-Whys Root Cause & Continuous Improvement',
    clause: '10',
    estimatedMinutes: 6,
    comicPanels: [
      {
        id: 'c8_p1',
        title: 'PANEL 1: DON’T JUST SLAP A BAND-AID! (10.2)',
        bgStyle: 'rose',
        dialogues: [
          {
            characterId: 'victor',
            text: 'When a part breaks, we just wipe off the grease and ship a replacement. Quick fix done!',
            emotion: 'thoughtful',
          },
          {
            characterId: 'nova',
            text: 'THAT IS A CORRECTION, NOT A CORRECTIVE ACTION! Clause 10.2 requires you to eliminate the ROOT CAUSE so the nonconformity NEVER recurs!',
            soundEffect: 'EXPLOSION!',
            emotion: 'strict',
          },
        ],
        keyTakeaway: 'Correction = Fixing immediate symptom | Corrective Action (CAPA) = Eliminating root cause permanently.',
      },
      {
        id: 'c8_p2',
        title: 'PANEL 2: THE 5-WHYS ROOT CAUSE DETECTIVE',
        bgStyle: 'yellow',
        dialogues: [
          {
            characterId: 'maya',
            text: 'How do we find the true root cause when a robotic arm fails on the line?',
            emotion: 'curious',
          },
          {
            characterId: 'nova',
            text: 'Use the 5-Whys methodology! Why did machine stop? Overload fuse blew. Why? Bearing wasn’t lubricated. Why? Preventive maintenance schedule was skipped. Why? No automated reminder set! THAT is the root cause!',
            soundEffect: 'LIGHTNING DISCOVERY!',
            emotion: 'heroic',
          },
        ],
        clauseHighlight: 'Clause 10.2.1: Evaluate need for action to eliminate causes of nonconformity!',
      },
      {
        id: 'c8_p3',
        title: 'PANEL 3: CONTINUAL IMPROVEMENT (10.3)',
        bgStyle: 'emerald',
        dialogues: [
          {
            characterId: 'kai',
            text: 'Once we pass our audit, can we relax and leave the QMS untouched for 3 years?',
            emotion: 'happy',
          },
          {
            characterId: 'nova',
            text: 'NEVER! Clause 10.3 mandates continual improvement of suitability, adequacy, and effectiveness of the QMS! Quality is a relentless pursuit of excellence!',
            soundEffect: 'VICTORY BANNER!',
            emotion: 'heroic',
          },
        ],
        keyTakeaway: 'Continual improvement turns standard compliance into world-class competitive advantage.',
      },
    ],
    theorySections: [
      {
        heading: '1. Clause 10.1 & 10.2: Nonconformity & Corrective Action (CAPA)',
        content: `When a nonconformity occurs (including customer complaints), the organization MUST:`,
        bulletPoints: [
          'React immediately: Take action to control and correct it (Immediate Correction) & deal with consequences.',
          'Evaluate need for action: Analyze nonconformity, determine root cause (5 Whys / Fishbone), and check if similar NCs exist elsewhere.',
          'Implement Corrective Action: Fix root cause.',
          'Review Effectiveness: Verify if the corrective action actually prevented recurrence.',
          'Update Risks & Opportunities and make QMS changes if necessary.',
        ],
        isoClauseReference: 'ISO 9001:2015 Clause 10.2',
      },
      {
        heading: '2. Audit Findings Classification: Major NC vs Minor NC vs OFI',
        content: `Understanding how lead auditors classify findings during audits:`,
        bulletPoints: [
          'Major Nonconformity (Major NC): Complete breakdown of a mandatory clause, total absence of a required process, or immediate risk of shipping nonconforming product.',
          'Minor Nonconformity (Minor NC): Single isolated lapse or procedural slip that does not compromise overall QMS integrity or risk delivery.',
          'Opportunity for Improvement (OFI): Conforming practice that could be further optimized.',
        ],
      },
      {
        heading: '3. Clause 10.3: Continual Improvement (Kaizen)',
        content: `Organizations must continually improve the suitability, adequacy, and effectiveness of the QMS by analyzing results of performance evaluation, audit outputs, and management reviews.`,
        bulletPoints: [
          'Using PDCA loops across every process.',
          'Embedding small Kaizen improvements systematically.',
          'Leveraging lessons learned to prevent future failures.',
        ],
      },
    ],
    interactiveExercise: {
      type: 'scenario_decision',
      title: 'NC Finding Classifier',
      instruction: 'Classify each audit observation into Major NC, Minor NC, or OFI.',
      data: [
        { label: 'No internal audits have been performed for 2 years across all departments.', correctCategory: 'Major NC' },
        { label: 'One calibration record out of 250 tools was missing a supervisor sign-off date.', correctCategory: 'Minor NC' },
        { label: 'Recommending replacing paper sign-in sheets with RFID badge scanners for training logs.', correctCategory: 'OFI' },
        { label: 'Top Management has completely abolished the Quality Policy and cancelled Management Reviews.', correctCategory: 'Major NC' },
      ],
    },
    quiz: [
      {
        id: 'q8_1',
        clauseRef: '10.2',
        question: 'What is the primary difference between a "Correction" and a "Corrective Action"?',
        options: [
          {
            id: 'a',
            text: 'Correction fixes the immediate nonconformity symptom; Corrective Action eliminates the underlying root cause to prevent recurrence.',
            isCorrect: true,
            explanation: 'Spot on! Scrapping a bad part is Correction; changing the machine program so it never cuts wrong again is Corrective Action.',
          },
          {
            id: 'b',
            text: 'Correction is done by auditors; Corrective Action is done by customers.',
            isCorrect: false,
            explanation: 'Both are performed by the organization.',
          },
          {
            id: 'c',
            text: 'There is no difference; they are synonyms.',
            isCorrect: false,
            explanation: 'ISO 9001 draws a fundamental distinction between immediate fix and root cause elimination.',
          },
          {
            id: 'd',
            text: 'Correction is optional; Corrective action is forbidden.',
            isCorrect: false,
            explanation: 'Incorrect.',
          },
        ],
      },
      {
        id: 'q8_2',
        clauseRef: '10.2.1',
        question: 'After implementing a Corrective Action for a major assembly line failure, what final step does Clause 10.2.1(d) strictly require?',
        options: [
          {
            id: 'a',
            text: 'Review the effectiveness of any corrective action taken.',
            isCorrect: true,
            explanation: 'Exact requirement! You must verify after time has passed that the issue has NOT recurred.',
          },
          {
            id: 'b',
            text: 'Immediately close all company operations.',
            isCorrect: false,
            explanation: 'Irrelevant.',
          },
          {
            id: 'c',
            text: 'Burn all prior production logs.',
            isCorrect: false,
            explanation: 'Document destruction breaks document control rules.',
          },
          {
            id: 'd',
            text: 'Double product prices.',
            isCorrect: false,
            explanation: 'Irrelevant.',
          },
        ],
      },
    ],
  },
];
