import { Episode } from '../types';

export const EPISODES: Episode[] = [
  {
    id: 1,
    title: 'The Federal Mandate',
    subtitle: 'Chapter 1: The Birth of FedRAMP & Cloud Security Law',
    issueNumber: 'ISSUE #1',
    estimatedMinutes: 6,
    summary: 'Discover why the federal government created FedRAMP, how OMB M-11-11 changed cloud purchasing forever, and the core differences between FISMA and FedRAMP.',
    coverImageSvg: `
      <svg viewBox="0 0 400 200" class="w-full h-48 rounded-lg border-2 border-black">
        <rect width="400" height="200" fill="#0f172a"/>
        <circle cx="200" cy="100" r="80" fill="#0284c7" fill-opacity="0.2"/>
        <path d="M120 140 Q 200 60 280 140 Z" fill="#38bdf8" fill-opacity="0.4" stroke="#e0f2fe" stroke-width="2"/>
        <text x="200" y="70" font-family="Bangers" font-size="32" text-anchor="middle" fill="#fde047">THE FEDERAL MANDATE</text>
        <text x="200" y="105" font-family="Bebas Neue" font-size="20" text-anchor="middle" fill="#ffffff">OMB M-11-11 & THE CLOUD-FIRST ERA</text>
        <rect x="130" y="125" width="140" height="30" rx="6" fill="#eab308" stroke="#000" stroke-width="2"/>
        <text x="200" y="145" font-family="Bangers" font-size="16" text-anchor="middle" fill="#000">START CHAPTER 1</text>
      </svg>
    `,
    panels: [
      {
        id: '1-1',
        speakerId: 'sam',
        dialogue: "Agent Alex! Emergency! Our cloud SaaS startup, 'Cloud Shield', wants to sell our cutting-edge analytics platform to the Department of Veterans Affairs and DoD! But their procurement officer said we need 'FedRAMP Authorization' or we can't touch federal data!",
        captionText: 'WASHINGTON D.C. — CLOUD SHIELD HEADQUARTERS',
        soundEffectText: 'ALERT!',
        soundEffectType: 'error',
        bgGradient: 'from-amber-100 to-amber-200',
        learningHighlights: [
          'Federal law mandates FedRAMP authorization for any cloud product (IaaS, PaaS, SaaS) holding federal executive branch data.',
          'Under OMB Memorandum M-11-11, federal agencies cannot use unauthorized cloud services.'
        ],
        nistRef: 'OMB Memo M-11-11 / 44 U.S.C. § 3551'
      },
      {
        id: '1-2',
        speakerId: 'alex',
        dialogue: "Don't panic, Sam! Before 2011, every federal agency audited cloud vendors independently. Imagine 400 agencies doing 400 different security audits for the same app! It was chaotic, expensive, and insecure. That's why FedRAMP was created: 'Do it once, use it many times!'",
        soundEffectText: 'EXPLAIN!',
        soundEffectType: 'click',
        bgGradient: 'from-cyan-100 to-sky-200',
        learningHighlights: [
          'FedRAMP core philosophy: "Assess Once, Authorize Many".',
          'Saves millions of taxpayer dollars and accelerates secure cloud adoption across the government.'
        ],
        nistRef: 'FedRAMP Strategic Plan'
      },
      {
        id: '1-3',
        speakerId: 'vance',
        dialogue: "Commander Vance here from the FedRAMP Program Management Office (PMO)! People confuse FISMA and FedRAMP. Listen closely: FISMA is the overarching federal law requiring agencies to secure IT. FedRAMP is the specific standardized framework for CLOUD products hosted outside agency datacenters!",
        captionText: 'FEDRAMP PMO HEADQUARTERS — GSA BUILDING',
        soundEffectText: 'ATTENTION!',
        soundEffectType: 'boom',
        bgGradient: 'from-yellow-100 to-amber-200',
        learningHighlights: [
          'FISMA governs federal agency IT overall.',
          'FedRAMP applies FISMA + NIST SP 800-53 specifically to commercial Cloud Service Providers (CSPs).'
        ],
        choices: [
          {
            text: "Ask: What happens if an agency uses a cloud service WITHOUT FedRAMP?",
            scoreBonus: 10,
            feedback: "Crucial question! Commander Vance explains federal compliance violations.",
            soundEffect: 'click'
          },
          {
            text: "Ask: Is FedRAMP mandatory for state and local governments too?",
            scoreBonus: 5,
            feedback: "FedRAMP applies to federal executive agencies, but StateRAMP now adapts it for state governments!",
            soundEffect: 'click'
          }
        ]
      },
      {
        id: '1-4',
        speakerId: 'vance',
        dialogue: "If an agency uses an unauthorized cloud product, they violate federal law (FISMA) and Executive Order 14028! Agency CISOs face severe Inspector General (IG) audit findings and immediate shutdown of the non-compliant system. That's why federal buyers ONLY shop on the official FedRAMP Marketplace!",
        soundEffectText: 'LAW ENFORCED!',
        soundEffectType: 'boom',
        bgGradient: 'from-rose-100 to-orange-200',
        learningHighlights: [
          'The FedRAMP Marketplace (fedramp.gov) is the public catalog of authorized cloud products.',
          'Executive Order 14028 mandated zero-trust principles and strict supply chain verification for federal cloud contracts.'
        ],
        nistRef: 'Executive Order 14028'
      }
    ],
    quiz: [
      {
        id: 'q1-1',
        prompt: 'What is the primary guiding philosophy and benefit of the FedRAMP program?',
        options: [
          'A) Require every federal agency to perform its own independent annual audit on cloud vendors.',
          'B) "Assess Once, Authorize Many" — creating a standardized security package leveraged across all agencies.',
          'C) Replace local datacenter firewalls with physical security guards.',
          'D) Exempt commercial SaaS vendors from NIST cybersecurity guidelines.'
        ],
        correctIndex: 1,
        detailedExplanation: 'FedRAMP standardized cloud security evaluations so that a security assessment performed once by an accredited 3PAO can be reused by multiple federal agencies, saving time and money.',
        nistControlRef: 'OMB Memorandum M-11-11',
        realWorldImpact: 'Prevents vendors from paying $200k+ for 50 separate agency audits when one FedRAMP authorization package suffices.'
      },
      {
        id: 'q1-2',
        prompt: 'How does FedRAMP differ from FISMA?',
        options: [
          'A) FISMA is a law governing internal federal agency IT; FedRAMP is the standardized cloud framework for commercial Cloud Service Providers (CSPs).',
          'B) FISMA applies only to mobile apps, whereas FedRAMP applies to mainframe computers.',
          'C) FedRAMP is voluntary, whereas FISMA is only enforced during wartime.',
          'D) FISMA is managed by NASA, while FedRAMP is managed by the FCC.'
        ],
        correctIndex: 0,
        detailedExplanation: 'FISMA (Federal Information Security Modernization Act) establishes legal cybersecurity requirements for federal information systems. FedRAMP applies FISMA requirements to cloud environments using NIST SP 800-53 standards.',
        nistControlRef: '44 U.S.C. § 3551 / NIST SP 800-37',
        realWorldImpact: 'Commercial cloud providers seeking federal customers must conform to FedRAMP, whereas internal agency data centers follow FISMA RMF directly.'
      }
    ]
  },
  {
    id: 2,
    title: 'The Three Pillars of Categorization',
    subtitle: 'Chapter 2: FIPS 199 Impact Levels & Baseline Controls',
    issueNumber: 'ISSUE #2',
    estimatedMinutes: 7,
    summary: 'Learn how FIPS 199 categorizes federal data into Low, Moderate, and High impact baselines, and understand the streamlined FedRAMP Tailored (LiS-SaaS) path.',
    coverImageSvg: `
      <svg viewBox="0 0 400 200" class="w-full h-48 rounded-lg border-2 border-black">
        <rect width="400" height="200" fill="#1e1b4b"/>
        <rect x="30" y="40" width="100" height="120" rx="8" fill="#10b981" stroke="#000" stroke-width="3"/>
        <text x="80" y="90" font-family="Bangers" font-size="24" text-anchor="middle" fill="#000">LOW</text>
        <text x="80" y="120" font-family="Bebas Neue" font-size="16" text-anchor="middle" fill="#000">~156 Controls</text>

        <rect x="150" y="40" width="100" height="120" rx="8" fill="#f59e0b" stroke="#000" stroke-width="3"/>
        <text x="200" y="90" font-family="Bangers" font-size="24" text-anchor="middle" fill="#000">MODERATE</text>
        <text x="200" y="120" font-family="Bebas Neue" font-size="16" text-anchor="middle" fill="#000">~325 Controls</text>

        <rect x="270" y="40" width="100" height="120" rx="8" fill="#ef4444" stroke="#000" stroke-width="3"/>
        <text x="320" y="90" font-family="Bangers" font-size="24" text-anchor="middle" fill="#000">HIGH</text>
        <text x="320" y="120" font-family="Bebas Neue" font-size="16" text-anchor="middle" fill="#000">~421 Controls</text>
      </svg>
    `,
    panels: [
      {
        id: '2-1',
        speakerId: 'sam',
        dialogue: "Agent Alex! Cloud Shield has over 50 different microservices. How do we know how many security controls we have to implement? Is there a one-size-fits-all checklist?",
        soundEffectText: 'QUESTION!',
        soundEffectType: 'click',
        bgGradient: 'from-orange-100 to-amber-200',
        learningHighlights: [
          'FedRAMP uses FIPS 199 categorization based on three security objectives: Confidentiality, Integrity, and Availability (CIA).'
        ],
        nistRef: 'FIPS PUB 199 / NIST SP 800-60'
      },
      {
        id: '2-2',
        speakerId: 'alex',
        dialogue: "No one-size-fits-all, Sam! FIPS 199 categorizes systems into three Impact Levels based on the potential damage if the system is breached: Low, Moderate, or High! The higher the risk, the more NIST SP 800-53 security controls you must enforce!",
        soundEffectText: 'CATEGORIZE!',
        soundEffectType: 'chime',
        bgGradient: 'from-cyan-100 to-sky-200',
        learningHighlights: [
          'Low Impact: Limited adverse effect (loss of non-sensitive public info). ~156 controls.',
          'Moderate Impact: Serious adverse effect (operational disruption, financial loss, non-critical PII). ~325 controls (~80% of FedRAMP applications).',
          'High Impact: Severe or catastrophic adverse effect (national security, emergency services, critical health data). ~421 controls.'
        ],
        nistRef: 'NIST SP 800-53 Rev 5 Baselines'
      },
      {
        id: '2-3',
        speakerId: 'zhang',
        dialogue: "Inspector Zhang here! In the Department of Defense and civilian federal agencies, Moderate Impact is the most common (~80% of FedRAMP applications). If a breach occurs at Moderate level, agency operations suffer serious harm, significant financial loss, or personal privacy compromise!",
        captionText: 'DOD AUTHORIZING OFFICIAL OFFICE',
        soundEffectText: 'EVALUATE!',
        soundEffectType: 'boom',
        bgGradient: 'from-purple-100 to-indigo-200',
        learningHighlights: [
          'FIPS 199 rule: The overall system categorization equals the HIGHEST impact level among Confidentiality, Integrity, or Availability (High Water Mark principle).'
        ],
        choices: [
          {
            text: "Ask about the High Water Mark rule: If Confidentiality is Moderate, but Integrity is High, what is the system level?",
            scoreBonus: 10,
            feedback: "Correct thinking! High Water Mark dictates the system is HIGH Impact overall.",
            soundEffect: 'chime'
          },
          {
            text: "Ask: What if our SaaS tool only handles simple event registration with no PII?",
            scoreBonus: 10,
            feedback: "That qualifies for FedRAMP Tailored (LiS-SaaS)!",
            soundEffect: 'click'
          }
        ]
      },
      {
        id: '2-4',
        speakerId: 'vance',
        dialogue: "For low-risk SaaS applications like event scheduling or customer feedback forms that store NO Personally Identifiable Information (PII), we developed FedRAMP Tailored (LiS-SaaS)! It drastically reduces the control burden so simple cloud tools can get authorized in weeks!",
        soundEffectText: 'STREAMLINED!',
        soundEffectType: 'fanfare',
        bgGradient: 'from-emerald-100 to-teal-200',
        learningHighlights: [
          'FedRAMP Tailored (LiS-SaaS) is specifically for Low-Impact SaaS products.',
          'Requires no PII handling and minimal integration into government networks.'
        ],
        nistRef: 'FedRAMP Tailored Policy'
      }
    ],
    quiz: [
      {
        id: 'q2-1',
        prompt: 'According to the FIPS 199 "High Water Mark" principle, if a cloud system has Confidentiality = Moderate, Integrity = Low, and Availability = High, what is the overall system baseline?',
        options: [
          'A) Low Impact Baseline',
          'B) Moderate Impact Baseline',
          'C) High Impact Baseline',
          'D) Average Impact Baseline'
        ],
        correctIndex: 2,
        detailedExplanation: 'The High Water Mark principle dictates that the highest impact level assigned to any of the three CIA security objectives determines the overall system categorization level (High).',
        nistControlRef: 'FIPS PUB 199 Section 3',
        realWorldImpact: 'If one component handles mission-critical availability (High), the entire SSP package must satisfy High Baseline NIST controls.'
      },
      {
        id: 'q2-2',
        prompt: 'Which FedRAMP baseline applies to approximately 80% of authorized cloud products, protecting data where loss would cause "serious adverse effect" on agency operations?',
        options: [
          'A) LiS-SaaS Baseline',
          'B) Moderate Impact Baseline',
          'C) High Impact Baseline',
          'D) Top Secret Clearance Baseline'
        ],
        correctIndex: 1,
        detailedExplanation: 'The FedRAMP Moderate baseline (~325 controls) covers most cloud applications storing non-cleared federal data, PII, and financial records.',
        nistControlRef: 'NIST SP 800-53 Rev 5 Moderate Baseline',
        realWorldImpact: 'Moderate is the sweet spot for enterprise SaaS vendors targeting civilian federal agencies.'
      }
    ]
  },
  {
    id: 3,
    title: 'The Path to Authorization',
    subtitle: 'Chapter 3: JAB P-ATO vs Agency ATO Pathways',
    issueNumber: 'ISSUE #3',
    estimatedMinutes: 8,
    summary: 'Compare the two primary authorization pathways: Joint Authorization Board (JAB P-ATO) versus Agency Authorization (Agency ATO), and understand the 4 authorization phases.',
    coverImageSvg: `
      <svg viewBox="0 0 400 200" class="w-full h-48 rounded-lg border-2 border-black">
        <rect width="400" height="200" fill="#0284c7"/>
        <!-- Two Forked Paths -->
        <path d="M200 180 L 200 120 L 100 50" fill="none" stroke="#fde047" stroke-width="8" stroke-linecap="round"/>
        <path d="M200 120 L 300 50" fill="none" stroke="#a855f7" stroke-width="8" stroke-linecap="round"/>
        <rect x="40" y="20" width="120" height="40" rx="6" fill="#fde047" stroke="#000" stroke-width="2"/>
        <text x="100" y="45" font-family="Bangers" font-size="18" text-anchor="middle" fill="#000">JAB P-ATO PATH</text>
        <rect x="240" y="20" width="120" height="40" rx="6" fill="#a855f7" stroke="#000" stroke-width="2"/>
        <text x="300" y="45" font-family="Bangers" font-size="18" text-anchor="middle" fill="#fff">AGENCY ATO PATH</text>
      </svg>
    `,
    panels: [
      {
        id: '3-1',
        speakerId: 'sam',
        dialogue: "Agent Alex! We're ready to start our FedRAMP journey! But someone told me we have to choose between 'JAB Path' and 'Agency Path'. What is the difference?",
        soundEffectText: 'DECISION TIME!',
        soundEffectType: 'click',
        bgGradient: 'from-amber-100 to-orange-200',
        learningHighlights: [
          'There are two main pathways to achieve FedRAMP Authorization: JAB Authorization (P-ATO) and Agency Authorization (ATO).'
        ],
        nistRef: 'FedRAMP Authorization Playbook'
      },
      {
        id: '3-2',
        speakerId: 'vance',
        dialogue: "The JAB (Joint Authorization Board) path grants a Provisional ATO (P-ATO). The JAB consists of the CISOs of DoD, DHS, and GSA. They select ~12 high-demand cloud products per year via 'FedRAMP Connect'. A P-ATO means the highest council vetted you, making it super easy for ANY agency to adopt you!",
        captionText: 'JAB SELECTION BOARD',
        soundEffectText: 'ELITE SELECTION!',
        soundEffectType: 'fanfare',
        bgGradient: 'from-yellow-100 to-amber-200',
        learningHighlights: [
          'JAB grants a Provisional Authority to Operate (P-ATO).',
          'JAB does NOT accept financial risk; individual agencies still leverage the P-ATO to grant their own final ATO.'
        ],
        nistRef: 'FedRAMP Connect Evaluation Criteria'
      },
      {
        id: '3-3',
        speakerId: 'zhang',
        dialogue: "The Agency ATO path is used by ~80% of vendors! You partner directly with an active Agency Sponsor (like Veterans Affairs or NASA). The Agency Authorizing Official (AO) reviews your package, accepts the risk, and issues an official Agency ATO. Other agencies can then leverage that package!",
        captionText: 'AGENCY SPONSORSHIP REVIEW',
        soundEffectText: 'AGENCY PARTNERSHIP!',
        soundEffectType: 'boom',
        bgGradient: 'from-purple-100 to-indigo-200',
        learningHighlights: [
          'Agency Path requires an active Federal Agency Sponsor.',
          'The Agency AO bears the legal and operational risk for granting the ATO.'
        ],
        choices: [
          {
            text: "Which path is faster if we already have a paying agency customer?",
            scoreBonus: 10,
            feedback: "Agency ATO path! Having a committed agency sponsor accelerates the process.",
            soundEffect: 'chime'
          },
          {
            text: "Can a vendor apply to JAB if they don't have an agency sponsor?",
            scoreBonus: 10,
            feedback: "Yes! JAB selection is based on government-wide demand, not a single sponsor.",
            soundEffect: 'click'
          }
        ]
      },
      {
        id: '3-4',
        speakerId: 'cyber',
        dialogue: "Regardless of path, every vendor passes through 4 Mandatory Phases: 1) Readiness Assessment (RAR), 2) Pre-Assessment & SSP Preparation, 3) Full Security Assessment (SAP/SAR by 3PAO), and 4) Authorization Decision by the AO or JAB!",
        soundEffectText: '4 PHASES!',
        soundEffectType: 'chime',
        bgGradient: 'from-emerald-100 to-teal-200',
        learningHighlights: [
          'Phase 1: Readiness (3PAO RAR -> "FedRAMP Ready")',
          'Phase 2: Pre-Assessment (SSP, CIS, CRM)',
          'Phase 3: Full Assessment (3PAO SAP, Testing, SAR, POA&M)',
          'Phase 4: Authorization (PMO Review, AO Signature -> "FedRAMP Authorized")'
        ],
        nistRef: 'FedRAMP Lifecycle Guide'
      }
    ],
    quiz: [
      {
        id: 'q3-1',
        prompt: 'What is the key difference between a JAB P-ATO and an Agency ATO?',
        options: [
          'A) JAB grants a Provisional ATO vetted by DoD/DHS/GSA CISOs; an Agency ATO is granted directly by a specific agency Authorizing Official (AO) who assumes the risk.',
          'B) JAB ATOs are valid for 50 years, while Agency ATOs expire after 30 days.',
          'C) JAB path is for hardware vendors only, while Agency path is for cloud apps.',
          'D) JAB P-ATO allows vendors to bypass 3PAO testing.'
        ],
        correctIndex: 0,
        detailedExplanation: 'JAB issues a Provisional ATO (P-ATO) after rigorous multi-agency CISO review. Individual agencies leverage the P-ATO package to issue their own formal Agency ATO.',
        nistControlRef: 'FedRAMP Authorization Paths Guide',
        realWorldImpact: 'Having a JAB P-ATO significantly speeds up sales cycles across all 400+ federal agencies.'
      },
      {
        id: 'q3-2',
        prompt: 'What are the 4 sequential phases of achieving FedRAMP Authorization?',
        options: [
          'A) Coding -> Marketing -> Sales -> Billing',
          'B) Readiness Assessment -> Pre-Assessment (SSP) -> Full Security Assessment (3PAO SAR) -> Authorization Decision',
          'C) Penetration Testing -> Press Release -> JAB Approval -> Incident Response',
          'D) FIPS Certification -> ISO 27001 -> SOC 2 Type II -> FedRAMP Seal'
        ],
        correctIndex: 1,
        detailedExplanation: 'The 4 formal phases ensure the system moves systematically from initial readiness (RAR) to documentation (SSP), independent testing (SAR), and final agency risk acceptance (ATO).',
        nistControlRef: 'FedRAMP Lifecycle Guide',
        realWorldImpact: 'Skipping pre-assessment documentation leads to failing the 3PAO audit and losing months of progress.'
      }
    ]
  },
  {
    id: 4,
    title: 'Defining the Authorization Boundary',
    subtitle: 'Chapter 4: The Boundary Wall & FIPS 140 Cryptography',
    issueNumber: 'ISSUE #4',
    estimatedMinutes: 8,
    summary: 'Master the architectural boundary requirements, interconnected third-party services, data flow diagrams, and FIPS 140-2/3 cryptographic validation.',
    coverImageSvg: `
      <svg viewBox="0 0 400 200" class="w-full h-48 rounded-lg border-2 border-black">
        <rect width="400" height="200" fill="#0f172a"/>
        <!-- Shield Boundary Box -->
        <rect x="60" y="30" width="280" height="140" rx="12" fill="#0284c7" fill-opacity="0.3" stroke="#fde047" stroke-width="4" stroke-dasharray="8 4"/>
        <text x="200" y="60" font-family="Bangers" font-size="22" text-anchor="middle" fill="#fde047">FEDRAMP AUTHORIZATION BOUNDARY</text>
        <circle cx="120" cy="110" r="25" fill="#38bdf8" stroke="#000" stroke-width="2"/>
        <text x="120" y="115" font-family="Bebas Neue" font-size="12" text-anchor="middle" fill="#000">SaaS App</text>
        <circle cx="200" cy="110" r="25" fill="#38bdf8" stroke="#000" stroke-width="2"/>
        <text x="200" y="115" font-family="Bebas Neue" font-size="12" text-anchor="middle" fill="#000">DB Cluster</text>
        <circle cx="280" cy="110" r="25" fill="#10b981" stroke="#000" stroke-width="2"/>
        <text x="280" y="115" font-family="Bebas Neue" font-size="12" text-anchor="middle" fill="#000">AWS GovCloud</text>
      </svg>
    `,
    labType: 'boundary',
    panels: [
      {
        id: '4-1',
        speakerId: 'vex',
        dialogue: "Mwahaha! I am Hacker Vex! I don't need to break your main cloud database directly. I'll just infiltrate Cloud Shield through your unmonitored third-party marketing API or developer CI/CD server that crosses your perimeter without encryption!",
        soundEffectText: 'INFILTRATE!',
        soundEffectType: 'error',
        bgGradient: 'from-rose-100 to-red-200',
        learningHighlights: [
          'Threat actors exploit weak external connections, unmonitored APIs, and non-FedRAMP third-party dependencies.'
        ],
        nistRef: 'NIST SP 800-53 Rev 5 SC-7 / CA-3'
      },
      {
        id: '4-2',
        speakerId: 'alex',
        dialogue: "Not on my watch, Vex! That is why FedRAMP requires an explicit AUTHORIZATION BOUNDARY! The boundary encapsulates ALL architecture, servers, databases, code repositories, and external connections that store, process, or transmit federal data!",
        soundEffectText: 'SHIELD UP!',
        soundEffectType: 'boom',
        bgGradient: 'from-cyan-100 to-sky-200',
        learningHighlights: [
          'Authorization Boundary Architecture (ABA) must detail every ingress/egress point, internal microservice, and administrative access path.',
          'Corporate networks MUST be separated from the Production FedRAMP boundary.'
        ],
        nistRef: 'FedRAMP Boundary Guidance'
      },
      {
        id: '4-3',
        speakerId: 'sam',
        dialogue: "Wait, Agent Alex! What if Cloud Shield relies on external third-party services inside our app, like SendGrid for emails or Okta for authentication? Can we use standard commercial SaaS tools?",
        soundEffectText: 'DEPENDENCY CHECK!',
        soundEffectType: 'click',
        bgGradient: 'from-amber-100 to-orange-200',
        learningHighlights: [
          'External services handling federal data inside the boundary MUST be FedRAMP Authorized at an EQUAL or HIGHER impact level!'
        ],
        choices: [
          {
            text: "Ask: What if a external service is NOT FedRAMP Authorized?",
            scoreBonus: 10,
            feedback: "Then it must be fully pulled inside the boundary, or replaced with a FedRAMP authorized alternative!",
            soundEffect: 'error'
          },
          {
            text: "Ask: What encryption is required for data crossing the boundary?",
            scoreBonus: 10,
            feedback: "FIPS 140-2 / FIPS 140-3 validated encryption modules!",
            soundEffect: 'chime'
          }
        ]
      },
      {
        id: '4-4',
        speakerId: 'cyber',
        dialogue: "Dr. Cyber here with a vital rule! Standard AES-256 is NOT enough unless it uses a NIST-validated FIPS 140-2 or FIPS 140-3 Cryptographic Module! All data in transit across the boundary (TLS 1.2/1.3) and data at rest (disk encryption) MUST enforce FIPS validated algorithms!",
        soundEffectText: 'FIPS VALIDATED!',
        soundEffectType: 'chime',
        bgGradient: 'from-emerald-100 to-teal-200',
        learningHighlights: [
          'FIPS 140-2 / 140-3 validation is issued by NIST Cryptographic Module Validation Program (CMVP).',
          'Using unvalidated encryption libraries triggers an automatic HIGH finding during a 3PAO audit.'
        ],
        nistRef: 'NIST SP 800-53 SC-12 / SC-13'
      }
    ],
    quiz: [
      {
        id: 'q4-1',
        prompt: 'If a FedRAMP Moderate Cloud Service Provider (CSP) relies on an external identity provider (IdP) for user authentication, what requirement must the IdP meet?',
        options: [
          'A) It can be any free open-source software hosted anywhere.',
          'B) It must be FedRAMP Authorized at the Moderate or High impact level.',
          'C) It only needs a SOC 2 Type I report.',
          'D) It is exempt from FedRAMP rules if hosted on a mobile phone.'
        ],
        correctIndex: 1,
        detailedExplanation: 'External cloud services that handle or process federal data within a FedRAMP system boundary must be FedRAMP Authorized at an impact level equal to or higher than the primary CSP.',
        nistControlRef: 'FedRAMP Boundary Guidance Section 4',
        realWorldImpact: 'Using a non-FedRAMP third-party API inside your SaaS architecture invalidates your authorization boundary.'
      },
      {
        id: 'q4-2',
        prompt: 'Why is standard open-source AES-256 encryption insufficient for FedRAMP without FIPS validation?',
        options: [
          'A) AES-256 is obsolete and replaced by DES.',
          'B) FedRAMP requires that cryptographic implementations be formally tested and validated under NIST FIPS 140-2 or FIPS 140-3 by the CMVP.',
          'C) Encryption is only required for physical hard drives in agency basements.',
          'D) FIPS validation allows agencies to read encrypted passwords in plain text.'
        ],
        correctIndex: 1,
        detailedExplanation: 'FedRAMP control SC-13 mandates FIPS 140-2/140-3 validated cryptographic modules to ensure algorithms are implemented correctly without backdoor flaws.',
        nistControlRef: 'NIST SP 800-53 SC-13',
        realWorldImpact: 'Enabling FIPS mode in operating systems (e.g., RHEL FIPS mode, AWS FIPS endpoints) is mandatory for compliance.'
      }
    ]
  },
  {
    id: 5,
    title: 'Crafting the Package',
    subtitle: 'Chapter 5: SSP, SAP, SAR & POA&M Management',
    issueNumber: 'ISSUE #5',
    estimatedMinutes: 8,
    summary: 'Deep dive into the core documentation suite: System Security Plan (SSP), Customer Responsibility Matrix (CRM), Security Assessment Report (SAR), and Plan of Action & Milestones (POA&M).',
    coverImageSvg: `
      <svg viewBox="0 0 400 200" class="w-full h-48 rounded-lg border-2 border-black">
        <rect width="400" height="200" fill="#f59e0b"/>
        <!-- 4 Document Icons -->
        <rect x="40" y="40" width="65" height="110" rx="4" fill="#fff" stroke="#000" stroke-width="3"/>
        <text x="72" y="85" font-family="Bangers" font-size="20" text-anchor="middle" fill="#000">SSP</text>

        <rect x="125" y="40" width="65" height="110" rx="4" fill="#fff" stroke="#000" stroke-width="3"/>
        <text x="157" y="85" font-family="Bangers" font-size="20" text-anchor="middle" fill="#000">SAP</text>

        <rect x="210" y="40" width="65" height="110" rx="4" fill="#fff" stroke="#000" stroke-width="3"/>
        <text x="242" y="85" font-family="Bangers" font-size="20" text-anchor="middle" fill="#000">SAR</text>

        <rect x="295" y="40" width="65" height="110" rx="4" fill="#fff" stroke="#000" stroke-width="3"/>
        <text x="327" y="85" font-family="Bangers" font-size="18" text-anchor="middle" fill="#ef4444">POA&M</text>
      </svg>
    `,
    labType: 'ssp_poam',
    panels: [
      {
        id: '5-1',
        speakerId: 'sam',
        dialogue: "Phew! My desk is covered in documents! Agent Alex, what is this 800-page document called the System Security Plan (SSP)? Why is it so enormous?",
        soundEffectText: 'STACK OF PAPERS!',
        soundEffectType: 'click',
        bgGradient: 'from-amber-100 to-yellow-200',
        learningHighlights: [
          'The System Security Plan (SSP) is the foundational document of the FedRAMP authorization package.'
        ],
        nistRef: 'NIST SP 800-18 / FedRAMP SSP Template'
      },
      {
        id: '5-2',
        speakerId: 'alex',
        dialogue: "The SSP is your Cloud Fortress Blueprint, Sam! It explicitly details HOW your company satisfies every single control in NIST SP 800-53. For Moderate baseline, that's over 325 detailed control implementation statements explaining WHO, WHAT, WHEN, HOW, and WHERE security is enforced!",
        soundEffectText: 'BLUEPRINT!',
        soundEffectType: 'chime',
        bgGradient: 'from-cyan-100 to-sky-200',
        learningHighlights: [
          'Control Implementation Statements (CIS) must avoid vague language like "we plan to". Statements must describe CURRENT operational status.',
          'Must include Customer Responsibility Matrix (CRM) explaining shared vs customer responsibilities.'
        ],
        nistRef: 'FedRAMP Control Implementation Guide'
      },
      {
        id: '5-3',
        speakerId: 'cyber',
        dialogue: "During testing, I create the Security Assessment Plan (SAP) to map out audit scope. Once testing ends, I author the Security Assessment Report (SAR). The SAR logs every vulnerability, scan finding, and failed control discovered during testing!",
        captionText: '3PAO AUDIT LAB',
        soundEffectText: 'AUDIT REPORT!',
        soundEffectType: 'boom',
        bgGradient: 'from-emerald-100 to-teal-200',
        learningHighlights: [
          'SAP = Pre-audit testing roadmap.',
          'SAR = Post-audit report card containing all findings, risk ratings, and penetration test outcomes.'
        ],
        choices: [
          {
            text: "What happens if the SAR reveals unresolved security vulnerabilities?",
            scoreBonus: 10,
            feedback: "They must be logged into the Plan of Action and Milestones (POA&M)!",
            soundEffect: 'chime'
          },
          {
            text: "Can a vendor edit or delete findings from the 3PAO SAR?",
            scoreBonus: 10,
            feedback: "NEVER! The 3PAO is an independent auditor. Tampering destroys accreditation.",
            soundEffect: 'error'
          }
        ]
      },
      {
        id: '5-4',
        speakerId: 'vance',
        dialogue: "Any weakness found in the SAR or monthly vulnerability scans goes straight to the Plan of Action and Milestones (POA&M)! FedRAMP enforces strict ticking timers: High severity flaws must be fixed within 30 days! Moderate in 90 days! Fail to remediate, and your ATO gets REVOKED!",
        soundEffectText: 'TICKING CLOCK!',
        soundEffectType: 'error',
        bgGradient: 'from-rose-100 to-orange-200',
        learningHighlights: [
          'FedRAMP POA&M Timelines: High = 30 Calendar Days, Moderate = 90 Calendar Days, Low = 180 Calendar Days.',
          'Vendor-dependency delays require formal deviation requests to the Authorizing Official.'
        ],
        nistRef: 'FedRAMP ConMon Guide / POA&M Template'
      }
    ],
    quiz: [
      {
        id: 'q5-1',
        prompt: 'What are the mandatory FedRAMP remediation timelines for security vulnerabilities logged in a POA&M?',
        options: [
          'A) High = 30 days, Moderate = 90 days, Low = 180 days',
          'B) High = 1 year, Moderate = 2 years, Low = Never',
          'C) High = 24 hours, Moderate = 48 hours, Low = 7 days',
          'D) All vulnerabilities must be fixed within 10 minutes.'
        ],
        correctIndex: 0,
        detailedExplanation: 'FedRAMP Continuous Monitoring guidelines strictly require High severity findings to be remediated within 30 days, Moderate within 90 days, and Low within 180 days.',
        nistControlRef: 'FedRAMP Continuous Monitoring Strategy Guide',
        realWorldImpact: 'Missing a 30-day High POA&M deadline without an approved deviation can trigger immediate ATO suspension.'
      },
      {
        id: 'q5-2',
        prompt: 'What is the purpose of the Customer Responsibility Matrix (CRM / CIS) included in the SSP?',
        options: [
          'A) To charge customers extra fees for support tickets.',
          'B) To define which security controls are fully met by the CSP, which are shared, and which must be configured by the customer agency.',
          'C) To list customer credit card information for automatic renewal.',
          'D) To transfer all cyber liability onto individual agency employees.'
        ],
        correctIndex: 1,
        detailedExplanation: 'The CRM clarifies the division of security duties between the cloud provider and the federal agency user (e.g., CSP secures physical servers; agency configures user password length).',
        nistControlRef: 'FedRAMP Control Implementation Guide',
        realWorldImpact: 'Agencies review the CRM to understand what controls they are responsible for implementing on their end.'
      }
    ]
  },
  {
    id: 6,
    title: 'The 3PAO Audit Trial',
    subtitle: 'Chapter 6: Independent Testing, Scans & Penetration Testing',
    issueNumber: 'ISSUE #6',
    estimatedMinutes: 8,
    summary: 'Step into the shoes of an independent auditor (3PAO) conducting vulnerability scanning, penetration testing, and evidence validation (Examine, Interview, Test).',
    coverImageSvg: `
      <svg viewBox="0 0 400 200" class="w-full h-48 rounded-lg border-2 border-black">
        <rect width="400" height="200" fill="#047857"/>
        <circle cx="200" cy="100" r="70" fill="#10b981" stroke="#000" stroke-width="3"/>
        <!-- Crosshairs / Radar -->
        <line x1="200" y1="20" x2="200" y2="180" stroke="#fde047" stroke-width="3" stroke-dasharray="4 4"/>
        <line x1="120" y1="100" x2="280" y2="100" stroke="#fde047" stroke-width="3" stroke-dasharray="4 4"/>
        <text x="200" y="95" font-family="Bangers" font-size="28" text-anchor="middle" fill="#fff">3PAO AUDIT TRIAL</text>
        <text x="200" y="125" font-family="Bebas Neue" font-size="16" text-anchor="middle" fill="#fde047">PEN-TESTING & SCANS</text>
      </svg>
    `,
    labType: 'audit',
    panels: [
      {
        id: '6-1',
        speakerId: 'cyber',
        dialogue: "Welcome to the 3PAO Audit Trial! I am Dr. Cyber. As an accredited Third Party Assessment Organization, I am bound by strict independence. I don't take your word for security — I verify everything using NIST SP 800-53A methodologies: Examine, Interview, and Test!",
        captionText: '3PAO TESTING CONTROL ROOM',
        soundEffectText: 'INSPECT!',
        soundEffectType: 'click',
        bgGradient: 'from-emerald-100 to-teal-200',
        learningHighlights: [
          '3PAO testing follows NIST SP 800-53A assessment methods.',
          'Examine = review policies/configs; Interview = question staff; Test = execute active scans and penetration tests.'
        ],
        nistRef: 'NIST SP 800-53A Rev 5'
      },
      {
        id: '6-2',
        speakerId: 'vex',
        dialogue: "Let's see if Cloud Shield can withstand a real simulated attack! During the 3PAO Penetration Test, white-hat ethical hackers launch exploit scripts against your public web app, APIs, external boundary, and internal network vectors!",
        soundEffectText: 'PENETRATION TEST!',
        soundEffectType: 'boom',
        bgGradient: 'from-rose-100 to-red-200',
        learningHighlights: [
          'FedRAMP requires annual 3PAO penetration testing covering external, internal, social engineering (if applicable), and vector analysis.',
          'Vulnerability scanning must be authenticated across OS, databases, containers, and web applications.'
        ],
        nistRef: 'FedRAMP Penetration Testing Guidance'
      },
      {
        id: '6-3',
        speakerId: 'sam',
        dialogue: "Dr. Cyber! What if our automated vulnerability scanner flags a 'High' flaw, but our engineers proved it's a False Positive because the affected component is completely disabled in our production build?",
        soundEffectText: 'FALSE POSITIVE?',
        soundEffectType: 'click',
        bgGradient: 'from-amber-100 to-orange-200',
        learningHighlights: [
          'False Positives must be formally documented with 3PAO validation and AO approval before being closed.'
        ],
        choices: [
          {
            text: "Can Sam simply delete the scanner finding from the report?",
            scoreBonus: 0,
            feedback: "NO! Deleting scanner findings without 3PAO review is an audit violation.",
            soundEffect: 'error'
          },
          {
            text: "Submit a formal False Positive / Operational Requirement justification package to the 3PAO.",
            scoreBonus: 10,
            feedback: "Correct! The 3PAO validates proof and forwards it to the AO for approval.",
            soundEffect: 'chime'
          }
        ]
      },
      {
        id: '6-4',
        speakerId: 'alex',
        dialogue: "Exactly! Never hide scan results. In FedRAMP, transparency is key. When the 3PAO validates your raw scan files, verifies zero unexplained High findings, and issues a clean SAR, you're ready for final Authorizing Official signature!",
        soundEffectText: 'AUDIT PASSED!',
        soundEffectType: 'fanfare',
        bgGradient: 'from-cyan-100 to-sky-200',
        learningHighlights: [
          'Authenticated vulnerability scans must achieve 100% asset coverage.',
          'Raw scan files must be submitted directly to the 3PAO without filtering.'
        ],
        nistRef: 'FedRAMP Vulnerability Scanning Requirements'
      }
    ],
    quiz: [
      {
        id: 'q6-1',
        prompt: 'What are the three official assessment methods defined in NIST SP 800-53A used by 3PAO auditors?',
        options: [
          'A) Guess, Assume, Hope',
          'B) Examine, Interview, Test',
          'C) Download, Copy, Paste',
          'D) Scan, Patch, Ignore'
        ],
        correctIndex: 1,
        detailedExplanation: 'NIST SP 800-53A establishes three assessment methods: Examine (documents, specifications), Interview (personnel discussions), and Test (active exercise of security mechanisms).',
        nistControlRef: 'NIST SP 800-53A Section 2.1',
        realWorldImpact: 'Auditors won’t just read your written policy (Examine); they will interview your engineers and run live test commands on your servers.'
      },
      {
        id: 'q6-2',
        prompt: 'How must a Cloud Service Provider handle a vulnerability scan finding that is determined to be a False Positive?',
        options: [
          'A) Silently delete the line item from the monthly scan report.',
          'B) Document the operational context, provide evidence to the 3PAO for independent validation, and request AO approval.',
          'C) Turn off the vulnerability scanner so it stops flagging errors.',
          'D) Pay the auditor extra money to ignore the finding.'
        ],
        correctIndex: 1,
        detailedExplanation: 'False Positives require rigorous evidence documentation, independent 3PAO verification, and formal Authorizing Official (AO) sign-off before being removed from risk tracking.',
        nistControlRef: 'FedRAMP Continuous Monitoring Strategy Section 3',
        realWorldImpact: 'Unvalidated removal of scan findings is flagged as fraud during annual PMO reviews.'
      }
    ]
  },
  {
    id: 7,
    title: 'Continuous Monitoring (ConMon)',
    subtitle: 'Chapter 7: The Eternal Watch & ConMon Deliverables',
    issueNumber: 'ISSUE #7',
    estimatedMinutes: 8,
    summary: 'Understand post-authorization life: monthly vulnerability scan submissions, POA&M maintenance, Significant Change Requests (SCRs), and CISA 1-hour incident reporting.',
    coverImageSvg: `
      <svg viewBox="0 0 400 200" class="w-full h-48 rounded-lg border-2 border-black">
        <rect width="400" height="200" fill="#1e293b"/>
        <!-- Radar Scanning Animation -->
        <circle cx="200" cy="100" r="70" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <circle cx="200" cy="100" r="45" fill="none" stroke="#38bdf8" stroke-width="2"/>
        <line x1="200" y1="100" x2="250" y2="50" stroke="#fde047" stroke-width="4"/>
        <text x="200" y="185" font-family="Bangers" font-size="24" text-anchor="middle" fill="#38bdf8">24/7 CONTINUOUS MONITORING</text>
      </svg>
    `,
    labType: 'conmon',
    panels: [
      {
        id: '7-1',
        speakerId: 'alex',
        dialogue: "WE DID IT! Cloud Shield received its official FedRAMP Authorization! But listen closely, Sam: FedRAMP isn't a one-time trophy you put on a shelf. It is an ETERNAL MARATHON called Continuous Monitoring (ConMon)!",
        soundEffectText: 'AUTHORIZED!',
        soundEffectType: 'fanfare',
        bgGradient: 'from-cyan-100 to-sky-200',
        learningHighlights: [
          'Continuous Monitoring (ConMon) maintains post-authorization security awareness.',
          'Authorization is revoked if monthly ConMon deliverables are missed.'
        ],
        nistRef: 'NIST SP 800-137 / FedRAMP ConMon Guide'
      },
      {
        id: '7-2',
        speakerId: 'vance',
        dialogue: "Every single month, your team must upload three mandatory deliverables to the secure FedRAMP repository: 1) Monthly Vulnerability Scan Reports (OS, DB, Container, Web), 2) Updated POA&M inventory spreadsheet, and 3) Updated System Component Inventory!",
        captionText: 'FEDRAMP REPOSITORY MONITORING',
        soundEffectText: 'MONTHLY DEADLINE!',
        soundEffectType: 'boom',
        bgGradient: 'from-yellow-100 to-amber-200',
        learningHighlights: [
          'Monthly ConMon package due every 30 days.',
          'Annual 3PAO reassessment required to renew authorization.'
        ],
        nistRef: 'FedRAMP Monthly ConMon Requirements'
      },
      {
        id: '7-3',
        speakerId: 'sam',
        dialogue: "Agent Alex! Our engineering team wants to upgrade our entire database cluster from MySQL to PostgreSQL next week! Can we just push the code to production since we're already FedRAMP Authorized?",
        soundEffectText: 'ARCHITECTURAL CHANGE!',
        soundEffectType: 'click',
        bgGradient: 'from-orange-100 to-amber-200',
        learningHighlights: [
          'Major changes to system architecture, boundary, or cryptography require a formal Significant Change Request (SCR) submission!'
        ],
        choices: [
          {
            text: "Push the database update immediately without telling anyone.",
            scoreBonus: 0,
            feedback: "DANGER! Unapproved architectural changes can trigger immediate ATO revocation!",
            soundEffect: 'error'
          },
          {
            text: "Submit a Significant Change Request (SCR) package to the Authorizing Official for approval prior to deployment.",
            scoreBonus: 10,
            feedback: "Correct! The AO and 3PAO must review major changes before production release.",
            soundEffect: 'chime'
          }
        ]
      },
      {
        id: '7-4',
        speakerId: 'zhang',
        dialogue: "Emergency Incident Rule! If Hacker Vex ever breaches your boundary or compromises federal PII, you must report the incident to US-CERT (CISA) and the FedRAMP PMO within ONE HOUR of confirmation! Delayed reporting results in criminal penalties and instant ATO loss!",
        captionText: 'INCIDENT COMMAND CENTER',
        soundEffectText: '1-HOUR RULE!',
        soundEffectType: 'error',
        bgGradient: 'from-purple-100 to-indigo-200',
        learningHighlights: [
          'FedRAMP Incident Response rule: Report confirmed incidents/PII spills within 1 HOUR to CISA and FedRAMP PMO.',
          'Control IR-6 requires continuous incident handling readiness.'
        ],
        nistRef: 'NIST SP 800-53 IR-6 / CISA Federal Incident Notification'
      }
    ],
    quiz: [
      {
        id: 'q7-1',
        prompt: 'Under FedRAMP Continuous Monitoring rules, what is the mandatory timeline for reporting a confirmed security incident or PII data breach to CISA (US-CERT) and the FedRAMP PMO?',
        options: [
          'A) Within 1 hour of confirmation',
          'B) Within 30 business days',
          'C) At the next annual 3PAO audit',
          'D) Incident reporting is voluntary.'
        ],
        correctIndex: 0,
        detailedExplanation: 'FedRAMP Incident Response guidelines and CISA directives mandate that CSPs report confirmed security incidents involving federal data within 1 HOUR.',
        nistControlRef: 'NIST SP 800-53 IR-6 / FedRAMP Incident Communications Procedure',
        realWorldImpact: 'Rapid 1-hour reporting enables CISA to coordinate threat blocking across all government agencies.'
      },
      {
        id: 'q7-2',
        prompt: 'What action must a CSP take BEFORE making a major architectural change (e.g., changing cloud providers or replacing core cryptographic modules)?',
        options: [
          'A) Deploy the change quietly and hope no one notices.',
          'B) Submit a formal Significant Change Request (SCR) package with 3PAO impact assessment for AO review and approval.',
          'C) Post a notice on social media.',
          'D) Delete old vulnerability scan logs.'
        ],
        correctIndex: 1,
        detailedExplanation: 'A Significant Change Request (SCR) ensures that major alterations to the authorization boundary or controls are risk-evaluated before going live.',
        nistControlRef: 'FedRAMP Significant Change Guidance',
        realWorldImpact: 'Deploying unapproved major architectural changes invalidates your ATO and suspends your FedRAMP Marketplace listing.'
      }
    ]
  },
  {
    id: 8,
    title: 'The FedRAMP Mastermind',
    subtitle: 'Chapter 8: Final Board Exam & Certification',
    issueNumber: 'ISSUE #8',
    estimatedMinutes: 10,
    summary: 'The ultimate test! Prove your mastery of FedRAMP across all 18 NIST control families, boundary decisions, and operational scenarios to earn your official FedRAMP Guardian Certificate!',
    coverImageSvg: `
      <svg viewBox="0 0 400 200" class="w-full h-48 rounded-lg border-2 border-black">
        <rect width="400" height="200" fill="#eab308"/>
        <!-- Superhero Seal -->
        <circle cx="200" cy="100" r="75" fill="#fde047" stroke="#000" stroke-width="4"/>
        <polygon points="200,45 215,80 250,80 220,100 232,135 200,112 168,135 180,100 150,80 185,80" fill="#0284c7" stroke="#000" stroke-width="2"/>
        <text x="200" y="175" font-family="Bangers" font-size="26" text-anchor="middle" fill="#000">FEDRAMP MASTERMIND EXAM</text>
      </svg>
    `,
    panels: [
      {
        id: '8-1',
        speakerId: 'vance',
        dialogue: "ATTENTION CANDIDATE! You have journeyed through the federal mandates, impact levels, authorization paths, boundaries, SSP documentation, 3PAO audit trials, and continuous monitoring. Now, the Joint Authorization Board convenes to evaluate your final expertise!",
        captionText: 'JOINT AUTHORIZATION BOARD — CHAMBER OF CISOS',
        soundEffectText: 'FINAL EXAM!',
        soundEffectType: 'boom',
        bgGradient: 'from-yellow-100 to-amber-200',
        learningHighlights: [
          'The Final Mastermind Exam tests comprehensive knowledge across all 8 chapters.',
          'Scoring 80%+ awards the official downloadable FedRAMP Certified Guardian Diploma!'
        ],
        nistRef: 'FedRAMP Masterclass Standard'
      }
    ],
    quiz: [
      {
        id: 'q8-1',
        prompt: 'Which OMB Memorandum established the mandatory FedRAMP policy for all federal executive branch agencies adopting cloud services?',
        options: [
          'A) OMB M-11-11',
          'B) OMB M-02-08',
          'C) OMB M-20-20',
          'D) OMB M-99-01'
        ],
        correctIndex: 0,
        detailedExplanation: 'OMB Memorandum M-11-11, issued in December 2011, created FedRAMP and mandated its usage across executive branch agencies.',
        nistControlRef: 'OMB Memo M-11-11',
        realWorldImpact: 'Foundational legal policy for government cloud procurement.'
      },
      {
        id: 'q8-2',
        prompt: 'A SaaS product processes non-PII agency survey responses. Downtime causes minor inconvenience. What baseline is this best suited for?',
        options: [
          'A) FedRAMP High',
          'B) FedRAMP Moderate',
          'C) FedRAMP Tailored (LiS-SaaS)',
          'D) DoD Impact Level 6 (Secret)'
        ],
        correctIndex: 2,
        detailedExplanation: 'Low-Impact Software-as-a-Service (LiS-SaaS / FedRAMP Tailored) provides a streamlined control baseline for low-risk applications containing no PII.',
        nistControlRef: 'FedRAMP Tailored Policy',
        realWorldImpact: 'Saves vendors 60%+ in compliance costs for simple SaaS utilities.'
      },
      {
        id: 'q8-3',
        prompt: 'Who bears the ultimate legal risk and authority to grant an Agency ATO for a cloud service?',
        options: [
          'A) The Lead Software Developer',
          'B) The Agency Authorizing Official (AO)',
          'C) The 3PAO Lead Junior Inspector',
          'D) The Cloud Provider Marketing Manager'
        ],
        correctIndex: 1,
        detailedExplanation: 'The Authorizing Official (AO) is a senior federal executive who formally accepts the operational risk of running the system in the agency.',
        nistControlRef: 'NIST SP 800-37 RMF Step 5',
        realWorldImpact: 'The AO’s signature is required before any agency employee can log into the SaaS application.'
      },
      {
        id: 'q8-4',
        prompt: 'What standard governs cryptographic module validation for data in transit and data at rest in FedRAMP systems?',
        options: [
          'A) FIPS 140-2 / FIPS 140-3',
          'B) PCI-DSS 4.0',
          'C) HIPAA Security Rule',
          'D) ISO 9001'
        ],
        correctIndex: 0,
        detailedExplanation: 'FIPS 140-2 and FIPS 140-3 specify cryptographic security requirements for modules protecting federal information.',
        nistControlRef: 'NIST SP 800-53 SC-13',
        realWorldImpact: 'Mandatory for all SSH, TLS, database encryption, and VPN tunnels inside the authorization boundary.'
      },
      {
        id: 'q8-5',
        prompt: 'If a 3PAO scan detects a High severity vulnerability on a production server on May 1st, by what date MUST it be remediated under FedRAMP rules?',
        options: [
          'A) May 31st (within 30 calendar days)',
          'B) August 1st (within 90 calendar days)',
          'C) November 1st (within 180 calendar days)',
          'D) Next year during annual renewal'
        ],
        correctIndex: 0,
        detailedExplanation: 'High severity vulnerabilities logged in a FedRAMP POA&M must be remediated within 30 calendar days.',
        nistControlRef: 'FedRAMP ConMon Guide',
        realWorldImpact: 'Ensures rapid patching of critical exploits before adversaries can weaponize them.'
      }
    ]
  }
];
