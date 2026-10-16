import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';
import { jsPDF } from 'jspdf';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from 'recharts';
import { 
  ShieldCheck, AlertTriangle, Users, Save, FileText, HelpCircle, 
  Map, Sliders, Settings, TrendingUp, X, Check, ArrowRight,
  Shield, AlertCircle, PlayCircle, RefreshCw, CheckCircle2, ChevronRight,
  BookOpen, Award, Wallet, HeartPulse, Star, Grid, Clock, ShoppingCart
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import * as d3 from 'd3';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ----------------------
// DATA MODELS
// ----------------------

type GameDifficulty = 'Junior' | 'Standard' | 'CISO';

interface Impact {
  budget: number;
  motivation: number;
  compliance: number;
}

interface Option {
  id: string;
  text: string;
  feedback: string;
  impact: Impact;
}

type StepType = 'DOCUMENT' | 'COMMITTEE' | 'ACTION';

interface Scenario {
  id: string;
  phaseId: number;
  phaseTitle: string;
  stepType: StepType;
  title: string;
  requirement: string;
  context: string;
  documentDraft?: {
    docId: string;
    status: string;
    version: string;
    title: string;
    content: string;
    hint: string;
  };
  situation?: string;
  hint?: string;
  options: Option[];
}

interface DecisionHistory {
  scenarioTitle: string;
  scenarioRequirement: string;
  selectedOption: Option;
}

// ----------------------
// TYPES (Extensions)
// ----------------------

interface Crisis {
  id: string;
  title: string;
  description: string;
  options: Option[];
}

interface Upgrade {
  id: string;
  name: string;
  description: string;
  cost: number;
  effect: { compliance?: number; motivation?: number; };
  purchased: boolean;
}

// ----------------------
// DATA
// ----------------------

const GDPR_FACTS = [
  "Article 5 outlines the 7 key principles of GDPR: Lawfulness, fairness and transparency; Purpose limitation; Data minimisation; Accuracy; Storage limitation; Integrity and confidentiality; and Accountability.",
  "Article 17 grants the 'Right to be Forgotten', allowing data subjects to request the deletion of their personal data under certain circumstances.",
  "Article 33 requires data breaches to be reported to the supervisory authority within 72 hours of becoming aware of them.",
  "Article 37 mandates the designation of a Data Protection Officer (DPO) for public authorities and organizations engaged in large scale systematic monitoring.",
  "Article 32 requires organizations to implement appropriate technical and organisational measures to ensure a level of security appropriate to the risk.",
  "Article 20 introduces the right to data portability, allowing individuals to receive their personal data in a machine-readable format.",
  "Article 25 mandates 'Data Protection by Design and by Default', requiring data protection measures to be integrated into business processes."
];

// ----------------------
// CRISIS EVENTS
// ----------------------

const CRISIS_EVENTS: Crisis[] = [
  {
    id: "crisis_1",
    title: "⚠️ RANSOMWARE ATTACK",
    description: "A phishing email was clicked by an employee, locking down several key HR databases. Hackers demand payment.",
    options: [
      { id: "c1_o1", text: "Report to authorities immediately and lock systems", feedback: "Correct GDPR procedure (Article 33). You contained it, but lost some time and budget.", impact: { compliance: +10, budget: -20, motivation: -5 } },
      { id: "c1_o2", text: "Pay the ransom quietly to avoid PR disaster", feedback: "Massive GDPR violation! Covering up a breach leads to huge fines later.", impact: { compliance: -30, budget: -50, motivation: -10 } }
    ]
  },
  {
    id: "crisis_2",
    title: "⚠️ CUSTOMER COMPLAINT STORM",
    description: "A prominent influencer discovered your old newsletter un-subscribe button is broken. A social media storm ensues.",
    options: [
      { id: "c2_o1", text: "Issue public apology & fix it within 24h", feedback: "Good crisis management, but developers had to work overtime.", impact: { compliance: +5, budget: -5, motivation: -10 } },
      { id: "c2_o2", text: "Ignore it and wait for it to blow over", feedback: "The Supervisory Authority noticed. An investigation is opened.", impact: { compliance: -20, budget: 0, motivation: -5 } }
    ]
  },
  {
    id: "crisis_3",
    title: "⚠️ LOST LAPTOP",
    description: "A sales manager left their unencrypted laptop in a taxi. It contains a spreadsheet with 5,000 client contacts.",
    options: [
      { id: "c3_o1", text: "Notify all 5,000 clients and the DPA", feedback: "Mandatory under GDPR. Huge hit to reputation and budget, but compliance is maintained.", impact: { compliance: +15, budget: -25, motivation: -15 } },
      { id: "c3_o2", text: "Remotely wipe it and hope no one found it", feedback: "Risky! Remote wipe failed. You eventually had to report it late, causing fines.", impact: { compliance: -25, budget: -35, motivation: -10 } }
    ]
  }
];

// ----------------------
// UPGRADES
// ----------------------

const INITIAL_UPGRADES: Upgrade[] = [
  { id: "upg_1", name: "Data Mapping Software", description: "Automates data discovery. Gives +15 Compliance.", cost: 40, effect: { compliance: 15 }, purchased: false },
  { id: "upg_2", name: "Pizza Fridays", description: "Boosts team morale. Gives +20 Motivation.", cost: 15, effect: { motivation: 20 }, purchased: false },
  { id: "upg_3", name: "Advanced IAM Tools", description: "Identity & Access Management limits breaches. Gives +20 Compliance.", cost: 50, effect: { compliance: 20 }, purchased: false },
  { id: "upg_4", name: "Ergonomic Chairs", description: "Happy developers write secure code. Gives +15 Motivation.", cost: 25, effect: { motivation: 15 }, purchased: false },
];

// ----------------------
// SCENARIOS
// ----------------------

const SCENARIOS: Scenario[] = [
  {
    id: "gdpr_s1",
    phaseId: 1,
    phaseTitle: "PHASE 1",
    stepType: "DOCUMENT",
    title: "Principles of Data Processing",
    requirement: "GDPR Requirement: Personal data must be processed lawfully, fairly, and transparently.",
    context: "Article 5: Principles relating to processing of personal data",
    documentDraft: {
      docId: "ISMS-POL-001",
      status: "AWAITING APPROVAL",
      version: "v1.0-Draft",
      title: "DATA PROCESSING POLICY",
      content: "1. PURPOSE AND SCOPE\nThis policy outlines data processing guidelines.\n\n2. IMPLEMENTATION\n- We process data fairly.\n- We keep data safely.\n- We try to delete old data.",
      hint: "HINT: The policy lacks specific data minimization principles and strict retention periods."
    },
    options: [
      {
        id: "s1_o1",
        text: "Approve the draft policy as is.",
        feedback: "Approving a vague policy violates the accountability principle. Auditors will penalize this lack of detail.",
        impact: { budget: 0, motivation: 5, compliance: -15 }
      },
      {
        id: "s1_o2",
        text: "Reject and demand strict retention schedules.",
        feedback: "Correct. Data should not be kept longer than necessary (Storage Limitation).",
        impact: { budget: -5, motivation: -10, compliance: 25 }
      },
      {
        id: "s1_o3",
        text: "Hire external legal to rewrite it.",
        feedback: "Safe, but an expensive approach for a basic policy.",
        impact: { budget: -20, motivation: 0, compliance: 20 }
      }
    ]
  },
  {
    id: "gdpr_s2",
    phaseId: 1,
    phaseTitle: "PHASE 1",
    stepType: "COMMITTEE",
    title: "Record of Processing Activities (RoPA)",
    requirement: "GDPR Requirement: Organizations must maintain a detailed record of processing activities.",
    context: "Article 30: Records of processing activities",
    situation: "The CEO wants to delay the costly Data Mapping project because 'we already have an old Excel sheet'. The IT Director says updating it properly would take weeks of effort.",
    hint: "HINT: Article 30 requires comprehensive and up-to-date mapping of all PII flows across the organization.",
    options: [
      {
        id: "s2_o1",
        text: "Delay the mapping. Use the old Excel sheet.",
        feedback: "An outdated RoPA is a major non-compliance risk during an audit.",
        impact: { budget: 10, motivation: 10, compliance: -30 }
      },
      {
        id: "s2_o2",
        text: "Force all departments to manually map data this week.",
        feedback: "Highly compliant, but tanks employee motivation and productivity.",
        impact: { budget: 0, motivation: -25, compliance: 20 }
      },
      {
        id: "s2_o3",
        text: "Purchase automated data mapping software.",
        feedback: "Efficient and compliant, but uses significant budget.",
        impact: { budget: -30, motivation: 5, compliance: 25 }
      }
    ]
  },
  {
    id: "gdpr_s3",
    phaseId: 1,
    phaseTitle: "PHASE 1",
    stepType: "ACTION",
    title: "Data Breach Incident",
    requirement: "GDPR Requirement: Data breaches must be reported to the supervisory authority within 72 hours.",
    context: "Article 33: Notification of a personal data breach to the supervisory authority",
    situation: "Ransomware has encrypted the customer database. The CTO suggests paying the ransom quietly without notifying the regulators to avoid public embarrassment.",
    hint: "HINT: Concealing a breach that affects user rights inevitably leads to maximum tier fines under GDPR.",
    options: [
      {
        id: "s3_o1",
        text: "Notify the Supervisory Authority within 72h.",
        feedback: "Legally required. Good job covering your bases, though it brings immediate regulatory scrutiny.",
        impact: { budget: -10, motivation: -10, compliance: 30 }
      },
      {
        id: "s3_o2",
        text: "Pay the ransom and hide the incident.",
        feedback: "Catastrophic violation. If discovered, fines will be maximum (up to 4% global revenue).",
        impact: { budget: -40, motivation: -5, compliance: -50 }
      },
      {
        id: "s3_o3",
        text: "Wait a week to investigate fully before reporting.",
        feedback: "Violates the strict 72-hour deadline. You must notify without undue delay.",
        impact: { budget: -5, motivation: 0, compliance: -20 }
      }
    ]
  },
  {
    id: "gdpr_s4",
    phaseId: 2,
    phaseTitle: "PHASE 2",
    stepType: "COMMITTEE",
    title: "AI Feature Launch without DPIA",
    requirement: "GDPR Requirement: High-risk processing requires a Data Protection Impact Assessment.",
    context: "Article 35: Data protection impact assessment (DPIA)",
    situation: "The Product team is about to launch a new AI tool that automatically scans user emails to serve targeted ads. They haven't conducted a DPIA because 'marketing needs it live today'.",
    hint: "HINT: Automated processing of sensitive or large scale data necessitates a DPIA before deployment.",
    options: [
      {
        id: "s4_o1",
        text: "Halt the launch until a DPIA is completed.",
        feedback: "Correct. A DPIA is mandatory for high-risk automated processing.",
        impact: { budget: -5, motivation: -20, compliance: 25 }
      },
      {
        id: "s4_o2",
        text: "Approve the launch, but do a DPIA retroactively.",
        feedback: "Retroactive DPIAs defeat the purpose of the regulation and invite fines.",
        impact: { budget: 10, motivation: 10, compliance: -25 }
      },
      {
        id: "s4_o3",
        text: "Switch the feature to Opt-In consent and launch.",
        feedback: "A good compromise. Opt-in consent lowers the risk profile, but a DPIA is still technically recommended.",
        impact: { budget: -15, motivation: 0, compliance: 15 }
      }
    ]
  },
  {
    id: "gdpr_s5",
    phaseId: 2,
    phaseTitle: "PHASE 2",
    stepType: "DOCUMENT",
    title: "Appointing a DPO",
    requirement: "GDPR Requirement: The DPO must be independent and not have a conflict of interest.",
    context: "Article 38: Position of the data protection officer",
    documentDraft: {
      docId: "HR-APP-004",
      status: "DRAFT",
      version: "v2.1",
      title: "INTERNAL APPOINTMENT NOTICE",
      content: "We are pleased to announce that our VP of Marketing, Sarah Jones, has been appointed as the new Data Protection Officer (DPO).\n\nShe will continue her duties overseeing marketing analytics alongside her new DPO responsibilities.",
      hint: "HINT: The DPO cannot decide the purposes and means of processing (which a VP of Marketing does)."
    },
    options: [
      {
        id: "s5_o1",
        text: "Approve the appointment to save costs.",
        feedback: "Severe violation. The CMO has a direct conflict of interest regarding data use.",
        impact: { budget: 15, motivation: 0, compliance: -30 }
      },
      {
        id: "s5_o2",
        text: "Reject. Outsource the DPO role to a law firm.",
        feedback: "Ensures total independence but at a very high cost.",
        impact: { budget: -35, motivation: 5, compliance: 25 }
      },
      {
        id: "s5_o3",
        text: "Reject. Appoint an independent internal auditor.",
        feedback: "A proper internal appointment that avoids conflict of interest.",
        impact: { budget: -5, motivation: 0, compliance: 20 }
      }
    ]
  },
  {
    id: "gdpr_s6",
    phaseId: 2,
    phaseTitle: "PHASE 2",
    stepType: "ACTION",
    title: "International Data Transfers",
    requirement: "GDPR Requirement: Transferring personal data outside the EEA requires appropriate safeguards.",
    context: "Article 46: Transfers subject to appropriate safeguards",
    situation: "The engineering team wants to migrate the customer database to a cheaper cloud provider whose servers are located entirely in a country that lacks an adequacy decision from the EU.",
    hint: "HINT: You must implement Standard Contractual Clauses (SCCs) to ensure legal protection. Just moving data to save costs is dangerous.",
    options: [
      {
        id: "s6_o1",
        text: "Approve the migration to save cloud costs immediately.",
        feedback: "Severe violation. Transferring data without safeguards to non-adequate countries exposes the company to massive fines.",
        impact: { budget: 30, motivation: 10, compliance: -40 }
      },
      {
        id: "s6_o2",
        text: "Require Standard Contractual Clauses (SCCs) before migration.",
        feedback: "Correct. Implementing SCCs ensures compliance with Article 46 while allowing the cost-saving migration.",
        impact: { budget: -15, motivation: -5, compliance: 25 }
      },
      {
        id: "s6_o3",
        text: "Block the migration entirely. Keep servers in the EU.",
        feedback: "Safest route, but angers the engineering team and misses out on budget savings.",
        impact: { budget: -20, motivation: -20, compliance: 30 }
      }
    ]
  },
  {
    id: "gdpr_s7",
    phaseId: 3,
    phaseTitle: "PHASE 3",
    stepType: "ACTION",
    title: "Right to be Forgotten",
    requirement: "GDPR Requirement: Individuals have the right to have their personal data erased under certain conditions.",
    context: "Article 17: Right to erasure ('right to be forgotten')",
    situation: "A former customer has requested the deletion of all their account data, but our finance department says we must keep invoices for 7 years for tax reasons. The support team wants to delete everything to close the ticket quickly.",
    hint: "HINT: The right to erasure is not absolute. Legal obligations (like tax laws) override erasure requests for specific data.",
    options: [
      {
        id: "s7_o1",
        text: "Delete everything immediately to avoid complaints.",
        feedback: "Illegal. You just violated national tax laws by deleting financial records prematurely.",
        impact: { budget: -30, motivation: 10, compliance: -35 }
      },
      {
        id: "s7_o2",
        text: "Delete marketing data, but retain financial records.",
        feedback: "Perfect handling. You respected GDPR while adhering to financial legal obligations.",
        impact: { budget: -5, motivation: 5, compliance: 30 }
      },
      {
        id: "s7_o3",
        text: "Deny the request entirely since we have financial records.",
        feedback: "Violation. You cannot ignore the request for their marketing and profiling data just because one piece is required.",
        impact: { budget: 0, motivation: 0, compliance: -25 }
      }
    ]
  },
  {
    id: "gdpr_s8",
    phaseId: 3,
    phaseTitle: "PHASE 3",
    stepType: "COMMITTEE",
    title: "Consent for Profiling",
    requirement: "GDPR Requirement: Consent must be freely given, specific, informed and unambiguous.",
    context: "Article 4: Definitions and Article 7: Conditions for consent",
    situation: "The UI/UX team redesigned the cookie banner. They made the 'Accept All' button giant and green, while the 'Reject' button is hidden inside three layers of settings menus with gray text.",
    hint: "HINT: This is a textbook 'dark pattern'. Consent must be as easy to withdraw/reject as it is to give.",
    options: [
      {
        id: "s8_o1",
        text: "Launch it. Our marketing analytics will double!",
        feedback: "Major violation. Dark patterns invalidate consent, leading to potentially massive regulatory fines.",
        impact: { budget: 20, motivation: 15, compliance: -40 }
      },
      {
        id: "s8_o2",
        text: "Make 'Reject' and 'Accept' buttons equal in size and color.",
        feedback: "Excellent. This aligns with true, unambiguous, freely-given consent.",
        impact: { budget: -10, motivation: -10, compliance: 30 }
      },
      {
        id: "s8_o3",
        text: "Remove cookies altogether. No tracking allowed.",
        feedback: "Undeniably compliant, but destroying your marketing capabilities will severely hurt the business.",
        impact: { budget: -40, motivation: -30, compliance: 40 }
      }
    ]
  },
  {
    id: "gdpr_s9",
    phaseId: 3,
    phaseTitle: "PHASE 3",
    stepType: "DOCUMENT",
    title: "Vendor Management",
    requirement: "GDPR Requirement: Controllers must ensure processors offer sufficient guarantees to implement appropriate technical measures.",
    context: "Article 28: Processor",
    documentDraft: {
      docId: "VEND-AGR-099",
      status: "DRAFT",
      version: "v1.2",
      title: "VENDOR DATA PROCESSING AGREEMENT",
      content: "Supplier will process analytics data. Supplier promises to keep it secure.\nLiability for data breaches is capped at $5,000.\nSupplier may hire sub-processors as they see fit without notifying us.",
      hint: "HINT: Article 28 requires very specific obligations, including strict rules on sub-processors and breach notification."
    },
    options: [
      {
        id: "s9_o1",
        text: "Approve the DPA to close the software deal today.",
        feedback: "You've essentially waived your rights and violated GDPR vendor requirements. This is a massive risk.",
        impact: { budget: 10, motivation: 20, compliance: -35 }
      },
      {
        id: "s9_o2",
        text: "Reject. Mandate strict sub-processor rules and unlimited liability.",
        feedback: "A tough negotiation, but secures your compliance posture under Article 28.",
        impact: { budget: -15, motivation: -15, compliance: 25 }
      },
      {
        id: "s9_o3",
        text: "Hire external counsel to renegotiate the contract.",
        feedback: "Safe and compliant, but comes with a hefty legal bill.",
        impact: { budget: -25, motivation: 0, compliance: 20 }
      }
    ]
  },
  {
    id: "gdpr_s10",
    phaseId: 4,
    phaseTitle: "PHASE 4",
    stepType: "ACTION",
    title: "Subject Access Request (SAR)",
    requirement: "GDPR Requirement: Data subjects have the right to obtain a copy of their personal data within one month.",
    context: "Article 15: Right of access by the data subject",
    situation: "A prominent tech journalist just submitted a Subject Access Request (SAR) demanding all data your company holds on them. Your IT systems are fragmented, making data retrieval extremely difficult.",
    hint: "HINT: Ignoring the request or missing the one-month deadline, particularly from a journalist, will result in immediate escalation to the authorities.",
    options: [
      {
        id: "s10_o1",
        text: "Tell them we need a €50 admin fee before processing.",
        feedback: "Violation. SARs must generally be provided free of charge under GDPR.",
        impact: { budget: 5, motivation: 0, compliance: -30 }
      },
      {
        id: "s10_o2",
        text: "Mobilize the engineering team immediately to compile the data within 30 days.",
        feedback: "Correct, albeit resource-intensive. Meeting the 30-day deadline is mandatory.",
        impact: { budget: -20, motivation: -20, compliance: 25 }
      },
      {
        id: "s10_o3",
        text: "Send only the basic account profile data and close the ticket.",
        feedback: "Incomplete disclosure violates Article 15. They have a right to ALL their data.",
        impact: { budget: 0, motivation: 5, compliance: -25 }
      }
    ]
  },
  {
    id: "gdpr_s11",
    phaseId: 4,
    phaseTitle: "PHASE 4",
    stepType: "COMMITTEE",
    title: "Privacy by Design",
    requirement: "GDPR Requirement: Data protection principles must be integrated into the development of business processes.",
    context: "Article 25: Data protection by design and by default",
    situation: "The product team is building a new social feature. By default, user profiles will be public, their location broadcasted, and their friend lists searchable. Users can change this in settings if they find it.",
    hint: "HINT: Privacy by Default requires that the most privacy-friendly settings are the automatic default.",
    options: [
      {
        id: "s11_o1",
        text: "Launch as proposed. High engagement metrics are critical.",
        feedback: "Direct violation of Article 25. Privacy must be the default, not an opt-in afterthought.",
        impact: { budget: 20, motivation: 10, compliance: -40 }
      },
      {
        id: "s11_o2",
        text: "Change defaults to private. Users must actively opt-in to location/public sharing.",
        feedback: "Perfect compliance. This embodies the principle of Privacy by Default.",
        impact: { budget: -15, motivation: -10, compliance: 30 }
      },
      {
        id: "s11_o3",
        text: "Add a 10-page privacy policy to the registration screen.",
        feedback: "Long policies do not fix illegal defaults. This just creates legal noise.",
        impact: { budget: -5, motivation: -5, compliance: -20 }
      }
    ]
  },
  {
    id: "gdpr_s12",
    phaseId: 4,
    phaseTitle: "PHASE 4",
    stepType: "DOCUMENT",
    title: "Biometric Data Processing",
    requirement: "GDPR Requirement: Processing of biometric data for uniquely identifying a person is prohibited unless an exception applies.",
    context: "Article 9: Processing of special categories of personal data",
    documentDraft: {
      docId: "FAC-SEC-002",
      status: "DRAFT",
      version: "v1.0",
      title: "OFFICE SECURITY UPGRADE",
      content: "All employees must scan their fingerprints to enter the building. Fingerprint data will be stored on our central cloud server. Employees cannot opt-out.\nReason: Higher security.",
      hint: "HINT: Biometric data is 'Special Category' data. Forced consent for employees is invalid because of the power imbalance."
    },
    options: [
      {
        id: "s12_o1",
        text: "Approve the physical security upgrade.",
        feedback: "Severe violation. You cannot force employees to give biometric data under threat of losing building access.",
        impact: { budget: -10, motivation: -30, compliance: -45 }
      },
      {
        id: "s12_o2",
        text: "Provide a mandatory, non-biometric alternative (e.g., RFID keycards).",
        feedback: "Excellent. By providing a truly optional alternative, you respect Article 9.",
        impact: { budget: -20, motivation: 10, compliance: 35 }
      },
      {
        id: "s12_o3",
        text: "Store the fingerprints on local devices, not the cloud.",
        feedback: "Safer technically, but still violates the prohibition of forced biometric processing.",
        impact: { budget: -25, motivation: -10, compliance: -10 }
      }
    ]
  },
  {
    id: "gdpr_s13",
    phaseId: 5,
    phaseTitle: "PHASE 5",
    stepType: "COMMITTEE",
    title: "Children's Data Processing",
    requirement: "GDPR Requirement: Processing data of children requires verifiable parental consent.",
    context: "Article 8: Conditions applicable to child's consent in relation to information society services",
    situation: "Your company is launching an educational gaming app targeted at 10-year-olds. The app asks for the child's email address and location to 'improve gameplay'.",
    hint: "HINT: Children cannot legally consent to data processing under GDPR. Parents must provide verifiable consent.",
    options: [
      {
        id: "s13_o1",
        text: "Just add a checkbox 'I am over 16' and launch.",
        feedback: "Age-gating bypasses are heavily scrutinized and frequently fined. Not a verifiable method.",
        impact: { budget: 10, motivation: 5, compliance: -40 }
      },
      {
        id: "s13_o2",
        text: "Implement strict parental verification flows requiring an adult's credit card or ID.",
        feedback: "Compliant. Verifiable parental consent is mandatory for apps targeting minors.",
        impact: { budget: -30, motivation: -15, compliance: 40 }
      },
      {
        id: "s13_o3",
        text: "Remove location tracking, but keep asking for email.",
        feedback: "Still illegal without parental consent, even if you minimize some data points.",
        impact: { budget: -10, motivation: 0, compliance: -20 }
      }
    ]
  },
  {
    id: "gdpr_s14",
    phaseId: 5,
    phaseTitle: "PHASE 5",
    stepType: "ACTION",
    title: "Data Portability Request",
    requirement: "GDPR Requirement: Subjects have the right to receive their data in a structured, commonly used and machine-readable format.",
    context: "Article 20: Right to data portability",
    situation: "A power user is switching to your competitor and has requested all their playlist and history data to import into the competitor's system.",
    hint: "HINT: The data must be provided in a standard format (like JSON or CSV). You cannot trap the user mathematically or technically.",
    options: [
      {
        id: "s14_o1",
        text: "Send them 15,000 pages containing everything in a raw PDF file.",
        feedback: "Violation. A PDF is not a structured, machine-readable format.",
        impact: { budget: -5, motivation: 0, compliance: -30 }
      },
      {
        id: "s14_o2",
        text: "Build an export tool offering a clean ZIP file of JSON and CSV documents.",
        feedback: "Perfect compliance. This fulfills the requirement for machine-readable, commonly used formats.",
        impact: { budget: -25, motivation: -10, compliance: 30 }
      },
      {
        id: "s14_o3",
        text: "Deny the request to prevent customer churn to competitors.",
        feedback: "Gross violation of user rights. Data Lock-in is explicitly what Article 20 aims to prevent.",
        impact: { budget: 10, motivation: 0, compliance: -40 }
      }
    ]
  },
  {
    id: "gdpr_s15",
    phaseId: 5,
    phaseTitle: "PHASE 5",
    stepType: "ACTION",
    title: "Regulatory Audit Prep",
    requirement: "GDPR Requirement: The controller must be able to demonstrate compliance with the principles.",
    context: "Article 5(2): Accountability principle",
    situation: "The national Data Protection Authority (DPA) has announced a surprise audit of your company next week due to numerous consumer complaints. They want to see your RoPA, DPIAs, and breach logs.",
    hint: "HINT: Honesty and demonstrating 'best efforts' with a clear roadmap is better than forging documents.",
    options: [
      {
        id: "s15_o1",
        text: "Forge the missing documents this weekend.",
        feedback: "Catastrophic. Forging regulatory documents is criminal and will guarantee maximum fines.",
        impact: { budget: -20, motivation: -40, compliance: -60 }
      },
      {
        id: "s15_o2",
        text: "Present the current state honestly and provide a remediation roadmap.",
        feedback: "The best approach. DPAs appreciate transparency and accountability over deception.",
        impact: { budget: -10, motivation: 0, compliance: 35 }
      },
      {
        id: "s15_o3",
        text: "Deny the auditors entry to the building without a court order.",
        feedback: "DPAs have investigatory powers. Obstructing them usually leads to immediate punitive action.",
        impact: { budget: 0, motivation: 0, compliance: -50 }
      }
    ]
  }
];

const INITIAL_BUDGET = 200; // in thousands

// Risk Heatmap Data & Component
const RISK_DATA = [
  { category: 'Marketing', factor: 'Consent', riskScore: 85 },
  { category: 'Marketing', factor: 'Retention', riskScore: 60 },
  { category: 'Marketing', factor: 'Access', riskScore: 40 },
  { category: 'Marketing', factor: 'Transfers', riskScore: 70 },
  { category: 'HR', factor: 'Consent', riskScore: 30 },
  { category: 'HR', factor: 'Retention', riskScore: 90 },
  { category: 'HR', factor: 'Access', riskScore: 80 },
  { category: 'HR', factor: 'Transfers', riskScore: 20 },
  { category: 'IT', factor: 'Consent', riskScore: 10 },
  { category: 'IT', factor: 'Retention', riskScore: 50 },
  { category: 'IT', factor: 'Access', riskScore: 85 },
  { category: 'IT', factor: 'Transfers', riskScore: 75 },
  { category: 'Finance', factor: 'Consent', riskScore: 20 },
  { category: 'Finance', factor: 'Retention', riskScore: 60 },
  { category: 'Finance', factor: 'Access', riskScore: 95 },
  { category: 'Finance', factor: 'Transfers', riskScore: 15 },
];

function RiskHeatmap({ compliance }: { compliance: number }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    // Clear previous
    d3.select(containerRef.current).selectAll('*').remove();

    const margin = { top: 40, right: 30, bottom: 40, left: 100 };
    const width = 600 - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;

    const svg = d3.select(containerRef.current)
      .append("svg")
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const categories = Array.from(new Set(RISK_DATA.map(d => d.category)));
    const factors = Array.from(new Set(RISK_DATA.map(d => d.factor)));

    // Adjust data based on overall compliance just to make it a bit dynamic
    const data = RISK_DATA.map(d => ({
      ...d,
      riskScore: Math.max(0, Math.min(100, d.riskScore - Math.floor(compliance * 0.5)))
    }));

    const x = d3.scaleBand()
      .range([0, width])
      .domain(factors)
      .padding(0.05);

    svg.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x).tickSize(0))
      .select(".domain").remove();

    svg.selectAll(".tick text").attr("fill", "#697A84").attr("font-size", "12px").attr("font-weight", "600").attr("font-family", "Inter, sans-serif").attr("dy", "1em");
    
    const y = d3.scaleBand()
      .range([height, 0])
      .domain(categories)
      .padding(0.05);

    svg.append("g")
      .call(d3.axisLeft(y).tickSize(0))
      .select(".domain").remove();

    svg.selectAll(".tick text").attr("fill", "#2F3A44").attr("font-size", "13px").attr("font-weight", "700").attr("font-family", "Inter, sans-serif").attr("dx", "-0.5em");

    const colorScale = d3.scaleLinear<string>()
      .range(["#E8F8F5", "#FF6B6B"])
      .domain([0, 100]);

    // Tooltip
    const tooltip = d3.select(containerRef.current)
      .append("div")
      .style("opacity", 0)
      .attr("class", "absolute bg-slate-900 text-white p-3 rounded-lg text-xs font-bold pointer-events-none shadow-xl transform -translate-y-full -translate-x-1/2")
      .style("z-index", 100);

    svg.selectAll()
      .data(data, function(d: any) { return d.category + ':' + d.factor; })
      .join("rect")
      .attr("x", function(d) { return x(d.factor) || 0; })
      .attr("y", function(d) { return y(d.category) || 0; })
      .attr("rx", 6)
      .attr("ry", 6)
      .attr("width", x.bandwidth() )
      .attr("height", y.bandwidth() )
      .style("fill", function(d) { return colorScale(d.riskScore); })
      .style("stroke-width", 2)
      .style("stroke", "white")
      .on("mouseover", function(event, d) {
        d3.select(this)
          .style("stroke", "#2F3A44")
          .style("opacity", 1);
        
        tooltip.style("opacity", 1)
          .html(`${d.category} - ${d.factor}<br/>Risk Score: <span class="${d.riskScore > 60 ? 'text-red-400' : 'text-teal-400'}">${d.riskScore}%</span>`);
      })
      .on("mousemove", function(event) {
        const [xPos, yPos] = d3.pointer(event, containerRef.current);
        tooltip
          .style("left", (xPos) + "px")
          .style("top", (yPos - 10) + "px");
      })
      .on("mouseleave", function(event, d) {
        d3.select(this)
          .style("stroke", "white")
          .style("opacity", 1);
        tooltip.style("opacity", 0);
      });

  }, [compliance]);

  return <div ref={containerRef} className="relative d3-container w-full flex justify-center"></div>;
}

