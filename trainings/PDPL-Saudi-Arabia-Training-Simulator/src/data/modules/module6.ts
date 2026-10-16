import { ModuleData } from '../../types';

export const MODULE_6: ModuleData = {
  id: 6,
  title: 'Cross-Border Data Transfer Framework',
  shortCode: 'MOD-06',
  description: 'Navigate international data transfers under Article 19 & SDAIA Transfer Regulations: Adequacy, Standard Contractual Clauses (SCC), BCRs, and local data sovereignty.',
  estimatedMinutes: 6,
  badgeTitle: 'Cross-Border Transfer Specialist',
  badgeIcon: '🌐',
  panels: [
    {
      id: 'm6_p1',
      panelTitle: 'CHAPTER 6: THE OVERSEAS CLOUD MIGRATION',
      panelSubtitle: 'Falcon Tech Architecture Board — 01:00 PM',
      bgPattern: 'halftone-bg',
      dialogues: [
        {
          id: 'd50',
          characterId: 'DEVELOPER',
          text: 'Tariq! CEO Khaled wants us to migrate all our customer databases from our local Riyadh cloud data center to a cheap cloud server in an unapproved jurisdiction overseas. Can we just hit deploy?',
          soundEffect: 'CROSS BORDER!',
          mood: 'shocked'
        },
        {
          id: 'd51',
          characterId: 'CPO',
          text: 'Hold on! Exporting personal data outside the Kingdom is strictly governed by PDPL Article 19 and the SDAIA Regulation on Personal Data Transfer outside the Kingdom!',
          mood: 'authoritative'
        },
        {
          id: 'd52',
          characterId: 'CEO',
          text: 'Can’t we transfer data overseas whenever we want if it cuts cloud costs by 20%?',
          mood: 'thinking'
        }
      ],
      choices: [
        {
          id: 'm6_c1',
          label: 'Conduct Transfer Risk Assessment (TRA) & adopt Standard Contractual Clauses (SCCs) approved by SDAIA',
          description: 'Verify destination adequacy or implement SDAIA-approved Standard Contractual Clauses (SCCs) to guarantee equivalent data protection.',
          isCompliant: true,
          impact: { scoreChange: 15, fineRiskChangeSAR: -350000, trustChange: 15, badgeUnlock: 'CROSS_BORDER_NAVIGATOR' },
          feedbackTitle: 'COMPLIANT CROSS-BORDER TRANSFER ARCHITECTURE',
          feedbackText: 'Excellent! Under Article 19 and SDAIA Transfer Regulations, data transfers to non-adequate jurisdictions require executing Standard Contractual Clauses (SCCs) or Binding Corporate Rules (BCR) alongside a Transfer Risk Assessment.',
          pdplArticleReference: 'PDPL Article 19 & SDAIA Transfer Regulations'
        },
        {
          id: 'm6_c2',
          label: 'Export data overseas without contractual safeguards or risk assessment',
          description: 'Transfer data blindly without verifying destination data privacy laws.',
          isCompliant: false,
          impact: { scoreChange: -25, fineRiskChangeSAR: 1500000, trustChange: -30 },
          feedbackTitle: 'UNLAWFUL DATA EXPORT VIOLATION!',
          feedbackText: 'Exporting personal data out of Saudi Arabia without an adequacy decision, SCCs, or statutory exemptions violates Article 19 and incurs severe administrative fines or criminal penalties if sensitive data is involved.',
          pdplArticleReference: 'PDPL Article 19, 35 & Transfer Regulations'
        }
      ]
    },
    {
      id: 'm6_p2',
      panelTitle: 'EXEMPTIONS & LOCAL DATA SOVEREIGNTY',
      panelSubtitle: 'Falcon Strategy Room — 03:30 PM',
      bgPattern: 'bg-emerald-50',
      dialogues: [
        {
          id: 'd53',
          characterId: 'SDAIA_INSPECTOR',
          text: 'Be aware that certain sensitive government sector data and critical national infrastructure data cannot be transferred out of KSA under national data sovereignty rules!',
          soundEffect: 'WARNING!',
          mood: 'authoritative'
        },
        {
          id: 'd54',
          characterId: 'CPO',
          text: 'Understood, Inspector Mona! We maintain local data residency in Riyadh for sensitive datasets while applying SCCs for general operations.',
          mood: 'happy'
        }
      ],
      choices: [
        {
          id: 'm6_c2_1',
          label: 'Enforce local KSA data residency for sensitive datasets and apply SCCs for general data',
          description: 'Categorize datasets by sovereignty risk: keep critical health/financial records local.',
          isCompliant: true,
          impact: { scoreChange: 10, fineRiskChangeSAR: -100000, trustChange: 10 },
          feedbackTitle: 'SOVEREIGNTY RISK CONTROLLED',
          feedbackText: 'PDPL Article 19 & Executive Regulations require Controllers to prioritize local storage for critical national datasets while maintaining robust transfer mechanisms for permitted international data flows.',
          pdplArticleReference: 'PDPL Article 19'
        },
        {
          id: 'm6_c2_2',
          label: 'Ignore dataset sensitivity and send everything to overseas public clouds',
          description: 'Treat government and sensitive records identically to generic public web hits.',
          isCompliant: false,
          impact: { scoreChange: -20, fineRiskChangeSAR: 800000, trustChange: -25 },
          feedbackTitle: 'SOVEREIGNTY BREACH',
          feedbackText: 'Ignoring local data residency restrictions for critical government or biometric datasets violates national security guidelines and PDPL Article 19.',
          pdplArticleReference: 'PDPL Article 19 & NDMO Guidelines'
        }
      ]
    }
  ],
  quizQuestions: [
    {
      id: 'q6_1',
      question: 'What is required under PDPL Article 19 when transferring personal data outside the Kingdom of Saudi Arabia to a jurisdiction that does NOT have an official SDAIA Adequacy decision?',
      options: [
        { id: 'a', text: 'Nothing, transfers are completely unrestricted', isCorrect: false, explanation: 'Transfers outside KSA are strictly regulated.' },
        { id: 'b', text: 'Appropriate safeguards such as SDAIA-approved Standard Contractual Clauses (SCCs) or Binding Corporate Rules (BCR), plus a Transfer Risk Assessment (TRA)', isCorrect: true, explanation: 'Article 19 and Transfer Regulations mandate SCCs/BCRs and TRA in non-adequate countries.' },
        { id: 'c', text: 'Paying a 1,000 SAR fee to the foreign country', isCorrect: false, explanation: 'Foreign fees are irrelevant.' },
        { id: 'd', text: 'Obtaining a verbal promise over WhatsApp from the cloud provider', isCorrect: false, explanation: 'Verbal promises have zero legal standing.' }
      ],
      pdplArticle: 'PDPL Article 19 & Transfer Regulations'
    },
    {
      id: 'q6_2',
      question: 'Can a Controller transfer personal data outside KSA if the transfer is necessary to perform an international contract with the data subject (e.g. booking an international flight)?',
      options: [
        { id: 'a', text: 'Yes, fulfilling a contract with the data subject is an explicit statutory exception under Transfer Regulations', isCorrect: true, explanation: 'Transfer Regulations allow cross-border transfer when strictly necessary for contract performance requested by the data subject.' },
        { id: 'b', text: 'No, international flights cannot collect passenger names', isCorrect: false, explanation: 'Flight bookings require passenger data.' },
        { id: 'c', text: 'Only if approved by the United Nations', isCorrect: false, explanation: 'UN approval is not required.' },
        { id: 'd', text: 'Only if the passenger travels on a private jet', isCorrect: false, explanation: 'Nonsensical.' }
      ],
      pdplArticle: 'SDAIA Transfer Regulations Article 6'
    },
    {
      id: 'q6_3',
      question: 'What is a "Transfer Risk Assessment" (TRA) in the context of KSA PDPL cross-border data flows?',
      options: [
        { id: 'a', text: 'An assessment evaluating the privacy laws of the recipient country and the technical safeguards protecting transferred data', isCorrect: true, explanation: 'A TRA evaluates foreign legal risks and guarantees equivalent data protection before transferring data.' },
        { id: 'b', text: 'A financial stock trading report', isCorrect: false, explanation: 'Irrelevant.' },
        { id: 'c', text: 'A speed test of internet cable bandwidth', isCorrect: false, explanation: 'Irrelevant.' },
        { id: 'd', text: 'A customs clearance document for physical shipping boxes', isCorrect: false, explanation: 'Irrelevant.' }
      ],
      pdplArticle: 'PDPL Article 19 & Transfer Regulations'
    },
    {
      id: 'q6_4',
      question: 'What is the standard principle regarding Personal Data sovereignty and level of protection when data is sent abroad under Article 19?',
      options: [
        { id: 'a', text: 'The level of protection must NOT be lower than that guaranteed inside KSA by PDPL', isCorrect: true, explanation: 'Article 19 mandates that foreign transfers must not compromise the protection level guaranteed by PDPL.' },
        { id: 'b', text: 'Data subject rights are automatically waived once data crosses the border', isCorrect: false, explanation: 'Rights are not waived.' },
        { id: 'c', text: 'Foreign laws automatically override Saudi law for Saudi residents', isCorrect: false, explanation: 'False.' },
        { id: 'd', text: 'The Controller stops being responsible for the data once exported', isCorrect: false, explanation: 'Controller remains fully responsible.' }
      ],
      pdplArticle: 'PDPL Article 19'
    },
    {
      id: 'q6_5',
      question: 'Who is authorized to issue official list of countries deemed to have an "Adequate" level of data protection under KSA PDPL?',
      options: [
        { id: 'a', text: 'SDAIA (Saudi Data and AI Authority)', isCorrect: true, explanation: 'SDAIA is responsible for issuing adequacy decisions regarding foreign jurisdictions.' },
        { id: 'b', text: 'Interpol', isCorrect: false, explanation: 'Interpol is law enforcement.' },
        { id: 'c', text: 'World Health Organization', isCorrect: false, explanation: 'WHO.' },
        { id: 'd', text: 'Individual software developers', isCorrect: false, explanation: 'Developers cannot make adequacy decisions.' }
      ],
      pdplArticle: 'PDPL Article 19'
    }
  ]
};
