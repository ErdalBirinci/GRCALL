import { ModuleData } from '../types';

export const MODULES_DATA: ModuleData[] = [
  {
    id: 1,
    slug: 'pims-fundamentals',
    title: 'Module 1: PIMS Fundamentals & ISO 27001 Extensions',
    subtitle: 'Understanding the Bridge Between Information Security (ISMS) and Privacy (PIMS)',
    estimatedMinutes: 10,
    clauseNumber: 'Overview & Framework',
    color: 'from-cyan-400 to-blue-500',
    icon: 'ShieldAlert',
    badgeText: 'PIMS ORIGINS',
    comicPanels: [
      {
        id: 'm1_p1',
        title: 'Episode 1: The Privacy Crisis at MegaCorp!',
        subtitle: 'MegaCorp HQ - 09:00 AM',
        bgGradient: 'from-sky-100 to-blue-200',
        soundBadge: 'CRASH!',
        dialogues: [
          {
            characterId: 'shadow_leak',
            text: 'Mwahaha! MegaCorp has an ISO 27001 ISMS, but they mixed employee medical records with public marketing lists! Standard security protects confidentiality, but it does NOT protect PII principal rights!',
            mood: 'suspicious',
            soundEffect: 'LAUGH!'
          },
          {
            characterId: 'captain_privacy',
            text: 'Halt, Spectre! That is why ISO/IEC 27701 exists! It extends ISO 27001 (ISMS) into a Privacy Information Management System (PIMS), specifically safeguarding Personally Identifiable Information (PII)!',
            mood: 'confident',
            soundEffect: 'HERO ENTRANCE!'
          },
          {
            characterId: 'dpo_diana',
            text: 'Indeed! An organization cannot be ISO 27701 certified on its own—it MUST be certified against ISO/IEC 27001 first. PIMS extends ISMS controls to address privacy regulations worldwide!',
            mood: 'explanatory'
          }
        ],
        decisionPrompt: {
          question: 'MegaCorp CEO asks: "Can we get ISO 27701 certified without having ISO 27001 ISMS in place?" How do you answer?',
          options: [
            {
              id: 'm1_opt1',
              text: 'Yes, ISO 27701 is completely standalone and ignores ISO 27001.',
              clauseRef: 'ISO 27701 Clause 1 Scope',
              isCorrect: false,
              feedback: 'Incorrect! ISO 27701 is explicitly an EXTENSION to ISO/IEC 27001 and ISO/IEC 27002. You cannot implement or certify ISO 27701 without an underlying ISO 27001 ISMS.',
              impactPoints: -10
            },
            {
              id: 'm1_opt2',
              text: 'No! ISO 27701 specifies requirements and guidelines for establishing, implementing, maintaining, and continually improving a PIMS as an EXTENSION to ISO/IEC 27001.',
              clauseRef: 'ISO 27701 Clause 1 Scope',
              isCorrect: true,
              feedback: 'Spot on! ISO 27701 builds directly on ISO 27001 ISMS requirements and ISO 27002 control guidance.',
              impactPoints: 20
            }
          ]
        }
      },
      {
        id: 'm1_p2',
        title: 'Episode 1: Defining the Privacy Triad',
        subtitle: 'The Command Center',
        bgGradient: 'from-amber-100 to-yellow-200',
        soundBadge: 'BAM!',
        dialogues: [
          {
            characterId: 'dpo_diana',
            text: 'To master ISO 27701, you must distinguish between a PII Controller, a PII Processor, and a PII Principal.',
            mood: 'explanatory'
          },
          {
            characterId: 'processor_pete',
            text: 'A PII Controller determines the PURPOSES and MEANS of processing PII. A PII Processor processes PII ON BEHALF OF and under the instructions of a Controller!',
            mood: 'confident'
          },
          {
            characterId: 'captain_privacy',
            text: 'And the PII Principal is the natural person (the individual) whose personal data is collected! Knowing whether your organization is a Controller, a Processor, or BOTH determines which ISO 27701 annex controls apply!',
            mood: 'victorious',
            soundEffect: 'POWER UP!'
          }
        ]
      }
    ],
    subTopics: [
      {
        id: 'm1_st1',
        title: '1. What is ISO/IEC 27701 & Why Was It Created?',
        clauseNumber: 'Clause 1 & 3',
        summary: 'ISO/IEC 27701:2019 is the international standard providing guidance for Privacy Information Management Systems (PIMS).',
        deepDive: [
          'Background: With global privacy laws (GDPR in Europe, CCPA/CPRA in California, LGPD in Brazil, KVKK in Turkey) placing massive fines on privacy breaches, organizations needed a single harmonized international standard.',
          'Extension Model: ISO 27701 is an extension to ISO/IEC 27001 (Information Security Management System) and ISO/IEC 27002 (Code of practice for information security controls).',
          'Scope: It covers both PII Controllers and PII Processors. Annex A applies to PII Controllers, while Annex B applies to PII Processors.',
          'Certification Path: Organizations achieve accredited certification to ISO/IEC 27001 with ISO/IEC 27701 included in the scope.'
        ],
        keyTakeaways: [
          'ISO 27701 cannot exist without ISO 27001.',
          'Adds PII context to standard Information Security (Confidentiality, Integrity, Availability + Privacy).',
          'Helps satisfy regulatory accountability requirements.'
        ],
        realWorldExample: {
          title: 'The Dual Identity of Cloud Provider Alpha',
          company: 'CloudByte SaaS Inc.',
          scenario: 'CloudByte hosts HR data for enterprise clients (acting as PII Processor) and also processes payroll for its own 500 internal employees (acting as PII Controller).',
          isoSolution: 'Under ISO 27701, CloudByte must apply Clause 5 & 6 to all operations, Clause 7 (Annex A) for its internal HR payroll, and Clause 8 (Annex B) for its SaaS platform provided to enterprise clients.'
        }
      },
      {
        id: 'm1_st2',
        title: '2. Key Terminology Breakdown (ISO 27701 Clause 3)',
        clauseNumber: 'Clause 3 Terms & Definitions',
        summary: 'Mastering the exact definitions defined in ISO/IEC 29100 and adopted by ISO 27701.',
        deepDive: [
          'Personally Identifiable Information (PII): Any information that (a) can be used to identify the PII principal to whom such information relates, or (b) is directly or indirectly linked or linkable to a PII principal.',
          'PII Principal: The natural person to whom the PII relates (equivalent to "Data Subject" under GDPR).',
          'PII Controller: Privacy stakeholder that determines the purposes and means of processing PII.',
          'PII Processor: Privacy stakeholder that processes PII on behalf of and in accordance with the instructions of a PII controller.',
          'Joint PII Controller: Two or more PII controllers that jointly determine the purposes and means of processing PII.',
          'Anonymization: Process that irreversibly alters PII so that the PII principal can no longer be identified.',
          'Pseudonymization: Processing PII such that it can no longer be attributed to a specific PII principal without the use of additional separate information stored securely.'
        ],
        keyTakeaways: [
          'PII includes direct identifiers (SSN, name, email) and indirect identifiers (IP address, location coordinates, cookie IDs).',
          'Pseudonymized data is still PII within scope of ISO 27701! Anonymized data is outside ISO 27701 scope.'
        ],
        realWorldExample: {
          title: 'Anonymized vs Pseudonymized Health Dataset',
          company: 'MedTech Research Lab',
          scenario: 'MedTech hashes patient names using a secret key but retains patient birth dates and hospital visit logs.',
          isoSolution: 'Because the patient could be re-identified using the secret key or context, this is Pseudonymized PII, so ISO 27701 controls fully apply!'
        }
      }
    ],
    questions: [
      {
        id: 'm1_q1',
        question: 'An organization wants to achieve ISO 27701 certification. Which prerequisite is MANDATORY before or alongside ISO 27701 certification?',
        clauseRef: 'ISO 27701 Clause 1 Scope',
        difficulty: 'easy',
        options: [
          {
            id: 'm1_q1_a',
            text: 'ISO 9001 Quality Management certification',
            isCorrect: false,
            clauseRef: 'Clause 1',
            explanation: 'ISO 9001 is for Quality Management, not prerequisite for PIMS.'
          },
          {
            id: 'm1_q1_b',
            text: 'ISO/IEC 27001 Information Security Management System (ISMS)',
            isCorrect: true,
            clauseRef: 'ISO 27701 Clause 1',
            explanation: 'Correct! ISO 27701 is an extension to ISO/IEC 27001 and cannot stand alone.'
          },
          {
            id: 'm1_q1_c',
            text: 'ISO 22301 Business Continuity certification',
            isCorrect: false,
            clauseRef: 'Clause 1',
            explanation: 'ISO 22301 is for business continuity, not the underlying framework for PIMS.'
          },
          {
            id: 'm1_q1_d',
            text: 'SOC 2 Type II attestation report',
            isCorrect: false,
            clauseRef: 'Clause 1',
            explanation: 'SOC 2 is an auditing framework, not an ISO prerequisite.'
          }
        ]
      },
      {
        id: 'm1_q2',
        question: 'A company hires an external cloud data center to host customer databases. What is the role of the cloud data center under ISO 27701 terminology?',
        clauseRef: 'ISO 27701 Clause 3 Terms',
        difficulty: 'medium',
        options: [
          {
            id: 'm1_q2_a',
            text: 'PII Principal',
            isCorrect: false,
            clauseRef: 'Clause 3.2',
            explanation: 'PII Principal is the natural person whose data is being processed.'
          },
          {
            id: 'm1_q2_b',
            text: 'PII Controller',
            isCorrect: false,
            clauseRef: 'Clause 3.1',
            explanation: 'The company determines the purpose and means, making the company the Controller.'
          },
          {
            id: 'm1_q2_c',
            text: 'PII Processor',
            isCorrect: true,
            clauseRef: 'Clause 3.3',
            explanation: 'Correct! The cloud data center processes PII on behalf of and according to instructions from the PII Controller.'
          },
          {
            id: 'm1_q2_d',
            text: 'Joint Principal',
            isCorrect: false,
            clauseRef: 'Clause 3',
            explanation: 'Not a valid ISO 27701 term.'
          }
        ]
      }
    ]
  },
  {
    id: 2,
    slug: 'clause5-pims-requirements',
    title: 'Module 2: Clause 5 - PIMS Requirements (ISO 27001 Extensions)',
    subtitle: 'Integrating Privacy into High-Level Management System Clauses 4 through 10',
    estimatedMinutes: 12,
    clauseNumber: 'Clause 5 (Clauses 4-10)',
    color: 'from-amber-400 to-orange-500',
    icon: 'Building2',
    badgeText: 'LEADERSHIP & CONTEXT',
    comicPanels: [
      {
        id: 'm2_p1',
        title: 'Episode 2: Context & Leadership Shift!',
        subtitle: 'Boardroom - 11:30 AM',
        bgGradient: 'from-orange-100 to-amber-200',
        soundBadge: 'KABOOM!',
        dialogues: [
          {
            characterId: 'auditor_vance',
            text: 'Attention Board! ISO 27701 Clause 5 modifies ISO 27001 Clauses 4 through 10. When determining the Context of the Organization (Clause 4), you MUST include privacy legislation, regulatory jurisdictions, and interested parties’ privacy expectations!',
            mood: 'explanatory',
            soundEffect: 'DESK SLAM!'
          },
          {
            characterId: 'dpo_diana',
            text: 'Under Clause 5.2 (Leadership), top management must establish a PIMS policy, ensure resources are allocated, and designate clear roles like Data Protection Officer (DPO) and Privacy Champions!',
            mood: 'confident'
          },
          {
            characterId: 'captain_privacy',
            text: 'And do not forget Risk Assessment (Clause 5.4)! Information security risks assess impact on the ORGANIZATION (loss of business). Privacy risk assessments MUST assess impact on the PII PRINCIPAL (harm to individuals)!',
            mood: 'victorious',
            soundEffect: 'SHIELD FLASH!'
          }
        ],
        decisionPrompt: {
          question: 'Auditor Vance reviews your PIMS Risk Assessment methodology. You only calculated financial loss to your company if a leak happens. Is this compliant with ISO 27701 Clause 5.4?',
          options: [
            {
              id: 'm2_opt1',
              text: 'Yes, financial loss covers everything needed in an ISO risk assessment.',
              clauseRef: 'Clause 5.4.1',
              isCorrect: false,
              feedback: 'Incorrect! ISO 27701 specifically requires evaluating the potential harm to PII Principals (identity theft, discrimination, reputational damage to individuals), not just organizational financial loss.',
              impactPoints: -15
            },
            {
              id: 'm2_opt2',
              text: 'No! Clause 5.4 requires that the privacy risk assessment considers risks related to the processing of PII, specifically assessing consequences for PII Principals.',
              clauseRef: 'Clause 5.4.1',
              isCorrect: true,
              feedback: 'Excellently identified! PIMS risk management focuses on individual impact alongside organizational impact.',
              impactPoints: 25
            }
          ]
        }
      }
    ],
    subTopics: [
      {
        id: 'm2_st1',
        title: '1. Context of Organization & Interested Parties (Clause 5.2 / ISO 27001 Clause 4)',
        clauseNumber: 'Clause 5.2',
        summary: 'How ISO 27701 modifies ISO 27001 Clause 4 to incorporate Privacy Context.',
        deepDive: [
          'Determining Role: The organization must explicitly document whether it acts as a PII Controller, PII Processor, or both.',
          'External & Internal Issues: Must evaluate laws (GDPR, CCPA, local privacy mandates), cross-border data transfer restrictions, cultural expectations, and cloud vendor dependencies.',
          'Interested Parties: Includes PII Principals, Privacy Supervisory Authorities/Regulators, Enterprise Customers (if acting as Processor), Sub-processors, and Employees.',
          'Scope of PIMS: Must define physical boundaries, cloud boundaries, system boundaries, and specific categories of PII covered by the management system.'
        ],
        keyTakeaways: [
          'Documenting your role (Controller vs. Processor) is a foundational non-negotiable step.',
          'PIMS scope document must clearly outline included databases, applications, and geographic locations.'
        ],
        realWorldExample: {
          title: 'Defining PIMS Scope for FinTech Mobile App',
          company: 'PayPulse Technologies',
          scenario: 'PayPulse processes payment data for retail consumers and provides B2B analytics to merchants.',
          isoSolution: 'PayPulse declared two PIMS sub-scopes in its Statement of Applicability (SoA): B2C Payment Service (PII Controller) and B2B Merchant Analytics (PII Processor).'
        }
      },
      {
        id: 'm2_st2',
        title: '2. Privacy Risk Assessment & DPIA (Clause 5.4 / ISO 27001 Clause 6)',
        clauseNumber: 'Clause 5.4',
        summary: 'Extending risk assessment to evaluate impacts on PII Principals.',
        deepDive: [
          'Dual Focus Risk Assessment: ISMS asks "What is the threat to confidentiality, integrity, availability of corporate assets?" PIMS adds "What is the threat to the rights and freedoms of PII Principals if this processing occurs?"',
          'Harm Evaluation: Financial loss to individual, loss of employment, identity theft, physical threat, psychological distress, unauthorized profiling, loss of control over personal data.',
          'Data Protection Impact Assessment (DPIA / PIA): Required prior to initiating high-risk processing activities (e.g., automated profiling, biometrics, large-scale sensitive PII monitoring).'
        ],
        keyTakeaways: [
          'Privacy risk assessments must consider the likelihood and severity of harm to PII Principals.',
          'Risk Treatment Plans must reference controls from Annex A (Controllers) or Annex B (Processors).'
        ],
        realWorldExample: {
          title: 'Facial Recognition Gate Entry System',
          company: 'AeroPort Global',
          scenario: 'AeroPort planned to deploy biometric AI facial scans for all boarding passengers without completing a DPIA.',
          isoSolution: 'Under ISO 27701 Clause 5.4, AeroPort halted deployment, performed a formal DPIA, implemented encryption at rest for biometric vectors, provided alternative non-biometric gates, and documented explicit consent protocols.'
        }
      },
      {
        id: 'm2_st3',
        title: '3. Internal Audits & Management Review (Clause 5.7 & 5.8 / ISO 27001 Clauses 9 & 10)',
        clauseNumber: 'Clause 5.7 & 5.8',
        summary: 'Monitoring, evaluating performance, and continual improvement of PIMS.',
        deepDive: [
          'Internal PIMS Audits: Internal auditors must test privacy controls specifically (e.g., testing DSAR response speed, sampling consent logs, checking retention schedule execution).',
          'Management Review Inputs: Top management reviews must include status of privacy regulatory audits, privacy incident metrics, DSAR volumes, sub-processor changes, and regulatory updates.',
          'Corrective Actions: Root-cause analysis for any privacy incident or non-conformity must prevent reoccurrence across all PII processing streams.'
        ],
        keyTakeaways: [
          'Standard ISMS internal audits are insufficient unless privacy-specific checklists (Clause 7 & 8 controls) are included.',
          'Management reviews must receive dedicated privacy metrics.'
        ],
        realWorldExample: {
          title: 'The Unhandled DSAR Backlog',
          company: 'RetailGig Corp',
          scenario: 'RetailGig received 200 subject access requests but missed the statutory 30-day window due to lack of automation.',
          isoSolution: 'In the PIMS Management Review, top management identified this performance gap (Clause 5.7), allocated budget for a automated DSAR portal, and achieved full compliance.'
        }
      }
    ],
    questions: [
      {
        id: 'm2_q1',
        question: 'Under ISO 27701 Clause 5.2, when defining the scope of the PIMS, what fundamental role determination MUST be documented by the organization?',
        clauseRef: 'Clause 5.2.1',
        difficulty: 'medium',
        options: [
          {
            id: 'm2_q1_a',
            text: 'Whether the organization uses Mac or Windows devices',
            isCorrect: false,
            clauseRef: 'Clause 5.2.1',
            explanation: 'Device OS is an operational detail, not a fundamental role definition.'
          },
          {
            id: 'm2_q1_b',
            text: 'Whether the organization acts as a PII Controller, PII Processor, or both',
            isCorrect: true,
            clauseRef: 'Clause 5.2.1',
            explanation: 'Correct! Determining Controller/Processor role dictates which annex controls apply.'
          },
          {
            id: 'm2_q1_c',
            text: 'The total number of IT servers in the network',
            isCorrect: false,
            clauseRef: 'Clause 5.2.1',
            explanation: 'Server count is an asset inventory metric, not the fundamental PIMS role.'
          },
          {
            id: 'm2_q1_d',
            text: 'The annual profit margin of the organization',
            isCorrect: false,
            clauseRef: 'Clause 5.2.1',
            explanation: 'Financial metrics are irrelevant to PIMS scope.'
          }
        ]
      },
      {
        id: 'm2_q2',
        question: 'How does a PIMS Privacy Risk Assessment under Clause 5.4 differ fundamentally from a standard ISMS risk assessment?',
        clauseRef: 'Clause 5.4.1',
        difficulty: 'hard',
        options: [
          {
            id: 'm2_q2_a',
            text: 'PIMS risk assessments only evaluate risks to physical paper files.',
            isCorrect: false,
            clauseRef: 'Clause 5.4',
            explanation: 'PIMS covers electronic and paper PII alike.'
          },
          {
            id: 'm2_q2_b',
            text: 'PIMS risk assessment must evaluate potential impacts and harms to PII Principals resulting from PII processing, in addition to organizational risks.',
            isCorrect: true,
            clauseRef: 'Clause 5.4.1',
            explanation: 'Correct! The focus shifts to protecting individual PII principals from harm.'
          },
          {
            id: 'm2_q2_c',
            text: 'ISMS risk assessments are voluntary, whereas PIMS risk assessments are required daily.',
            isCorrect: false,
            clauseRef: 'Clause 5.4',
            explanation: 'Both ISO 27001 and ISO 27701 risk assessments are mandatory at planned intervals.'
          },
          {
            id: 'm2_q2_d',
            text: 'There is no difference between ISMS and PIMS risk assessments.',
            isCorrect: false,
            clauseRef: 'Clause 5.4',
            explanation: 'Incorrect. PIMS explicitly introduces privacy impact on individuals.'
          }
        ]
      }
    ]
  },
  {
    id: 3,
    slug: 'clause6-pims-guidance-iso27002',
    title: 'Module 3: Clause 6 - PIMS Guidance (ISO 27002 Control Extensions)',
    subtitle: 'Enhancing Operational Security Controls for Privacy Protection',
    estimatedMinutes: 12,
    clauseNumber: 'Clause 6 (ISO 27002 Extensions)',
    color: 'from-emerald-400 to-teal-500',
    icon: 'Shield',
    badgeText: 'OPERATIONAL CONTROLS',
    comicPanels: [
      {
        id: 'm3_p1',
        title: 'Episode 3: Hardening the Controls Grid!',
        subtitle: 'DevOps & Server Room - 02:15 PM',
        bgGradient: 'from-emerald-100 to-teal-200',
        soundBadge: 'ZAP!',
        dialogues: [
          {
            characterId: 'dev_derek',
            text: 'We have standard password policies and firewalls from ISO 27002. Isn’t that enough for ISO 27701 Clause 6?',
            mood: 'concerned'
          },
          {
            characterId: 'captain_privacy',
            text: 'Not so fast, Derek! Clause 6 extends ISO 27002 controls specifically for PII! For example, under Asset Management (A.8), you must maintain an Inventory of PII including its precise location, media type, and data transfers!',
            mood: 'confident',
            soundEffect: 'SYSTEM SCAN!'
          },
          {
            characterId: 'auditor_vance',
            text: 'And under Cryptography (A.10), encrypting general files is good, but encrypting PII in transit over public networks AND at rest in databases is MANDATORY guidance unless documented as unnecessary!',
            mood: 'explanatory'
          },
          {
            characterId: 'dpo_diana',
            text: 'Don’t forget System Acquisition (A.14)—never test production software using REAL unmasked PII! Production PII in test environments is a classic non-conformity!',
            mood: 'victorious',
            soundEffect: 'ALERT PING!'
          }
        ],
        decisionPrompt: {
          question: 'Dev Derek needs real data to test a new database migration. He copies the live customer database (with real names, SSNs, credit cards) into a staging server accessible by junior offshore developers. What ISO 27701 Clause 6 violation has occurred?',
          options: [
            {
              id: 'm3_opt1',
              text: 'This is fine as long as developers signed standard NDAs.',
              clauseRef: 'Clause 6.11.2 (ISO 27002 14.3.1)',
              isCorrect: false,
              feedback: 'Incorrect! Clause 6 guidelines explicitly prohibit using live operational PII for test purposes without masking, anonymization, or explicit risk treatment and authorization.',
              impactPoints: -20
            },
            {
              id: 'm3_opt2',
              text: 'Major non-conformity under Clause 6 guidance for ISO 27002 Control 14.3.1 (Protection of test data). Live PII must be anonymized or synthetic data must be used for testing!',
              clauseRef: 'Clause 6.11.2 (ISO 27002 14.3.1)',
              isCorrect: true,
              feedback: 'Perfect! Using raw PII in non-production environments exposes high privacy risk.',
              impactPoints: 25
            }
          ]
        }
      }
    ],
    subTopics: [
      {
        id: 'm3_st1',
        title: '1. Human Resources Security & Awareness (Clause 6.4 / ISO 27002 Control 7)',
        clauseNumber: 'Clause 6.4',
        summary: 'Training employees on privacy obligations and handling PII securely.',
        deepDive: [
          'Pre-employment Screening: Verify qualifications and conduct background checks proportional to the sensitivity of PII employees will access.',
          'Terms of Employment: Explicit contractual duty of confidentiality regarding PII that persists even after employment termination.',
          'Privacy Awareness & Training: Employees must receive role-specific training on PII handling, recognizing phishing attempts targeting PII, reporting privacy incidents, and responding to DSAR queries.'
        ],
        keyTakeaways: [
          'General cybersecurity training is insufficient; training must explicitly cover PII handling and privacy incident response.',
          'Confidentiality agreements must explicitly reference PII protection obligations.'
        ],
        realWorldExample: {
          title: 'The Customer Support Data Export Leak',
          company: 'FinBank Direct',
          scenario: 'A support representative exported 5,000 customer transaction histories to an unencrypted CSV because they were unaware of PIMS policy restrictions.',
          isoSolution: 'FinBank updated its Clause 6.4 mandatory training module, instituted DLP (Data Loss Prevention) software blocking CSV exports of PII, and added mandatory quarterly privacy refreshers.'
        }
      },
      {
        id: 'm3_st2',
        title: '2. Asset Management & Inventory of PII (Clause 6.5 / ISO 27002 Control 8)',
        clauseNumber: 'Clause 6.5',
        summary: 'Mapping, classifying, and managing media containing PII.',
        deepDive: [
          'Inventory of PII: Maintain a documented inventory detailing what categories of PII are collected, where PII is stored (cloud, databases, local drives), who has access, and how data flows.',
          'PII Classification: Classify PII according to sensitivity (e.g., General PII vs. Special Category / Sensitive PII like health, biometrics, financial).',
          'Media Disposal & Reuse: Secure destruction of physical media (shredding) and cryptographic wiping of digital storage containing PII.'
        ],
        keyTakeaways: [
          'You cannot protect PII if you do not know where all instances of PII reside!',
          'Disposal procedures must produce verifiable certificates of destruction.'
        ],
        realWorldExample: {
          title: 'Decommissioned Server Sold on Secondary Market',
          company: 'HealthPlus Clinic',
          scenario: 'HealthPlus resold old database hard drives without cryptographic wiping, leaking 12,000 patient records.',
          isoSolution: 'Implemented Clause 6.5 media sanitization policies compliant with NIST SP 800-88 and mandated third-party destruction logs for all retired hardware.'
        }
      },
      {
        id: 'm3_st3',
        title: '3. Cryptography & Access Control (Clause 6.6 & 6.7 / ISO 27002 Controls 9 & 10)',
        clauseNumber: 'Clause 6.6 & 6.7',
        summary: 'Enforcing encryption and Least Privilege access for PII.',
        deepDive: [
          'Access Control (Control 9): Role-Based Access Control (RBAC) enforcing Least Privilege. User access reviews conducted at least bi-annually. Immediate revocation of access upon staff termination.',
          'Cryptography (Control 10): Policy on use of cryptographic controls for PII in transit (TLS 1.3, HTTPS) and at rest (AES-256 database/disk encryption). Key management protocols protecting decryption keys separately from PII data.'
        ],
        keyTakeaways: [
          'Decryption keys must never be stored on the same server or environment as the encrypted PII.',
          'Unrestricted database access for all IT staff is a critical finding.'
        ],
        realWorldExample: {
          title: 'Unrestricted DB Admin Access',
          company: 'E-Shop Global',
          scenario: 'All 20 software developers had full read access to the production MySQL database storing user passwords and home addresses.',
          isoSolution: 'E-Shop restricted DB access to automated application service accounts, introduced dynamic data masking for staging DBs, and enforced Multi-Factor Authentication (MFA) with Privileged Access Management (PAM).'
        }
      }
    ],
    questions: [
      {
        id: 'm3_q1',
        question: 'Under ISO 27701 Clause 6 guidance for Asset Management (ISO 27002 Control 8), what critical artifact must an organization maintain to understand its PII landscape?',
        clauseRef: 'Clause 6.5.1',
        difficulty: 'medium',
        options: [
          {
            id: 'm3_q1_a',
            text: 'A list of all corporate laptops and serial numbers only',
            isCorrect: false,
            clauseRef: 'Clause 6.5',
            explanation: 'Hardware inventory alone does not detail PII categories or storage locations.'
          },
          {
            id: 'm3_q1_b',
            text: 'An Inventory of PII detailing PII categories, storage locations, access permissions, and data flows',
            isCorrect: true,
            clauseRef: 'Clause 6.5.1',
            explanation: 'Correct! Maintaining an accurate PII inventory is essential for PIMS control application.'
          },
          {
            id: 'm3_q1_c',
            text: 'An annual marketing forecast report',
            isCorrect: false,
            clauseRef: 'Clause 6.5',
            explanation: 'Irrelevant to privacy asset management.'
          },
          {
            id: 'm3_q1_d',
            text: 'A record of employee vacation schedules',
            isCorrect: false,
            clauseRef: 'Clause 6.5',
            explanation: 'Irrelevant to asset management guidance.'
          }
        ]
      }
    ]
  },
  {
    id: 4,
    slug: 'clause7-guidance-pii-controllers',
    title: 'Module 4: Clause 7 - Guidance for PII Controllers (Annex A Controls)',
    subtitle: 'Mastering Consent, PII Principal Rights, Privacy by Design & Data Sharing',
    estimatedMinutes: 15,
    clauseNumber: 'Clause 7 & Annex A',
    color: 'from-purple-500 to-indigo-600',
    icon: 'UserCheck',
    badgeText: 'CONTROLLER OBLIGATIONS',
    comicPanels: [
      {
        id: 'm4_p1',
        title: 'Episode 4: The Rights of the PII Principal!',
        subtitle: 'Consumer Rights Office - 10:00 AM',
        bgGradient: 'from-purple-100 to-indigo-200',
        soundBadge: 'SUPER POWER!',
        dialogues: [
          {
            characterId: 'dpo_diana',
            text: 'Welcome to Clause 7! This is the heartbeat of ISO 27701 for PII Controllers. Clause 7 is mapped directly to Annex A controls!',
            mood: 'confident'
          },
          {
            characterId: 'captain_privacy',
            text: 'Clause 7 contains 4 major control clusters: 7.2 (Conditions for Collection & Processing), 7.3 (Obligations to PII Principals), 7.4 (Privacy by Design & Default), and 7.5 (PII Sharing, Transfer & Disclosure)!',
            mood: 'explanatory',
            soundEffect: 'POWER SHIELD!'
          },
          {
            characterId: 'shadow_leak',
            text: 'Bah! I love pre-checked consent boxes and hiding privacy notices behind 50 pages of legalese so consumers can never exercise their Right to Erasure!',
            mood: 'suspicious'
          },
          {
            characterId: 'dpo_diana',
            text: 'Not on our watch! Under Clause 7.2.2, consent MUST be freely given, specific, informed, and unambiguous. And under Clause 7.3.5, Controllers MUST provide mechanisms for PII Principals to erase or modify their data easily!',
            mood: 'victorious',
            soundEffect: 'BANISH!'
          }
        ],
        decisionPrompt: {
          question: 'A mobile app automatically ticks a box saying "I agree to let third-party advertisers sell my location data" during account signup. Under Clause 7.2.2, is this valid consent?',
          options: [
            {
              id: 'm4_opt1',
              text: 'Yes, pre-ticked boxes are standard UX design for user onboarding.',
              clauseRef: 'Clause 7.2.2',
              isCorrect: false,
              feedback: 'Incorrect! Pre-ticked boxes do NOT constitute valid consent under ISO 27701 or major privacy laws. Consent must require an affirmative opt-in action.',
              impactPoints: -20
            },
            {
              id: 'm4_opt2',
              text: 'No! Pre-ticked options do not constitute explicit, affirmative consent. Consent must be opt-in, clear, unbundled, and easily withdrawable.',
              clauseRef: 'Clause 7.2.2',
              isCorrect: true,
              feedback: 'Spot on! Clause 7.2.2 mandates clear, opt-in consent mechanisms.',
              impactPoints: 25
            }
          ]
        }
      }
    ],
    subTopics: [
      {
        id: 'm4_st1',
        title: '1. Conditions for Collection & Processing (Clause 7.2)',
        clauseNumber: 'Clause 7.2 (Annex A.1)',
        summary: 'Lawful basis, consent management, purpose limitation, and privacy notices.',
        deepDive: [
          'Identify Lawful Basis (7.2.1): Must determine and document the legal basis for processing PII prior to collection (Consent, Contractual necessity, Legal obligation, Vital interest, Public task, Legitimate interest).',
          'Obtain Consent (7.2.2): When consent is the basis, mechanisms must capture verifiable, opt-in consent. PII Principals must be able to withdraw consent as easily as giving it.',
          'Privacy Impact Assessment (7.2.3): Assess privacy impact before introducing new processing streams.',
          'Notice to PII Principals (7.2.5): Provide clear, concise, accessible privacy notices explaining exact processing purposes, retention periods, third-party disclosures, and contact details of DPO.'
        ],
        keyTakeaways: [
          'No processing without a pre-documented lawful basis.',
          'Privacy notices must be provided at or before the moment PII is collected.'
        ],
        realWorldExample: {
          title: 'The Hidden Location Tracking App',
          company: 'NaviGo Mobile App',
          scenario: 'NaviGo collected user background location to send targeted retail ads without informing users in its privacy notice.',
          isoSolution: 'NaviGo updated its privacy notice, implemented explicit granular permissions in the app UI, and gave users a one-tap toggle to disable ad location tracking.'
        }
      },
      {
        id: 'm4_st2',
        title: '2. Obligations to PII Principals & DSAR Management (Clause 7.3)',
        clauseNumber: 'Clause 7.3 (Annex A.2)',
        summary: 'Enabling PII Principal rights: Access, Rectification, Erasure, Objection, Portability.',
        deepDive: [
          'Determining PII Principal Rights (7.3.1): Document procedures for handling DSARs (Data Subject Access Requests).',
          'Providing Information & Access (7.3.2): Provide PII Principals with copy of their PII without undue delay (typically within 30 days).',
          'Rectification and Erasure (7.3.4 & 7.3.5): Rectify inaccurate PII immediately. Erase PII when consent is withdrawn, retention expires, or processing is unlawful.',
          'Objection & Automated Decision Making (7.3.7): Provide mechanism to object to direct marketing or automated profiling.'
        ],
        keyTakeaways: [
          'Controllers must authenticate the identity of the requesting PII Principal before releasing PII copies.',
          'Automated workflows help prevent DSAR deadline breaches.'
        ],
        realWorldExample: {
          title: 'E-Commerce "Right to be Forgotten" Execution',
          company: 'ShopVerse Global',
          scenario: 'A former customer submitted a Right to Erasure request. ShopVerse deleted their account from the web database but left their records in 15 unencrypted cloud backup snapshots.',
          isoSolution: 'ShopVerse established automated tombstone logs so that when old backup snapshots are restored, erased PII is automatically filtered and scrubbed (Clause 7.3.5).'
        }
      },
      {
        id: 'm4_st3',
        title: '3. Privacy by Design, Retention & Disposal (Clause 7.4)',
        clauseNumber: 'Clause 7.4 (Annex A.3)',
        summary: 'Data minimization, purpose limitation, retention limits, and disposal schedules.',
        deepDive: [
          'Limit Collection (7.4.1): Collect only the MINIMUM necessary PII required for the specified purpose.',
          'Limit Processing (7.4.2): Do not process PII for purposes secondary to what was originally communicated without obtaining fresh consent.',
          'Retention Schedule & Disposal (7.4.5 & 7.4.6): Define maximum retention periods for each PII category. Automatically erase or anonymize PII when retention period expires.'
        ],
        keyTakeaways: [
          'Collecting extra data "just in case we need it later" violates Data Minimization (7.4.1).',
          'Automated retention purge scripts ensure compliance with disposal policies.'
        ],
        realWorldExample: {
          title: 'Keeping Job Applicant Resumes Forever',
          company: 'TechRecruit Inc.',
          scenario: 'TechRecruit stored 50,000 candidate resumes for 10 years without candidate knowledge or policy authorization.',
          isoSolution: 'Set retention policy to 12 months post-hiring cycle, implemented auto-deletion scripts, and requested opt-in consent for candidate pool retention.'
        }
      },
      {
        id: 'm4_st4',
        title: '4. PII Sharing, Transfer & Disclosure (Clause 7.5)',
        clauseNumber: 'Clause 7.5 (Annex A.4)',
        summary: 'Cross-border data transfers, sub-contractor DPAs, and regulatory disclosures.',
        deepDive: [
          'Cross-Border Transfers (7.5.1): Identify jurisdictions involved in PII transfers. Ensure lawful transfer mechanisms (Adequacy decisions, Standard Contractual Clauses (SCCs), Binding Corporate Rules (BCRs)).',
          'Data Processing Agreements (7.5.2): Contracts with third-party processors must bind them legally to PIMS controls.',
          'Record of PII Disclosure (7.5.4): Maintain a log of all disclosures of PII to third parties, including government/law enforcement requests.'
        ],
        keyTakeaways: [
          'Never transfer PII across international borders without verifying legal transfer safeguards.',
          'Law enforcement disclosures must follow documented legal review procedures.'
        ],
        realWorldExample: {
          title: 'EU-to-US Cloud Backup Transfer Failure',
          company: 'EuroBank Online',
          scenario: 'EuroBank backed up European customer financial records to an unencrypted US cloud region without Standard Contractual Clauses (SCCs).',
          isoSolution: 'Signed SCCs with cloud vendor, enabled client-side encryption before transfer, and updated data flow documentation (Clause 7.5.1).'
        }
      }
    ],
    questions: [
      {
        id: 'm4_q1',
        question: 'Under ISO 27701 Clause 7.4.1 (Data Minimization / Limit Collection), an organization building an online newsletter signup form asks for user Name, Email, Phone Number, Home Address, and Date of Birth. Only Email is needed to send the newsletter. Is this compliant?',
        clauseRef: 'Clause 7.4.1',
        difficulty: 'easy',
        options: [
          {
            id: 'm4_q1_a',
            text: 'Yes, because asking for more data helps build a richer customer profile.',
            isCorrect: false,
            clauseRef: 'Clause 7.4.1',
            explanation: 'Violates data minimization principles.'
          },
          {
            id: 'm4_q1_b',
            text: 'No! Clause 7.4.1 requires that PII collection is limited to the minimum necessary for the specified purpose (Email only).',
            isCorrect: true,
            clauseRef: 'Clause 7.4.1',
            explanation: 'Correct! Data minimization mandates collecting strictly what is required.'
          },
          {
            id: 'm4_q1_c',
            text: 'Yes, provided the form includes a blue submit button.',
            isCorrect: false,
            clauseRef: 'Clause 7.4.1',
            explanation: 'Button color is irrelevant to data minimization.'
          },
          {
            id: 'm4_q1_d',
            text: 'It is compliant if the user fills in the form voluntarily without reading.',
            isCorrect: false,
            clauseRef: 'Clause 7.4.1',
            explanation: 'User compliance does not excuse excessive collection by the controller.'
          }
        ]
      },
      {
        id: 'm4_q2',
        question: 'When a PII Principal exercises their Right to Erasure under Clause 7.3.5, what must the Controller ensure regarding third-party processors who also hold that PII?',
        clauseRef: 'Clause 7.3.5',
        difficulty: 'hard',
        options: [
          {
            id: 'm4_q2_a',
            text: 'Nothing, third-party processors manage their own data independently.',
            isCorrect: false,
            clauseRef: 'Clause 7.3.5',
            explanation: 'The Controller is responsible for notifying its processors.'
          },
          {
            id: 'm4_q2_b',
            text: 'The Controller must notify all PII Processors and sub-processors holding that PII to erase the data from their systems as well.',
            isCorrect: true,
            clauseRef: 'Clause 7.3.5',
            explanation: 'Correct! Downstream erasure notifications are mandatory under Clause 7.3.5 & 8.2.'
          },
          {
            id: 'm4_q2_c',
            text: 'The Controller only needs to send an email to the PII Principal saying it was done.',
            isCorrect: false,
            clauseRef: 'Clause 7.3.5',
            explanation: 'Falsely claiming erasure without notifying processors is a serious non-conformity.'
          },
          {
            id: 'm4_q2_d',
            text: 'Erasure requests only apply to paper records, not cloud databases.',
            isCorrect: false,
            clauseRef: 'Clause 7.3.5',
            explanation: 'Erasure applies to all electronic and physical storage media.'
          }
        ]
      }
    ]
  },
  {
    id: 5,
    slug: 'clause8-guidance-pii-processors',
    title: 'Module 5: Clause 8 - Guidance for PII Processors (Annex B Controls)',
    subtitle: 'Contractual Compliance, Sub-Processor Vetting, & Breach Notification Timelines',
    estimatedMinutes: 12,
    clauseNumber: 'Clause 8 & Annex B',
    color: 'from-rose-500 to-pink-600',
    icon: 'Server',
    badgeText: 'PROCESSOR OBLIGATIONS',
    comicPanels: [
      {
        id: 'm5_p1',
        title: 'Episode 5: The Sub-Processor Trap!',
        subtitle: 'SaaS Cloud Operations - 04:30 PM',
        bgGradient: 'from-rose-100 to-pink-200',
        soundBadge: 'ALERT!',
        dialogues: [
          {
            characterId: 'processor_pete',
            text: 'We run CloudByte SaaS. Our customer (a hospital) is the PII Controller, and we are the PII Processor. We decided to switch our database hosting to a cheap overseas sub-processor over the weekend!',
            mood: 'concerned'
          },
          {
            characterId: 'auditor_vance',
            text: 'STOP RIGHT THERE! Under ISO 27701 Clause 8.4 (Annex B.3), a PII Processor CANNOT engage a new sub-processor without notifying the PII Controller in advance and obtaining authorization!',
            mood: 'explanatory',
            soundEffect: 'GAVEL STRIKE!'
          },
          {
            characterId: 'captain_privacy',
            text: 'And under Clause 8.5 (Annex B.4), if a privacy incident or security breach occurs in your cloud platform, you MUST notify your PII Controller WITHOUT UNDUE DELAY so they can fulfill their regulatory 72-hour reporting obligations!',
            mood: 'victorious',
            soundEffect: 'SIREN BLARING!'
          }
        ],
        decisionPrompt: {
          question: 'Processor Pete’s engineering team discovers an unauthenticated API endpoint leaking 10,000 hospital patient records. Pete wants to wait 3 weeks to fix the bug silently before telling the hospital Controller. Is this allowed under Clause 8.5.2?',
          options: [
            {
              id: 'm5_opt1',
              text: 'Yes, processors should fix bugs before notifying controllers so controllers do not panic.',
              clauseRef: 'Clause 8.5.2',
              isCorrect: false,
              feedback: 'Incorrect! Clause 8.5.2 mandates notifying the Controller without undue delay upon confirming a breach, providing necessary incident details so the Controller can notify authorities within statutory deadlines (e.g. 72h under GDPR).',
              impactPoints: -25
            },
            {
              id: 'm5_opt2',
              text: 'NO! Major Violation! Clause 8.5.2 mandates that the PII Processor MUST notify the Controller without undue delay, providing incident details, affected data categories, and mitigation steps immediately.',
              clauseRef: 'Clause 8.5.2',
              isCorrect: true,
              feedback: 'Excellently answered! Delayed breach reporting by processors is a top regulatory fine trigger.',
              impactPoints: 30
            }
          ]
        }
      }
    ],
    subTopics: [
      {
        id: 'm5_st1',
        title: '1. Conditions for Processing & Customer Instructions (Clause 8.2)',
        clauseNumber: 'Clause 8.2 (Annex B.1)',
        summary: 'Processing strictly in accordance with documented Controller instructions.',
        deepDive: [
          'Documented Instructions (8.2.1): Process PII ONLY on documented instructions from the PII Controller (usually formal Data Processing Agreements - DPAs).',
          'Infringement Notification (8.2.1 Note): If a Controller instruction violates privacy laws, the Processor MUST immediately inform the Controller!',
          'Return or Disposal (8.2.6): At the end of the service contract, securely return or delete all PII as directed by the Controller, and provide written certification of destruction.'
        ],
        keyTakeaways: [
          'Processors must never use Controller PII for their own secondary commercial purposes (e.g., training internal AI models or reselling leads).',
          'End-of-contract data return and purge procedures must be formally executed.'
        ],
        realWorldExample: {
          title: 'The AI Training Data Misuse Scandal',
          company: 'AnalyticsCloud Inc.',
          scenario: 'AnalyticsCloud fed customer CRM database tables into its proprietary LLM model without customer controller permission.',
          isoSolution: 'AnalyticsCloud was hit with a major ISO 27701 Clause 8.2 non-conformity, deleted the trained weights, and issued a compliance guarantee to all clients.'
        }
      },
      {
        id: 'm5_st2',
        title: '2. Sub-Processor Engagement & Vetting (Clause 8.4)',
        clauseNumber: 'Clause 8.4 (Annex B.3)',
        summary: 'Back-to-back contractual terms, advance notification, and objection rights.',
        deepDive: [
          'Prior Authorization (8.4.1): Processor must obtain written authorization (general or specific) from Controller before engaging sub-processors.',
          'Notice of Sub-processor Changes (8.4.2): Notify Controller of planned changes to sub-processors in advance, giving Controller opportunity to object.',
          'Back-to-Back Contracts (8.4.3): Impose the SAME privacy and security obligations on the sub-processor as established between Controller and Processor.'
        ],
        keyTakeaways: [
          'Sub-processor vendor risk management requires regular audits and ISO 27701 / SOC 2 certification reviews.',
          'If a sub-processor fails security controls, the primary Processor remains fully liable to the Controller.'
        ],
        realWorldExample: {
          title: 'Unvetted Offshore Support Vendor',
          company: 'SaaS CRM Pro',
          scenario: 'SaaS CRM Pro outsourced overnight tier-3 tech support to an offshore team without notifying client Controllers.',
          isoSolution: 'Updated sub-processor list, sent formal 30-day change notification to all Controllers, signed DPAs with SCCs, and conducted privacy audit on offshore team.'
        }
      },
      {
        id: 'm5_st3',
        title: '3. Security of Processing & Breach Notification (Clause 8.5)',
        clauseNumber: 'Clause 8.5 (Annex B.4)',
        summary: 'Technical measures, breach logging, and instant Controller incident escalation.',
        deepDive: [
          'Technical & Organizational Security (8.5.1): Implement security measures (encryption, access logs, network isolation) agreed upon in the DPA.',
          'Notification of PII Breach (8.5.2): Notify the Controller without undue delay after becoming aware of a confirmed or reasonably suspected PII security incident.',
          'Incident Documentation (8.5.3): Maintain a detailed incident log recording facts, impact, affected record counts, root cause, and remediation steps.'
        ],
        keyTakeaways: [
          'Processors must support Controllers during regulatory investigations and DPIAs.',
          'Breach notification triggers must be rehearsed during periodic incident simulation drills.'
        ],
        realWorldExample: {
          title: 'The 4-Hour Breach Escalation Sprint',
          company: 'DataVault Hosting',
          scenario: 'DataVault detected unauthorized access to a storage bucket containing hospital backup files.',
          isoSolution: 'Within 4 hours of detection, DataVault notified the hospital DPO, provided log timestamps, vector details, and remediation steps, allowing the hospital to meet its 72-hour supervisory notice deadline smoothly.'
        }
      }
    ],
    questions: [
      {
        id: 'm5_q1',
        question: 'Under ISO 27701 Clause 8.2.1, what is the primary obligation of a PII Processor regarding how it processes PII?',
        clauseRef: 'Clause 8.2.1',
        difficulty: 'medium',
        options: [
          {
            id: 'm5_q1_a',
            text: 'The Processor can process PII for any purpose that increases company revenue.',
            isCorrect: false,
            clauseRef: 'Clause 8.2.1',
            explanation: 'Processors cannot invent secondary purposes.'
          },
          {
            id: 'm5_q1_b',
            text: 'The Processor must process PII only on documented instructions from the PII Controller.',
            isCorrect: true,
            clauseRef: 'Clause 8.2.1',
            explanation: 'Correct! Processors are strictly bound to Controller instructions.'
          },
          {
            id: 'm5_q1_c',
            text: 'The Processor should process PII according to its own internal preferences.',
            isCorrect: false,
            clauseRef: 'Clause 8.2.1',
            explanation: 'Processor internal preferences do not supersede Controller instructions.'
          },
          {
            id: 'm5_q1_d',
            text: 'The Processor must transfer all PII to public servers after 30 days.',
            isCorrect: false,
            clauseRef: 'Clause 8.2.1',
            explanation: 'Unlawful and dangerous.'
          }
        ]
      }
    ]
  }
];
