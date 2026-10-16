import { GRCArticle } from '../types';

export const GRC_ARTICLES: GRCArticle[] = [
  {
    id: 'nist-sp800-39',
    title: 'NIST SP 800-39: Managing Information Security Risk',
    framework: 'NIST SP 800-39',
    category: 'Risk Management Organization',
    summary: 'NIST SP 800-39 structures enterprise risk into three distinct tiers: Tier 1 (Organization Level), Tier 2 (Mission / Business Process Level), and Tier 3 (Information System Level). Exception management operates primarily at Tier 2 and Tier 3, balancing operational agility with risk tolerance defined at Tier 1.',
    keyTakeaways: [
      'Risk Frame: Establishes context, risk tolerance, and risk boundaries.',
      'Risk Assessment: Identifies threats, vulnerabilities, likelihood, and impact.',
      'Risk Response: Risk Acceptance, Risk Avoidance, Risk Mitigation, or Risk Transfer.',
      'Risk Monitoring: Continuous evaluation of compensating control efficacy and residual risk drift.'
    ],
    sampleTemplate: `[NIST SP 800-39 EXCEPTION FRAMEWORK]
1. Inherent Risk Rating: [Likelihood x Impact]
2. Business Justification: [Revenue / Operational Impact]
3. Compensating Control Package: [Layered Technical Controls]
4. Residual Risk Assessment: [Acceptable Level vs Risk Appetite]
5. Sunset Date & Review Cadence: [Max 90 Days]`
  },
  {
    id: 'iso-27001-risk-treatment',
    title: 'ISO/IEC 27001: Risk Treatment & Annex A Controls',
    framework: 'ISO 27001',
    category: 'Information Security Governance',
    summary: 'ISO 27001 requires formal documented risk treatment plans whenever baseline control requirements (e.g. A.5.18 Access Control, A.8.24 Use of Cryptography) cannot be fully satisfied. Exceptions must be approved by formal Risk Owners and registered in an audited Policy Exception Log.',
    keyTakeaways: [
      'Risk Owner Accountability: Exceptions must be explicitly accepted by C-Level or VP-level business owners, NOT the security team.',
      'Annex A.5.18 & A.5.31: Access rights review and compliance with legal/contractual requirements.',
      'Documented Evidence: Auditors require time-stamped logs of compensating controls, approval tickets, and expiration reviews.',
      'Non-Conformity Trigger: Expired exceptions without formal re-evaluation trigger Major Non-Conformities during external audits.'
    ],
    sampleTemplate: `[ISO 27001 POLICY EXCEPTION LOG ENTRY]
Ticket Ref: ISO-EXC-2026-089
Violated Control: ISO 27001 Annex A.8.24 (Encryption at Rest)
Risk Owner: Head of Product Engineering
Compensating Controls: Network Micro-Segmentation (A.8.20), Ephemeral Access (A.5.18), SIEM Canary Logging (A.8.16)
Expiration Date: 2026-10-30
Reviewer: Lead GRC Risk Advisor`
  },
  {
    id: 'isaca-risk-it',
    title: 'ISACA Risk IT Framework: Stakeholder Alignment & Business Value',
    framework: 'ISACA Risk IT',
    category: 'Business Alignment & Governance',
    summary: 'ISACA Risk IT emphasizes that security exists to enable enterprise value, not prohibit it. Risk Advisors must act as value enablers by translating technical vulnerabilities into business risk terms (financial exposure, operational downtime, reputation loss).',
    keyTakeaways: [
      'Risk Appetite Alignment: Decisions must reflect board-approved risk capacity rather than dogmatic refusal.',
      'Stakeholder Psychology: Business leaders resist security when presented as a binary "No". Offer structured trade-offs.',
      'Risk-To-Reward Balance: Quantify revenue loss against potential breach cost to find optimal risk treatment.',
      'Audit Traceability: Immutable documentation protects both the enterprise and the risk advisor during regulatory reviews.'
    ],
    sampleTemplate: `[ISACA RISK VALUE EQUATION]
Value at Risk (VaR) = (Breach Probability x Financial Impact) vs (Deal Revenue - Compensating Control Cost)
Optimal Outcome: Mitigate residual VaR below Risk Appetite threshold while capturing 90%+ deal value.`
  },
  {
    id: 'compensating-controls-guide',
    title: 'Compensating Controls Architecture Guide',
    framework: 'General GRC',
    category: 'Technical Safeguards',
    summary: 'When a primary baseline control (e.g., full EDR agent on staging servers or client data encryption) is technically infeasible, a Compensating Control must meet the exact intent of the original requirement through alternative, equalized defense layers.',
    keyTakeaways: [
      'Intent Matching: Must satisfy the same risk objective (e.g. preventing unauthorized data exfiltration).',
      'Layered Defense: Combine detective, preventative, and corrective mechanisms.',
      'Strict Expiration: Compensating controls are TEMPORARY measures, not permanent bypasses.',
      'Audit Defense: Requires documented proof that the control was active and effective throughout the waiver window.'
    ]
  }
];
