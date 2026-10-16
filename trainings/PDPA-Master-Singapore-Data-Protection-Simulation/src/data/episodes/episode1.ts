import { Episode } from '../../types';
import { CHARACTERS } from '../characters';

export const EPISODE_1: Episode = {
  id: 'episode-1',
  number: 1,
  title: 'Episode 1: The Foundations & Scope of PDPA',
  subtitle: 'Unmasking Personal Data, NRIC Rules, and BCI Exemptions in Singapore',
  estimatedMinutes: 6,
  iconName: 'ShieldAlert',
  summary: 'Learn what constitutes Personal Data under Singapore law, master NRIC collection rules, recognize Business Contact Information (BCI) exemptions, and understand Data Intermediary obligations.',
  keyTakeaways: [
    'Personal Data includes any true or false data about an identifiable individual (e.g. NRIC, personal mobile, facial image).',
    'NRIC numbers can ONLY be collected if required by law or necessary for high-fidelity identity verification.',
    'Business Contact Information (BCI) used purely for business purposes is EXEMPT from PDPA Data Protection Provisions.',
    'Data Intermediaries process data for another firm, but the primary Data Controller remains responsible for compliance!'
  ],
  slides: [
    {
      id: 'ep1-s1',
      title: 'WELCOME TO LION CITY ENTERPRISE!',
      subtitle: 'Your First Day as Junior DPO Trainee',
      speaker: CHARACTERS.commanderShield,
      narration: 'SINGAPORE, 09:00 AM. Inside the high-tech compliance war room at Lion City Enterprise, Commander Shield steps up to the interactive holographic podium.',
      dialogue: "Welcome aboard Agent Maya! Singapore's Personal Data Protection Act (PDPA) was enacted to safeguard personal data in the private sector. As our newly minted DPO Trainee, your job is to shield over 500,000 customers from data breaches and regulatory fines!",
      comicStyle: 'single-panel',
      visualTheme: 'default',
      imagePromptDescription: 'A modern bright comic panel featuring Commander Shield pointing proudly to a glowing hologram map of Singapore with PDPA security icons.'
    },
    {
      id: 'ep1-s2',
      title: 'WHAT IS PERSONAL DATA?',
      subtitle: 'The Definition Under PDPA Section 2',
      speaker: CHARACTERS.cyberSentinel,
      narration: 'Cyber Sentinel hovers into view, displaying data streams and glowing classification boxes.',
      dialogue: "BEEP-BOOP! Personal data refers to data, whether true or not, about an individual who can be identified from that data alone, or combined with other accessible info! This includes NRIC/FIN numbers, personal mobile numbers, residential addresses, voice recordings, and biometric face scans!",
      comicStyle: 'single-panel',
      visualTheme: 'default'
    },
    {
      id: 'ep1-s3',
      title: 'DILEMMA 1: THE HOTEL LUCKY DRAW TRAP',
      subtitle: 'What Can You Ask On This Form?',
      speaker: CHARACTERS.leakMaster,
      narration: 'THE LEAK MASTER APPEARS! He hands you a proposed entry form for Lion City Hotel\'s inaugural Lucky Draw campaign, demanding full NRIC numbers from all entrants!',
      dialogue: "Mwahaha! To make sure no one cheats in our Lucky Draw for a free staycation, I am collecting full NRIC numbers, home addresses, monthly salary, and personal emails from all 10,000 entrants! Is this allowed under Singapore law?",
      comicStyle: 'dilemma-card',
      visualTheme: 'alert',
      choices: [
        {
          id: 'ep1-c1-a',
          text: 'HALT THE LEAK MASTER! Full NRIC collection for a lucky draw is a DIRECT VIOLATION of PDPC NRIC Guidelines.',
          isCorrect: true,
          impactScore: 20,
          reactionText: 'EXCELLENT DEFENSE! PDPC Advisory Guidelines strictly forbid collecting full NRIC numbers unless required by law or necessary to establish identity to a high degree of fidelity. A lucky draw DOES NOT justify NRIC collection!',
          pdpaSectionRef: 'PDPC NRIC Guidelines (2019)',
          explanation: 'Lucky draws do not pose significant safety or security risks. The hotel should collect partial identifiers (e.g. last 3 digits + letter SXXXX567A) or mobile phone numbers instead.'
        },
        {
          id: 'ep1-c1-b',
          text: 'ALLOW IT. Full NRIC is fine as long as customers sign a consent waiver at the bottom.',
          isCorrect: false,
          impactScore: -10,
          reactionText: 'POW! THAT IS INCORRECT! Under PDPC guidelines, consent CANNOT override the prohibition against collecting NRIC numbers unless an exception applies!',
          pdpaSectionRef: 'PDPC NRIC Guidelines Section 3',
          explanation: 'An organization cannot collect NRIC numbers simply by obtaining consent if there is no high-fidelity or statutory justification.'
        }
      ]
    },
    {
      id: 'ep1-s4',
      title: 'THE BUSINESS CONTACT INFORMATION (BCI) PUZZLE',
      subtitle: 'Are Business Emails Protected by PDPA?',
      speaker: CHARACTERS.commanderShield,
      narration: 'Lion City Tech\'s B2B Sales Director wants to send a corporate product catalog to 2,000 corporate executives using their work emails.',
      dialogue: "Agent Maya, our sales team collected business cards at a Fintech Seminar at Sands Expo. The business cards contain names, job titles, work phone numbers, and work email addresses (e.g. john.tan@dbs.com). Are these corporate contact details covered under the PDPA Data Protection Provisions?",
      comicStyle: 'dilemma-card',
      visualTheme: 'default',
      choices: [
        {
          id: 'ep1-c2-a',
          text: 'NO, BCI IS EXEMPT. Business Contact Information provided solely for business purposes is NOT covered by PDPA Data Protection Provisions.',
          isCorrect: true,
          impactScore: 20,
          reactionText: 'SPOT ON! Business Contact Information (BCI) - name, position, business phone, business email, business address - is EXEMPT from Parts 3 to 6 of the PDPA.',
          pdpaSectionRef: 'PDPA Section 2 & First Schedule',
          explanation: 'However, BCI must still be used solely for business purposes. BCI cannot be used for sending personal consumer spam or sold to consumer telemarketers!'
        },
        {
          id: 'ep1-c2-b',
          text: 'YES, BCI IS PROTECTED. You must get fresh express written consent before emailing any work address.',
          isCorrect: false,
          impactScore: -10,
          reactionText: 'INCORRECT! BCI is specifically carved out under Singapore law to facilitate legitimate commercial B2B communications.',
          pdpaSectionRef: 'PDPA First Schedule',
          explanation: 'Requiring individual consent for standard B2B business correspondence would paralyze corporate commerce.'
        }
      ]
    },
    {
      id: 'ep1-s5',
      title: 'CHECKLIST INTERACTIVE: NRIC COMPLIANCE AUDIT',
      subtitle: 'Evaluate 4 Real Corporate Practices at Lion City Group',
      speaker: CHARACTERS.cyberSentinel,
      narration: 'Cyber Sentinel presents 4 active operational procedures at Lion City Group. Select whether each practice is COMPLIANT or NON-COMPLIANT under PDPA NRIC Rules!',
      comicStyle: 'interactive-checklist',
      visualTheme: 'investigation',
      checklistItems: [
        {
          id: 'chk-1',
          text: 'Condominium guard post demanding visitors hand over physical NRIC cards in exchange for visitor entry passes.',
          isCompliant: false,
          explanation: 'NON-COMPLIANT! Guard posts are strictly prohibited from retaining physical NRIC cards under PDPC guidelines. They should inspect identity or record partial NRIC / mobile numbers.'
        },
        {
          id: 'chk-2',
          text: 'Private hospital registering patient full NRIC for medical records and MOH statutory reporting.',
          isCompliant: true,
          explanation: 'COMPLIANT! Healthcare providers are required under medical licensing laws and MOH regulations to accurately identify patients using NRIC.'
        },
        {
          id: 'chk-3',
          text: 'E-commerce website requiring customers to enter full NRIC number to claim a $5 discount coupon.',
          isCompliant: false,
          explanation: 'NON-COMPLIANT! Discounts do not require high-fidelity identification. Partial NRIC or phone number verification is sufficient.'
        },
        {
          id: 'chk-4',
          text: 'Licensed Moneylender recording full NRIC of loan applicant before disbursing credit.',
          isCompliant: true,
          explanation: 'COMPLIANT! Required under Moneylenders Act and MAS AML/CFT regulations.'
        }
      ]
    },
    {
      id: 'ep1-s6',
      title: 'DATA CONTROLLER VS. DATA INTERMEDIARY',
      subtitle: 'Who Takes the Blame When Cloud Vendors Leak Data?',
      speaker: CHARACTERS.inspectorLee,
      narration: 'Inspector Lee from PDPC steps into the room holding a formal investigation file.',
      dialogue: "Agent Maya! Lion City Tech hired 'CloudFast Vendor', an external Data Intermediary (DI), to host customer analytics. If CloudFast suffers a massive server breach due to weak passwords, who will PDPC hold liable for failing the Protection Obligation?",
      comicStyle: 'dilemma-card',
      visualTheme: 'alert',
      choices: [
        {
          id: 'ep1-c3-a',
          text: 'LION CITY TECH (Data Controller)! You can outsource processing, but you CANNOT outsource ultimate PDPA accountability.',
          isCorrect: true,
          impactScore: 20,
          reactionText: 'BINGO! Under PDPA Section 4(3), the primary organization remains fully responsible for ensuring its Data Intermediary complies with PDPA standards!',
          pdpaSectionRef: 'PDPA Section 4(3) & Protection Obligation',
          explanation: 'Lion City Tech must conduct vendor due diligence, enforce strict Data Protection Agreements (DPAs), and mandate encryption and security audits.'
        },
        {
          id: 'ep1-c3-b',
          text: 'CLOUDFAST VENDOR ONLY! Lion City Tech is 100% immune because a contract was signed.',
          isCorrect: false,
          impactScore: -10,
          reactionText: 'FALSE! Signing a vendor contract does NOT shield an organization from PDPC enforcement if vendor oversight was neglected.',
          pdpaSectionRef: 'PDPA Section 4(3)',
          explanation: 'PDPC frequently penalizes both the main organization and the data intermediary in joint breach rulings.'
        }
      ]
    }
  ]
};