const DPIA_QUESTIONS = [
  { id: 'q1', type: 'text', text: 'Project Name', placeholder: 'e.g., AI Email Analyzer' },
  { id: 'q2', type: 'select', text: 'Nature of Data', options: ['General Personal Data', 'Sensitive/Special Category Data', 'Criminal Convictions Data'] },
  { id: 'q3', type: 'select', text: 'Automated Decision Making?', options: ['Yes', 'No'] },
  { id: 'q4', type: 'textarea', text: 'Describe the risk to data subjects', placeholder: 'Identify potential harms (e.g., discrimination, identity theft)...' },
  { id: 'q5', type: 'textarea', text: 'Mitigation measures', placeholder: 'How will you reduce the risks?' }
];

// ----------------------
// COMPONENTS
// ----------------------

const TICKER_MESSAGES = [
  "BREAKING: EU authorities issue record fine against tech giant for data misuse.",
  "MARKET: Survey shows 78% of consumers care deeply about their data privacy.",
  "SECURITY: Cybersecurity firm reports 200% increase in ransomware attacks.",
  "INDUSTRY: Data breaches cost companies an average of $4.35M this year.",
  "REPORT: Overly complex security policies cited as top productivity killer.",
  "NEWS: New regulation proposed affecting cross-border AI training data."
];

