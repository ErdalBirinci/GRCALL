import { AuditScenario } from '../types';

export const AUDIT_SCENARIOS: AuditScenario[] = [
  {
    id: 'audit_1',
    department: 'Calibration & Metrology Lab',
    auditeeName: 'Dr. Kai Thorne',
    auditeeRole: 'R&D & Lab Supervisor',
    auditeeAvatar: 'kai',
    clauseRef: 'Clause 7.1.5 (Monitoring & Measuring Resources)',
    clauseApplicable: '7.1.5',
    scenarioDescription: 'You are auditing the Calibration Metrology bench at Titan Dynamics. You ask Dr. Kai to show the calibration log for Pressure Gauge PG-404, which was used yesterday to certify high-pressure turbine seals for an aerospace client.',
    documentSnippet: {
      title: 'Equipment Calibration Tag & Record Sheet',
      code: 'DOC-CAL-PG404',
      content: `Equipment ID: PG-404 (Digital Pressure Sensor)
Last Calibration Date: 14-Jan-2023
Next Due Date: 14-Jan-2024 (EXPIRED 18 MONTHS AGO!)
Status: ACTIVE IN USE ON LINE 2
Calibration Standard: NIST-Traceable Gauge #001 (Not verified since 2022)`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Dr. Kai, Pressure Gauge PG-404 expired 18 months ago. Was this instrument verified against a traceable standard before inspecting yesterday’s aerospace turbine seals?',
        emotion: 'strict',
      },
      {
        characterId: 'kai',
        text: 'Well, Inspector Nova... it looks clean and feels accurate when I push the reset button! We were in a huge rush to ship the batch, so we didn’t bother sending it out for annual NIST recalibration.',
        emotion: 'concerned',
      },
      {
        characterId: 'nova',
        text: 'And did you evaluate the validity of past pressure measurements taken with this gauge over the past 18 months?',
        emotion: 'strict',
      },
      {
        characterId: 'kai',
        text: 'No, we haven’t checked any of those past 5,000 units.',
        emotion: 'frantic',
      },
    ],
    correctFinding: 'Major NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Major Nonconformity against Clause 7.1.5. Equipment expired by 18 months used on critical flight parts, with total failure to evaluate previous measurement validity, posing severe customer quality risk.',
        isCorrect: true,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor Nonconformity because only one tool was affected.',
        isCorrect: false,
      },
      {
        type: 'OFI',
        rationale: 'Opportunity for Improvement to buy digital calibration stickers.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity because the tool feels clean.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_2',
    department: 'CNC Machining Shop Floor',
    auditeeName: 'Maya Lin',
    auditeeRole: 'Operations Manager',
    auditeeAvatar: 'maya',
    clauseRef: 'Clause 7.5.3 (Control of Documented Information)',
    clauseApplicable: '7.5.3',
    scenarioDescription: 'On Assembly Line 3, CNC Machinist Leo is turning titanium shafts. You inspect his station and notice a dog-eared printed work instruction sheet pinned to the machine frame.',
    documentSnippet: {
      title: 'Shop Floor Work Instruction Paper Copy',
      code: 'WI-CNC-004',
      content: `DOCUMENT TITLE: Machining Tolerance Specs - Shaft 88A
PRINT DATE: March 12, 2018 (MARK: "UNCONTROLLED PRINT")
STAMP: REV A
OPERATIONAL SPEED: 1,200 RPM | TOLERANCE: ±0.05 mm
(NOTE: Central Cloud Server shows Active Document WI-CNC-004 is REV D, updated to ±0.01 mm tolerance in 2025!)`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Maya, the operator is machining parts using Revision A from 2018, which has a ±0.05 mm tolerance. Engineering released Revision D in 2025 requiring ±0.01 mm tolerance!',
        emotion: 'strict',
      },
      {
        characterId: 'maya',
        text: 'Oh dear! Leo prefers paper prints because he doesn’t like clicking the shop floor iPad screen. We forgot to collect old paper prints when Revision D was published.',
        emotion: 'concerned',
      },
    ],
    correctFinding: 'Minor NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'System-wide breakdown of all document servers.',
        isCorrect: false,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor Nonconformity against Clause 7.5.3. Isolated failure to control distribution and prevent unauthorized use of obsolete documented information on a single machine line.',
        isCorrect: true,
      },
      {
        type: 'OFI',
        rationale: 'Observation suggesting buying iPad mounts.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity because the paper print is still legible.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_3',
    department: 'Executive Suite & Top Management',
    auditeeName: 'CEO Victor Vance',
    auditeeRole: 'Chief Executive Officer',
    auditeeAvatar: 'victor',
    clauseRef: 'Clause 5.1 & 9.3 (Leadership & Management Review)',
    clauseApplicable: '5.1 / 9.3',
    scenarioDescription: 'You sit down with CEO Victor Vance to audit Executive Leadership and Management Review records.',
    documentSnippet: {
      title: 'Executive Meeting Records & Management Review File',
      code: 'EXEC-MR-2025',
      content: `FILE CONTENTS: EMPTY (No records of Management Review meetings for past 24 months).
QUALITY POLICY STATEMENT: Signed in 2016, never reviewed since.
KPI METRICS REVIEW: CEO states QMS performance is handled exclusively by Quality Dept.`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'CEO Victor, where are the minutes and action records from your required annual ISO 9001 Management Review meetings under Clause 9.3?',
        emotion: 'strict',
      },
      {
        characterId: 'victor',
        text: 'Inspector Nova, I am a busy executive! I don’t have time for management reviews or looking at quality audit charts. That’s why I pay Maya! I haven’t held a quality review in 2 years.',
        emotion: 'determined',
      },
    ],
    correctFinding: 'Major NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Major Nonconformity against Clause 5.1 (Leadership Accountability) and Clause 9.3 (Management Review). Complete absence of top management review for 2 years and total breakdown of executive QMS governance.',
        isCorrect: true,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor NC because CEO was polite.',
        isCorrect: false,
      },
      {
        type: 'OFI',
        rationale: 'OFI to send CEO to a seminar.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity because CEOs can delegate everything.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_4',
    department: 'Procurement & Warehouse',
    auditeeName: 'Sam Sterling',
    auditeeRole: 'Supply Chain Director',
    auditeeAvatar: 'sam',
    clauseRef: 'Clause 8.4 (Control of Externally Provided Processes)',
    clauseApplicable: '8.4',
    scenarioDescription: 'You audit receiving warehouse stock. You find 500 kg of raw Titanium Grade 5 bars received yesterday.',
    documentSnippet: {
      title: 'Goods Receiving Slip & Supplier File',
      code: 'PO-77890',
      content: `SUPPLIER: QuickAlloy Spot Market Traders
STATUS ON APPROVED SUPPLIER LIST (ASL): NOT LISTED (Unvetted vendor)
CERTIFICATE OF ANALYSIS (CoA): MISSING / NOT REQUESTED
RECEIVING INSPECTION STAMP: NONE (Bypassed directly to production rack)`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Sam, QuickAlloy Traders is not on your Approved Supplier List, and there is no Certificate of Conformance or receiving inspection recorded for this raw titanium batch!',
        emotion: 'strict',
      },
      {
        characterId: 'sam',
        text: 'They offered a 40% discount on a phone call! We didn’t have time to run vendor evaluation forms or check material purity certificates.',
        emotion: 'concerned',
      },
    ],
    correctFinding: 'Major NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Major Nonconformity against Clause 8.4. Purchasing critical structural raw material from an unvetted vendor without ASL evaluation or incoming material verification, risking catastrophic product failure.',
        isCorrect: true,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor NC because discount was good.',
        isCorrect: false,
      },
      {
        type: 'OFI',
        rationale: 'OFI to negotiate better discounts.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity because metal looks shiny.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_5',
    department: 'R&D Product Development',
    auditeeName: 'Dr. Kai Thorne',
    auditeeRole: 'R&D Lead',
    auditeeAvatar: 'kai',
    clauseRef: 'Clause 8.3.4 (Design & Development Controls)',
    clauseApplicable: '8.3.4',
    scenarioDescription: 'Auditing the R&D launch gate for the new Aero-Battery Pack Model X.',
    documentSnippet: {
      title: 'Design Gate Review File',
      code: 'DVP-MODEL-X',
      content: `DESIGN INPUT REQUIREMENT: Operating range -30°C to +60°C in humid environment.
DESIGN VERIFICATION: Theoretical CAD calculations complete.
DESIGN VALIDATION TEST REPORT: MISSING (No physical environmental chamber testing performed prior to releasing to mass manufacturing).`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Dr. Kai, where are the recorded Design Validation results proving the battery pack operates safely at -30°C in real operational conditions before mass production sign-off?',
        emotion: 'strict',
      },
      {
        characterId: 'kai',
        text: 'Oh, my CAD simulations looked great on screen! We didn’t actually test real physical prototypes in a cold chamber because mass production was starting Monday.',
        emotion: 'frantic',
      },
    ],
    correctFinding: 'Major NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Major Nonconformity against Clause 8.3.4. Releasing product to mass production without performing required Design Validation testing under specified operating conditions.',
        isCorrect: true,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor NC because CAD model was accurate.',
        isCorrect: false,
      },
      {
        type: 'OFI',
        rationale: 'OFI to upgrade CAD monitors.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_6',
    department: 'Shipping & Quarantine Bay',
    auditeeName: 'Maya Lin',
    auditeeRole: 'Operations Manager',
    auditeeAvatar: 'maya',
    clauseRef: 'Clause 8.7 (Control of Nonconforming Outputs)',
    clauseApplicable: '8.7',
    scenarioDescription: 'Walking through the final shipping bay next to loading dock 2.',
    documentSnippet: {
      title: 'Shipping Dock Visual Inspection',
      code: 'BAY-SHIPPING-2',
      content: `LOCATION: Final Pallet Staging Area
OBSERVATION: 3 crates containing 40 rejected hydraulic pumps sitting directly beside ready-to-ship crates.
TAGGING: NO RED TAGS, NO QUARANTINE CORDONS.
DISPOSITION RECORD: NONE (Pumps rejected by QC yesterday but left in open transit zone).`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Maya! Rejected pumps are sitting un-tagged right next to finished goods ready for customer loading!',
        emotion: 'strict',
      },
      {
        characterId: 'maya',
        text: 'Yikes! The quarantine room door key was lost, so we temporarily set them here. We promised the warehouse forklift driver would remember not to ship them.',
        emotion: 'concerned',
      },
    ],
    correctFinding: 'Major NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Major Nonconformity against Clause 8.7. Failure to physically segregate and identify nonconforming outputs, creating an immediate severe risk of unintended delivery to customers.',
        isCorrect: true,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor NC because forklift driver has good memory.',
        isCorrect: false,
      },
      {
        type: 'OFI',
        rationale: 'OFI to make spare keys.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_7',
    department: 'Human Resources & Workforce Training',
    auditeeName: 'Sarah Jenkins',
    auditeeRole: 'HR & Competence Lead',
    auditeeAvatar: 'sarah',
    clauseRef: 'Clause 7.2 (Competence Records)',
    clauseApplicable: '7.2',
    scenarioDescription: 'Auditing HR onboarding records for 5 newly hired laser welding technicians operating in Bay 4.',
    documentSnippet: {
      title: 'HR Employee Qualification Folder',
      code: 'HR-QUAL-WELD-2025',
      content: `EMPLOYEE NAME: Alex Rivera (Laser Welder)
HIRE DATE: 10-Jan-2025
CERTIFICATIONS: High School Diploma on file.
SKILLS ASSESSMENT / SAFETY VERIFICATION: MISSING.
TRAINING RECORD: Empty folder. Operates 5kW laser cutter independently.`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Sarah, where is the documented evidence of competence and certified safety qualification for Alex operating the 5kW laser cutter?',
        emotion: 'strict',
      },
      {
        characterId: 'sarah',
        text: 'Alex said during the interview that he welded for 5 years at another shop. We haven’t conducted a formal skills evaluation or logged certificates yet.',
        emotion: 'concerned',
      },
    ],
    correctFinding: 'Minor NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'System-wide HR shutdown.',
        isCorrect: false,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor Nonconformity against Clause 7.2. Failure to retain documented information as evidence of competence for a high-risk manufacturing role.',
        isCorrect: true,
      },
      {
        type: 'OFI',
        rationale: 'OFI to buy better file cabinets.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity because Alex is confident.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_8',
    department: 'Customer Service & Sales',
    auditeeName: 'Sam Sterling',
    auditeeRole: 'Commercial Director',
    auditeeAvatar: 'sam',
    clauseRef: 'Clause 8.2.3 (Review of Requirements for Products)',
    clauseApplicable: '8.2.3',
    scenarioDescription: 'Auditing order contract review records for a $2,000,000 custom valve contract.',
    documentSnippet: {
      title: 'Customer Purchase Order & Sales Log',
      code: 'PO-CUSTOM-VALVE-90',
      content: `CUSTOMER REQUIREMENT: Subsea pressure rating 10,000 PSI + Special Monel Coating.
SALES SIGN-OFF: Contract accepted by Sales Team on Monday.
ENGINEERING REVIEW STAMP: NONE (Engineering was not consulted prior to contract acceptance).
MANUFACTURING FEASIBILITY STUDY: NOT CONDUCTED (Production says Monel coating machine unavailable).`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Sam! Sales accepted a 10,000 PSI subsea valve order with Monel coating without checking if Titan Dynamics has the technical capability or equipment to manufacture it!',
        emotion: 'strict',
      },
      {
        characterId: 'sam',
        text: 'The customer offered a 20% bonus if we signed immediately! We figured we would figure out manufacturing feasibility after taking their deposit.',
        emotion: 'determined',
      },
    ],
    correctFinding: 'Major NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Major Nonconformity against Clause 8.2.3. Failure to review product requirements and verify organizational capability before committing to supply products to the customer.',
        isCorrect: true,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor NC because sales bonus was high.',
        isCorrect: false,
      },
      {
        type: 'OFI',
        rationale: 'OFI to buy higher calculator screens.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_9',
    department: 'Quality Assurance & Internal Audit Team',
    auditeeName: 'Sarah Jenkins',
    auditeeRole: 'Lead Internal Auditor',
    auditeeAvatar: 'sarah',
    clauseRef: 'Clause 9.2.2 (Internal Audit Impartiality)',
    clauseApplicable: '9.2.2',
    scenarioDescription: 'Auditing the Annual Internal Audit Schedule and Auditor Assignment Matrix.',
    documentSnippet: {
      title: 'Internal Audit Report File',
      code: 'AUDIT-REPORT-QA-2025',
      content: `AUDITED DEPARTMENT: Quality Assurance Inspection Bay
LEAD AUDITOR ASSIGNED: Sarah Jenkins (Quality Assurance Lead Supervisor)
AUDIT FINDING: 100% Pass rate logged.
REMARKS: Auditor inspected her own inspection logbooks and calibration release stamps.`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Sarah, you audited the Quality Assurance department where you serve as direct supervisor! How is audit objectivity and impartiality maintained under Clause 9.2.2?',
        emotion: 'strict',
      },
      {
        characterId: 'sarah',
        text: 'Well, I know my own department best! It saved time rather than training someone from production to audit QA.',
        emotion: 'concerned',
      },
    ],
    correctFinding: 'Major NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Major Nonconformity against Clause 9.2.2(c). Failure to select auditors to ensure objectivity and impartiality of the audit process (auditors auditing their own work).',
        isCorrect: true,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor NC because Sarah was thorough.',
        isCorrect: false,
      },
      {
        type: 'OFI',
        rationale: 'OFI to invite external coffee guests.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_10',
    department: 'Maintenance & Infrastructure',
    auditeeName: 'Maya Lin',
    auditeeRole: 'Facilities Manager',
    auditeeAvatar: 'maya',
    clauseRef: 'Clause 7.1.3 & 7.1.4 (Infrastructure & Operational Environment)',
    clauseApplicable: '7.1.3 / 7.1.4',
    scenarioDescription: 'Auditing cleanroom assembly bay 2 where sensitive optical aerospace lenses are packaged.',
    documentSnippet: {
      title: 'Cleanroom Environmental Log Sheet',
      code: 'LOG-CLEAN-BAY2',
      content: `REQUIRED ENVIRONMENT: Class 10,000 Cleanroom | Temp: 20°C ±2°C | Humidity: 40-50%
ACTUAL READINGS: Temp: 32°C | Humidity: 85% (HVAC Chiller broke 3 weeks ago).
DUST PARTICLES: 5x over allowable limit.
PRODUCT STATUS: Lenses being packaged inside fogged cleanroom bay.`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Maya, humidity in cleanroom 2 is 85% and dust is 5x over limit due to a broken HVAC chiller! Lenses are fogging up during final sealing!',
        emotion: 'strict',
      },
      {
        characterId: 'maya',
        text: 'Maintenance put in a work order 3 weeks ago, but we kept lens packaging running so we wouldn’t miss monthly revenue targets.',
        emotion: 'frantic',
      },
    ],
    correctFinding: 'Major NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Major Nonconformity against Clause 7.1.4. Failure to determine, provide, and maintain the environment necessary for the operation of processes and to achieve conformity of products.',
        isCorrect: true,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor NC because room felt warm.',
        isCorrect: false,
      },
      {
        type: 'OFI',
        rationale: 'OFI to install desk fans.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_11',
    department: 'Continuous Improvement & CAPA',
    auditeeName: 'Dr. Kai Thorne',
    auditeeRole: 'Process Engineer',
    auditeeAvatar: 'kai',
    clauseRef: 'Clause 10.2 (Corrective Action Effectiveness)',
    clauseApplicable: '10.2',
    scenarioDescription: 'Auditing CAPA Log #2024-88 regarding recurring hydraulic oil leaks on CNC Press #4.',
    documentSnippet: {
      title: 'Corrective Action Record (CAPA)',
      code: 'CAPA-2024-88',
      content: `PROBLEM: Hydraulic press oil leak caused 100 bad stampings.
IMMEDIATE CORRECTION: Wiped up leaked oil on floor with shop rags.
ROOT CAUSE ANALYSIS: "Operator didn't wipe fast enough."
PREVENTIVE ACTION: None recorded.
EFFECTIVENESS REVIEW: Marked "CLOSED" 1 hour after incident without follow-up verification.`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Dr. Kai, this CAPA was closed 1 hour after wiping up leaked oil with rags! Where is the 5-Whys root cause analysis, systemic corrective action, and effectiveness review?',
        emotion: 'strict',
      },
      {
        characterId: 'kai',
        text: 'Wiping up the floor fixed the puddle! We like to close CAPA tickets quickly so our monthly metrics charts look green!',
        emotion: 'concerned',
      },
    ],
    correctFinding: 'Major NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Major Nonconformity against Clause 10.2. Treating immediate correction as root cause action, failing to evaluate root cause, and closing CAPAs without reviewing effectiveness.',
        isCorrect: true,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor NC because rags were clean.',
        isCorrect: false,
      },
      {
        type: 'OFI',
        rationale: 'OFI to buy microfiber towels.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_12',
    department: 'Strategic Planning & Context',
    auditeeName: 'CEO Victor Vance',
    auditeeRole: 'Chief Executive Officer',
    auditeeAvatar: 'victor',
    clauseRef: 'Clause 4.1 & 4.2 (Context & Interested Parties Review)',
    clauseApplicable: '4.1 / 4.2',
    scenarioDescription: 'Auditing the Annual Context Matrix and Interested Parties Register.',
    documentSnippet: {
      title: 'QMS Context & SWOT Analysis Register',
      code: 'REG-CONTEXT-2025',
      content: `LAST REVIEW DATE: June 2021 (4 Years Ago).
RECENT MARKET CHANGES: New EU Environmental Cyber-Security Directive enacted in 2024 requiring firmware encryption.
ORGANIZATIONAL ACTION: None. Management unaware of new directive.`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Victor, your organization context matrix hasn’t been reviewed since 2021. You missed a mandatory EU directive enacted in 2024 that affects your export drone products!',
        emotion: 'strict',
      },
      {
        characterId: 'victor',
        text: 'We set up our SWOT chart back in 2021 when we got certified. Does ISO 9001 expect us to monitor changing legal issues constantly?',
        emotion: 'concerned',
      },
    ],
    correctFinding: 'Major NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Major Nonconformity against Clause 4.1 & 4.2. Failure to monitor and review information about external legal issues and interested party requirements, leaving products non-compliant.',
        isCorrect: true,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor NC because 2021 SWOT looked nice.',
        isCorrect: false,
      },
      {
        type: 'OFI',
        rationale: 'OFI to subscribe to tech newsletters.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_13',
    department: 'Product Identification & Traceability',
    auditeeName: 'Maya Lin',
    auditeeRole: 'Warehouse Supervisor',
    auditeeAvatar: 'maya',
    clauseRef: 'Clause 8.5.2 (Identification & Traceability)',
    clauseApplicable: '8.5.2',
    scenarioDescription: 'Auditing bin storage containing 500 heat-treated turbine pins in Rack B.',
    documentSnippet: {
      title: 'Component Bin Inspection Slip',
      code: 'BIN-RACK-B',
      content: `PART NUMBER: TP-99 (Turbine Pins)
LOT NUMBER / HEAT TREATMENT TAG: MISSING.
STATUS: Mixed lot containing raw steel pins and heat-treated pins in same unlabelled container.`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Maya, raw steel pins and hardened heat-treated pins are mixed together in the same bin without lot numbers or status tags!',
        emotion: 'strict',
      },
      {
        characterId: 'maya',
        text: 'Oh! The heat-treated ones are slightly darker gray, so skilled operators can usually tell them apart by holding them under a bright lamp.',
        emotion: 'concerned',
      },
    ],
    correctFinding: 'Major NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Major Nonconformity against Clause 8.5.2. Failure to identify outputs throughout production to ensure product conformity and complete loss of material traceability.',
        isCorrect: true,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor NC because lamp was bright.',
        isCorrect: false,
      },
      {
        type: 'OFI',
        rationale: 'OFI to buy better desk lamps.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_14',
    department: 'Customer Satisfaction & Feedback',
    auditeeName: 'Sam Sterling',
    auditeeRole: 'Commercial Director',
    auditeeAvatar: 'sam',
    clauseRef: 'Clause 9.1.2 (Customer Satisfaction Monitoring)',
    clauseApplicable: '9.1.2',
    scenarioDescription: 'Auditing customer perception and satisfaction evaluation records under Clause 9.1.2.',
    documentSnippet: {
      title: 'Customer Satisfaction Evaluation File',
      code: 'FILE-CUST-SAT',
      content: `SURVEY RESULTS: NONE (No surveys sent).
FEEDBACK METRICS: "Zero written complaint letters received in mailbox = 100% Customer Satisfaction."
NOTE: Key client filed 3 verbal complaints over phone regarding late shipments last month.`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Sam, your QMS customer satisfaction system relies solely on assuming no news is good news, while ignoring logged phone complaints about late shipments!',
        emotion: 'strict',
      },
      {
        characterId: 'sam',
        text: 'If customers are really angry, they write formal letters! If they don’t write letters, we mark customer satisfaction at 100%.',
        emotion: 'determined',
      },
    ],
    correctFinding: 'Minor NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Complete loss of all business.',
        isCorrect: false,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor Nonconformity against Clause 9.1.2. Reliance solely on absence of written complaints without active monitoring of customer perception and feedback methods.',
        isCorrect: true,
      },
      {
        type: 'OFI',
        rationale: 'OFI to buy postal stamps.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_15',
    department: 'Preservation of Goods & Storage',
    auditeeName: 'Maya Lin',
    auditeeRole: 'Logistics Manager',
    auditeeAvatar: 'maya',
    clauseRef: 'Clause 8.5.4 (Preservation of Outputs)',
    clauseApplicable: '8.5.4',
    scenarioDescription: 'Auditing storage conditions for moisture-sensitive electronic drone controllers in Warehouse Zone 3.',
    documentSnippet: {
      title: 'Warehouse Storage Condition Report',
      code: 'WH-ZONE-3',
      content: `ITEM: Precision Circuit Boards (Model PCB-4)
STORAGE REQUIREMENT: Sealed anti-static moisture barrier bags with desiccant.
ACTUAL CONDITION: Stacked unsealed on open wooden pallets directly under a dripping roof leak.`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Maya! Sensitive circuit boards are stored unsealed under a leaking roof in Warehouse Zone 3!',
        emotion: 'strict',
      },
      {
        characterId: 'maya',
        text: 'We ran out of plastic wrap last week. We put a plastic bucket next to the leak, but it overflowed last night.',
        emotion: 'frantic',
      },
    ],
    correctFinding: 'Major NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Major Nonconformity against Clause 8.5.4. Failure to preserve outputs during handling, contamination control, and storage, causing severe product damage risk.',
        isCorrect: true,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor NC because bucket was present.',
        isCorrect: false,
      },
      {
        type: 'OFI',
        rationale: 'OFI to buy bigger buckets.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_16',
    department: 'Organizational Knowledge Management',
    auditeeName: 'Sarah Jenkins',
    auditeeRole: 'HR Director',
    auditeeAvatar: 'sarah',
    clauseRef: 'Clause 7.1.6 (Organizational Knowledge)',
    clauseApplicable: '7.1.6',
    scenarioDescription: 'Auditing how Titan Dynamics retains critical process knowledge when key personnel retire.',
    documentSnippet: {
      title: 'Organizational Knowledge Transfer Audit',
      code: 'KNOWLEDGE-716',
      content: `PROCESS: Proprietary Anodizing Dip Formula
KNOWLEDGE HOLDER: Chief Chemist Bob (Retiring in 5 days).
DOCUMENTED PROCEDURE: NONE (Formula exists only in Bob’s personal notebook).
TRAINING / SUCCESSION PLAN: None established.`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Sarah, your sole anodizing chemist Bob retires in 5 days, and your proprietary dip process isn’t documented anywhere in the QMS!',
        emotion: 'strict',
      },
      {
        characterId: 'sarah',
        text: 'Bob promised he would answer his personal cell phone if we get stuck after he moves to Florida!',
        emotion: 'concerned',
      },
    ],
    correctFinding: 'Minor NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Total bankruptcy of chemical division.',
        isCorrect: false,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor Nonconformity against Clause 7.1.6. Failure to determine, maintain, and make available organizational knowledge necessary for process operation.',
        isCorrect: true,
      },
      {
        type: 'OFI',
        rationale: 'OFI to buy Bob a retirement cake.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_17',
    department: 'Post-Delivery Support & Warranty',
    auditeeName: 'Sam Sterling',
    auditeeRole: 'Customer Support Lead',
    auditeeAvatar: 'sam',
    clauseRef: 'Clause 8.5.5 (Post-Delivery Activities)',
    clauseApplicable: '8.5.5',
    scenarioDescription: 'Auditing post-delivery field failure handling for medical centrifuge drives.',
    documentSnippet: {
      title: 'Field Warranty Failure Log',
      code: 'LOG-WARRANTY-MED',
      content: `CONTRACT REQUIREMENT: Mandatory 24-hour emergency field service replacement and failure reporting to health authorities.
ACTUAL PERFORMANCE: Customer reported drive failure on March 1. Field team dispatched March 25 (24 days late). No notification sent to health authorities.`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Sam! Your contract and regulatory requirements mandate 24-hour field response, yet you waited 24 days to respond to a medical device failure!',
        emotion: 'strict',
      },
      {
        characterId: 'sam',
        text: 'Our field technician was on vacation in Hawaii, so we waited until he returned before checking the warranty ticket.',
        emotion: 'concerned',
      },
    ],
    correctFinding: 'Major NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Major Nonconformity against Clause 8.5.5. Severe breach of post-delivery activities and statutory/contractual emergency obligations.',
        isCorrect: true,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor NC because Hawaii is nice.',
        isCorrect: false,
      },
      {
        type: 'OFI',
        rationale: 'OFI to grant more vacation days.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_18',
    department: 'Management Review Outputs',
    auditeeName: 'CEO Victor Vance',
    auditeeRole: 'Chief Executive Officer',
    auditeeAvatar: 'victor',
    clauseRef: 'Clause 9.3.3 (Management Review Outputs)',
    clauseApplicable: '9.3.3',
    scenarioDescription: 'Auditing documented outputs and action decisions from the recent executive management review.',
    documentSnippet: {
      title: 'Management Review Minutes & Action Log',
      code: 'MIN-MR-2025',
      content: `MEETING DATE: Nov 14, 2025.
ATTENDEES: CEO Victor Vance, Ops Manager Maya Lin.
DECISIONS / ACTIONS RECORDED: "Meeting was good. Quality is high. Coffee was served."
ASSIGNED OWNERS / DEADLINES / RESOURCE ALLOCATIONS: NONE.`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Victor, where are the recorded management review outputs regarding opportunities for improvement, QMS changes needed, and resource allocation decisions under Clause 9.3.3?',
        emotion: 'strict',
      },
      {
        characterId: 'victor',
        text: 'We discussed lots of ideas verbally while drinking coffee! Why do we need to write down deadlines and owners in an action register?',
        emotion: 'determined',
      },
    ],
    correctFinding: 'Minor NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Total company closure.',
        isCorrect: false,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor Nonconformity against Clause 9.3.3. Failure to include documented outputs detailing decisions related to improvement opportunities, QMS resource needs, and action ownership.',
        isCorrect: true,
      },
      {
        type: 'OFI',
        rationale: 'OFI to switch coffee brands.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_19',
    department: 'Control of Property Belonging to Customers',
    auditeeName: 'Dr. Kai Thorne',
    auditeeRole: 'R&D Supervisor',
    auditeeAvatar: 'kai',
    clauseRef: 'Clause 8.5.3 (Property Belonging to Customers)',
    clauseApplicable: '8.5.3',
    scenarioDescription: 'Auditing customer-supplied testing fixtures provided by NASA for spacecraft valve validation.',
    documentSnippet: {
      title: 'Customer Property Log & Condition Report',
      code: 'NASA-FIX-001',
      content: `EQUIPMENT: NASA Master Calibration Block #001
STATUS: Dropped by technician yesterday; precision reference surface cracked.
REPORTING TO CUSTOMER: NONE (Technician attempted to hide crack with silver epoxy paint).`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Dr. Kai! A customer-owned master test block from NASA was damaged and painted over without notifying NASA!',
        emotion: 'strict',
      },
      {
        characterId: 'kai',
        text: 'We were afraid NASA would be upset, so we tried to repair the crack with epoxy before sending it back.',
        emotion: 'frantic',
      },
    ],
    correctFinding: 'Major NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Major Nonconformity against Clause 8.5.3. Failure to report damaged customer property to the customer and retain documented information on what occurred.',
        isCorrect: true,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor NC because epoxy was silver.',
        isCorrect: false,
      },
      {
        type: 'OFI',
        rationale: 'OFI to buy stronger epoxy.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_20',
    department: 'Release of Products & Services',
    auditeeName: 'Sarah Jenkins',
    auditeeRole: 'Quality Inspector',
    auditeeAvatar: 'sarah',
    clauseRef: 'Clause 8.6 (Release of Products and Services)',
    clauseApplicable: '8.6',
    scenarioDescription: 'Auditing final shipping inspection documentation for 100 aircraft landing gear pins.',
    documentSnippet: {
      title: 'Final Quality Release Certificate',
      code: 'CERT-REL-992',
      content: `BATCH ID: LGP-992 (100 Pins)
FINAL DIMENSIONAL INSPECTION SIGN-OFF: MISSING.
METALLURGICAL HARDNESS TEST SIGN-OFF: MISSING.
RELEASE AUTHORIZATION SIGNATURE: Bypassed by Shipping Clerk to meet 5 PM freight truck deadline.`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Sarah! 100 aircraft landing gear pins were shipped to the airport without final inspection sign-off or recorded authorization by a qualified inspector!',
        emotion: 'strict',
      },
      {
        characterId: 'sarah',
        text: 'The freight driver was honking his horn at dock 1! If we didn’t hand over the boxes immediately, we would have incurred a $500 shipping delay penalty.',
        emotion: 'concerned',
      },
    ],
    correctFinding: 'Major NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Major Nonconformity against Clause 8.6. Releasing products to the customer before planned inspection arrangements have been satisfactorily completed and authorized.',
        isCorrect: true,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor NC because freight driver was impatient.',
        isCorrect: false,
      },
      {
        type: 'OFI',
        rationale: 'OFI to buy noise-canceling headphones for freight driver.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_21',
    department: 'Operational Planning & Control',
    auditeeName: 'Maya Lin',
    auditeeRole: 'Operations Manager',
    auditeeAvatar: 'maya',
    clauseRef: 'Clause 8.1 (Operational Planning)',
    clauseApplicable: '8.1',
    scenarioDescription: 'Auditing process criteria and control parameters for automated circuit board wave soldering.',
    documentSnippet: {
      title: 'Production Setup Sheet & Traveler',
      code: 'TRAVELER-PCB-100',
      content: `PROCESS STEP: Wave Soldering Temperature & Conveyor Speed
PROCESS CRITERIA SPECIFIED: NONE ("Set dials based on operator experience").
INSPECTION FREQUENCY: Not defined on shop floor routing traveler.`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Maya, there are no defined process criteria, temperature limits, or inspection gates specified on the soldering traveler sheet!',
        emotion: 'strict',
      },
      {
        characterId: 'maya',
        text: 'Our senior technician Mike has 15 years experience and sets the dials by feeling heat radiating off the solder bath.',
        emotion: 'concerned',
      },
    ],
    correctFinding: 'Minor NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'System collapse.',
        isCorrect: false,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor Nonconformity against Clause 8.1. Failure to establish process criteria and controls for operational planning.',
        isCorrect: true,
      },
      {
        type: 'OFI',
        rationale: 'OFI to buy thermal gloves for Mike.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_22',
    department: 'Monitoring & Measurement of Processes',
    auditeeName: 'Dr. Kai Thorne',
    auditeeRole: 'Process Data Analyst',
    auditeeAvatar: 'kai',
    clauseRef: 'Clause 9.1.1 (Monitoring, Measurement, Analysis)',
    clauseApplicable: '9.1.1',
    scenarioDescription: 'Auditing process metric monitoring for CNC scrap rate trends.',
    documentSnippet: {
      title: 'Process Performance Analysis Chart',
      code: 'CHART-SCRAP-2025',
      content: `METRIC: CNC Scrap Percentage (Monthly Target: < 2.0%)
ACTUAL METRICS LOGGED: Jan: 8.5% | Feb: 12.1% | Mar: 14.3%
ANALYSIS / ACTION TAKEN: NONE (Charts compiled and filed in cabinet without review or reporting).`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Dr. Kai, your scrap rate surged to 14.3%, yet no data analysis or corrective evaluations were performed despite missing your KPI target for 3 consecutive months!',
        emotion: 'strict',
      },
      {
        characterId: 'kai',
        text: 'Clause 9.1 says we have to measure data, and we did measure it! It didn’t say we had to stop making scrap.',
        emotion: 'concerned',
      },
    ],
    correctFinding: 'Minor NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'System-wide plant shutdown.',
        isCorrect: false,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor Nonconformity against Clause 9.1.1. Collecting performance data without evaluating results or taking required action when planned targets are not met.',
        isCorrect: true,
      },
      {
        type: 'OFI',
        rationale: 'OFI to print charts in color.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_23',
    department: 'Control of Changes in Operations',
    auditeeName: 'Maya Lin',
    auditeeRole: 'Production Supervisor',
    auditeeAvatar: 'maya',
    clauseRef: 'Clause 8.5.6 (Control of Changes)',
    clauseApplicable: '8.5.6',
    scenarioDescription: 'Auditing unapproved chemical solvent substitution in the ultrasonic parts washer.',
    documentSnippet: {
      title: 'Chemical Change Authorization Form',
      code: 'ECN-CHEM-009',
      content: `STANDARD SOLVENT: Isopropyl Alcohol 99% (Approved in QMS SOP-WASH-01)
ACTUAL SOLVENT USED: Acetone (Substituted by operator yesterday)
CHANGE REVIEW / RISK ASSESSMENT: MISSING (Acetone melted rubber seals on 200 precision valves).`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Maya! An operator substituted Acetone for Isopropyl Alcohol without a Engineering Change Notice (ECN) review, melting rubber seals on 200 valves!',
        emotion: 'strict',
      },
      {
        characterId: 'maya',
        text: 'The alcohol barrel was empty, so the operator grabbed acetone from the paint shop because it cleans fast.',
        emotion: 'frantic',
      },
    ],
    correctFinding: 'Major NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Major Nonconformity against Clause 8.5.6. Uncontrolled operational change without reviewing consequences or obtaining authorized sign-off, resulting in product destruction.',
        isCorrect: true,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor NC because acetone cleans fast.',
        isCorrect: false,
      },
      {
        type: 'OFI',
        rationale: 'OFI to label barrels bigger.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
  {
    id: 'audit_24',
    department: 'Continual Improvement Culture',
    auditeeName: 'CEO Victor Vance',
    auditeeRole: 'Chief Executive Officer',
    auditeeAvatar: 'victor',
    clauseRef: 'Clause 10.3 (Continual Improvement)',
    clauseApplicable: '10.3',
    scenarioDescription: 'Auditing organizational continual improvement projects and Kaizen logs over the past 3 years.',
    documentSnippet: {
      title: 'QMS Continual Improvement Register',
      code: 'REG-IMPROVE-2025',
      content: `IMPROVEMENT PROJECTS LOGGED (2023 - 2025): ZERO.
EXECUTIVE MANDATE: "Our quality processes were perfected when we got certified in 2020. No changes or improvements are permitted."`,
    },
    interviewDialogue: [
      {
        characterId: 'nova',
        text: 'Victor, your QMS register shows zero improvement projects or Kaizen initiatives logged in 3 years. ISO 9001 Clause 10.3 mandates CONTINUAL IMPROVEMENT!',
        emotion: 'strict',
      },
      {
        characterId: 'victor',
        text: 'Why change what isn’t broken? Perfection was achieved when we hung the certificate in the lobby.',
        emotion: 'determined',
      },
    ],
    correctFinding: 'Minor NC',
    findingOptions: [
      {
        type: 'Major NC',
        rationale: 'Total company failure.',
        isCorrect: false,
      },
      {
        type: 'Minor NC',
        rationale: 'Minor Nonconformity against Clause 10.3. Stagnant QMS with total absence of continual improvement evaluation or implementation over a multi-year period.',
        isCorrect: true,
      },
      {
        type: 'OFI',
        rationale: 'OFI to polish lobby certificate frame.',
        isCorrect: false,
      },
      {
        type: 'Conformity',
        rationale: 'Conformity.',
        isCorrect: false,
      },
    ],
  },
];
