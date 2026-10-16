import { ScenarioChapter } from '../types';

export const COMIC_CHAPTERS: ScenarioChapter[] = [
  {
    id: 'intro',
    episodeNumber: 1,
    title: 'Episode 1: The Privacy Novice & The 10 Sacred Principles',
    subtitle: 'Welcome to Apex Global Commerce — where a privacy storm is brewing!',
    estimatedMinutes: 8,
    description: 'Step into the shoes of Maya Lin, CPO, as you guide your cross-functional executive team through PIPEDA’s fundamental scope, federal jurisdiction, and the 10 Fair Information Principles.',
    badgeToUnlock: 'Principle Shield',
    panels: [
      {
        id: 'ep1_p1',
        panelTitle: 'PANEL 1: Monday Morning at Apex HQ',
        characterId: 'maya',
        emotion: 'excited',
        sfx: 'BAM!',
        dialogue: 'Good morning, executive team! Welcome to our PIPEDA Compliance Bootcamp. As Canada’s federal private sector privacy law, PIPEDA governs how we collect, use, and disclose personal information in commercial activities. Miss a step, and the Office of the Privacy Commissioner (OPC) comes calling!',
        contextNote: 'PIPEDA applies to private-sector organizations across Canada that collect, use, or disclose personal information in the course of commercial activity.',
        visualCue: 'Maya stands in front of a whiteboard filled with comic speech bubbles and PIPEDA diagrams.'
      },
      {
        id: 'ep1_p2',
        panelTitle: 'PANEL 2: Growth vs. Compliance',
        characterId: 'leo',
        emotion: 'smug',
        sfx: 'EUREKA!',
        dialogue: 'Hold on, Maya! Our growth team just scraped 100,000 public LinkedIn profiles and built a target ad list. Since the data is publicly available on the web, PIPEDA doesn’t apply to us at all, right?',
        contextNote: 'Leo believes "publicly available" means zero privacy restrictions under PIPEDA Regulations.',
        options: [
          {
            id: 'ep1_choice_1a',
            label: 'Option A: "Leo is right! If it is on the internet, it is public domain and free to use for marketing."',
            pipedaVerdict: 'violation',
            points: 0,
            consequenceText: 'VIOLATION! The OPC issued severe findings against scraping platforms. Under PIPEDA Regulations Specifying Publicly Available Information, public data can ONLY be used for purposes directly related to why it was published.',
            explanation: 'PIPEDA has narrow exceptions for publicly available information (e.g. telephone directories or registry files). Scraping LinkedIn profiles for secondary commercial ad targeting without consent violates Principle 4.3 (Consent) and Principle 4.4 (Limiting Collection).',
            pipedaPrinciple: 'Principle 3 (Consent) & Principle 4 (Limiting Collection)',
            sectionRef: 'PIPEDA Regulations Specifying Publicly Available Information & Schedule 1 Section 4.3',
            opcTip: 'Never assume internet accessibility equals consent. Purpose matters!'
          },
          {
            id: 'ep1_choice_1b',
            label: 'Option B: "Incorrect, Leo! PIPEDA strictly regulates publicly available data. We can only use it if the collection relates directly to the purpose for which it was posted, or if express consent is obtained."',
            pipedaVerdict: 'correct',
            points: 100,
            consequenceText: 'APPROVED! You saved Apex from a costly OPC investigation! Public data cannot be harvested at will for unrelated marketing campaigns.',
            explanation: 'Under PIPEDA Regulations, publicly available information (like professional profiles) is only exempt from consent if the use is directly related to the purpose for which the information was made public. Scraping for ad targeting breaks this rule.',
            pipedaPrinciple: 'Principle 2 (Identifying Purposes) & Principle 3 (Consent)',
            sectionRef: 'PIPEDA Section 7(1)(d) & Publicly Available Information Regulations',
            opcTip: 'Commercial marketing requires clear consent, regardless of where the data was found.'
          }
        ]
      },
      {
        id: 'ep1_p3',
        panelTitle: 'PANEL 3: Federal vs. Provincial Jurisdiction',
        characterId: 'chloe',
        emotion: 'thinking',
        sfx: 'QUESTION!',
        dialogue: 'What about our employees in Quebec, Alberta, and British Columbia? Do we follow PIPEDA or provincial laws for employee personal information?',
        contextNote: 'PIPEDA applies federally, but BC, Alberta, and Quebec have substantially similar provincial private sector privacy laws (BC PIPA, AB PIPA, QC Law 25).',
        options: [
          {
            id: 'ep1_choice_2a',
            label: 'Option A: "PIPEDA applies to employee data ONLY in federally regulated businesses (like banks, airlines, telecom). In BC, Alberta, and Quebec, provincial laws govern employee privacy."',
            pipedaVerdict: 'correct',
            points: 100,
            consequenceText: 'PERFECT ACCURACY! PIPEDA only covers employee personal information in federal works, undertakings, or businesses (FWUBs). Provincial laws cover non-federal employee data in BC, AB, and QC.',
            explanation: 'PIPEDA Section 2(1) limits employee personal information coverage to federal works, undertakings, or businesses (FWUBs). Provincially incorporated private companies follow provincial statutes like Alberta PIPA or BC PIPA.',
            pipedaPrinciple: 'Principle 1 (Accountability & Scope)',
            sectionRef: 'PIPEDA Section 2(1) Definition of Federal Work, Undertaking or Business',
            opcTip: 'Know your sector! Federal jurisdiction changes employee privacy rules.'
          },
          {
            id: 'ep1_choice_2b',
            label: 'Option B: "PIPEDA overrides all provincial laws across Canada for employee files without exception."',
            pipedaVerdict: 'violation',
            points: 0,
            consequenceText: 'INCORRECT! PIPEDA does not apply to employee data in provincially regulated private businesses unless they operate in a territory or federal sector.',
            explanation: 'Under Canadian constitutional division of powers, PIPEDA covers employee data only in federally regulated organizations (FWUBs). Substantially similar provincial statutes apply elsewhere.',
            pipedaPrinciple: 'Scope & Jurisdiction',
            sectionRef: 'PIPEDA Section 26(2)(b)',
            opcTip: 'Always check if provincial privacy legislation takes precedence.'
          }
        ]
      },
      {
        id: 'ep1_p4',
        panelTitle: 'PANEL 4: The 10 Principles Oath',
        characterId: 'sterling',
        emotion: 'excited',
        sfx: 'APPROVED!',
        dialogue: 'Impressive start, Maya! You have established the jurisdictional baseline. Remember: Accountability, Purpose Identification, Consent, Collection Limitation, Retention Control, Accuracy, Safeguards, Openness, Access, and Challenging Compliance form the 10 Sacred Pillars of Schedule 1!',
        contextNote: 'Inspector Sterling from the OPC stamps your team’s preliminary training log.',
        visualCue: 'Inspector Sterling holds an official stamp that leaves a glowing gold PIPEDA APPROVED badge on screen.'
      }
    ]
  },
  {
    id: 'consent_collection',
    episodeNumber: 2,
    title: 'Episode 2: Consent & Collection Crisis',
    subtitle: 'Navigating Express vs. Implied Consent & Biometric Dilemmas',
    estimatedMinutes: 10,
    description: 'Leo and Chloe present aggressive growth initiatives involving biometrics, mobile app tracking, and sensitive health indicators. Test your ability to enforce meaningful consent standards.',
    badgeToUnlock: 'Master of Consent',
    panels: [
      {
        id: 'ep2_p1',
        panelTitle: 'PANEL 1: The Biometric Timeclock Proposal',
        characterId: 'chloe',
        emotion: 'excited',
        sfx: 'CLICK!',
        dialogue: 'We want to install facial recognition cameras at warehouse entrances to replace keycards! Employees won’t need to do anything—they just walk in. Since it’s just for building security, implied consent is fine, right?',
        contextNote: 'Biometric template data (facial geometry) is classified as highly sensitive personal information.',
        options: [
          {
            id: 'ep2_choice_1a',
            label: 'Option A: "Approve with implied consent. Security justifies seamless biometric scanning."',
            pipedaVerdict: 'violation',
            points: 0,
            consequenceText: 'MAJOR VIOLATION! Biometric data is inherently sensitive. Implied consent is NEVER sufficient under PIPEDA for biometric collection.',
            explanation: 'Under OPC Guidance on Biometrics and Principle 4.3.4, sensitive information (including fingerprints and facial templates) requires explicit, express opt-in consent. Furthermore, collection must meet the four-part test of necessity and proportionality.',
            pipedaPrinciple: 'Principle 3 (Consent) & Principle 4 (Limiting Collection)',
            sectionRef: 'Schedule 1 Section 4.3.4 & OPC Biometric Guidance',
            opcTip: 'Biometrics = High Sensitivity = Mandatory Express Consent + Less Intrusive Alternatives!'
          },
          {
            id: 'ep2_choice_1b',
            label: 'Option B: "Halt the initiative! Biometric facial data is highly sensitive. We need express consent, a clear legitimate purpose, and must offer less intrusive alternatives like smart cards."',
            pipedaVerdict: 'correct',
            points: 100,
            consequenceText: 'EXCELLENT DECISION! The OPC strictly enforces necessity and proportionality for biometrics.',
            explanation: 'Under PIPEDA, organizations cannot force employees or customers to surrender biometric data if a less privacy-intrusive alternative exists. Express consent and clear retention destruction policies are mandatory.',
            pipedaPrinciple: 'Principle 3 (Consent) & Principle 7 (Safeguards)',
            sectionRef: 'OPC Guidance on Biometrics in the Workplace',
            opcTip: 'Always evaluate if less intrusive means can achieve the security goal.'
          }
        ]
      },
      {
        id: 'ep2_choice_2_panel',
        panelTitle: 'PANEL 2: The E-Commerce App Location Tracking',
        characterId: 'leo',
        emotion: 'smug',
        sfx: 'TRACKING!',
        dialogue: 'Our mobile app tracks customer GPS coordinates 24/7—even when the app is running in the background! We hid it deep in page 42 of our Terms & Conditions. Is that legally compliant consent?',
        contextNote: 'In 2022, the OPC investigated a major Canadian fast-food app for continuous background geolocation tracking.',
        options: [
          {
            id: 'ep2_choice_2a',
            label: 'Option A: "Yes, users accepted the Terms of Service when downloading the app, so consent is legally established."',
            pipedaVerdict: 'violation',
            points: 0,
            consequenceText: 'SEVERE PIPEDA VIOLATION! Buried consent in lengthy legalese violates PIPEDA Section 6.5 (Meaningful Consent Guidelines).',
            explanation: 'Under Section 6.5 and the OPC Guidelines for Meaningful Consent, consent is only valid if it is reasonable to expect that the individual understands the nature, purpose, and consequences of the collection. Continuous background tracking requires explicit, clear prompt notices.',
            pipedaPrinciple: 'Principle 3 (Consent) & Principle 8 (Openness)',
            sectionRef: 'PIPEDA Section 6.5 & OPC Meaningful Consent Guidelines',
            opcTip: 'Burying notices in 40-page terms makes consent null and void!'
          },
          {
            id: 'ep2_choice_2b',
            label: 'Option B: "No! Section 6.5 requires meaningful consent. Continuous background tracking requires an explicit, just-in-time pop-up clearly explaining WHY location is needed."',
            pipedaVerdict: 'correct',
            points: 100,
            consequenceText: 'TEXTBOOK PIPEDA COMPLIANCE! You cited Section 6.5 and OPC app tracking precedents!',
            explanation: 'Under PIPEDA Section 6.5, consent is invalid if the average user cannot understand what is being collected. Just-in-time popups with unbundled choices are required for invasive location tracking.',
            pipedaPrinciple: 'Principle 3 (Consent) & Principle 2 (Identifying Purposes)',
            sectionRef: 'PIPEDA Section 6.5 & OPC Tim Hortons App Investigation',
            opcTip: 'Provide granular controls: "Allow while using app" vs "Never".'
          }
        ]
      },
      {
        id: 'ep2_p3',
        panelTitle: 'PANEL 3: De-identification & AI Analytics',
        characterId: 'alex',
        emotion: 'worried',
        sfx: 'GASP!',
        dialogue: 'Apex claims they sold my purchase history to AI researchers because my name was stripped out. But with 3 location points, anyone can re-identify me! Is "de-identified" data completely exempt from PIPEDA?',
        contextNote: 'De-identified vs Anonymized data under Canadian privacy principles.',
        options: [
          {
            id: 'ep2_choice_3a',
            label: 'Option A: "De-identified data remains personal information if there is a reasonable risk of re-identification. Consent is still required!"',
            pipedaVerdict: 'correct',
            points: 100,
            consequenceText: 'SPOT ON! The OPC distinguishes between simple de-identification (risk of re-id remains) and true irreversible anonymization.',
            explanation: 'Under PIPEDA, if information can be combined with external datasets to re-identify an individual, it retains its status as personal information. Robust risk assessments and contractual non-reidentification clauses are required.',
            pipedaPrinciple: 'Principle 4.5 (Limiting Use & Retention)',
            sectionRef: 'OPC Guidance on De-identification & Anonymization',
            opcTip: 'True anonymization requires irreversible removal of re-identification risk.'
          },
          {
            id: 'ep2_choice_3b',
            label: 'Option B: "Once names are removed, data is 100% free of PIPEDA restrictions."',
            pipedaVerdict: 'violation',
            points: 0,
            consequenceText: 'FALSE ASSUMPTION! Removing names alone (pseudonymization) does not eliminate re-identification risk in modern data analytics.',
            explanation: 'Combining location timestamps or postal codes with auxiliary data easily re-identifies individuals. The OPC treats data with re-identification risk as personal information.',
            pipedaPrinciple: 'Principle 4.5 (Limiting Use & Disclosure)',
            sectionRef: 'OPC Case Summaries on Metadata & Location Tracing',
            opcTip: 'Always perform a re-identification risk audit!'
          }
        ]
      }
    ]
  },
  {
    id: 'breach_crisis',
    episodeNumber: 3,
    title: 'Episode 3: The Data Breach Nightmare',
    subtitle: 'Section 10.1 Mandatory Reporting, RROSH Matrix & Crisis Control',
    estimatedMinutes: 12,
    description: 'RED ALERT! At 02:00 AM, Sam alerts you to an unencrypted database backup stolen by ransomware actors. Walk through mandatory PIPEDA Section 10.1 reporting rules, evaluate Real Risk of Significant Harm (RROSH), and notify affected individuals.',
    badgeToUnlock: 'Breach First Responder',
    panels: [
      {
        id: 'ep3_p1',
        panelTitle: 'PANEL 1: 02:14 AM — Cyber Incident Escalation',
        characterId: 'sam',
        emotion: 'shocked',
        sfx: 'SIREN!',
        dialogue: 'Maya! A stolen credential was used to exfiltrate an unencrypted database dump containing 45,000 customer files—including names, passwords, credit card fragments, and Social Insurance Numbers (SINs)! What are our immediate legal duties under PIPEDA Section 10.1?',
        contextNote: 'PIPEDA Division 1.1 (Section 10.1 - 10.3) mandates reporting breaches of security safeguards.',
        visualCue: 'Red alarm flashes across the comic panel background with hacking binary streams.'
      },
      {
        id: 'ep3_p2',
        panelTitle: 'PANEL 2: Real Risk of Significant Harm (RROSH) Test',
        characterId: 'maya',
        emotion: 'thinking',
        sfx: 'EVALUATING!',
        dialogue: 'Under Section 10.1(1), we must evaluate if this breach creates a "Real Risk of Significant Harm" (RROSH) to affected individuals. What factors dictate RROSH under PIPEDA?',
        contextNote: 'Significant harm includes bodily harm, humiliation, damage to reputation or relationships, loss of employment, business or professional opportunities, financial loss, identity theft, negative effects on credit record, and damage to property.',
        options: [
          {
            id: 'ep3_choice_1a',
            label: 'Option A: "RROSH is evaluated based on two statutory factors: (1) Sensitivity of the personal information, and (2) Probability that the information will be misused."',
            pipedaVerdict: 'correct',
            points: 100,
            consequenceText: 'CORRECT! PIPEDA Section 10.1(2) explicitly mandates these two core factors.',
            explanation: 'When SINs, financial data, and passwords are stolen by malicious actors, sensitivity is EXTREME and probability of misuse is CERTAIN. This unequivocally triggers mandatory OPC reporting and individual notification.',
            pipedaPrinciple: 'Principle 7 (Safeguards) & Section 10.1',
            sectionRef: 'PIPEDA Section 10.1(2) & Breach of Security Safeguards Regulations',
            opcTip: 'High Sensitivity + Malicious Theft = Automatic RROSH Trigger!'
          },
          {
            id: 'ep3_choice_1b',
            label: 'Option B: "RROSH only applies if more than 100,000 Canadians are impacted, regardless of data sensitivity."',
            pipedaVerdict: 'violation',
            points: 0,
            consequenceText: 'INCORRECT! PIPEDA has NO minimum numerical threshold for RROSH. A breach affecting even 1 person can create RROSH if sensitive data (like medical or financial info) is leaked.',
            explanation: 'PIPEDA Section 10.1 applies to ANY breach where significant harm is real, regardless of whether 1 or 1,000,000 individuals are involved.',
            pipedaPrinciple: 'Section 10.1 Mandatory Breach Notification',
            sectionRef: 'PIPEDA Section 10.1(1)',
            opcTip: 'Never confuse number of records with risk threshold!'
          }
        ]
      },
      {
        id: 'ep3_p3',
        panelTitle: 'PANEL 3: Reporting to OPC & Individual Notifications',
        characterId: 'sterling',
        emotion: 'angry',
        sfx: 'DEMAND!',
        dialogue: 'You have determined RROSH exists. When must you report to the Privacy Commissioner of Canada (OPC) and notify affected individuals?',
        contextNote: 'PIPEDA Section 10.1(3) sets strict timing requirements for reporting.',
        options: [
          {
            id: 'ep3_choice_2a',
            label: 'Option A: "Report to the OPC and notify affected individuals AS SOON AS FEASIBLE after determining that the breach occurred."',
            pipedaVerdict: 'correct',
            points: 100,
            consequenceText: 'FULL COMPLIANCE! "As soon as feasible" is PIPEDA’s legal statutory standard.',
            explanation: 'Unlike GDPR’s rigid 72-hour clock, PIPEDA requires notification "as soon as feasible". Notifications to individuals must contain description of breach, steps taken, guidance on mitigating harm, and contact details.',
            pipedaPrinciple: 'Section 10.1(3) & Section 10.1(6)',
            sectionRef: 'Breach of Security Safeguards Regulations Section 2-6',
            opcTip: 'Do not delay notifications while conducting months of forensic polish!'
          },
          {
            id: 'ep3_choice_2b',
            label: 'Option B: "Wait 90 days until forensic investigations are 100% complete before notifying anyone."',
            pipedaVerdict: 'violation',
            points: 0,
            consequenceText: 'CRIMINAL & REGULATORY DEFECT! Unreasonable delays violate Section 10.1 and expose individuals to identity theft.',
            explanation: 'Failing to report as soon as feasible violates PIPEDA and can lead to prosecution and statutory fines under Section 28.',
            pipedaPrinciple: 'Section 10.1(3)',
            sectionRef: 'PIPEDA Section 28 Offenses & Penalties',
            opcTip: 'Notify promptly so individuals can freeze credit profiles!'
          }
        ]
      },
      {
        id: 'ep3_p4',
        panelTitle: 'PANEL 4: The 24-Month Breach Record Rule',
        characterId: 'sam',
        emotion: 'thinking',
        sfx: 'LOGGING!',
        dialogue: 'What about minor breaches that DO NOT meet the RROSH threshold? Can we just delete those incident tickets and move on?',
        contextNote: 'PIPEDA Section 10.3 requires record keeping for ALL breaches of security safeguards.',
        options: [
          {
            id: 'ep3_choice_3a',
            label: 'Option A: "NO! Under PIPEDA Section 10.3, organizations MUST maintain a log of EVERY breach of security safeguards for at least 24 months, regardless of RROSH."',
            pipedaVerdict: 'correct',
            points: 100,
            consequenceText: 'MASTERFUL LEGAL KNOWLEDGE! Section 10.3 mandatory 24-month record keeping is verified.',
            explanation: 'PIPEDA Section 10.3 mandates maintaining breach logs for 24 months. The OPC can demand to audit these records at any time to verify your RROSH evaluations.',
            pipedaPrinciple: 'Section 10.3 Record Keeping',
            sectionRef: 'PIPEDA Section 10.3(1) & (2)',
            opcTip: 'Every security incident, big or small, must be logged in your 24-month audit register!'
          },
          {
            id: 'ep3_choice_3b',
            label: 'Option B: "If there is no RROSH, no record keeping is required."',
            pipedaVerdict: 'violation',
            points: 0,
            consequenceText: 'AUDIT FAILURE! Section 10.3 explicitly mandates keeping ALL breach records for 24 months.',
            explanation: 'Failing to maintain breach records is a punishable offence under PIPEDA Section 28(1).',
            pipedaPrinciple: 'Section 10.3 Record Keeping',
            sectionRef: 'PIPEDA Section 10.3',
            opcTip: 'Maintain a centralized digital breach log with timestamps and RROSH rationales.'
          }
        ]
      }
    ]
  },
  {
    id: 'cross_border',
    episodeNumber: 4,
    title: 'Episode 4: Cross-Border Transfers & Third-Party Vendors',
    subtitle: 'Outsourcing, Cloud Storage & Vendor Due Diligence',
    estimatedMinutes: 8,
    description: 'Leo wants to migrate Apex customer databases to a cheap cloud server hosted in foreign jurisdictions. Learn PIPEDA’s rules on transfers for processing, contractual protections, and foreign law enforcement access disclosures.',
    badgeToUnlock: 'Global Guardian',
    panels: [
      {
        id: 'ep4_p1',
        panelTitle: 'PANEL 1: Offshoring Data to Foreign Servers',
        characterId: 'leo',
        emotion: 'excited',
        sfx: 'SWOOSH!',
        dialogue: 'We can save 60% on infrastructure by moving customer support and analytics data to cloud servers in Texas and Ireland! Does PIPEDA prohibit storing Canadian data outside Canada?',
        contextNote: 'Transfer for processing vs Cross-border data residency under PIPEDA Principle 4.1.3.',
        options: [
          {
            id: 'ep4_choice_1a',
            label: 'Option A: "No! PIPEDA does NOT prohibit cross-border data transfers, provided Apex remains accountable, executes contractual safeguards, and notifies individuals in its privacy policy that data may be subject to foreign law enforcement access."',
            pipedaVerdict: 'correct',
            points: 100,
            consequenceText: 'EXACT PIPEDA POSITION! You demonstrated accurate understanding of Principle 4.1.3 and OPC Guidelines on Cross-Border Data Flows.',
            explanation: 'PIPEDA allows data transfers across borders ("transfer for processing") without requiring additional consent if it is consistent with the original purpose. However, the organization remains accountable under Principle 1 and must use contracts to ensure comparable protection.',
            pipedaPrinciple: 'Principle 1 (Accountability) & Principle 8 (Openness)',
            sectionRef: 'Principle 4.1.3 & OPC Guidelines for Processing Personal Data Across Borders',
            opcTip: 'Contractual protection + Transparency about foreign law access = Compliant Transfer!'
          },
          {
            id: 'ep4_choice_1b',
            label: 'Option B: "PIPEDA strictly forbids any Canadian customer data from crossing international borders under any circumstance."',
            pipedaVerdict: 'violation',
            points: 0,
            consequenceText: 'INCORRECT! PIPEDA is a technology-neutral framework that allows international data processing under strict contractual accountability.',
            explanation: 'Unlike certain provincial public sector laws, federal PIPEDA does not mandate Canadian data localization, provided comparable protection is guaranteed contractually.',
            pipedaPrinciple: 'Principle 4.1.3 (Accountability for Third Parties)',
            sectionRef: 'OPC Cross-Border Processing Policy Statement',
            opcTip: 'Do not confuse PIPEDA with public sector health data localization statutes.'
          }
        ]
      },
      {
        id: 'ep4_p2',
        panelTitle: 'PANEL 2: Vendor Due Diligence Audit',
        characterId: 'sam',
        emotion: 'thinking',
        sfx: 'AUDIT!',
        dialogue: 'Before signing with a third-party AI vendor, what specific contractual provisions must we include to satisfy PIPEDA Principle 4.1.3?',
        contextNote: 'Contractual requirements for third-party processors under PIPEDA.',
        options: [
          {
            id: 'ep4_choice_2a',
            label: 'Option A: "Include provisions for: restricted data use, robust encryption/security, mandatory breach notification back to Apex within 24 hours, right to audit, and prohibition against sub-processing without consent."',
            pipedaVerdict: 'correct',
            points: 100,
            consequenceText: 'FLAWLESS CONTRACTUAL SHIELD! These clauses meet all OPC vendor oversight standards.',
            explanation: 'Under Principle 4.1.3, an organization must use contractual or other means to provide a comparable level of protection while data is processed by a third party.',
            pipedaPrinciple: 'Principle 1 (Accountability) & Principle 7 (Safeguards)',
            sectionRef: 'Schedule 1 Section 4.1.3',
            opcTip: 'Always retain audit rights and mandate sub-processor approval.'
          },
          {
            id: 'ep4_choice_2b',
            label: 'Option B: "A verbal handshake agreement and a standard invoice are sufficient."',
            pipedaVerdict: 'violation',
            points: 0,
            consequenceText: 'NEGLIGENT VERDICT! Verbal agreements expose Apex to full legal liability if the vendor suffers a leak.',
            explanation: 'Without binding contractual safeguards, the primary organization faces immediate OPC enforcement for failing to protect data under Principle 4.1.3.',
            pipedaPrinciple: 'Principle 1 (Accountability)',
            sectionRef: 'PIPEDA Schedule 1 Section 4.1.3',
            opcTip: 'No contract = No compliance!'
          }
        ]
      }
    ]
  },
  {
    id: 'access_requests',
    episodeNumber: 5,
    title: 'Episode 5: Subject Access Requests & Legal Exceptions',
    subtitle: 'The 30-Day Deadline, Redactions & Statutory Exemptions',
    estimatedMinutes: 8,
    description: 'An aggrieved former employee, Alex Rivera, submits a formal PIPEDA Subject Access Request (SAR) demanding every email, internal chat, and file mentioning his name. Master Section 8 & Section 9 response deadlines, fee rules, and redaction exemptions.',
    badgeToUnlock: '30-Day Speedster',
    panels: [
      {
        id: 'ep5_p1',
        panelTitle: 'PANEL 1: The 30-Day Clock Begins',
        characterId: 'alex',
        emotion: 'angry',
        sfx: 'DEMAND!',
        dialogue: 'Under PIPEDA Principle 4.9, I hereby demand full copies of all personal records, performance reviews, internal Slack messages, and emails containing my name! You have 30 days!',
        contextNote: 'Section 8(1) sets the 30-day statutory clock for responding to access requests.',
        visualCue: 'A ticking digital clock counting down 30 days hangs over the panel.'
      },
      {
        id: 'ep5_p2',
        panelTitle: 'PANEL 2: Extending the 30-Day Timeline',
        characterId: 'chloe',
        emotion: 'worried',
        sfx: 'PANIC!',
        dialogue: 'Maya! Searching 500,000 internal Slack channels will take us 60 days! Can we extend the 30-day deadline under PIPEDA, and if so, how?',
        contextNote: 'PIPEDA Section 8(3) allows specific statutory extensions.',
        options: [
          {
            id: 'ep5_choice_1a',
            label: 'Option A: "Yes! Under Section 8(3), we can extend by up to 30 additional days if meeting the original limit would unreasonably interfere with operations, BUT we must notify Alex in writing within the first 30 days explaining the reason and his right to complain to the OPC."',
            pipedaVerdict: 'correct',
            points: 100,
            consequenceText: 'PERFECT STATUTORY PROCEDURE! Section 8(3) extension requirements followed flawlessly.',
            explanation: 'PIPEDA Section 8(3) permits extensions for up to 30 days (or longer if consultations are required), provided written notice of extension and OPC complaint rights are delivered within the initial 30 days.',
            pipedaPrinciple: 'Principle 9 (Individual Access) & Section 8(3)',
            sectionRef: 'PIPEDA Section 8(3) Extension Grounds',
            opcTip: 'Miss the initial 30-day notice window, and you lose the right to extend!'
          },
          {
            id: 'ep5_choice_1b',
            label: 'Option B: "Just ignore Alex until we finish searching, then reply whenever we are ready without sending any notice."',
            pipedaVerdict: 'violation',
            points: 0,
            consequenceText: 'DEEMED REFUSAL! Under Section 8(5), failing to respond within 30 days is legally treated as a refusal to give access.',
            explanation: 'Silent delays constitute a Section 8(5) deemed refusal, giving the requester immediate grounds to file a formal complaint with the OPC.',
            pipedaPrinciple: 'Section 8(5) Deemed Refusal',
            sectionRef: 'PIPEDA Section 8(5)',
            opcTip: 'Always respond within 30 days, even if just to serve a formal notice of extension.'
          }
        ]
      },
      {
        id: 'ep5_p3',
        panelTitle: 'PANEL 3: Redactions & Statutory Exemptions',
        characterId: 'maya',
        emotion: 'thinking',
        sfx: 'REDACTING!',
        dialogue: 'While compiling Alex’s file, we found emails containing confidential business strategies, legal advice from our attorney, and personal information about OTHER employees. What MUST we redact under Section 9?',
        contextNote: 'Section 9 sets mandatory and discretionary exemptions to individual access.',
        options: [
          {
            id: 'ep5_choice_2a',
            label: 'Option A: "Redact third-party personal information (mandatory under Section 9(1) unless consent is given), redact legal communications covered by solicitor-client privilege, and sever commercial confidential info—then provide the rest to Alex."',
            pipedaVerdict: 'correct',
            points: 100,
            consequenceText: 'EXPERT REDACTION MASTERY! You correctly applied Section 9(1) mandatory severability rules.',
            explanation: 'Under Section 9(1), an organization SHALL NOT give access if doing so would reveal personal information about a third party (unless severable). Section 9(3) protects solicitor-client privilege and confidential commercial information.',
            pipedaPrinciple: 'Principle 9 (Access) & Section 9 Exceptions',
            sectionRef: 'PIPEDA Section 9(1) & 9(3)',
            opcTip: 'Sever and release! Never withhold an entire 100-page document if only 2 lines need redaction.'
          },
          {
            id: 'ep5_choice_2b',
            label: 'Option B: "Refuse the ENTIRE access request because 1 page contains legal advice."',
            pipedaVerdict: 'violation',
            points: 0,
            consequenceText: 'ILLEGAL OVER-WITHHOLDING! PIPEDA mandates severability.',
            explanation: 'Section 9 requires organizations to sever exempt portions and provide access to the remaining personal information.',
            pipedaPrinciple: 'Principle 9 (Access) & Section 9 Severability',
            sectionRef: 'PIPEDA Section 9(2)',
            opcTip: 'Use blackout redaction tools to isolate privileged text while releasing the rest.'
          }
        ]
      }
    ]
  },
  {
    id: 'final_boss',
    episodeNumber: 6,
    title: 'Episode 6: The Ultimate OPC Audit Boss Challenge',
    subtitle: 'High-Stakes Compliance Audit with Inspector Sterling',
    estimatedMinutes: 12,
    description: 'Inspector Sterling from the Office of the Privacy Commissioner of Canada conducts a comprehensive compliance audit of Apex Global. Prove your total mastery of PIPEDA across 15 real-world corporate dilemmas to earn your PIPEDA Master Certification!',
    badgeToUnlock: 'PIPEDA Grand Guardian',
    panels: [
      {
        id: 'ep6_p1',
        panelTitle: 'PANEL 1: The Formal OPC Inspection Begins',
        characterId: 'sterling',
        emotion: 'excited',
        sfx: 'AUDIT BOSS!',
        dialogue: 'Welcome to the Final OPC Audit, CPO! I have 15 complex corporate scenarios testing every corner of PIPEDA—from Schedule 1 principles to C-27 reforms. Achieve 80% or higher to earn your official PIPEDA Compliance Master Certificate!',
        contextNote: 'Complete the interactive exam challenge below.',
        visualCue: 'Inspector Sterling unfolds a high-security gold ledger stamped with the OPC coat of arms.'
      }
    ]
  }
];
