import { PlayerState } from '../types';

export interface CareerElective {
  id: string;
  title: string;
  code: string;
  description: string;
  nesaRef: string;
  xpReward: number;
  type: 'audit_verifier' | 'firewall_config' | 'incident_triage' | 'tier_assessor';
  unlockMinLevel: number;
  unlockMinXp: number;
  unlockRequirementText: string;
  badgeRewardId?: string;
  scenario: {
    prompt: string;
    items: Array<{
      id: string;
      label: string;
      details: string;
      isCompliant: boolean;
      feedbackIfCompliant: string;
      feedbackIfNonCompliant: string;
    }>;
  };
}

export interface CareerTrack {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  iconName: string;
  badgeTitle: string;
  accentColor: string; // Tailwind color name
  bgGradient: string;
  borderColor: string;
  badgeRewardId: string;
  targetRole: string;
  requiredLevel: number;
  requiredXp: number;
  electives: CareerElective[];
}

export const CAREER_TRACKS_DATABASE: CareerTrack[] = [
  {
    id: 'auditor',
    title: 'Auditor Certification Track',
    shortTitle: 'Auditor Track',
    subtitle: 'Master NESA IAS audit evidence verification & compliance reporting',
    description: 'Become a certified NESA Information Assurance Auditor. Focus on validating technical evidence, verifying policy compliance (M1-M6), and establishing audit trails for external assessments.',
    iconName: 'ShieldCheck',
    badgeTitle: 'Certified NESA Auditor',
    accentColor: 'amber',
    bgGradient: 'from-amber-100 via-yellow-50 to-orange-100',
    borderColor: 'border-amber-500',
    badgeRewardId: 'daily_champion',
    targetRole: 'Lead Compliance Auditor / Quality Assurance Specialist',
    requiredLevel: 1,
    requiredXp: 50,
    electives: [
      {
        id: 'auditor_e1',
        code: 'AUD-101',
        title: 'Evidence Artifact Verifier',
        description: 'Review system configuration exports, SIEM logs, and policy documents to identify valid compliance artifacts vs unverified claims.',
        nesaRef: 'NESA M5.1 Compliance Audit Standards',
        xpReward: 60,
        type: 'audit_verifier',
        unlockMinLevel: 1,
        unlockMinXp: 50,
        unlockRequirementText: 'Reach Level 1 (50+ XP)',
        scenario: {
          prompt: 'An entity presents the following four evidence items during a NESA Tier 1 audit. Identify which items meet official NESA IAS M5.1 verification standards.',
          items: [
            {
              id: 'art_1',
              label: 'SIEM Active User Login Logs (Automated Export)',
              details: 'Cryptographically signed log export showing 24/7 MFA authentication attempts with timestamps.',
              isCompliant: true,
              feedbackIfCompliant: 'Valid! Automated cryptographically verifiable logs satisfy NESA M5.1 & T7.1 requirements.',
              feedbackIfNonCompliant: 'Incorrect — automated signed logs are valid evidence.'
            },
            {
              id: 'art_2',
              label: 'Verbal Statement from IT Helpdesk Manager',
              details: 'Manager claims all offboarded employee accounts are disabled within 1 hour.',
              isCompliant: false,
              feedbackIfCompliant: 'Correct! Verbal statements without Active Directory audit logs are non-compliant.',
              feedbackIfNonCompliant: 'Incorrect — verbal claims carry zero weight in NESA audits without logged proof.'
            },
            {
              id: 'art_3',
              label: 'Signed Annual CISO Strategy Review Minutes',
              details: 'Formal committee meeting minutes approved by CISO and Executive Board from 3 months ago.',
              isCompliant: true,
              feedbackIfCompliant: 'Valid! Board-signed policy review minutes satisfy NESA M1.1 governance criteria.',
              feedbackIfNonCompliant: 'Incorrect — signed committee minutes are essential governance proof.'
            },
            {
              id: 'art_4',
              label: 'Undated Draft Acceptable Use Policy Doc',
              details: 'An unapproved Word document stored in a shared folder with no version history.',
              isCompliant: false,
              feedbackIfCompliant: 'Correct! Undated drafts lack executive approval and cannot serve as audit evidence.',
              feedbackIfNonCompliant: 'Incorrect — draft documents are invalid without executive signature.'
            }
          ]
        }
      },
      {
        id: 'auditor_e2',
        code: 'AUD-102',
        title: 'CAPA Remediation SLA Inspector',
        description: 'Audit Corrective and Preventive Action (CAPA) logs to ensure non-conformances are remediated within mandatory NESA timelines.',
        nesaRef: 'NESA M5.2 Corrective Action Planning',
        xpReward: 75,
        type: 'audit_verifier',
        unlockMinLevel: 2,
        unlockMinXp: 150,
        unlockRequirementText: 'Reach Level 2 (150+ XP)',
        scenario: {
          prompt: 'Evaluate these finding remediation schedules in the entity CAPA tracker against NESA audit standards:',
          items: [
            {
              id: 'capa_1',
              label: 'Internet-Facing Zero-Day Firewall Vulnerability',
              details: 'Scheduled emergency patch window within 48 hours with interim IPS signatures.',
              isCompliant: true,
              feedbackIfCompliant: 'Valid! Emergency zero-day patching within 48 hours meets critical SLA requirements.',
              feedbackIfNonCompliant: 'Incorrect — 48 hour zero-day SLA is fully compliant.'
            },
            {
              id: 'capa_2',
              label: 'Unencrypted Internal SCADA Management Traffic',
              details: 'Assigned 18-month remediation deadline with no interim network isolation controls.',
              isCompliant: false,
              feedbackIfCompliant: 'Correct! High-impact CNI findings cannot be deferred for 18 months without mitigating controls.',
              feedbackIfNonCompliant: 'Incorrect — 18 months is far too long for a critical SCADA finding without isolation.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'network_defense',
    title: 'Network Defense Specialist Track',
    shortTitle: 'Network Defense Track',
    subtitle: 'Fortify CNI perimeters, SCADA/OT isolation, and zero-trust IAM',
    description: 'Specialize in hands-on technical architecture (T1-T8). Design air-gapped SCADA DMZ zones, enforce hardware MFA, and implement Privileged Access Management (PAM) vaulting.',
    iconName: 'Network',
    badgeTitle: 'CNI Defense Specialist',
    accentColor: 'indigo',
    bgGradient: 'from-indigo-100 via-blue-50 to-cyan-100',
    borderColor: 'border-indigo-500',
    badgeRewardId: 'daily_champion',
    targetRole: 'Cybersecurity Network Engineer / OT Specialist',
    requiredLevel: 1,
    requiredXp: 100,
    electives: [
      {
        id: 'net_e1',
        code: 'NET-201',
        title: 'SCADA / OT DMZ Rulebase Configurator',
        description: 'Configure firewall policies between Corporate IT, DMZ, and Industrial SCADA control zones under NESA T5.1.',
        nesaRef: 'NESA T5.1 Network Architecture & Segmentation',
        xpReward: 70,
        type: 'firewall_config',
        unlockMinLevel: 1,
        unlockMinXp: 100,
        unlockRequirementText: 'Reach Level 1 (100+ XP)',
        scenario: {
          prompt: 'Configure the firewall rulebase between Corporate IT, the DMZ, and the Industrial SCADA Network. Select ALL secure rules that comply with NESA T5.1.',
          items: [
            {
              id: 'fw_1',
              label: 'Rule #1: Allow direct RDP (Port 3389) from Corporate IT to SCADA PLC Controllers',
              details: 'Direct routing without jump-host or DMZ proxy.',
              isCompliant: false,
              feedbackIfCompliant: 'Correct! Direct IT-to-SCADA connections violate NESA T5.1 isolation mandates.',
              feedbackIfNonCompliant: 'Incorrect — direct connection allows malware lateral movement into SCADA controllers.'
            },
            {
              id: 'fw_2',
              label: 'Rule #2: Mandatory PAM Jump-Host Proxy with Hardware MFA in DMZ',
              details: 'All admin sessions terminate in DMZ jump-host with full recording.',
              isCompliant: true,
              feedbackIfCompliant: 'Valid! Proxying admin connections through DMZ jump-hosts with MFA satisfies NESA T5.1 & T2.2.',
              feedbackIfNonCompliant: 'Incorrect — DMZ jump-hosts with MFA are mandatory for SCADA management.'
            },
            {
              id: 'fw_3',
              label: 'Rule #3: Allow Outbound SCADA Telemetry via Single-Direction Data Diode',
              details: 'Hardware diode allows read-only metrics to DMZ historian while preventing reverse packets.',
              isCompliant: true,
              feedbackIfCompliant: 'Valid! Hardware data diodes guarantee physical one-way communication into corporate DMZs.',
              feedbackIfNonCompliant: 'Incorrect — data diodes represent gold-standard CNI network isolation.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'incident_response',
    title: 'Incident Response Commander Track',
    shortTitle: 'Incident Commander',
    subtitle: 'Lead emergency threat containment, ransomware recovery, and aeCERT reporting',
    description: 'Train for high-stakes cyber crisis management. Master 24/7 SIEM monitoring, immutable 3-2-1 backup recovery, and regulatory breach notification under fire.',
    iconName: 'Siren',
    badgeTitle: 'Incident Command Officer',
    accentColor: 'rose',
    bgGradient: 'from-rose-100 via-pink-50 to-red-100',
    borderColor: 'border-rose-500',
    badgeRewardId: 'daily_champion',
    targetRole: 'SOC Lead / Cyber Incident Commander',
    requiredLevel: 2,
    requiredXp: 150,
    electives: [
      {
        id: 'inc_e1',
        code: 'INC-301',
        title: 'Ransomware Emergency Containment Triage',
        description: 'Triage an active ransomware outbreak across CNI domain controllers under NESA T7.1 & T8.1.',
        nesaRef: 'NESA T7.1 Incident Management & aeCERT Reporting',
        xpReward: 80,
        type: 'incident_triage',
        unlockMinLevel: 2,
        unlockMinXp: 150,
        unlockRequirementText: 'Reach Level 2 (150+ XP)',
        scenario: {
          prompt: 'A ransomware strain is spreading across 4 Active Directory domain controllers. Select the correct immediate response protocol:',
          items: [
            {
              id: 'ir_1',
              label: 'Isolate infected VLANs & notify aeCERT within 24 Hours',
              details: 'Disconnect network links, preserve memory dump artifacts, and report breach to national CERT.',
              isCompliant: true,
              feedbackIfCompliant: 'Correct! Rapid network isolation and mandatory 24h aeCERT notification align with NESA T7.1.',
              feedbackIfNonCompliant: 'Incorrect — network containment & 24h notification are critical.'
            },
            {
              id: 'ir_2',
              label: 'Pay the extortion ransom immediately using corporate funds',
              details: 'Transfer cryptocurrency to attackers without isolating systems.',
              isCompliant: false,
              feedbackIfCompliant: 'Correct! Paying ransom is non-compliant and provides zero guarantee of recovery.',
              feedbackIfNonCompliant: 'Incorrect — paying ransom violates CNI security guidelines.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'governance',
    title: 'Governance & Risk Architect Track',
    shortTitle: 'Governance Architect',
    subtitle: 'Formulate CISO strategy, Risk Treatment Plans (RTP), and board governance',
    description: 'Design executive security programs (M1-M4). Conduct risk appetite assessments, establish steering committees, and align organization-wide cyber investments with NESA standards.',
    iconName: 'Award',
    badgeTitle: 'Governance Master Architect',
    accentColor: 'purple',
    bgGradient: 'from-purple-100 via-fuchsia-50 to-indigo-100',
    borderColor: 'border-purple-500',
    badgeRewardId: 'daily_champion',
    targetRole: 'Chief Information Security Officer (CISO) / Risk Director',
    requiredLevel: 2,
    requiredXp: 200,
    electives: [
      {
        id: 'gov_e1',
        code: 'GOV-401',
        title: 'Executive Risk Treatment Plan (RTP) Architect',
        description: 'Formulate residual risk acceptance matrices and budget allocations under NESA M2.2.',
        nesaRef: 'NESA M2.2 Risk Assessment & Treatment',
        xpReward: 85,
        type: 'tier_assessor',
        unlockMinLevel: 2,
        unlockMinXp: 200,
        unlockRequirementText: 'Reach Level 2 (200+ XP)',
        scenario: {
          prompt: 'Assess these risk treatment strategies for residual critical risks exceeding the entity risk appetite:',
          items: [
            {
              id: 'rtp_1',
              label: 'Formal CEO / Board Sign-off on Residual Risk with Target Mitigation Budget',
              details: 'Formal acceptance document signed by executive board with explicit implementation target dates.',
              isCompliant: true,
              feedbackIfCompliant: 'Valid! High residual risk acceptance requires top executive level sign-off under NESA M2.2.',
              feedbackIfNonCompliant: 'Incorrect — executive board sign-off is mandatory for critical residual risk.'
            },
            {
              id: 'rtp_2',
              label: 'Delegating Residual Risk Acceptance to Junior Helpdesk Supervisor',
              details: 'Signing off risk acceptance at lower operational levels.',
              isCompliant: false,
              feedbackIfCompliant: 'Correct! Risk acceptance for critical CNI assets cannot be delegated below C-level.',
              feedbackIfNonCompliant: 'Incorrect — delegating high-risk acceptance to junior staff is non-compliant.'
            }
          ]
        }
      }
    ]
  }
];

export const isElectiveUnlocked = (elective: CareerElective, playerState: PlayerState): boolean => {
  return playerState.level >= elective.unlockMinLevel && playerState.xp >= elective.unlockMinXp;
};

export const isTrackUnlocked = (track: CareerTrack, playerState: PlayerState): boolean => {
  return playerState.level >= track.requiredLevel && playerState.xp >= track.requiredXp;
};
