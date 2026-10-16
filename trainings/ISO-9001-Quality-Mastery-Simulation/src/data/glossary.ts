import { GlossaryTerm } from '../types';

export const ISO_GLOSSARY: GlossaryTerm[] = [
  // Principles
  {
    term: 'Customer Focus (QMP 1)',
    category: 'Principle',
    shortDef: 'The primary focus of quality management is to meet customer requirements and exceed expectations.',
    comicExplanation: 'Without happy customers, even the sleekest superhero gadget is useless inventory!',
    example: 'Measuring Customer Satisfaction Score (CSAT) and capturing net promoter feedback regularly.',
  },
  {
    term: 'Leadership (QMP 2)',
    category: 'Principle',
    shortDef: 'Leaders at all levels establish unity of purpose and direction and create conditions for engagement.',
    comicExplanation: 'The CEO cannot hide behind a desk! Quality flows from top management down.',
    example: 'CEO actively setting Quality Policy and committing resources to quality objectives.',
  },
  {
    term: 'Engagement of People (QMP 3)',
    category: 'Principle',
    shortDef: 'Competent, empowered and engaged people at all levels are essential to enhance value.',
    comicExplanation: 'An ISO system is made by people for people, not dust-collecting binders!',
    example: 'Cross-training shop-floor technicians and rewarding process improvement ideas.',
  },
  {
    term: 'Process Approach (QMP 4)',
    category: 'Principle',
    shortDef: 'Consistent and predictable results are achieved when activities are understood as interrelated processes.',
    comicExplanation: 'Think of the company as an assembly gear line: Input -> Process -> Output -> Feedback loop.',
    example: 'Turtle diagrams mapping inputs, outputs, resources, and KPIs for purchase-to-delivery.',
  },
  {
    term: 'Improvement (QMP 5)',
    category: 'Principle',
    shortDef: 'Successful organizations have an ongoing focus on improvement (Kaizen).',
    comicExplanation: 'Perfection is a moving target! Small continuous improvements beat stagnant status quo.',
    example: 'Executing Plan-Do-Check-Act cycles every quarter across all operational departments.',
  },
  {
    term: 'Evidence-based Decision Making (QMP 6)',
    category: 'Principle',
    shortDef: 'Decisions based on the analysis and evaluation of data are more likely to produce desired results.',
    comicExplanation: 'Don’t rely on gut feelings! Bring real metrics, charts, and facts to the table.',
    example: 'Analyzing scrap rate data trends before buying new CNC cutting equipment.',
  },
  {
    term: 'Relationship Management (QMP 7)',
    category: 'Principle',
    shortDef: 'For sustained success, organizations manage their relationships with interested parties like suppliers.',
    comicExplanation: 'Your suppliers are your sidekicks! If they fail, your superhero mission fails.',
    example: 'Conducting annual key supplier performance evaluations and joint development reviews.',
  },

  // Clause 4
  {
    term: 'Clause 4.1 - Understanding Organization Context',
    clause: '4.1',
    category: 'Requirement',
    shortDef: 'Determine external and internal issues relevant to purpose and strategic direction.',
    comicExplanation: 'Scanning the horizon! What market shifts, laws, tech changes, or internal culture impact us?',
    example: 'SWOT analysis tracking new environmental regulations and supply chain inflation.',
  },
  {
    term: 'Clause 4.2 - Interested Parties',
    clause: '4.2',
    category: 'Requirement',
    shortDef: 'Identify relevant interested parties (stakeholders) and their expectations.',
    comicExplanation: 'Who cares about your work? Customers, regulators, shareholders, employees, suppliers!',
    example: 'Mapping compliance obligations for ISO accreditation bodies and local safety agencies.',
  },
  {
    term: 'Clause 4.3 - Scope of the QMS',
    clause: '4.3',
    category: 'Requirement',
    shortDef: 'Determine boundaries and applicability of the Quality Management System.',
    comicExplanation: 'Drawing your superhero domain map! What facilities, products, and processes are covered?',
    example: 'Scope statement: "Design, manufacture, and servicing of high-precision aerospace valves in Facility A."',
  },

  // Clause 5
  {
    term: 'Clause 5.1 - Leadership & Commitment',
    clause: '5.1',
    category: 'Requirement',
    shortDef: 'Top management must demonstrate leadership by taking accountability for QMS effectiveness.',
    comicExplanation: 'Top Bosses must lead the Quality Vanguard—delegating quality to an admin clerk is a Major NC!',
    example: 'CEO leading quarterly QMS reviews and allocating funds for new testing tools.',
  },
  {
    term: 'Clause 5.2 - Quality Policy',
    clause: '5.2',
    category: 'Requirement',
    shortDef: 'Establish, implement, and maintain a documented quality policy appropriate to purpose.',
    comicExplanation: 'Your QMS Battle Anthem! Needs customer focus, continuous improvement, and compliance promises.',
    example: 'Framed, communicated policy available to public and staff, linked to strategic goals.',
  },

  // Clause 6
  {
    term: 'Clause 6.1 - Actions to Address Risks & Opportunities',
    clause: '6.1',
    category: 'Requirement',
    shortDef: 'Plan actions to address risks and opportunities to ensure QMS achieves intended outcomes.',
    comicExplanation: 'Risk-Based Thinking! Anticipate villain traps before falling into them.',
    example: 'Risk matrix evaluating single-source supplier risk and creating secondary supplier fallback.',
  },
  {
    term: 'Clause 6.2 - Quality Objectives',
    clause: '6.2',
    category: 'Requirement',
    shortDef: 'Establish SMART quality objectives at relevant functions and levels.',
    comicExplanation: 'Clear targets! Must be Specific, Measurable, Achievable, Relevant, and Time-bound.',
    example: 'Target: "Reduce customer defect return rate from 1.8% to under 0.5% by Q4."',
  },

  // Clause 7
  {
    term: 'Clause 7.1.5 - Monitoring & Measuring Resources (Calibration)',
    clause: '7.1.5',
    category: 'Requirement',
    shortDef: 'Ensure measuring equipment is calibrated or verified against NIST/ISO traceable standards.',
    comicExplanation: 'If your ruler is wrong, your whole skyscraper leans over! Keep tools calibrated.',
    example: 'Digital calipers checked every 6 months against accredited standards with valid stickers.',
  },
  {
    term: 'Clause 7.2 - Competence',
    clause: '7.2',
    category: 'Requirement',
    shortDef: 'Determine necessary competence of persons doing work affecting quality performance.',
    comicExplanation: 'Trained sidekicks only! Verify education, training, and skill records before assigning tasks.',
    example: 'Skills matrix log confirming certified solderers operate circuit assembly lines.',
  },
  {
    term: 'Clause 7.5 - Documented Information',
    clause: '7.5',
    category: 'Requirement',
    shortDef: 'Control creation, updating, approval, distribution, retention, and revision of QMS records.',
    comicExplanation: 'Say what you do, do what you say, prove it with controlled documents!',
    example: 'Strict document revision control (v1.0 -> v1.1) preventing obsolete work instructions on shop floor.',
  },

  // Clause 8
  {
    term: 'Clause 8.3 - Design & Development of Products/Services',
    clause: '8.3',
    category: 'Requirement',
    shortDef: 'Establish design planning, inputs, controls (reviews/verifications/validations), outputs, and changes.',
    comicExplanation: ' Blueprint to Reality! Inputs -> Prototype Verification -> Production Validation.',
    example: 'Peer review gate meeting before releasing new medical device CAD file to manufacturing.',
  },
  {
    term: 'Clause 8.4 - Control of Externally Provided Processes (Suppliers)',
    clause: '8.4',
    category: 'Requirement',
    shortDef: 'Evaluate, select, monitor performance, and re-evaluate external providers.',
    comicExplanation: 'Don’t buy raw titanium from an unvetted vendor in a dark alley!',
    example: 'Approved Supplier List (ASL) with incoming inspection verification for all critical parts.',
  },
  {
    term: 'Clause 8.7 - Control of Nonconforming Outputs',
    clause: '8.7',
    category: 'Requirement',
    shortDef: 'Identify and control outputs that do not conform to requirements to prevent unintended delivery.',
    comicExplanation: 'QUARANTINE! Red-tag defective parts immediately so nobody accidentally ships them.',
    example: 'Physical quarantine bin locked with red tag and documented disposition record (Scrap/Rework).',
  },

  // Clause 9
  {
    term: 'Clause 9.2 - Internal Audit',
    clause: '9.2',
    category: 'Requirement',
    shortDef: 'Conduct internal audits at planned intervals to verify QMS conforms to requirements.',
    comicExplanation: 'Superhero self-check! Objective internal auditors inspect processes impartially.',
    example: 'Annual internal audit schedule covering all departments with formal non-conformity reports.',
  },
  {
    term: 'Clause 9.3 - Management Review',
    clause: '9.3',
    category: 'Requirement',
    shortDef: 'Top management must review QMS performance at planned intervals to ensure suitability.',
    comicExplanation: 'The High Council Meeting! Top brass reviews audit results, KPIs, customer complaints, and budget.',
    example: 'Bi-annual executive summit logging decisions on quality improvements and resource changes.',
  },

  // Clause 10
  {
    term: 'Clause 10.2 - Nonconformity and Corrective Action (CAPA)',
    clause: '10.2',
    category: 'Requirement',
    shortDef: 'React to nonconformity, take action to control/correct it, eliminate root cause, and review effectiveness.',
    comicExplanation: 'Don’t just slap a band-aid! Dig 5 Whys deep to destroy the root cause permanently.',
    example: 'Corrective Action Request (CAR) changing machine maintenance schedule after bearing failure.',
  },
  {
    term: 'Major Nonconformity (Major NC)',
    category: 'Audit',
    shortDef: 'Total breakdown or absence of a mandatory ISO 9001 clause requirement, or severe risk to customer.',
    comicExplanation: 'RED ALERT! A critical flaw that stops certification cold.',
    example: 'Complete lack of calibration for all test equipment across production facility.',
  },
  {
    term: 'Minor Nonconformity (Minor NC)',
    category: 'Audit',
    shortDef: 'Isolated lapse or single procedural failure that does not destroy QMS integrity or risk customer output.',
    comicExplanation: 'YELLOW WARNING! A single slip-up needing fix, but system is still structurally standing.',
    example: 'One operator using an un-stamped training record while all 49 others are fully documented.',
  },
  {
    term: 'Opportunity for Improvement (OFI)',
    category: 'Audit',
    shortDef: 'Observation where process conforms to clause requirement but could be optimized.',
    comicExplanation: 'SUGGESTION BOX! Not a violation, but a clever tip to level up performance.',
    example: 'Suggesting digital barcode scanning instead of manual paper logs to reduce data entry typos.',
  },
];
