import { ModuleData } from '../../types';

export const MODULE_7: ModuleData = {
  id: 7,
  title: 'Direct Marketing, AdTech, Credit & Health Safeguards',
  shortCode: 'MOD-07',
  description: 'Master specialized regulations: commercial communications under Article 11, credit data under SAMA rules (Article 21), and health data safeguards (Article 20).',
  estimatedMinutes: 6,
  badgeTitle: 'Ethical Marketing Guru',
  badgeIcon: '🎯',
  panels: [
    {
      id: 'm7_p1',
      panelTitle: 'CHAPTER 7: THE RIYADH ADTECH TRACKING PLATFORM',
      panelSubtitle: 'Falcon Growth Hackers Office — 02:00 PM',
      bgPattern: 'halftone-bg',
      dialogues: [
        {
          id: 'd60',
          characterId: 'MARKETING_DIR',
          text: 'Tariq! We are building "Riyadh Deals AdTech" to track user location data, browsing history, and credit scores without showing any cookie consent banners or privacy choices!',
          soundEffect: 'TARGETING!',
          mood: 'happy'
        },
        {
          id: 'd61',
          characterId: 'CPO',
          text: 'Fatima! Uninformed cross-site tracking and undisclosed credit profiling violate PDPL Article 11, Article 21, and SAMA consumer protection frameworks!',
          mood: 'authoritative'
        },
        {
          id: 'd62',
          characterId: 'DEVELOPER',
          text: 'What if we pseudonymize the IP addresses before sharing with ad networks?',
          mood: 'thinking'
        }
      ],
      choices: [
        {
          id: 'm7_c1',
          label: 'Implement transparent AdTech consent banner, opt-in tracking choices, and honor Do Not Track flags',
          description: 'Give users clear granular control over analytics and commercial tracking in accordance with Article 11 and Article 9.',
          isCompliant: true,
          impact: { scoreChange: 15, fineRiskChangeSAR: -300000, trustChange: 20, badgeUnlock: 'ADTECH_COMPLIANT' },
          feedbackTitle: 'TRANSPARENT ADTECH ARCHITECTURE',
          feedbackText: 'Great decision! Under PDPL Article 11 and Article 9, users must be informed about targeted advertising, profiling, and tracking cookies, with easy mechanisms to grant or revoke consent.',
          pdplArticleReference: 'PDPL Article 11, 9 & Article 21'
        },
        {
          id: 'm7_c2',
          label: 'Deploy dark patterns and hidden trackers to maximize ad revenues',
          description: 'Hide cookie toggles in confusing multi-click menus.',
          isCompliant: false,
          impact: { scoreChange: -20, fineRiskChangeSAR: 600000, trustChange: -30 },
          feedbackTitle: 'DARK PATTERNS & DECEPTIVE TRACKING VIOLATION',
          feedbackText: 'Using dark patterns or unconsented behavioral tracking violates PDPL transparency principles and exposes the company to administrative fines up to SAR 5,000,000.',
          pdplArticleReference: 'PDPL Article 11 & Executive Regulations'
        }
      ]
    },
    {
      id: 'm7_p2',
      panelTitle: 'HEALTH & CREDIT DATA SPECIAL RULES',
      panelSubtitle: 'Falcon Healthcare & Fintech Board — 04:30 PM',
      bgPattern: 'bg-rose-50',
      dialogues: [
        {
          id: 'd63',
          characterId: 'CEO',
          text: 'We are expanding into pharmacy delivery. Can we share patient prescription histories with credit evaluation bureaus to calculate loan limits?',
          soundEffect: 'NO WAY!',
          mood: 'thinking'
        },
        {
          id: 'd64',
          characterId: 'CPO',
          text: 'Absolutely NOT! Health data under Article 20 is strictly confidential and purpose-restricted.',
          mood: 'authoritative'
        }
      ],
      choices: [
        {
          id: 'm7_c2_1',
          label: 'Strictly isolate health records from commercial credit scoring and enforce MoH compliance',
          description: 'Maintain firewall separation between medical records and financial credit scoring.',
          isCompliant: true,
          impact: { scoreChange: 10, fineRiskChangeSAR: -200000, trustChange: 15 },
          feedbackTitle: 'SPECIAL CATEGORY SAFEGUARD HELD',
          feedbackText: 'Article 20 strictly restricts health data processing to authorized medical purposes. Cross-purpose mixing of health data for commercial credit evaluation is illegal.',
          pdplArticleReference: 'PDPL Article 20 & Article 21'
        },
        {
          id: 'm7_c2_2',
          label: 'Mix health and credit data into a single master user profile for ad targeted sales',
          description: 'Ignore purpose limitation rules to build rich user dossiers.',
          isCompliant: false,
          impact: { scoreChange: -25, fineRiskChangeSAR: 1200000, trustChange: -35 },
          feedbackTitle: 'CRIMINAL & CIVIL EXPOSURE!',
          feedbackText: 'Illegal repurposing of health data for commercial gain triggers criminal prosecution under Article 35 (jail time) and multi-million SAR fines.',
          pdplArticleReference: 'PDPL Article 20, 21 & Article 35'
        }
      ]
    }
  ],
  quizQuestions: [
    {
      id: 'q7_1',
      question: 'What is mandatory for direct promotional messages (SMS/Email marketing) sent to consumers under PDPL Article 11?',
      options: [
        { id: 'a', text: 'Prior opt-in consent and a clear, free-of-charge opt-out mechanism (e.g., STOP keyword)', isCorrect: true, explanation: 'Article 11 mandates prior consent and an accessible opt-out mechanism in every message.' },
        { id: 'b', text: 'Sending messages only between 02:00 AM and 04:00 AM', isCorrect: false, explanation: 'Late night spam is non-compliant.' },
        { id: 'c', text: 'Charging the recipient 5 SAR to unsubscribe', isCorrect: false, explanation: 'Unsubscribing must be free of charge.' },
        { id: 'd', text: 'No consent is needed if the sender is a registered company', isCorrect: false, explanation: 'Registration does not waive consent requirements.' }
      ],
      pdplArticle: 'PDPL Article 11'
    },
    {
      id: 'q7_2',
      question: 'Under PDPL Article 20, how is Health Data defined and regulated in Saudi Arabia?',
      options: [
        { id: 'a', text: 'As general personal data with no special protections', isCorrect: false, explanation: 'Health data is Sensitive Personal Data.' },
        { id: 'b', text: 'As Sensitive Personal Data subject to strict confidentiality, restricted solely to healthcare delivery or public health threats', isCorrect: true, explanation: 'Article 20 imposes strict safeguards and purpose limitations on medical/health records.' },
        { id: 'c', text: 'Health data can be sold to insurance advertisers without consent', isCorrect: false, explanation: 'Selling health data is illegal.' },
        { id: 'd', text: 'Health data is governed solely by civil law and exempt from PDPL', isCorrect: false, explanation: 'PDPL fully applies to health data alongside MoH rules.' }
      ],
      pdplArticle: 'PDPL Article 20'
    },
    {
      id: 'q7_3',
      question: 'What authority co-regulates Credit Data processing in synergy with PDPL in Saudi Arabia?',
      options: [
        { id: 'a', text: 'Saudi Central Bank (SAMA)', isCorrect: true, explanation: 'SAMA establishes credit reporting regulations alongside PDPL Article 21 rules.' },
        { id: 'b', text: 'Ministry of Sports', isCorrect: false, explanation: 'Sports.' },
        { id: 'c', text: 'General Entertainment Authority', isCorrect: false, explanation: 'GEA.' },
        { id: 'd', text: 'Red Sea Authority', isCorrect: false, explanation: 'Red Sea.' }
      ],
      pdplArticle: 'PDPL Article 21'
    },
    {
      id: 'q7_4',
      question: 'What design pattern in website user interfaces is ILLEGAL when asking for user tracking or cookie consent?',
      options: [
        { id: 'a', text: 'Providing clear "Accept All", "Reject Non-Essential", and "Preferences" buttons of equal visibility', isCorrect: false, explanation: 'Equal visibility is compliant.' },
        { id: 'b', text: 'Dark Patterns (e.g. making "Reject" hidden behind 5 sub-menus while making "Accept" a giant flashing button)', isCorrect: true, explanation: 'Dark patterns that trick users into consent violate freely given consent requirements under Article 6.' },
        { id: 'c', text: 'Linking to a plain language Privacy Policy', isCorrect: false, explanation: 'Privacy policy links are mandatory.' },
        { id: 'd', text: 'Displaying the text in Arabic and English', isCorrect: false, explanation: 'Bilingual displays are encouraged.' }
      ],
      pdplArticle: 'PDPL Article 6 & Article 11'
    },
    {
      id: 'q7_5',
      question: 'Can a company use automated biometric facial scans of retail store visitors for targeted in-store video advertising without explicit consent?',
      options: [
        { id: 'a', text: 'Yes, because the store is open to the public', isCorrect: false, explanation: 'Public location does not authorize biometric profiling.' },
        { id: 'b', text: 'No, biometric data is Sensitive Personal Data requiring explicit consent and high-risk DPIA prior to processing', isCorrect: true, explanation: 'Biometrics are sensitive personal data requiring explicit consent and DPIA under Article 1, 6 & 12.' },
        { id: 'c', text: 'Yes, if the camera resolution is lower than 1080p', isCorrect: false, explanation: 'Resolution is irrelevant.' },
        { id: 'd', text: 'Only on weekends', isCorrect: false, explanation: 'Nonsensical.' }
      ],
      pdplArticle: 'PDPL Article 1, 6 & 12'
    }
  ]
};
