import { CharacterId, CharacterEmotion } from '../types';

export interface QuickQuote {
  id: string;
  character: CharacterId;
  emotion: CharacterEmotion;
  quote: string;
  topicTag: string; // e.g., 'ISO 29151', 'Data Protection', 'Trust', 'Growth'
}

export const CHARACTER_QUICK_QUOTES: QuickQuote[] = [
  // Agent Lexi
  {
    id: 'q-lexi-1',
    character: 'lexi',
    emotion: 'confident',
    quote: "Privacy isn't a roadblock—it's the titanium armor that lets your product move fast without breaking trust!",
    topicTag: 'Privacy Principles'
  },
  {
    id: 'q-lexi-2',
    character: 'lexi',
    emotion: 'happy',
    quote: "Unbundled consent forms and granular options make users feel respected, not manipulated. Always design with dignity!",
    topicTag: 'ISO 29151'
  },
  {
    id: 'q-lexi-3',
    character: 'lexi',
    emotion: 'thinking',
    quote: "When in doubt, crypto-shred! If you no longer have a legitimate business purpose for PII, delete it before it becomes liability.",
    topicTag: 'Data Retention'
  },
  {
    id: 'q-lexi-4',
    character: 'lexi',
    emotion: 'confident',
    quote: "ISO 29151 is your blueprint for global compliance. Master these controls, and no regulatory audit will ever intimidate you!",
    topicTag: 'Compliance Mastery'
  },

  // Bytes AI
  {
    id: 'q-bytes-1',
    character: 'bytes',
    emotion: 'happy',
    quote: "BEEP BOOP! Unencrypted passwords detected in the wild! Remember: AES-256 field encryption is my love language!",
    topicTag: 'Security & Encryption'
  },
  {
    id: 'q-bytes-2',
    character: 'bytes',
    emotion: 'surprised',
    quote: "SCANNING... Dark pattern detected! Asymmetric 'Reject All' buttons make my circuits overheat! Keep UI honest!",
    topicTag: 'Dark Patterns'
  },
  {
    id: 'q-bytes-3',
    character: 'bytes',
    emotion: 'confident',
    quote: "72-hour breach clock initialized! Immediate containment + automated microservice isolation = zero data catastrophe!",
    topicTag: 'Incident Response'
  },

  // Dr. Shadowbyte
  {
    id: 'q-shadowbyte-1',
    character: 'shadowbyte',
    emotion: 'thinking',
    quote: "I used to bypass firewalls for fun. Now I build ISO 29151 safeguards because true security is the ultimate technical challenge!",
    topicTag: 'Reformed Hacker'
  },
  {
    id: 'q-shadowbyte-2',
    character: 'shadowbyte',
    emotion: 'surprised',
    quote: "Staging database filled with live customer PII? Bad idea! Synthetic mock data saves you from a multimillion-dollar breach nightmare.",
    topicTag: 'Data Minimization'
  },
  {
    id: 'q-shadowbyte-3',
    character: 'shadowbyte',
    emotion: 'happy',
    quote: "Zero-knowledge encryption is beautiful! Even if someone intercepts the transmission payload, all they see is gibberish!",
    topicTag: 'Cryptography'
  },

  // CMO Buzz
  {
    id: 'q-buzz-1',
    character: 'buzz',
    emotion: 'happy',
    quote: "Growth update: Clear privacy notices and opt-in transparency actually INCREASED our customer conversion rates by 35%!",
    topicTag: 'Growth & Trust'
  },
  {
    id: 'q-buzz-2',
    character: 'buzz',
    emotion: 'thinking',
    quote: "No more confirmshaming microcopy! Real brand loyalty comes from empowering users, not tricking them into newsletters.",
    topicTag: 'User Experience'
  },
  {
    id: 'q-buzz-3',
    character: 'buzz',
    emotion: 'confident',
    quote: "Privacy is the new luxury feature! Customers gladly pay extra for products that keep their personal data safe and private.",
    topicTag: 'Brand Strategy'
  },

  // Auditor Thorne
  {
    id: 'q-thorne-1',
    character: 'thorne',
    emotion: 'confident',
    quote: "A clean audit trail isn't just about passing ISO inspection—it demonstrates fundamental respect for the humans behind the data.",
    topicTag: 'ISO Audit'
  },
  {
    id: 'q-thorne-2',
    character: 'thorne',
    emotion: 'thinking',
    quote: "Role-Based Access Control is non-negotiable. If your intern has root access to production databases, that's an instant major non-conformity!",
    topicTag: 'Access Control'
  },
  {
    id: 'q-thorne-3',
    character: 'thorne',
    emotion: 'happy',
    quote: "Continuous privacy monitoring and documented Privacy Impact Assessments earn my gold stamp of approval every single time!",
    topicTag: 'Continuous Compliance'
  }
];
