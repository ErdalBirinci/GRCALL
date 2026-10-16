import { TechControlId } from '../context/GameContext';

export interface AuditQuestion {
  id: string;
  question: string;
  requiredUpgradeNames: string[];
  requiredTechIds: TechControlId[];
}

export const AUDIT_QUESTIONS: AuditQuestion[] = [
  {
    id: 'q_mfa',
    question: "Show me your access review logs and prove you enforce MFA for all users.",
    requiredUpgradeNames: ["Hardware MFA Enforcement"],
    requiredTechIds: ["entra_id"],
  },
  {
    id: 'q_isolation',
    question: "Prove your multi-tenant SaaS data isolation to prevent cross-tenant leaks.",
    requiredUpgradeNames: ["Logical Multi-Tenant Isolation", "Micro-segmentation"],
    requiredTechIds: [],
  },
  {
    id: 'q_dlp',
    question: "Show me how you protect personal data from leaving the corporate network.",
    requiredUpgradeNames: ["Cloud Data Loss Prevention (DLP)"],
    requiredTechIds: ["purview_dlp"],
  },
  {
    id: 'q_dsar',
    question: "Where are your standard procedures for fulfilling Data Subject Access Requests?",
    requiredUpgradeNames: ["DSAR Standard Operating Procedure", "Automated DSAR Fulfillment Portal"],
    requiredTechIds: [],
  },
  {
    id: 'q_sec_irp',
    question: "Provide evidence of an established framework for material cybersecurity incident disclosure.",
    requiredUpgradeNames: ["SEC-aligned Incident Response Plan"],
    requiredTechIds: [],
  },
  {
    id: 'q_ropa',
    question: "Show me your Article 30 Records of Processing Activities for EU operations.",
    requiredUpgradeNames: ["Article 30 RoPA Creation"],
    requiredTechIds: [],
  },
  {
    id: 'q_masking',
    question: "Demonstrate how you protect non-production environments from exposing PII.",
    requiredUpgradeNames: ["Dynamic Data Masking"],
    requiredTechIds: [],
  },
  {
    id: 'q_ssdlc',
    question: "Show me the results of your recent SAST and DAST automated security testing.",
    requiredUpgradeNames: ["SSDLC Pipeline Tooling"],
    requiredTechIds: [],
  },
  {
    id: 'q_backups',
    question: "Provide evidence of offline, encrypted backups to protect against ransomware.",
    requiredUpgradeNames: ["Offline Encrypted Backups"],
    requiredTechIds: [],
  },
  {
    id: 'q_edr',
    question: "Demonstrate endpoint protection and behavioral monitoring across your employee laptops.",
    requiredUpgradeNames: ["Endpoint Detection & Response (EDR)"],
    requiredTechIds: ["defender_xdr", "intune_mdm"],
  },
];
