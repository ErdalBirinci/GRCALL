import { RegionName, TechControlId } from "../context/GameContext";

export type UpgradeCategory = "Documentation/Policy" | "Technical Controls";

export interface UpgradeData {
  id: string;
  name: string;
  category: UpgradeCategory;
  description: string;
  cost: number; // Budget cost
  manpowerCost: number; // Manpower cost
  regionTargets: RegionName[] | "ALL";
  complianceBoost: number;
}

export interface EventConsequence {
  budget?: number;
  manpower?: number;
  reputation?: number;
  complianceEffects?: Partial<Record<RegionName, number>>;
  employeeDiscontent?: number;
}

export interface EventOption {
  id: string;
  text: string;
  requiredUpgradeId?: string; // Optional: Only available if this upgrade was purchased
  consequences: EventConsequence;
}

export interface GameEventData {
  id: string;
  title: string;
  description: string;
  options: EventOption[];
  mitigatedBy?: TechControlId;
}

export const UPGRADES: UpgradeData[] = [
  // Documentation/Policy
  {
    id: "upg_dpa_eu",
    name: "Standardized DPA Templates",
    category: "Documentation/Policy",
    description:
      "Draft standard Data Processing Agreements aligned with GDPR requirements.",
    cost: 15000,
    manpowerCost: 80,
    regionTargets: ["EU"],
    complianceBoost: 5,
  },
  {
    id: "upg_ropa_eu",
    name: "Article 30 RoPA Creation",
    category: "Documentation/Policy",
    description:
      "Comprehensive Record of Processing Activities for EU operations.",
    cost: 25000,
    manpowerCost: 150,
    regionTargets: ["EU"],
    complianceBoost: 8,
  },
  {
    id: "upg_ccpa_notice",
    name: "CCPA Privacy Notice Updates",
    category: "Documentation/Policy",
    description:
      'Update privacy notices with "Do Not Sell" opt-outs and state-specific rights.',
    cost: 10000,
    manpowerCost: 60,
    regionTargets: ["US"],
    complianceBoost: 5,
  },
  {
    id: "upg_hipaa_baa",
    name: "HIPAA BAA Framework",
    category: "Documentation/Policy",
    description:
      "Business Associate Agreement templates for healthcare clients in the US.",
    cost: 20000,
    manpowerCost: 100,
    regionTargets: ["US"],
    complianceBoost: 6,
  },
  {
    id: "upg_pdpa_consent",
    name: "APAC Consent Form Localization",
    category: "Documentation/Policy",
    description:
      "Localize consent forms for PDPA and regional APAC privacy laws.",
    cost: 18000,
    manpowerCost: 90,
    regionTargets: ["APAC"],
    complianceBoost: 6,
  },
  {
    id: "upg_sec_irp",
    name: "SEC-aligned Incident Response Plan",
    category: "Documentation/Policy",
    description:
      "Establish a 4-day disclosure framework for material cybersecurity incidents.",
    cost: 30000,
    manpowerCost: 120,
    regionTargets: ["US"],
    complianceBoost: 7,
  },
  {
    id: "upg_global_policy",
    name: "Unified Global Privacy Policy",
    category: "Documentation/Policy",
    description:
      "A master privacy policy harmonizing requirements across all operating regions.",
    cost: 50000,
    manpowerCost: 200,
    regionTargets: "ALL",
    complianceBoost: 4,
  },
  {
    id: "upg_ai_ethics",
    name: "AI Ethics & Governance Guidelines",
    category: "Documentation/Policy",
    description:
      "Internal policies for responsible AI usage, data scraping, and model training.",
    cost: 35000,
    manpowerCost: 150,
    regionTargets: "ALL",
    complianceBoost: 3,
  },
  {
    id: "upg_retention_policy",
    name: "Automated Data Retention Policy",
    category: "Documentation/Policy",
    description:
      "Formalize data lifecycle management and automated deletion schedules.",
    cost: 20000,
    manpowerCost: 100,
    regionTargets: "ALL",
    complianceBoost: 4,
  },
  {
    id: "upg_tia_eu",
    name: "Transfer Impact Assessments (TIA)",
    category: "Documentation/Policy",
    description:
      "Conduct TIAs to legally transfer data out of the EU post-Schrems II.",
    cost: 40000,
    manpowerCost: 180,
    regionTargets: ["EU"],
    complianceBoost: 10,
  },
  {
    id: "upg_employee_training",
    name: "Global Privacy Training Program",
    category: "Documentation/Policy",
    description:
      "Mandatory annual privacy and security awareness training for all staff.",
    cost: 15000,
    manpowerCost: 300,
    regionTargets: "ALL",
    complianceBoost: 5,
  },
  {
    id: "upg_vendor_risk",
    name: "Third-Party Vendor Risk Framework",
    category: "Documentation/Policy",
    description: "Standardize security questionnaires and vendor audits.",
    cost: 25000,
    manpowerCost: 160,
    regionTargets: "ALL",
    complianceBoost: 6,
  },
  {
    id: "upg_nis2_roadmap",
    name: "NIS2 Compliance Roadmap",
    category: "Documentation/Policy",
    description:
      "Gap analysis and roadmap for the EU NIS2 cybersecurity directive.",
    cost: 45000,
    manpowerCost: 200,
    regionTargets: ["EU"],
    complianceBoost: 7,
  },
  {
    id: "upg_eu_ai_act",
    name: "EU AI Act Assessment Framework",
    category: "Documentation/Policy",
    description:
      "Risk-tiering assessments for AI systems deployed in the European market.",
    cost: 60000,
    manpowerCost: 250,
    regionTargets: ["EU"],
    complianceBoost: 9,
  },
  {
    id: "upg_dsar_sop",
    name: "DSAR Standard Operating Procedure",
    category: "Documentation/Policy",
    description:
      "Manual runbooks to ensure 30-day turnaround on Data Subject Access Requests.",
    cost: 12000,
    manpowerCost: 80,
    regionTargets: "ALL",
    complianceBoost: 4,
  },

  // Technical Controls
  {
    id: "upg_tech_data_masking",
    name: "Dynamic Data Masking",
    category: "Technical Controls",
    description:
      "Mask PII in non-production environments and analytics dashboards.",
    cost: 60000,
    manpowerCost: 200,
    regionTargets: "ALL",
    complianceBoost: 6,
  },
  {
    id: "upg_tech_multi_tenant",
    name: "Logical Multi-Tenant Isolation",
    category: "Technical Controls",
    description:
      "Strict logical database separation to prevent cross-tenant data leaks.",
    cost: 100000,
    manpowerCost: 400,
    regionTargets: "ALL",
    complianceBoost: 8,
  },
  {
    id: "upg_tech_zero_trust",
    name: "Zero Trust Architecture",
    category: "Technical Controls",
    description:
      "Identity-aware proxy and continuous verification for internal networks.",
    cost: 150000,
    manpowerCost: 500,
    regionTargets: "ALL",
    complianceBoost: 12,
  },
  {
    id: "upg_tech_dsar_portal",
    name: "Automated DSAR Fulfillment Portal",
    category: "Technical Controls",
    description:
      "Self-service portal for users to download or delete their data.",
    cost: 80000,
    manpowerCost: 300,
    regionTargets: "ALL",
    complianceBoost: 7,
  },
  {
    id: "upg_tech_dlp",
    name: "Cloud Data Loss Prevention (DLP)",
    category: "Technical Controls",
    description:
      "Automated scanning to block PII/PHI from leaving corporate perimeters.",
    cost: 75000,
    manpowerCost: 150,
    regionTargets: "ALL",
    complianceBoost: 8,
  },
  {
    id: "upg_tech_hipaa_logs",
    name: "Immutable Audit Logging",
    category: "Technical Controls",
    description:
      "Tamper-proof infrastructure logs required for HIPAA and SOC2.",
    cost: 40000,
    manpowerCost: 120,
    regionTargets: ["US"],
    complianceBoost: 8,
  },
  {
    id: "upg_tech_eu_enclave",
    name: "EU Data Residency Enclave",
    category: "Technical Controls",
    description:
      "Physically host EU customer data entirely within Frankfurt data centers.",
    cost: 200000,
    manpowerCost: 600,
    regionTargets: ["EU"],
    complianceBoost: 15,
  },
  {
    id: "upg_tech_apac_storage",
    name: "APAC Local Data Storage",
    category: "Technical Controls",
    description:
      "Establish localized storage nodes in Singapore and Tokyo for APAC compliance.",
    cost: 120000,
    manpowerCost: 400,
    regionTargets: ["APAC"],
    complianceBoost: 10,
  },
  {
    id: "upg_tech_edr",
    name: "Endpoint Detection & Response (EDR)",
    category: "Technical Controls",
    description:
      "Next-gen antivirus and behavioral monitoring on all employee laptops.",
    cost: 50000,
    manpowerCost: 100,
    regionTargets: "ALL",
    complianceBoost: 5,
  },
  {
    id: "upg_tech_cmp",
    name: "Automated Consent Management (CMP)",
    category: "Technical Controls",
    description:
      "Implement dynamic cookie banners linked to actual tag manager suppression.",
    cost: 30000,
    manpowerCost: 80,
    regionTargets: "ALL",
    complianceBoost: 6,
  },
  {
    id: "upg_tech_mfa",
    name: "Hardware MFA Enforcement",
    category: "Technical Controls",
    description: "Mandate FIDO2 security keys for all privileged access.",
    cost: 45000,
    manpowerCost: 50,
    regionTargets: "ALL",
    complianceBoost: 7,
  },
  {
    id: "upg_tech_backups",
    name: "Offline Encrypted Backups",
    category: "Technical Controls",
    description:
      "Air-gapped backups to recover from ransomware without data loss.",
    cost: 65000,
    manpowerCost: 150,
    regionTargets: "ALL",
    complianceBoost: 5,
  },
  {
    id: "upg_tech_ssdlc",
    name: "SSDLC Pipeline Tooling",
    category: "Technical Controls",
    description:
      "Integrate SAST and DAST automated security testing into CI/CD pipelines.",
    cost: 55000,
    manpowerCost: 200,
    regionTargets: "ALL",
    complianceBoost: 6,
  },
  {
    id: "upg_tech_ai_bias",
    name: "AI Model Bias Testing Suite",
    category: "Technical Controls",
    description:
      "Automated evaluation pipelines for fairness and bias in machine learning models.",
    cost: 90000,
    manpowerCost: 300,
    regionTargets: ["EU", "US"],
    complianceBoost: 8,
  },
  {
    id: "upg_tech_network_segment",
    name: "Micro-segmentation",
    category: "Technical Controls",
    description:
      "Network-level isolation between production, staging, and corporate networks.",
    cost: 110000,
    manpowerCost: 350,
    regionTargets: "ALL",
    complianceBoost: 9,
  },
];

