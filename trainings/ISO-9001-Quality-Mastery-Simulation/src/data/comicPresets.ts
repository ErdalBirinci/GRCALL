import { ComicPanelData, ClauseNumber } from '../types';

export interface ComicPreset {
  id: string;
  title: string;
  clause: ClauseNumber;
  clauseRef: string;
  description: string;
  layout: '2-panel' | '3-panel' | '4-panel' | 'hero-splash';
  panels: ComicPanelData[];
}

export const COMIC_PRESETS: ComicPreset[] = [
  // Presets 1-7 (Original & Enhanced)
  {
    id: 'preset_clause4_swot',
    title: 'Clause 4: The Blind-Spot Matrix',
    clause: '4',
    clauseRef: 'Clause 4.1 & 4.2',
    description: 'CEO Victor Vance discovers that ignoring interested parties leads to sudden delivery bottlenecks.',
    layout: '3-panel',
    panels: [
      {
        id: 'c4_p1',
        title: 'PANEL 1: THE EXECUTIVE BOARDROOM',
        bgStyle: 'cyan',
        clauseHighlight: 'ISO 9001:2015 Clause 4.1 - External Context',
        dialogues: [
          { characterId: 'victor', text: 'Why analyze interested parties? Our customers buy our titanium valves—what else matters?!', soundEffect: 'ARGUABLE!' },
          { characterId: 'nova', text: 'Hold your horses, Victor! Local environmental regulators and raw material suppliers ARE interested parties!', soundEffect: 'ISO ALERT!' },
        ],
        keyTakeaway: 'Clause 4.1 requires monitoring external & internal issues that impact QMS strategic direction.',
      },
      {
        id: 'c4_p2',
        title: 'PANEL 2: THE SUPPLY CHAIN BOTTLENECK',
        bgStyle: 'rose',
        clauseHighlight: 'ISO 9001:2015 Clause 4.2 - Needs & Expectations',
        dialogues: [
          { characterId: 'sam', text: 'Nova was right! Customs changed titanium import regulations and our shipment is trapped!', soundEffect: 'STUCK!' },
          { characterId: 'maya', text: 'If we had tracked regulatory requirements in our Clause 4 matrix, we would have secondary suppliers ready!' },
        ],
        keyTakeaway: 'Clause 4.2 mandates identifying requirements of relevant interested parties to prevent operational surprises.',
      },
      {
        id: 'c4_p3',
        title: 'PANEL 3: CONTEXT MASTERY',
        bgStyle: 'emerald',
        clauseHighlight: 'ISO 9001:2015 Clause 4.3 - QMS Scope',
        dialogues: [
          { characterId: 'nova', text: 'With your SWOT and PESTLE context matrix updated, Titan Dynamics is immune to blind spots!', soundEffect: 'APPROVED!' },
          { characterId: 'victor', text: 'Context is king! I will never skip Clause 4 stakeholder reviews again!' },
        ],
        keyTakeaway: 'Context mapping defines the scope of the Quality Management System.',
      },
    ],
  },
  {
    id: 'preset_clause5_policy',
    title: 'Clause 5: The Unseen Quality Policy',
    clause: '5',
    clauseRef: 'Clause 5.1 & 5.2',
    description: 'Inspector Nova audits top management leadership and checks if shop floor operators know the Quality Policy.',
    layout: '3-panel',
    panels: [
      {
        id: 'c5_p1',
        title: 'PANEL 1: THE CORNER OFFICE',
        bgStyle: 'yellow',
        clauseHighlight: 'ISO 9001:2015 Clause 5.1 - Leadership & Commitment',
        dialogues: [
          { characterId: 'nova', text: 'Victor, leadership cannot be delegated to a Quality Manager! Top management must demonstrate accountability!', soundEffect: 'BAM!' },
          { characterId: 'victor', text: 'I signed the Quality Policy framed in the lobby! Isn’t that enough leadership?' },
        ],
        keyTakeaway: 'Top management must take accountability for the effectiveness of the QMS.',
      },
      {
        id: 'c5_p2',
        title: 'PANEL 2: SHOP FLOOR REALITY CHECK',
        bgStyle: 'slate',
        clauseHighlight: 'ISO 9001:2015 Clause 5.2.2 - Communicating the Policy',
        dialogues: [
          { characterId: 'sarah', text: 'Excuse me, Maya. What does the Titan Dynamics Quality Policy mean for your daily CNC machining?' },
          { characterId: 'maya', text: 'It means zero non-conforming parts reach assembly, and we continuously reduce scrap by 5%!', soundEffect: 'NAILED IT!' },
        ],
        keyTakeaway: 'Quality Policy must be understood and applied at all levels within the organization.',
      },
      {
        id: 'c5_p3',
        title: 'PANEL 3: LEADERSHIP TRIUMPH',
        bgStyle: 'emerald',
        clauseHighlight: 'ISO 9001:2015 Clause 5.3 - Roles & Responsibilities',
        dialogues: [
          { characterId: 'nova', text: 'Outstanding! Leadership isn’t a framed poster—it’s an active culture lived by every operator!', soundEffect: 'SUPERIOR!' },
        ],
        keyTakeaway: 'Top management must ensure QMS roles, responsibilities, and authorities are assigned and understood.',
      },
    ],
  },
  {
    id: 'preset_clause6_risk',
    title: 'Clause 6: Risk-Based Thinking Showdown',
    clause: '6',
    clauseRef: 'Clause 6.1 & 6.2',
    description: 'Dr. Kai Thorne relies on luck for R&D prototypes until Inspector Nova introduces the Risk Matrix.',
    layout: '3-panel',
    panels: [
      {
        id: 'c6_p1',
        title: 'PANEL 1: THE CRASH TEST PROTOTYPE',
        bgStyle: 'rose',
        clauseHighlight: 'ISO 9001:2015 Clause 6.1 - Actions to Address Risks',
        dialogues: [
          { characterId: 'kai', text: 'Gasp! The prototype actuator housing cracked under thermal stress during shock testing!', soundEffect: 'CRASH!' },
          { characterId: 'nova', text: 'Did your R&D risk assessment identify thermal expansion fatigue before building the prototype?', soundEffect: 'INSPECT!' },
        ],
        keyTakeaway: 'Risk-based thinking turns reactive firefighting into proactive prevention.',
      },
      {
        id: 'c6_p2',
        title: 'PANEL 2: THE FMEA RISK MATRIX',
        bgStyle: 'cyan',
        clauseHighlight: 'ISO 9001:2015 Clause 6.1.2 - Planning Mitigation',
        dialogues: [
          { characterId: 'kai', text: 'We mapped Severity vs Occurrence in our FMEA matrix and switched to high-temp alloy!', soundEffect: 'ZAP!' },
          { characterId: 'maya', text: 'Risk reduced from RPN 240 down to RPN 24! Mitigation plan verified!' },
        ],
        keyTakeaway: 'Actions taken to address risks and opportunities must be proportionate to the potential impact.',
      },
      {
        id: 'c6_p3',
        title: 'PANEL 3: SMART OBJECTIVES UNLOCKED',
        bgStyle: 'emerald',
        clauseHighlight: 'ISO 9001:2015 Clause 6.2 - Quality Objectives',
        dialogues: [
          { characterId: 'victor', text: 'Our quality objective is now SMART: Reduce prototype thermal failures by 90% by Q4!', soundEffect: 'TARGET MET!' },
        ],
        keyTakeaway: 'Quality objectives must be measurable, monitored, communicated, and updated.',
      },
    ],
  },
  {
    id: 'preset_clause7_calibration',
    title: 'Clause 7: The Uncalibrated Micrometer',
    clause: '7',
    clauseRef: 'Clause 7.1.5',
    description: 'A rogue uncalibrated caliper threatens to scrap an entire $500,000 aerospace production batch.',
    layout: '4-panel',
    panels: [
      {
        id: 'c7_p1',
        title: 'PANEL 1: DISCOVERY AT STATION 4',
        bgStyle: 'rose',
        clauseHighlight: 'ISO 9001:2015 Clause 7.1.5 - Monitoring & Measuring Resources',
        dialogues: [
          { characterId: 'sarah', text: 'Stop line! This Digital Micrometer CAL-884 has a red EXPIRED sticker dated 6 months ago!', soundEffect: 'STOP!' },
          { characterId: 'maya', text: 'Oh no! We’ve been using CAL-884 to measure turbine blade wall thickness all morning!' },
        ],
        keyTakeaway: 'Measuring equipment must be calibrated or verified at specified intervals against NIST-traceable standards.',
      },
      {
        id: 'c7_p2',
        title: 'PANEL 2: QUARANTINE & IMPACT ASSESS',
        bgStyle: 'slate',
        clauseHighlight: 'ISO 9001:2015 Clause 7.1.5.2 - Traceability Evaluation',
        dialogues: [
          { characterId: 'nova', text: 'Immediately quarantine all 120 turbine blades measured with CAL-884! Re-measure with master gauge CAL-001!', soundEffect: 'LOCKDOWN!' },
          { characterId: 'kai', text: 'Assessing validity of prior measurement results now! CAL-884 had a +0.005mm drift.' },
        ],
        keyTakeaway: 'When measuring equipment is found unfit, assess the validity of previous measuring results.',
      },
      {
        id: 'c7_p3',
        title: 'PANEL 3: COMPETENCE & DOCUMENTATION',
        bgStyle: 'cyan',
        clauseHighlight: 'ISO 9001:2015 Clause 7.2 & 7.5 - Competence & Records',
        dialogues: [
          { characterId: 'sam', text: 'I verified operator training records! All inspectors are trained on gauge control procedure SOP-704.' },
          { characterId: 'nova', text: 'Good! Ensure calibration status is visually clear on every instrument on the shop floor!', soundEffect: 'VERIFIED!' },
        ],
        keyTakeaway: 'Competence records and documented calibration results must be retained.',
      },
      {
        id: 'c7_p4',
        title: 'PANEL 4: CONFORMITY RESTORED',
        bgStyle: 'emerald',
        clauseHighlight: 'ISO 9001:2015 Clause 7.1.5 - Metrological Traceability',
        dialogues: [
          { characterId: 'sarah', text: 'Re-measurement complete! Blades are within 0.02mm tolerance. Non-conformity closed!', soundEffect: 'PASSED!' },
        ],
        keyTakeaway: 'Robust calibration management prevents costly product recalls.',
      },
    ],
  },
  {
    id: 'preset_clause8_design',
    title: 'Clause 8: The Phantom Design Gate',
    clause: '8',
    clauseRef: 'Clause 8.3 & 8.7',
    description: 'R&D tries to bypass design verification gates to meet an urgent customer release deadline.',
    layout: '3-panel',
    panels: [
      {
        id: 'c8_p1',
        title: 'PANEL 1: DANGEROUS SHORTCUT',
        bgStyle: 'yellow',
        clauseHighlight: 'ISO 9001:2015 Clause 8.3.4 - Design & Development Controls',
        dialogues: [
          { characterId: 'kai', text: 'The customer wants 500 actuators shipped tomorrow! Can we skip Stage 3 Design Verification testing?', soundEffect: 'NO WAY!' },
          { characterId: 'nova', text: 'Halt! Skipping design review gates violates Clause 8.3.4! Verification proves outputs meet input requirements!' },
        ],
        keyTakeaway: 'Design controls require reviews, verification, and validation at planned stages.',
      },
      {
        id: 'c8_p2',
        title: 'PANEL 2: NONCONFORMING OUTPUT HELD',
        bgStyle: 'rose',
        clauseHighlight: 'ISO 9001:2015 Clause 8.7 - Control of Nonconforming Outputs',
        dialogues: [
          { characterId: 'maya', text: 'Unverified parts tagged with Red Segregation hold tickets! No part leaves Titan Dynamics without authorization!', soundEffect: 'HOLD!' },
        ],
        keyTakeaway: 'Nonconforming outputs must be identified and controlled to prevent unintended use or delivery.',
      },
      {
        id: 'c8_p3',
        title: 'PANEL 3: AUTHORIZED RELEASE',
        bgStyle: 'emerald',
        clauseHighlight: 'ISO 9001:2015 Clause 8.6 - Release of Products',
        dialogues: [
          { characterId: 'sarah', text: 'Verification test passed! Customer concession documented! Formal product release authorized!', soundEffect: 'RELEASED!' },
        ],
        keyTakeaway: 'Products shall not be released until planned arrangements have been satisfactorily completed.',
      },
    ],
  },
  {
    id: 'preset_clause9_audit',
    title: 'Clause 9: Management Review Ambush',
    clause: '9',
    clauseRef: 'Clause 9.2 & 9.3',
    description: 'Internal audit findings are presented to Top Management during the annual ISO 9001 review.',
    layout: '3-panel',
    panels: [
      {
        id: 'c9_p1',
        title: 'PANEL 1: THE INTERNAL AUDIT REPORT',
        bgStyle: 'cyan',
        clauseHighlight: 'ISO 9001:2015 Clause 9.2 - Internal Audit',
        dialogues: [
          { characterId: 'nova', text: 'Internal Audit complete! We inspected 12 processes, cited 2 Minor NCs, and tracked customer satisfaction trends!', soundEffect: 'REPORT IN!' },
        ],
        keyTakeaway: 'Internal audits must be conducted at planned intervals to assess QMS conformity & effectiveness.',
      },
      {
        id: 'c9_p2',
        title: 'PANEL 2: MANAGEMENT REVIEW IN SESSION',
        bgStyle: 'yellow',
        clauseHighlight: 'ISO 9001:2015 Clause 9.3 - Management Review Inputs',
        dialogues: [
          { characterId: 'victor', text: 'Reviewing audit results, supplier performance, and resource adequacy! What are our improvement decisions?' },
          { characterId: 'sam', text: 'Supplier OTD is at 94%. We need to re-audit Vendor X under Clause 8.4!' },
        ],
        keyTakeaway: 'Management review must evaluate performance metrics, audit findings, and strategic opportunities.',
      },
      {
        id: 'c9_p3',
        title: 'PANEL 3: CONTINUAL EVALUATION',
        bgStyle: 'emerald',
        clauseHighlight: 'ISO 9001:2015 Clause 9.1 - Performance Evaluation',
        dialogues: [
          { characterId: 'sarah', text: 'Excellent management review record! Documented outputs assigned with deadlines and owners!', soundEffect: 'PERFECT 10!' },
        ],
        keyTakeaway: 'Management review outputs must include decisions related to improvement and QMS changes.',
      },
    ],
  },
  {
    id: 'preset_clause10_capa',
    title: 'Clause 10: The Band-Aid Fix Trap',
    clause: '10',
    clauseRef: 'Clause 10.2',
    description: 'Replacing a burnt fuse without finding why the motor drew excess current causes repeated failures.',
    layout: '4-panel',
    panels: [
      {
        id: 'c10_p1',
        title: 'PANEL 1: REPEATED EQUIPMENT BREAKDOWN',
        bgStyle: 'rose',
        clauseHighlight: 'ISO 9001:2015 Clause 10.2 - Nonconformity & Corrective Action',
        dialogues: [
          { characterId: 'maya', text: 'CNC Unit #2 blew its main drive fuse AGAIN! That’s 3 times this week!', soundEffect: 'KABOOM!' },
          { characterId: 'kai', text: 'I replaced the fuse with a new one. Problem solved, right?' },
        ],
        keyTakeaway: 'Replacing a failed part is immediate correction, NOT root cause corrective action.',
      },
      {
        id: 'c10_p2',
        title: 'PANEL 2: 5-WHYS INVESTIGATION',
        bgStyle: 'yellow',
        clauseHighlight: 'ISO 9001:2015 Clause 10.2.1 - Root Cause Analysis',
        dialogues: [
          { characterId: 'nova', text: 'Stop band-aiding! Why did the fuse blow? Motor over-current! Why? Coolant pump clogged! Why? PM filter skipped!', soundEffect: '5-WHYS!' },
        ],
        keyTakeaway: 'Evaluate the need for action to eliminate the cause(s) so it does not recur elsewhere.',
      },
      {
        id: 'c10_p3',
        title: 'PANEL 3: SYSTEMIC CAPA EXECUTION',
        bgStyle: 'cyan',
        clauseHighlight: 'ISO 9001:2015 Clause 10.2.1 - Corrective Action',
        dialogues: [
          { characterId: 'sam', text: 'CAPA Logged: Updated Preventive Maintenance schedule SOP-902 and installed digital pressure sensors!' },
          { characterId: 'maya', text: 'Effectiveness review scheduled in 30 days to confirm zero recurring fuse blowouts!', soundEffect: 'CAPA POWER!' },
        ],
        keyTakeaway: 'Corrective actions must be appropriate to the effects of the nonconformities encountered.',
      },
      {
        id: 'c10_p4',
        title: 'PANEL 4: CONTINUAL IMPROVEMENT',
        bgStyle: 'emerald',
        clauseHighlight: 'ISO 9001:2015 Clause 10.3 - Continual Improvement',
        dialogues: [
          { characterId: 'victor', text: 'Titan Dynamics uptime is up 18%! Continual improvement drives world-class quality!', soundEffect: 'VICTORY!' },
        ],
        keyTakeaway: 'Continually improve the suitability, adequacy, and effectiveness of the QMS.',
      },
    ],
  },

  // Presets 8-14: Clause 4 & 5 Focus
  {
    id: 'preset_8_process_mapping',
    title: 'Clause 4.4: The Process Interaction Blueprint',
    clause: '4',
    clauseRef: 'Clause 4.4',
    description: 'Dr. Kai maps the interrelationships between sales orders, purchasing, assembly, and inspection.',
    layout: '3-panel',
    panels: [
      {
        id: 'p8_1',
        title: 'PANEL 1: SILOED DEPARTMENTS',
        bgStyle: 'rose',
        clauseHighlight: 'Clause 4.4.1 - Process Approach',
        dialogues: [
          { characterId: 'kai', text: 'Sales took an order, but assembly had no idea what raw materials were needed!', soundEffect: 'CHAOS!' },
          { characterId: 'nova', text: 'You are working in isolated silos! Clause 4.4 mandates establishing inputs, outputs, and sequence for all QMS processes.' },
        ],
        keyTakeaway: 'Managing interrelated processes as a single coherent system optimizes total performance.',
      },
      {
        id: 'p8_2',
        title: 'PANEL 2: TURTLE DIAGRAM BLUEPRINT',
        bgStyle: 'cyan',
        clauseHighlight: 'Clause 4.4.1 - Inputs & Outputs',
        dialogues: [
          { characterId: 'maya', text: 'We defined process owners, KPIs, equipment inputs, and expected outputs for each station!' },
          { characterId: 'sam', text: 'Now purchasing receives automated bill-of-materials as soon as sales accepts a PO!', soundEffect: 'SYNCED!' },
        ],
        keyTakeaway: 'Clear process mapping prevents boundary drop-offs between departments.',
      },
      {
        id: 'p8_3',
        title: 'PANEL 3: FLAWLESS EXECUTION',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 4.4.2 - Documented Info',
        dialogues: [
          { characterId: 'victor', text: 'Order lead time dropped by 40%! The process approach really works!', soundEffect: 'BOOM!' },
        ],
        keyTakeaway: 'Maintain documented information to support process operation.',
      },
    ],
  },
  {
    id: 'preset_9_organizational_roles',
    title: 'Clause 5.3: Authority to Stop the Line',
    clause: '5',
    clauseRef: 'Clause 5.3',
    description: 'An assembly technician stops production when a defect pattern emerges.',
    layout: '3-panel',
    panels: [
      {
        id: 'p9_1',
        title: 'PANEL 1: THE DEFECT DETECTED',
        bgStyle: 'yellow',
        clauseHighlight: 'Clause 5.3 - Assigned Authorities',
        dialogues: [
          { characterId: 'maya', text: 'Wait! 3 consecutive circuit boards have missing solder pads! I am pulling the emergency stop chord!', soundEffect: 'SIREN!' },
          { characterId: 'sam', text: 'Can a shop technician stop the line without CEO permission?' },
        ],
        keyTakeaway: 'Top management must assign authority to ensure processes deliver conforming outputs.',
      },
      {
        id: 'p9_2',
        title: 'PANEL 2: EXECUTIVE BACKING',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 5.1 & 5.3 - Leadership Empowerment',
        dialogues: [
          { characterId: 'victor', text: 'Absolutely! I explicitly authorized every technician to halt line production when quality is threatened!', soundEffect: 'EMPOWERED!' },
        ],
        keyTakeaway: 'Empowering staff builds a genuine quality culture across the organization.',
      },
      {
        id: 'p9_3',
        title: 'PANEL 3: MASS SCRAP AVERTED',
        bgStyle: 'cyan',
        clauseHighlight: 'Clause 5.3(b) - Reporting QMS Performance',
        dialogues: [
          { characterId: 'nova', text: 'Stopping the line saved $50,000 in scrap! That is Clause 5.3 leadership empowerment in action!', soundEffect: 'SAVED!' },
        ],
        keyTakeaway: 'Clear authority protects organizational resources.',
      },
    ],
  },
  {
    id: 'preset_10_change_planning',
    title: 'Clause 6.3: The Software Patch Risk',
    clause: '6',
    clauseRef: 'Clause 6.3',
    description: 'Updating CNC firmware overnight without change review leads to corrupted tool coordinates.',
    layout: '3-panel',
    panels: [
      {
        id: 'p10_1',
        title: 'PANEL 1: UNANNOUNCED UPDATE',
        bgStyle: 'rose',
        clauseHighlight: 'Clause 6.3 - Planning of Changes',
        dialogues: [
          { characterId: 'kai', text: 'I updated the CNC firmware to v4.0 over the weekend! Surprise!', soundEffect: 'WOOPS!' },
          { characterId: 'maya', text: 'Dr. Kai! The new firmware inverted Z-axis coordinates and crashed the cutting spindle!' },
        ],
        keyTakeaway: 'Unplanned changes compromise QMS integrity.',
      },
      {
        id: 'p10_2',
        title: 'PANEL 2: CONSEQUENCE EVALUATION',
        bgStyle: 'slate',
        clauseHighlight: 'Clause 6.3(a) & (b) - QMS Integrity',
        dialogues: [
          { characterId: 'nova', text: 'Clause 6.3 requires evaluating potential consequences and resource availability BEFORE executing QMS changes!', soundEffect: 'RULE ENFORCED!' },
        ],
        keyTakeaway: 'Carry out changes in a planned manner considering system integrity.',
      },
      {
        id: 'p10_3',
        title: 'PANEL 3: CONTROLLED CHANGE GATE',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 6.3 - Engineering Change Notice',
        dialogues: [
          { characterId: 'sarah', text: 'ECN protocol established: All software patches must undergo sandbox validation testing first!', soundEffect: 'LOCKED!' },
        ],
        keyTakeaway: 'Structured change management eliminates operational shocks.',
      },
    ],
  },
  {
    id: 'preset_11_competence_matrix',
    title: 'Clause 7.2: The Unqualified Welder',
    clause: '7',
    clauseRef: 'Clause 7.2',
    description: 'Assigning an uncertified welder to titanium aerospace joints triggers an immediate audit halt.',
    layout: '3-panel',
    panels: [
      {
        id: 'p11_1',
        title: 'PANEL 1: THE CRITICAL JOINT',
        bgStyle: 'yellow',
        clauseHighlight: 'Clause 7.2 - Competence',
        dialogues: [
          { characterId: 'nova', text: 'Sarah, show me the skill qualification certificate for welder Alex working on titanium pressure vessels.', soundEffect: 'CHECKING!' },
          { characterId: 'sarah', text: 'Uh... Alex was hired last week for aluminum welding. We assumed titanium was the same!' },
        ],
        keyTakeaway: 'Competence must be evaluated based on appropriate education, training, or experience.',
      },
      {
        id: 'p11_2',
        title: 'PANEL 2: COMPETENCE MATRIX GAP',
        bgStyle: 'rose',
        clauseHighlight: 'Clause 7.2(c) - Action for Competence',
        dialogues: [
          { characterId: 'nova', text: 'Titanium requires specialized TIG certification! Stop work until Alex completes formal certified training!', soundEffect: 'HALT!' },
        ],
        keyTakeaway: 'Take actions to acquire necessary competence and evaluate action effectiveness.',
      },
      {
        id: 'p11_3',
        title: 'PANEL 3: QUALIFIED & CERTIFIED',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 7.2(d) - Documented Evidence',
        dialogues: [
          { characterId: 'alex', text: 'Passed TIG aerospace certification exam! Skills matrix updated in HR files!', soundEffect: 'CERTIFIED!' },
        ],
        keyTakeaway: 'Retain appropriate documented information as evidence of competence.',
      },
    ],
  },
  {
    id: 'preset_12_obsolete_documents',
    title: 'Clause 7.5: Paper vs Cloud Drawings',
    clause: '7',
    clauseRef: 'Clause 7.5.3',
    description: 'A machinist uses a dog-eared 2018 paper print while engineering updated CAD models on the cloud server.',
    layout: '3-panel',
    panels: [
      {
        id: 'p12_1',
        title: 'PANEL 1: THE OBSOLETE PRINT',
        bgStyle: 'rose',
        clauseHighlight: 'Clause 7.5.3 - Control of Documented Info',
        dialogues: [
          { characterId: 'maya', text: 'This shaft was machined to Rev B specs, but the drawing on the tablet is Rev E!', soundEffect: 'MISMATCH!' },
          { characterId: 'leo', text: 'I kept my old printed paper copy because it was sitting in my toolbox!' },
        ],
        keyTakeaway: 'Prevent unintended use of obsolete documented information.',
      },
      {
        id: 'p12_2',
        title: 'PANEL 2: STAMPING OBSOLETE',
        bgStyle: 'slate',
        clauseHighlight: 'Clause 7.5.3.2 - Distribution & Access',
        dialogues: [
          { characterId: 'nova', text: 'All uncontrolled paper prints must be collected and stamped OBSOLETE or destroyed!', soundEffect: 'PURGE!' },
        ],
        keyTakeaway: 'Ensure relevant versions are available at points of use.',
      },
      {
        id: 'p12_3',
        title: 'PANEL 3: DIGITAL SINGLE SOURCE',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 7.5.3 - Version Control',
        dialogues: [
          { characterId: 'kai', text: 'Shop floor tablets now lock machining programs directly to central cloud Rev E!', soundEffect: 'CONNECTED!' },
        ],
        keyTakeaway: 'Digital revision control guarantees correct specs on the shop floor.',
      },
    ],
  },
  {
    id: 'preset_13_contract_review',
    title: 'Clause 8.2: The Over-Promised Order',
    clause: '8',
    clauseRef: 'Clause 8.2.3',
    description: 'Sales promises 24-hour delivery on custom heat-treated gears without checking oven capacity.',
    layout: '3-panel',
    panels: [
      {
        id: 'p13_1',
        title: 'PANEL 1: THE RUSH SALES PO',
        bgStyle: 'yellow',
        clauseHighlight: 'Clause 8.2.3 - Review of Requirements',
        dialogues: [
          { characterId: 'sam', text: 'I signed a $100,000 contract to deliver 500 hardened gears tomorrow afternoon!', soundEffect: 'CHA-CHING!' },
          { characterId: 'maya', text: 'Sam! Heat treatment alone takes 36 hours! We cannot physically meet that promise!' },
        ],
        keyTakeaway: 'Review requirements prior to committing to supply products to customers.',
      },
      {
        id: 'p13_2',
        title: 'PANEL 2: CONTRACT FEASIBILITY CHECK',
        bgStyle: 'rose',
        clauseHighlight: 'Clause 8.2.3.1 - Capability Verification',
        dialogues: [
          { characterId: 'nova', text: 'Clause 8.2.3 mandates confirming organizational capability BEFORE accepting purchase orders!', soundEffect: 'AUDIT STOP!' },
        ],
        keyTakeaway: 'Ensure the organization has the ability to meet defined requirements.',
      },
      {
        id: 'p13_3',
        title: 'PANEL 3: ALIGNED DELIVERY',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 8.2.3.2 - Retaining Review Records',
        dialogues: [
          { characterId: 'sam', text: 'Renegotiated delivery schedule with customer after engineering feasibility sign-off!', soundEffect: 'ALIGNED!' },
        ],
        keyTakeaway: 'Documented contract review prevents customer dissatisfaction.',
      },
    ],
  },
  {
    id: 'preset_14_supplier_asl',
    title: 'Clause 8.4: The Spot-Market Discount',
    clause: '8',
    clauseRef: 'Clause 8.4',
    description: 'Purchasing cheap unvetted bolts off the internet leads to snapped fasteners in assembly.',
    layout: '3-panel',
    panels: [
      {
        id: 'p14_1',
        title: 'PANEL 1: THE SNAPPED BOLT',
        bgStyle: 'rose',
        clauseHighlight: 'Clause 8.4.1 - External Providers',
        dialogues: [
          { characterId: 'maya', text: 'Snap! These Grade 8 bolts sheared at half their rated torque capacity!', soundEffect: 'SNAP!' },
          { characterId: 'sam', text: 'I bought them from DiscountBolts-Online because they had a 50% flash sale!' },
        ],
        keyTakeaway: 'Evaluate and select external providers based on their ability to meet requirements.',
      },
      {
        id: 'p14_2',
        title: 'PANEL 2: APPROVED SUPPLIER LIST (ASL)',
        bgStyle: 'slate',
        clauseHighlight: 'Clause 8.4.1 - Evaluation Criteria',
        dialogues: [
          { characterId: 'nova', text: 'DiscountBolts is not on your Approved Supplier List! Purchasing unvetted components violates Clause 8.4!', soundEffect: 'VIOLATION!' },
        ],
        keyTakeaway: 'Apply criteria for evaluation, selection, performance monitoring, and re-evaluation.',
      },
      {
        id: 'p14_3',
        title: 'PANEL 3: AUDITED & APPROVED',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 8.4.3 - Information for External Providers',
        dialogues: [
          { characterId: 'sam', text: 'All raw materials now sourced strictly from ISO 9001 certified ASL vendors with full test certs!', soundEffect: 'APPROVED VENDOR!' },
        ],
        keyTakeaway: 'Strict supplier control protects raw material integrity.',
      },
    ],
  },

  // Presets 15-21: Clause 8 & 9 Focus
  {
    id: 'preset_15_design_validation',
    title: 'Clause 8.3: Verification vs Validation',
    clause: '8',
    clauseRef: 'Clause 8.3.4',
    description: 'A drone battery passes math calculations (Verification) but freezes solid in arctic field testing (Validation).',
    layout: '3-panel',
    panels: [
      {
        id: 'p15_1',
        title: 'PANEL 1: CAD CALCULATIONS PASS',
        bgStyle: 'cyan',
        clauseHighlight: 'Clause 8.3.4 - Design Verification',
        dialogues: [
          { characterId: 'kai', text: 'CAD calculations prove battery output meets design inputs! Verification complete!', soundEffect: 'VERIFIED!' },
        ],
        keyTakeaway: 'Design verification ensures outputs meet specified input requirements.',
      },
      {
        id: 'p15_2',
        title: 'PANEL 2: ARCTIC TEST FAILURE',
        bgStyle: 'rose',
        clauseHighlight: 'Clause 8.3.4 - Design Validation',
        dialogues: [
          { characterId: 'nova', text: 'Not so fast! In cold chamber field validation at -30°C, the battery froze and output dropped to zero!', soundEffect: 'FROZEN!' },
        ],
        keyTakeaway: 'Design validation ensures the product is capable of meeting requirements for specified application or intended use.',
      },
      {
        id: 'p15_3',
        title: 'PANEL 3: HEATED HOUSING ADDED',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 8.3.4 - Complete Controls',
        dialogues: [
          { characterId: 'kai', text: 'Added thermal heater element. Validation passed in arctic chamber! Ready for mass launch!', soundEffect: 'VALIDATED!' },
        ],
        keyTakeaway: 'Both verification and validation are mandatory design control gates.',
      },
    ],
  },
  {
    id: 'preset_16_traceability_lots',
    title: 'Clause 8.5: Mixed Heat Treatment Bins',
    clause: '8',
    clauseRef: 'Clause 8.5.2',
    description: 'Raw steel pins and hardened steel pins end up mixed in the same unlabelled warehouse container.',
    layout: '3-panel',
    panels: [
      {
        id: 'p16_1',
        title: 'PANEL 1: UNLABELLED CONTAINERS',
        bgStyle: 'rose',
        clauseHighlight: 'Clause 8.5.2 - Identification & Traceability',
        dialogues: [
          { characterId: 'nova', text: 'Maya, which of these 500 turbine pins have undergone heat treatment?', soundEffect: 'CONFUSED!' },
          { characterId: 'maya', text: 'Uh... they look identical! We forgot to put lot tags on the bin after heat treat.' },
        ],
        keyTakeaway: 'Identify outputs by suitable means throughout production.',
      },
      {
        id: 'p16_2',
        title: 'PANEL 2: HARDNESS TESTING PURGE',
        bgStyle: 'slate',
        clauseHighlight: 'Clause 8.5.2 - Status Identification',
        dialogues: [
          { characterId: 'sarah', text: 'We have to test 100% of the pins with a Rockwell hardness tester to segregate them!', soundEffect: 'TESTING!' },
        ],
        keyTakeaway: 'Identify the status of outputs with respect to monitoring and measurement requirements.',
      },
      {
        id: 'p16_3',
        title: 'PANEL 3: BARCODE TRAIL RESTORED',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 8.5.2 - Unique Identification',
        dialogues: [
          { characterId: 'maya', text: 'Every bin now carries a scanned 2D barcode lot tag from raw receiving to final packing!', soundEffect: 'BARCODE SCANNED!' },
        ],
        keyTakeaway: 'Traceability controls prevent component mix-ups.',
      },
    ],
  },
  {
    id: 'preset_17_quarantine_breach',
    title: 'Clause 8.7: The Un-Tagged Reject Crate',
    clause: '8',
    clauseRef: 'Clause 8.7',
    description: 'Rejected hydraulic pumps left next to loading dock crates almost get loaded onto a customer truck.',
    layout: '3-panel',
    panels: [
      {
        id: 'p17_1',
        title: 'PANEL 1: DOCK SIDE REJECTS',
        bgStyle: 'yellow',
        clauseHighlight: 'Clause 8.7.1 - Segregation',
        dialogues: [
          { characterId: 'driver', text: 'I am here to pick up Pallet #4! Is this crate ready?' },
          { characterId: 'nova', text: 'STOP! That crate contains 40 pumps rejected for oil leaks! Why are they sitting in shipping?!', soundEffect: 'SIREN!' },
        ],
        keyTakeaway: 'Identify and control nonconforming outputs to prevent unintended delivery.',
      },
      {
        id: 'p17_2',
        title: 'PANEL 2: QUARANTINE CORDONS',
        bgStyle: 'rose',
        clauseHighlight: 'Clause 8.7.1 - Identification & Control',
        dialogues: [
          { characterId: 'maya', text: 'The quarantine cage was full! We temporarily set them by the door.' },
          { characterId: 'nova', text: 'Nonconforming outputs MUST be physically locked or cordoned off with red warning tags!', soundEffect: 'LOCKED UP!' },
        ],
        keyTakeaway: 'Control nonconforming outputs through segregation, containment, or return.',
      },
      {
        id: 'p17_3',
        title: 'PANEL 3: CONCESSION REGISTRATION',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 8.7.2 - Documenting NC Output',
        dialogues: [
          { characterId: 'sarah', text: 'Quarantine room expanded! Nonconforming disposition log active with customer notification sign-off!', soundEffect: 'CONTAINED!' },
        ],
        keyTakeaway: 'Document actions taken on nonconforming outputs including concessions.',
      },
    ],
  },
  {
    id: 'preset_18_customer_perception',
    title: 'Clause 9.1: The Silent Customer Myth',
    clause: '9',
    clauseRef: 'Clause 9.1.2',
    description: 'Sales assumes zero written complaint letters equals 100% happy customers until market share collapses.',
    layout: '3-panel',
    panels: [
      {
        id: 'p18_1',
        title: 'PANEL 1: ZERO LETTERS = HAPPY?',
        bgStyle: 'yellow',
        clauseHighlight: 'Clause 9.1.2 - Customer Satisfaction',
        dialogues: [
          { characterId: 'sam', text: 'We received 0 written complaint letters this month! Customer satisfaction is 100%!', soundEffect: 'CHEERS!' },
          { characterId: 'nova', text: 'Absence of complaints is NOT proof of customer satisfaction! Have you surveyed their perception?' },
        ],
        keyTakeaway: 'Monitor customer perception of the degree to which their needs are fulfilled.',
      },
      {
        id: 'p18_2',
        title: 'PANEL 2: THE SURVEY REVELATION',
        bgStyle: 'rose',
        clauseHighlight: 'Clause 9.1.2 Note - Monitoring Methods',
        dialogues: [
          { characterId: 'sarah', text: 'We conducted customer interviews... 40% of clients complained about late delivery times on phone calls!' },
        ],
        keyTakeaway: 'Monitoring methods include customer surveys, feedback, user meetings, and warranty analysis.',
      },
      {
        id: 'p18_3',
        title: 'PANEL 3: PROACTIVE ENGAGEMENT',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 9.1.2 - Perception Evaluation',
        dialogues: [
          { characterId: 'sam', text: 'Launched quarterly Net Promoter Score (NPS) tracking and monthly delivery SLAs!', soundEffect: 'CSAT RISE!' },
        ],
        keyTakeaway: 'Active customer feedback loops drive QMS success.',
      },
    ],
  },
  {
    id: 'preset_19_auditor_impartiality',
    title: 'Clause 9.2: Auditing Your Own Work',
    clause: '9',
    clauseRef: 'Clause 9.2.2',
    description: 'A QA supervisor attempts to perform an internal audit on her own quality inspection bay.',
    layout: '3-panel',
    panels: [
      {
        id: 'p19_1',
        title: 'PANEL 1: THE CONFLICT OF INTEREST',
        bgStyle: 'yellow',
        clauseHighlight: 'Clause 9.2.2(c) - Objectivity & Impartiality',
        dialogues: [
          { characterId: 'sarah', text: 'I am auditing the QA Inspection Bay today! (Which I supervise!)', soundEffect: 'HOLD ON!' },
          { characterId: 'nova', text: 'Halt Sarah! Clause 9.2.2 strictly mandates that auditors CANNOT audit their own work to ensure objectivity!' },
        ],
        keyTakeaway: 'Select auditors to ensure objectivity and impartiality of the audit process.',
      },
      {
        id: 'p19_2',
        title: 'PANEL 2: RE-ASSIGNING AUDITORS',
        bgStyle: 'cyan',
        clauseHighlight: 'Clause 9.2.2 - Audit Programme',
        dialogues: [
          { characterId: 'kai', text: 'I am certified as an internal auditor from R&D! I will audit QA inspection while Sarah audits R&D!', soundEffect: 'SWAPPED!' },
        ],
        keyTakeaway: 'Cross-departmental auditing preserves objective findings.',
      },
      {
        id: 'p19_3',
        title: 'PANEL 3: IMPARTIAL AUDIT REPORT',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 9.2.2 - Audit Evidence',
        dialogues: [
          { characterId: 'nova', text: 'Audit completed with 100% independence! Objective findings documented with zero bias!', soundEffect: 'VERIFIED IMPARTIAL!' },
        ],
        keyTakeaway: 'Impartial internal audits provide genuine value to Top Management.',
      },
    ],
  },
  {
    id: 'preset_20_management_review_action',
    title: 'Clause 9.3: The Empty Minutes Register',
    clause: '9',
    clauseRef: 'Clause 9.3.3',
    description: 'Top Management holds a 5-minute coffee chat and calls it an ISO Management Review without records.',
    layout: '3-panel',
    panels: [
      {
        id: 'p20_1',
        title: 'PANEL 1: COFFEE CHAT REVIEW',
        bgStyle: 'yellow',
        clauseHighlight: 'Clause 9.3 - Management Review',
        dialogues: [
          { characterId: 'victor', text: 'We talked about quality while getting coffee on Monday! Mark Management Review complete!' },
          { characterId: 'nova', text: 'Where are the documented inputs, improvement decisions, and resource allocations required by Clause 9.3.3?', soundEffect: 'MISSING!' },
        ],
        keyTakeaway: 'Management reviews must produce documented outputs containing improvement decisions.',
      },
      {
        id: 'p20_2',
        title: 'PANEL 2: FORMAL EXECUTIVE SESSION',
        bgStyle: 'slate',
        clauseHighlight: 'Clause 9.3.2 - Review Inputs',
        dialogues: [
          { characterId: 'sarah', text: 'Reviewing: Internal audits, customer feedback, process KPIs, risk updates, and supplier trends!' },
        ],
        keyTakeaway: 'Review all mandatory inputs to evaluate QMS continuing suitability.',
      },
      {
        id: 'p20_3',
        title: 'PANEL 3: DECISIONS & RESOURCES',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 9.3.3 - Review Outputs',
        dialogues: [
          { characterId: 'victor', text: 'Approved $150,000 budget for new automated inspection machine! Action log assigned with deadlines!', soundEffect: 'APPROVED BUDGET!' },
        ],
        keyTakeaway: 'Documented management review outputs secure resources for improvement.',
      },
    ],
  },
  {
    id: 'preset_21_5whys_mastery',
    title: 'Clause 10.2: Deep 5-Whys Root Cause',
    clause: '10',
    clauseRef: 'Clause 10.2',
    description: 'Dr. Kai digs past human error excuses to uncover a systemic skills matrix flaw in shift scheduling.',
    layout: '4-panel',
    panels: [
      {
        id: 'p21_1',
        title: 'PANEL 1: THE CRACKED FLANGE',
        bgStyle: 'rose',
        clauseHighlight: 'Clause 10.2.1 - Nonconformity Encountered',
        dialogues: [
          { characterId: 'kai', text: 'Flange seam cracked during service! Immediate action: scrapped the flange!', soundEffect: 'CRACK!' },
          { characterId: 'nova', text: 'Scrapping is just correction! Dig deeper to find why it occurred!' },
        ],
        keyTakeaway: 'Immediate correction addresses symptoms; root cause analysis eliminates recurrence.',
      },
      {
        id: 'p21_2',
        title: 'PANEL 2: DRILLING DOWN 5-WHYS',
        bgStyle: 'yellow',
        clauseHighlight: 'Clause 10.2.1(b) - Root Cause Analysis',
        dialogues: [
          { characterId: 'kai', text: 'Why 1: Cold weld seam! Why 2: Pre-heating omitted! Why 3: Night welder unaware! Why 4: Welder uncertified for thick metal!' },
        ],
        keyTakeaway: 'Ask "Why?" repeatedly to move from human error to system failure.',
      },
      {
        id: 'p21_3',
        title: 'PANEL 3: SYSTEMIC ROOT CAUSE',
        bgStyle: 'cyan',
        clauseHighlight: 'Clause 10.2.1 - Systemic Cause',
        dialogues: [
          { characterId: 'kai', text: 'ROOT CAUSE: HR ERP shift scheduler allowed assigning uncertified welders without skills matrix verification!' },
        ],
        keyTakeaway: 'Identify systemic process gaps rather than blaming individuals.',
      },
      {
        id: 'p21_4',
        title: 'PANEL 4: CAPA & EFFECTIVENESS',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 10.2.1(d) & (e) - CAPA Review',
        dialogues: [
          { characterId: 'victor', text: 'ERP updated! Uncertified assignments blocked! Zero weld cracks in 12 months!', soundEffect: 'SOLVED!' },
        ],
        keyTakeaway: 'Verify corrective action effectiveness to ensure nonconformities do not recur.',
      },
    ],
  },

  // Presets 22-28: Advanced & Special Scenarios
  {
    id: 'preset_22_customer_property',
    title: 'Clause 8.5.3: NASA Test Fixture Damage',
    clause: '8',
    clauseRef: 'Clause 8.5.3',
    description: 'A technician accidentally drops a NASA-owned test fixture and attempts to paint over the crack.',
    layout: '3-panel',
    panels: [
      {
        id: 'p22_1',
        title: 'PANEL 1: DAMAGED CUSTOMER TOOL',
        bgStyle: 'rose',
        clauseHighlight: 'Clause 8.5.3 - Customer Property',
        dialogues: [
          { characterId: 'kai', text: 'Clang! The NASA calibration block slipped and cracked on the floor!', soundEffect: 'CRASH!' },
          { characterId: 'tech', text: 'Let’s slap silver paint on the crack so NASA won’t notice!' },
        ],
        keyTakeaway: 'Protect and safeguard property belonging to customers while under organizational control.',
      },
      {
        id: 'p22_2',
        title: 'PANEL 2: MANDATORY REPORTING',
        bgStyle: 'yellow',
        clauseHighlight: 'Clause 8.5.3 - Customer Notification',
        dialogues: [
          { characterId: 'nova', text: 'STOP! Painting over damage is a severe violation! Clause 8.5.3 mandates reporting damaged customer property to the customer immediately!', soundEffect: 'REPORT MANDATED!' },
        ],
        keyTakeaway: 'When customer property is damaged, report it to the customer and retain documented information.',
      },
      {
        id: 'p22_3',
        title: 'PANEL 3: REPLACEMENT & CONCESSION',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 8.5.3 - Retaining Records',
        dialogues: [
          { characterId: 'sam', text: 'NASA notified! Replacement block dispatched; customer appreciated our full transparency!', soundEffect: 'TRUST PRESERVED!' },
        ],
        keyTakeaway: 'Honest compliance maintains customer trust and legal conformity.',
      },
    ],
  },
  {
    id: 'preset_23_cleanroom_environment',
    title: 'Clause 7.1.4: Humidity in Cleanroom Bay 2',
    clause: '7',
    clauseRef: 'Clause 7.1.4',
    description: 'HVAC breakdown in cleanroom bay causing humidity spike threatens delicate aerospace lens packaging.',
    layout: '3-panel',
    panels: [
      {
        id: 'p23_1',
        title: 'PANEL 1: HUMIDITY SPIKE',
        bgStyle: 'rose',
        clauseHighlight: 'Clause 7.1.4 - Operational Environment',
        dialogues: [
          { characterId: 'maya', text: 'Cleanroom HVAC chiller broke down! Humidity is 85% and lenses are fogging up!', soundEffect: 'FOG ALARM!' },
          { characterId: 'tech', text: 'Should we keep packaging lenses so we don’t miss monthly shipping targets?' },
        ],
        keyTakeaway: 'Maintain environment necessary for process operation and product conformity.',
      },
      {
        id: 'p23_2',
        title: 'PANEL 2: ENVIRONMENT INTERLOCK',
        bgStyle: 'slate',
        clauseHighlight: 'Clause 7.1.4 Note - Physical & Environmental Factors',
        dialogues: [
          { characterId: 'nova', text: 'Halt cleanroom packaging immediately! Operating outside temperature/humidity limits compromises product conformity!', soundEffect: 'SHUTDOWN!' },
        ],
        keyTakeaway: 'Environmental controls include hygiene, humidity, temperature, and airflow.',
      },
      {
        id: 'p23_3',
        title: 'PANEL 3: HVAC REPAIRED & RE-STARTED',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 7.1.4 - Conforming Environment',
        dialogues: [
          { characterId: 'maya', text: 'HVAC chiller repaired! Cleanroom humidity restored to 40%. Packaging re-authorized!', soundEffect: 'CLEAR AIR!' },
        ],
        keyTakeaway: 'Infrastructure maintenance safeguards operational environment.',
      },
    ],
  },
  {
    id: 'preset_24_product_release',
    title: 'Clause 8.6: Bypassing Final Inspection',
    clause: '8',
    clauseRef: 'Clause 8.6',
    description: 'Shipping clerk attempts to dispatch 100 landing gear pins before final quality sign-off stamp.',
    layout: '3-panel',
    panels: [
      {
        id: 'p24_1',
        title: 'PANEL 1: FREIGHT TRUCK WAITING',
        bgStyle: 'yellow',
        clauseHighlight: 'Clause 8.6 - Release of Products',
        dialogues: [
          { characterId: 'clerk', text: 'The freight truck is leaving! I am loading these 100 landing gear pins now!', soundEffect: 'TRUCK HONK!' },
          { characterId: 'sarah', text: 'Wait! Dimensional and hardness inspection certificates are NOT signed yet!' },
        ],
        keyTakeaway: 'Products shall not be released until planned inspection arrangements are complete.',
      },
      {
        id: 'p24_2',
        title: 'PANEL 2: AUTHORIZATION REQUIRED',
        bgStyle: 'rose',
        clauseHighlight: 'Clause 8.6 - Traceability to Authorizer',
        dialogues: [
          { characterId: 'nova', text: 'No product leaves Titan Dynamics without documented evidence of conformity AND sign-off by an authorized inspector!', soundEffect: 'BLOCKED!' },
        ],
        keyTakeaway: 'Retain documented information showing evidence of conformity and authorization of release.',
      },
      {
        id: 'p24_3',
        title: 'PANEL 3: INSPECTED & RELEASED',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 8.6 - Conforming Release',
        dialogues: [
          { characterId: 'sarah', text: 'Hardness testing passed! Final inspection stamp applied! Safe for flight release!', soundEffect: 'STAMPED & CLEARED!' },
        ],
        keyTakeaway: 'Disciplined product release protects end-user safety.',
      },
    ],
  },
  {
    id: 'preset_25_knowledge_retention',
    title: 'Clause 7.1.6: Bob’s Retiring Dip Secret',
    clause: '7',
    clauseRef: 'Clause 7.1.6',
    description: 'The sole anodizing chemist retires without documenting his chemical bath formulation.',
    layout: '3-panel',
    panels: [
      {
        id: 'p25_1',
        title: 'PANEL 1: CHEMIST RETIREMENT',
        bgStyle: 'yellow',
        clauseHighlight: 'Clause 7.1.6 - Organizational Knowledge',
        dialogues: [
          { characterId: 'bob', text: 'Goodbye everyone! Today is my last day after 40 years as Chief Chemist!', soundEffect: 'PARTY CONFETTI!' },
          { characterId: 'maya', text: 'Wait... Bob, where is the chemical formula for our black anodizing dip documented?' },
        ],
        keyTakeaway: 'Determine knowledge necessary for process operation and product conformity.',
      },
      {
        id: 'p25_2',
        title: 'PANEL 2: UNRECORDED KNOWLEDGE GAP',
        bgStyle: 'rose',
        clauseHighlight: 'Clause 7.1.6 - Knowledge Acquisition',
        dialogues: [
          { characterId: 'bob', text: 'It’s all in my head! I never wrote down the exact chemical timing.' },
          { characterId: 'nova', text: 'Clause 7.1.6 mandates capturing and making available organizational knowledge before key staff depart!', soundEffect: 'KNOWLEDGE GAP!' },
        ],
        keyTakeaway: 'Address changing needs and trends with respect to organizational knowledge.',
      },
      {
        id: 'p25_3',
        title: 'PANEL 3: SOP KNOWLEDGE BASE',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 7.1.6 - Documented Knowledge',
        dialogues: [
          { characterId: 'kai', text: 'Bob conducted a 3-day video workshop! Standard Operating Procedure SOP-CHEM-88 published to central QMS wiki!', soundEffect: 'SAVED KNOWLEDGE!' },
        ],
        keyTakeaway: 'Capturing internal knowledge protects business continuity.',
      },
    ],
  },
  {
    id: 'preset_26_post_delivery_warranty',
    title: 'Clause 8.5.5: Delayed Medical Field Service',
    clause: '8',
    clauseRef: 'Clause 8.5.5',
    description: 'Customer service ignores a field warranty failure on a surgical centrifuge for 3 weeks.',
    layout: '3-panel',
    panels: [
      {
        id: 'p26_1',
        title: 'PANEL 1: THE FIELD FAILURE TICKET',
        bgStyle: 'rose',
        clauseHighlight: 'Clause 8.5.5 - Post-Delivery Activities',
        dialogues: [
          { characterId: 'hospital', text: 'Urgent! Surgical centrifuge drive failed in operating room! Contract requires 24-hr response!' },
          { characterId: 'sam', text: 'Our field technician is on vacation. We will check it when he gets back in 3 weeks.' },
        ],
        keyTakeaway: 'Meet post-delivery obligations including statutory, contractual, and warranty terms.',
      },
      {
        id: 'p26_2',
        title: 'PANEL 2: CLAUSE BREACH WARNING',
        bgStyle: 'yellow',
        clauseHighlight: 'Clause 8.5.5 - Extent of Post-Delivery Controls',
        dialogues: [
          { characterId: 'nova', text: 'Ignoring post-delivery field failures breaches Clause 8.5.5 and medical regulatory laws!', soundEffect: 'LEGAL WARNING!' },
        ],
        keyTakeaway: 'Consider potential undesired consequences and customer feedback in post-delivery service.',
      },
      {
        id: 'p26_3',
        title: 'PANEL 3: 24/7 FIELD RESPONSE',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 8.5.5 - Responsive Support',
        dialogues: [
          { characterId: 'sam', text: 'Dispatched certified backup technician within 4 hours! Replacement drive installed and verified!', soundEffect: 'FIELD RESOLVED!' },
        ],
        keyTakeaway: 'Prompt post-delivery support safeguards customer reputation and regulatory status.',
      },
    ],
  },
  {
    id: 'preset_27_continual_improvement_kaizen',
    title: 'Clause 10.3: The Stagnant QMS',
    clause: '10',
    clauseRef: 'Clause 10.3',
    description: 'CEO Victor claims ISO perfection was reached when certified in 2020, blocking all Kaizen ideas.',
    layout: '3-panel',
    panels: [
      {
        id: 'p27_1',
        title: 'PANEL 1: THE DUSTY CERTIFICATE',
        bgStyle: 'yellow',
        clauseHighlight: 'Clause 10.3 - Continual Improvement',
        dialogues: [
          { characterId: 'victor', text: 'We got certified in 2020! Our processes are perfect; no changes allowed!' },
          { characterId: 'nova', text: 'ISO 9001 is NOT a static trophy! Clause 10.3 mandates CONTINUAL IMPROVEMENT of suitability, adequacy, and effectiveness!', soundEffect: 'KAIZEN ALERT!' },
        ],
        keyTakeaway: 'Continually improve the suitability, adequacy, and effectiveness of the QMS.',
      },
      {
        id: 'p27_2',
        title: 'PANEL 2: KAIZEN SUGGESTION ENGINE',
        bgStyle: 'cyan',
        clauseHighlight: 'Clause 10.3 - Analysis Drivers',
        dialogues: [
          { characterId: 'maya', text: 'Operators submitted 25 Kaizen improvement ideas for shop floor ergonomic fixtures!' },
        ],
        keyTakeaway: 'Consider results of analysis, evaluation, and management review outputs to determine improvement needs.',
      },
      {
        id: 'p27_3',
        title: 'PANEL 3: SCRAP REDUCED 30%',
        bgStyle: 'emerald',
        clauseHighlight: 'Clause 10.3 - Measurable Improvement',
        dialogues: [
          { characterId: 'victor', text: 'Implemented top 5 Kaizen ideas! Production scrap fell by 30%! Improvement never stops!', soundEffect: 'KAIZEN TRIUMPH!' },
        ],
        keyTakeaway: 'Continual improvement drives world-class competitiveness.',
      },
    ],
  },
  {
    id: 'preset_28_integrated_qms_mastery',
    title: 'Annex SL: The Integrated Quality Empire',
    clause: 'General',
    clauseRef: 'Annex SL IMS',
    description: 'Titan Dynamics synthesizes ISO 9001, 14001, and 45001 into a unified operational engine.',
    layout: 'hero-splash',
    panels: [
      {
        id: 'p28_1',
        title: 'PANEL 1: THE INTEGRATED ENGINE',
        bgStyle: 'emerald',
        clauseHighlight: 'Annex SL Harmonized Structure Mastered',
        dialogues: [
          { characterId: 'nova', text: 'Congratulations Titan Dynamics! You have mastered all 10 Clauses of ISO 9001:2015!', soundEffect: 'ACCREDITED!' },
          { characterId: 'victor', text: 'Our QMS is active, compliant, and zero AI-dependent! We are ready for any accreditation audit!', soundEffect: 'CHAMPION!' },
        ],
        keyTakeaway: 'ISO 9001:2015 provides a sustainable framework for operational excellence and customer delight.',
      },
    ],
  },
];
