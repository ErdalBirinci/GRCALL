import { CharacterId } from '../types';

export type ComplianceImpactLevel = 'optimal' | 'acceptable' | 'suboptimal' | 'critical_failure';

export interface DecisionOption {
  id: string;
  label: string;
  summary: string;
  consequenceTitle: string;
  consequenceDetails: string;
  complianceImpact: ComplianceImpactLevel;
  scoreBonus: number;
  timeImpactDays: number; // 0 = no delay, >0 = audit delay
  nistRef: string;
}

export interface DecisionNode {
  id: string;
  episodeId: number;
  panelIndex: number;
  title: string;
  subtitle: string;
  dilemma: string;
  speakerId: CharacterId;
  options: DecisionOption[];
  defaultOptionId: string;
}

export const DECISION_NODES: DecisionNode[] = [
  {
    id: 'dec_ch1_fips199',
    episodeId: 1,
    panelIndex: 2,
    title: 'FIPS 199 System Categorization',
    subtitle: 'Defining Cloud Shield Data Sensitivity Baseline',
    dilemma: 'Cloud Shield processes veteran healthcare analytics and PII. How should Agent Alex categorize the system under FIPS 199?',
    speakerId: 'vance',
    defaultOptionId: 'opt_ch1_mod',
    options: [
      {
        id: 'opt_ch1_mod',
        label: 'Select FedRAMP Moderate Baseline (325 Controls)',
        summary: 'Classify as Moderate (C:Mod, I:Mod, A:Mod) matching VA medical & PII risk guidelines.',
        consequenceTitle: 'PERFECT CATEGORIZATION MATCH',
        consequenceDetails: 'VA Procurement and CISO accept the package immediately. Assessment proceeds smoothly without scope revisions.',
        complianceImpact: 'optimal',
        scoreBonus: 25,
        timeImpactDays: 0,
        nistRef: 'FIPS PUB 199 / NIST SP 800-60'
      },
      {
        id: 'opt_ch1_low',
        label: 'Attempt LiS-SaaS Low Baseline Exemption',
        summary: 'Try to qualify as Low-Impact SaaS to reduce security documentation.',
        consequenceTitle: 'PACKAGE REJECTED AT INTAKE',
        consequenceDetails: 'VA Security Officers reject the Low baseline because loss of veteran PII carries Moderate impact. Requires complete SSP rewrite.',
        complianceImpact: 'suboptimal',
        scoreBonus: 5,
        timeImpactDays: 45,
        nistRef: 'FedRAMP TailORED (LiS-SaaS)'
      },
      {
        id: 'opt_ch1_high',
        label: 'Over-Classify as FedRAMP High (421 Controls)',
        summary: 'Apply High baseline controls to ensure maximum possible federal coverage.',
        consequenceTitle: 'OVER-ENGINEERING DELAY',
        consequenceDetails: 'Unnecessary High controls (e.g. physical dual-custody HSMs) strain engineering resources, adding 90 days to release timeline.',
        complianceImpact: 'acceptable',
        scoreBonus: 10,
        timeImpactDays: 90,
        nistRef: 'NIST SP 800-53 High Baseline'
      }
    ]
  },
  {
    id: 'dec_ch2_pathway',
    episodeId: 2,
    panelIndex: 2,
    title: 'Authorization Pathway Strategy',
    subtitle: 'Choosing Agency ATO vs. JAB Provisional ATO',
    dilemma: 'Cloud Shield needs a route to the FedRAMP Marketplace. Which pathway should Alex and Sam choose?',
    speakerId: 'alex',
    defaultOptionId: 'opt_ch2_agency',
    options: [
      {
        id: 'opt_ch2_agency',
        label: 'Agency ATO Pathway (VA Lead Sponsor)',
        summary: 'Partner directly with the Dept of Veterans Affairs as sponsoring lead agency.',
        consequenceTitle: 'DIRECT AGENCY SPONSORSHIP SECURED',
        consequenceDetails: 'VA security team works directly with Cloud Shield. ATO signed in 6 months, then published to Marketplace for all agencies.',
        complianceImpact: 'optimal',
        scoreBonus: 30,
        timeImpactDays: 0,
        nistRef: 'FedRAMP Agency Authorization Guide'
      },
      {
        id: 'opt_ch2_jab',
        label: 'JAB Provisional ATO (P-ATO) Application',
        summary: 'Apply for Joint Authorization Board (JAB) selection without agency champion.',
        consequenceTitle: 'APPLICATION STALLED IN QUEUE',
        consequenceDetails: 'JAB selects only 12 CSPs per year. Without direct agency demand, application waits in queue behind multi-tenant giants.',
        complianceImpact: 'suboptimal',
        scoreBonus: 10,
        timeImpactDays: 75,
        nistRef: 'JAB Connect Selection Criteria'
      }
    ]
  },
  {
    id: 'dec_ch3_boundary',
    episodeId: 3,
    panelIndex: 2,
    title: 'System Boundary & Interconnection Architecture',
    subtitle: 'Zero Trust Enclave & External API Encapsulation',
    dilemma: 'Cloud Shield connects to an external LLM AI service for analytics. How should Alex handle the authorization boundary?',
    speakerId: 'cyber',
    defaultOptionId: 'opt_ch3_strict_boundary',
    options: [
      {
        id: 'opt_ch3_strict_boundary',
        label: 'Encapsulate via FIPS mTLS Egress Proxy & TIC 3.0',
        summary: 'Route all external traffic through dedicated FIPS-validated proxies with mutual TLS and deep packet logging.',
        consequenceTitle: 'ZERO TRUST BOUNDARY DEFENDED',
        consequenceDetails: '3PAO auditors verify zero unmonitored egress paths. High mark on SC-7 Boundary Protection audit.',
        complianceImpact: 'optimal',
        scoreBonus: 35,
        timeImpactDays: 0,
        nistRef: 'NIST SP 800-53 SC-7 / TIC 3.0'
      },
      {
        id: 'opt_ch3_direct_api',
        label: 'Allow Direct Client Egress to Public Cloud APIs',
        summary: 'Let front-end web app call external APIs directly over standard HTTPS.',
        consequenceTitle: 'CRITICAL BOUNDARY DEFECT (SAR FINDING)',
        consequenceDetails: '3PAO flags unmonitored data exposure outside the authorized boundary. FedRAMP PMO halts authorization until fixed.',
        complianceImpact: 'critical_failure',
        scoreBonus: -15,
        timeImpactDays: 60,
        nistRef: 'FedRAMP Boundary Guidance'
      }
    ]
  },
  {
    id: 'dec_ch4_ssp_controls',
    episodeId: 4,
    panelIndex: 2,
    title: 'SSP Control Implementation Summary (CIS)',
    subtitle: 'Documenting Shared Responsibility & Customer Controls',
    dilemma: 'How should Alex fill out Section 13 (CRM) for AWS/GCP underlying cloud infrastructure?',
    speakerId: 'sam',
    defaultOptionId: 'opt_ch4_crm_matrix',
    options: [
      {
        id: 'opt_ch4_crm_matrix',
        label: 'Build Detailed Customer Responsibility Matrix (CRM)',
        summary: 'Explicitly map inherited AWS controls vs. Cloud Shield application controls vs. agency customer settings.',
        consequenceTitle: 'CLEARED 3PAO SSP REVIEW',
        consequenceDetails: 'Agency reviewers praise the clarity of shared responsibility boundaries. Zero ambiguity on physical vs. application controls.',
        complianceImpact: 'optimal',
        scoreBonus: 25,
        timeImpactDays: 0,
        nistRef: 'FedRAMP Control Implementation Summary'
      },
      {
        id: 'opt_ch4_assume_aws',
        label: 'Mark All Infrastructure Controls as Fully Inherited',
        summary: 'Assume cloud provider handles all network and identity controls without specifying app-level obligations.',
        consequenceTitle: 'AUDIT GAPS FLAGGED',
        consequenceDetails: '3PAO returns SSP with 38 formal requests for information (RFIs) regarding customer configuration duties.',
        complianceImpact: 'suboptimal',
        scoreBonus: 5,
        timeImpactDays: 30,
        nistRef: 'NIST SP 800-53 CA-3 Interconnections'
      }
    ]
  },
  {
    id: 'dec_ch5_crypto_mfa',
    episodeId: 5,
    panelIndex: 2,
    title: 'FIPS 140-3 Cryptography & Admin MFA',
    subtitle: 'Enforcing Strong Encryption & Phishing-Resistant Tokens',
    dilemma: 'Which encryption algorithms and MFA options should be mandated for Cloud Shield administrators?',
    speakerId: 'vance',
    defaultOptionId: 'opt_ch5_fips_piv',
    options: [
      {
        id: 'opt_ch5_fips_piv',
        label: 'Enforce FIPS 140-3 Validated Modules + Hardware WebAuthn MFA',
        summary: 'Use CMVP-certified crypto libraries and mandate hardware security key / PIV-CAC authentication.',
        consequenceTitle: 'MAXIMUM CRYPTOGRAPHIC ASSURANCE',
        consequenceDetails: 'NIST SC-13 & IA-2 controls passed with gold standard rating. FIPS Cryptographer badge awarded!',
        complianceImpact: 'optimal',
        scoreBonus: 35,
        timeImpactDays: 0,
        nistRef: 'FIPS PUB 140-3 / NIST SP 800-63B'
      },
      {
        id: 'opt_ch5_standard_tls',
        label: 'Use Standard OpenSSL & SMS OTP Authentication',
        summary: 'Rely on standard unvalidated open-source crypto and SMS text message MFA.',
        consequenceTitle: 'HIGH RISK AUDIT FINDING (IA-2 NON-COMPLIANT)',
        consequenceDetails: '3PAO issues High finding: SMS is disallowed under NIST 800-63B and non-FIPS crypto violates federal law.',
        complianceImpact: 'critical_failure',
        scoreBonus: -20,
        timeImpactDays: 45,
        nistRef: 'NIST SP 800-63B AAL3 Requirements'
      }
    ]
  },
  {
    id: 'dec_ch6_3pao_sar',
    episodeId: 6,
    panelIndex: 2,
    title: '3PAO Assessment Findings & POAM Strategy',
    subtitle: 'Remediating Penetration Testing Discoveries',
    dilemma: 'The 3PAO identified 2 Moderate-risk container vulnerability findings during penetration testing. What is Alex\'s remediation strategy?',
    speakerId: 'zhang',
    defaultOptionId: 'opt_ch6_patch_30',
    options: [
      {
        id: 'opt_ch6_patch_30',
        label: 'Patch Vulnerabilities Immediately within 30 Days',
        summary: 'Re-spin container base images and re-audit dependencies before submitting SAR to agency CISO.',
        consequenceTitle: 'CLEARED SECURITY ASSESSMENT REPORT',
        consequenceDetails: 'Agency CISO commends proactive posture. Outstanding POAM items reduced to zero high/moderate risks.',
        complianceImpact: 'optimal',
        scoreBonus: 30,
        timeImpactDays: 0,
        nistRef: 'FedRAMP POAM Management Guide'
      },
      {
        id: 'opt_ch6_risk_accept',
        label: 'Request Formal Risk Acceptance without Code Changes',
        summary: 'Ask VA CISO to accept the risk as operational necessity to avoid code updates.',
        consequenceTitle: 'RISK ACCEPTANCE DENIED',
        consequenceDetails: 'VA Risk Executive refuses risk acceptance for moderate vulnerabilities without mitigating compensating controls.',
        complianceImpact: 'suboptimal',
        scoreBonus: 0,
        timeImpactDays: 30,
        nistRef: 'NIST SP 800-30 Risk Assessment'
      }
    ]
  },
  {
    id: 'dec_ch7_conmon',
    episodeId: 7,
    panelIndex: 2,
    title: 'Continuous Monitoring (ConMon) Automation',
    subtitle: 'Establishing Monthly Compliance Reporting Pipelines',
    dilemma: 'How will Cloud Shield maintain post-ATO compliance visibility for federal assessors?',
    speakerId: 'cyber',
    defaultOptionId: 'opt_ch7_auto_siem',
    options: [
      {
        id: 'opt_ch7_auto_siem',
        label: 'Automate Monthly SIEM Logs & Scanner Feeds to FedRAMP Repository',
        summary: 'Establish automated data pipeline transmitting monthly vulnerability scans and POA&M updates to GSA.',
        consequenceTitle: 'CONTINUOUS AUTHORIZATION ASSURED',
        consequenceDetails: 'Automated ConMon engine keeps ATO active indefinitely without manual audit scrambles. ConMon Master badge unlocked!',
        complianceImpact: 'optimal',
        scoreBonus: 30,
        timeImpactDays: 0,
        nistRef: 'FedRAMP Continuous Monitoring Strategy'
      },
      {
        id: 'opt_ch7_manual_spotcheck',
        label: 'Conduct Quarterly Manual Spreadsheet Audit Spot-Checks',
        summary: 'Rely on quarterly manual PDF reports generated by engineering leads.',
        consequenceTitle: 'ATO REVOCATION WARNING',
        consequenceDetails: 'FedRAMP PMO issues delinquency notice for missing monthly ConMon deliverables. System placed on probation.',
        complianceImpact: 'critical_failure',
        scoreBonus: -25,
        timeImpactDays: 60,
        nistRef: 'FedRAMP ConMon Monthly Reporting'
      }
    ]
  },
  {
    id: 'dec_ch8_board_ato',
    episodeId: 8,
    panelIndex: 2,
    title: 'Executive Board Final ATO Presentation',
    subtitle: 'Defending Compliance Stance Before CISO Board',
    dilemma: 'Before the Federal Executive CISO Board, how does Agent Alex present Cloud Shield\'s residual risk and supply chain integrity?',
    speakerId: 'alex',
    defaultOptionId: 'opt_ch8_transparent_defense',
    options: [
      {
        id: 'opt_ch8_transparent_defense',
        label: 'Full Transparency & Verified Software Bill of Materials (SBOM)',
        summary: 'Present real-time zero-trust telemetry, verified SBOM, and automated ConMon proof.',
        consequenceTitle: 'UNANIMOUS FULL ATO GRANTED!',
        consequenceDetails: 'The Federal CISO Board signs the Agency ATO! Cloud Shield expands across 12 federal agencies serving millions of veterans.',
        complianceImpact: 'optimal',
        scoreBonus: 50,
        timeImpactDays: 0,
        nistRef: 'OMB M-22-18 / NIST SP 800-53 CA-6'
      },
      {
        id: 'opt_ch8_downplay_risk',
        label: 'Downplay Open Low-Risk Findings & Omit SBOM',
        summary: 'Gloss over minor open items and skip supply chain software bill of materials details.',
        consequenceTitle: 'CONDITIONAL ATO WITH 90-DAY PROBATION',
        consequenceDetails: 'Board grants only 90-day Conditional ATO subject to mandatory SBOM delivery and secondary supply chain audit.',
        complianceImpact: 'suboptimal',
        scoreBonus: 10,
        timeImpactDays: 90,
        nistRef: 'EO 14028 Software Supply Chain'
      }
    ]
  }
];

