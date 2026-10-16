import { ExamQuestion } from '../types';

export const ISO_EXAM_QUESTIONS: ExamQuestion[] = [
  // --- CLAUSE 4: CONTEXT OF THE ORGANIZATION (Questions 1 - 15) ---
  {
    id: 1,
    question: 'During an external ISO 22301 audit, Auditor Alice asks for proof that top management is committed to the BCMS. Which of the following provides the strongest audit evidence according to Clause 5.1?',
    clauseRef: 'Clause 5.1 - Leadership & Commitment',
    options: [
      { key: 'A', text: 'An email from the IT manager stating that the CEO likes business continuity.', isCorrect: false, explanation: 'Informal emails from mid-managers do not constitute formal top management commitment.' },
      { key: 'B', text: 'Approved BC Policy signed by the CEO, documented resource allocation, and evidence of management participation in BC reviews.', isCorrect: true, explanation: 'ISO 22301 Clause 5.1 requires documented policy approval, provision of resources, and active top management participation.' },
      { key: 'C', text: 'A copy of the server backup schedule generated automatically by the IT software.', isCorrect: false, explanation: 'Server backup logs demonstrate technical backups, not top management leadership.' },
      { key: 'D', text: 'A verbal statement from the receptionist that safety posters are hanging in the hallway.', isCorrect: false, explanation: 'Verbal statements without documentary evidence fail audit standards.' }
    ]
  },
  {
    id: 2,
    question: 'When defining the scope of the BCMS under Clause 4.3, what is the organization strictly required to do?',
    clauseRef: 'Clause 4.3 - Scope of the BCMS',
    options: [
      { key: 'A', text: 'Include every single subsidiary, cafeteria, and vendor worldwide regardless of relevance.', isCorrect: false, explanation: 'Organizations can define scope boundaries based on critical products, services, and locations.' },
      { key: 'B', text: 'Document and make available the BCMS scope, explicitly stating included/excluded parts and justifying exclusions.', isCorrect: true, explanation: 'ISO 22301 Clause 4.3 requires the scope to be available as documented information with clear boundary justifications.' },
      { key: 'C', text: 'Keep the BCMS scope secret from external auditors to prevent leaks.', isCorrect: false, explanation: 'BCMS scope must be documented and available to interested parties and auditors.' },
      { key: 'D', text: 'Change the scope daily based on weather forecasts.', isCorrect: false, explanation: 'Scope must be stable and formally reviewed.' }
    ]
  },
  {
    id: 3,
    question: 'GlobalTech operates a multi-tenant SaaS platform. When analyzing internal and external issues under Clause 4.1 (Context of the Organization), which factor is most relevant?',
    clauseRef: 'Clause 4.1 - Understanding Organization & Context',
    options: [
      { key: 'A', text: 'The favorite coffee flavor of the office manager.', isCorrect: false, explanation: 'Office coffee is irrelevant to organizational context and business continuity.' },
      { key: 'B', text: 'Regulatory data residency laws, cloud provider SLA dependencies, and cyber threat landscapes.', isCorrect: true, explanation: 'Clause 4.1 requires identifying relevant internal and external issues such as legal regulations, technology dependencies, and threat environments.' },
      { key: 'C', text: 'The interior wall paint color of the corporate lobby.', isCorrect: false, explanation: 'Interior aesthetics have no impact on business continuity context.' },
      { key: 'D', text: 'Employee shoe size statistics.', isCorrect: false, explanation: 'Irrelevant to BCMS context.' }
    ]
  },
  {
    id: 4,
    question: 'Under ISO 22301 Clause 4.2 (Interested Parties), how should stakeholder requirements be managed?',
    clauseRef: 'Clause 4.2 - Interested Parties Requirements',
    options: [
      { key: 'A', text: 'Ignore all stakeholders except shareholders.', isCorrect: false, explanation: 'Stakeholders include customers, regulators, employees, and suppliers whose requirements affect continuity.' },
      { key: 'B', text: 'Identify interested parties, their relevant requirements, and determine which ones become legal or compliance commitments for the BCMS.', isCorrect: true, explanation: 'Clause 4.2 requires determining stakeholder expectations and statutory/regulatory requirements.' },
      { key: 'C', text: 'Print out every stakeholder\'s birthday on a poster.', isCorrect: false, explanation: 'Social calendars are not ISO compliance requirements.' },
      { key: 'D', text: 'Promise every customer 100% uptime with zero exceptions.', isCorrect: false, explanation: 'Unrealistic promises without operational capability violate sound continuity planning.' }
    ]
  },
  {
    id: 5,
    question: 'An auditor reviews GlobalTech\'s BCMS scope statement and finds that the payment gateway is excluded because "it never fails." What should the auditor conclude?',
    clauseRef: 'Clause 4.3 - Scope Exclusion Justification',
    options: [
      { key: 'A', text: 'Accept the exclusion immediately without review.', isCorrect: false, explanation: 'Critical customer-facing services like payment gateways cannot be arbitrarily excluded without rigorous justification.' },
      { key: 'B', text: 'Issue a Non-Conformity because excluding a critical product/service without valid justification violates Clause 4.3.', isCorrect: true, explanation: 'Exclusions that affect the organization\'s ability to deliver critical products and services are not permissible under ISO 22301.' },
      { key: 'C', text: 'Award GlobalTech an extra ISO compliance medal.', isCorrect: false, explanation: 'Arbitrary exclusion of core services is an audit failure.' },
      { key: 'D', text: 'Suggest changing the company name to avoid audit.', isCorrect: false, explanation: 'Renaming the company does not resolve scope non-conformities.' }
    ]
  },
  {
    id: 6,
    question: 'Which tool is commonly used during Clause 4.1 context analysis to evaluate Political, Economic, Social, Technological, Legal, and Environmental factors?',
    clauseRef: 'Clause 4.1 - Context Analysis',
    options: [
      { key: 'A', text: 'PESTLE Analysis', isCorrect: true, explanation: 'PESTLE is a standard strategic tool used to examine external context issues.' },
      { key: 'B', text: 'Sudoku Puzzle Grid', isCorrect: false, explanation: 'Sudoku is a number game, not an ISO context analysis tool.' },
      { key: 'C', text: 'Kitchen Recipe Calculator', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'D', text: 'Horoscope Zodiac Chart', isCorrect: false, explanation: 'Astrology is not an acceptable risk or context methodology.' }
    ]
  },
  {
    id: 7,
    question: 'When establishing the BCMS under Clause 4.4, what must the organization integrate into its core operational processes?',
    clauseRef: 'Clause 4.4 - BCMS Processes',
    options: [
      { key: 'A', text: 'Only social media posting guidelines.', isCorrect: false, explanation: 'BCMS processes must cover continuity, resilience, and recovery across the organization.' },
      { key: 'B', text: 'The needed processes and their interactions, ensuring business continuity requirements are integrated into routine management systems.', isCorrect: true, explanation: 'Clause 4.4 mandates establishing, implementing, maintaining, and continually improving the BCMS processes.' },
      { key: 'C', text: 'Mandatory daily karaoke sessions.', isCorrect: false, explanation: 'Karaoke is optional and not an ISO mandate.' },
      { key: 'D', text: 'Random password generation.', isCorrect: false, explanation: 'Password policies belong to ISO 27001, whereas BCMS focuses on continuity.' }
    ]
  },
  {
    id: 8,
    question: 'How often should the organization review its Context (Clause 4.1) and Interested Parties (Clause 4.2)?',
    clauseRef: 'Clause 4.1 & 4.2 - Ongoing Review',
    options: [
      { key: 'A', text: 'Only once every 50 years.', isCorrect: false, explanation: 'Context changes rapidly with market and regulatory shifts.' },
      { key: 'B', text: 'As part of management review or whenever significant internal/external changes occur.', isCorrect: true, explanation: 'Context and interested party requirements must be periodically reviewed and updated.' },
      { key: 'C', text: 'Every 5 minutes during lunch break.', isCorrect: false, explanation: 'Too frequent and disruptive.' },
      { key: 'D', text: 'Never, once written it is frozen forever.', isCorrect: false, explanation: 'ISO standards require living, updated documentation.' }
    ]
  },
  {
    id: 9,
    question: 'Which of the following is an example of an INTERNAL issue when analyzing context under Clause 4.1?',
    clauseRef: 'Clause 4.1 - Internal Context',
    options: [
      { key: 'A', text: 'Global climate change hurricane patterns.', isCorrect: false, explanation: 'External environmental factor.' },
      { key: 'B', text: 'Ageing legacy server hardware and internal staff turnover rates in IT.', isCorrect: true, explanation: 'Internal issues include organizational culture, governance, resources, capabilities, and infrastructure.' },
      { key: 'C', text: 'New national data privacy regulations passed by parliament.', isCorrect: false, explanation: 'External legal/regulatory factor.' },
      { key: 'D', text: 'Supplier bankruptcy in a foreign country.', isCorrect: false, explanation: 'External supply chain factor.' }
    ]
  },
  {
    id: 10,
    question: 'Which of the following is an example of an EXTERNAL issue under Clause 4.1?',
    clauseRef: 'Clause 4.1 - External Context',
    options: [
      { key: 'A', text: 'Competitor cyber attacks spreading across industry supply chains and new trade tariffs.', isCorrect: true, explanation: 'External issues encompass legal, technological, competitive, cultural, and economic market factors.' },
      { key: 'B', text: 'Office chair ergonomic comfort ratings.', isCorrect: false, explanation: 'Internal workplace comfort.' },
      { key: 'C', text: 'Internal breakroom snack vending machine prices.', isCorrect: false, explanation: 'Internal facility detail.' },
      { key: 'D', text: 'Staff vacation schedule approvals.', isCorrect: false, explanation: 'Internal HR process.' }
    ]
  },
  {
    id: 11,
    question: 'When interested parties (Clause 4.2) include statutory regulators, what specific obligation does GlobalTech have?',
    clauseRef: 'Clause 4.2 - Legal & Regulatory Requirements',
    options: [
      { key: 'A', text: 'Pay them bribes to skip audits.', isCorrect: false, explanation: 'Illegal and violates ISO ethics.' },
      { key: 'B', text: 'Identify, document, and comply with all applicable legal and regulatory requirements relevant to business continuity.', isCorrect: true, explanation: 'ISO 22301 requires organizations to meet legal, regulatory, and statutory obligations.' },
      { key: 'C', text: 'Invite regulators to company birthday parties.', isCorrect: false, explanation: 'Not a formal ISO requirement.' },
      { key: 'D', text: 'Ignore regulatory notices unless fined.', isCorrect: false, explanation: 'Proactive compliance is mandatory.' }
    ]
  },
  {
    id: 12,
    question: 'Why does ISO 22301 require clear scope boundaries under Clause 4.3?',
    clauseRef: 'Clause 4.3 - Purpose of Scope',
    options: [
      { key: 'A', text: 'To limit paperwork to a single sticky note.', isCorrect: false, explanation: 'Scope requires rigorous documentation.' },
      { key: 'B', text: 'To define precisely what parts of the organization are protected by the BCMS, preventing blind spots during disasters.', isCorrect: true, explanation: 'Scope boundaries clarify applicability and ensure critical services are not unintentionally omitted.' },
      { key: 'C', text: 'To exclude all liability when disasters occur.', isCorrect: false, explanation: 'BCMS helps manage and mitigate risk, not legally waive liability.' },
      { key: 'D', text: 'To prevent employees from knowing where the office is.', isCorrect: false, explanation: 'Absurd.' }
    ]
  },
  {
    id: 13,
    question: 'If GlobalTech expands operations into a new continent, what must happen to the BCMS under Clause 4.3?',
    clauseRef: 'Clause 4.3 - Scope Expansion',
    options: [
      { key: 'A', text: 'Nothing; the original scope remains static forever.', isCorrect: false, explanation: 'New operations introduce new risks and must be evaluated for scope inclusion.' },
      { key: 'B', text: 'Review and update the BCMS scope, context, and risk assessments to encompass the new regional operations.', isCorrect: true, explanation: 'Scope must be adjusted to reflect organizational growth and new operational sites.' },
      { key: 'C', text: 'Shut down the new continent immediately.', isCorrect: false, explanation: 'Unnecessary business suppression.' },
      { key: 'D', text: 'Hide the expansion from the registrar auditor.', isCorrect: false, explanation: 'Concealment leads to certification withdrawal.' }
    ]
  },
  {
    id: 14,
    question: 'Which stakeholder group is considered a primary internal interested party under Clause 4.2?',
    clauseRef: 'Clause 4.2 - Internal Stakeholders',
    options: [
      { key: 'A', text: 'Employees, management team, and board of directors.', isCorrect: true, explanation: 'Internal stakeholders work within the organization and have direct BCMS roles.' },
      { key: 'B', text: 'Local weather meteorologists.', isCorrect: false, explanation: 'External party.' },
      { key: 'C', text: 'Competitor CEOs.', isCorrect: false, explanation: 'Competitors are external market rivals, not internal interested parties.' },
      { key: 'D', text: 'Retail shoppers in another country.', isCorrect: false, explanation: 'External customers.' }
    ]
  },
  {
    id: 15,
    question: 'When establishing BCMS processes (Clause 4.4), how should inputs and outputs of these processes be managed?',
    clauseRef: 'Clause 4.4 - Process Management',
    options: [
      { key: 'A', text: 'Determining necessary inputs and expected outputs, assigning process owners, and monitoring performance.', isCorrect: true, explanation: 'Clause 4.4 requires defining process flows, responsibilities, inputs, and outputs.' },
      { key: 'B', text: 'Leaving inputs and outputs completely random.', isCorrect: false, explanation: 'Randomness prevents effective quality management.' },
      { key: 'C', text: 'Allowing any employee to alter processes without authorization.', isCorrect: false, explanation: 'Process control requires proper change management.' },
      { key: 'D', text: 'Discarding all process documentation.', isCorrect: false, explanation: 'Documentation is required.' }
    ]
  },

  // --- CLAUSE 5: LEADERSHIP (Questions 16 - 30) ---
  {
    id: 16,
    question: 'Alex Mercer is writing the Business Continuity Policy for GlobalTech. Under Clause 5.2, the policy MUST contain which of the following commitments?',
    clauseRef: 'Clause 5.2 - Business Continuity Policy',
    options: [
      { key: 'A', text: 'A commitment to satisfy applicable requirements and continual improvement of the BCMS.', isCorrect: true, explanation: 'ISO 22301 Clause 5.2 requires explicit commitments to compliance/requirements and continual BCMS improvement.' },
      { key: 'B', text: 'A guarantee that company stock prices will double every year.', isCorrect: false, explanation: 'Financial growth guarantees belong to investor relations, not BC policy.' },
      { key: 'C', text: 'A technical list of firewall IP addresses.', isCorrect: false, explanation: 'Technical network configurations belong in IT operational manuals, not high-level BC Policy.' },
      { key: 'D', text: 'A pledge to never hire external auditors.', isCorrect: false, explanation: 'External audits are necessary for formal ISO certification.' }
    ]
  },
  {
    id: 17,
    question: 'Under Clause 5.3 (Organizational Roles, Responsibilities and Authorities), what is top management\'s duty regarding BCMS responsibilities?',
    clauseRef: 'Clause 5.3 - Roles & Authorities',
    options: [
      { key: 'A', text: 'Assign responsibilities and authorities for conforming to ISO 22301 and reporting on BCMS performance, and ensure everyone understands them.', isCorrect: true, explanation: 'Clause 5.3 mandates assigning roles and ensuring personnel understand their responsibilities.' },
      { key: 'B', text: 'Keep all responsibilities secret so only the CEO knows who is in charge.', isCorrect: false, explanation: 'Secret responsibilities cause chaos during crises.' },
      { key: 'C', text: 'Assign all continuity tasks to the office intern.', isCorrect: false, explanation: 'Critical BC roles require competent, authorized personnel.' },
      { key: 'D', text: 'Eliminate all job titles.', isCorrect: false, explanation: 'Impractical.' }
    ]
  },
  {
    id: 18,
    question: 'CEO Victor asks if he can verbally approve the BC Policy without signing a physical or electronic document. What does ISO 22301 require?',
    clauseRef: 'Clause 5.2 - Documented Policy',
    options: [
      { key: 'A', text: 'Verbal approval is fully sufficient.', isCorrect: false, explanation: 'ISO 22301 requires the policy to be available as documented information.' },
      { key: 'B', text: 'The BC policy must be available as documented information, communicated within the organization, and available to interested parties as appropriate.', isCorrect: true, explanation: 'Policies must be formally documented and communicated.' },
      { key: 'C', text: 'Policies must be carved into marble stone in the lobby.', isCorrect: false, explanation: 'Stone carving is not required by ISO.' },
      { key: 'D', text: 'Policies must be tweeted on social media.', isCorrect: false, explanation: 'Internal policies are organizational documents.' }
    ]
  },
  {
    id: 19,
    question: 'How does Top Management demonstrate leadership and commitment (Clause 5.1) regarding resource availability?',
    clauseRef: 'Clause 5.1 - Resource Provision',
    options: [
      { key: 'A', text: 'By ensuring resources essential to the BCMS (funding, staff, tools, training) are available.', isCorrect: true, explanation: 'Clause 5.1 explicitly requires top management to ensure availability of resources for the BCMS.' },
      { key: 'B', text: 'By cutting the BCMS budget to zero every year.', isCorrect: false, explanation: 'Zero budget violates resource commitment.' },
      { key: 'C', text: 'By asking employees to buy their own emergency generators.', isCorrect: false, explanation: 'Management must provide necessary operational infrastructure.' },
      { key: 'D', text: 'By relying solely on luck and good weather.', isCorrect: false, explanation: 'Luck is not an ISO control measure.' }
    ]
  },
  {
    id: 20,
    question: 'Why must Top Management communicate the importance of effective business continuity management (Clause 5.1)?',
    clauseRef: 'Clause 5.1 - Communication of Importance',
    options: [
      { key: 'A', text: 'To ensure staff understand that resilience is a core organizational value and priority.', isCorrect: true, explanation: 'Leadership communication drives organizational culture and employee engagement in BCMS.' },
      { key: 'B', text: 'To scare employees into working 20-hour shifts.', isCorrect: false, explanation: 'Fear tactics are counterproductive.' },
      { key: 'C', text: 'To satisfy a meaningless bureaucratic checkbox.', isCorrect: false, explanation: 'ISO standards emphasize cultural buy-in and operational resilience.' },
      { key: 'D', text: 'To discourage customer purchases.', isCorrect: false, explanation: 'Nonsense.' }
    ]
  },
  {
    id: 21,
    question: 'When top management reviews the BCMS, what must they ensure is aligned with the strategic direction of the organization (Clause 5.1)?',
    clauseRef: 'Clause 5.1 - Strategic Alignment',
    options: [
      { key: 'A', text: 'The Business Continuity Policy and BC objectives.', isCorrect: true, explanation: 'Policy and objectives must align with the organization\'s overall strategic direction.' },
      { key: 'B', text: 'The office cafeteria menu.', isCorrect: false, explanation: 'Cafeteria food is unrelated to strategic BCMS direction.' },
      { key: 'C', text: 'Employee smartphone wallpaper colors.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'D', text: 'The color of company delivery trucks.', isCorrect: false, explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 22,
    question: 'What is the role of the Business Continuity Manager appointed under Clause 5.3?',
    clauseRef: 'Clause 5.3 - BC Manager Role',
    options: [
      { key: 'A', text: 'To oversee the establishment, implementation, maintenance, and reporting of the BCMS performance to top management.', isCorrect: true, explanation: 'The appointed BC manager coordinates BCMS operations and reports directly to executive leadership.' },
      { key: 'B', text: 'To bake cookies for board meetings.', isCorrect: false, explanation: 'Catering is not a BC management role.' },
      { key: 'C', text: 'To personally repair broken server cables during a fire.', isCorrect: false, explanation: 'Technical repairs belong to IT engineers, while BC managers oversee coordination and governance.' },
      { key: 'D', text: 'To audit external competitor companies.', isCorrect: false, explanation: 'Internal BC managers do not audit competitors.' }
    ]
  },
  {
    id: 23,
    question: 'How should the BC Policy (Clause 5.2) be communicated to employees?',
    clauseRef: 'Clause 5.2 - Policy Communication',
    options: [
      { key: 'A', text: 'Hidden inside an encrypted zip file with a password known only to the CEO.', isCorrect: false, explanation: 'Policies must be accessible and communicated to relevant personnel.' },
      { key: 'B', text: 'Available within the intranet portal, covered in onboarding, and reinforced through awareness training.', isCorrect: true, explanation: 'Policies must be communicated, understood, and applied within the organization.' },
      { key: 'C', text: 'Whispered in secret hallway meetings.', isCorrect: false, explanation: 'Inadequate communication.' },
      { key: 'D', text: 'Broadcasted via Morse code.', isCorrect: false, explanation: 'Impractical.' }
    ]
  },
  {
    id: 24,
    question: 'Can top management delegate their accountability for the effectiveness of the BCMS?',
    clauseRef: 'Clause 5.1 - Ultimate Accountability',
    options: [
      { key: 'A', text: 'Yes, they can transfer 100% of accountability to the lowest-ranking employee.', isCorrect: false, explanation: 'Top management retains ultimate accountability for the BCMS.' },
      { key: 'B', text: 'No, top management retains ultimate accountability and responsibility for the effectiveness of the BCMS.', isCorrect: true, explanation: 'Executive leadership cannot delegate away ultimate accountability.' },
      { key: 'C', text: 'Only on Fridays.', isCorrect: false, explanation: 'Accountability is continuous.' },
      { key: 'D', text: 'Only when profits are high.', isCorrect: false, explanation: 'Accountability applies regardless of financial performance.' }
    ]
  },
  {
    id: 25,
    question: 'What does Clause 5.1 require management to do regarding continual improvement?',
    clauseRef: 'Clause 5.1 - Continual Improvement Leadership',
    options: [
      { key: 'A', text: 'Actively promote continual improvement of the BCMS.', isCorrect: true, explanation: 'Leadership must sponsor and support ongoing enhancements to resilience.' },
      { key: 'B', text: 'Freeze all processes so nothing ever changes.', isCorrect: false, explanation: 'Freezing processes prevents improvement.' },
      { key: 'C', text: 'Punish employees who suggest process upgrades.', isCorrect: false, explanation: 'Suppressing ideas harms organizational resilience.' },
      { key: 'D', text: 'Outsource improvement to random internet bots.', isCorrect: false, explanation: 'Internal leadership responsibility.' }
    ]
  },
  {
    id: 26,
    question: 'When assigning roles and authorities under Clause 5.3, why is it vital to ensure deputies are designated for critical incident roles?',
    clauseRef: 'Clause 5.3 - Delegation & Deputies',
    options: [
      { key: 'A', text: 'So that if the primary incident commander is on vacation or incapacitated during a disaster, a qualified deputy can immediately take command.', isCorrect: true, explanation: 'Designating deputies ensures operational continuity during absences or key personnel incapacitation.' },
      { key: 'B', text: 'To double payroll expenses.', isCorrect: false, explanation: 'Deputies are for resilience, not financial bloat.' },
      { key: 'C', text: 'It is not recommended by ISO standards.', isCorrect: false, explanation: 'ISO strongly recommends redundancy in key roles.' },
      { key: 'D', text: 'To confuse external auditors.', isCorrect: false, explanation: 'Clarity is key.' }
    ]
  },
  {
    id: 27,
    question: 'How does Top Management ensure that the BCMS achieves its intended outcomes (Clause 5.1)?',
    clauseRef: 'Clause 5.1 - Directing & Supporting',
    options: [
      { key: 'A', text: 'By directing and supporting persons to contribute to the effectiveness of the BCMS.', isCorrect: true, explanation: 'Management must direct, support, and empower personnel.' },
      { key: 'B', text: 'By ignoring staff performance and locking office doors.', isCorrect: false, explanation: 'Locking doors is harmful.' },
      { key: 'C', text: 'By guessing outcomes using magic 8-balls.', isCorrect: false, explanation: 'Unscientific.' },
      { key: 'D', text: 'By relying solely on automated error messages.', isCorrect: false, explanation: 'Incomplete.' }
    ]
  },
  {
    id: 28,
    question: 'What should be done if the Business Continuity Policy needs updating due to a major business model change?',
    clauseRef: 'Clause 5.2 - Policy Maintenance',
    options: [
      { key: 'A', text: 'Keep using the outdated policy for 10 years.', isCorrect: false, explanation: 'Outdated policies fail audits and real operations.' },
      { key: 'B', text: 'Review, update, approve, and re-communicate the policy to reflect the new organizational reality.', isCorrect: true, explanation: 'Policies must be dynamic and updated when context changes.' },
      { key: 'C', text: 'Hide the changes from employees.', isCorrect: false, explanation: 'Transparency is required.' },
      { key: 'D', text: 'Delete all policy documentation.', isCorrect: false, explanation: 'Policies must be retained in current versions.' }
    ]
  },
  {
    id: 29,
    question: 'Why does ISO 22301 require management to establish roles and authorities (Clause 5.3) specifically for incident response?',
    clauseRef: 'Clause 5.3 - Incident Authorities',
    options: [
      { key: 'A', text: 'To prevent hesitation, ambiguity, and conflicting commands during high-stress crisis situations.', isCorrect: true, explanation: 'Clear pre-assigned emergency authorities ensure decisive action without bureaucratic delays during crises.' },
      { key: 'B', text: 'To give certain employees fancy titles on business cards.', isCorrect: false, explanation: 'Titles are secondary to operational authority.' },
      { key: 'C', text: 'To slow down decision-making.', isCorrect: false, explanation: 'Authorities speed up emergency responses.' },
      { key: 'D', text: 'To create administrative paperwork.', isCorrect: false, explanation: 'Operational effectiveness is the goal.' }
    ]
  },
  {
    id: 30,
    question: 'Which executive role typically sponsors the ISO 22301 BCMS implementation project in most corporations?',
    clauseRef: 'Clause 5.1 - Executive Sponsorship',
    options: [
      { key: 'A', text: 'CEO, COO, or Chief Risk Officer (CRO).', isCorrect: true, explanation: 'Senior executives with cross-departmental authority sponsor BCMS.' },
      { key: 'B', text: 'The part-time office cafeteria barista.', isCorrect: false, explanation: 'Baristas lack executive organizational authority.' },
      { key: 'C', text: 'An external social media influencer.', isCorrect: false, explanation: 'Influencers have no governance role.' },
      { key: 'D', text: 'The building night janitor.', isCorrect: false, explanation: 'Janitorial staff maintain facilities, not corporate governance.' }
    ]
  },

  // --- CLAUSE 6: PLANNING (Questions 31 - 45) ---
  {
    id: 31,
    question: 'Under Clause 6.2, our Business Continuity Objectives must be measurable, monitored, and communicated. Which objective meets ISO 22301 requirements?',
    clauseRef: 'Clause 6.2 - BC Objectives',
    options: [
      { key: 'A', text: 'Ensure core payment processing resumes within RTO < 2 hours during any disruption, with bi-annual testing.', isCorrect: true, explanation: 'This objective is SMART (Specific, Measurable, Achievable, Relevant, Time-bound) and aligns directly with BIA targets.' },
      { key: 'B', text: 'Try our best to fix things quickly when bad stuff happens.', isCorrect: false, explanation: '"Try our best" is vague and impossible to audit or measure quantitatively.' },
      { key: 'C', text: 'Have zero power outages ever across the universe.', isCorrect: false, explanation: 'Unrealistic and unachievable.' },
      { key: 'D', text: 'Purchase endless amounts of coffee.', isCorrect: false, explanation: 'Irrelevant to BC objectives.' }
    ]
  },
  {
    id: 32,
    question: 'When planning actions to address risks and opportunities under Clause 6.1, what must the organization integrate into its BCMS processes?',
    clauseRef: 'Clause 6.1 - Actions to Address Risks',
    options: [
      { key: 'A', text: 'Integration and implementation of these actions into its BCMS processes and evaluation of their effectiveness.', isCorrect: true, explanation: 'Clause 6.1 requires planning actions, integrating them into processes, and testing effectiveness.' },
      { key: 'B', text: 'Ignoring all identified risks in hopes they vanish.', isCorrect: false, explanation: 'Ignoring risk violates ISO planning standards.' },
      { key: 'C', text: 'Handing out lottery tickets to staff.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'D', text: 'Posting random memes on office notice boards.', isCorrect: false, explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 33,
    question: 'Under Clause 6.3 (Planning of Changes), when GlobalTech plans changes to the BCMS, what must be considered?',
    clauseRef: 'Clause 6.3 - Planning of Changes',
    options: [
      { key: 'A', text: 'The purpose of changes, potential consequences, integrity of the BCMS, availability of resources, and allocation of responsibilities.', isCorrect: true, explanation: 'Clause 6.3 mandates controlled planning of changes to prevent compromising the BCMS.' },
      { key: 'B', text: 'Making changes instantly in secret without telling anyone or updating documentation.', isCorrect: false, explanation: 'Uncontrolled changes lead to system failures and audit non-conformities.' },
      { key: 'C', text: 'Changing the company logo every 10 minutes.', isCorrect: false, explanation: 'Irrelevant logo tweaks.' },
      { key: 'D', text: 'Randomly deleting operational files.', isCorrect: false, explanation: 'Destructive.' }
    ]
  },
  {
    id: 34,
    question: 'When setting BC Objectives (Clause 6.2), what should they be consistent with?',
    clauseRef: 'Clause 6.2 - Policy Consistency',
    options: [
      { key: 'A', text: 'The Business Continuity Policy established under Clause 5.2.', isCorrect: true, explanation: 'BC objectives must align with and support the commitments made in the BC Policy.' },
      { key: 'B', text: 'The local weather forecast for tomorrow.', isCorrect: false, explanation: 'Weather fluctuates daily, whereas policy objectives are strategic.' },
      { key: 'C', text: 'Employee shoe preferences.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'D', text: 'The CEO\'s personal favorite movie titles.', isCorrect: false, explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 35,
    question: 'What information must be retained when planning BC objectives under Clause 6.2?',
    clauseRef: 'Clause 6.2 - Documented Objectives',
    options: [
      { key: 'A', text: 'Documented information on the BC objectives.', isCorrect: true, explanation: 'Clause 6.2 requires objectives to be documented and tracked.' },
      { key: 'B', text: 'Secret handshakes among management.', isCorrect: false, explanation: 'Not acceptable ISO documentation.' },
      { key: 'C', text: 'Sketches on restaurant napkins.', isCorrect: false, explanation: 'Official documented information is required.' },
      { key: 'D', text: 'Nothing; objectives can be unspoken thoughts.', isCorrect: false, explanation: 'Unspoken objectives cannot be audited.' }
    ]
  },
  {
    id: 36,
    question: 'When planning how to achieve BC objectives (Clause 6.2), what questions must be answered?',
    clauseRef: 'Clause 6.2 - Objective Action Planning',
    options: [
      { key: 'A', text: 'What will be done, what resources will be required, who is responsible, when it will be completed, and how results will be evaluated.', isCorrect: true, explanation: 'Standard ISO action planning framework for objectives.' },
      { key: 'B', text: 'Who wants to take a permanent vacation?', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'C', text: 'What is for dinner tonight?', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'D', text: 'How to escape the office without working.', isCorrect: false, explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 37,
    question: 'Why is Risk Assessment (Clause 6.1 / 8.2.3) a critical part of the Planning phase?',
    clauseRef: 'Clause 6.1 - Risk Evaluation',
    options: [
      { key: 'A', text: 'It identifies potential disruption scenarios, rates their likelihood and impact, and prioritizes mitigation treatments.', isCorrect: true, explanation: 'Risk assessment forms the foundation for selecting continuity strategies and controls.' },
      { key: 'B', text: 'It predicts winning lottery numbers.', isCorrect: false, explanation: 'Risk assessments evaluate threats and vulnerabilities, not lotteries.' },
      { key: 'C', text: 'It measures employee physical height.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'D', text: 'It guarantees zero disasters will ever occur.', isCorrect: false, explanation: 'Risk assessment reduces and manages risk; it does not magically eliminate all hazard probability.' }
    ]
  },
  {
    id: 38,
    question: 'When evaluating risks under Clause 6.1, what two key dimensions are typically multiplied or assessed?',
    clauseRef: 'Clause 6.1 - Likelihood & Impact',
    options: [
      { key: 'A', text: 'Likelihood (Probability) and Impact (Consequence).', isCorrect: true, explanation: 'Standard risk matrix formula: Risk Level = Likelihood x Impact.' },
      { key: 'B', text: 'Shoe size and hat size.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'C', text: 'Coffee cups consumed and hours slept.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'D', text: 'Office temperature and humidity.', isCorrect: false, explanation: 'Facilities metrics, not risk dimensions.' }
    ]
  },
  {
    id: 39,
    question: 'What is the correct treatment for an "Extreme" risk identified during the Clause 6.1 risk assessment?',
    clauseRef: 'Clause 6.1 - Risk Treatment',
    options: [
      { key: 'A', text: 'Implement urgent mitigation controls to reduce risk to an acceptable residual level.', isCorrect: true, explanation: 'Extreme risks require immediate treatment plans and mitigation.' },
      { key: 'B', text: 'Ignore it and hope nobody notices.', isCorrect: false, explanation: 'Ignoring extreme risk leads to catastrophic failure.' },
      { key: 'C', text: 'Celebrate with a party.', isCorrect: false, explanation: 'Inappropriate for extreme operational hazards.' },
      { key: 'D', text: 'Hide the risk register from auditors.', isCorrect: false, explanation: 'Concealment violates ISO compliance.' }
    ]
  },
  {
    id: 40,
    question: 'How do BC Objectives (Clause 6.2) tie into the Business Impact Analysis (BIA) results?',
    clauseRef: 'Clause 6.2 & 8.2.2 Alignment',
    options: [
      { key: 'A', text: 'Objectives are established to ensure recovery times meet or beat the RTO/MTPD targets identified in the BIA.', isCorrect: true, explanation: 'BIA defines operational recovery time limits; Clause 6.2 objectives set measurable goals to achieve them.' },
      { key: 'B', text: 'They have no relationship whatsoever.', isCorrect: false, explanation: 'BC objectives directly operationalize BIA recovery requirements.' },
      { key: 'C', text: 'BIA is used only for decorative artwork.', isCorrect: false, explanation: 'BIA is a core analytical process.' },
      { key: 'D', text: 'Objectives replace BIA entirely.', isCorrect: false, explanation: 'They complement each other.' }
    ]
  },
  {
    id: 41,
    question: 'When planning changes to the BCMS (Clause 6.3), why must potential unintended consequences be evaluated?',
    clauseRef: 'Clause 6.3 - Unintended Consequences',
    options: [
      { key: 'A', text: 'To ensure a change in one process (e.g., cloud migration) does not accidentally break emergency communication protocols or backup power systems.', isCorrect: true, explanation: 'Changes can create secondary vulnerabilities; evaluating consequences maintains overall BCMS integrity.' },
      { key: 'B', text: 'To make paperwork take longer.', isCorrect: false, explanation: 'Safety and integrity are the goals.' },
      { key: 'C', text: 'To discourage innovation.', isCorrect: false, explanation: 'Innovation is welcome when properly planned and risk-assessed.' },
      { key: 'D', text: 'To satisfy office superstition.', isCorrect: false, explanation: 'Rational risk management.' }
    ]
  },
  {
    id: 42,
    question: 'Who should be involved when planning actions to address risks and objectives under Clauses 6.1 and 6.2?',
    clauseRef: 'Clause 6 - Stakeholder Involvement',
    options: [
      { key: 'A', text: 'Relevant process owners, subject matter experts, and executive leadership.', isCorrect: true, explanation: 'Cross-functional participation ensures realistic planning and buy-in.' },
      { key: 'B', text: 'Only the office security guard.', isCorrect: false, explanation: 'Security is important, but cross-functional planning requires all process owners.' },
      { key: 'C', text: 'External random passersby on the street.', isCorrect: false, explanation: 'External passersby lack internal operational knowledge.' },
      { key: 'D', text: 'No one; plans should be written in isolation.', isCorrect: false, explanation: 'Isolated planning leads to failure.' }
    ]
  },
  {
    id: 43,
    question: 'What is residual risk in the context of Clause 6.1 risk management?',
    clauseRef: 'Clause 6.1 - Residual Risk',
    options: [
      { key: 'A', text: 'The risk remaining after risk treatment and mitigation controls have been implemented.', isCorrect: true, explanation: 'Residual risk is what is left after applying safeguards.' },
      { key: 'B', text: 'Trash left over in the office breakroom.', isCorrect: false, explanation: 'Facility rubbish is not risk management.' },
      { key: 'C', text: 'Unpaid employee salaries.', isCorrect: false, explanation: 'Financial HR matter.' },
      { key: 'D', text: 'Total destruction of the planet.', isCorrect: false, explanation: 'Exaggerated catastrophe.' }
    ]
  },
  {
    id: 44,
    question: 'How are BC Objectives communicated across GlobalTech under Clause 6.2?',
    clauseRef: 'Clause 6.2 - Communicating Objectives',
    options: [
      { key: 'A', text: 'Communicated across relevant functions and levels so teams understand their role in achieving targets.', isCorrect: true, explanation: 'Objectives must be known and understood by relevant personnel.' },
      { key: 'B', text: 'Encrypted in invisible ink on the back of employee badges.', isCorrect: false, explanation: 'Inaccessible.' },
      { key: 'C', text: 'Broadcasted only in Morse code.', isCorrect: false, explanation: 'Impractical.' },
      { key: 'D', text: 'Kept top-secret from staff.', isCorrect: false, explanation: 'Defeats operational alignment.' }
    ]
  },
  {
    id: 45,
    question: 'When planning risk treatment options under Clause 6.1, what are the standard risk handling strategies?',
    clauseRef: 'Clause 6.1 - Risk Treatment Options',
    options: [
      { key: 'A', text: 'Mitigate (reduce), Avoid, Transfer (insurance/contracts), or Accept.', isCorrect: true, explanation: 'Standard ISO risk treatment framework: Mitigate, Avoid, Transfer, Accept.' },
      { key: 'B', text: 'Cry, panic, run away, and hide.', isCorrect: false, explanation: 'Unprofessional and non-compliant.' },
      { key: 'C', text: 'Ignore, delete, format, and reboot.', isCorrect: false, explanation: 'IT troubleshooting, not risk treatment.' },
      { key: 'D', text: 'Scream at computers until they work.', isCorrect: false, explanation: 'Ineffective.' }
    ]
  },

  // --- CLAUSE 7: SUPPORT (Questions 46 - 60) ---
  {
    id: 46,
    question: 'Ensure staff in BC roles are competent through training/experience, and all employees know the BC Policy and their personal incident duties. Which ISO 22301 clause governs this?',
    clauseRef: 'Clause 7.2 & 7.3 - Competence & Awareness',
    options: [
      { key: 'A', text: 'Clause 7.2 (Competence) and Clause 7.3 (Awareness).', isCorrect: true, explanation: 'Clause 7.2 covers competence/training records; Clause 7.3 covers general staff awareness.' },
      { key: 'B', text: 'Clause 4.1', isCorrect: false, explanation: 'Context clause.' },
      { key: 'C', text: 'Clause 10.2', isCorrect: false, explanation: 'Continual improvement clause.' },
      { key: 'D', text: 'Clause 5.3', isCorrect: false, explanation: 'Roles assignment clause.' }
    ]
  },
  {
    id: 47,
    question: 'Activate Clause 7.4 procedures: Deploy designated PR spokesperson, issue verified status updates to customers, and notify regulators. What is this clause about?',
    clauseRef: 'Clause 7.4 - Communication',
    options: [
      { key: 'A', text: 'Communication (internal and external communication protocols during disruptions).', isCorrect: true, explanation: 'Clause 7.4 dictates who communicates, what is said, when, and to whom.' },
      { key: 'B', text: 'Buying office chairs.', isCorrect: false, explanation: 'Facilities procurement.' },
      { key: 'C', text: 'Writing software code.', isCorrect: false, explanation: 'IT development.' },
      { key: 'D', text: 'Fixing plumbing leaks.', isCorrect: false, explanation: 'Facilities maintenance.' }
    ]
  },
  {
    id: 48,
    question: 'In a secure cloud repository with offline encrypted copies, version control, access permissions, and approval workflows. Which clause mandates this level of control for BCP documents?',
    clauseRef: 'Clause 7.5 - Documented Information',
    options: [
      { key: 'A', text: 'Clause 7.5 (Documented Information - creation, updating, and control).', isCorrect: true, explanation: 'Clause 7.5 sets rigorous requirements for document approval, versioning, distribution, and security.' },
      { key: 'B', text: 'Clause 8.1', isCorrect: false, explanation: 'Operational planning.' },
      { key: 'C', text: 'Clause 9.1', isCorrect: false, explanation: 'Performance monitoring.' },
      { key: 'D', text: 'Clause 4.2', isCorrect: false, explanation: 'Interested parties.' }
    ]
  },
  {
    id: 49,
    question: 'Under Clause 7.1 (Resources), what must GlobalTech provide to establish, implement, maintain, and continually improve the BCMS?',
    clauseRef: 'Clause 7.1 - Resources',
    options: [
      { key: 'A', text: 'The necessary resources (financial, human, infrastructure, technology).', isCorrect: true, explanation: 'Clause 7.1 requires organizations to determine and provide needed resources.' },
      { key: 'B', text: 'Only unlimited snacks in the breakroom.', isCorrect: false, explanation: 'Snacks are nice, but operational resources are required.' },
      { key: 'C', text: 'A single pencil and a notepad.', isCorrect: false, explanation: 'Inadequate for enterprise BCMS.' },
      { key: 'D', text: 'No resources at all.', isCorrect: false, explanation: 'Leads to failure.' }
    ]
  },
  {
    id: 50,
    question: 'When maintaining training records for personnel in critical BC roles (Clause 7.2), what kind of evidence does Auditor Alice expect to see?',
    clauseRef: 'Clause 7.2 - Competence Evidence',
    options: [
      { key: 'A', text: 'Documented evidence (certificates, completed training logs, qualifications) proving competence.', isCorrect: true, explanation: 'Auditors require objective documented evidence of competence.' },
      { key: 'B', text: 'A pink unicorn sticker on the office door.', isCorrect: false, explanation: 'Not valid audit evidence.' },
      { key: 'C', text: 'A verbal promise that everyone is smart.', isCorrect: false, explanation: 'Verbal claims fail document audits.' },
      { key: 'D', text: 'A handwritten note saying "trust me."', isCorrect: false, explanation: 'Inadequate.' }
    ]
  },
  {
    id: 51,
    question: 'What must employees be made aware of under Clause 7.3 (Awareness)?',
    clauseRef: 'Clause 7.3 - Awareness Content',
    options: [
      { key: 'A', text: 'The BC policy, their contribution to BCMS effectiveness, implications of non-conformance, and their role during incidents.', isCorrect: true, explanation: 'Clause 7.3 outlines core awareness topics for all personnel.' },
      { key: 'B', text: 'The CEO\'s personal bank account password.', isCorrect: false, explanation: 'Security violation.' },
      { key: 'C', text: 'Movie spoilers for upcoming films.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'D', text: 'Local restaurant discount coupons.', isCorrect: false, explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 52,
    question: 'Why does Clause 7.4 require establishing "what, when, whom, and how" to communicate during a disruption?',
    clauseRef: 'Clause 7.4 - Communication Process',
    options: [
      { key: 'A', text: 'To ensure structured, timely, and accurate communication to internal staff, customers, media, and regulators without conflicting messages.', isCorrect: true, explanation: 'Structured communication prevents panic, rumors, and reputational damage.' },
      { key: 'B', text: 'To ensure nobody talks to anyone ever.', isCorrect: false, explanation: 'Communication is essential during crises.' },
      { key: 'C', text: 'To make phone bills as expensive as possible.', isCorrect: false, explanation: 'Financial cost is not the goal.' },
      { key: 'D', text: 'To generate spam emails.', isCorrect: false, explanation: 'Unprofessional.' }
    ]
  },
  {
    id: 53,
    question: 'Under Clause 7.5.3 (Control of Documented Information), how must documents be protected?',
    clauseRef: 'Clause 7.5.3 - Document Protection',
    options: [
      { key: 'A', text: 'Protected against loss of confidentiality, improper use, or loss of integrity (e.g., encryption, backups, access control).', isCorrect: true, explanation: 'Clause 7.5.3 mandates security, integrity, and controlled access for BCMS documents.' },
      { key: 'B', text: 'Printed on edible paper so mice can eat them.', isCorrect: false, explanation: 'Destructive.' },
      { key: 'C', text: 'Published publicly on random pirate websites.', isCorrect: false, explanation: 'Security breach.' },
      { key: 'D', text: 'Written in disappearing ink.', isCorrect: false, explanation: 'Impractical.' }
    ]
  },
  {
    id: 54,
    question: 'What happens if an outdated version of a Business Continuity Plan is used during an actual emergency because of poor document control (Clause 7.5)?',
    clauseRef: 'Clause 7.5 - Version Control Risk',
    options: [
      { key: 'A', text: 'Operational chaos, failed recovery procedures, wasted time, and potential life safety risks.', isCorrect: true, explanation: 'Using obsolete plans leads to failed recoveries and catastrophic consequences.' },
      { key: 'B', text: 'Everything works perfectly by magic.', isCorrect: false, explanation: 'Outdated info causes failure.' },
      { key: 'C', text: 'Auditor Alice gives a gold star.', isCorrect: false, explanation: 'Outdated documents are non-conformities.' },
      { key: 'D', text: 'Stock prices surge instantly.', isCorrect: false, explanation: 'False.' }
    ]
  },
  {
    id: 55,
    question: 'When creating new documented information under Clause 7.5.2, what must be reviewed and approved?',
    clauseRef: 'Clause 7.5.2 - Creation & Approval',
    options: [
      { key: 'A', text: 'Appropriate identification, format, language, and review/approval for suitability and adequacy.', isCorrect: true, explanation: 'Clause 7.5.2 requires proper identification, review, and approval of documents.' },
      { key: 'B', text: 'Only Sim book illustrations.', isCorrect: false, explanation: 'Visuals are helpful, but formal review and approval are mandatory.' },
      { key: 'C', text: 'Random internet emojis.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'D', text: 'Horoscope readings.', isCorrect: false, explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 56,
    question: 'What does Clause 7.1 require regarding infrastructure resources?',
    clauseRef: 'Clause 7.1 - Infrastructure',
    options: [
      { key: 'A', text: 'Providing and maintaining the infrastructure (buildings, power, IT networks, transport) needed to achieve business continuity objectives.', isCorrect: true, explanation: 'Infrastructure management ensures physical and technical operational readiness.' },
      { key: 'B', text: 'Destroying all office buildings annually.', isCorrect: false, explanation: 'Destructive.' },
      { key: 'C', text: 'Using 1980s dial-up modems exclusively.', isCorrect: false, explanation: 'Obsolete infrastructure fails modern RTOs.' },
      { key: 'D', text: 'Never cleaning server rooms.', isCorrect: false, explanation: 'Poor maintenance.' }
    ]
  },
  {
    id: 57,
    question: 'Why is contractor competence important under Clause 7.2 when outsourced suppliers support critical business processes?',
    clauseRef: 'Clause 7.2 - Outsourced Competence',
    options: [
      { key: 'A', text: 'Outsourced suppliers form part of the delivery chain; their staff must be competent to execute emergency procedures when needed.', isCorrect: true, explanation: 'Competence requirements extend to relevant external parties supporting the BCMS.' },
      { key: 'B', text: 'So we can blame them if anything breaks.', isCorrect: false, explanation: 'Accountability requires proactive competence management.' },
      { key: 'C', text: 'It is not required by ISO.', isCorrect: false, explanation: 'External suppliers supporting critical functions must meet competency standards.' },
      { key: 'D', text: 'To inflate personnel headcounts.', isCorrect: false, explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 58,
    question: 'How should changes to documented information be controlled under Clause 7.5?',
    clauseRef: 'Clause 7.5.3 - Change Control',
    options: [
      { key: 'A', text: 'Changes must be identified, reviewed, approved, and version-controlled so current valid editions are always available at points of use.', isCorrect: true, explanation: 'Rigorous change control prevents obsolete documents from being used in crises.' },
      { key: 'B', text: 'Anyone should edit documents at any time without tracking changes.', isCorrect: false, explanation: 'Uncontrolled edits cause chaos.' },
      { key: 'C', text: 'Delete all previous versions permanently without backup.', isCorrect: false, explanation: 'Audit trails require retention of revision histories where appropriate.' },
      { key: 'D', text: 'Write edits in invisible ink.', isCorrect: false, explanation: 'Unprofessional.' }
    ]
  },
  {
    id: 59,
    question: 'What role does communication play in maintaining organizational resilience under Clause 7.4?',
    clauseRef: 'Clause 7.4 - Resilience Communication',
    options: [
      { key: 'A', text: 'Ensures that vital warning signals, instructions, and status reports flow smoothly across all stakeholder groups during an incident.', isCorrect: true, explanation: 'Effective communication is the nervous system of incident management.' },
      { key: 'B', text: 'Broadcasts funny cat videos during server fires.', isCorrect: false, explanation: 'Inappropriate during crises.' },
      { key: 'C', text: 'Keeps employees uninformed to maintain suspense.', isCorrect: false, explanation: 'Informing employees is mandatory.' },
      { key: 'D', text: 'Triggers intentional panic.', isCorrect: false, explanation: 'Mitigating panic is the goal.' }
    ]
  },
  {
    id: 60,
    question: 'Can documented information required by ISO 22301 be stored in digital formats (e.g., cloud platforms, databases)?',
    clauseRef: 'Clause 7.5 - Digital Documents',
    options: [
      { key: 'A', text: 'Yes, digital format is fully acceptable as long as access, security, backups, and version controls are maintained.', isCorrect: true, explanation: 'ISO 22301 supports digital and cloud-based documented information systems.' },
      { key: 'B', text: 'No, ISO requires every document to be hand-written on animal parchment.', isCorrect: false, explanation: 'Parchment is not required.' },
      { key: 'C', text: 'Only if carved into wood blocks.', isCorrect: false, explanation: 'False.' },
      { key: 'D', text: 'Only if stored on floppy disks.', isCorrect: false, explanation: 'Obsolete media.' }
    ]
  },

  // --- CLAUSE 8: OPERATION (Questions 61 - 85) ---
  {
    id: 61,
    question: 'GlobalTech determines that its cloud payment processing system has a Maximum Tolerable Period of Disruption (MTPD) of 4 hours. What must its Recovery Time Objective (RTO) be set to?',
    clauseRef: 'Clause 8.2.2 - Business Impact Analysis (RTO vs MTPD)',
    options: [
      { key: 'A', text: 'Exactly 4 hours, matching MTPD.', isCorrect: false, explanation: 'Setting RTO equal to MTPD leaves zero margin for error or unexpected recovery delays.' },
      { key: 'B', text: '6 hours, to give the technical team extra breathing room.', isCorrect: false, explanation: 'RTO can NEVER exceed MTPD. If RTO > MTPD, catastrophic disruption occurs before recovery is complete.' },
      { key: 'C', text: 'Less than 4 hours (e.g., 2 hours), ensuring recovery finishes before reaching MTPD.', isCorrect: true, explanation: 'ISO 22301 principle: RTO must always be set shorter than MTPD to provide a safety buffer.' },
      { key: 'D', text: 'RTO is irrelevant as long as backups exist.', isCorrect: false, explanation: 'RTO is a fundamental time target required by ISO 22301.' }
    ]
  },
  {
    id: 62,
    question: 'Disaster Dan cuts off the power to GlobalTech’s main datacenter. The team restores data from a backup taken 30 minutes before the outage. Which metric evaluates whether this 30-minute data gap is acceptable?',
    clauseRef: 'Clause 8.2.2 - Recovery Point Objective (RPO)',
    options: [
      { key: 'A', text: 'MTPD (Maximum Tolerable Period of Disruption)', isCorrect: false, explanation: 'MTPD measures total acceptable downtime, not data loss volume.' },
      { key: 'B', text: 'RPO (Recovery Point Objective)', isCorrect: true, explanation: 'RPO measures the acceptable threshold of data loss expressed in time prior to the incident.' },
      { key: 'C', text: 'MBCO (Minimum Business Continuity Objective)', isCorrect: false, explanation: 'MBCO defines minimum service output level, not data restoration points.' },
      { key: 'D', text: 'KPI (Key Performance Indicator)', isCorrect: false, explanation: 'KPI is a general metric, whereas RPO specifically governs data loss timeframe.' }
    ]
  },
  {
    id: 63,
    question: 'What is the primary objective of Clause 8.5 (Exercising and Testing)?',
    clauseRef: 'Clause 8.5 - Exercise Program',
    options: [
      { key: 'A', text: 'To punish staff who make mistakes during emergency simulations.', isCorrect: false, explanation: 'Exercises are learning and validation tools, not disciplinary actions.' },
      { key: 'B', text: 'To validate that business continuity arrangements and plans are effective, fit for purpose, and up to date.', isCorrect: true, explanation: 'Clause 8.5 mandates testing plans to ensure they achieve expected recovery targets in real scenarios.' },
      { key: 'C', text: 'To generate synthetic marketing videos for social media.', isCorrect: false, explanation: 'Exercising is for operational validation, not promotional PR.' },
      { key: 'D', text: 'To replace the need for an internal audit program.', isCorrect: false, explanation: 'Internal audit (Clause 9.2) and exercising (Clause 8.5) are separate mandatory requirements.' }
    ]
  },
  {
    id: 64,
    question: 'What is the key difference between a Business Continuity Plan (BCP) and a Disaster Recovery (DR) Plan under Clause 8.4?',
    clauseRef: 'Clause 8.4 - BCP vs DR',
    options: [
      { key: 'A', text: 'BCP focuses on restoring IT servers, while DR focuses on business revenue.', isCorrect: false, explanation: 'It is the opposite: DR focuses on IT/infrastructure, while BCP covers overall business functions.' },
      { key: 'B', text: 'BCP provides procedures for continuing overall business operations during disruption, while DR focuses specifically on restoring technology and data infrastructure.', isCorrect: true, explanation: 'BCP encompasses people, processes, communications, and operations; DR is a subset focused on IT assets.' },
      { key: 'C', text: 'There is no difference; ISO 22301 treats them as identical terms.', isCorrect: false, explanation: 'ISO 22301 distinguishes between business operation continuity and technical recovery solutions.' },
      { key: 'D', text: 'DR is only used during fires, while BCP is only used during rainstorms.', isCorrect: false, explanation: 'Disruptions apply to all threat types.' }
    ]
  },
  {
    id: 65,
    question: 'What does MBCO stand for in Clause 8.2.2 Business Impact Analysis?',
    clauseRef: 'Clause 8.2.2 - MBCO Definition',
    options: [
      { key: 'A', text: 'Minimum Business Continuity Objective', isCorrect: true, explanation: 'MBCO defines the minimum level of services/products needed to resume operations at an acceptable level.' },
      { key: 'B', text: 'Maximum Byte Coffee Operation', isCorrect: false, explanation: 'Humorous distractor.' },
      { key: 'C', text: 'Monthly Budget Corporate Overhead', isCorrect: false, explanation: 'Financial term, not ISO 22301 continuity.' },
      { key: 'D', text: 'Main Backup Cloud Organization', isCorrect: false, explanation: 'Incorrect.' }
    ]
  },
  {
    id: 66,
    question: 'When conducting a Business Impact Analysis (Clause 8.2.2), what should be analyzed first?',
    clauseRef: 'Clause 8.2.2 - BIA Prioritization',
    options: [
      { key: 'A', text: 'The activities that deliver the organization\'s critical products and services.', isCorrect: true, explanation: 'BIA focuses on identifying activities that support critical products and services.' },
      { key: 'B', text: 'The color of employee coffee mugs.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'C', text: 'Office wall decorations.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'D', text: 'Breakroom snack preferences.', isCorrect: false, explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 67,
    question: 'What is the purpose of Clause 8.3 (Business Continuity Strategy)?',
    clauseRef: 'Clause 8.3 - BC Strategy Selection',
    options: [
      { key: 'A', text: 'To select and determine appropriate strategies (people, premises, technology, supply chain) based on BIA and risk assessment results.', isCorrect: true, explanation: 'Clause 8.3 requires determining strategies to protect, mitigate, and recover critical activities.' },
      { key: 'B', text: 'To design company holiday party themes.', isCorrect: false, explanation: 'Party planning is not a BC strategy.' },
      { key: 'C', text: 'To choose stock market investments.', isCorrect: false, explanation: 'Financial investing is outside BC strategy.' },
      { key: 'D', text: 'To select office furniture colors.', isCorrect: false, explanation: 'Facilities design.' }
    ]
  },
  {
    id: 68,
    question: 'Under Clause 8.4 (Business Continuity Plans and Procedures), what must plans contain to be effective during a crisis?',
    clauseRef: 'Clause 8.4 - Plan Content',
    options: [
      { key: 'A', text: 'Clear immediate actions, roles, responsibilities, communication steps, and recovery procedures.', isCorrect: true, explanation: 'Plans must provide actionable, step-by-step guidance for incident responders.' },
      { key: 'B', text: 'A collection of fictional short stories.', isCorrect: false, explanation: 'BCP must be operational, not fictional.' },
      { key: 'C', text: 'Blank pages for note-taking.', isCorrect: false, explanation: 'Incomplete.' },
      { key: 'D', text: 'Only riddles and puzzles.', isCorrect: false, explanation: 'Unprofessional.' }
    ]
  },
  {
    id: 69,
    question: 'Why does Clause 8.2.3 (Risk Assessment) require identifying threats and vulnerabilities?',
    clauseRef: 'Clause 8.2.3 - Risk Assessment in Ops',
    options: [
      { key: 'A', text: 'To understand what could cause disruptions, how likely those events are, and what impact they would have.', isCorrect: true, explanation: 'Operational risk assessment connects threats (storms, cyber attacks, power loss) to potential disruptions.' },
      { key: 'B', text: 'To blame departments for past mistakes.', isCorrect: false, explanation: 'Risk assessment is forward-looking and preventive.' },
      { key: 'C', text: 'To predict the stock market.', isCorrect: false, explanation: 'Not financial forecasting.' },
      { key: 'D', text: 'To determine employee clothing styles.', isCorrect: false, explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 70,
    question: 'What is a tabletop exercise in the context of Clause 8.5 (Exercising and Testing)?',
    clauseRef: 'Clause 8.5 - Tabletop Exercises',
    options: [
      { key: 'A', text: 'A discussion-based simulation where a response team walks through a hypothetical scenario step-by-step to test decision-making and plans.', isCorrect: true, explanation: 'Tabletop exercises validate plans and coordination without disrupting live operations.' },
      { key: 'B', text: 'Playing board games during lunch.', isCorrect: false, explanation: 'Recreation, not an ISO exercise.' },
      { key: 'C', text: 'Building furniture in the boardroom.', isCorrect: false, explanation: 'Manual assembly.' },
      { key: 'D', text: 'A physical obstacle course race.', isCorrect: false, explanation: 'Athletic event.' }
    ]
  },
  {
    id: 71,
    question: 'What is a full-scale exercise under Clause 8.5?',
    clauseRef: 'Clause 8.5 - Full-Scale Exercises',
    options: [
      { key: 'A', text: 'An operational drill that tests emergency response under near-real conditions, involving physical deployment of resources, staff relocation, and failover systems.', isCorrect: true, explanation: 'Full-scale exercises provide the highest level of validation for operational readiness.' },
      { key: 'B', text: 'Imagining a disaster while sleeping.', isCorrect: false, explanation: 'Daydreaming is not an exercise.' },
      { key: 'C', text: 'Reading a book about fire safety.', isCorrect: false, explanation: 'Passive reading is training awareness, not a full-scale operational exercise.' },
      { key: 'D', text: 'Watching a movie.', isCorrect: false, explanation: 'Entertainment.' }
    ]
  },
  {
    id: 72,
    question: 'What should be done after completing an exercise or test under Clause 8.5?',
    clauseRef: 'Clause 8.5 - Post-Exercise Evaluation',
    options: [
      { key: 'A', text: 'Evaluate performance, document lessons learned, identify gaps, and implement corrective actions to improve plans.', isCorrect: true, explanation: 'Exercises yield valuable debrief data; updating plans based on findings is mandatory.' },
      { key: 'B', text: 'Throw away all exercise reports and pretend nothing happened.', isCorrect: false, explanation: 'Disregarding lessons learned defeats the purpose of testing.' },
      { key: 'C', text: 'Punish everyone who made mistakes during the drill.', isCorrect: false, explanation: 'Drills are learning opportunities.' },
      { key: 'D', text: 'Never review the results.', isCorrect: false, explanation: 'Non-compliant.' }
    ]
  },
  {
    id: 73,
    question: 'Under Clause 8.1 (Operational Planning and Control), how must processes in Clause 8 be managed?',
    clauseRef: 'Clause 8.1 - Operational Control',
    options: [
      { key: 'A', text: 'Planned, implemented, and controlled to meet requirements and implement actions determined in planning.', isCorrect: true, explanation: 'Clause 8.1 requires rigorous operational control over all execution processes.' },
      { key: 'B', text: 'Run completely at random with zero supervision.', isCorrect: false, explanation: 'Randomness causes operational failure.' },
      { key: 'C', text: 'Delegated to automated coin flips.', isCorrect: false, explanation: 'Unprofessional.' },
      { key: 'D', text: 'Left entirely to chance.', isCorrect: false, explanation: 'Violates ISO standards.' }
    ]
  },
  {
    id: 74,
    question: 'When establishing recovery strategies under Clause 8.3, why must supply chain dependencies be considered?',
    clauseRef: 'Clause 8.3 - Supply Chain Strategies',
    options: [
      { key: 'A', text: 'Because a disruption at a key supplier (e.g., cloud host or logistics vendor) can halt GlobalTech\'s operations regardless of internal readiness.', isCorrect: true, explanation: 'Supply chain resilience is vital since external dependencies directly impact recovery.' },
      { key: 'B', text: 'To order free office snacks.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'C', text: 'To change office wall paint colors.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'D', text: 'Supply chain has no impact on business continuity.', isCorrect: false, explanation: 'False; supply chain failure is a primary disruption cause.' }
    ]
  },
  {
    id: 75,
    question: 'What is the purpose of Incident Response structures (such as an Incident Management Team - IMT) under Clause 8.4?',
    clauseRef: 'Clause 8.4 - Incident Management Team',
    options: [
      { key: 'A', text: 'To provide a coordinated command structure that assesses incidents, directs tactical response, and manages communications.', isCorrect: true, explanation: 'An IMT provides clear leadership, decision-making, and coordination during emergencies.' },
      { key: 'B', text: 'To host corporate karaoke nights.', isCorrect: false, explanation: 'Social event.' },
      { key: 'C', text: 'To slow down emergency repairs.', isCorrect: false, explanation: 'IMT speeds up and coordinates response.' },
      { key: 'D', text: 'To write fictional novels.', isCorrect: false, explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 76,
    question: 'How often should BIA (Clause 8.2.2) and Risk Assessment (Clause 8.2.3) be reviewed and updated?',
    clauseRef: 'Clause 8.2 - Periodic BIA & Risk Review',
    options: [
      { key: 'A', text: 'At least annually, or when significant changes occur in the organization or operating environment.', isCorrect: true, explanation: 'BIA and risk assessments must be living documents updated regularly.' },
      { key: 'B', text: 'Every 100 years.', isCorrect: false, explanation: 'Too infrequent.' },
      { key: 'C', text: 'Every 5 seconds.', isCorrect: false, explanation: 'Too frequent.' },
      { key: 'D', text: 'Never, once done they are permanent.', isCorrect: false, explanation: 'Business environments evolve constantly.' }
    ]
  },
  {
    id: 77,
    question: 'What should happen when an actual disruption occurs, triggering activation of the Business Continuity Plan (Clause 8.4)?',
    clauseRef: 'Clause 8.4 - Plan Activation',
    options: [
      { key: 'A', text: 'IMT is convened, designated response procedures are activated, communications deployed, and recovery strategies executed.', isCorrect: true, explanation: 'Plan activation transitions the organization into structured emergency response mode.' },
      { key: 'B', text: 'Everyone runs out of the building screaming and panicking.', isCorrect: false, explanation: 'Panic is what structured BCP prevents.' },
      { key: 'C', text: 'All computers are immediately smashed with hammers.', isCorrect: false, explanation: 'Destructive.' },
      { key: 'D', text: 'Management goes on vacation.', isCorrect: false, explanation: 'Management must lead during crises.' }
    ]
  },
  {
    id: 78,
    question: 'Why does ISO 22301 Clause 8 require prioritizing critical activities during a disruption?',
    clauseRef: 'Clause 8 - Prioritized Recovery',
    options: [
      { key: 'A', text: 'Because resources (staff, budget, technology) are limited during a crisis, so recovery efforts must focus first on the most critical revenue-generating or legally mandatory functions.', isCorrect: true, explanation: 'Prioritization ensures efficient resource allocation where it matters most for organizational survival.' },
      { key: 'B', text: 'To ignore non-critical departments forever.', isCorrect: false, explanation: 'Non-critical functions recover later, not ignored forever.' },
      { key: 'C', text: 'To make the work more confusing.', isCorrect: false, explanation: 'Clarity is the goal.' },
      { key: 'D', text: 'To satisfy random bureaucracy.', isCorrect: false, explanation: 'Operational necessity.' }
    ]
  },
  {
    id: 79,
    question: 'What role do vital records play in Clause 8 operational recovery?',
    clauseRef: 'Clause 8 - Vital Records',
    options: [
      { key: 'A', text: 'Vital records (financial ledgers, legal contracts, customer data) must be protected and accessible so legal, financial, and operational functions can resume.', isCorrect: true, explanation: 'Access to vital records is essential for post-disaster business operations and legal compliance.' },
      { key: 'B', text: 'They are used to light campfires.', isCorrect: false, explanation: 'Vital records are critical business assets.' },
      { key: 'C', text: 'They have no value during disasters.', isCorrect: false, explanation: 'High value.' },
      { key: 'D', text: 'They should be intentionally deleted daily.', isCorrect: false, explanation: 'Destructive.' }
    ]
  },
  {
    id: 80,
    question: 'How do alternate workspaces factor into Clause 8.3 Business Continuity Strategies?',
    clauseRef: 'Clause 8.3 - Alternate Workspaces',
    options: [
      { key: 'A', text: 'Providing alternative physical or remote work locations (hot sites, work-from-home capabilities) if primary headquarters are inaccessible due to fire, flood, or hazard.', isCorrect: true, explanation: 'Alternate workspace strategies ensure staff can keep working when primary offices are closed.' },
      { key: 'B', text: 'Forcing staff to work outdoors in parking lots during snowstorms.', isCorrect: false, explanation: 'Unsafe and non-compliant.' },
      { key: 'C', text: 'Sleeping under office desks.', isCorrect: false, explanation: 'Inadequate workspace strategy.' },
      { key: 'D', text: 'Closing the business permanently.', isCorrect: false, explanation: 'Defeats business continuity.' }
    ]
  },
  {
    id: 81,
    question: 'What is the purpose of evaluating impact over time in a BIA (Clause 8.2.2)?',
    clauseRef: 'Clause 8.2.2 - Impact Over Time',
    options: [
      { key: 'A', text: 'To determine how financial, operational, and reputational impacts escalate as the duration of disruption increases (leading to MTPD).', isCorrect: true, explanation: 'Impact over time analysis shows tolerance thresholds and helps pinpoint MTPD.' },
      { key: 'B', text: 'To calculate employee lunch break durations.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'C', text: 'To measure office plant growth.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'D', text: 'To predict local weather patterns.', isCorrect: false, explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 82,
    question: 'When should contact lists and emergency notification trees (Clause 8.4) be tested and updated?',
    clauseRef: 'Clause 8.4 - Contact List Maintenance',
    options: [
      { key: 'A', text: 'Regularly (e.g., quarterly or bi-annually) to ensure phone numbers, emails, and escalation paths remain accurate.', isCorrect: true, explanation: 'Outdated contact lists cause communication breakdowns during real emergencies.' },
      { key: 'B', text: 'Once every decade.', isCorrect: false, explanation: 'Staff turnover makes decennial checks useless.' },
      { key: 'C', text: 'Never.', isCorrect: false, explanation: 'Non-compliant.' },
      { key: 'D', text: 'Only after a disaster has already been missed.', isCorrect: false, explanation: 'Proactive updates are required.' }
    ]
  },
  {
    id: 83,
    question: 'What is a "workaround" in business continuity operational procedures?',
    clauseRef: 'Clause 8.4 - Manual Workarounds',
    options: [
      { key: 'A', text: 'A temporary manual or alternative method of performing a critical business process when primary IT systems or facilities are down.', isCorrect: true, explanation: 'Manual workarounds keep essential operations running until automated systems are restored.' },
      { key: 'B', text: 'Exercising at the office gym.', isCorrect: false, explanation: 'Fitness activity.' },
      { key: 'C', text: 'Walking around the building block.', isCorrect: false, explanation: 'Physical stroll.' },
      { key: 'D', text: 'Ignoring customer orders.', isCorrect: false, explanation: 'Harmful to business.' }
    ]
  },
  {
    id: 84,
    question: 'Why must incident log sheets and chronological records be maintained during an active disruption (Clause 8.4)?',
    clauseRef: 'Clause 8.4 - Incident Logging',
    options: [
      { key: 'A', text: 'To track decisions made, actions taken, expenses incurred, and timelines for post-incident review, insurance claims, and regulatory audits.', isCorrect: true, explanation: 'Accurate chronological logs provide vital accountability, legal protection, and post-incident analysis data.' },
      { key: 'B', text: 'To write poetry.', isCorrect: false, explanation: 'Incident logs are operational records, not poetry.' },
      { key: 'C', text: 'To doodle cartoons.', isCorrect: false, explanation: 'Unprofessional.' },
      { key: 'D', text: 'They are completely unnecessary.', isCorrect: false, explanation: 'False.' }
    ]
  },
  {
    id: 85,
    question: 'How do mutual aid agreements or reciprocal arrangements support Clause 8.3 recovery strategies?',
    clauseRef: 'Clause 8.3 - Mutual Aid',
    options: [
      { key: 'A', text: 'By partnering with external organizations or sister companies to share backup facilities, office space, or equipment during emergencies.', isCorrect: true, explanation: 'Mutual aid agreements provide collaborative backup resources across organizations.' },
      { key: 'B', text: 'By merging competing companies into a single monopoly.', isCorrect: false, explanation: 'Antitrust laws and business strategy differ from mutual aid.' },
      { key: 'C', text: 'By trading office snacks.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'D', text: 'By sharing employee Netflix passwords.', isCorrect: false, explanation: 'Irrelevant.' }
    ]
  },

  // --- CLAUSE 9: PERFORMANCE EVALUATION (Questions 86 - 93) ---
  {
    id: 86,
    question: 'Independent, trained auditors from our Risk & Quality department who do not audit their own work. Which ISO 22301 clause governs this internal audit requirement?',
    clauseRef: 'Clause 9.2 - Internal Audit',
    options: [
      { key: 'A', text: 'Clause 9.2 (Internal Audit program and objectivity).', isCorrect: true, explanation: 'Clause 9.2 requires regular internal audits conducted by impartial, qualified auditors.' },
      { key: 'B', text: 'Clause 4.1', isCorrect: false, explanation: 'Context.' },
      { key: 'C', text: 'Clause 5.1', isCorrect: false, explanation: 'Leadership.' },
      { key: 'D', text: 'Clause 6.1', isCorrect: false, explanation: 'Planning.' }
    ]
  },
  {
    id: 87,
    question: 'Top management is convened for our annual Clause 9.3 Management Review! What agenda items must we evaluate?',
    clauseRef: 'Clause 9.3 - Management Review Inputs',
    options: [
      { key: 'A', text: 'Status of previous actions, audit results, exercise outcomes, BIA updates, risk evaluations, and continual improvement opportunities.', isCorrect: true, explanation: 'Clause 9.3 outlines mandatory inputs for executive management reviews of BCMS performance.' },
      { key: 'B', text: 'Only ordering catering and chatting about sports.', isCorrect: false, explanation: 'Inadequate review agenda.' },
      { key: 'C', text: 'Choosing employee vacation schedules.', isCorrect: false, explanation: 'HR operational task.' },
      { key: 'D', text: 'Selecting office wallpaper designs.', isCorrect: false, explanation: 'Facilities decor.' }
    ]
  },
  {
    id: 88,
    question: 'What is the primary purpose of Clause 9.1 (Monitoring, Measurement, Analysis and Evaluation)?',
    clauseRef: 'Clause 9.1 - Monitoring & Measurement',
    options: [
      { key: 'A', text: 'To evaluate the performance and effectiveness of the BCMS through metrics, KPIs, and operational data.', isCorrect: true, explanation: 'Clause 9.1 requires measuring BCMS performance and operational effectiveness.' },
      { key: 'B', text: 'To measure employee typing speed.', isCorrect: false, explanation: 'HR metric, not overarching BCMS evaluation.' },
      { key: 'C', text: 'To count paperclips in desk drawers.', isCorrect: false, explanation: 'Irrelevant stationery count.' },
      { key: 'D', text: 'To track daily coffee consumption.', isCorrect: false, explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 89,
    question: 'Can an internal auditor audit their own department or procedures under Clause 9.2?',
    clauseRef: 'Clause 9.2 - Auditor Objectivity',
    options: [
      { key: 'A', text: 'No, auditors must be objective and impartial, and cannot audit their own work.', isCorrect: true, explanation: 'Auditor independence is a mandatory requirement of ISO 22301 Clause 9.2.' },
      { key: 'B', text: 'Yes, auditors should always grade their own homework.', isCorrect: false, explanation: 'Self-auditing destroys impartiality and violates ISO standards.' },
      { key: 'C', text: 'Only on weekends.', isCorrect: false, explanation: 'Impartiality applies at all times.' },
      { key: 'D', text: 'Only if management approves.', isCorrect: false, explanation: 'Objectivity cannot be waived.' }
    ]
  },
  {
    id: 90,
    question: 'What documented information must be retained as evidence of the internal audit process (Clause 9.2)?',
    clauseRef: 'Clause 9.2 - Audit Documentation',
    options: [
      { key: 'A', text: 'Internal audit program, audit criteria, scope, reports, and evidence of non-conformities/corrective actions.', isCorrect: true, explanation: 'Clause 9.2 requires retaining documented information as evidence of the audit program implementation and results.' },
      { key: 'B', text: 'A single verbal note saying "audit done."', isCorrect: false, explanation: 'Inadequate audit records.' },
      { key: 'C', text: 'Sketches on restaurant napkins.', isCorrect: false, explanation: 'Unprofessional.' },
      { key: 'D', text: 'No records needed.', isCorrect: false, explanation: 'Non-compliant.' }
    ]
  },
  {
    id: 91,
    question: 'What outputs must be produced by the Management Review (Clause 9.3)?',
    clauseRef: 'Clause 9.3 - Management Review Outputs',
    options: [
      { key: 'A', text: 'Decisions and actions related to continual improvement opportunities and any needed resource changes to the BCMS.', isCorrect: true, explanation: 'Management review outputs include decisions on improvement and resource allocations.' },
      { key: 'B', text: 'Fictional novels and poetry collections.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'C', text: 'Zero records.', isCorrect: false, explanation: 'Management review outputs must be retained as documented information.' },
      { key: 'D', text: 'Random lottery tickets.', isCorrect: false, explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 92,
    question: 'How should the results of monitoring and measurement (Clause 9.1) be reported?',
    clauseRef: 'Clause 9.1 - Reporting Results',
    options: [
      { key: 'A', text: 'Communicated to relevant management levels and input into the Management Review (Clause 9.3).', isCorrect: true, explanation: 'Performance metrics inform executive review and decision-making.' },
      { key: 'B', text: 'Hidden in encrypted vaults.', isCorrect: false, explanation: 'Inaccessible data cannot guide management.' },
      { key: 'C', text: 'Deleted immediately after calculation.', isCorrect: false, explanation: 'Must be retained as documented information.' },
      { key: 'D', text: 'Posted anonymously on bulletin boards.', isCorrect: false, explanation: 'Unstructured.' }
    ]
  },
  {
    id: 93,
    question: 'Why does ISO 22301 require planned intervals for internal audits (Clause 9.2)?',
    clauseRef: 'Clause 9.2 - Planned Intervals',
    options: [
      { key: 'A', text: 'To ensure the BCMS is continuously verified for conformity to ISO standards and organizational requirements throughout the year.', isCorrect: true, explanation: 'Planned audit schedules ensure systematic coverage of all BCMS clauses and processes.' },
      { key: 'B', text: 'To annoy employees with endless paperwork.', isCorrect: false, explanation: 'Audits ensure system health.' },
      { key: 'C', text: 'To waste company budget.', isCorrect: false, explanation: 'Audits protect investments.' },
      { key: 'D', text: 'To delay business operations.', isCorrect: false, explanation: 'Audits verify operational readiness.' }
    ]
  },

  // --- CLAUSE 10: IMPROVEMENT (Questions 94 - 100) ---
  {
    id: 94,
    question: 'Investigate root cause (lack of single sign-on access), issue Corrective Action Plan (CAP), deploy SSO tokens, and verify effectiveness. Which ISO 22301 clause requires this corrective action cycle?',
    clauseRef: 'Clause 10.1 - Nonconformity & Corrective Action',
    options: [
      { key: 'A', text: 'Clause 10.1 (Nonconformity and Corrective Action).', isCorrect: true, explanation: 'Clause 10.1 dictates reacting to nonconformities, analyzing root causes, taking corrective action, and verifying effectiveness.' },
      { key: 'B', text: 'Clause 4.3', isCorrect: false, explanation: 'Scope.' },
      { key: 'C', text: 'Clause 5.2', isCorrect: false, explanation: 'Policy.' },
      { key: 'D', text: 'Clause 7.1', isCorrect: false, explanation: 'Resources.' }
    ]
  },
  {
    id: 95,
    question: 'What is the ultimate goal of Clause 10.2 (Continual Improvement)?',
    clauseRef: 'Clause 10.2 - Continual Improvement',
    options: [
      { key: 'A', text: 'To continually improve the suitability, adequacy, and effectiveness of the BCMS.', isCorrect: true, explanation: 'Clause 10.2 requires ongoing enhancement of BCMS performance and resilience.' },
      { key: 'B', text: 'To make the organization worse over time.', isCorrect: false, explanation: 'Deterioration is the opposite of continual improvement.' },
      { key: 'C', text: 'To freeze all processes permanently.', isCorrect: false, explanation: 'Freezing prevents improvement.' },
      { key: 'D', text: 'To increase bureaucratic friction.', isCorrect: false, explanation: 'Resilience is the goal.' }
    ]
  },
  {
    id: 96,
    question: 'When a non-conformity occurs (Clause 10.1), what is the FIRST step the organization must take?',
    clauseRef: 'Clause 10.1 - Immediate Reaction',
    options: [
      { key: 'A', text: 'React to the non-conformity, take action to control and correct it, and deal with consequences.', isCorrect: true, explanation: 'Immediate containment and correction precede root-cause analysis.' },
      { key: 'B', text: 'Pretend it never happened.', isCorrect: false, explanation: 'Ignoring non-conformities violates ISO standards.' },
      { key: 'C', text: 'Fire all employees immediately.', isCorrect: false, explanation: 'Drastic and non-compliant.' },
      { key: 'D', text: 'Burn down the office building.', isCorrect: false, explanation: 'Destructive.' }
    ]
  },
  {
    id: 97,
    question: 'Why is root cause analysis mandatory during corrective action (Clause 10.1)?',
    clauseRef: 'Clause 10.1 - Root Cause Analysis',
    options: [
      { key: 'A', text: 'To identify the underlying source of the failure so corrective action prevents the same issue from recurring.', isCorrect: true, explanation: 'Root cause analysis ensures fixes are permanent rather than superficial bandages.' },
      { key: 'B', text: 'To assign blame and punish staff.', isCorrect: false, explanation: 'Corrective action focuses on process fixes, not punitive blame.' },
      { key: 'C', text: 'To write fictional mystery novels.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'D', text: 'To slow down operations.', isCorrect: false, explanation: 'Improves long-term reliability.' }
    ]
  },
  {
    id: 98,
    question: 'What must be evaluated after implementing a corrective action under Clause 10.1?',
    clauseRef: 'Clause 10.1 - Effectiveness Verification',
    options: [
      { key: 'A', text: 'The effectiveness of any corrective action taken.', isCorrect: true, explanation: 'Clause 10.1 explicitly requires verifying that implemented corrective actions successfully resolved the issue.' },
      { key: 'B', text: 'How many paperclips were used.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'C', text: 'Employee coffee preferences.', isCorrect: false, explanation: 'Irrelevant.' },
      { key: 'D', text: 'Local weather forecasts.', isCorrect: false, explanation: 'Irrelevant.' }
    ]
  },
  {
    id: 99,
    question: 'How does Clause 10.2 (Continual Improvement) differ from Clause 10.1 (Corrective Action)?',
    clauseRef: 'Clause 10.1 vs 10.2',
    options: [
      { key: 'A', text: 'Clause 10.1 reacts to specific non-conformities/failures, while Clause 10.2 proactively seeks overall performance enhancement even when no failure occurred.', isCorrect: true, explanation: 'Corrective action fixes problems; continual improvement proactively enhances good systems.' },
      { key: 'B', text: 'They are identical terms.', isCorrect: false, explanation: 'Reactive correction vs proactive enhancement.' },
      { key: 'C', text: 'Clause 10.1 is for finance, Clause 10.2 is for lunch.', isCorrect: false, explanation: 'Incorrect.' },
      { key: 'D', text: 'Neither clause is required by ISO 22301.', isCorrect: false, explanation: 'Both are mandatory ISO clauses.' }
    ]
  },
  {
    id: 100,
    question: 'What documented information must be retained regarding non-conformities and corrective actions (Clause 10.1)?',
    clauseRef: 'Clause 10.1 - Corrective Action Records',
    options: [
      { key: 'A', text: 'Nature of non-conformities, subsequent actions taken, and results of all corrective actions.', isCorrect: true, explanation: 'Clause 10.1 requires retaining documented evidence of non-conformities and corrective action results.' },
      { key: 'B', text: 'No records need to be kept.', isCorrect: false, explanation: 'Documented evidence is mandatory.' },
      { key: 'C', text: 'Only casual hallway gossip notes.', isCorrect: false, explanation: 'Unprofessional.' },
      { key: 'D', text: 'Fictional stories.', isCorrect: false, explanation: 'Unacceptable audit evidence.' }
    ]
  }
];
