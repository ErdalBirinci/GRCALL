export interface IsoConcept {
  id: string;
  term: string;
  definition: string;
  category: 'Context' | 'Leadership' | 'Risk' | 'Operation';
}

export const ISO27000_DB: IsoConcept[] = [
  // --- CONTEXT ---
  {
    id: 'C01',
    term: 'Digital Resilience',
    definition: 'The ability of an organization to anticipate, withstand, recover from, and adapt to adverse conditions, stresses, attacks, or compromises on systems that use or are enabled by cyber resources.',
    category: 'Context'
  },
  {
    id: 'C02',
    term: 'Organizational Ecosystem Context',
    definition: 'Understanding the interconnected network of suppliers, partners, AI service providers, and cloud environments that affect the organization\'s information security posture.',
    category: 'Context'
  },
  {
    id: 'C03',
    term: 'Zero-Trust Architecture Context',
    definition: 'The foundational assumption that no entity (user, device, or AI agent) is trusted by default from inside or outside the perimeter, requiring continuous verification.',
    category: 'Context'
  },
  {
    id: 'C04',
    term: 'AI Regulatory Landscape',
    definition: 'The external context encompassing evolving laws, regulations, and ethical guidelines governing the development, deployment, and use of artificial intelligence within the ISMS.',
    category: 'Context'
  },
  {
    id: 'C05',
    term: 'Cyber-Physical Boundary',
    definition: 'The increasingly blurred line between digital systems and physical environments, necessitating context analysis of IoT, ICS, and smart infrastructure.',
    category: 'Context'
  },
  {
    id: 'C06',
    term: 'ISMS Scope in Distributed Workforces',
    definition: 'Defining the boundaries and applicability of the ISMS across remote work environments, BYOD policies, and decentralized operational models.',
    category: 'Context'
  },
  {
    id: 'C07',
    term: 'Supply Chain Integration Context',
    definition: 'The requirement to deeply understand and integrate the security posture and risks introduced by third-party vendors and software supply chains into the ISMS.',
    category: 'Context'
  },
  {
    id: 'C08',
    term: 'Data Sovereignty Requirements',
    definition: 'The external context factor involving legal mandates dictating that data is subject to the laws and governance structures within the nation it is collected.',
    category: 'Context'
  },
  {
    id: 'C09',
    term: 'Interested Parties in the AI Era',
    definition: 'Identifying the needs and expectations of stakeholders, including data subjects, regulators, AI consumers, and algorithmic auditors.',
    category: 'Context'
  },
  {
    id: 'C10',
    term: 'Continuous Contextual Monitoring',
    definition: 'The shift from static context analysis to real-time, automated monitoring of internal and external factors that affect the ISMS.',
    category: 'Context'
  },

  // --- LEADERSHIP ---
  {
    id: 'L01',
    term: 'Top Management Accountability for AI Risk',
    definition: 'The explicit requirement for leadership to take ultimate responsibility for the security, fairness, and transparency of AI systems within the ISMS.',
    category: 'Leadership'
  },
  {
    id: 'L02',
    term: 'ISMS Integration with Digital Strategy',
    definition: 'Ensuring that the Information Security Management System is not a siloed function but fundamentally integrated into the organization\'s digital transformation and AI strategies.',
    category: 'Leadership'
  },
  {
    id: 'L03',
    term: 'Dynamic Security Policy',
    definition: 'A high-level management directive that adapts continuously to emerging threats, technological advancements, and shifts in organizational context.',
    category: 'Leadership'
  },
  {
    id: 'L04',
    term: 'Zero-Trust Leadership',
    definition: 'The commitment by top management to mandate and support the cultural and technical shifts required to implement a Zero-Trust architecture across the enterprise.',
    category: 'Leadership'
  },
  {
    id: 'L05',
    term: 'Security Culture and Cognitive Bias',
    definition: 'Leadership\'s role in fostering an environment that recognizes and mitigates human cognitive biases in security decision-making and phishing susceptibility.',
    category: 'Leadership'
  },
  {
    id: 'L06',
    term: 'AI Ethics and Compliance Oversight',
    definition: 'The governance responsibility to ensure that AI deployments respect privacy, avoid discrimination, and align with the organization\'s stated security policies.',
    category: 'Leadership'
  },
  {
    id: 'L07',
    term: 'Resource Allocation for Autonomous Defenses',
    definition: 'The commitment by top management to adequately fund and resource automated, AI-driven security tools and the talent required to manage them.',
    category: 'Leadership'
  },
  {
    id: 'L08',
    term: 'Leadership in Cyber-Resilience',
    definition: 'The strategic focus by management on not just preventing incidents, but ensuring rapid recovery and business continuity in the face of inevitable breaches.',
    category: 'Leadership'
  },
  {
    id: 'L09',
    term: 'Information Security Governance',
    definition: 'The system by which the organization\'s information security activities are directed and controlled by leadership to achieve strategic objectives.',
    category: 'Leadership'
  },
  {
    id: 'L10',
    term: 'Transparent Communication of Breaches',
    definition: 'Leadership\'s commitment to timely, transparent, and legally compliant communication with stakeholders and authorities following a significant security incident.',
    category: 'Leadership'
  },

  // --- RISK ---
  {
    id: 'R01',
    term: 'Algorithmic Risk Assessment',
    definition: 'The process of identifying, analyzing, and evaluating risks specifically associated with the deployment of machine learning models, including bias, drift, and adversarial attacks.',
    category: 'Risk'
  },
  {
    id: 'R02',
    term: 'Continuous Threat Exposure Management (CTEM)',
    definition: 'A programmatic approach to continually assessing and managing the organization\'s attack surface and exposure to cyber threats.',
    category: 'Risk'
  },
  {
    id: 'R03',
    term: 'Dynamic Risk Appetite',
    definition: 'A fluid threshold of acceptable risk that automatically adjusts based on real-time business context, threat intelligence, and operational imperatives.',
    category: 'Risk'
  },
  {
    id: 'R04',
    term: 'Quantum Threat Modeling',
    definition: 'The proactive evaluation of risks posed by emerging quantum computing capabilities to current cryptographic standards and sensitive data.',
    category: 'Risk'
  },
  {
    id: 'R05',
    term: 'Automated Risk Treatment',
    definition: 'The use of AI and orchestration platforms to automatically implement risk mitigation controls, such as isolating compromised assets or updating firewall rules.',
    category: 'Risk'
  },
  {
    id: 'R06',
    term: 'AI Model Poisoning Risk',
    definition: 'The specific threat where malicious actors intentionally tamper with the training data of an AI system to compromise its future decision-making or security.',
    category: 'Risk'
  },
  {
    id: 'R07',
    term: 'Residual Risk in Autonomous Systems',
    definition: 'The remaining risk after treatment, specifically focusing on the unpredictable behaviors or edge-case failures of autonomous security or operational systems.',
    category: 'Risk'
  },
  {
    id: 'R08',
    term: 'Threat Intelligence Syndication',
    definition: 'The integration of external, machine-readable threat intelligence feeds into the risk assessment process to inform real-time decision making.',
    category: 'Risk'
  },
  {
    id: 'R09',
    term: 'Micro-Segmentation Risk Controls',
    definition: 'The risk treatment strategy of dividing the network into isolated segments to contain breaches and minimize the lateral movement of attackers.',
    category: 'Risk'
  },
  {
    id: 'R10',
    term: 'Predictive Risk Indicators',
    definition: 'Metrics and AI-driven signals used to forecast potential future security incidents or vulnerabilities before they are exploited.',
    category: 'Risk'
  },

  // --- OPERATION ---
  {
    id: 'O01',
    term: 'Autonomous Incident Response',
    definition: 'The operational capability to automatically detect, analyze, and remediate security incidents using AI-driven orchestration without human intervention.',
    category: 'Operation'
  },
  {
    id: 'O02',
    term: 'AI-Driven Security Orchestration',
    definition: 'The automated coordination of various security tools, processes, and systems to streamline operations and accelerate response times.',
    category: 'Operation'
  },
  {
    id: 'O03',
    term: 'Continuous Control Validation',
    definition: 'The operational practice of constantly testing and verifying the effectiveness of security controls using automated attack simulation and red teaming.',
    category: 'Operation'
  },
  {
    id: 'O04',
    term: 'Deepfake Detection Operations',
    definition: 'The specialized operational processes and tools deployed to identify and mitigate synthetic media and advanced social engineering attacks.',
    category: 'Operation'
  },
  {
    id: 'O05',
    term: 'Zero-Trust Enforcement Points',
    definition: 'The operational nodes (e.g., identity providers, micro-firewalls) where continuous verification of trust and access control decisions are executed.',
    category: 'Operation'
  },
  {
    id: 'O06',
    term: 'Operationalizing Privacy Enhancing Technologies (PETs)',
    definition: 'The daily management and application of technologies like homomorphic encryption or differential privacy to protect data in use.',
    category: 'Operation'
  },
  {
    id: 'O07',
    term: 'Cryptographic Agility Operations',
    definition: 'The operational readiness to rapidly swap out deprecated cryptographic algorithms for secure alternatives in response to new vulnerabilities.',
    category: 'Operation'
  },
  {
    id: 'O08',
    term: 'Post-Quantum Cryptography Migration',
    definition: 'The active operational project of transitioning systems and data protection mechanisms to algorithms resistant to quantum computer attacks.',
    category: 'Operation'
  },
  {
    id: 'O09',
    term: 'Ephemeral Credential Management',
    definition: 'The operational practice of issuing temporary, short-lived access credentials instead of static passwords to minimize the window of compromise.',
    category: 'Operation'
  },
  {
    id: 'O10',
    term: 'Threat Hunting Operations',
    definition: 'The proactive, human-led operational activity of searching through networks and datasets to detect advanced threats that evade automated security controls.',
    category: 'Operation'
  }
];

/**
 * Fetches a random concept from the ISO 27000:2026 database.
 * @param category Optional category to filter by (Context, Leadership, Risk, Operation)
 * @returns A random IsoConcept object.
 */
export function getRandomConcept(category?: 'Context' | 'Leadership' | 'Risk' | 'Operation'): IsoConcept {
  const filtered = category ? ISO27000_DB.filter(c => c.category === category) : ISO27000_DB;
  if (filtered.length === 0) {
    throw new Error(`No concepts found for category: ${category}`);
  }
  const randomIndex = Math.floor(Math.random() * filtered.length);
  return filtered[randomIndex];
}