// Helper to generate events
const generateEvents = (): GameEventData[] => {
  const events: GameEventData[] = [];

  // Turn 1
  events.push({
    id: "evt_schrems_ii",
    title: "Schrems II Ruling Invalidates Privacy Shield",
    description:
      "The CJEU has struck down the Privacy Shield framework. Data transfers to the US are now under heavy scrutiny. Activists are filing complaints against companies relying on standard contractual clauses without supplementary measures.",
    options: [
      {
        id: "opt_schrems_ignore",
        text: "Wait and see (Status Quo)",
        consequences: { reputation: -5, complianceEffects: { EU: -10 } },
      },
      {
        id: "opt_schrems_tia",
        text: "Perform Transfer Impact Assessments (Requires TIA Policy)",
        requiredUpgradeId: "upg_tia_eu",
        consequences: {
          budget: -10000,
          reputation: +2,
          complianceEffects: { EU: +5 },
        },
      },
      {
        id: "opt_schrems_enclave",
        text: "Shift to EU Enclave (Requires EU Data Residency)",
        requiredUpgradeId: "upg_tech_eu_enclave",
        consequences: { reputation: +10, complianceEffects: { EU: +15 } },
      },
    ],
  });
  events.push({
    id: "evt_ransomware_apac",
    title: "Ransomware Attack on APAC Vendor",
    description:
      "A key HR vendor in Singapore was hit by ransomware. Some employee data might be compromised, but the vendor is downplaying the severity. Local authorities require notification if the data is at risk.",
    options: [
      {
        id: "opt_rw_pay",
        text: "Quietly help them pay the ransom",
        consequences: {
          budget: -200000,
          reputation: -10,
          complianceEffects: { APAC: -5 },
        },
      },
      {
        id: "opt_rw_notify",
        text: "Trigger breach notification protocols",
        consequences: {
          manpower: -150,
          reputation: +5,
          complianceEffects: { APAC: +2 },
        },
      },
      {
        id: "opt_rw_vendor_risk",
        text: "Audit vendor and isolate (Requires Vendor Risk Framework)",
        requiredUpgradeId: "upg_vendor_risk",
        consequences: {
          manpower: -50,
          budget: -10000,
          complianceEffects: { APAC: +5 },
        },
      },
    ],
  });
  events.push({
    id: "evt_sec_rules",
    title: "New SEC Cybersecurity Disclosure Rules",
    description:
      "The SEC now requires public companies to disclose material cybersecurity incidents within four business days. Your general counsel is panicking about board readiness.",
    options: [
      {
        id: "opt_sec_external",
        text: "Hire External Counsel to Draft Response",
        consequences: { budget: -75000, complianceEffects: { US: +5 } },
      },
      {
        id: "opt_sec_internal",
        text: "Draft internally with current resources",
        consequences: { manpower: -200, complianceEffects: { US: +2 } },
      },
      {
        id: "opt_sec_irp",
        text: "Activate SEC Incident Response Plan (Requires SEC IRP)",
        requiredUpgradeId: "upg_sec_irp",
        consequences: { reputation: +5, complianceEffects: { US: +10 } },
      },
    ],
  });

  // Generate the remaining 45 events procedurally or semi-procedurally to meet the 48 minimum.
  // We'll create robust generic events that shuffle impacts.

  const regions: RegionName[] = ["US", "EU", "APAC"];
  const scenarios = [
    {
      type: "Data Leak",
      desc: "A misconfigured cloud bucket exposed customer metadata.",
      budgetImpact: -50000,
      repImpact: -8,
      compImpact: -10,
    },
    {
      type: "Regulatory Audit",
      desc: "Regulators have launched a surprise compliance audit on your operations.",
      budgetImpact: -20000,
      repImpact: -2,
      compImpact: -5,
    },
    {
      type: "New State Law",
      desc: "A new comprehensive privacy law was passed, increasing regulatory burden.",
      budgetImpact: -10000,
      repImpact: 0,
      compImpact: -8,
    },
    {
      type: "Customer Demand",
      desc: "A major enterprise client refuses to sign the contract without enhanced security controls.",
      budgetImpact: 0,
      repImpact: +2,
      compImpact: 0,
    },
    {
      type: "Insider Threat",
      desc: "An employee downloaded sensitive reports before leaving for a competitor.",
      budgetImpact: -30000,
      repImpact: -5,
      compImpact: -5,
      mitigatedBy: "purview_dlp" as TechControlId,
    },
    {
      type: "Phishing Attack",
      desc: "A targeted phishing campaign compromised a C-suite executive's credentials.",
      budgetImpact: -60000,
      repImpact: -10,
      compImpact: -5,
      mitigatedBy: "entra_id" as TechControlId,
    },
    {
      type: "Ransomware Spore",
      desc: "Suspicious lateral movement detected across your endpoint fleet.",
      budgetImpact: -80000,
      repImpact: -15,
      compImpact: -10,
      mitigatedBy: "defender_xdr" as TechControlId,
    },
    {
      type: "Lost Device",
      desc: "A director lost their unencrypted personal phone containing board materials.",
      budgetImpact: -40000,
      repImpact: -8,
      compImpact: -5,
      mitigatedBy: "intune_mdm" as TechControlId,
    },
  ];

  for (let i = 4; i <= 48; i++) {
    const region = regions[i % 3];
    const scenario = scenarios[i % scenarios.length];

    let options: EventOption[] = [
      {
        id: `opt_${i}_1`,
        text: "Accept the risk and do nothing",
        consequences: {
          reputation: scenario.repImpact,
          complianceEffects: { [region]: scenario.compImpact },
        },
      },
      {
        id: `opt_${i}_2`,
        text: "Hire consultants to manage the crisis",
        consequences: {
          budget: -80000,
          reputation: Math.floor(scenario.repImpact / 2),
          complianceEffects: { [region]: Math.floor(scenario.compImpact / 2) },
        },
      },
      {
        id: `opt_${i}_3`,
        text: "Divert internal manpower to patch the gap",
        consequences: { manpower: -300, complianceEffects: { [region]: 0 } },
      },
    ];

    // Add required upgrades selectively
    if (scenario.type === "Data Leak") {
      options.push({
        id: `opt_${i}_4`,
        text: "Rely on Cloud DLP and Zero Trust to contain it",
        requiredUpgradeId: "upg_tech_zero_trust",
        consequences: { reputation: +5, complianceEffects: { [region]: +5 } },
      });
    }

    if (scenario.type === "Regulatory Audit") {
      options.push({
        id: `opt_${i}_5`,
        text: "Provide automated audit logs",
        requiredUpgradeId: "upg_tech_hipaa_logs",
        consequences: { reputation: +8, complianceEffects: { [region]: +10 } },
      });
    }

    events.push({
      id: `evt_generated_${i}`,
      title: `${region}: ${scenario.type} Incident`,
      description: `[Turn ${Math.ceil(i / 3)}] ${scenario.desc} The local privacy commissioner is monitoring the situation.`,
      options,
      mitigatedBy: scenario.mitigatedBy,
    });
  }

  return events;
};

export const EVENTS: GameEventData[] = generateEvents();
