export interface KnowledgeCheckQuestion {
  id: string;
  question: string;
  termKey: string;
  clauseRef: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface SlideKnowledgeCheck {
  slideId: string;
  slideTitle: string;
  questions: KnowledgeCheckQuestion[];
}

export const KNOWLEDGE_CHECKS_BY_MODULE: Record<number, Record<number, SlideKnowledgeCheck>> = {
  // MODULE 1: PIMS FUNDAMENTALS
  1: {
    0: {
      slideId: 'm1_s0',
      slideTitle: 'Episode 1: The Crisis & PIMS Origins',
      questions: [
        {
          id: 'm1_kc_1',
          question: 'What does "PIMS" stand for in ISO/IEC 27701:2019?',
          termKey: 'PIMS',
          clauseRef: 'ISO 27701 Clause 1 Scope',
          options: [
            {
              id: 'a',
              text: 'Privacy Information Management System',
              isCorrect: true,
              explanation: 'PIMS extends an ISO/IEC 27001 Information Security Management System (ISMS) specifically to manage privacy and PII protection.'
            },
            {
              id: 'b',
              text: 'Public Internet Monitoring Standard',
              isCorrect: false,
              explanation: 'Incorrect! ISO 27701 is an international privacy management standard, not a public internet monitor.'
            },
            {
              id: 'c',
              text: 'Personal Identification Method System',
              isCorrect: false,
              explanation: 'Incorrect! PIMS stands for Privacy Information Management System.'
            },
            {
              id: 'd',
              text: 'Private Internal Metadata Server',
              isCorrect: false,
              explanation: 'Incorrect! PIMS is an organizational framework, not a server product.'
            }
          ]
        },
        {
          id: 'm1_kc_2',
          question: 'Can an organization achieve ISO/IEC 27701 certification without having ISO/IEC 27001?',
          termKey: 'ISO 27001 Extension',
          clauseRef: 'ISO 27701 Clause 1 Scope',
          options: [
            {
              id: 'a',
              text: 'Yes, ISO 27701 operates completely independently.',
              isCorrect: false,
              explanation: 'Incorrect! ISO 27701 is strictly an extension to ISO 27001. ISO 27001 certification is mandatory.'
            },
            {
              id: 'b',
              text: 'No, ISO 27701 is an extension standard and requires ISO/IEC 27001 ISMS certification as a precondition.',
              isCorrect: true,
              explanation: 'Spot on! You cannot certify against ISO 27701 without an underlying ISO 27001 ISMS in scope.'
            },
            {
              id: 'c',
              text: 'Only if the company operates strictly in the EU.',
              isCorrect: false,
              explanation: 'Incorrect! The requirement applies universally regardless of geographical location.'
            }
          ]
        }
      ]
    },
    1: {
      slideId: 'm1_s1',
      slideTitle: 'Episode 2: The Privacy Triad (Controller, Processor, Principal)',
      questions: [
        {
          id: 'm1_kc_3',
          question: 'In PIMS terminology, who is the "PII Principal"?',
          termKey: 'PII Principal',
          clauseRef: 'ISO 27701 Clause 3 Terms & Definitions',
          options: [
            {
              id: 'a',
              text: 'The natural person (individual) to whom the Personally Identifiable Information relates.',
              isCorrect: true,
              explanation: 'Correct! The PII Principal (or Data Subject) is the human individual whose data is processed.'
            },
            {
              id: 'b',
              text: 'The CEO of the company collecting data.',
              isCorrect: false,
              explanation: 'Incorrect! The PII Principal is the individual data subject.'
            },
            {
              id: 'c',
              text: 'The cloud hosting vendor storing the database.',
              isCorrect: false,
              explanation: 'Incorrect! That vendor is typically a PII Processor.'
            }
          ]
        },
        {
          id: 'm1_kc_4',
          question: 'What defines a "PII Controller"?',
          termKey: 'Data Controller',
          clauseRef: 'ISO 27701 Clause 3 Terms & Definitions',
          options: [
            {
              id: 'a',
              text: 'The privacy stakeholder that determines the purposes and means of processing PII.',
              isCorrect: true,
              explanation: 'Correct! The Controller decides WHY and HOW personal data is processed.'
            },
            {
              id: 'b',
              text: 'An external vendor that executes data processing solely under contract instructions.',
              isCorrect: false,
              explanation: 'Incorrect! That describes a PII Processor.'
            },
            {
              id: 'c',
              text: 'The firewall hardware protecting the office network.',
              isCorrect: false,
              explanation: 'Incorrect! Controller refers to the organizational decision-making entity.'
            }
          ]
        }
      ]
    }
  },

  // MODULE 2: CLAUSE 5 PIMS REQUIREMENTS
  2: {
    0: {
      slideId: 'm2_s0',
      slideTitle: 'Context & Scope of the PIMS',
      questions: [
        {
          id: 'm2_kc_1',
          question: 'Under ISO 27701 Clause 5.2, how does PIMS scoping differ from standard ISMS scoping?',
          termKey: 'PIMS Scope',
          clauseRef: 'ISO 27701 Clause 5.2 Scope',
          options: [
            {
              id: 'a',
              text: 'PIMS scope must explicitly state whether the organization acts as a PII Controller, PII Processor, or both, and identify PII processing activities.',
              isCorrect: true,
              explanation: 'Correct! Defining role (Controller/Processor) and specific PII processing boundaries is essential for Annex A/B applicability.'
            },
            {
              id: 'b',
              text: 'PIMS scope only applies to paper documents stored in physical cabinets.',
              isCorrect: false,
              explanation: 'Incorrect! PIMS covers all electronic and physical PII processing.'
            },
            {
              id: 'c',
              text: 'PIMS scope ignores organizational boundaries.',
              isCorrect: false,
              explanation: 'Incorrect! PIMS explicitly aligns with organizational boundaries and jurisdiction.'
            }
          ]
        }
      ]
    },
    1: {
      slideId: 'm2_s1',
      slideTitle: 'Privacy Risk Assessment & Impact to Principals',
      questions: [
        {
          id: 'm2_kc_2',
          question: 'What is a fundamental difference in ISO 27701 Risk Assessments compared to ISO 27001?',
          termKey: 'Privacy Risk Assessment',
          clauseRef: 'ISO 27701 Clause 5.4 Risk Assessment',
          options: [
            {
              id: 'a',
              text: 'ISO 27701 requires assessing risks to PII Principals (consequences for individuals), not just risks to the organization.',
              isCorrect: true,
              explanation: 'Spot on! Privacy risk assessments focus on harm to individuals (identity theft, discrimination, financial loss).'
            },
            {
              id: 'b',
              text: 'ISO 27701 forbids performing risk assessments.',
              isCorrect: false,
              explanation: 'Incorrect! Risk assessment is mandatory under Clause 5.4.'
            },
            {
              id: 'c',
              text: 'ISO 27701 risk assessments only measure financial stock prices.',
              isCorrect: false,
              explanation: 'Incorrect! The primary dimension is impact on PII Principals.'
            }
          ]
        }
      ]
    }
  },

  // MODULE 3: CLAUSE 6 CONTROL GUIDANCE
  3: {
    0: {
      slideId: 'm3_s0',
      slideTitle: 'PII Asset Management & Data Minimization',
      questions: [
        {
          id: 'm3_kc_1',
          question: 'What does the PIMS terminology principle of "Data Minimization" mandate?',
          termKey: 'Data Minimization',
          clauseRef: 'ISO 27701 Clause 6.3 & Clause 7.2',
          options: [
            {
              id: 'a',
              text: 'Collecting and processing ONLY the minimum PII necessary for the explicitly stated, legitimate purpose.',
              isCorrect: true,
              explanation: 'Correct! Never collect "just in case" data if it is not strictly required for the specified business purpose.'
            },
            {
              id: 'b',
              text: 'Storing all customer data permanently in unencrypted cloud buckets.',
              isCorrect: false,
              explanation: 'Incorrect! That violates data minimization and security controls.'
            },
            {
              id: 'c',
              text: 'Compressing files into .ZIP format before emailing.',
              isCorrect: false,
              explanation: 'Incorrect! Data minimization refers to limiting the scope and volume of PII collected.'
            }
          ]
        }
      ]
    },
    1: {
      slideId: 'm3_s1',
      slideTitle: 'Access Control & Media Sanitization',
      questions: [
        {
          id: 'm3_kc_2',
          question: 'What safeguard does Clause 6.8 require before disposing of storage media that once held PII?',
          termKey: 'Media Disposal',
          clauseRef: 'ISO 27701 Clause 6.8 Equipment Sanitization',
          options: [
            {
              id: 'a',
              text: 'Secure sanitization, degaussing, or cryptographic erasure ensuring PII is rendered permanently unrecoverable.',
              isCorrect: true,
              explanation: 'Correct! Physical or cryptographic sanitization prevents unauthorized data recovery.'
            },
            {
              id: 'b',
              text: 'Simply moving files to the desktop Trash bin.',
              isCorrect: false,
              explanation: 'Incorrect! Deleting shortcuts leaves data raw on disk blocks.'
            },
            {
              id: 'c',
              text: 'Selling hardware on eBay without wiping.',
              isCorrect: false,
              explanation: 'Incorrect! That is a major security breach.'
            }
          ]
        }
      ]
    }
  },

  // MODULE 4: CLAUSE 7 CONTROLLER CONTROLS (ANNEX A)
  4: {
    0: {
      slideId: 'm4_s0',
      slideTitle: 'Lawful Basis & Consent Controls',
      questions: [
        {
          id: 'm4_kc_1',
          question: 'What is required under Annex A (Clause 7.2) regarding PII Principal Consent?',
          termKey: 'Consent',
          clauseRef: 'ISO 27701 Clause 7.2.1 Consent',
          options: [
            {
              id: 'a',
              text: 'Consent must be freely given, explicit, informed, and easily withdrawable by the PII Principal at any time.',
              isCorrect: true,
              explanation: 'Correct! Pre-ticked boxes or hidden terms do NOT qualify as valid consent under ISO 27701.'
            },
            {
              id: 'b',
              text: 'Consent is assumed unless the user mails a written letter within 24 hours.',
              isCorrect: false,
              explanation: 'Incorrect! Opt-out mechanisms do not replace required affirmative opt-in consent.'
            },
            {
              id: 'c',
              text: 'Consent cannot ever be withdrawn once given.',
              isCorrect: false,
              explanation: 'Incorrect! PII Principals have the right to withdraw consent as easily as giving it.'
            }
          ]
        }
      ]
    },
    1: {
      slideId: 'm4_s1',
      slideTitle: 'DSARs & Data Subject Rights',
      questions: [
        {
          id: 'm4_kc_2',
          question: 'What does "DSAR" stand for in PIMS Controller operations?',
          termKey: 'DSAR',
          clauseRef: 'ISO 27701 Clause 7.3 Data Subject Rights',
          options: [
            {
              id: 'a',
              text: 'Data Subject Access Request (enabling individuals to access, rectify, or request erasure of their PII).',
              isCorrect: true,
              explanation: 'Correct! PII Controllers must establish mechanisms to fulfill DSAR requests within statutory timelines.'
            },
            {
              id: 'b',
              text: 'Domain Security Audit Report.',
              isCorrect: false,
              explanation: 'Incorrect! DSAR refers to Data Subject Access Request.'
            },
            {
              id: 'c',
              text: 'Direct System Automated Recovery.',
              isCorrect: false,
              explanation: 'Incorrect! DSAR is a privacy rights exercise by individuals.'
            }
          ]
        }
      ]
    }
  },

  // MODULE 5: CLAUSE 8 PROCESSOR CONTROLS (ANNEX B)
  5: {
    0: {
      slideId: 'm5_s0',
      slideTitle: 'Processor Obligations & Customer Instructions',
      questions: [
        {
          id: 'm5_kc_1',
          question: 'Under ISO 27701 Annex B (Clause 8.2), what is the primary rule for a PII Processor?',
          termKey: 'Processor Obligations',
          clauseRef: 'ISO 27701 Clause 8.2 Customer Instructions',
          options: [
            {
              id: 'a',
              text: 'Process PII strictly in accordance with documented instructions from the PII Controller.',
              isCorrect: true,
              explanation: 'Correct! A Processor must never process PII for independent secondary purposes without Controller authorization.'
            },
            {
              id: 'b',
              text: 'Use customer data to train their own unapproved AI models.',
              isCorrect: false,
              explanation: 'Incorrect! Processing PII outside Controller instructions is a serious breach.'
            },
            {
              id: 'c',
              text: 'Share PII freely with any advertising partner.',
              isCorrect: false,
              explanation: 'Incorrect! Uninstructed disclosure violates Clause 8.'
            }
          ]
        }
      ]
    },
    1: {
      slideId: 'm5_s1',
      slideTitle: 'Sub-processors & Incident Breach Notification',
      questions: [
        {
          id: 'm5_kc_2',
          question: 'In the event of a PII security incident, what must a PII Processor do under Clause 8.5?',
          termKey: 'Breach Notification',
          clauseRef: 'ISO 27701 Clause 8.5 Incident Notification',
          options: [
            {
              id: 'a',
              text: 'Notify the impacted PII Controller without undue delay so they can take remediation action.',
              isCorrect: true,
              explanation: 'Correct! Prompt notification enables the Controller to fulfill regulatory breach notification duties.'
            },
            {
              id: 'b',
              text: 'Wait 6 months to investigate privately before telling anyone.',
              isCorrect: false,
              explanation: 'Incorrect! Undue delay is a violation of ISO 27701 and privacy regulations.'
            },
            {
              id: 'c',
              text: 'Delete all logs and pretend the breach did not happen.',
              isCorrect: false,
              explanation: 'Incorrect! Concealment is prohibited.'
            }
          ]
        }
      ]
    }
  }
};