export function getDecisionForPanel(episodeId: number, panelIndex: number): DecisionNode | undefined {
  return DECISION_NODES.find(node => node.episodeId === episodeId && node.panelIndex === panelIndex);
}

export function calculateDecisionMetrics(userDecisions: Record<string, string> = {}) {
  let totalBonus = 0;
  let totalDelayDays = 0;
  let optimalCount = 0;
  let criticalCount = 0;

  DECISION_NODES.forEach((node) => {
    const chosenOptionId = userDecisions[node.id] || node.defaultOptionId;
    const option = node.options.find(o => o.id === chosenOptionId) || node.options[0];

    totalBonus += option.scoreBonus;
    totalDelayDays += option.timeImpactDays;
    if (option.complianceImpact === 'optimal') optimalCount++;
    if (option.complianceImpact === 'critical_failure') criticalCount++;
  });

  const completionRate = Math.round((Object.keys(userDecisions).length / DECISION_NODES.length) * 100) || 0;
  const healthPercentage = Math.max(0, Math.min(100, Math.round(100 - (totalDelayDays / 3) - (criticalCount * 20))));

  return {
    totalBonus,
    totalDelayDays,
    optimalCount,
    criticalCount,
    completionRate,
    healthPercentage,
    totalNodes: DECISION_NODES.length,
    decidedNodesCount: Object.keys(userDecisions).length
  };
}
