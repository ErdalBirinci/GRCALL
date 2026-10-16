import { ScenarioModule } from '../types';

export const MODULE_1_SALES_PRESSURE: ScenarioModule = {
  id: 'module1',
  title: 'Module 1: The Mega-Deal Sales Pressure',
  shortName: 'Mega-Deal Conflict',
  subtitle: 'High-Stakes Revenue vs. Data Security Liability',
  description: 'The Head of Enterprise Sales bursts into your office. A $12M Fortune 500 deal is about to collapse unless security waives core encryption and data retention policies in 2 hours.',
  character: {
    id: 'marcus_vance',
    name: 'Marcus Vance',
    title: 'VP & Head of Enterprise Sales',
    department: 'Global Sales & Field Ops',
    avatarColor: '#FF3366',
    bio: 'Aggressive top-performing executive under massive Q3 quota pressure. Views GRC policies as red tape engineered by bureaucratic blockers.',
    motivations: [
      'Closing the $12M Titan Corp contract before end of quarter.',
      'Saturating market share against rival SaaS vendors.',
      'Avoiding delayed revenue recognition due to security legal redlines.'
    ]
  },
  initialStageId: 'm1_stage1_confrontation',
  stages: {
    'm1_stage1_confrontation': {
      id: 'm1_stage1_confrontation',
      chapterTitle: 'CHAPTER 1: THE $12 MILLION ULTIMATUM',
      panelSubtitle: 'Location: GRC Advisory Suite | 08:45 AM',
      speaker: {
        id: 'marcus_vance',
        name: 'Marcus Vance',
        title: 'VP of Enterprise Sales',
        department: 'Global Sales',
        avatarColor: '#FF3366',
        bio: 'Aggressive sales leader.',
        motivations: ['Closing Titan Corp deal']
      },
      speakerMood: 'angry',
      speechText: "Listen to me! Titan Corp's CISO is sitting in London waiting to sign a $12 Million contract! But their legal counsel is refusing to sign unless we delete our standard 7-year data retention requirement AND grant them raw unencrypted access to tenancy logs. If we don't grant a policy exception in 2 hours, they walk to our competitor! Are you going to kill this deal or sign the waiver?!",
      contextBanner: '⚠️ CRISIS ALERT: $12M Enterprise Deal hanging in balance. Standard policy requires AES-256 encryption at rest & 7-year immutable log retention for regulatory compliance.',
      choices: [
        {
          id: 'm1_c1_flat_no',
          text: '"No way, Marcus. Company policy is absolute. Data retention and encryption are mandatory. Tell Titan Corp to accept our terms or kick rocks."',
          subtitle: 'Approach: Dogmatic Hardline Refusal',
          approachType: 'strict',
          impact: {
            businessScore: -25,
            securityScore: +15,
            auditScore: +10,
            trustScore: -20
          },
          soundEffect: 'OBJECTION!',
          feedback: 'Marcus explodes! "You just cost this company $12M and destroyed our quarterly earnings!" Sales leadership files an escalation directly to the Board, labeling Security as a business blocker.',
          frameworkNote: 'NIST SP 800-39 Warning: Categorical "No" without assessing business impact violates Tier 2 risk alignment principles. Risk management must act as a strategic business enabler.',
          nextStageId: 'm1_stage2_escalation'
        },
        {
          id: 'm1_c1_rubber_stamp',
          text: '"Okay, calm down Marcus. Send over the waiver. I\'ll stamp an unconditional exception right now so we don\'t lose the $12 Million."',
          subtitle: 'Approach: Blind Rubber-Stamping (Total Capitulation)',
          approachType: 'capitulating',
          impact: {
            businessScore: +25,
            securityScore: -35,
            auditScore: -30,
            trustScore: -15
          },
          soundEffect: 'RISK ELEVATED!',
          feedback: 'Marcus beams: "You\'re a lifesaver!" But you just waived core cryptographic controls and log retention without any compensating safeguards. You have created massive unmanaged data liability!',
          frameworkNote: 'ISO 27001 Violation: Unconditional policy waivers without risk quantification or compensating controls represent a severe governance breakdown under Annex A.5.31.',
          nextStageId: 'm1_stage2_capitulated'
        },
        {
          id: 'm1_c1_strategic_partner',
          text: '"Take a seat, Marcus. We are not losing this deal. But rubber-stamping unencrypted logs creates massive GDPR and SOC2 liability. Let\'s unpack Titan\'s actual fear and build a win-win compromise."',
          subtitle: 'Approach: Strategic Risk Business Advisor',
          approachType: 'diplomatic',
          impact: {
            businessScore: +15,
            securityScore: +10,
            auditScore: +15,
            trustScore: +20
          },
          soundEffect: 'DEAL SAVED!',
          feedback: 'Marcus pauses, taking a breath: "Alright... Titan isn\'t trying to be difficult. Their legal team is terrified of data subpoena risks in multi-tenant environments. How do we solve that without waiving encryption?"',
          frameworkNote: 'ISACA Risk IT Guideline: Effective Risk Advisors uncover underlying business drivers and convert binary conflicts into collaborative problem-solving.',
          nextStageId: 'm1_stage2_negotiation'
        }
      ]
    },

    'm1_stage2_negotiation': {
      id: 'm1_stage2_negotiation',
      chapterTitle: 'CHAPTER 1: THE DIPLOMATIC COUNTER-OFFER',
      panelSubtitle: 'Location: Executive War Room | 09:15 AM',
      speaker: {
        id: 'marcus_vance',
        name: 'Marcus Vance',
        title: 'VP of Enterprise Sales',
        department: 'Global Sales',
        avatarColor: '#FF3366',
        bio: 'Aggressive sales leader.',
        motivations: ['Closing Titan Corp deal']
      },
      speakerMood: 'thoughtful',
      speechText: "Okay, Titan Corp's main concern is that if our cloud gets subpoenaed, their unencrypted tenant data could be seized alongside other clients. They also don't want us holding their data after 3 years. What can we offer them right now that keeps our platform legal while satisfying their London legal team?",
      contextBanner: '💡 OPPORTUNITY: Translate raw security requirements into customer-managed security features.',
      choices: [
        {
          id: 'm1_c2_byok_enclave',
          text: 'Propose Tenant KMS with Customer-Managed Keys (BYOK) + Dedicated Contractual 3-Year Automated Data Scrub Addendum.',
          subtitle: 'Architectural Safeguard: BYOK + Custom Data Lifecycle SLA',
          approachType: 'innovative',
          impact: {
            businessScore: +20,
            securityScore: +20,
            auditScore: +20,
            trustScore: +25
          },
          soundEffect: 'APPROVED!',
          feedback: 'Outstanding! Titan Corp can revoke encryption keys at will (solving subpoena fears), while an automated SLA handles 3-year deletion without violating baseline infrastructure logging!',
          frameworkNote: 'NIST SP 800-53 SC-13 & ISO 27001 A.8.24: Customer-Managed Keys provide cryptographic isolation, turning a policy exception into a premium security selling point.',
          nextStageId: 'm1_stage3_resolution'
        },
        {
          id: 'm1_c2_dump_to_s3',
          text: 'Tell them we will dump all their unencrypted raw logs into an open S3 bucket on their cloud, but charge them extra for it.',
          subtitle: 'Approach: Quick-and-Dirty Storage Offload',
          approachType: 'strict',
          impact: {
            businessScore: +5,
            securityScore: -20,
            auditScore: -25,
            trustScore: -5
          },
          soundEffect: 'RISK ELEVATED!',
          feedback: 'Exporting unencrypted logs into an external unmonitored bucket creates shadow data sprawl and violates ISO 27001 logging retention controls.',
          frameworkNote: 'ISO 27001 A.8.16 Hazard: Unencrypted telemetry transfer without transport security or checksum integrity breaches baseline logging compliance.',
          nextStageId: 'm1_stage3_resolution'
        }
      ]
    },

    'm1_stage2_escalation': {
      id: 'm1_stage2_escalation',
      chapterTitle: 'CHAPTER 1: BOARDROOM ESCALATION',
      panelSubtitle: 'Location: CEO Office | 09:45 AM',
      speaker: {
        id: 'marcus_vance',
        name: 'Marcus Vance',
        title: 'VP of Enterprise Sales',
        department: 'Global Sales',
        avatarColor: '#FF3366',
        bio: 'Aggressive sales leader.',
        motivations: ['Closing Titan Corp deal']
      },
      speakerMood: 'smug',
      speechText: "The CEO just called us both into her office. Marcus claims GRC is 'killing company growth through rigid dogmatism.' You must now defend your decision to the CEO while saving face and preserving security integrity.",
      contextBanner: '⚠️ ESCALATION: C-Suite intervention triggered due to rigid refusal.',
      choices: [
        {
          id: 'm1_c2_pivot_solution',
          text: '"CEO Sterling, I blocked an unmitigated waiver because unencrypted raw logs breach SOC2 Type II. However, I have drafted a Customer-Managed Key (BYOK) architecture that satisfies Titan and closes the $12M deal safely today."',
          subtitle: 'Approach: Pivot to Constructive Solution',
          approachType: 'diplomatic',
          impact: {
            businessScore: +15,
            securityScore: +10,
            auditScore: +15,
            trustScore: +15
          },
          soundEffect: 'DEAL SAVED!',
          feedback: 'The CEO smiles: "That is the executive leadership I expect! Marcus, get Titan\'s team on the line for the BYOK addendum." You turned an escalation into a triumph!',
          frameworkNote: 'ISACA Risk IT Leadership: When escalating to executive leadership, always present risk exposure alongside viable business alternatives.',
          nextStageId: 'm1_stage3_resolution'
        },
        {
          id: 'm1_c2_stand_ground_rigid',
          text: '"Rules are rules, CEO Sterling. If we let Sales bypass policies, we might as well shut down our security department."',
          subtitle: 'Approach: Confrontational Bureaucratic Stance',
          approachType: 'strict',
          impact: {
            businessScore: -20,
            securityScore: +5,
            auditScore: +0,
            trustScore: -30
          },
          soundEffect: 'OBJECTION!',
          feedback: 'CEO Sterling sighs: "Security is vital, but so is revenue. If you can\'t find a way to make deals work safely, we will find someone who can." Your credibility with executive leadership drops significantly.',
          frameworkNote: 'NIST SP 800-39 Governance Lesson: Risk advisors who act as uncompromising guards risk being bypassed entirely by executive leadership.',
          nextStageId: 'm1_stage3_resolution'
        }
      ]
    },

    'm1_stage2_capitulated': {
      id: 'm1_stage2_capitulated',
      chapterTitle: 'CHAPTER 1: AFTERMATH OF CAPITULATION',
      panelSubtitle: 'Location: GRC Advisory Suite | 10:30 AM',
      speaker: {
        id: 'marcus_vance',
        name: 'Marcus Vance',
        title: 'VP of Enterprise Sales',
        department: 'Global Sales',
        avatarColor: '#FF3366',
        bio: 'Aggressive sales leader.',
        motivations: ['Closing Titan Corp deal']
      },
      speakerMood: 'smug',
      speechText: "Marcus sends you a bottle of champagne with a note: 'Thanks for signing the unconditional waiver! Titan signed!' But your inbox now lights up with urgent flags from internal IT auditors asking why raw data encryption was turned off in production.",
      choices: [
        {
          id: 'm1_c2_reintroduce_controls',
          text: 'Immediately call Marcus back and institute a mandatory 90-day temporary exception ticket with mandatory secondary network isolation controls.',
          subtitle: 'Approach: Course Correction & Retrospective Risk Containment',
          approachType: 'diplomatic',
          impact: {
            businessScore: -5,
            securityScore: +15,
            auditScore: +15,
            trustScore: +5
          },
          soundEffect: 'COMPLIANCE CLEAR!',
          feedback: 'You successfully pull back the unconditional waiver into a structured 90-day temporary exception ticket with compensating network isolation.',
          frameworkNote: 'ISO 27001 Risk Remediation: Correcting an unvetted exception by wrapping it in formal compensating controls mitigates non-conformity findings.',
          nextStageId: 'm1_stage3_resolution'
        }
      ]
    },

    'm1_stage3_resolution': {
      id: 'm1_stage3_resolution',
      chapterTitle: 'CHAPTER 1 COMPLETE: MODULE 1 DEBRIEF',
      panelSubtitle: 'Outcome Summary | Module 1 Victory',
      speaker: {
        id: 'marcus_vance',
        name: 'Marcus Vance',
        title: 'VP of Enterprise Sales',
        department: 'Global Sales',
        avatarColor: '#FF3366',
        bio: 'Aggressive sales leader.',
        motivations: ['Closing Titan Corp deal']
      },
      speakerMood: 'relieved',
      speechText: "The $12 Million Titan Corp deal is officially signed! By balancing customer assurance with compensating security controls, you demonstrated how GRC drives enterprise revenue growth without sacrificing compliance.",
      contextBanner: '✅ MODULE 1 COMPLETE! You have earned key GRC leadership alignment points. Proceed to Module 2.',
      choices: [
        {
          id: 'm1_c3_proceed',
          text: 'Proceed to Module 2: The R&D Speed Trap (VP of Engineering)',
          subtitle: 'Advance to next scenario',
          approachType: 'diplomatic',
          impact: { businessScore: 0, securityScore: 0, auditScore: 0, trustScore: 0 },
          soundEffect: 'PAGE_FLIP',
          feedback: 'Loading Module 2...',
          frameworkNote: 'Next Challenge: Managing Engineering velocity vs automated security guardrails.',
          nextStageId: 'module2_init'
        }
      ]
    }
  }
};
