import { Phase, RiskEvent, Achievement, DailyTask } from "./types";

export const INITIAL_PERFORMANCE = 50;
export const INITIAL_CULTURE_AGILITY = 50;
export const INITIAL_INTEGRITY = 50;

export const INITIAL_RISK_RESILIENCE = 50;
export const INITIAL_TASKS: DailyTask[] = [
  {
    id: "t1",
    title: "First Step",
    description: "Make your first decision in the simulation.",
    rewardPoints: 50,
    completed: false,
  },
  {
    id: "t2",
    title: "Maintain High Morale",
    description: "Take an action that boosts motivation.",
    rewardPoints: 100,
    completed: false,
  },
  {
    id: "t3",
    title: "Crisis Management",
    description: "Respond to a random risk event.",
    rewardPoints: 150,
    completed: false,
  },
];

export const PHASES: Phase[] = [
  {
    id: 1,
    name: "Phase 1: Clause 5.1",
    title: "Policies for information security",
    description:
      "ISO 27001 Requirement: We must establish the 'Policies for information security' process in accordance with A.5 Organizational controls - Clause 5.1.",
    clauseContext: "Clause 5.1 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.1 Policies for Information Security Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.1.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Policies for information security and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.1",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.1",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.1",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.1 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.1?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 2,
    name: "Phase 2: Clause 5.2",
    title: "Information security roles and responsibilities",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.2, we must establish the 'Information security roles and responsibilities' process.",
    clauseContext: "Clause 5.2 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.2 Information security roles and responsibilities Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.2.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Information security roles and responsibilities and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.2",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.2",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.2",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.2 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.2?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 3,
    name: "Phase 3: Clause 5.3",
    title: "Segregation of duties",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.3, we must establish the 'Segregation of duties' process.",
    clauseContext: "Clause 5.3 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.3 Segregation of duties Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.3.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Segregation of duties and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.3",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.3",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.3",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.3 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.3?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 110,
    name: "Phase 4: Annex A.9 & Real-Time Incident",
    title: "Access Control & Defensive SysAdmin",
    description:
      "During your Phase 4 audit, you review Microsoft Entra ID Sign-in logs and Conditional Access configurations with a Sysadmin who believes security policies only slow them down.",
    clauseContext: "A.9 Access Control",
    documentDraft: {
      title: "Microsoft Entra ID Extract",
      content:
        "Review the simulated JSON extract for Conditional Access and Sign-in logs.",
      flawHint:
        "Look out for anomalies related to MFA and legacy authentication protocols.",
      codeSnippet: {
        language: "json",
        code: `{
  "SignInLogs": [
    {
      "User": "admin@company.com",
      "IPAddress": "192.168.1.55",
      "Location": "Internal Network",
      "AuthenticationRequirement": "singleFactorAuthentication",
      "Status": "Success"
    },
    {
      "User": "svc_legacy_app@company.com",
      "ClientAppUsed": "Exchange ActiveSync",
      "AuthenticationRequirement": "singleFactorAuthentication",
      "Status": "Success"
    }
  ],
  "ConditionalAccessPolicies": [
    {
      "DisplayName": "Require MFA for Admins",
      "State": "Enabled",
      "Conditions": {
        "Users": {
          "IncludeRoles": ["Global Administrator"]
        },
        "Locations": {
          "Exclude": ["All Trusted Locations"]
        }
      },
      "GrantControls": {
        "BuiltInControls": ["mfa"]
      }
    }
  ]
}`,
      },
      options: [
        {
          id: "doc_a9_a",
          type: "approve",
          title: "Approve Architecture",
          description: "Everything looks standard.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -30 },
          feedback:
            "You missed the MFA bypass on trusted networks and the active legacy authentication.",
          annexRef: "A.9",
        },
        {
          id: "doc_a9_b",
          type: "revise",
          title: "Flag A.9.4.2 Non-Conformity (Secure Log-on)",
          description:
            "MFA is being bypassed for Admins on internal networks, and legacy auth is permitted.",
          impacts: { performance: -2000, riskResilience: 0, cultureAgility: -5, integrity: 20 },
          feedback:
            "Correct. MFA shouldn't be bypassed for Admins just because they are on a trusted network, and Exchange ActiveSync is a vulnerable legacy protocol.",
          annexRef: "A.9.4.2",
        },
        {
          id: "doc_a9_c",
          type: "stricter",
          title: "Block Everything",
          description: "Shut down the network completely.",
          impacts: { performance: -10000, riskResilience: 0, cultureAgility: -30, integrity: 0 },
          feedback: "You stopped operations. The Sysadmin hates you now.",
          annexRef: "A.9",
        },
      ],
    },
    committeeMeeting: {
      topic: "Entra ID Configuration Audit",
      dialogues: [
        {
          id: 1,
          name: "System Admin (Defensive)",
          role: "IT Administrator",
          text: "Look, I've got a hundred tickets waiting. We disabled MFA for Admins on the internal network because the helpdesk complaints were off the charts. We're internal, it's secure. And that legacy service account? It's for an old app that breaks if we touch it. Security shouldn't stop us from doing our jobs.",
          avatarColor: "bg-red-500",
        },
      ],
      options: [
        {
          id: "com_a9_a",
          title: "Accept the explanation",
          description: "Business continuity is important.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 5, integrity: -20 },
          feedback:
            "The admin is happy, but you just accepted a critical risk.",
          annexRef: "A.9",
        },
        {
          id: "com_a9_b",
          title: "Politely demand remediation",
          description:
            "Explain why administrative accounts are the highest value target, regardless of location.",
          impacts: { performance: -1000, riskResilience: 0, cultureAgility: -2, integrity: 15 },
          feedback:
            "The admin is annoyed but grumbles a commitment to fix it. True auditor professionalism.",
          annexRef: "A.9",
        },
        {
          id: "com_a9_c",
          title: "Escalate to the CEO immediately",
          description: "This admin is reckless.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: -20, integrity: 5 },
          feedback:
            "You burned a bridge with IT. Compliance improves but motivation tanks.",
          annexRef: "A.9",
        },
      ],
    },
    evidenceCollection: {
      question:
        "Which of the following specifically violates Annex A.9 Access Control based on the Entra ID log?",
      options: [
        {
          id: "ev_a9_a",
          title:
            "Legacy Authentication (Exchange ActiveSync) is successfully authenticating.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: 0 },
          feedback:
            "While true, we also have the MFA bypass issue. Both A and B are technically true issues.",
          isCorrect: false,
        },
        {
          id: "ev_a9_b",
          title: "Admins bypassing MFA from 'Trusted Locations'.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: 0 },
          feedback: "Also true, but you need to flag BOTH issues.",
          isCorrect: false,
        },
        {
          id: "ev_a9_c",
          title: "Both A and B.",
          impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: 20 },
          feedback:
            "Correct! Using single-factor for admins (even internally) and permitting legacy auth violates best practices for secure log-on procedures (A.9.4.2).",
          isCorrect: true,
        },
      ],
    },
  },
  {
    id: 4,
    name: "Phase 4: Clause 5.4",
    title: "Management responsibilities",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.4, we must establish the 'Management responsibilities' process.",
    clauseContext: "Clause 5.4 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.4 Management responsibilities Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.4.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Management responsibilities and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.4",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.4",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.4",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.4 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.4?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 5,
    name: "Phase 5: Clause 5.5",
    title: "Contact with authorities",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.5, we must establish the 'Contact with authorities' process.",
    clauseContext: "Clause 5.5 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.5 Contact with authorities Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.5.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Contact with authorities and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.5",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.5",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.5",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.5 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.5?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 6,
    name: "Phase 6: Clause 5.6",
    title: "Contact with special interest groups",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.6, we must establish the 'Contact with special interest groups' process.",
    clauseContext: "Clause 5.6 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.6 Contact with special interest groups Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.6.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Contact with special interest groups and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.6",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.6",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.6",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.6 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.6?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 7,
    name: "Phase 7: Clause 5.7",
    title: "Threat intelligence",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.7, we must establish the 'Threat intelligence' process.",
    clauseContext: "Clause 5.7 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.7 Threat intelligence Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.7.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Threat intelligence and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.7",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.7",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.7",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.7 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.7?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 8,
    name: "Phase 8: Clause 5.8",
    title: "Information security in project management",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.8, we must establish the 'Information security in project management' process.",
    clauseContext: "Clause 5.8 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.8 Information security in project management Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.8.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Information security in project management and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.8",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.8",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.8",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.8 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.8?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 9,
    name: "Phase 9: Clause 5.9",
    title: "Inventory of information and other associated assets",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.9, we must establish the 'Inventory of information and other associated assets' process.",
    clauseContext: "Clause 5.9 (A.5 Organizational controls)",
    documentDraft: {
      title:
        "5.9 Inventory of information and other associated assets Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.9.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Inventory of information and other associated assets and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.9",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.9",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.9",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.9 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.9?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 10,
    name: "Phase 10: Clause 5.10",
    title: "Acceptable use of information and other associated assets",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.10, we must establish the 'Acceptable use of information and other associated assets' process.",
    clauseContext: "Clause 5.10 (A.5 Organizational controls)",
    documentDraft: {
      title:
        "5.10 Acceptable use of information and other associated assets Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.10.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Acceptable use of information and other associated assets and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.10",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.10",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.10",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.10 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.10?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 11,
    name: "Phase 11: Clause 5.11",
    title: "Return of assets",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.11, we must establish the 'Return of assets' process.",
    clauseContext: "Clause 5.11 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.11 Return of assets Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.11.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Return of assets and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.11",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.11",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.11",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.11 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.11?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 12,
    name: "Phase 12: Clause 5.12",
    title: "Classification of information",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.12, we must establish the 'Classification of information' process.",
    clauseContext: "Clause 5.12 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.12 Classification of information Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.12.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Classification of information and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.12",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.12",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.12",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.12 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.12?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 13,
    name: "Phase 13: Clause 5.13",
    title: "Labelling of information",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.13, we must establish the 'Labelling of information' process.",
    clauseContext: "Clause 5.13 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.13 Labelling of information Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.13.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Labelling of information and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.13",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.13",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.13",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.13 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.13?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 14,
    name: "Phase 14: Clause 5.14",
    title: "Information transfer",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.14, we must establish the 'Information transfer' process.",
    clauseContext: "Clause 5.14 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.14 Information transfer Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.14.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Information transfer and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.14",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.14",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.14",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.14 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.14?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 15,
    name: "Phase 15: Clause 5.15",
    title: "Access control",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.15, we must establish the 'Access control' process.",
    clauseContext: "Clause 5.15 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.15 Access control Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.15.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Access control and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.15",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.15",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.15",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.15 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.15?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 16,
    name: "Phase 16: Clause 5.16",
    title: "Identity management",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.16, we must establish the 'Identity management' process.",
    clauseContext: "Clause 5.16 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.16 Identity management Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.16.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Identity management and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.16",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.16",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.16",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.16 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.16?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 17,
    name: "Phase 17: Clause 5.17",
    title: "Authentication information",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.17, we must establish the 'Authentication information' process.",
    clauseContext: "Clause 5.17 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.17 Authentication information Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.17.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Authentication information and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.17",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.17",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.17",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.17 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.17?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 18,
    name: "Phase 18: Clause 5.18",
    title: "Access rights",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.18, we must establish the 'Access rights' process.",
    clauseContext: "Clause 5.18 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.18 Access rights Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.18.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Access rights and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.18",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.18",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.18",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.18 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.18?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 19,
    name: "Phase 19: Clause 5.19",
    title: "Information security in supplier relationships",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.19, we must establish the 'Information security in supplier relationships' process.",
    clauseContext: "Clause 5.19 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.19 Information security in supplier relationships Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.19.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Information security in supplier relationships and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.19",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.19",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.19",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.19 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.19?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 20,
    name: "Phase 20: Clause 5.20",
    title: "Addressing information security within supplier agreements",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.20, we must establish the 'Addressing information security within supplier agreements' process.",
    clauseContext: "Clause 5.20 (A.5 Organizational controls)",
    documentDraft: {
      title:
        "5.20 Addressing information security within supplier agreements Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.20.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Addressing information security within supplier agreements and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.20",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.20",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.20",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.20 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.20?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 21,
    name: "Phase 21: Clause 5.21",
    title: "Managing information security in the ICT supply chain",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.21, we must establish the 'Managing information security in the ICT supply chain' process.",
    clauseContext: "Clause 5.21 (A.5 Organizational controls)",
    documentDraft: {
      title:
        "5.21 Managing information security in the ICT supply chain Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.21.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Managing information security in the ICT supply chain and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.21",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.21",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.21",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.21 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.21?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 22,
    name: "Phase 22: Clause 5.22",
    title: "Monitoring, review and change management of supplier services",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.22, we must establish the 'Monitoring, review and change management of supplier services' process.",
    clauseContext: "Clause 5.22 (A.5 Organizational controls)",
    documentDraft: {
      title:
        "5.22 Monitoring, review and change management of supplier services Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.22.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Monitoring, review and change management of supplier services and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.22",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.22",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.22",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.22 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.22?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 23,
    name: "Phase 23: Clause 5.23",
    title: "Information security for use of cloud services",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.23, we must establish the 'Information security for use of cloud services' process.",
    clauseContext: "Clause 5.23 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.23 Information security for use of cloud services Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.23.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Information security for use of cloud services and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.23",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.23",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.23",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.23 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.23?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 24,
    name: "Phase 24: Clause 5.24",
    title: "Information security incident management planning and preparation",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.24, we must establish the 'Information security incident management planning and preparation' process.",
    clauseContext: "Clause 5.24 (A.5 Organizational controls)",
    documentDraft: {
      title:
        "5.24 Information security incident management planning and preparation Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.24.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Information security incident management planning and preparation and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.24",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.24",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.24",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.24 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.24?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 25,
    name: "Phase 25: Clause 5.25",
    title: "Assessment and decision on information security events",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.25, we must establish the 'Assessment and decision on information security events' process.",
    clauseContext: "Clause 5.25 (A.5 Organizational controls)",
    documentDraft: {
      title:
        "5.25 Assessment and decision on information security events Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.25.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Assessment and decision on information security events and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.25",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.25",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.25",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.25 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.25?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 26,
    name: "Phase 26: Clause 5.26",
    title: "Response to information security incidents",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.26, we must establish the 'Response to information security incidents' process.",
    clauseContext: "Clause 5.26 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.26 Response to information security incidents Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.26.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Response to information security incidents and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.26",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.26",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.26",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.26 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.26?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 27,
    name: "Phase 27: Clause 5.27",
    title: "Learning from information security incidents",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.27, we must establish the 'Learning from information security incidents' process.",
    clauseContext: "Clause 5.27 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.27 Learning from information security incidents Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.27.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Learning from information security incidents and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.27",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.27",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.27",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.27 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.27?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 28,
    name: "Phase 28: Clause 5.28",
    title: "Collection of evidence",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.28, we must establish the 'Collection of evidence' process.",
    clauseContext: "Clause 5.28 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.28 Collection of evidence Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.28.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Collection of evidence and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.28",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.28",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.28",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.28 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.28?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 29,
    name: "Phase 29: Clause 5.29",
    title: "Information security during disruption",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.29, we must establish the 'Information security during disruption' process.",
    clauseContext: "Clause 5.29 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.29 Information security during disruption Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.29.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Information security during disruption and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.29",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.29",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.29",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.29 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.29?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 30,
    name: "Phase 30: Clause 5.30",
    title: "ICT readiness for business continuity",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.30, we must establish the 'ICT readiness for business continuity' process.",
    clauseContext: "Clause 5.30 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.30 ICT readiness for business continuity Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.30.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding ICT readiness for business continuity and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.30",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.30",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.30",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.30 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.30?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 31,
    name: "Phase 31: Clause 5.31",
    title: "Legal, statutory, regulatory and contractual requirements",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.31, we must establish the 'Legal, statutory, regulatory and contractual requirements' process.",
    clauseContext: "Clause 5.31 (A.5 Organizational controls)",
    documentDraft: {
      title:
        "5.31 Legal, statutory, regulatory and contractual requirements Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.31.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Legal, statutory, regulatory and contractual requirements and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.31",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.31",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.31",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.31 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.31?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 32,
    name: "Phase 32: Clause 5.32",
    title: "Intellectual property rights",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.32, we must establish the 'Intellectual property rights' process.",
    clauseContext: "Clause 5.32 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.32 Intellectual property rights Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.32.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Intellectual property rights and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.32",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.32",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.32",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.32 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.32?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 33,
    name: "Phase 33: Clause 5.33",
    title: "Protection of records",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.33, we must establish the 'Protection of records' process.",
    clauseContext: "Clause 5.33 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.33 Protection of records Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.33.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Protection of records and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.33",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.33",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.33",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.33 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.33?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 34,
    name: "Phase 34: Clause 5.34",
    title: "Privacy and protection of PII",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.34, we must establish the 'Privacy and protection of PII' process.",
    clauseContext: "Clause 5.34 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.34 Privacy and protection of PII Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.34.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Privacy and protection of PII and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.34",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.34",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.34",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.34 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.34?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 35,
    name: "Phase 35: Clause 5.35",
    title: "Independent review of information security",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.35, we must establish the 'Independent review of information security' process.",
    clauseContext: "Clause 5.35 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.35 Independent review of information security Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.35.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Independent review of information security and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.35",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.35",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.35",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.35 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.35?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 36,
    name: "Phase 36: Clause 5.36",
    title:
      "Compliance with policies, rules and standards for information security",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.36, we must establish the 'Compliance with policies, rules and standards for information security' process.",
    clauseContext: "Clause 5.36 (A.5 Organizational controls)",
    documentDraft: {
      title:
        "5.36 Compliance with policies, rules and standards for information security Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.36.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Compliance with policies, rules and standards for information security and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.36",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.36",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.36",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.36 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.36?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 37,
    name: "Phase 37: Clause 5.37",
    title: "Documented operating procedures",
    description:
      "ISO 27001 Requirement: In accordance with A.5 Organizational controls - Clause 5.37, we must establish the 'Documented operating procedures' process.",
    clauseContext: "Clause 5.37 (A.5 Organizational controls)",
    documentDraft: {
      title: "5.37 Documented operating procedures Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 5.37.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Documented operating procedures and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "5.37",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "5.37",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "5.37",
        },
      ],
    },
    committeeMeeting: {
      topic: "5.37 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 5.37?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 38,
    name: "Phase 38: Clause 6.1",
    title: "Screening",
    description:
      "ISO 27001 Requirement: In accordance with A.6 People controls - Clause 6.1, we must establish the 'Screening' process.",
    clauseContext: "Clause 6.1 (A.6 People controls)",
    documentDraft: {
      title: "6.1 Screening Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 6.1.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Screening and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "6.1",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "6.1",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "6.1",
        },
      ],
    },
    committeeMeeting: {
      topic: "6.1 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What is your evidence for Clause 6.1?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 39,
    name: "Phase 39: Clause 6.2",
    title: "Terms and conditions of employment",
    description:
      "ISO 27001 Requirement: Per A.6 People controls - Clause 6.2, the 'Terms and conditions of employment' process must be established.",
    clauseContext: "Clause 6.2 (A.6 People controls)",
    documentDraft: {
      title: "6.2 Terms and conditions of employment Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 6.2.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Terms and conditions of employment and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "6.2",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "6.2",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "6.2",
        },
      ],
    },
    committeeMeeting: {
      topic: "6.2 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 6.2?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 40,
    name: "Phase 40: Clause 6.3",
    title: "Information security awareness, education and training",
    description:
      "ISO 27001 Requirement: Per A.6 People controls - Clause 6.3, the 'Information security awareness, education and training' process must be established.",
    clauseContext: "Clause 6.3 (A.6 People controls)",
    documentDraft: {
      title:
        "6.3 Information security awareness, education and training Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 6.3.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Information security awareness, education and training and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "6.3",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "6.3",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "6.3",
        },
      ],
    },
    committeeMeeting: {
      topic: "6.3 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 6.3?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 41,
    name: "Phase 41: Clause 6.4",
    title: "Disciplinary process",
    description:
      "ISO 27001 Requirement: Per A.6 People controls - Clause 6.4, the 'Disciplinary process' process must be established.",
    clauseContext: "Clause 6.4 (A.6 People controls)",
    documentDraft: {
      title: "6.4 Disciplinary process Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 6.4.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Disciplinary process and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "6.4",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "6.4",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "6.4",
        },
      ],
    },
    committeeMeeting: {
      topic: "6.4 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 6.4?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 42,
    name: "Phase 42: Clause 6.5",
    title: "Responsibilities after termination or change of employment",
    description:
      "ISO 27001 Requirement: Per A.6 People controls - Clause 6.5, the 'Responsibilities after termination or change of employment' process must be established.",
    clauseContext: "Clause 6.5 (A.6 People controls)",
    documentDraft: {
      title:
        "6.5 Responsibilities after termination or change of employment Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 6.5.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Responsibilities after termination or change of employment and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "6.5",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "6.5",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "6.5",
        },
      ],
    },
    committeeMeeting: {
      topic: "6.5 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 6.5?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 43,
    name: "Phase 43: Clause 6.6",
    title: "Confidentiality or non-disclosure agreements",
    description:
      "ISO 27001 Requirement: Per A.6 People controls - Clause 6.6, the 'Confidentiality or non-disclosure agreements' process must be established.",
    clauseContext: "Clause 6.6 (A.6 People controls)",
    documentDraft: {
      title: "6.6 Confidentiality or non-disclosure agreements Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 6.6.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Confidentiality or non-disclosure agreements and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "6.6",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "6.6",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "6.6",
        },
      ],
    },
    committeeMeeting: {
      topic: "6.6 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 6.6?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 44,
    name: "Phase 44: Clause 6.7",
    title: "Remote working",
    description:
      "ISO 27001 Requirement: Per A.6 People controls - Clause 6.7, the 'Remote working' process must be established.",
    clauseContext: "Clause 6.7 (A.6 People controls)",
    documentDraft: {
      title: "6.7 Remote working Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 6.7.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Remote working and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "6.7",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "6.7",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "6.7",
        },
      ],
    },
    committeeMeeting: {
      topic: "6.7 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 6.7?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 45,
    name: "Phase 45: Clause 6.8",
    title: "Information security event reporting",
    description:
      "ISO 27001 Requirement: Per A.6 People controls - Clause 6.8, the 'Information security event reporting' process must be established.",
    clauseContext: "Clause 6.8 (A.6 People controls)",
    documentDraft: {
      title: "6.8 Information security event reporting Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 6.8.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Information security event reporting and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "6.8",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "6.8",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "6.8",
        },
      ],
    },
    committeeMeeting: {
      topic: "6.8 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 6.8?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 46,
    name: "Phase 46: Clause 7.1",
    title: "Physical security perimeters",
    description:
      "ISO 27001 Requirement: Per A.7 Physical controls - Clause 7.1, the 'Physical security perimeters' process must be established.",
    clauseContext: "Clause 7.1 (A.7 Physical controls)",
    documentDraft: {
      title: "7.1 Physical security perimeters Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 7.1.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Physical security perimeters and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "7.1",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "7.1",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "7.1",
        },
      ],
    },
    committeeMeeting: {
      topic: "7.1 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 7.1?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 47,
    name: "Phase 47: Clause 7.2",
    title: "Physical entry",
    description:
      "ISO 27001 Requirement: Per A.7 Physical controls - Clause 7.2, the 'Physical entry' process must be established.",
    clauseContext: "Clause 7.2 (A.7 Physical controls)",
    documentDraft: {
      title: "7.2 Physical entry Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 7.2.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Physical entry and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "7.2",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "7.2",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "7.2",
        },
      ],
    },
    committeeMeeting: {
      topic: "7.2 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 7.2?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 48,
    name: "Phase 48: Clause 7.3",
    title: "Securing offices, rooms and facilities",
    description:
      "ISO 27001 Requirement: Per A.7 Physical controls - Clause 7.3, the 'Securing offices, rooms and facilities' process must be established.",
    clauseContext: "Clause 7.3 (A.7 Physical controls)",
    documentDraft: {
      title: "7.3 Securing offices, rooms and facilities Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 7.3.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Securing offices, rooms and facilities and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "7.3",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "7.3",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "7.3",
        },
      ],
    },
    committeeMeeting: {
      topic: "7.3 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 7.3?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 49,
    name: "Phase 49: Clause 7.4",
    title: "Physical security monitoring",
    description:
      "ISO 27001 Requirement: Per A.7 Physical controls - Clause 7.4, the 'Physical security monitoring' process must be established.",
    clauseContext: "Clause 7.4 (A.7 Physical controls)",
    documentDraft: {
      title: "7.4 Physical security monitoring Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 7.4.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Physical security monitoring and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "7.4",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "7.4",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "7.4",
        },
      ],
    },
    committeeMeeting: {
      topic: "7.4 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 7.4?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 50,
    name: "Phase 50: Clause 7.5",
    title: "Protecting against external and environmental threats",
    description:
      "ISO 27001 Requirement: Per A.7 Physical controls - Clause 7.5, the 'Protecting against external and environmental threats' process must be established.",
    clauseContext: "Clause 7.5 (A.7 Physical controls)",
    documentDraft: {
      title:
        "7.5 Protecting against external and environmental threats Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 7.5.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Protecting against external and environmental threats and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "7.5",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "7.5",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "7.5",
        },
      ],
    },
    committeeMeeting: {
      topic: "7.5 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 7.5?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 51,
    name: "Phase 51: Clause 7.6",
    title: "Working in secure areas",
    description:
      "ISO 27001 Requirement: Per A.7 Physical controls - Clause 7.6, the 'Working in secure areas' process must be established.",
    clauseContext: "Clause 7.6 (A.7 Physical controls)",
    documentDraft: {
      title: "7.6 Working in secure areas Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 7.6.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Working in secure areas and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "7.6",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "7.6",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "7.6",
        },
      ],
    },
    committeeMeeting: {
      topic: "7.6 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 7.6?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 52,
    name: "Phase 52: Clause 7.7",
    title: "Clear desk and clear screen",
    description:
      "ISO 27001 Requirement: Per A.7 Physical controls - Clause 7.7, the 'Clear desk and clear screen' process must be established.",
    clauseContext: "Clause 7.7 (A.7 Physical controls)",
    documentDraft: {
      title: "7.7 Clear desk and clear screen Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 7.7.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Clear desk and clear screen and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "7.7",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "7.7",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "7.7",
        },
      ],
    },
    committeeMeeting: {
      topic: "7.7 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 7.7?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 53,
    name: "Phase 53: Clause 7.8",
    title: "Equipment siting and protection",
    description:
      "ISO 27001 Requirement: Per A.7 Physical controls - Clause 7.8, the 'Equipment siting and protection' process must be established.",
    clauseContext: "Clause 7.8 (A.7 Physical controls)",
    documentDraft: {
      title: "7.8 Equipment siting and protection Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 7.8.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Equipment siting and protection and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "7.8",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "7.8",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "7.8",
        },
      ],
    },
    committeeMeeting: {
      topic: "7.8 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 7.8?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 54,
    name: "Phase 54: Clause 7.9",
    title: "Security of assets off-premises",
    description:
      "ISO 27001 Requirement: Per A.7 Physical controls - Clause 7.9, the 'Security of assets off-premises' process must be established.",
    clauseContext: "Clause 7.9 (A.7 Physical controls)",
    documentDraft: {
      title: "7.9 Security of assets off-premises Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 7.9.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Security of assets off-premises and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "7.9",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "7.9",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "7.9",
        },
      ],
    },
    committeeMeeting: {
      topic: "7.9 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 7.9?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 55,
    name: "Phase 55: Clause 7.10",
    title: "Storage media",
    description:
      "ISO 27001 Requirement: Per A.7 Physical controls - Clause 7.10, the 'Storage media' process must be established.",
    clauseContext: "Clause 7.10 (A.7 Physical controls)",
    documentDraft: {
      title: "7.10 Storage media Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 7.10.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Storage media and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "7.10",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "7.10",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "7.10",
        },
      ],
    },
    committeeMeeting: {
      topic: "7.10 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 7.10?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 56,
    name: "Phase 56: Clause 7.11",
    title: "Supporting utilities",
    description:
      "ISO 27001 Requirement: Per A.7 Physical controls - Clause 7.11, the 'Supporting utilities' process must be established.",
    clauseContext: "Clause 7.11 (A.7 Physical controls)",
    documentDraft: {
      title: "7.11 Supporting utilities Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 7.11.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Supporting utilities and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "7.11",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "7.11",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "7.11",
        },
      ],
    },
    committeeMeeting: {
      topic: "7.11 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 7.11?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 57,
    name: "Phase 57: Clause 7.12",
    title: "Cabling security",
    description:
      "ISO 27001 Requirement: Per A.7 Physical controls - Clause 7.12, the 'Cabling security' process must be established.",
    clauseContext: "Clause 7.12 (A.7 Physical controls)",
    documentDraft: {
      title: "7.12 Cabling security Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 7.12.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Cabling security and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "7.12",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "7.12",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "7.12",
        },
      ],
    },
    committeeMeeting: {
      topic: "7.12 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 7.12?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 58,
    name: "Phase 58: Clause 7.13",
    title: "Equipment maintenance",
    description:
      "ISO 27001 Requirement: Per A.7 Physical controls - Clause 7.13, the 'Equipment maintenance' process must be established.",
    clauseContext: "Clause 7.13 (A.7 Physical controls)",
    documentDraft: {
      title: "7.13 Equipment maintenance Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 7.13.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Equipment maintenance and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "7.13",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "7.13",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "7.13",
        },
      ],
    },
    committeeMeeting: {
      topic: "7.13 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 7.13?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 59,
    name: "Phase 59: Clause 7.14",
    title: "Secure disposal or re-use of equipment",
    description:
      "ISO 27001 Requirement: Per A.7 Physical controls - Clause 7.14, the 'Secure disposal or re-use of equipment' process must be established.",
    clauseContext: "Clause 7.14 (A.7 Physical controls)",
    documentDraft: {
      title: "7.14 Secure disposal or re-use of equipment Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 7.14.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Secure disposal or re-use of equipment and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "7.14",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "7.14",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "7.14",
        },
      ],
    },
    committeeMeeting: {
      topic: "7.14 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 7.14?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 60,
    name: "Phase 60: Clause 8.1",
    title: "User endpoint devices",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.1, the 'User endpoint devices' process must be established.",
    clauseContext: "Clause 8.1 (A.8 Technological controls)",
    documentDraft: {
      title: "8.1 User endpoint devices Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.1.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding User endpoint devices and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.1",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.1",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.1",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.1 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.1?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 61,
    name: "Phase 61: Clause 8.2",
    title: "Privileged access rights",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.2, the 'Privileged access rights' process must be established.",
    clauseContext: "Clause 8.2 (A.8 Technological controls)",
    documentDraft: {
      title: "8.2 Privileged access rights Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.2.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Privileged access rights and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.2",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.2",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.2",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.2 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.2?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 62,
    name: "Phase 62: Clause 8.3",
    title: "Information access restriction",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.3, the 'Information access restriction' process must be established.",
    clauseContext: "Clause 8.3 (A.8 Technological controls)",
    documentDraft: {
      title: "8.3 Information access restriction Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.3.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Information access restriction and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.3",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.3",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.3",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.3 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.3?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 63,
    name: "Phase 63: Clause 8.4",
    title: "Access to source code",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.4, the 'Access to source code' process must be established.",
    clauseContext: "Clause 8.4 (A.8 Technological controls)",
    documentDraft: {
      title: "8.4 Access to source code Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.4.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Access to source code and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.4",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.4",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.4",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.4 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.4?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 64,
    name: "Phase 64: Clause 8.5",
    title: "Secure authentication",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.5, the 'Secure authentication' process must be established.",
    clauseContext: "Clause 8.5 (A.8 Technological controls)",
    documentDraft: {
      title: "8.5 Secure authentication Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.5.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Secure authentication and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.5",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.5",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.5",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.5 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.5?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 65,
    name: "Phase 65: Clause 8.6",
    title: "Capacity management",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.6, the 'Capacity management' process must be established.",
    clauseContext: "Clause 8.6 (A.8 Technological controls)",
    documentDraft: {
      title: "8.6 Capacity management Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.6.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Capacity management and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.6",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.6",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.6",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.6 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.6?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 66,
    name: "Phase 66: Clause 8.7",
    title: "Protection against malware",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.7, the 'Protection against malware' process must be established.",
    clauseContext: "Clause 8.7 (A.8 Technological controls)",
    documentDraft: {
      title: "8.7 Protection against malware Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.7.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Protection against malware and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.7",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.7",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.7",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.7 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.7?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 67,
    name: "Phase 67: Clause 8.8",
    title: "Management of technical vulnerabilities",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.8, the 'Management of technical vulnerabilities' process must be established.",
    clauseContext: "Clause 8.8 (A.8 Technological controls)",
    documentDraft: {
      title: "8.8 Management of technical vulnerabilities Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.8.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Management of technical vulnerabilities and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.8",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.8",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.8",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.8 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.8?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 68,
    name: "Phase 68: Clause 8.9",
    title: "Configuration management",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.9, the 'Configuration management' process must be established.",
    clauseContext: "Clause 8.9 (A.8 Technological controls)",
    documentDraft: {
      title: "8.9 Configuration management Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.9.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Configuration management and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.9",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.9",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.9",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.9 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.9?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 69,
    name: "Phase 69: Clause 8.10",
    title: "Information deletion",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.10, the 'Information deletion' process must be established.",
    clauseContext: "Clause 8.10 (A.8 Technological controls)",
    documentDraft: {
      title: "8.10 Information deletion Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.10.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Information deletion and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.10",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.10",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.10",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.10 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.10?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 70,
    name: "Phase 70: Clause 8.11",
    title: "Data masking",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.11, the 'Data masking' process must be established.",
    clauseContext: "Clause 8.11 (A.8 Technological controls)",
    documentDraft: {
      title: "8.11 Data masking Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.11.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Data masking and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.11",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.11",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.11",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.11 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.11?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 71,
    name: "Phase 71: Clause 8.12",
    title: "Data leakage prevention",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.12, the 'Data leakage prevention' process must be established.",
    clauseContext: "Clause 8.12 (A.8 Technological controls)",
    documentDraft: {
      title: "8.12 Data leakage prevention Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.12.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Data leakage prevention and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.12",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.12",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.12",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.12 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.12?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 72,
    name: "Phase 72: Clause 8.13",
    title: "Information backup",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.13, the 'Information backup' process must be established.",
    clauseContext: "Clause 8.13 (A.8 Technological controls)",
    documentDraft: {
      title: "8.13 Information backup Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.13.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Information backup and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.13",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.13",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.13",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.13 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.13?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 73,
    name: "Phase 73: Clause 8.14",
    title: "Redundancy of information processing facilities",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.14, the 'Redundancy of information processing facilities' process must be established.",
    clauseContext: "Clause 8.14 (A.8 Technological controls)",
    documentDraft: {
      title: "8.14 Redundancy of information processing facilities Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.14.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Redundancy of information processing facilities and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.14",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.14",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.14",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.14 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.14?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 74,
    name: "Phase 74: Clause 8.15",
    title: "Logging",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.15, the 'Logging' process must be established.",
    clauseContext: "Clause 8.15 (A.8 Technological controls)",
    documentDraft: {
      title: "8.15 Logging Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.15.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Logging and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.15",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.15",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.15",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.15 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.15?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 75,
    name: "Phase 75: Clause 8.16",
    title: "Monitoring activities",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.16, the 'Monitoring activities' process must be established.",
    clauseContext: "Clause 8.16 (A.8 Technological controls)",
    documentDraft: {
      title: "8.16 Monitoring activities Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.16.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Monitoring activities and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.16",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.16",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.16",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.16 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.16?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 76,
    name: "Phase 76: Clause 8.17",
    title: "Clock synchronization",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.17, the 'Clock synchronization' process must be established.",
    clauseContext: "Clause 8.17 (A.8 Technological controls)",
    documentDraft: {
      title: "8.17 Clock synchronization Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.17.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Clock synchronization and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.17",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.17",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.17",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.17 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.17?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 77,
    name: "Phase 77: Clause 8.18",
    title: "Use of privileged utility programs",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.18, the 'Use of privileged utility programs' process must be established.",
    clauseContext: "Clause 8.18 (A.8 Technological controls)",
    documentDraft: {
      title: "8.18 Use of privileged utility programs Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.18.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Use of privileged utility programs and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.18",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.18",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.18",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.18 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.18?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 78,
    name: "Phase 78: Clause 8.19",
    title: "Installation of software on operational systems",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.19, the 'Installation of software on operational systems' process must be established.",
    clauseContext: "Clause 8.19 (A.8 Technological controls)",
    documentDraft: {
      title: "8.19 Installation of software on operational systems Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.19.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Installation of software on operational systems and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.19",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.19",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.19",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.19 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.19?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 79,
    name: "Phase 79: Clause 8.20",
    title: "Networks security",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.20, the 'Networks security' process must be established.",
    clauseContext: "Clause 8.20 (A.8 Technological controls)",
    documentDraft: {
      title: "8.20 Networks security Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.20.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Networks security and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.20",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.20",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.20",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.20 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.20?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 80,
    name: "Phase 80: Clause 8.21",
    title: "Security of network services",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.21, the 'Security of network services' process must be established.",
    clauseContext: "Clause 8.21 (A.8 Technological controls)",
    documentDraft: {
      title: "8.21 Security of network services Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.21.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Security of network services and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.21",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.21",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.21",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.21 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.21?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 81,
    name: "Phase 81: Clause 8.22",
    title: "Segregation of networks",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.22, the 'Segregation of networks' process must be established.",
    clauseContext: "Clause 8.22 (A.8 Technological controls)",
    documentDraft: {
      title: "8.22 Segregation of networks Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.22.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Segregation of networks and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.22",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.22",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.22",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.22 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.22?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 82,
    name: "Phase 82: Clause 8.23",
    title: "Web filtering",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.23, the 'Web filtering' process must be established.",
    clauseContext: "Clause 8.23 (A.8 Technological controls)",
    documentDraft: {
      title: "8.23 Web filtering Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.23.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Web filtering and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.23",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.23",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.23",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.23 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you possess for Clause 8.23?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 83,
    name: "Phase 83: Clause 8.24",
    title: "Use of cryptography",
    description:
      "ISO 27001 Requirement: Per A.8 Technological controls - Clause 8.24, the 'Use of cryptography' process must be established.",
    clauseContext: "Clause 8.24 (A.8 Technological controls)",
    documentDraft: {
      title: "8.24 Use of cryptography Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.24.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Use of cryptography and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.24",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.24",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.24",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.24 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you have for Clause 8.24?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 84,
    name: "Phase 84: Clause 8.25",
    title: "Secure development life cycle",
    description:
      "ISO 27001 Requirement: A.8 Technological controls - In accordance with Clause 8.25, we must establish a 'Secure development life cycle' process.",
    clauseContext: "Clause 8.25 (A.8 Technological controls)",
    documentDraft: {
      title: "8.25 Secure development life cycle Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.25.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Secure development life cycle and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.25",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.25",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.25",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.25 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you have for Clause 8.25?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 85,
    name: "Phase 85: Clause 8.26",
    title: "Application security requirements",
    description:
      "ISO 27001 Requirement: A.8 Technological controls - In accordance with Clause 8.26, we must establish an 'Application security requirements' process.",
    clauseContext: "Clause 8.26 (A.8 Technological controls)",
    documentDraft: {
      title: "8.26 Application security requirements Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.26.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Application security requirements and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.26",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.26",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.26",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.26 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you have for Clause 8.26?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 86,
    name: "Phase 86: Clause 8.27",
    title: "Secure system architecture and engineering principles",
    description:
      "ISO 27001 Requirement: A.8 Technological controls - In accordance with Clause 8.27, we must establish a 'Secure system architecture and engineering principles' process.",
    clauseContext: "Clause 8.27 (A.8 Technological controls)",
    documentDraft: {
      title:
        "8.27 Secure system architecture and engineering principles Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.27.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Secure system architecture and engineering principles and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.27",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.27",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.27",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.27 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you have for Clause 8.27?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 87,
    name: "Phase 87: Clause 8.28",
    title: "Secure coding",
    description:
      "ISO 27001 Requirement: A.8 Technological controls - In accordance with Clause 8.28, we must establish a 'Secure coding' process.",
    clauseContext: "Clause 8.28 (A.8 Technological controls)",
    documentDraft: {
      title: "8.28 Secure coding Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.28.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Secure coding and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.28",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.28",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.28",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.28 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you have for Clause 8.28?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 88,
    name: "Phase 88: Clause 8.29",
    title: "Security testing in development and acceptance",
    description:
      "ISO 27001 Requirement: A.8 Technological controls - In accordance with Clause 8.29, we must establish a 'Security testing in development and acceptance' process.",
    clauseContext: "Clause 8.29 (A.8 Technological controls)",
    documentDraft: {
      title: "8.29 Security testing in development and acceptance Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.29.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Security testing in development and acceptance and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.29",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.29",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.29",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.29 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you have for Clause 8.29?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 89,
    name: "Phase 89: Clause 8.30",
    title: "Outsourced development",
    description:
      "ISO 27001 Requirement: A.8 Technological controls - In accordance with Clause 8.30, we must establish an 'Outsourced development' process.",
    clauseContext: "Clause 8.30 (A.8 Technological controls)",
    documentDraft: {
      title: "8.30 Outsourced development Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.30.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Outsourced development and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.30",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.30",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.30",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.30 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you have for Clause 8.30?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 90,
    name: "Phase 90: Clause 8.31",
    title: "Separation of development, test and production environments",
    description:
      "ISO 27001 Requirement: A.8 Technological controls - In accordance with Clause 8.31, we must establish a 'Separation of development, test and production environments' process.",
    clauseContext: "Clause 8.31 (A.8 Technological controls)",
    documentDraft: {
      title:
        "8.31 Separation of development, test and production environments Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.31.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Separation of development, test and production environments and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.31",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.31",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.31",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.31 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you have for Clause 8.31?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 91,
    name: "Phase 91: Clause 8.32",
    title: "Change management",
    description:
      "ISO 27001 Requirement: A.8 Technological controls - In accordance with Clause 8.32, we must establish a 'Change management' process.",
    clauseContext: "Clause 8.32 (A.8 Technological controls)",
    documentDraft: {
      title: "8.32 Change management Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.32.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Change management and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.32",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.32",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.32",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.32 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you have for Clause 8.32?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 92,
    name: "Phase 92: Clause 8.33",
    title: "Test information",
    description:
      "ISO 27001 Requirement: A.8 Technological controls - In accordance with Clause 8.33, we must establish a 'Test information' process.",
    clauseContext: "Clause 8.33 (A.8 Technological controls)",
    documentDraft: {
      title: "8.33 Test information Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.33.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Test information and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.33",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.33",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.33",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.33 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you have for Clause 8.33?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
  {
    id: 93,
    name: "Phase 93: Clause 8.34",
    title: "Protection of information systems during audit testing",
    description:
      "ISO 27001 Requirement: A.8 Technological controls - In accordance with Clause 8.34, we must establish a 'Protection of information systems during audit testing' process.",
    clauseContext: "Clause 8.34 (A.8 Technological controls)",
    documentDraft: {
      title:
        "8.34 Protection of information systems during audit testing Procedure",
      content:
        "1. PURPOSE AND SCOPE\nThis procedure has been written to fulfill the requirements of ISO 27001 Clause 8.34.\n\n2. IMPLEMENTATION\n- Security standards and policies are rigorously applied across all systems.\n- It is essential for the team to gain awareness regarding Protection of information systems during audit testing and to conduct operations accordingly.",
      flawHint:
        "ATTENTION: You are proceeding with a standard template; organization-specific risks may have been overlooked.",
      options: [
        {
          id: "a",
          type: "approve",
          title: "Approve",
          description: "Approve as is.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "Standard draft, not tailored to the organization.",
          annexRef: "8.34",
        },
        {
          id: "b",
          type: "revise",
          title: "Revise",
          description: "Add organization-specific details.",
          impacts: {
            performance: -1000, riskResilience: 0,
            cultureAgility: -2,
            integrity: 10,
          },
          feedback: "A comprehensive procedure has been established.",
          annexRef: "8.34",
        },
        {
          id: "c",
          type: "stricter",
          title: "Overly Restrictive",
          description: "Draft impractically stringent rules.",
          impacts: {
            performance: -5000, riskResilience: 0,
            cultureAgility: -10,
            integrity: 5,
          },
          feedback: "Excessive rigidity impedes operations.",
          annexRef: "8.34",
        },
      ],
    },
    committeeMeeting: {
      topic: "8.34 Committee Review",
      dialogues: [
        {
          id: 1,
          name: "Jury",
          role: "Software Manager",
          text: "These regulations may impede our development velocity.",
          avatarColor: "bg-blue-600",
        },
        {
          id: 2,
          name: "Santiago",
          role: "IT Operations",
          text: "The technical infrastructure may not always accommodate new regulations.",
          avatarColor: "bg-orange-600",
        },
      ],
      options: [
        {
          id: "a",
          title: "Relax Restrictions",
          description: "Ease the regulations.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 5,
            integrity: -10,
          },
          feedback: "Resulted in compliance risk.",
        },
        {
          id: "b",
          title: "Balance & Educate",
          description: "Address through technological automation.",
          impacts: {
            performance: -2000, riskResilience: 0,
            cultureAgility: 5,
            integrity: 15,
          },
          feedback: "An optimal balance has been achieved.",
        },
        {
          id: "c",
          title: "Strict Enforcement",
          description: "No compromises allowed.",
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: -15,
            integrity: 10,
          },
          feedback: "Compliance achieved, but team morale is affected.",
        },
      ],
    },
    evidenceCollection: {
      question: "Auditor: 'What evidence do you have for Clause 8.34?'",
      options: [
        {
          id: "a",
          title: "Verbal Declaration",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -10,
          },
          feedback: "A verbal declaration does not constitute valid evidence.",
        },
        {
          id: "b",
          title: "Automation Logs & Signed Forms",
          isCorrect: true,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: 10,
          },
          feedback: "Valid evidence!",
        },
        {
          id: "c",
          title: "Draft Document",
          isCorrect: false,
          impacts: {
            performance: 0, riskResilience: 0,
            cultureAgility: 0,
            integrity: -5,
          },
          feedback: "A draft does not constitute evidence.",
        },
      ],
    },
  },
];

export const RANDOM_EVENTS: RiskEvent[] = [
  {
    id: "re_low_compliance_ransomware",
    title: "Critical Incident: Ransomware Outbreak!",
    description: "Because the organization's compliance and security posture fell below acceptable levels (under 50%), vulnerabilities were left unpatched. A devastating ransomware outbreak has encrypted multiple critical servers. How do you respond?",
    options: [
      {
        id: "re_ransomware_a",
        title: "Pay the ransom immediately using the emergency budget.",
        feedback: "A guaranteed massive financial loss and terrible compliance precedent, though systems unlock faster.",
        impacts: { performance: -75000, riskResilience: 0, cultureAgility: -25, integrity: -20 },
      },
      {
        id: "re_ransomware_b",
        title: "Initiate Disaster Recovery Plan and restore from backups.",
        feedback: "Your backups were somewhat out of date but you saved the company's integrity at a high effort cost.",
        impacts: { performance: -20000, riskResilience: 0, cultureAgility: -10, integrity: 5 },
      },
      {
        id: "re_ransomware_c",
        title: "Isolate the network and try to decrypt internally.",
        feedback: "The decryption failed, resulting in days of downtime and huge operational losses.",
        impacts: { performance: -40000, riskResilience: 0, cultureAgility: -15, integrity: -10 },
      }
    ]
  },
  {
    id: "re_saas_exfiltration",
    title: "Curveball: Potential Data Exfiltration",
    description:
      "A high-severity alert has just appeared on the SIEM dashboard indicating a potential data exfiltration attempt from a SaaS application. How will you adjust your audit plan to assess Incident Management (A.16)?",
    options: [
      {
        id: "re_exfiltration_a",
        title: "Halt the audit and join the incident response team",
        feedback:
          "You compromise your independence as an auditor and delay the audit timeline, although you gain firsthand observation.",
        impacts: { performance: -5000, riskResilience: 0, cultureAgility: -10, integrity: -15 },
      },
      {
        id: "re_exfiltration_b",
        title:
          "Continue the standard audit plan but request the final incident report.",
        feedback:
          "You maintain auditor independence and schedule, but the report may be sanitized by the time it is provided.",
        impacts: { performance: 0, riskResilience: 0, cultureAgility: 5, integrity: 10 },
      },
      {
        id: "re_exfiltration_c",
        title:
          "Pivot to an immediate shadow-assessment of the response process",
        feedback:
          "Excellent. You observe the live response to A.16 without interfering, providing real-time evidence.",
        impacts: { performance: 0, riskResilience: 0, cultureAgility: 10, integrity: 20 },
      },
    ],
  },

  {
    id: "re_saas_exfiltration",
    title: "Curveball: Potential Data Exfiltration",
    description:
      "A high-severity alert has just appeared on the SIEM dashboard indicating a potential data exfiltration attempt from a SaaS application. How will you adjust your audit plan to assess Incident Management (A.16)?",
    options: [
      {
        id: "re_exfiltration_a",
        title: "Halt the audit and join the incident response team",
        feedback:
          "You compromise your independence as an auditor and delay the audit timeline, although you gain firsthand observation.",
        impacts: { performance: -5000, riskResilience: 0, cultureAgility: -10, integrity: -15 },
      },
      {
        id: "re_exfiltration_b",
        title:
          "Continue the standard audit plan but request the final incident report.",
        feedback:
          "You maintain auditor independence and schedule, but the report may be sanitized by the time it is provided.",
        impacts: { performance: 0, riskResilience: 0, cultureAgility: 5, integrity: 10 },
      },
      {
        id: "re_exfiltration_c",
        title:
          "Pivot to an immediate shadow-assessment of the response process",
        feedback:
          "Excellent. You observe the live response to A.16 without interfering, providing real-time evidence.",
        impacts: { performance: 0, riskResilience: 0, cultureAgility: 10, integrity: 20 },
      },
    ],
  },
  {
    id: "re_ransomware_1",
    title: "Phishing Attack & Ransomware",
    description:
      "An employee in the finance department clicked a suspicious message. Data in several folders was encrypted but has not yet propagated.",
    options: [
      {
        id: "re1_a",
        title: "Remit Ransom Payment",
        feedback:
          "Ransom was remitted; however, data recovery was not assured, leading to a significant compliance breach.",
        impacts: { performance: -50000, riskResilience: 0, cultureAgility: -20, integrity: -30 },
      },
      {
        id: "re1_b",
        title: "Restore from Backup & Isolate Network Segment",
        feedback: "Advanced Incident Response. An operational disruption occurred but was successfully remediated.",
        impacts: { performance: -5000, riskResilience: 0, cultureAgility: 0, integrity: 20 },
      },
      {
        id: "re1_c",
        title: "Suppress the Incident",
        feedback:
          "Incident Management Protocol Violation! Certification will be revoked upon auditor detection.",
        impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -50 },
      },
    ],
  },
  {
    id: "re_server_down",
    title: "Core Server Failure",
    description:
      "Power outage due to generator malfunction led to a critical system failure in the server room.",
    options: [
      {
        id: "re2_a",
        title: "Manual System Restoration",
        feedback: "Data loss was incurred, and services remained unavailable for several hours.",
        impacts: { performance: -10000, riskResilience: 0, cultureAgility: -10, integrity: -10 },
      },
      {
        id: "re2_b",
        title: "Disaster Recovery (DRC) Failover Activation",
        feedback: "Business Continuity Plan successfully enacted.",
        impacts: { performance: -2000, riskResilience: 0, cultureAgility: 10, integrity: 20 },
      },
      {
        id: "re2_c",
        title: "Disregard Incident",
        feedback: "Service Interruption. Significant Reputational Damage.",
        impacts: { performance: -20000, riskResilience: 0, cultureAgility: -20, integrity: -20 },
      },
    ],
  },
  {
    id: "re_insider_threat",
    title: "Insider Threat: Suspected Data Exfiltration",
    description:
      "System logs indicated an anomaly suggesting a recently departed employee exfiltrated a substantial volume of data the night prior to their departure.",
    options: [
      {
        id: "re3_a",
        title: "Engage Employee Unofficially",
        feedback:
          "The employee denied involvement; no punitive action could be pursued due to the inability to initiate legal enforcement or establish a verifiable chain of custody.",
        impacts: { performance: 0, riskResilience: 0, cultureAgility: -5, integrity: -25 },
      },
      {
        id: "re3_b",
        title: "Initiate Incident Response and Legal Proceedings",
        feedback:
          "Legal and Cybersecurity teams were promptly engaged. Forensic images were acquired, and the exfiltration was contained pre-escalation.",
        impacts: { performance: -8000, riskResilience: 0, cultureAgility: -5, integrity: 20 },
      },
      {
        id: "re3_c",
        title: "Withhold Information from Senior Management",
        feedback:
          "In subsequent weeks, a competitor launched a strikingly similar product. Organizational compliance and confidentiality were severely compromised.",
        impacts: { performance: -40000, riskResilience: 0, cultureAgility: -30, integrity: -40 },
      },
    ],
  },
  {
    id: "re_audit_surprise",
    title: "Client-Initiated Ad-Hoc Audit",
    description:
      "A major corporate client has invoked their 'right to audit' clause, as stipulated in the executed contract, to review the company's cloud infrastructure.",
    options: [
      {
        id: "re4_a",
        title: "Decline Audit Request (Contractual Breach)",
        feedback:
          "Client confidence was significantly eroded, and the contract neared termination.",
        impacts: { performance: -50000, riskResilience: 0, cultureAgility: -10, integrity: -30 },
      },
      {
        id: "re4_b",
        title: "Afford Full Transparency and Access",
        feedback:
          "The audit concluded successfully. The discipline enforced by ISO 27001 ensured no critical issues were identified, only minor observations.",
        impacts: { performance: -3000, riskResilience: 0, cultureAgility: 5, integrity: 15 },
      },
      {
        id: "re4_c",
        title: "Submit Only Documented Reports",
        feedback:
          "The client insisted on an on-site inspection, which protracted the process and led to substantial resource drain. Mandatory overtime was required.",
        impacts: { performance: -6000, riskResilience: 0, cultureAgility: -15, integrity: -5 },
      },
    ],
  },
  {
    id: "re_supply_chain_hack",
    title: "Supply Chain Vulnerability",
    description:
      "A critical zero-day vulnerability was disclosed in a widely used third-party software library. A patch is not yet available.",
    options: [
      {
        id: "re5_a",
        title: "Provisional Network Rules and Enhanced Monitoring",
        feedback:
          "Network traffic to affected services was restricted, and WAF rules were rigorously enforced. The risk was successfully mitigated.",
        impacts: { performance: -5000, riskResilience: 0, cultureAgility: -5, integrity: 15 },
      },
      {
        id: "re5_b",
        title: "Anticipate Patch Release",
        feedback:
          "Attackers exploited the system vulnerability during the night, resulting in significant operational disruption.",
        impacts: { performance: -20000, riskResilience: 0, cultureAgility: -15, integrity: -25 },
      },
      {
        id: "re5_c",
        title: "Initiate Full Server Shutdown",
        feedback:
          "The vulnerability was successfully contained; however, the zero-tolerance shutdown decision negatively impacted client operations.",
        impacts: { performance: -15000, riskResilience: 0, cultureAgility: -20, integrity: 0 },
      },
    ],
  },
  {
    id: "re_butterfly_cyber_attack",
    title: "Butterfly Effect: Severe Cyber Attack!",
    description: "Your decision in Phase 1 to 'Approve' a purely generic Information Security Policy without tailoring it to your organization's specific risks has returned to haunt you. Hackers exploited a critical overlooked vulnerability, launching a devastating ransomware attack. Your network is compromised!",
    options: [
      {
        id: "butterfly_a",
        title: "Pay the ransom immediately to avoid a public data leak.",
        feedback: "A desperate and unverified move. It costs an enormous amount of your budget, severely demotivates the team, and still counts as a major compliance failure.",
        impacts: { performance: -50000, riskResilience: 0, cultureAgility: -20, integrity: -30 },
      },
      {
        id: "butterfly_b",
        title: "Engage the Incident Response Team and isolate networks.",
        feedback: "You mitigated the spread, but the foundational lack of tailored policies made the recovery much slower. A hard lesson learned.",
        impacts: { performance: -15000, riskResilience: 0, cultureAgility: -5, integrity: -10 },
      },
      {
        id: "butterfly_c",
        title: "Inform regulatory bodies and stakeholders transparently.",
        feedback: "Honesty saved your reputation to some degree, but the financial and compliance hits are inevitable due to the poor foundational policy.",
        impacts: { performance: -5000, riskResilience: 0, cultureAgility: 5, integrity: -5 },
      }
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first_blood",
    title: "Initial Determination",
    description: "You have successfully completed the initial phase.",
    icon: "Star",
  },
  {
    id: "zero_trust",
    title: "Zero Trust Architect",
    description: "You have fully embraced the principle of 'never trust, always verify.'",
    icon: "ShieldAlert",
  },
  {
    id: "culture_builder",
    title: "Security Culture Evangelist",
    description: "You fostered a high level of compliance without compromising employee morale.",
    icon: "Users",
  },
  {
    id: "crisis_survivor",
    title: "Crisis Management Director",
    description: "You successfully navigated a high-risk incident.",
    icon: "Zap",
  },
  {
    id: "devsecops",
    title: "DevSecOps Catalyst",
    description:
      "You seamlessly integrated security without impeding development workflows.",
    icon: "CheckCircle",
  },
  {
    id: "zero_nc",
    title: "Zero Non-Conformities",
    description: "You successfully navigated the audit with zero non-conformities (Major/Minor).",
    icon: "Award",
  },
];

export const AUDIT_QUESTIONS = [
  {
    id: "q_1",
    annexRef: "Comprehensive Assessment",
    auditorDialogue:
      "I have conducted a thorough review of your processes. How does your organization integrate the 'Continuous Improvement (PDCA)' philosophy, central to ISO 27001, into its operational framework?",
    options: [
      {
        id: "q1_a",
        title: "Through proactive internal audits and ongoing risk analysis...",
        isCorrect: true,
        impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: 20 },
        feedback: "Appropriate evidence and methodology.",
      },
      {
        id: "q1_b",
        title: "By procuring advanced security solutions...",
        isCorrect: false,
        impacts: { performance: 0, riskResilience: 0, cultureAgility: 0, integrity: -20 },
        feedback: "Technology, in isolation, does not constitute continuous improvement.",
      },
    ],
  },
];
