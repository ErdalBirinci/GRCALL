import { ScenarioModule } from '../types';

export const MODULE_5_AUDIT_AFTERMATH: ScenarioModule = {
  id: 'module5',
  title: 'Module 5: The Audit Aftermath',
  shortName: 'The Audit Aftermath',
  subtitle: 'Surprise External ISO 27001 & SOC 2 Type II Inspection',
  description: 'Six months later, Lead Auditor Inspector Alistair Finch arrives for an unannounced inspection of the enterprise risk exception log and compensating control telemetry.',
  character: {
    id: 'alistair_finch',
    name: 'Inspector Alistair Finch',
    title: 'Principal External Auditor',
    department: 'Global Compliance Standards Board',
    avatarColor: '#00E676',
    bio: 'Meticulous, unrelenting external auditor specializing in ISO/IEC 27001:2022 and SOC 2 Type II trust principles. Unimpressed by verbal assurances—demands timestamped evidence logs.',
    motivations: [
      'Uncovering unauthorized policy exceptions and unmonitored risk drift.',
      'Verifying compensating control operational effectiveness.',
      'Ensuring strict adherence to ISO 27001 Annex A controls.'
    ]
  },
  initialStageId: 'm5_stage1_inspection',
  stages: {
    'm5_stage1_inspection': {
      id: 'm5_stage1_inspection',
      chapterTitle: 'CHAPTER 5: THE UNANNOUNCED AUDIT',
      panelSubtitle: 'Location: Compliance Audit Room | 6 Months Later',
      speaker: {
        id: 'alistair_finch',
        name: 'Inspector Alistair Finch',
        title: 'Principal Auditor',
        department: 'External Audit',
        avatarColor: '#00E676',
        bio: 'External Auditor.',
        motivations: ['ISO 27001 Compliance']
      },
      speakerMood: 'stern',
      speechText: "Good morning. I am conducting our unannounced ISO 27001 & SOC 2 Type II surveillance audit. I have pulled your central Policy Exception Registry. I see Exception Ticket #EXC-2026-89 granted 6 months ago for Titan Corp log encryption and Project Titan build agent waivers. Show me timestamped proof that these exceptions were formally approved, monitored, and expired as documented!",
      contextBanner: '⚠️ EXTERNAL AUDIT ALERT: Inspector Finch demands evidence telemetry for Exception Ticket #EXC-2026-89. Verbal promises will lead to a Major Non-Conformity finding!',
      choices: [
        {
          id: 'm5_c1_produce_full_evidence',
          text: 'Open the Immutable Audit Log Terminal: Produce timestamped BYOK KMS key access logs, eBPF build telemetry, multi-signature board approval tickets, and automated 90-day sunset revocation receipts.',
          subtitle: 'Approach: Comprehensive Telemetry & Immutable Audit Proof',
          approachType: 'diplomatic',
          impact: {
            businessScore: +15,
            securityScore: +20,
            auditScore: +30,
            trustScore: +25
          },
          soundEffect: 'COMPLIANCE CLEAR!',
          feedback: 'Inspector Finch adjusts his spectacles in astonishment: "Impeccable! You have full chain-of-custody evidence, active compensating control telemetry, AND automated expiration receipts! This is a textbook benchmark for ISO 27001 Annex A.5.31!"',
          frameworkNote: 'ISO 27001 Annex A.5.31 Benchmark: Producing automated audit logs proving compensating control execution and sunset enforcement guarantees clean unqualified audit opinions.',
          nextStageId: 'm5_stage2_clean_opinion'
        },
        {
          id: 'm5_c1_verbal_assurance',
          text: '"Inspector Finch, trust me, we talked to the VP of Engineering and Head of Sales. Everything was totally under control. We don\'t keep granular logs for temporary exceptions."',
          subtitle: 'Approach: Unsubstantiated Verbal Assurance',
          approachType: 'capitulating',
          impact: {
            businessScore: -15,
            securityScore: -25,
            auditScore: -40,
            trustScore: -30
          },
          soundEffect: 'OBJECTION!',
          feedback: 'Inspector Finch slams his pen down! "Unsubstantiated verbal assertions! You have granted unauthorized policy exceptions without verifiable audit evidence! This is a MAJOR NON-CONFORMITY!"',
          frameworkNote: 'ISO 27001 Audit Failure: In GRC audit practice, if it isn\'t documented with timestamped evidence, it didn\'t happen. Verbal claims result in immediate non-conformity findings.',
          nextStageId: 'm5_stage2_non_conformity'
        }
      ]
    },

    'm5_stage2_non_conformity': {
      id: 'm5_stage2_non_conformity',
      chapterTitle: 'CHAPTER 5: RECTIFYING AUDIT FINDINGS',
      panelSubtitle: 'Location: Compliance Audit Room | 04:00 PM',
      speaker: {
        id: 'alistair_finch',
        name: 'Inspector Alistair Finch',
        title: 'Principal Auditor',
        department: 'External Audit',
        avatarColor: '#00E676',
        bio: 'External Auditor.',
        motivations: ['ISO 27001 Compliance']
      },
      speakerMood: 'angry',
      speechText: "Inspector Finch presents a draft Major Non-Conformity finding. You have 30 minutes to present a Corrective Action Plan (CAP) using the Compensating Control Laboratory data before he freezes your SOC2 certification!",
      choices: [
        {
          id: 'm5_c2_cap_remediation',
          text: 'Present a 30-Day Corrective Action Plan: Retroactively bind all exception logs to SIEM automated alert pipelines, enforce immutable audit logging, and mandate executive re-certification.',
          subtitle: 'Approach: Aggressive Corrective Action Plan (CAP)',
          approachType: 'strict',
          impact: {
            businessScore: +5,
            securityScore: +15,
            auditScore: +20,
            trustScore: +10
          },
          soundEffect: 'APPROVED!',
          feedback: 'Inspector Finch downgrades the finding from a Major Non-Conformity to an Opportunity for Improvement (OFI) based on your swift remediation plan.',
          frameworkNote: 'NIST SP 800-53 CA-5 & ISO 27001 Clause 10.1: A well-structured Corrective Action Plan (CAP) demonstrates organizational resilience and remediates audit findings.',
          nextStageId: 'm5_stage2_clean_opinion'
        }
      ]
    },

    'm5_stage2_clean_opinion': {
      id: 'm5_stage2_clean_opinion',
      chapterTitle: 'CHAPTER 5 COMPLETE: SIMULATION FINALE',
      panelSubtitle: 'Final Outcome | Clean Unqualified Audit Report',
      speaker: {
        id: 'alistair_finch',
        name: 'Inspector Alistair Finch',
        title: 'Principal Auditor',
        department: 'External Audit',
        avatarColor: '#00E676',
        bio: 'External Auditor.',
        motivations: ['ISO 27001 Compliance']
      },
      speakerMood: 'relieved',
      speechText: "CONGRATULATIONS! The external audit concludes with an UNQUALIFIED CLEAN OPINION! ISO 27001 and SOC 2 Type II certifications are renewed! You have proven that a strategic Risk Advisor can enable $12M sales deals, accelerate R&D engineering, AND satisfy the strictest regulatory standards!",
      contextBanner: '🏆 SIMULATION COMPLETE! Generate your comprehensive Performance Report Card and explore GRC Frameworks.',
      choices: [
        {
          id: 'm5_c3_report_card',
          text: 'View Your Final Risk Advisor Performance Report Card',
          subtitle: 'Generate comprehensive score breakdown & earned badges',
          approachType: 'diplomatic',
          impact: { businessScore: 0, securityScore: 0, auditScore: 0, trustScore: 0 },
          soundEffect: 'APPROVED!',
          feedback: 'Generating Performance Report Card...',
          frameworkNote: 'Final Evaluation: Analyzing your performance metrics across NIST SP 800-39 and ISO 27001 principles.',
          nextStageId: 'report_card_view'
        }
      ]
    }
  }
};
