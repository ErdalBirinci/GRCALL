export interface PolicyDocument {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
}

export const policyLibrary: Record<string, PolicyDocument> = {
  policy_ict_risk: {
    id: "policy_ict_risk",
    title: "ICT Risk Management Framework",
    category: "Risk Management",
    summary:
      "Core policy defining the risk tolerance and mitigation strategies.",
    content:
      "1. Purpose\nThe purpose of this policy is to establish a comprehensive framework for managing Information and Communication Technology (ICT) risks across FinBank.\n\n2. Scope\nThis policy applies to all business units, employees, and third-party service providers interacting with FinBank's ICT assets.\n\n3. Core Principles\n- Risk identification and classification.\n- Implementation of protective and preventive measures.\n- Continuous monitoring and anomaly detection.\n- Dedicated response and recovery protocols.\n\n4. Governance\nThe Management Body bears ultimate responsibility for managing ICT risk. The Chief Risk Officer (CRO) oversees daily implementation.",
  },
  policy_third_party: {
    id: "policy_third_party",
    title: "Third-Party Vendor Management Policy",
    category: "Vendor Oversight",
    summary:
      "Guidelines for assessing and managing risks associated with external ICT service providers.",
    content:
      "1. Objective\nEnsure all third-party ICT providers adhere to FinBank's security and resilience standards.\n\n2. Pre-Contractual Assessment\nAll vendors must undergo a rigorous risk assessment before onboarding. This includes evaluating their incident response plans and data protection measures.\n\n3. Contractual Provisions\nContracts must include clear SLAs, audit rights, and termination clauses.\n\n4. Ongoing Monitoring\nVendors are subject to annual reviews and ad-hoc audits based on their risk profile.",
  },
  policy_incident_reporting: {
    id: "policy_incident_reporting",
    title: "Major ICT Incident Reporting Protocol",
    category: "Incident Response",
    summary:
      "Mandates the process for classifying and reporting significant ICT incidents to regulators.",
    content:
      "1. Identification & Classification\nIncidents are classified based on the number of affected clients, duration, geographical spread, and data loss.\n\n2. Initial Notification\nMajor incidents must be reported to the competent authority without undue delay, and in any event within the timeframe stipulated by DORA.\n\n3. Intermediate & Final Reports\nDetailed reports including root cause analysis and remediation steps must follow the initial notification.\n\n4. Internal Escalation\nAll major incidents must be escalated to the Board of Directors immediately.",
  },
  policy_tlpt: {
    id: "policy_tlpt",
    title: "Threat-Led Penetration Testing (TLPT) Standard",
    category: "Resilience Testing",
    summary:
      "Defines the methodology and frequency for conducting advanced penetration tests.",
    content:
      "1. Scope of Testing\nTLPT must cover critical or important functions and be conducted on live production systems where possible.\n\n2. Threat Intelligence\nScenarios must be intelligence-led, simulating tactics, techniques, and procedures (TTPs) of real-world threat actors targeting the financial sector.\n\n3. Third-Party Involvement\nCritical ICT third-party service providers must be included in the testing scope.\n\n4. Frequency\nTests are to be conducted at least every three years, or more frequently if directed by the competent authority.",
  },
};
