/**
 * GRC Policy Builder - Data Structure & Validation 
 */

export interface BlankData {
  id: string;
  correctAnswer: string;
}

export interface GameData {
  id: string;
  title: string;
  code: string;
  summary: string;
  rawText: string;
  blanks: BlankData[];
  distractors: string[];
  timeLimit: number;
}

export const policies: GameData[] = [
  {
    id: "info-sec-policy",
    title: "Information Security Policy",
    code: "POL-2024-ISMS-001",
    summary: "Sets the high-level foundation for information security management, aligning with ISO 27001 Clause 5.2 (Policy). It demonstrates leadership commitment and defines the core objectives of confidentiality, integrity, and availability.",
    rawText: "The leadership team has established this policy to ensure that information assets are [B1] appropriately. Our primary objective is to maintain the [B2] of all sensitive data. We achieve this by aligning our ISMS objectives with the overall [B3] and promoting a culture of continual improvement.",
    blanks: [
      { id: "B1", correctAnswer: "protected and managed" },
      { id: "B2", correctAnswer: "confidentiality, integrity, and availability" },
      { id: "B3", correctAnswer: "organizational strategic context" }
    ],
    distractors: [
      "ignored and unsecured",
      "speed and profitability",
      "external marketing campaigns",
      "sold to third parties",
      "personal employee goals"
    ],
    timeLimit: 60
  },
  {
    id: "clean-desk",
    title: "Clear Desk and Clear Screen",
    code: "POL-2024-ISMS-004",
    summary: "Addresses ISO 27001 Annex A.8.1.4 (Clear desk and clear screen policy). Ensures physical documents and unattended screens do not expose sensitive information.",
    rawText: "The purpose of this policy is to prevent unauthorized access to sensitive data within the organization. All employees must [B1] when leaving their workstations, even for a short period. Highly confidential printed documents must never be left on desks when not in use and should be [B2]. Furthermore, passwords or passcodes providing access to systems must never be [B3].",
    blanks: [
      { id: "B1", correctAnswer: "lock their computer screens" },
      { id: "B2", correctAnswer: "stored in locked drawers" },
      { id: "B3", correctAnswer: "left written down" }
    ],
    distractors: [
      "remain unlocked",
      "thrown in the trash",
      "memorized and never written",
      "told only to managers",
      "kept on the desktop"
    ],
    timeLimit: 60
  },
  {
    id: "password-security",
    title: "Password Security",
    code: "POL-2024-ISMS-005",
    summary: "Fulfills ISO 27001 Annex A.9.4.3 (Password management system). Specifies technical and behavioral requirements to defend against unauthorized system access.",
    rawText: "Passwords for user accounts must be at least 12 characters long and [B1]. Passwords must never be [B2] via email, messaging, or sticky notes. Systems must automatically [B3] after [B4] failed login attempts to ensure data security.",
    blanks: [
      { id: "B1", correctAnswer: "contain complex characters" },
      { id: "B2", correctAnswer: "shared" },
      { id: "B3", correctAnswer: "lock the account" },
      { id: "B4", correctAnswer: "5 consecutive" }
    ],
    distractors: [
      "only consist of numbers",
      "printed out",
      "10 consecutive",
      "delete the account",
      "reported to managers"
    ],
    timeLimit: 90
  },
  {
    id: "incident-management",
    title: "Incident Management",
    code: "POL-2024-ISMS-006",
    summary: "Complies with ISO 27001 Annex A.16 (Information security incident management). Establishes procedures for reporting, assessing, and responding to security events.",
    rawText: "When any cybersecurity breach, data leak, or suspicious situation is detected, employees must immediately [B1]. When responding to incidents, the [B2] of evidence is of utmost importance for digital forensics processes. If unauthorized access to the system is detected, the infected device must be [B3] to prevent the spread of malware.",
    blanks: [
      { id: "B1", correctAnswer: "report it to the info security team" },
      { id: "B2", correctAnswer: "preservation and integrity" },
      { id: "B3", correctAnswer: "disconnected from the network" }
    ],
    distractors: [
      "solve it by themselves",
      "deletion",
      "turned off using the power button",
      "publicly disclosed",
      "formatted"
    ],
    timeLimit: 75
  },
  {
    id: "physical-access",
    title: "Physical Access Control",
    code: "POL-2024-ISMS-007",
    summary: "Aligns with ISO 27001 Annex A.11.1 (Secure areas). Defines physical perimeter security to prevent unauthorized access, damage, or interference.",
    rawText: "To safeguard physical infrastructure, secure areas shall be protected by appropriate [B1] to ensure that only authorized personnel are allowed access. All staff and visitors must visibly wear [B2] at all times within the premises. Tailgating is strictly prohibited, and every individual must [B3] when entering restricted zones.",
    blanks: [
      { id: "B1", correctAnswer: "entry controls" },
      { id: "B2", correctAnswer: "identification badges" },
      { id: "B3", correctAnswer: "authenticate independently" }
    ],
    distractors: [
      "open doors",
      "casual clothing",
      "hold the door open for strangers",
      "verbal passwords",
      "ignore security personnel"
    ],
    timeLimit: 60
  },
  {
    id: "crypto-policy",
    title: "Cryptography Policy",
    code: "POL-2024-ISMS-008",
    summary: "Addresses ISO 27001 Annex A.10 (Cryptography). Ensures the proper and effective use of cryptography to protect the confidentiality, authenticity, and integrity of information.",
    rawText: "Organization-approved cryptographic controls shall be used to ensure the [B1] of information transmitted over public networks. The generation, storage, and archiving of cryptographic keys shall be managed through a secure [B2]. Weak or deprecated algorithms like MD5 and SHA-1 must be [B3] across all systems.",
    blanks: [
      { id: "B1", correctAnswer: "confidentiality and integrity" },
      { id: "B2", correctAnswer: "key life-cycle management system" },
      { id: "B3", correctAnswer: "phased out and restricted" }
    ],
    distractors: [
      "speed and latency",
      "spreadsheet document",
      "implemented by default",
      "shared with the public",
      "printed out"
    ],
    timeLimit: 75
  },
  {
    id: "network-security",
    title: "Network Security Policy",
    code: "POL-2024-ISMS-009",
    summary: "Covers ISO 27001 Annex A.13.1 (Network security management). Protects information in networks and its supporting information processing facilities.",
    rawText: "Networks shall be sufficiently [B1] using firewalls and VLANs to isolate sensitive components from public networks. Connections originating from untrusted networks must [B2] before accessing internal resources. Teleworking employees connecting to corporate networks must do so securely via an approved [B3].",
    blanks: [
      { id: "B1", correctAnswer: "segregated and managed" },
      { id: "B2", correctAnswer: "require strong authentication" },
      { id: "B3", correctAnswer: "encrypted VPN connection" }
    ],
    distractors: [
      "opened to everyone",
      "bypass security checks",
      "unencrypted HTTP tunnel",
      "allow anonymous access",
      "broadcasted publicly"
    ],
    timeLimit: 75
  },
  {
    id: "ai-management-policy",
    title: "AI Management System Policy",
    code: "POL-2024-AIMS-001",
    summary: "Foundation for ISO 42001 (Artificial Intelligence Management System). Establishes leadership's commitment to the responsible use of AI.",
    rawText: "In accordance with ISO 42001, the organization commits to the [B1] development and deployment of AI systems. Top management ensures that the AI objectives are compatible with the organization's [B2] and are integrated into the core business processes. We emphasize a firm commitment to satisfying applicable [B3].",
    blanks: [
      { id: "B1", correctAnswer: "responsible, ethical, and trustworthy" },
      { id: "B2", correctAnswer: "strategic direction and values" },
      { id: "B3", correctAnswer: "legal and regulatory requirements" }
    ],
    distractors: [
      "fastest and cheapest",
      "competitors' goals",
      "ignoring external laws",
      "automated financial goals",
      "bypassing human reviews"
    ],
    timeLimit: 75
  },
  {
    id: "ai-risk-management",
    title: "AI Risk Management Procedure",
    code: "POL-2024-AIMS-002",
    summary: "Aligns with ISO 42001 AI risk assessment requirements. Ensures AI systems are evaluated for impacts on fairness, stakeholders, and society.",
    rawText: "The organization shall implement a comprehensive AI risk assessment process to identify potential risks related to [B1], safety, and bias. Risk treatments must be selected based on the resulting impact on [B2]. When the AI system's intended use poses a high risk to human rights, an immediate [B3] must be conducted before deployment.",
    blanks: [
      { id: "B1", correctAnswer: "fairness, transparency" },
      { id: "B2", correctAnswer: "affected stakeholders and society" },
      { id: "B3", correctAnswer: "impact assessment" }
    ],
    distractors: [
      "financial gain only",
      "internal profitability metrics",
      "marketing campaign rollout",
      "ignoring safety protocols",
      "ignoring minority groups"
    ],
    timeLimit: 90
  },
  {
    id: "data-for-ai",
    title: "Data for AI Systems Policy",
    code: "POL-2024-AIMS-003",
    summary: "Addresses ISO 42001 data governance clauses. Regulates data quality and provenance to minimize bias and ensure legal compliance.",
    rawText: "Datasets used for training, validation, and testing of AI systems must be subject to strict [B1] practices. The organization must ensure data quality, relevance, and [B2] to mitigate bias. Furthermore, the sourcing of training data must strictly comply with applicable [B3].",
    blanks: [
      { id: "B1", correctAnswer: "data governance" },
      { id: "B2", correctAnswer: "representativeness" },
      { id: "B3", correctAnswer: "privacy and intellectual property laws" }
    ],
    distractors: [
      "unrestricted access",
      "quantity over quality",
      "publicly scraping without permission",
      "ignoring bias implications",
      "deleting all metadata"
    ],
    timeLimit: 75
  },
  {
    id: "ai-transparency",
    title: "AI Transparency Policy",
    code: "POL-2024-AIMS-004",
    summary: "Complies with ISO 42001 transparency and explainability requirements. Guarantees human oversight and clear communication about AI capabilities.",
    rawText: "Users interacting with our AI systems must be sufficiently [B1] that they are interacting with an artificial intelligence. The organization shall provide [B2] regarding the capabilities, limitations, and intended purpose of the AI model. Any automated decisions with significant impacts must involve a degree of [B3].",
    blanks: [
      { id: "B1", correctAnswer: "informed in a clear manner" },
      { id: "B2", correctAnswer: "understandable documentation" },
      { id: "B3", correctAnswer: "human oversight and explainability" }
    ],
    distractors: [
      "deceived to believe",
      "highly technical source code",
      "fully autonomous consequences",
      "hidden from public view",
      "ignoring human feedback"
    ],
    timeLimit: 90
  }
];

export function initializeGame(data: GameData) {
  const wordPool = [
    ...data.blanks.map(b => b.correctAnswer),
    ...data.distractors
  ];

  for (let i = wordPool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [wordPool[i], wordPool[j]] = [wordPool[j], wordPool[i]];
  }

  const textParts = data.rawText.split(/(\[B\d+\])/g);

  return {
    textParts,
    initialPool: wordPool
  };
}

export function validateAllAnswers(userAnswers: Record<string, string>, data: GameData): {
  isComplete: boolean;
  isAllCorrect: boolean;
  results: Record<string, boolean>;
} {
  const results: Record<string, boolean> = {};
  let isAllCorrect = true;
  let isComplete = true;

  for (const blank of data.blanks) {
    const answer = userAnswers[`[${blank.id}]`];
    
    if (!answer) {
      isComplete = false;
      isAllCorrect = false;
      continue;
    }

    const isCorrect = answer === blank.correctAnswer;
    results[`[${blank.id}]`] = isCorrect;
    
    if (!isCorrect) {
      isAllCorrect = false;
    }
  }

  return {
    isComplete,
    isAllCorrect,
    results
  };
}
