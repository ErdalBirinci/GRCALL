export interface GlossaryTerm {
  term: string;
  definition: string;
  reference?: string;
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "NIS2 Directive",
    definition: "The Network and Information Security Directive 2 (Directive (EU) 2022/2555) is EU-wide legislation aimed at achieving a high common level of cybersecurity across the Member States.",
    reference: "Directive (EU) 2022/2555"
  },
  {
    term: "Essential Entity",
    definition: "Highly critical organizations falling under Annex I of NIS2 (e.g., Energy, Transport, Health, Banking) that exceed the size-cap thresholds or are explicitly designated as such.",
    reference: "Article 3"
  },
  {
    term: "Important Entity",
    definition: "Critical organizations falling under Annex I or Annex II of NIS2 that do not qualify as Essential Entities but still meet the minimum size-cap requirements.",
    reference: "Article 3"
  },
  {
    term: "Size-Cap Rule",
    definition: "The general rule determining if an entity falls under NIS2. It generally applies to medium and large enterprises (50+ employees or >€10M turnover). Exceptions exist for certain highly critical sectors.",
    reference: "Article 2"
  },
  {
    term: "Significant Incident",
    definition: "Any incident that has caused or is capable of causing severe operational disruption of the services or financial loss for the entity concerned, or has affected or is capable of affecting other natural or legal persons by causing considerable material or non-material damage.",
    reference: "Article 23"
  },
  {
    term: "Early Warning",
    definition: "An initial notification to the CSIRT or competent authority within 24 hours of becoming aware of a significant incident, indicating whether it is suspected of being caused by unlawful or malicious acts or could have a cross-border impact.",
    reference: "Article 23"
  },
  {
    term: "Incident Notification",
    definition: "A detailed report submitted within 72 hours of becoming aware of a significant incident, updating the information from the early warning and providing an initial assessment, including its severity and impact, as well as indicators of compromise.",
    reference: "Article 23"
  },
  {
    term: "CSIRT",
    definition: "Computer Security Incident Response Team. Designated national teams responsible for incident handling and providing assistance to entities.",
    reference: "Article 10"
  },
  {
    term: "All-Hazards Approach",
    definition: "A risk management strategy requiring entities to protect their network and information systems and the physical environment of those systems from any event that could compromise availability, authenticity, integrity, or confidentiality.",
    reference: "Article 21"
  },
  {
    term: "Proportionality Principle",
    definition: "The concept that cybersecurity risk-management measures must be proportionate to the degree of the entity's exposure to risks, taking into account the entity's size, the likelihood of occurrence, and the severity of incidents.",
    reference: "Article 21(1)"
  },
  {
    term: "Management Liability",
    definition: "The legal responsibility of management bodies of essential and important entities to approve cybersecurity risk-management measures, oversee their implementation, and be held personally liable for infringements.",
    reference: "Article 20"
  },
  {
    term: "Administrative Fines",
    definition: "Penalties for non-compliance. For essential entities, up to €10M or 2% of total worldwide annual turnover. For important entities, up to €7M or 1.4% of total worldwide annual turnover.",
    reference: "Article 34"
  }
];