const playTone = (type: 'success' | 'error' | 'click' | 'start') => {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    if (type === 'success') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === 'error') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === 'start') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.4);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.1);
    }
  } catch (e) {}
};
export default function App() {
  const [gameState, setGameState] = useState<'welcome' | 'playing' | 'feedback' | 'gameover'>('playing');
  const [playerName, setPlayerName] = useState('Player');
  const [companyName, setCompanyName] = useState('Company');
  const [difficulty, setDifficulty] = useState<GameDifficulty>('Standard');
  const [budget, setBudget] = useState(INITIAL_BUDGET);
  const [motivation, setMotivation] = useState(80);
  const [compliance, setCompliance] = useState(25); // Starts low, needs improving
  const [points, setPoints] = useState(0);

  // Flow
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);
  
  // View state
  const [activeView, setActiveView] = useState<'scenario' | 'journal' | 'heatmap' | 'dpia' | 'roadmap' | 'stakeholders' | 'analytics' | 'shop'>('scenario');
  const [history, setHistory] = useState<DecisionHistory[]>([]);
  
  // DPIA Wizard state
  const [dpiaStep, setDpiaStep] = useState(0);
  const [dpiaAnswers, setDpiaAnswers] = useState<Record<string, string>>({});
  const [dpiaGenerated, setDpiaGenerated] = useState(false);

  // Tour Modal state
  const [showTourModal, setShowTourModal] = useState(true);

  // Facts Modal state
  const [showFactModal, setShowFactModal] = useState(false);
  const [currentFact, setCurrentFact] = useState(GDPR_FACTS[0]);

  // Roadmap state
  const [selectedRoadmapNode, setSelectedRoadmapNode] = useState<number | null>(null);

  // Upgrades state
  const [upgrades, setUpgrades] = useState<Upgrade[]>(INITIAL_UPGRADES);

  // Crisis state
  const [currentCrisis, setCurrentCrisis] = useState<Crisis | null>(null);

  // Timer state (Per-Scenario)
  const [scenarioTimeLeft, setScenarioTimeLeft] = useState<number>(45);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState === 'playing' && scenarioTimeLeft > 0 && !currentCrisis) {
      timer = setInterval(() => {
        setScenarioTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (scenarioTimeLeft === 0 && gameState === 'playing' && !currentCrisis) {
      // Time is up! Force random bad choice or standard penalty
      handleChoice({
        id: "timeout",
        text: "Time's up! A hasty decision was made.",
        feedback: "Failing to act quickly can be as bad as acting incorrectly.",
        impact: { compliance: -10, budget: -10, motivation: -5 }
      });
    }
    return () => clearInterval(timer);
  }, [gameState, scenarioTimeLeft, currentCrisis]);

  const scenario = SCENARIOS[currentScenarioIndex];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startGame = () => {
    if (!playerName.trim() || !companyName.trim()) return;
    playTone('start');
    setGameState('playing');
    setShowTourModal(true);
    setShowFactModal(false);
    setScenarioTimeLeft(difficulty === 'Junior' ? 60 : difficulty === 'CISO' ? 30 : 45);
    if (difficulty === 'Junior') {
      setBudget(250);
      setCompliance(40);
    } else if (difficulty === 'CISO') {
      setBudget(100);
      setCompliance(10);
      setMotivation(60);
    }
  };

  const handleExportDpia = () => {
    const doc = new jsPDF();
    const riskLevel = dpiaAnswers['q2'] === 'Sensitive/Special Category Data' ? 'HIGH RISK' : 'MODERATE RISK';
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("DATA PROTECTION IMPACT ASSESSMENT", 20, 20);
    
    doc.setFontSize(16);
    doc.setTextColor(100);
    doc.text("DPIA Report", 20, 30);
    
    doc.setDrawColor(200);
    doc.line(20, 35, 190, 35);
    
    doc.setTextColor(0);
    doc.setFontSize(12);
    
    let yPos = 45;
    const addSection = (title: string, content: string) => {
      doc.setFont("helvetica", "bold");
      doc.text(title, 20, yPos);
      yPos += 7;
      doc.setFont("helvetica", "normal");
      
      const splitContent = doc.splitTextToSize(content || 'N/A', 170);
      doc.text(splitContent, 20, yPos);
      yPos += splitContent.length * 7 + 5;
    };
    
    addSection("Project Name:", dpiaAnswers['q1'] || 'N/A');
    addSection("Nature of Data:", dpiaAnswers['q2'] || 'N/A');
    addSection("Automated Decision Making:", dpiaAnswers['q3'] || 'N/A');
    
    yPos += 5;
    doc.line(20, yPos, 190, yPos);
    yPos += 10;
    
    addSection("RISK IDENTIFICATION", dpiaAnswers['q4'] || 'No specific risks identified.');
    addSection("MITIGATION STRATEGY", dpiaAnswers['q5'] || 'No mitigations listed.');
    
    yPos += 5;
    doc.line(20, yPos, 190, yPos);
    yPos += 10;
    
    doc.setFont("helvetica", "bold");
    doc.text("CONCLUSION", 20, yPos);
    yPos += 7;
    doc.setFont("helvetica", "normal");
    const conclusionText = `Pending official DPO review. Provisional assessment indicates ${riskLevel}.`;
    doc.text(doc.splitTextToSize(conclusionText, 170), 20, yPos);
    
    doc.save("DPIA_Report.pdf");
  };

  const handleExportJournalPDF = () => {
    const doc = new jsPDF();
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("DPO DECISION JOURNAL", 20, 20);
    
    doc.setFontSize(16);
    doc.setTextColor(100);
    doc.text(`${playerName} - ${companyName}`, 20, 30);
    
    doc.setDrawColor(200);
    doc.line(20, 35, 190, 35);
    
    doc.setTextColor(0);
    doc.setFontSize(12);
    
    let yPos = 45;

    history.forEach((entry, idx) => {
      if (yPos > 260) {
        doc.addPage();
        yPos = 20;
      }

      doc.setFont("helvetica", "bold");
      doc.text(`Phase ${idx + 1}: ${entry.scenarioTitle}`, 20, yPos);
      yPos += 7;

      doc.setFont("helvetica", "normal");
      doc.setTextColor(100);
      const requirementStr = doc.splitTextToSize(entry.scenarioRequirement, 170);
      doc.text(requirementStr, 20, yPos);
      yPos += requirementStr.length * 7 + 3;

      doc.setTextColor(0);
      doc.setFont("helvetica", "bold");
      doc.text("Decision:", 20, yPos);
      doc.setFont("helvetica", "normal");
      const decisionStr = doc.splitTextToSize(entry.selectedOption.text, 140);
      doc.text(decisionStr, 45, yPos);
      yPos += decisionStr.length * 7 + 3;

      doc.setFont("helvetica", "bold");
      doc.text("Feedback:", 20, yPos);
      doc.setFont("helvetica", "italic");
      const feedbackStr = doc.splitTextToSize(entry.selectedOption.feedback, 140);
      doc.text(feedbackStr, 45, yPos);
      yPos += feedbackStr.length * 7 + 3;

      const impactStr = `Compliance: ${entry.selectedOption.impact.compliance > 0 ? '+' : ''}${entry.selectedOption.impact.compliance} | Budget: ${entry.selectedOption.impact.budget > 0 ? '+' : ''}${entry.selectedOption.impact.budget}k | Motivation: ${entry.selectedOption.impact.motivation > 0 ? '+' : ''}${entry.selectedOption.impact.motivation}`;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text(impactStr, 20, yPos);
      doc.setFontSize(12);

      yPos += 10;
      doc.setDrawColor(220);
      doc.line(20, yPos, 190, yPos);
      yPos += 10;
    });

    doc.save("DPO_Journal_Report.pdf");
  };

  const handleExportJournalCSV = () => {
    const headers = ['Phase', 'Title', 'Requirement', 'Decision', 'Feedback', 'Compliance Impact', 'Budget Impact', 'Motivation Impact'];
    
    const rows = history.map((entry, idx) => [
      `Phase ${idx + 1}`,
      `"${entry.scenarioTitle.replace(/"/g, '""')}"`,
      `"${entry.scenarioRequirement.replace(/"/g, '""')}"`,
      `"${entry.selectedOption.text.replace(/"/g, '""')}"`,
      `"${entry.selectedOption.feedback.replace(/"/g, '""')}"`,
      entry.selectedOption.impact.compliance.toString(),
      entry.selectedOption.impact.budget.toString(),
      entry.selectedOption.impact.motivation.toString()
    ]);
    
    const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'DPO_Journal_Report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleChoice = (option: Option) => {
    if (option.impact.compliance > 0) playTone('success');
    else playTone('error');

    setSelectedOption(option);
    setGameState('feedback');

    // Apply impacts
    setBudget(prev => Math.max(0, prev + option.impact.budget));
    setMotivation(prev => Math.min(100, Math.max(0, prev + option.impact.motivation)));
    setCompliance(prev => Math.min(100, Math.max(0, prev + option.impact.compliance)));
    
    // Calculate points based on compliance positive impact
    if (option.impact.compliance > 0) {
      setPoints(prev => prev + option.impact.compliance * 10);
      
      // Trigger confetti for good compliance choices
      if (option.impact.compliance >= 15) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#3CBDB0', '#3B82F6', '#FEFCFA']
        });
      }
    }

    // Add to history
    setHistory(prev => [...prev, {
      scenarioTitle: scenario.title,
      scenarioRequirement: scenario.requirement,
      selectedOption: option
    }]);
  };

  const nextScenario = () => {
    setSelectedOption(null);
    setScenarioTimeLeft(difficulty === 'Junior' ? 60 : difficulty === 'CISO' ? 30 : 45);

    // 25% chance of a crisis if there isn't one already and it's not the last scenario
    if (Math.random() < 0.25 && currentScenarioIndex < SCENARIOS.length - 1 && CRISIS_EVENTS.length > 0) {
      const randomCrisis = CRISIS_EVENTS[Math.floor(Math.random() * CRISIS_EVENTS.length)];
      setCurrentCrisis(randomCrisis);
      setGameState('playing');
      return;
    }

    if (currentScenarioIndex < SCENARIOS.length - 1) {
      setCurrentScenarioIndex(prev => prev + 1);
      setShowFactModal(true);
      setCurrentFact(GDPR_FACTS[Math.floor(Math.random() * GDPR_FACTS.length)]);
      setGameState('playing');
    } else {
      setGameState('gameover');
    }
  };

  const handleCrisisChoice = (option: Option) => {
    if (option.impact.compliance > 0) playTone('success');
    else playTone('error');

    setHistory(prev => [...prev, {
      scenarioTitle: currentCrisis?.title || "Crisis",
      scenarioRequirement: currentCrisis?.description || "",
      selectedOption: option
    }]);

    setBudget(prev => Math.max(0, prev + option.impact.budget));
    setMotivation(prev => Math.min(100, Math.max(0, prev + option.impact.motivation)));
    setCompliance(prev => Math.min(100, Math.max(0, prev + option.impact.compliance)));

    setCurrentCrisis(null);
    
    // Proceed to next regular scenario
    if (currentScenarioIndex < SCENARIOS.length - 1) {
      setCurrentScenarioIndex(prev => prev + 1);
      setShowFactModal(true);
      setCurrentFact(GDPR_FACTS[Math.floor(Math.random() * GDPR_FACTS.length)]);
      setGameState('playing');
    } else {
      setGameState('gameover');
    }
  };

  const restart = () => {
    setGameState('playing');
    setCurrentScenarioIndex(0);
    setBudget(INITIAL_BUDGET);
    setMotivation(80);
    setCompliance(25);
    setPoints(0);
    setHistory([]);
    setActiveView('scenario');
    setDpiaStep(0);
    setDpiaAnswers({});
    setDpiaGenerated(false);
    setScenarioTimeLeft(difficulty === 'Junior' ? 60 : difficulty === 'CISO' ? 30 : 45);
    setCurrentCrisis(null);
    setUpgrades(INITIAL_UPGRADES);
    setShowTourModal(true);
  };

  // Welcome Screen
  if (gameState === 'welcome') {
    return (
      <div className="min-h-screen halftone-bg flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute top-4 left-4 bg-red-600 text-white font-['Bangers'] text-xl px-4 py-1 border-3 border-black shadow-[3px_3px_0px_#111] rotate-[-3deg] z-20">
          ISSUE #1 • SPECIAL EDITION!
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-xl w-full game-box-yellow p-8 md:p-10 text-center relative z-10"
        >
          <div className="inline-block bg-white text-black font-['Bangers'] text-2xl px-6 py-1.5 border-3 border-black shadow-[3px_3px_0px_#111] mb-4 uppercase tracking-wider">
            GDPR COMPLIANCE SIMULATOR
          </div>

          <h1 className="text-5xl md:text-6xl game-title text-black mb-2 leading-none">
            DPO-CALYPSE NOW!
          </h1>

          <div className="speech-bubble p-4 my-6 text-left">
            <p className="text-base font-bold text-black leading-relaxed">
              "Welcome Agent! Your mission is to step into the shoes of Data Protection Officer (DPO). Can you save your company from catastrophic GDPR fines without bankrupting the team?!"
            </p>
          </div>

          <div className="space-y-4 mb-8 text-left">
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-black mb-1">DPO Agent Name</label>
              <input 
                type="text" 
                value={playerName}
                onChange={e => setPlayerName(e.target.value)}
                className="w-full bg-white border-3 border-black p-3 font-bold text-black rounded-xl shadow-[3px_3px_0px_#111] focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="Agent Name"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-black mb-1">Company / HQ Name</label>
              <input 
                type="text" 
                value={companyName}
                onChange={e => setCompanyName(e.target.value)}
                className="w-full bg-white border-3 border-black p-3 font-bold text-black rounded-xl shadow-[3px_3px_0px_#111] focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="Acme Corp"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-black mb-1">Difficulty Level</label>
              <div className="grid grid-cols-3 gap-2">
                {(['Junior', 'Standard', 'CISO'] as GameDifficulty[]).map(d => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDifficulty(d)}
                    className={cn(
                      "py-2 px-3 border-3 border-black font-black text-xs uppercase transition-all shadow-[2px_2px_0px_#111]",
                      difficulty === d ? "bg-cyan-300 text-black shadow-[3px_3px_0px_#111]" : "bg-white text-black hover:bg-slate-100"
                    )}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={startGame}
            className="w-full py-4 game-button bg-cyan-400 hover:bg-cyan-300 text-black text-2xl uppercase tracking-wider flex items-center justify-center gap-2 shadow-[4px_4px_0px_#111]"
          >
            START SIMULATION! BAM! <PlayCircle className="w-6 h-6" />
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // Game Over Screen
  if (gameState === 'gameover') {
    const isSuccess = compliance >= 70 && budget > 0 && motivation > 20;

    const earnedBadges = [];
    if (compliance >= 80) earnedBadges.push({ title: 'Privacy Guardian', desc: 'Achieved outstanding compliance.', icon: Award, color: 'text-black', bg: 'bg-emerald-300', border: 'border-black' });
    if (budget >= INITIAL_BUDGET * 0.7) earnedBadges.push({ title: 'Budget Master', desc: 'Maintained excellent financials.', icon: Wallet, color: 'text-black', bg: 'bg-yellow-300', border: 'border-black' });
    if (motivation >= 80) earnedBadges.push({ title: 'Morale Booster', desc: 'Kept the team highly motivated.', icon: HeartPulse, color: 'text-black', bg: 'bg-pink-300', border: 'border-black' });
    if (points >= 150) earnedBadges.push({ title: 'Data Expert', desc: 'Consistently made high-scoring choices.', icon: Star, color: 'text-black', bg: 'bg-cyan-300', border: 'border-black' });

    useEffect(() => {
      if (isSuccess) {
        const duration = 3 * 1000;
        const end = Date.now() + duration;
        const frame = () => {
          confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#3CBDB0', '#F39C12', '#EF4444', '#3B82F6']
          });
          confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#3CBDB0', '#F39C12', '#EF4444', '#3B82F6']
          });
          if (Date.now() < end) requestAnimationFrame(frame);
        };
        frame();
      }
    }, [isSuccess]);

    return (
      <div className="min-h-screen halftone-bg flex items-center justify-center p-6 font-sans relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={cn(
            "max-w-2xl w-full rounded-2xl p-8 md:p-10 border-4 border-black text-center relative z-10 shadow-[8px_8px_0px_#111]",
            isSuccess ? "bg-yellow-200" : "bg-red-100"
          )}
        >
           <div className="absolute -top-6 right-6 bg-red-600 text-white font-['Bangers'] text-xl px-6 py-1.5 border-3 border-black shadow-[3px_3px_0px_#111] rotate-6">
              {isSuccess ? "VICTORY! KABOOM!" : "GAME OVER! CRASH!"}
           </div>

           <motion.div 
             initial={{ scale: 0 }}
             animate={{ scale: 1 }}
             transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
             className={cn("mx-auto w-24 h-24 rounded-2xl border-3 border-black flex items-center justify-center mb-6 shadow-[4px_4px_0px_#111]", isSuccess ? "bg-emerald-300 text-black" : "bg-red-500 text-white")}
           >
              {isSuccess ? <ShieldCheck className="w-14 h-14 stroke-[2.5]" /> : <AlertTriangle className="w-14 h-14 stroke-[2.5]" />}
           </motion.div>
           <h1 className="text-5xl game-title text-black mb-4 tracking-tight">
             {isSuccess ? "AUDIT PASSED!" : "AUDIT FAILED!"}
           </h1>
           <p className="text-black font-bold text-lg mb-8 leading-relaxed px-4 bg-white p-4 border-2 border-black shadow-[2px_2px_0px_#111]">
             {isSuccess 
               ? `Congratulations DPO ${playerName}! You successfully guided ${companyName} through GDPR compliance without bankrupting the company!` 
               : `Unfortunately DPO ${playerName}, ${companyName} did not meet regulatory standards and suffered catastrophic fines!`}
           </p>

           {earnedBadges.length > 0 && (
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.4 }}
               className="mb-8 text-left"
             >
                <h3 className="text-xs font-black text-black uppercase tracking-widest mb-3 text-center bg-white border border-black inline-block px-3 py-1">Earned Badges</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {earnedBadges.map((badge, idx) => (
                    <motion.div 
                      whileHover={{ scale: 1.02 }}
                      key={idx} 
                      className="flex items-center gap-4 p-4 rounded-xl border-3 border-black bg-white shadow-[3px_3px_0px_#111] transition-all"
                    >
                      <div className={cn("w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#111]", badge.bg, badge.color)}>
                        <badge.icon className="w-6 h-6 stroke-[2.5]" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-black text-black text-base">{badge.title}</span>
                        <span className="text-xs font-bold text-slate-700 leading-snug">{badge.desc}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
             </motion.div>
           )}

           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.6 }}
             className="grid grid-cols-3 gap-4 mb-8"
           >
              <div className="bg-white p-4 rounded-xl border-3 border-black shadow-[3px_3px_0px_#111]">
                 <div className="text-black text-xs font-black uppercase tracking-wider mb-1">Compliance</div>
                 <div className={cn("text-2xl font-black", compliance >= 70 ? "text-emerald-700" : "text-red-600")}>{compliance}%</div>
              </div>
              <div className="bg-white p-4 rounded-xl border-3 border-black shadow-[3px_3px_0px_#111]">
                 <div className="text-black text-xs font-black uppercase tracking-wider mb-1">Budget Left</div>
                 <div className={cn("text-2xl font-black", budget > 0 ? "text-black" : "text-red-600")}>${budget}k</div>
              </div>
              <div className="bg-white p-4 rounded-xl border-3 border-black shadow-[3px_3px_0px_#111]">
                 <div className="text-black text-xs font-black uppercase tracking-wider mb-1">Total Points</div>
                 <div className="text-2xl font-black text-amber-600">{points}</div>
              </div>
           </motion.div>

           <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
               <motion.button 
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 onClick={restart}
                 className="game-button bg-cyan-400 hover:bg-cyan-300 text-black font-black py-4 px-8 text-xl inline-flex items-center justify-center gap-2 shadow-[4px_4px_0px_#111] w-full sm:w-auto"
               >
                 <RefreshCw className="w-5 h-5 stroke-[2.5]" /> START NEW MISSION
               </motion.button>
               {isSuccess && (
                 <motion.button 
                   whileHover={{ scale: 1.05 }}
                   whileTap={{ scale: 0.95 }}
                   onClick={() => {
                     const text = `
DPO-calypse Now - Audit Results
==========================================
Player: ${playerName}
Company: ${companyName}

Final Compliance: ${compliance}%
Remaining Budget: $${budget}k
Team Motivation: ${motivation}%
Total Score: ${points}

Result: PASSED ✅
Badges Earned: ${earnedBadges.map(b => b.title).join(', ') || 'None'}

Date: ${new Date().toLocaleDateString()}
                     `.trim();
                     const blob = new Blob([text], { type: 'text/plain' });
                     const url = URL.createObjectURL(blob);
                     const a = document.createElement('a');
                     a.href = url;
                     a.download = `GDPR_Certificate_${companyName.replace(/\s+/g, '_')}.txt`;
                     a.click();
                     URL.revokeObjectURL(url);
                   }}
                   className="game-button bg-white hover:bg-yellow-300 text-black font-black py-3.5 px-8 text-xl inline-flex items-center justify-center gap-2 shadow-[4px_4px_0px_#111] w-full sm:w-auto"
                 >
                   <FileText className="w-5 h-5 stroke-[2.5]" /> EXPORT CERTIFICATE
                 </motion.button>
               )}
           </div>
        </motion.div>
      </div>
    );
  }

  // Active Game UI
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#FEFCFA] font-sans text-slate-800">
      
      {/* Tour Modal */}
      <AnimatePresence>
      {showTourModal && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm halftone-bg"
        >
           <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20, rotate: -1 }}
              animate={{ scale: 1, opacity: 1, y: 0, rotate: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="w-full max-w-[600px] game-box-yellow p-8 md:p-10 relative overflow-hidden"
           >
              <div className="absolute -top-6 -right-6 bg-red-500 text-white font-['Bangers'] text-xl px-6 py-2 rotate-12 border-3 border-black shadow-[3px_3px_0px_#111]">
                 ZAP! BARK!
              </div>

              <div className="w-16 h-16 bg-white border-3 border-black rounded-xl flex items-center justify-center mb-6 shadow-[3px_3px_0px_#111]">
                 <Settings className="w-8 h-8 text-black" />
              </div>
              
              <h2 className="text-4xl game-title text-black mb-1">TOUR: HOW TO PLAY!</h2>
              <div className="text-xs font-black tracking-[0.2em] text-red-600 uppercase mb-6 bg-white inline-block px-2 py-0.5 border-2 border-black">MISSION BRIEFING</div>
              
              <div className="space-y-4 mb-8 text-black text-sm md:text-[15px] font-bold leading-relaxed">
                 <div className="flex gap-4 bg-white p-3 border-2 border-black shadow-[2px_2px_0px_#111]">
                    <div className="w-10 h-10 bg-cyan-200 border-2 border-black rounded-lg flex items-center justify-center shrink-0">
                       <Map className="w-5 h-5 text-black" />
                    </div>
                    <div>
                       <strong className="block text-black font-black uppercase text-base">1. Navigate the Roadmap</strong>
                       Face intense GDPR scenarios! Watch your countdown timer and compliance meter.
                    </div>
                 </div>
                 
                 <div className="flex gap-4 bg-white p-3 border-2 border-black shadow-[2px_2px_0px_#111]">
                    <div className="w-10 h-10 bg-amber-200 border-2 border-black rounded-lg flex items-center justify-center shrink-0">
                       <Wallet className="w-5 h-5 text-black" />
                    </div>
                    <div>
                       <strong className="block text-black font-black uppercase text-base">2. Balance Resources</strong>
                       Keep your Budget, Compliance, and Team Motivation high or face corporate doom!
                    </div>
                 </div>
                 
                 <div className="flex gap-4 bg-white p-3 border-2 border-black shadow-[2px_2px_0px_#111]">
                    <div className="w-10 h-10 bg-pink-200 border-2 border-black rounded-lg flex items-center justify-center shrink-0">
                       <Grid className="w-5 h-5 text-black" />
                    </div>
                    <div>
                       <strong className="block text-black font-black uppercase text-base">3. Use DPO Tools</strong>
                       Access Risk Heatmaps, DPO Journals, and DPIA Wizards from the top menu.
                    </div>
                 </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                   setShowTourModal(false);
                   setShowFactModal(true);
                   setCurrentFact(GDPR_FACTS[Math.floor(Math.random() * GDPR_FACTS.length)]);
                }}
                className="w-full py-4 game-button bg-cyan-400 hover:bg-cyan-300 text-black text-xl tracking-wider flex items-center justify-center gap-2"
              >
                LET'S GO! <PlayCircle className="w-5 h-5 ml-1" />
              </motion.button>
           </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* Fact Modal */}
      <AnimatePresence>
      {showFactModal && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm halftone-bg"
        >
           <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="w-full max-w-[500px] game-box-cyan p-8 relative"
           >
              <div className="w-16 h-16 bg-white border-3 border-black rounded-xl flex items-center justify-center mb-6 shadow-[3px_3px_0px_#111]">
                 <BookOpen className="w-8 h-8 text-black" />
              </div>
              <h2 className="text-3xl game-title text-black mb-1">DID YOU KNOW?!</h2>
              <div className="text-xs font-black tracking-widest text-red-600 uppercase mb-6 bg-white inline-block px-2 py-0.5 border-2 border-black">GDPR TRIVIA</div>
              <p className="text-[17px] font-bold text-black leading-relaxed mb-8 bg-white p-4 border-2 border-black shadow-[2px_2px_0px_#111]">
                {currentFact}
              </p>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowFactModal(false)}
                className="w-full py-4 game-button bg-yellow-400 hover:bg-yellow-300 text-black text-xl tracking-wider flex items-center justify-center gap-2"
              >
                BEGIN PHASE <ArrowRight className="w-5 h-5" />
              </motion.button>
           </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* Top Header */}
      <header className="h-20 bg-white border-b-3 border-black px-6 flex items-center justify-between shrink-0 z-20 shadow-[0_4px_0px_#111]">
        <div className="flex items-center gap-6">
          <div>
            <h1 className="text-xs font-black tracking-widest text-red-600 uppercase mb-0.5 bg-yellow-300 inline-block px-2 border border-black">DPO-calypse Now</h1>
            <h2 className="text-xl game-title text-black leading-none">{companyName} SECURITY</h2>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4 bg-amber-100 px-5 py-2 border-3 border-black shadow-[3px_3px_0px_#111]">
           <div className="flex flex-col border-r-2 border-black pr-5">
              <span className="text-[10px] font-black text-black uppercase tracking-widest flex items-center gap-1">
                 <Clock className="w-3.5 h-3.5 text-red-600" /> TIME LEFT
              </span>
              <span className={cn(
                 "text-base font-black tracking-tight mt-0.5 font-['Bangers']",
                 scenarioTimeLeft < 10 ? "text-red-600 animate-pulse" : "text-black"
              )}>
                 {formatTime(scenarioTimeLeft)}
              </span>
           </div>
           <div className="flex flex-col border-r-2 border-black pr-5">
              <span className="text-[10px] font-black text-black uppercase tracking-widest mb-1 flex items-center gap-1">
                 <Shield className="w-3.5 h-3.5 text-blue-600" /> LEVEL {difficulty === 'Junior' ? 1 : difficulty === 'Standard' ? 2 : 3}
              </span>
           </div>
           <div className="flex flex-col w-28">
              <div className="flex justify-between items-center mb-1">
                 <span className="text-[10px] font-black text-black uppercase">COMPLIANCE</span>
                 <span className="text-[10px] font-black text-black">{compliance}%</span>
              </div>
              <div className="w-full h-2 bg-white border-2 border-black overflow-hidden">
                 <div className="h-full bg-emerald-400 transition-all duration-700" style={{width: `${compliance}%`}}></div>
              </div>
           </div>
           <div className="flex flex-col w-28">
              <div className="flex justify-between items-center mb-1">
                 <span className="text-[10px] font-black text-black uppercase">SCORE</span>
                 <span className="text-[10px] font-black text-black">{Math.floor(points / 20)}%</span>
              </div>
              <div className="w-full h-2 bg-white border-2 border-black overflow-hidden">
                 <div className="h-full bg-cyan-400 transition-all duration-700" style={{width: `${Math.min(100, Math.floor(points / 20))}%`}}></div>
              </div>
           </div>
        </div>

        <div className="flex items-center gap-2">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveView(activeView === 'journal' ? 'scenario' : 'journal')}
            className={cn(
              "hidden lg:flex items-center gap-2 px-3 py-2 game-button text-xs",
              activeView === 'journal'
                ? "bg-yellow-300 text-black" 
                : "bg-white text-black"
            )}
          >
            <BookOpen className="w-4 h-4" /> JOURNAL
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveView(activeView === 'heatmap' ? 'scenario' : 'heatmap')}
            className={cn(
              "hidden lg:flex items-center gap-2 px-3 py-2 game-button text-xs",
              activeView === 'heatmap'
                ? "bg-yellow-300 text-black" 
                : "bg-white text-black"
            )}
          >
            <Grid className="w-4 h-4" /> HEATMAP
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveView(activeView === 'dpia' ? 'scenario' : 'dpia')}
            className={cn(
              "hidden lg:flex items-center gap-2 px-3 py-2 game-button text-xs",
              activeView === 'dpia'
                ? "bg-yellow-300 text-black" 
                : "bg-white text-black"
            )}
          >
            <HelpCircle className="w-4 h-4" /> DPIA WIZARD
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveView(activeView === 'roadmap' ? 'scenario' : 'roadmap')}
            className={cn(
              "hidden lg:flex items-center gap-2 px-3 py-2 game-button text-xs",
              activeView === 'roadmap'
                ? "bg-yellow-300 text-black" 
                : "bg-white text-black"
            )}
          >
            <Map className="w-4 h-4" /> ROADMAP
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveView(activeView === 'analytics' ? 'scenario' : 'analytics')}
            className={cn(
              "hidden lg:flex items-center gap-2 px-3 py-2 game-button text-xs",
              activeView === 'analytics'
                ? "bg-yellow-300 text-black" 
                : "bg-white text-black"
            )}
          >
            <TrendingUp className="w-4 h-4" /> STATS
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveView(activeView === 'stakeholders' ? 'scenario' : 'stakeholders')}
            className={cn(
              "hidden lg:flex items-center gap-2 px-3 py-2 game-button text-xs",
              activeView === 'stakeholders'
                ? "bg-yellow-300 text-black" 
                : "bg-white text-black"
            )}
          >
            <Users className="w-4 h-4" /> TEAM
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveView(activeView === 'shop' ? 'scenario' : 'shop')}
            className={cn(
              "hidden lg:flex items-center gap-2 px-3 py-2 game-button text-xs",
              activeView === 'shop'
                ? "bg-amber-300 text-black" 
                : "bg-white text-black"
            )}
          >
            <ShoppingCart className="w-4 h-4" /> TOOLKIT
          </motion.button>
          <motion.button whileHover={{ rotate: 90 }} whileTap={{ scale: 0.9 }} className="w-10 h-10 flex items-center justify-center game-button bg-white text-black">
            <Settings className="w-5 h-5" />
          </motion.button>

          <div className="ml-2 pl-3 border-l-2 border-black hidden xl:flex items-center gap-3">
             <div className="flex flex-col">
                <span className="text-[9px] font-black text-black uppercase tracking-widest bg-cyan-200 px-1 border border-black">PHASE</span>
                <span className="text-xs font-black text-black">{scenario.phaseId}. {scenario.phaseTitle}</span>
             </div>
          </div>
        </div>
      </header>

      <div className="h-8 bg-[#1D2A27] text-[#A2AEB6] text-xs font-medium flex items-center overflow-hidden whitespace-nowrap px-4 border-b border-[#111A18] relative shrink-0 z-20">
         <span className="font-bold text-[#3CBDB0] uppercase tracking-widest mr-4 shrink-0 bg-[#1D2A27] relative z-20 pr-4 shadow-[10px_0_10px_-2px_rgba(29,42,39,1)]">
            LATEST INTELLIGENCE
         </span>
         <div className="animate-marquee flex gap-12 min-w-max pr-12 relative">
            {[...TICKER_MESSAGES, ...TICKER_MESSAGES].map((msg, idx) => (
              <span key={idx} className="flex items-center gap-3">
                 <span className="w-1 h-1 bg-[#3CBDB0] rounded-full"></span> 
                 {msg}
              </span>
            ))}
         </div>
         <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#1D2A27] to-transparent pointer-events-none z-20"></div>
      </div>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Sidebar */}
        <aside className="w-[320px] bg-amber-50 border-r-3 border-black flex flex-col shrink-0 overflow-y-auto no-scrollbar z-10 shadow-[4px_0_0_#111] relative">
          
          <div className="p-6 pb-2">
             <h3 className="text-xs font-black text-black uppercase tracking-[0.2em] mb-4 bg-yellow-300 inline-block px-2 border-2 border-black">OPERATIONAL STATS</h3>
             
             <div className="flex flex-col gap-4">
                {/* Budget */}
                <div className="bg-white rounded-xl p-4 border-3 border-black shadow-[3px_3px_0px_#111]">
                   <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-black text-black uppercase flex items-center gap-1.5">
                        BUDGET <HelpCircle className="w-3.5 h-3.5 text-black" />
                      </span>
                      <span className={cn("text-xs font-black", budget < 50 ? "text-red-600 animate-pulse" : "text-black")}>
                        ${budget}.000 / ${INITIAL_BUDGET}k
                      </span>
                   </div>
                   <div className="h-3 w-full bg-white border-2 border-black overflow-hidden">
                      <div className={cn("h-full transition-all duration-700", budget < 50 ? "bg-red-500" : "bg-yellow-400")} style={{width: `${Math.min(100, (budget/INITIAL_BUDGET)*100)}%`}}></div>
                   </div>
                </div>

                {/* Motivation */}
                <div className="bg-white rounded-xl p-4 border-3 border-black shadow-[3px_3px_0px_#111]">
                   <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-black text-black uppercase flex items-center gap-1.5">
                        TEAM VIBE <HelpCircle className="w-3.5 h-3.5 text-black" />
                      </span>
                      <span className={cn("text-xs font-black", motivation < 40 ? "text-red-600 animate-pulse" : "text-black")}>
                        {motivation}%
                      </span>
                   </div>
                   <div className="h-3 w-full bg-white border-2 border-black overflow-hidden">
                      <div className={cn("h-full transition-all duration-700", motivation < 40 ? "bg-red-500" : "bg-pink-400")} style={{width: `${motivation}%`}}></div>
                   </div>
                </div>

                {/* Compliance Score */}
                <div className="bg-white rounded-xl p-4 border-3 border-black shadow-[3px_3px_0px_#111]">
                   <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-black text-black uppercase flex items-center gap-1.5">
                        COMPLIANCE <HelpCircle className="w-3.5 h-3.5 text-black" />
                      </span>
                      <span className={cn("text-xs font-black", compliance < 50 ? "text-red-600" : "text-black")}>
                        {compliance}%
                      </span>
                   </div>
                   <div className="h-3 w-full bg-white border-2 border-black overflow-hidden">
                      <div className={cn("h-full transition-all duration-700", compliance < 50 ? "bg-amber-400" : "bg-emerald-400")} style={{width: `${compliance}%`}}></div>
                   </div>
                </div>
             </div>
          </div>

          <div className="p-6 border-t-3 border-black mt-2">
             <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs font-black text-black uppercase tracking-[0.2em] bg-cyan-300 px-2 border-2 border-black">DAILY TASKS</h3>
                <span className="bg-yellow-300 text-black border-2 border-black font-black text-xs px-2 py-0.5 shadow-[2px_2px_0px_#111]">{points} PTS</span>
             </div>

             <motion.div 
               variants={{
                 hidden: { opacity: 0 },
                 show: { opacity: 1, transition: { staggerChildren: 0.05 } }
               }}
               initial="hidden"
               animate="show"
               className="flex flex-col gap-3"
             >
                {SCENARIOS.map((s, idx) => {
                  const isPast = idx < currentScenarioIndex;
                  const isCurrent = idx === currentScenarioIndex;

                  return (
                    <motion.div 
                      variants={{
                        hidden: { opacity: 0, x: -10 },
                        show: { opacity: 1, x: 0 }
                      }}
                      key={s.id} 
                      className={cn(
                      "p-3 border-2 border-black flex flex-col gap-1 transition-all shadow-[2px_2px_0px_#111]",
                      isCurrent ? "bg-yellow-200" : 
                      isPast ? "bg-white opacity-80" : "bg-white/50 opacity-40"
                    )}>
                       <div className="flex justify-between items-center">
                          <h4 className="text-xs font-black text-black line-clamp-1">{idx + 1}. {s.title}</h4>
                          {isPast && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                          {isCurrent && <span className="bg-red-500 text-white font-black text-[9px] px-1 py-0.5 border border-black shrink-0">ACTIVE</span>}
                       </div>
                    </motion.div>
                  );
                })}
             </motion.div>
          </div>

        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col items-center overflow-y-auto bg-[#FEFCFA] p-8 md:p-12 relative overflow-x-hidden">
          
          {activeView === 'heatmap' ? (
            <div className="max-w-[1000px] w-full animate-in fade-in slide-in-from-bottom-8 duration-500 pb-32">
               <div className="mb-8">
                  <div className="inline-flex items-center gap-2 bg-yellow-300 text-black font-['Bangers'] text-lg uppercase tracking-wider px-4 py-1 border-3 border-black shadow-[3px_3px_0px_#111] mb-4">
                     <Grid className="w-5 h-5" /> RISK HEATMAP PANEL
                  </div>
                  <h1 className="text-5xl game-title text-black mb-2">
                    CATEGORICAL RISK MATRIX
                  </h1>
                  <p className="text-base font-bold text-black leading-relaxed bg-white p-4 border-2 border-black shadow-[2px_2px_0px_#111]">
                    Visualize compliance risks across data categories to prioritize GDPR defensive measures!
                  </p>
               </div>
               <div className="game-box p-6 md:p-8">
                  <RiskHeatmap compliance={compliance} />
               </div>
            </div>
          ) : activeView === 'journal' ? (
            <div className="max-w-[840px] w-full animate-in fade-in slide-in-from-bottom-8 duration-500 pb-32">
               <div className="mb-8">
                  <div className="inline-flex items-center gap-2 bg-pink-300 text-black font-['Bangers'] text-lg uppercase tracking-wider px-4 py-1 border-3 border-black shadow-[3px_3px_0px_#111] mb-4">
                     <BookOpen className="w-5 h-5" /> DPO JOURNAL
                  </div>
                  <h1 className="text-5xl game-title text-black mb-2">
                    DECISION CHRONICLES
                  </h1>
                  <p className="text-base font-bold text-black leading-relaxed bg-white p-4 border-2 border-black shadow-[2px_2px_0px_#111]">
                    Review past decisions, auditor evaluations, and tactical consequences!
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 mt-6">
                     <button 
                       onClick={handleExportJournalPDF}
                       disabled={history.length === 0}
                       className="game-button bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 text-black font-black py-3 px-6 text-base flex items-center justify-center gap-2 shadow-[3px_3px_0px_#111]"
                     >
                        <FileText className="w-5 h-5 stroke-[2.5]" /> EXPORT PDF LOG
                     </button>
                     <button 
                       onClick={handleExportJournalCSV}
                       disabled={history.length === 0}
                       className="game-button bg-white hover:bg-yellow-200 disabled:opacity-50 text-black font-black py-3 px-6 text-base flex items-center justify-center gap-2 shadow-[3px_3px_0px_#111]"
                     >
                        <FileText className="w-5 h-5 stroke-[2.5]" /> EXPORT CSV DATA
                     </button>
                  </div>
               </div>
               
               <div className="flex flex-col gap-6">
                  {history.length === 0 ? (
                     <div className="game-box p-12 text-center flex flex-col items-center">
                        <div className="w-16 h-16 bg-yellow-300 border-3 border-black rounded-2xl flex items-center justify-center mb-4 shadow-[3px_3px_0px_#111]">
                           <FileText className="w-8 h-8 text-black" />
                        </div>
                        <h3 className="text-2xl font-['Bangers'] text-black mb-2">NO RECORDS YET!</h3>
                        <p className="font-bold text-black">Make tactical choices in the scenarios to build your decision history.</p>
                     </div>
                  ) : (
                     history.map((entry, idx) => (
                       <div key={idx} className="game-box p-6 md:p-8">
                          <div className="flex items-start justify-between mb-4 border-b-2 border-black pb-4">
                             <div>
                                <span className="text-xs font-black bg-yellow-300 border border-black px-2 py-0.5 text-black uppercase tracking-wider mb-1 inline-block">EPISODE {idx + 1}</span>
                                <h3 className="text-2xl font-['Bangers'] text-black">{entry.scenarioTitle}</h3>
                                <p className="text-xs font-bold text-slate-700">{entry.scenarioRequirement}</p>
                             </div>
                             <div className={cn(
                               "px-3 py-1 border-2 border-black font-['Bangers'] text-sm uppercase tracking-wider flex items-center gap-1.5 shadow-[2px_2px_0px_#111]",
                               entry.selectedOption.impact.compliance > 0 ? "bg-emerald-300 text-black" : "bg-red-400 text-white"
                             )}>
                               {entry.selectedOption.impact.compliance > 0 ? <Check className="w-4 h-4 stroke-[3]" /> : <X className="w-4 h-4 stroke-[3]" />}
                               {entry.selectedOption.impact.compliance > 0 ? "COMPLIANT" : "VIOLATION"}
                             </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-amber-50 p-4 border-2 border-black rounded-xl mb-4">
                             <div>
                                <span className="text-xs font-black uppercase text-black bg-cyan-200 border border-black px-1.5 py-0.5 inline-block mb-2">YOUR CHOICE</span>
                                <p className="text-black font-bold text-sm leading-snug">{entry.selectedOption.text}</p>
                             </div>
                             <div>
                                <span className="text-xs font-black uppercase text-black bg-pink-200 border border-black px-1.5 py-0.5 inline-block mb-2">AUDITOR VERDICT</span>
                                <p className="text-black font-bold text-sm italic leading-snug">{entry.selectedOption.feedback}</p>
                             </div>
                          </div>

                          <div className="flex flex-wrap gap-3">
                             <div className="flex items-center gap-2 bg-white px-3 py-1 border-2 border-black shadow-[2px_2px_0px_#111]">
                                <span className="text-xs font-black text-black uppercase">Compliance:</span>
                                <span className={cn("font-black text-sm", entry.selectedOption.impact.compliance > 0 ? "text-emerald-700" : "text-red-600")}>
                                  {entry.selectedOption.impact.compliance > 0 ? "+" : ""}{entry.selectedOption.impact.compliance}%
                                </span>
                             </div>
                             <div className="flex items-center gap-2 bg-white px-3 py-1 border-2 border-black shadow-[2px_2px_0px_#111]">
                                <span className="text-xs font-black text-black uppercase">Budget:</span>
                                <span className={cn("font-black text-sm", entry.selectedOption.impact.budget < 0 ? "text-red-600" : "text-black")}>
                                  {entry.selectedOption.impact.budget}$k
                                </span>
                             </div>
                             <div className="flex items-center gap-2 bg-white px-3 py-1 border-2 border-black shadow-[2px_2px_0px_#111]">
                                <span className="text-xs font-black text-black uppercase">Motivation:</span>
                                <span className={cn("font-black text-sm", entry.selectedOption.impact.motivation < 0 ? "text-red-600" : "text-black")}>
                                  {entry.selectedOption.impact.motivation > 0 ? "+" : ""}{entry.selectedOption.impact.motivation}%
                                </span>
                             </div>
                          </div>

                       </div>
                     ))
                  )}
               </div>
            </div>
          ) : activeView === 'dpia' ? (
            <div className="max-w-[840px] w-full animate-in fade-in slide-in-from-bottom-8 duration-500 pb-32">
               <div className="mb-8">
                  <div className="inline-flex items-center gap-2 bg-cyan-300 text-black font-['Bangers'] text-lg uppercase tracking-wider px-4 py-1 border-3 border-black shadow-[3px_3px_0px_#111] mb-4">
                     <HelpCircle className="w-5 h-5" /> DPIA WIZARD
                  </div>
                  <h1 className="text-5xl game-title text-black mb-2">
                    IMPACT ASSESSMENT WIZARD
                  </h1>
                  <p className="text-base font-bold text-black leading-relaxed bg-white p-4 border-2 border-black shadow-[2px_2px_0px_#111]">
                    Complete the assessment parameters to generate an official Data Protection Impact Assessment (DPIA) report!
                  </p>
               </div>
               
               <div className="game-box p-6 md:p-8">
                  {dpiaGenerated ? (
                    <div className="flex flex-col animate-in fade-in zoom-in-95 duration-500">
                      <div className="w-16 h-16 bg-cyan-300 border-3 border-black rounded-2xl flex items-center justify-center mb-6 self-center shadow-[4px_4px_0px_#111]">
                         <ShieldCheck className="w-10 h-10 text-black stroke-[2.5]" />
                      </div>
                      <h3 className="text-3xl font-['Bangers'] text-black text-center mb-6">DPIA ASSESSMENT COMPLETE!</h3>
                      <div className="bg-amber-50 border-3 border-black rounded-xl p-6 font-mono text-sm font-bold text-black mb-8 whitespace-pre-wrap shadow-[3px_3px_0px_#111]">
                        {`DATA PROTECTION IMPACT ASSESSMENT (DPIA)\n---\nProject Name: ${dpiaAnswers['q1'] || 'N/A'}\nNature of Data: ${dpiaAnswers['q2'] || 'N/A'}\nAutomated Decision Making: ${dpiaAnswers['q3'] || 'N/A'}\n\nRISK IDENTIFICATION\n${dpiaAnswers['q4'] || 'No specific risks identified.'}\n\nMITIGATION STRATEGY\n${dpiaAnswers['q5'] || 'No mitigations listed.'}\n\nCONCLUSION\nPending official DPO review. Provisional assessment indicates ${dpiaAnswers['q2'] === 'Sensitive/Special Category Data' ? 'HIGH RISK' : 'MODERATE RISK'}.`}
                      </div>
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button 
                          onClick={() => { setDpiaGenerated(false); setDpiaStep(0); setDpiaAnswers({}); }}
                          className="game-button bg-yellow-300 hover:bg-yellow-200 text-black font-black py-3 px-6 text-lg flex items-center justify-center gap-2 shadow-[3px_3px_0px_#111] w-full sm:w-auto"
                        >
                           <RefreshCw className="w-5 h-5 stroke-[2.5]" /> NEW DPIA FORM
                        </button>
                        <button 
                          onClick={handleExportDpia}
                          className="game-button bg-white hover:bg-cyan-200 text-black font-black py-3 px-6 text-lg flex items-center justify-center gap-2 shadow-[3px_3px_0px_#111] w-full sm:w-auto"
                        >
                           <FileText className="w-5 h-5 stroke-[2.5]" /> EXPORT PDF REPORT
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col">
                       <h3 className="text-2xl font-['Bangers'] text-black mb-6 flex items-center justify-between border-b-2 border-black pb-3">
                         QUESTION {dpiaStep + 1} OF {DPIA_QUESTIONS.length}
                         <span className="text-sm font-black text-black bg-yellow-300 border-2 border-black px-3 py-0.5 shadow-[2px_2px_0px_#111]">{Math.round(((dpiaStep) / DPIA_QUESTIONS.length) * 100)}% DONE</span>
                       </h3>
                       
                       <div className="mb-8">
                          <label className="block text-base font-black text-black mb-3">
                             {DPIA_QUESTIONS[dpiaStep].text}
                          </label>
                          {DPIA_QUESTIONS[dpiaStep].type === 'text' && (
                             <input 
                               type="text" 
                               value={dpiaAnswers[DPIA_QUESTIONS[dpiaStep].id] || ''}
                               onChange={e => setDpiaAnswers({...dpiaAnswers, [DPIA_QUESTIONS[dpiaStep].id]: e.target.value})}
                               className="w-full bg-white border-3 border-black rounded-xl px-4 py-3 text-black font-bold placeholder-slate-400 shadow-[3px_3px_0px_#111] focus:outline-none focus:ring-2 focus:ring-yellow-400"
                               placeholder={DPIA_QUESTIONS[dpiaStep].placeholder}
                             />
                          )}
                          {DPIA_QUESTIONS[dpiaStep].type === 'textarea' && (
                             <textarea 
                               value={dpiaAnswers[DPIA_QUESTIONS[dpiaStep].id] || ''}
                               onChange={e => setDpiaAnswers({...dpiaAnswers, [DPIA_QUESTIONS[dpiaStep].id]: e.target.value})}
                               className="w-full h-32 bg-white border-3 border-black rounded-xl px-4 py-3 text-black font-bold placeholder-slate-400 shadow-[3px_3px_0px_#111] focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none"
                               placeholder={DPIA_QUESTIONS[dpiaStep].placeholder}
                             />
                          )}
                          {DPIA_QUESTIONS[dpiaStep].type === 'select' && DPIA_QUESTIONS[dpiaStep].options && (
                             <div className="flex flex-col gap-3">
                                {DPIA_QUESTIONS[dpiaStep].options!.map((opt: string) => (
                                  <button 
                                    key={opt}
                                    onClick={() => setDpiaAnswers({...dpiaAnswers, [DPIA_QUESTIONS[dpiaStep].id]: opt})}
                                    className={cn(
                                      "w-full text-left px-5 py-3 border-3 border-black rounded-xl font-bold transition-all shadow-[3px_3px_0px_#111]",
                                      dpiaAnswers[DPIA_QUESTIONS[dpiaStep].id] === opt 
                                        ? "bg-cyan-300 text-black shadow-[4px_4px_0px_#111]" 
                                        : "bg-white text-black hover:bg-yellow-100"
                                    )}
                                  >
                                     <div className="flex items-center gap-3">
                                        <div className={cn(
                                          "w-5 h-5 rounded-full border-2 border-black flex items-center justify-center shrink-0",
                                          dpiaAnswers[DPIA_QUESTIONS[dpiaStep].id] === opt ? "bg-black" : "bg-white"
                                        )}>
                                           {dpiaAnswers[DPIA_QUESTIONS[dpiaStep].id] === opt && <div className="w-2 h-2 bg-yellow-300 rounded-full" />}
                                        </div>
                                        <span className="text-base">{opt}</span>
                                     </div>
                                  </button>
                                ))}
                             </div>
                          )}
                       </div>
                       
                       <div className="flex justify-between items-center pt-4 border-t-2 border-black">
                          <button 
                            disabled={dpiaStep === 0}
                            onClick={() => setDpiaStep(prev => prev - 1)}
                            className="game-button bg-white hover:bg-slate-100 disabled:opacity-30 text-black font-black px-6 py-2.5 text-base shadow-[2px_2px_0px_#111]"
                          >
                            PREVIOUS
                          </button>
                          
                          <button 
                            onClick={() => {
                               if (dpiaStep < DPIA_QUESTIONS.length - 1) {
                                  setDpiaStep(prev => prev + 1);
                               } else {
                                  setDpiaGenerated(true);
                               }
                            }}
                            className="game-button bg-yellow-300 hover:bg-yellow-200 text-black font-black py-2.5 px-8 text-lg flex items-center gap-2 shadow-[3px_3px_0px_#111]"
                          >
                            {dpiaStep < DPIA_QUESTIONS.length - 1 ? 'NEXT QUESTION' : 'GENERATE REPORT'} <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                          </button>
                       </div>
                    </div>
                  )}
               </div>
            </div>
          ) : activeView === 'roadmap' ? (
            <div className="max-w-[840px] w-full animate-in fade-in slide-in-from-bottom-8 duration-500 pb-32">
               <div className="mb-8">
                  <div className="inline-flex items-center gap-2 bg-emerald-300 text-black font-['Bangers'] text-lg uppercase tracking-wider px-4 py-1 border-3 border-black shadow-[3px_3px_0px_#111] mb-4">
                     <Map className="w-5 h-5" /> ROADMAP
                  </div>
                  <h1 className="text-5xl game-title text-black mb-2">
                    EPISODE JOURNEY
                  </h1>
                  <p className="text-base font-bold text-black leading-relaxed bg-white p-4 border-2 border-black shadow-[2px_2px_0px_#111]">
                    Track your path through every GDPR challenge episode!
                  </p>
               </div>
               
               <div className="relative border-l-4 border-black ml-6 mt-8">
                  {SCENARIOS.map((scen, idx) => {
                     const isCompleted = idx < currentScenarioIndex;
                     const isCurrent = idx === currentScenarioIndex;
                     const isFuture = idx > currentScenarioIndex;
                     const isSelected = selectedRoadmapNode === idx;
                     
                     return (
                        <div key={idx} className={cn("mb-8 ml-8 relative", isFuture ? "opacity-50" : "")}>
                           {/* Node Indicator */}
                           <button 
                              disabled={!isCompleted}
                              onClick={() => isCompleted && setSelectedRoadmapNode(isSelected ? null : idx)}
                              className={cn(
                                 "absolute -left-[45px] w-7 h-7 rounded-full border-3 border-black flex items-center justify-center top-1 transition-all z-10 shadow-[2px_2px_0px_#111]",
                                 isCompleted ? "bg-emerald-400 text-black cursor-pointer hover:scale-110" : 
                                 isCurrent ? "bg-yellow-300 text-black animate-pulse" : 
                                 "bg-white text-slate-400"
                              )}
                           >
                              {isCompleted && <Check className="w-4 h-4 stroke-[3]" />}
                              {isCurrent && <span className="w-3 h-3 bg-red-500 rounded-full border border-black" />}
                           </button>
                           
                           {/* Phase Overview */}
                           <div 
                              className={cn("game-box p-5 transition-all", isCompleted ? "cursor-pointer hover:bg-yellow-50" : "")}
                              onClick={() => isCompleted && setSelectedRoadmapNode(isSelected ? null : idx)}
                           >
                              <div className="flex items-center gap-3 mb-2">
                                 <span className="text-xs font-black uppercase bg-black text-white px-2 py-0.5 border border-black">
                                    EPISODE {idx + 1}
                                 </span>
                                 {isCurrent && (
                                    <span className="bg-red-500 text-white text-xs font-black px-2 py-0.5 border border-black uppercase tracking-wider animate-bounce">IN PROGRESS</span>
                                 )}
                                 {isCompleted && !isSelected && (
                                    <span className="bg-emerald-300 text-black text-xs font-black px-2 py-0.5 border border-black uppercase tracking-wider">COMPLETED</span>
                                 )}
                              </div>
                              <h3 className="text-2xl font-['Bangers'] text-black mb-1">
                                {scen.title}
                              </h3>
                              <p className="text-black font-bold text-xs leading-relaxed">{scen.requirement}</p>
                           </div>

                           {/* Expanded Details */}
                           {isSelected && history[idx] && (
                              <div className="mt-4 animate-in slide-in-from-top-4 fade-in duration-300">
                                 <div className="game-box-yellow p-6">
                                    <h4 className="text-xs font-black text-black uppercase tracking-widest mb-3 bg-white inline-block px-2 border border-black">
                                       HISTORICAL RECORD
                                    </h4>
                                    
                                    <div className="bg-white border-2 border-black rounded-xl p-4 mb-4 shadow-[2px_2px_0px_#111]">
                                       <h5 className="text-xs font-black text-black uppercase mb-1">DECISION MADE:</h5>
                                       <p className="text-black font-bold text-sm">
                                          {history[idx].selectedOption.text}
                                       </p>
                                    </div>

                                    <div className="grid grid-cols-3 gap-3 mb-4">
                                       <div className="bg-white border-2 border-black p-2 text-center shadow-[2px_2px_0px_#111]">
                                          <div className="text-[10px] font-black text-black uppercase">Compliance</div>
                                          <div className={cn("font-black text-base", history[idx].selectedOption.impact.compliance >= 0 ? "text-emerald-700" : "text-red-600")}>
                                             {history[idx].selectedOption.impact.compliance > 0 ? "+" : ""}{history[idx].selectedOption.impact.compliance}%
                                          </div>
                                       </div>
                                       <div className="bg-white border-2 border-black p-2 text-center shadow-[2px_2px_0px_#111]">
                                          <div className="text-[10px] font-black text-black uppercase">Budget</div>
                                          <div className={cn("font-black text-base", history[idx].selectedOption.impact.budget <= 0 ? "text-emerald-700" : "text-red-600")}>
                                             {history[idx].selectedOption.impact.budget < 0 ? "-" : "+"}${Math.abs(history[idx].selectedOption.impact.budget)}k
                                          </div>
                                       </div>
                                       <div className="bg-white border-2 border-black p-2 text-center shadow-[2px_2px_0px_#111]">
                                          <div className="text-[10px] font-black text-black uppercase">Motivation</div>
                                          <div className={cn("font-black text-base", history[idx].selectedOption.impact.motivation >= 0 ? "text-emerald-700" : "text-red-600")}>
                                             {history[idx].selectedOption.impact.motivation > 0 ? "+" : ""}{history[idx].selectedOption.impact.motivation}%
                                          </div>
                                       </div>
                                    </div>

                                    <div className="speech-bubble p-4">
                                       <p className="text-black font-bold text-xs italic">
                                          "{history[idx].selectedOption.feedback}"
                                       </p>
                                    </div>
                                 </div>
                              </div>
                           )}
                        </div>
                     );
                  })}
               </div>
            </div>
           ) : activeView === 'stakeholders' ? (
            <div className="max-w-[840px] w-full animate-in fade-in slide-in-from-bottom-8 duration-500 pb-32">
               <div className="mb-8">
                  <div className="inline-flex items-center gap-2 bg-pink-300 text-black font-['Bangers'] text-lg uppercase tracking-wider px-4 py-1 border-3 border-black shadow-[3px_3px_0px_#111] mb-4">
                     <Users className="w-5 h-5" /> STAKEHOLDERS
                  </div>
                  <h1 className="text-5xl game-title text-black mb-2">
                    KEY CAST & DEPARTMENTS
                  </h1>
                  <p className="text-base font-bold text-black leading-relaxed bg-white p-4 border-2 border-black shadow-[2px_2px_0px_#111]">
                    Monitor reactions and department morale across your executive squad!
                  </p>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* CEO / Board */}
                  <div className="game-box p-6 flex flex-col justify-between">
                     <div>
                        <div className="flex items-start justify-between mb-4">
                           <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-xl bg-yellow-300 border-2 border-black flex items-center justify-center font-['Bangers'] text-2xl text-black shadow-[2px_2px_0px_#111]">
                                 CEO
                              </div>
                              <div>
                                 <h3 className="font-['Bangers'] text-2xl text-black leading-none">CEO & BOARD</h3>
                                 <span className="text-[10px] font-black uppercase bg-black text-white px-1.5 py-0.5">EXECUTIVE</span>
                              </div>
                           </div>
                           <span className={cn("px-2 py-1 border-2 border-black font-['Bangers'] text-xs uppercase shadow-[2px_2px_0px_#111]", budget > 500 ? "bg-emerald-300 text-black" : "bg-red-400 text-white")}>
                              {budget > 500 ? 'SATISFIED' : 'CONCERNED'}
                           </span>
                        </div>
                        <div className="speech-bubble p-4 my-3 text-xs font-bold text-black italic">
                           "Compliance is crucial, but do NOT bankrupt the enterprise!"
                        </div>
                     </div>
                     <div className="pt-3 border-t-2 border-black mt-2 flex items-center justify-between">
                        <span className="text-xs font-black text-black uppercase">BUDGET FOCUS</span>
                        <div className="w-1/2 h-3 bg-white border-2 border-black overflow-hidden">
                           <div className={cn("h-full", budget > 500 ? "bg-emerald-400" : "bg-red-500")} style={{ width: `${Math.min(100, Math.max(0, (budget / 1000) * 100))}%` }}></div>
                        </div>
                     </div>
                  </div>

                  {/* CMO */}
                  <div className="game-box p-6 flex flex-col justify-between">
                     <div>
                        <div className="flex items-start justify-between mb-4">
                           <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-xl bg-cyan-300 border-2 border-black flex items-center justify-center font-['Bangers'] text-2xl text-black shadow-[2px_2px_0px_#111]">
                                 CMO
                              </div>
                              <div>
                                 <h3 className="font-['Bangers'] text-2xl text-black leading-none">CMO</h3>
                                 <span className="text-[10px] font-black uppercase bg-black text-white px-1.5 py-0.5">MARKETING</span>
                              </div>
                           </div>
                           <span className={cn("px-2 py-1 border-2 border-black font-['Bangers'] text-xs uppercase shadow-[2px_2px_0px_#111]", motivation > 60 ? "bg-emerald-300 text-black" : "bg-amber-300 text-black")}>
                              {motivation > 60 ? 'COOPERATIVE' : 'FRUSTRATED'}
                           </span>
                        </div>
                        <div className="speech-bubble p-4 my-3 text-xs font-bold text-black italic">
                           "Every extra pop-up lowers our conversions! Keep UX smooth!"
                        </div>
                     </div>
                     <div className="pt-3 border-t-2 border-black mt-2 flex items-center justify-between">
                        <span className="text-xs font-black text-black uppercase">TEAM MORALE</span>
                        <div className="w-1/2 h-3 bg-white border-2 border-black overflow-hidden">
                           <div className={cn("h-full", motivation > 60 ? "bg-emerald-400" : "bg-amber-400")} style={{ width: `${motivation}%` }}></div>
                        </div>
                     </div>
                  </div>

                  {/* CTO / IT */}
                  <div className="game-box p-6 flex flex-col justify-between">
                     <div>
                        <div className="flex items-start justify-between mb-4">
                           <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-xl bg-pink-300 border-2 border-black flex items-center justify-center font-['Bangers'] text-2xl text-black shadow-[2px_2px_0px_#111]">
                                 CTO
                              </div>
                              <div>
                                 <h3 className="font-['Bangers'] text-2xl text-black leading-none">CTO</h3>
                                 <span className="text-[10px] font-black uppercase bg-black text-white px-1.5 py-0.5">ENGINEERING</span>
                              </div>
                           </div>
                           <span className={cn("px-2 py-1 border-2 border-black font-['Bangers'] text-xs uppercase shadow-[2px_2px_0px_#111]", compliance > 50 && motivation > 40 ? "bg-emerald-300 text-black" : "bg-amber-300 text-black")}>
                              {compliance > 50 && motivation > 40 ? 'SUPPORTIVE' : 'OVERWHELMED'}
                           </span>
                        </div>
                        <div className="speech-bubble p-4 my-3 text-xs font-bold text-black italic">
                           "Give us clear technical specs and reasonable dev deadlines!"
                        </div>
                     </div>
                     <div className="pt-3 border-t-2 border-black mt-2 flex items-center justify-between">
                        <span className="text-xs font-black text-black uppercase">SYSTEM READINESS</span>
                        <div className="w-1/2 h-3 bg-white border-2 border-black overflow-hidden">
                           <div className={cn("h-full", compliance > 50 ? "bg-cyan-400" : "bg-amber-400")} style={{ width: `${Math.max(20, compliance)}%` }}></div>
                        </div>
                     </div>
                  </div>

                  {/* General Counsel / Legal */}
                  <div className="game-box p-6 flex flex-col justify-between">
                     <div>
                        <div className="flex items-start justify-between mb-4">
                           <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-xl bg-emerald-300 border-2 border-black flex items-center justify-center font-['Bangers'] text-2xl text-black shadow-[2px_2px_0px_#111]">
                                 LEGAL
                              </div>
                              <div>
                                 <h3 className="font-['Bangers'] text-2xl text-black leading-none">GENERAL COUNSEL</h3>
                                 <span className="text-[10px] font-black uppercase bg-black text-white px-1.5 py-0.5">LEGAL DEPT</span>
                              </div>
                           </div>
                           <span className={cn("px-2 py-1 border-2 border-black font-['Bangers'] text-xs uppercase shadow-[2px_2px_0px_#111]", compliance > 70 ? "bg-emerald-300 text-black" : "bg-red-400 text-white")}>
                              {compliance > 70 ? 'CONFIDENT' : 'ANXIOUS'}
                           </span>
                        </div>
                        <div className="speech-bubble p-4 my-3 text-xs font-bold text-black italic">
                           "Data breaches mean disaster. Follow GDPR to the letter!"
                        </div>
                     </div>
                     <div className="pt-3 border-t-2 border-black mt-2 flex items-center justify-between">
                        <span className="text-xs font-black text-black uppercase">LEGAL CONFIDENCE</span>
                        <div className="w-1/2 h-3 bg-white border-2 border-black overflow-hidden">
                           <div className={cn("h-full", compliance > 70 ? "bg-emerald-400" : compliance > 40 ? "bg-amber-400" : "bg-red-500")} style={{ width: `${compliance}%` }}></div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          ) : activeView === 'analytics' ? (
            <div className="max-w-[840px] w-full animate-in fade-in slide-in-from-bottom-8 duration-500 pb-32">
               <div className="mb-8">
                  <div className="inline-flex items-center gap-2 bg-yellow-300 text-black font-['Bangers'] text-lg uppercase tracking-wider px-4 py-1 border-3 border-black shadow-[3px_3px_0px_#111] mb-4">
                     <TrendingUp className="w-5 h-5" /> PERFORMANCE STATS
                  </div>
                  <h1 className="text-5xl game-title text-black mb-2">
                    SCORE TRAJECTORY
                  </h1>
                  <p className="text-base font-bold text-black leading-relaxed bg-white p-4 border-2 border-black shadow-[2px_2px_0px_#111]">
                    Track your compliance and budget performance over completed episodes!
                  </p>
               </div>

               {history.length === 0 ? (
                 <div className="game-box p-12 text-center">
                    <TrendingUp className="w-12 h-12 text-black mx-auto mb-4" />
                    <h3 className="text-2xl font-['Bangers'] text-black mb-2">NO PERFORMANCE DATA YET</h3>
                    <p className="font-bold text-black text-sm">Complete at least one episode to generate performance analytics chart.</p>
                 </div>
               ) : (
                 <div className="game-box p-6 md:p-8">
                   <h3 className="text-2xl font-['Bangers'] text-black mb-6 flex items-center gap-2">
                     <Grid className="w-6 h-6 text-black" /> COMPLIANCE VS BUDGET CHART
                   </h3>
                   <div className="h-[380px] w-full">
                     <ResponsiveContainer width="100%" height="100%">
                       <LineChart
                         data={history.reduce((acc, entry, index) => {
                           const prev = index === 0 ? { Compliance: 25, Budget: 200 } : acc[index - 1];
                           acc.push({
                             name: `P${index + 1}`,
                             Compliance: Math.min(100, Math.max(0, prev.Compliance + entry.selectedOption.impact.compliance)),
                             Budget: Math.max(0, prev.Budget + entry.selectedOption.impact.budget)
                           });
                           return acc;
                         }, [] as { name: string, Compliance: number, Budget: number }[])}
                         margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                       >
                         <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                         <XAxis 
                           dataKey="name" 
                           axisLine={false} 
                           tickLine={false} 
                           tick={{ fill: '#94A3B8', fontSize: 12 }} 
                           dy={10} 
                         />
                         <YAxis 
                           axisLine={false} 
                           tickLine={false} 
                           tick={{ fill: '#94A3B8', fontSize: 12 }} 
                         />
                         <RechartsTooltip 
                           contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                           cursor={{ stroke: '#CBD5E1', strokeWidth: 1, strokeDasharray: '3 3' }}
                         />
                         <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                         <Line 
                           type="monotone" 
                           dataKey="Compliance" 
                           stroke="#10B981" 
                           strokeWidth={3} 
                           dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} 
                           activeDot={{ r: 6, strokeWidth: 0, fill: '#10B981' }} 
                         />
                         <Line 
                           type="monotone" 
                           dataKey="Budget" 
                           stroke="#F59E0B" 
                           strokeWidth={3} 
                           dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} 
                           activeDot={{ r: 6, strokeWidth: 0, fill: '#F59E0B' }} 
                         />
                       </LineChart>
                     </ResponsiveContainer>
                   </div>
                 </div>
               )}
            </div>
          ) : activeView === 'shop' ? (
            <div className="max-w-[840px] w-full animate-in fade-in slide-in-from-bottom-8 duration-500 pb-32">
               <div className="mb-8">
                  <div className="inline-flex items-center gap-2 bg-cyan-300 text-black font-['Bangers'] text-lg uppercase tracking-wider px-4 py-1 border-3 border-black shadow-[3px_3px_0px_#111] mb-4">
                     <ShoppingCart className="w-5 h-5" /> DPO TOOLKIT SHOP
                  </div>
                  <h1 className="text-5xl game-title text-black mb-2">
                    POLICY UPGRADES & GEAR
                  </h1>
                  <p className="text-base font-bold text-black leading-relaxed bg-white p-4 border-2 border-black shadow-[2px_2px_0px_#111]">
                    Invest budget into permanent power-ups that boost compliance status and staff morale!
                  </p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {upgrades.map(upgrade => (
                    <div key={upgrade.id} className={cn("game-box p-6 flex flex-col justify-between transition-all", upgrade.purchased ? "bg-slate-100 opacity-70" : "bg-white")}>
                       <div>
                         <div className="flex justify-between items-start mb-3">
                           <h3 className="text-2xl font-['Bangers'] text-black leading-tight">{upgrade.name}</h3>
                           {!upgrade.purchased && (
                             <span className="bg-yellow-300 text-black font-black text-xs px-2.5 py-1 border-2 border-black shadow-[2px_2px_0px_#111] flex items-center gap-1 shrink-0">
                               <Wallet className="w-3.5 h-3.5" /> ${upgrade.cost}k
                             </span>
                           )}
                         </div>
                         <p className="text-black font-bold mb-6 text-xs leading-relaxed">{upgrade.description}</p>
                       </div>
                       
                       <button
                         onClick={() => {
                           if (budget >= upgrade.cost) {
                             playTone('success');
                             setBudget(prev => prev - upgrade.cost);
                             if (upgrade.effect.compliance) setCompliance(prev => Math.min(100, prev + upgrade.effect.compliance!));
                             if (upgrade.effect.motivation) setMotivation(prev => Math.min(100, prev + upgrade.effect.motivation!));
                             setUpgrades(prev => prev.map(u => u.id === upgrade.id ? { ...u, purchased: true } : u));
                           } else {
                             playTone('error');
                           }
                         }}
                         disabled={upgrade.purchased || budget < upgrade.cost}
                         className={cn("game-button w-full py-3 text-base font-black flex justify-center items-center gap-2",
                           upgrade.purchased 
                             ? "bg-emerald-300 text-black cursor-not-allowed opacity-80" 
                             : budget >= upgrade.cost 
                               ? "bg-yellow-300 hover:bg-yellow-200 text-black shadow-[3px_3px_0px_#111]" 
                               : "bg-slate-200 text-slate-500 cursor-not-allowed opacity-60"
                         )}
                       >
                         {upgrade.purchased ? <><Check className="w-5 h-5 stroke-[3]" /> OWNED GEAR</> : "BUY UPGRADE"}
                       </button>
                    </div>
                  ))}
               </div>
            </div>
          ) : (
            <motion.div 
              key={currentCrisis ? currentCrisis.id : currentScenarioIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="max-w-[840px] w-full pb-32"
            >
               {currentCrisis ? (
                 <div className="bg-red-50 border-2 border-red-200 rounded-3xl p-8 md:p-12 shadow-sm animate-in fade-in slide-in-from-bottom-4">
                   <div className="flex items-center gap-4 mb-6">
                     <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center shrink-0 animate-bounce">
                       <AlertTriangle className="w-8 h-8" />
                     </div>
                     <h1 className="text-3xl font-extrabold text-red-700 tracking-tight">{currentCrisis.title}</h1>
                   </div>
                   <p className="text-xl text-red-800 font-medium mb-10 leading-relaxed bg-white/50 p-6 rounded-2xl">
                     {currentCrisis.description}
                   </p>
                   
                   <div className="flex justify-between items-center mb-4">
                     <span className="text-sm font-bold text-red-600 tracking-widest uppercase">Take Action</span>
                     <div className="flex items-center gap-2 text-red-600 font-mono font-bold bg-white px-3 py-1 rounded-full text-sm">
                       <Clock className="w-4 h-4 animate-pulse" /> {formatTime(scenarioTimeLeft)}
                     </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {currentCrisis.options.map(option => (
                       <button
                         key={option.id}
                         onClick={() => handleCrisisChoice(option)}
                         className="group bg-white border border-red-100 p-6 rounded-2xl hover:border-red-400 hover:shadow-md transition-all text-left flex flex-col justify-between"
                       >
                         <span className="text-lg font-bold text-slate-800 mb-4 group-hover:text-red-700 transition-colors">{option.text}</span>
                         <div className="flex items-center gap-2 text-red-500 font-bold text-sm">
                           Select <ArrowRight className="w-4 h-4" />
                         </div>
                       </button>
                     ))}
                   </div>
                 </div>
               ) : (
                 <>
                   {/* Phase Progress Alert */}
                 <motion.div 
                   initial={{ opacity: 0, x: -20 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: 0.2 }}
                   className="bg-yellow-200 border-3 border-black rounded-xl p-4 mb-8 shadow-[3px_3px_0px_#111] flex items-start gap-4"
                 >
                    <div className="w-3 h-10 bg-red-600 border-2 border-black rounded shrink-0"></div>
                    <div className="flex-1 pt-0.5">
                       <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-black text-black uppercase tracking-widest bg-white px-2 border border-black">PHASE PROGRESS</span>
                          <X className="w-4 h-4 text-black cursor-pointer hover:text-red-600" />
                       </div>
                       <p className="text-sm font-black text-black">Follow the instructions and choose the best approach for this step.</p>
                    </div>
                 </motion.div>

             {/* Top Badge & Title */}
             <motion.div 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3 }}
               className="mb-8"
             >
                <div className="flex justify-between items-center mb-6">
                  <div className="inline-flex items-center gap-2 bg-[#E8F8F5] text-[#3CBDB0] font-bold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full">
                     <FileText className="w-3.5 h-3.5" /> SCENARIO {currentScenarioIndex + 1}: {scenario.stepType}
                  </div>
                  <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 font-bold font-mono text-sm uppercase px-3 py-1.5 rounded-full shadow-sm">
                     <Clock className="w-4 h-4 animate-pulse" /> {formatTime(scenarioTimeLeft)}
                  </div>
                </div>
                <h1 className="text-4xl md:text-5xl game-title text-black tracking-tight leading-tight mb-4">
                  {scenario.title}
                </h1>
                <p className="text-base font-bold text-black mb-6 bg-white p-4 border-2 border-black shadow-[2px_2px_0px_#111]">
                  {scenario.requirement}
                </p>
                
                {/* Context Box */}
                <div className="bg-amber-100 p-4 border-2 border-black shadow-[2px_2px_0px_#111] inline-flex">
                   <p className="text-black font-mono text-xs font-black uppercase">
                     CONTEXT: {scenario.context}
                   </p>
                </div>
             </motion.div>

             {/* Situation or Document Container */}
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: 0.4 }}
               className="bg-white rounded-2xl border-3 border-black shadow-[6px_6px_0px_#111] overflow-hidden relative mb-12"
             >
                {/* Accent Top Border */}
                <div className="h-3 w-full bg-yellow-400 border-b-3 border-black"></div>
                
                {scenario.documentDraft ? (
                    // Document View Layout
                    <div>
                      <div className="px-6 py-3 border-b-2 border-black flex items-center justify-between bg-cyan-100">
                         <div className="flex items-center gap-6">
                            <span className="text-xs font-black text-black flex items-center gap-2 uppercase tracking-widest">
                               <FileText className="w-4 h-4 text-black" /> CORPORATE DMS
                            </span>
                            <span className="text-xs font-black text-black">|</span>
                            <span className="text-xs font-mono font-black text-black bg-white px-2 py-0.5 border border-black">DOC-NO: {scenario.documentDraft.docId}</span>
                         </div>
                         <div className="flex items-center gap-4">
                            <span className="bg-yellow-300 text-black border border-black text-xs font-black px-2.5 py-0.5 uppercase tracking-wider">
                              {scenario.documentDraft.status}
                            </span>
                            <span className="text-xs font-mono font-black text-black">{scenario.documentDraft.version}</span>
                         </div>
                      </div>
                      <div className="p-10 md:p-14">
                         <h2 className="text-3xl game-title text-black text-center mb-8 tracking-tight">
                           {scenario.documentDraft.title}
                         </h2>
                         <div className="whitespace-pre-wrap text-base font-bold leading-relaxed text-black bg-amber-50 p-6 border-2 border-black">
                           {scenario.documentDraft.content}
                         </div>
                      </div>
                    </div>
                ) : (
                    // Situation View Layout
                    <div className="p-10 md:p-14">
                       <h2 className="text-2xl game-title text-black mb-6 flex items-center gap-3">
                         <AlertCircle className="w-6 h-6 text-red-600" /> CURRENT SITUATION UPDATE
                       </h2>
                       <p className="text-lg font-bold leading-relaxed text-black bg-amber-50 p-6 border-2 border-black">
                         {scenario.situation}
                       </p>
                    </div>
                )}

                {/* Hint Bar inside the document bottom */}
                {(scenario.documentDraft?.hint || scenario.hint) && (
                  <div className="m-6 bg-red-100 border-3 border-black rounded-xl p-4 flex gap-3 shadow-[3px_3px_0px_#111]">
                     <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
                     <p className="text-black text-sm font-black font-mono">
                       {scenario.documentDraft?.hint || scenario.hint}
                     </p>
                  </div>
                )}
             </motion.div>

             {/* Feedback State */}
             {gameState === 'feedback' && selectedOption && (
                <div className="bg-amber-50 p-8 rounded-2xl border-3 border-black shadow-[6px_6px_0px_#111] mb-12 animate-in slide-in-from-bottom-4">
                   <div className="flex gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border-3 border-black shadow-[2px_2px_0px_#111]",
                        selectedOption.impact.compliance > 0 ? "bg-yellow-300 text-black" : "bg-red-400 text-black"
                      )}>
                        {selectedOption.impact.compliance > 0 ? <Check className="w-6 h-6 stroke-[3]" /> : <X className="w-6 h-6 stroke-[3]" />}
                      </div>
                      <div>
                        <h4 className="text-xl game-title text-black mb-2">AUDITOR&apos;S ASSESSMENT</h4>
                        <p className="text-black font-bold mb-6 text-base leading-relaxed bg-white p-4 border-2 border-black">
                          {selectedOption.feedback}
                        </p>
                        
                        <div className="flex gap-4">
                           <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_#111]">
                              <span className="text-xs font-black text-black uppercase">Compliance</span>
                              <span className={cn("font-black text-sm", selectedOption.impact.compliance > 0 ? "text-emerald-700" : "text-red-600")}>
                                {selectedOption.impact.compliance > 0 ? "+" : ""}{selectedOption.impact.compliance}
                              </span>
                           </div>
                           <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_#111]">
                              <span className="text-xs font-black text-black uppercase">Budget</span>
                              <span className={cn("font-black text-sm", selectedOption.impact.budget < 0 ? "text-red-600" : "text-black")}>
                                {selectedOption.impact.budget}$k
                              </span>
                           </div>
                        </div>
                      </div>
                   </div>

                   <div className="mt-8 pt-6 border-t-2 border-black flex justify-end">
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={nextScenario}
                        className="bg-yellow-300 hover:bg-yellow-400 text-black border-3 border-black font-black py-3 px-8 rounded-xl transition-colors flex items-center gap-2 shadow-[4px_4px_0px_#111]"
                      >
                        Continue to Next Step <ArrowRight className="w-5 h-5 stroke-[3]" />
                      </motion.button>
                   </div>
                </div>
             )}

             {/* Decision Options */}
             {gameState === 'playing' && (
               <div className="relative">
                 {/* Decorative tooltip arrow pointing to decisions (like screenshot) */}
                 <motion.div 
                   initial={{ opacity: 0, y: -10 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.5 }}
                   className="absolute -top-16 right-4 bg-yellow-300 px-4 py-3 rounded-xl border-3 border-black shadow-[3px_3px_0px_#111] z-10 animate-bounce"
                 >
                    <div className="flex items-center gap-2 mb-1">
                       <CheckCircle2 className="w-4 h-4 text-black stroke-[3]" />
                       <span className="text-[10px] font-black text-black uppercase tracking-widest">Auditor&apos;s Note</span>
                    </div>
                    <p className="text-xs font-black text-black">Make your decision below.</p>
                    <div className="absolute -bottom-2 right-8 w-4 h-4 bg-yellow-300 border-b-3 border-r-3 border-black transform rotate-45"></div>
                 </motion.div>

                 <h3 className="text-xs font-black text-black uppercase tracking-widest mb-4">Decision Buttons</h3>
                 <motion.div 
                   variants={{
                     hidden: { opacity: 0 },
                     show: { opacity: 1, transition: { staggerChildren: 0.1 } }
                   }}
                   initial="hidden"
                   animate="show"
                   className="flex flex-col gap-4"
                 >
                   {scenario.options.map((opt) => (
                     <motion.button
                       variants={{
                         hidden: { opacity: 0, x: -20 },
                         show: { opacity: 1, x: 0 }
                       }}
                       whileHover={{ scale: 1.02, backgroundColor: "#fafafa" }}
                       whileTap={{ scale: 0.98 }}
                       key={opt.id}
                       onClick={() => handleChoice(opt)}
                       className="group text-left p-6 bg-white border-3 border-black rounded-2xl shadow-[4px_4px_0px_#111] hover:shadow-[6px_6px_0px_#111] transition-all flex items-center justify-between"
                     >
                        <span className="font-black text-black text-base transition-colors pr-6">
                           {opt.text}
                        </span>
                        <div className="w-10 h-10 rounded-xl border-2 border-black bg-cyan-200 flex items-center justify-center shrink-0 group-hover:bg-yellow-300 group-hover:rotate-12 transition-all shadow-[2px_2px_0px_#111]">
                           <ChevronRight className="w-5 h-5 text-black stroke-[3]" />
                        </div>
                     </motion.button>
                   ))}
                 </motion.div>
               </div>
             )}
             </>
             )}

          </motion.div>
          )}
        </main>
      </div>

    </div>
  );
}
