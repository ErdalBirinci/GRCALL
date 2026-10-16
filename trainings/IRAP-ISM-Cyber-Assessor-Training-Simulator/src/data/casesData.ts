import { CaseStudy } from '../types';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-cloud-health',
    title: 'Sovereign Health Cloud (PROTECTED)',
    agencyName: 'Department of Health & Aged Care',
    targetClassification: 'PROTECTED',
    background: 'The Department of Health is migrating a national electronic health record database handling 15 million citizens to a hybrid cloud infrastructure hosted in Azure Sydney & Melbourne regions.',
    objectives: [
      'Evaluate data sovereignty and region lock configuration.',
      'Audit encryption at rest with ASD Approved Cryptographic Algorithms (AACA).',
      'Assess MFA conditional access for 12,000 hospital staff access endpoints.'
    ],
    systemArchitecture: 'Azure Commercial Sydney (ap-southeast-2) with ExpressRoute dedicated link, Azure Key Vault with Managed HSM (FIPS 140-2 Level 3), Entra ID with FIDO2 WebAuthn keys for admins and MS Authenticator for standard users.',
    phases: [
      {
        phaseTitle: 'Phase 1 - Cloud Region & Sovereignty Verification',
        description: 'You review the ARM templates and subscription settings. You discover that diagnostic logs are streamed to a global Log Analytics workspace that replicates data across EU regions for failover analytics.',
        question: 'How do you rate this finding under ISM-1082 (Data Residency)?',
        options: [
          {
            id: 'c1-o1',
            label: 'NON-COMPLIANT (Critical Finding): Diagnostic logs containing health telemetry must not leave Australian jurisdiction.',
            isCorrect: true,
            irapFeedback: 'Spot on! System diagnostic telemetry in health applications can contain sensitive metadata. ISM-1082 requires all data at rest and logs to remain strictly within Australia.',
            score: 100
          },
          {
            id: 'c1-o2',
            label: 'COMPLIANT: Diagnostic logs are not citizen medical records, so overseas replication is acceptable.',
            isCorrect: false,
            irapFeedback: 'Incorrect! System logs and metadata associated with a PROTECTED system inherit the classification of the system.',
            score: 0
          }
        ]
      },
      {
        phaseTitle: 'Phase 2 - MFA Enforcement Testing',
        description: 'During Phase 2 effectiveness testing, you test 50 healthcare practitioner user accounts. 45 accounts enforce FIDO2 hardware tokens, but 5 senior medical directors have an exception rule allowing SMS-based OTP because "they lose their hardware keys".',
        question: 'What is your recommendation in the IRAP Security Assessment Report?',
        options: [
          {
            id: 'c2-o1',
            label: 'Mandate immediate revocation of SMS fallback exception for executive accounts. Enforce FIDO2 / app authenticator pushing to reach ML2/ML3 MFA maturity.',
            isCorrect: true,
            irapFeedback: 'Correct! SMS OTP is vulnerable to SIM swapping and phishing relay attacks. Under Essential Eight ML2+, SMS MFA is disallowed for PROTECTED data.',
            score: 100
          },
          {
            id: 'c2-o2',
            label: 'Approve the exception since directors are high-level executives.',
            isCorrect: false,
            irapFeedback: 'Incorrect! Executive accounts are high-value target targets for threat actors and cannot bypass E8 MFA rules.',
            score: 0
          }
        ]
      }
    ]
  },
  {
    id: 'case-defence-scif',
    title: 'Defence Maritime SCIF Contractor (SECRET)',
    agencyName: 'Department of Defence Contractor',
    targetClassification: 'SECRET',
    background: 'A Defence industry contractor in Adelaide is manufacturing naval patrol vessels. They process SECRET radar telemetry drawings inside a newly constructed Security Zone 4 SCIF room.',
    objectives: [
      'Verify physical security compliance under PSPF & ISM-0240.',
      'Audit air-gap and USB port blocking enforcement (E8 Application Control / Hardening).',
      'Verify AGSVA personnel security clearance records.'
    ],
    systemArchitecture: 'Air-gapped local Active Directory domain, Windows 11 Enterprise PAWs, USB ports physically epoxy-sealed or GPO disabled, Class C SCEC biometric access doors.',
    phases: [
      {
        phaseTitle: 'Phase 1 - Personnel Security Verification',
        description: 'You inspect the employee register for 20 engineers inside the SCIF. 18 engineers have active NV1 security clearances verified via AGSVA. 2 engineers hold Baseline clearances and are undergoing NV1 processing.',
        question: 'How do you handle the 2 engineers currently in the SCIF?',
        options: [
          {
            id: 'd1-o1',
            label: 'Non-Compliance Finding: Revoke physical and digital SCIF access immediately for Baseline clearance personnel until NV1 clearance is formally granted by AGSVA.',
            isCorrect: true,
            irapFeedback: 'Correct! Under ISM-0381, unescorted access to SECRET classified material strictly requires NV1 clearance.',
            score: 100
          },
          {
            id: 'd1-o2',
            label: 'Allow them to work if they sign a statutory declaration promising not to look at radar drawings.',
            isCorrect: false,
            irapFeedback: 'Incorrect! Uncleared personnel cannot access SECRET SCIF environments.',
            score: 0
          }
        ]
      }
    ]
  }
];
