import { Chapter } from '../types';

export const chapters: Chapter[] = [
  {
    id: 'ch1',
    title: 'Chapter 1: The Scope of the Storm',
    description: 'Determine exactly who falls under the shadow of the NIS2 Directive with detailed organizational scenarios.',
    isLocked: false,
    completed: false,
    storyNodes: [
      {
        id: 'sn1-1',
        character: 'CISO Sarah',
        dialogue: 'Wake up, team! The new NIS2 Directive (2022/2555) has officially entered into force across the EU. The days of flying under the radar are over.',
        imageOrIcon: 'Siren',
        bgColor: 'bg-red-500',
        panelStyle: 'col-span-2'
      },
      {
        id: 'sn1-2',
        character: 'Legal Lou',
        dialogue: 'Wait, does this even apply to us? We manufacture electronic components. We aren\'t a hospital or a power grid!',
        imageOrIcon: 'Scale',
        bgColor: 'bg-yellow-400'
      },
      {
        id: 'sn1-3',
        character: 'CISO Sarah',
        dialogue: 'Under NIS1, maybe. But NIS2 vastly expands the scope. It divides entities into "Sectors of High Criticality" and "Other Critical Sectors". Manufacturing is now explicitly covered under the latter.',
        imageOrIcon: 'ShieldAlert',
        bgColor: 'bg-blue-500'
      },
      {
        id: 'sn1-4',
        character: 'Legal Lou',
        dialogue: 'But there has to be a size limit, right? We only have 60 employees.',
        imageOrIcon: 'Users',
        bgColor: 'bg-yellow-400'
      },
      {
        id: 'sn1-5',
        character: 'CISO Sarah',
        dialogue: 'Exactly! The "Size-Cap Rule". NIS2 applies to medium and large enterprises. Since we have 50 or more employees (or an annual turnover of over €10 million), we are caught in the net.',
        imageOrIcon: 'Ruler',
        bgColor: 'bg-blue-500',
        panelStyle: 'col-span-2'
      },
      {
        id: 'sn1-6',
        character: 'Hacker Z',
        dialogue: 'Heh, I heard some tiny companies are still targeted though. Don\'t think you can hide by splitting your company up!',
        imageOrIcon: 'Ghost',
        bgColor: 'bg-purple-600'
      },
      {
        id: 'sn1-7',
        character: 'CISO Sarah',
        dialogue: 'Correct! The size-cap rule has exceptions. Trust service providers, top-level domain (TLD) name registries, DNS service providers, and public electronic communications networks are covered REGARDLESS of their size. Furthermore, if you are part of a larger corporate group, they calculate your size based on the GROUP, not just your subsidiary.',
        imageOrIcon: 'GlobeLock',
        bgColor: 'bg-blue-500',
        panelStyle: 'col-span-2'
      }
    ],
    quiz: [
      {
        id: 'q1-1',
        scenario: 'Scenario: "EuroCloud" is a cloud computing provider with 30 employees and €5 million in annual turnover. They operate exclusively within Germany.',
        question: 'Does the NIS2 Directive apply to EuroCloud, and if so, how are they categorized?',
        options: [
          {
            id: 'o1',
            text: 'Yes. They are covered regardless of size because Cloud Computing service providers are critical digital infrastructure.',
            isCorrect: false,
            explanation: 'Close, but standard Cloud Computing Providers DO fall under the size-cap rule. ONLY specific entities like TLD registries and DNS providers are exempt from the size-cap.'
          },
          {
            id: 'o2',
            text: 'No, they are exempt from NIS2 because they do not meet the size thresholds for cloud computing providers.',
            isCorrect: true,
            explanation: 'Correct! Cloud computing service providers are in Annex I (High Criticality), but they DO rely on the size-cap rule. With <50 employees and <10M turnover, they do not automatically fall under NIS2.'
          },
          {
            id: 'o3',
            text: 'Yes, but only because they are located in Germany, which has stricter national laws.',
            isCorrect: false,
            explanation: 'Incorrect. We are evaluating purely based on the EU NIS2 Directive text.'
          },
          {
            id: 'o4',
            text: 'Yes, as an Important Entity.',
            isCorrect: false,
            explanation: 'Incorrect. They fall below the threshold entirely.'
          }
        ]
      },
      {
        id: 'q1-2',
        scenario: 'Scenario: "BioHealth Logistics" is a company with 300 employees and €60 million turnover. They manufacture medical devices.',
        question: 'How does NIS2 classify BioHealth Logistics?',
        options: [
          {
            id: 'o1',
            text: 'Important Entity, because they are merely manufacturing.',
            isCorrect: false,
            explanation: 'Incorrect. Medical device manufacturing falls under the Health sector (Annex I).'
          },
          {
            id: 'o2',
            text: 'Essential Entity, because Health is a Sector of High Criticality and they exceed the Large Enterprise threshold.',
            isCorrect: true,
            explanation: 'Correct! Health (Annex I) + Large Enterprise (>250 employees OR >€50M turnover) = Essential Entity.'
          },
          {
            id: 'o3',
            text: 'Not covered, as manufacturing is outside NIS2.',
            isCorrect: false,
            explanation: 'Incorrect. Manufacturing is explicitly covered.'
          },
          {
            id: 'o4',
            text: 'Important Entity, because their turnover is below €100 million.',
            isCorrect: false,
            explanation: 'Incorrect. The threshold for Large/Essential is >250 employees OR >€50M turnover.'
          }
        ]
      },
      {
        id: 'q1-3',
        scenario: 'Scenario: A local municipality (public administration) in a small town of 10,000 people.',
        question: 'Are they automatically an Essential Entity under NIS2?',
        options: [
          {
            id: 'o1',
            text: 'Yes, all public administration is essential.',
            isCorrect: false,
            explanation: 'Incorrect. NIS2 distinguishes between central and local administration.'
          },
          {
            id: 'o2',
            text: 'No, NIS2 only mandates central public administration, leaving regional/local entities to Member State discretion.',
            isCorrect: true,
            explanation: 'Correct! Member States must cover central public administration, but have the discretion to include or exclude regional and local levels.'
          },
          {
            id: 'o3',
            text: 'Yes, if they process citizen data.',
            isCorrect: false,
            explanation: 'Incorrect. Data processing falls under GDPR; NIS2 applicability for public administration depends on the level of government.'
          },
          {
            id: 'o4',
            text: 'No, public administration is entirely exempt from NIS2.',
            isCorrect: false,
            explanation: 'Incorrect. Central public administration is explicitly covered.'
          }
        ]
      },
      {
        id: 'q1-4',
        scenario: 'Scenario: "MicroDNS" is a tiny startup with 3 employees and €100,000 turnover. They provide authoritative DNS resolution services for several corporate clients.',
        question: 'Is MicroDNS subject to NIS2 despite their micro-size?',
        options: [
          {
            id: 'o1',
            text: 'No, they are a micro-enterprise and thus completely exempt.',
            isCorrect: false,
            explanation: 'Incorrect. The size-cap rule has specific exceptions.'
          },
          {
            id: 'o2',
            text: 'Yes. DNS service providers are explicitly exempt from the size-cap rule and fall under NIS2 regardless of size.',
            isCorrect: true,
            explanation: 'Correct! DNS service providers, TLD name registries, and trust service providers are so critical to the internet infrastructure that they are covered regardless of their size.'
          },
          {
            id: 'o3',
            text: 'Only if they suffer a breach.',
            isCorrect: false,
            explanation: 'Incorrect. Applicability is based on the service provided, not breach history.'
          },
          {
            id: 'o4',
            text: 'Yes, but they only have to comply with voluntary guidelines.',
            isCorrect: false,
            explanation: 'Incorrect. They must fully comply with NIS2 obligations.'
          }
        ]
      },
      {
        id: 'q1-5',
        scenario: 'Scenario: "EuroMail" is a postal and courier service with 150 employees and €20 million in turnover.',
        question: 'Under which category does EuroMail fall?',
        options: [
          {
            id: 'o1',
            text: 'Essential Entity (Annex I).',
            isCorrect: false,
            explanation: 'Incorrect. Postal services are not in Annex I (High Criticality).'
          },
          {
            id: 'o2',
            text: 'Important Entity, as Postal Services are in Annex II and they are a medium-sized enterprise.',
            isCorrect: true,
            explanation: 'Correct! Postal and courier services are in Annex II (Other Critical Sectors). Since they meet the medium enterprise threshold (50+ employees / €10M+), they are classified as Important Entities.'
          },
          {
            id: 'o3',
            text: 'Not covered, postal services are physical, not digital.',
            isCorrect: false,
            explanation: 'Incorrect. NIS2 covers critical physical infrastructure sectors too.'
          },
          {
            id: 'o4',
            text: 'Essential Entity, because logistics is high criticality.',
            isCorrect: false,
            explanation: 'Incorrect. Only Transport (air, rail, water, road) is Annex I. Postal is Annex II.'
          }
        ]
      },
      {
        id: 'q1-6',
        scenario: 'Scenario: "TechGroup Inc." is a massive conglomerate based in the US. They have a small subsidiary in France called "TechGroup FR" with 20 employees that provides digital provider services.',
        question: 'Does TechGroup FR avoid NIS2 because it only has 20 employees?',
        options: [
          {
            id: 'o1',
            text: 'Yes, the entity in the EU is below the 50 employee threshold.',
            isCorrect: false,
            explanation: 'Incorrect. You must look at the broader corporate structure.'
          },
          {
            id: 'o2',
            text: 'No. The size-cap rule calculation includes the global headcount and turnover of partner/linked enterprises (the parent company).',
            isCorrect: true,
            explanation: 'Correct! Under EU enterprise size calculation rules (Recommendation 2003/361/EC), the resources of linked enterprises (parent companies) are combined. Thus, the subsidiary counts as a large enterprise.'
          },
          {
            id: 'o3',
            text: 'Yes, because the parent company is outside the EU.',
            isCorrect: false,
            explanation: 'Incorrect. The location of the parent does not prevent the subsidiary from being assessed at the group\'s size for EU regulatory applicability.'
          },
          {
            id: 'o4',
            text: 'No, but they are regulated by US law instead.',
            isCorrect: false,
            explanation: 'Incorrect. If they operate and are established in France, they fall under French/EU NIS2 law.'
          }
        ]
      },
      {
        id: 'q1-7',
        scenario: 'Scenario: A national Ministry of Defense operates classified internal networks and civilian outreach portals.',
        question: 'Are national defense and national security agencies subject to the NIS2 Directive?',
        options: [
          {
            id: 'o1',
            text: 'Yes, all government agencies must comply.',
            isCorrect: false,
            explanation: 'Incorrect. There is a specific carve-out for national security.'
          },
          {
            id: 'o2',
            text: 'No. The Directive explicitly excludes entities acting in areas of national security, public security, defense, or law enforcement.',
            isCorrect: true,
            explanation: 'Correct! Article 2 explicitly states the directive does not apply to public administration entities that carry out activities in the areas of national security, public security, defense, or law enforcement.'
          },
          {
            id: 'o3',
            text: 'Only their civilian portals are subject, the classified networks are exempt.',
            isCorrect: false,
            explanation: 'Incorrect. If the entity\'s primary purpose is defense/security, they are typically entirely excluded from the scope of NIS2 by Member State designation, though MS may apply national rules.'
          },
          {
            id: 'o4',
            text: 'Yes, but they report to a different EU authority.',
            isCorrect: false,
            explanation: 'Incorrect. They are excluded from the scope of this specific Directive.'
          }
        ]
      },
      {
        id: 'q1-8',
        scenario: 'Scenario: "AgriCorp" is a large company (500 employees) producing raw agricultural crops. They use highly advanced, automated tractors.',
        question: 'Is AgriCorp an Essential Entity under the "Food" sector in Annex II?',
        options: [
          {
            id: 'o1',
            text: 'Yes. They produce food and are a large enterprise.',
            isCorrect: false,
            explanation: 'Incorrect. Read the definition of the Food sector in NIS2 carefully.'
          },
          {
            id: 'o2',
            text: 'No. The NIS2 "Food" sector specifically applies to food businesses involved in wholesale distribution and industrial production/processing, but explicitly excludes primary production (like farming/agriculture).',
            isCorrect: true,
            explanation: 'Correct! Annex II limits the Food sector to food businesses engaged in wholesale distribution and industrial production and processing. Primary production (farming) is excluded.'
          },
          {
            id: 'o3',
            text: 'Yes, because their tractors use digital networks.',
            isCorrect: false,
            explanation: 'Incorrect. Using digital networks does not automatically place you in a designated sector unless you provide digital services.'
          },
          {
            id: 'o4',
            text: 'Important Entity, because they are farming.',
            isCorrect: false,
            explanation: 'Incorrect. They are completely out of scope of the Food sector definition.'
          }
        ]
      },
      {
        id: 'q1-9',
        scenario: 'Scenario: "UniResearch" is a university that strictly provides traditional higher education (teaching students) without any critical research facilities.',
        question: 'Does UniResearch fall under the "Research" sector of NIS2?',
        options: [
          {
            id: 'o1',
            text: 'Yes, all educational institutions are covered.',
            isCorrect: false,
            explanation: 'Incorrect. Education as a whole is not covered unless designated by a Member State.'
          },
          {
            id: 'o2',
            text: 'No. The "Research" sector in Annex II covers research organizations, but recital 36 explicitly states that education institutions providing purely teaching activities are generally excluded.',
            isCorrect: true,
            explanation: 'Correct! NIS2 targets research organizations focusing on critical R&D. Purely teaching institutions are generally excluded unless a Member State specifically deems a specific education institution critical.'
          },
          {
            id: 'o3',
            text: 'Yes, because universities hold student data.',
            isCorrect: false,
            explanation: 'Incorrect. Holding data is a GDPR trigger, not a NIS2 trigger.'
          },
          {
            id: 'o4',
            text: 'Only if they have more than 50,000 students.',
            isCorrect: false,
            explanation: 'Incorrect. Scope is based on the nature of the activity (research vs teaching), not student count.'
          }
        ]
      },
      {
        id: 'q1-10',
        scenario: 'Scenario: "TrustCert EU" provides qualified trust services (issuing digital certificates). They have 10 employees and €2 million turnover.',
        question: 'What is their classification under NIS2?',
        options: [
          {
            id: 'o1',
            text: 'Not covered, below size-cap.',
            isCorrect: false,
            explanation: 'Incorrect. Trust service providers are exceptions to the size-cap.'
          },
          {
            id: 'o2',
            text: 'Important Entity, because they are small.',
            isCorrect: false,
            explanation: 'Incorrect. Trust service providers are categorized differently.'
          },
          {
            id: 'o3',
            text: 'Essential Entity. Qualified trust service providers are automatically classified as Essential Entities regardless of size.',
            isCorrect: true,
            explanation: 'Correct! Article 3 explicitly states that qualified trust service providers are Essential Entities, ignoring the size-cap rule entirely due to their extreme criticality to digital security.'
          },
          {
            id: 'o4',
            text: 'Digital Service Provider, so they fall under national discretion.',
            isCorrect: false,
            explanation: 'Incorrect. They are specifically designated as Essential by the Directive itself.'
          }
        ]
      }
    ]
  },
  {
    id: 'ch2',
    title: 'Chapter 2: The Core Defenses (Article 21)',
    description: 'Master the mandatory cybersecurity risk-management measures and the "All-Hazards" approach.',
    isLocked: true,
    completed: false,
    storyNodes: [
      {
        id: 'sn2-1',
        character: 'CISO Sarah',
        dialogue: 'Okay, we know we are in scope. Now we need to comply with Article 21. It mandates an "all-hazards" approach. This isn\'t just about firewalls anymore.',
        imageOrIcon: 'ShieldCheck',
        bgColor: 'bg-green-500'
      },
      {
        id: 'sn2-2',
        character: 'DevOps Dave',
        dialogue: 'All-hazards? So we just install an EDR, set up a spam filter, and call it a day, right?',
        imageOrIcon: 'ServerCrash',
        bgColor: 'bg-orange-400'
      },
      {
        id: 'sn2-3',
        character: 'CISO Sarah',
        dialogue: 'Not even close! Article 21 requires a massive operational overhaul. We need formal policies on risk analysis, incident handling, and business continuity. Do we have offline backups? Can we recover from a total ransomware lockdown without paying?',
        imageOrIcon: 'FileWarning',
        bgColor: 'bg-blue-500',
        panelStyle: 'col-span-2'
      },
      {
        id: 'sn2-4',
        character: 'DevOps Dave',
        dialogue: 'Well, our backups are stored on a network share on the same server rack as the main database...',
        imageOrIcon: 'Frown',
        bgColor: 'bg-orange-400'
      },
      {
        id: 'sn2-5',
        character: 'Legal Lou',
        dialogue: 'That violates the business continuity mandate. Also, what about our suppliers? NIS2 explicitly says we must ensure supply chain security. We are legally responsible for evaluating the risks posed by our direct vendors.',
        imageOrIcon: 'Link',
        bgColor: 'bg-yellow-400',
        panelStyle: 'col-span-2'
      },
      {
        id: 'sn2-6',
        character: 'Hacker Z',
        dialogue: 'I love it when companies forget to audit their software vendors. A single compromised update payload from your trusted IT monitoring tool, and I have domain admin.',
        imageOrIcon: 'Ghost',
        bgColor: 'bg-purple-600',
        panelStyle: 'col-span-2'
      },
      {
        id: 'sn2-7',
        character: 'CISO Sarah',
        dialogue: 'Exactly. We must secure our acquisitions, mandate strong cryptography, and enforce Multi-Factor Authentication (MFA) across the board. Plus, we need HR security policies—what happens when an employee is terminated? Access must be revoked immediately.',
        imageOrIcon: 'KeyRound',
        bgColor: 'bg-blue-500',
        panelStyle: 'col-span-2'
      }
    ],
    quiz: [
      {
        id: 'q2-1',
        scenario: 'Scenario: TechCorp EU implements a robust firewall, EDR on all endpoints, and regular penetration testing. However, they do not conduct background checks on IT staff, and they have no formal offboarding checklist when employees leave.',
        question: 'Are they compliant with Article 21 of NIS2?',
        options: [
          {
            id: 'o1',
            text: 'Yes. Technical measures like firewalls and EDR adequately cover the "all-hazards" requirement.',
            isCorrect: false,
            explanation: 'Incorrect. Technical measures alone are not enough under NIS2.'
          },
          {
            id: 'o2',
            text: 'No. Article 21 explicitly requires human resources security policies, which includes onboarding/offboarding and access control management.',
            isCorrect: true,
            explanation: 'Correct! Article 21(2)(g) explicitly mandates human resources security, access control policies, and asset management. Neglecting employee offboarding is a direct violation.'
          },
          {
            id: 'o3',
            text: 'Yes, as long as the penetration test results show no vulnerabilities.',
            isCorrect: false,
            explanation: 'Incorrect. A pentest does not replace the requirement for HR security policies.'
          },
          {
            id: 'o4',
            text: 'No, because they did not use AI-based threat hunting.',
            isCorrect: false,
            explanation: 'Incorrect. AI threat hunting is not specifically mandated.'
          }
        ]
      },
      {
        id: 'q2-2',
        scenario: 'Scenario: A logistics company relies on a third-party SaaS platform for all its routing data. To save money, the logistics company does not ask the SaaS provider for any security certifications or audit reports.',
        question: 'Under NIS2 Supply Chain requirements, is this acceptable?',
        options: [
          {
            id: 'o1',
            text: 'Yes, the SaaS provider is solely responsible for their own security compliance.',
            isCorrect: false,
            explanation: 'Incorrect. The hiring entity cannot outsource their risk management responsibility.'
          },
          {
            id: 'o2',
            text: 'Yes, supply chain requirements only apply to physical hardware vendors, not software.',
            isCorrect: false,
            explanation: 'Incorrect. Supply chain security covers both products and services (software/SaaS).'
          },
          {
            id: 'o3',
            text: 'No. Entities must manage supply chain security risks, which includes evaluating the security practices of their direct suppliers and service providers.',
            isCorrect: true,
            explanation: 'Correct! Article 21(2)(d) specifically requires entities to assess the security quality of their direct suppliers, incorporating security requirements into contracts.'
          },
          {
            id: 'o4',
            text: 'Only if the SaaS provider is located outside the EU.',
            isCorrect: false,
            explanation: 'Incorrect. It applies to all direct suppliers regardless of location.'
          }
        ]
      },
      {
        id: 'q2-3',
        scenario: 'Scenario: You are designing the Business Continuity Plan to comply with NIS2.',
        question: 'Which of the following MUST be explicitly addressed according to Article 21?',
        options: [
          {
            id: 'o1',
            text: 'A budget reserve to pay ransomware demands to ensure continuity.',
            isCorrect: false,
            explanation: 'Incorrect (and terrible practice). NIS2 promotes resilience, not paying criminals.'
          },
          {
            id: 'o2',
            text: 'Backup management, disaster recovery, and crisis management.',
            isCorrect: true,
            explanation: 'Correct! Article 21(2)(c) specifically names business continuity, including backup management and disaster recovery, and crisis management as mandatory elements.'
          },
          {
            id: 'o3',
            text: 'A mandatory secondary physical headquarters for all staff.',
            isCorrect: false,
            explanation: 'Incorrect. Disaster recovery can mean cloud failovers or remote work; a secondary physical HQ is not legally mandated.'
          },
          {
            id: 'o4',
            text: 'Only a communication plan for the press.',
            isCorrect: false,
            explanation: 'Incorrect. A press plan is not disaster recovery.'
          }
        ]
      },
      {
        id: 'q2-4',
        scenario: 'Scenario: A hospital (Essential Entity) configures Multi-Factor Authentication (MFA) only for its IT administrators. Doctors accessing patient records remotely via VPN only use a username and password.',
        question: 'Does this meet the MFA requirements of NIS2?',
        options: [
          {
            id: 'o1',
            text: 'Yes, MFA is only required for privileged IT accounts.',
            isCorrect: false,
            explanation: 'Incorrect. NIS2 requires broader application.'
          },
          {
            id: 'o2',
            text: 'No. Article 21 requires the use of MFA or continuous authentication solutions, specifically highlighting secured voice, video, and text communications and secured emergency communication systems.',
            isCorrect: true,
            explanation: 'Correct! NIS2 heavily emphasizes MFA. While entities use a risk-based approach, exposing critical data (patient records) remotely without MFA violates standard risk management and the specific MFA mandates of Article 21(2)(j).'
          },
          {
            id: 'o3',
            text: 'Yes, because doctors need fast access and MFA slows them down.',
            isCorrect: false,
            explanation: 'Incorrect. Convenience does not override the legal mandate for security.'
          },
          {
            id: 'o4',
            text: 'Only if the hospital has suffered a breach in the past 5 years.',
            isCorrect: false,
            explanation: 'Incorrect. Proactive security is required regardless of breach history.'
          }
        ]
      },
      {
        id: 'q2-5',
        scenario: 'Scenario: A manufacturer claims they do not need to implement advanced encryption because it is too expensive, citing the "proportionality" principle in NIS2.',
        question: 'How does the proportionality principle apply here?',
        options: [
          {
            id: 'o1',
            text: 'It means companies under €50M turnover don\'t need encryption.',
            isCorrect: false,
            explanation: 'Incorrect. Proportionality is not a flat financial exemption.'
          },
          {
            id: 'o2',
            text: 'Measures must be proportionate to the degree of the entity\'s exposure to risks, the entity\'s size, and the likelihood of occurrence and severity of incidents.',
            isCorrect: true,
            explanation: 'Correct! Article 21(1) states measures shall be proportionate to the risk, size, and potential impact. However, if the risk of data theft is high, encryption is likely still required regardless of cost complaints.'
          },
          {
            id: 'o3',
            text: 'It means an entity can choose to implement zero measures if they accept the risk.',
            isCorrect: false,
            explanation: 'Incorrect. Baseline measures are mandatory; you cannot accept your way out of the law.'
          },
          {
            id: 'o4',
            text: 'Proportionality only applies to Important entities, not Essential entities.',
            isCorrect: false,
            explanation: 'Incorrect. It applies to all covered entities.'
          }
        ]
      },
      {
        id: 'q2-6',
        scenario: 'Scenario: A company creates a beautiful 100-page Incident Response Plan, prints it, and puts it in a binder. They never run simulations, table-top exercises, or update the plan for 3 years.',
        question: 'Are they compliant with the "Incident Handling" requirement?',
        options: [
          {
            id: 'o1',
            text: 'Yes, because the directive only requires the existence of policies.',
            isCorrect: false,
            explanation: 'Incorrect. Policies must be effective and tested.'
          },
          {
            id: 'o2',
            text: 'No. The Directive requires policies and procedures to assess the *effectiveness* of cybersecurity risk-management measures.',
            isCorrect: true,
            explanation: 'Correct! Article 21(2)(f) requires policies and procedures to assess the effectiveness of measures. A static, untested binder does not meet the standard for active incident handling and effectiveness assessment.'
          },
          {
            id: 'o3',
            text: 'Yes, as long as the binder is accessible to the CEO.',
            isCorrect: false,
            explanation: 'Incorrect. Accessibility does not equal effectiveness.'
          },
          {
            id: 'o4',
            text: 'Only if they are an Important Entity. Essential entities must test daily.',
            isCorrect: false,
            explanation: 'Incorrect. Both must assess effectiveness regularly.'
          }
        ]
      },
      {
        id: 'q2-7',
        scenario: 'Scenario: A water utility company focuses 100% of its budget on preventing network breaches (firewalls, IPS) but has zero physical security (cameras, locks) for its server rooms.',
        question: 'Does this satisfy the "All-Hazards" approach?',
        options: [
          {
            id: 'o1',
            text: 'No. The all-hazards approach requires protecting network and information systems and the physical environment of those systems from events like theft, fire, or physical tampering.',
            isCorrect: true,
            explanation: 'Correct! Recital 79 and Article 21 make clear that "all-hazards" includes physical security of the IT infrastructure, protecting against natural disasters, theft, and physical sabotage.'
          },
          {
            id: 'o2',
            text: 'Yes, NIS2 is only about digital/cyber threats.',
            isCorrect: false,
            explanation: 'Incorrect. NIS2 explicitly covers the physical environment of the network systems.'
          },
          {
            id: 'o3',
            text: 'Yes, as long as their data is encrypted at rest.',
            isCorrect: false,
            explanation: 'Incorrect. If someone physically destroys the servers, availability (a core tenet of NIS2) is compromised.'
          },
          {
            id: 'o4',
            text: 'Only if the water utility is designated as critical by the military.',
            isCorrect: false,
            explanation: 'Incorrect. It applies universally under the Directive.'
          }
        ]
      },
      {
        id: 'q2-8',
        scenario: 'Scenario: An entity utilizes end-to-end encryption for its internal communications but fails to implement a policy for basic computer hygiene (like locking screens, avoiding suspicious links).',
        question: 'Is basic cyber hygiene mandatory under Article 21?',
        options: [
          {
            id: 'o1',
            text: 'No, cyber hygiene is just a recommendation if encryption is used.',
            isCorrect: false,
            explanation: 'Incorrect. Encryption does not prevent phishing or physical access.'
          },
          {
            id: 'o2',
            text: 'Yes. Article 21 explicitly requires basic computer hygiene practices and cybersecurity training.',
            isCorrect: true,
            explanation: 'Correct! Article 21(2)(g) mandates basic computer hygiene practices and training. The human element is a critical hazard that must be managed.'
          },
          {
            id: 'o3',
            text: 'Only for employees with administrative privileges.',
            isCorrect: false,
            explanation: 'Incorrect. Basic hygiene applies to all staff with network access.'
          },
          {
            id: 'o4',
            text: 'No, it is handled by the GDPR, not NIS2.',
            isCorrect: false,
            explanation: 'Incorrect. It is a direct requirement of NIS2.'
          }
        ]
      },
      {
        id: 'q2-9',
        scenario: 'Scenario: During an acquisition, an Essential Entity integrates the target company\'s IT network without performing a cybersecurity risk assessment on the newly acquired systems.',
        question: 'Which specific Article 21 requirement does this violate?',
        options: [
          {
            id: 'o1',
            text: 'Incident reporting timelines.',
            isCorrect: false,
            explanation: 'Incorrect. This is a risk management failure, not an incident (yet).'
          },
          {
            id: 'o2',
            text: 'Security in network and information systems acquisition, development, and maintenance.',
            isCorrect: true,
            explanation: 'Correct! Article 21(2)(e) requires security in the acquisition and development of network systems. Integrating unknown networks without assessment is a massive violation.'
          },
          {
            id: 'o3',
            text: 'Cryptography requirements.',
            isCorrect: false,
            explanation: 'Incorrect. While crypto might be weak on the target network, the core failure is the lack of acquisition assessment.'
          },
          {
            id: 'o4',
            text: 'Basic cyber hygiene.',
            isCorrect: false,
            explanation: 'Incorrect. This is a strategic acquisition failure, not basic hygiene.'
          }
        ]
      },
      {
        id: 'q2-10',
        scenario: 'Scenario: To save time, an entity ignores vulnerability disclosures sent to them by independent security researchers.',
        question: 'Is vulnerability handling a legal requirement under NIS2?',
        options: [
          {
            id: 'o1',
            text: 'Yes. Entities must have policies and procedures for vulnerability handling and disclosure.',
            isCorrect: true,
            explanation: 'Correct! Article 21(2)(e) includes vulnerability handling and disclosure as a mandatory risk management measure.'
          },
          {
            id: 'o2',
            text: 'No, only software vendors need to handle vulnerabilities.',
            isCorrect: false,
            explanation: 'Incorrect. All covered entities must manage vulnerabilities in their systems.'
          },
          {
            id: 'o3',
            text: 'Only if the researcher threatens to go public.',
            isCorrect: false,
            explanation: 'Incorrect. Vulnerability management must be proactive and policy-driven.'
          },
          {
            id: 'o4',
            text: 'No, patch management is sufficient; active disclosure handling is not required.',
            isCorrect: false,
            explanation: 'Incorrect. Disclosure handling is explicitly mentioned in the directive.'
          }
        ]
      }
    ]
  },
  {
    id: 'ch3',
    title: 'Chapter 3: The Ticking Clock (Article 23)',
    description: 'Navigate the strict, high-pressure incident reporting timelines.',
    isLocked: true,
    completed: false,
    storyNodes: [
      {
        id: 'sn3-1',
        character: 'DevOps Dave',
        dialogue: 'Uh, Sarah? We have a problem. The central database is encrypted. There is a ransom note on the screen, and services are completely down.',
        imageOrIcon: 'Skull',
        bgColor: 'bg-red-600',
        panelStyle: 'col-span-2'
      },
      {
        id: 'sn3-2',
        character: 'CISO Sarah',
        dialogue: 'A significant incident! Start the response plan. Legal Lou, start the clock. We need to report this to the CSIRT or competent authority immediately.',
        imageOrIcon: 'Timer',
        bgColor: 'bg-blue-500'
      },
      {
        id: 'sn3-3',
        character: 'Legal Lou',
        dialogue: 'How long do we have? GDPR gives us 72 hours. Is it the same?',
        imageOrIcon: 'HelpCircle',
        bgColor: 'bg-yellow-400'
      },
      {
        id: 'sn3-4',
        character: 'CISO Sarah',
        dialogue: 'No! NIS2 is much faster. We have exactly 24 hours to submit an "Early Warning". This just states whether we suspect the incident was malicious or could spread across borders.',
        imageOrIcon: 'Zap',
        bgColor: 'bg-blue-500',
        panelStyle: 'col-span-2'
      },
      {
        id: 'sn3-5',
        character: 'Legal Lou',
        dialogue: 'Okay, what about the full details? We won\'t know the root cause in 24 hours.',
        imageOrIcon: 'ClipboardList',
        bgColor: 'bg-yellow-400'
      },
      {
        id: 'sn3-6',
        character: 'CISO Sarah',
        dialogue: 'Within 72 hours, we must submit an Incident Notification with an initial assessment and indicators of compromise. And then, within 1 month, a Final Report detailing the root cause and mitigation measures applied.',
        imageOrIcon: 'FileText',
        bgColor: 'bg-blue-500',
        panelStyle: 'col-span-2'
      }
    ],
    quiz: [
      {
        id: 'q3-1',
        scenario: 'Scenario: At 10:00 AM on a Tuesday, you discover a significant ransomware attack. By 10:00 AM on Wednesday, you are still frantically investigating the scope.',
        question: 'What is your immediate legal obligation under NIS2 by Wednesday at 10:00 AM?',
        options: [
          {
            id: 'o1',
            text: 'Submit the full forensic Final Report.',
            isCorrect: false,
            explanation: 'Incorrect. The Final Report is due in 1 month.'
          },
          {
            id: 'o2',
            text: 'Submit an Early Warning indicating if the act is suspected to be unlawful/malicious and if it could cause cross-border impact.',
            isCorrect: true,
            explanation: 'Correct! The 24-hour Early Warning is mandatory. It does not require a full forensic analysis, just the basic suspicion of malice and potential cross-border spread.'
          },
          {
            id: 'o3',
            text: 'Submit the Incident Notification with Indicators of Compromise (IoCs).',
            isCorrect: false,
            explanation: 'Incorrect. You have 72 hours for the Incident Notification (which contains the IoCs).'
          },
          {
            id: 'o4',
            text: 'Notify all affected users via email.',
            isCorrect: false,
            explanation: 'Incorrect. User notification happens under specific conditions, but the 24h CSIRT report is the immediate statutory obligation.'
          }
        ]
      },
      {
        id: 'q3-2',
        scenario: 'Scenario: You submitted the Early Warning in 24 hours, and the Incident Notification in 72 hours. The incident is highly complex and is still ongoing after 1 month.',
        question: 'What report is due at the 1-month mark?',
        options: [
          {
            id: 'o1',
            text: 'Nothing, until the incident is fully resolved.',
            isCorrect: false,
            explanation: 'Incorrect. You cannot just wait indefinitely under NIS2.'
          },
          {
            id: 'o2',
            text: 'A completely finalised Final Report, estimating the ultimate impact.',
            isCorrect: false,
            explanation: 'Incorrect. You cannot finalize a report for an ongoing incident.'
          },
          {
            id: 'o3',
            text: 'A Progress Report at the 1-month mark, followed by a Final Report within 1 month after the incident is finally handled.',
            isCorrect: true,
            explanation: 'Correct! Article 23 states that if the incident is still ongoing at the 1-month mark, you submit a progress report. The Final Report is then due 1 month after full resolution.'
          },
          {
            id: 'o4',
            text: 'A request for an extension, delaying all reporting by 6 months.',
            isCorrect: false,
            explanation: 'Incorrect. There are no arbitrary 6-month extensions; progress reports are the mechanism.'
          }
        ]
      },
      {
        id: 'q3-3',
        scenario: 'Scenario: A server temporarily lost power for 2 minutes. Redundant systems took over seamlessly. No data was lost, no services to users were interrupted, and financial impact is zero.',
        question: 'Must you report this within 24 hours under NIS2?',
        options: [
          {
            id: 'o1',
            text: 'Yes, every anomaly must be reported to maintain situational awareness.',
            isCorrect: false,
            explanation: 'Incorrect. This would overwhelm the CSIRTs with noise.'
          },
          {
            id: 'o2',
            text: 'No. Entities are only required to report "significant incidents" that cause severe operational disruption or financial loss.',
            isCorrect: true,
            explanation: 'Correct! Article 23 specifies reporting is for "significant incidents". Since there was no operational disruption or financial loss, it does not meet the threshold.'
          },
          {
            id: 'o3',
            text: 'Yes, but only in the 1-month final report.',
            isCorrect: false,
            explanation: 'Incorrect. If it\'s not significant, it doesn\'t trigger the mandatory reporting chain.'
          },
          {
            id: 'o4',
            text: 'Only if it happened on a weekend.',
            isCorrect: false,
            explanation: 'Incorrect. Time of week has no bearing on the definition of a significant incident.'
          }
        ]
      },
      {
        id: 'q3-4',
        scenario: 'Scenario: You detect suspicious activity and submit a 24h Early Warning. By hour 48, your forensics team confirms it was just a misconfigured internal script, not a cyberattack, and there was no impact.',
        question: 'What should you do?',
        options: [
          {
            id: 'o1',
            text: 'Wait for the 1-month mark and explain it in the Final Report.',
            isCorrect: false,
            explanation: 'Incorrect. Do not leave a false alarm open for a month.'
          },
          {
            id: 'o2',
            text: 'Ignore it and stop communicating with the CSIRT.',
            isCorrect: false,
            explanation: 'Incorrect. You must officially close the loop.'
          },
          {
            id: 'o3',
            text: 'Update the CSIRT/competent authority to inform them it was a false alarm and no further reporting is necessary.',
            isCorrect: true,
            explanation: 'Correct! If an early warning turns out to be a false alarm, you should notify the authority to close the incident and cancel the 72h and 1-month reporting obligations.'
          },
          {
            id: 'o4',
            text: 'Submit a 72h report anyway, detailing the script misconfiguration.',
            isCorrect: false,
            explanation: 'Incorrect. If it\'s not a significant incident, standard reporting obligations cease.'
          }
        ]
      },
      {
        id: 'q3-5',
        scenario: 'Scenario: A significant cyberattack disables your customer-facing portal. Your customers are actively at risk of having their personal financial data stolen if they attempt to log in.',
        question: 'Besides reporting to the CSIRT, what other communication obligation might you have under NIS2?',
        options: [
          {
            id: 'o1',
            text: 'None. All communication is strictly confidential between the entity and the CSIRT.',
            isCorrect: false,
            explanation: 'Incorrect. NIS2 prioritizes protecting the public.'
          },
          {
            id: 'o2',
            text: 'You must pay for national television advertisements apologizing for the breach.',
            isCorrect: false,
            explanation: 'Incorrect. This is not a legal requirement.'
          },
          {
            id: 'o3',
            text: 'You must notify the recipients of your services (customers) without undue delay about the incident and provide measures they can take to mitigate the risks.',
            isCorrect: true,
            explanation: 'Correct! Article 23(2) requires entities to inform the recipients of their services of significant cyber threats that could adversely affect them, including mitigation measures (like "do not log in", "change passwords").'
          },
          {
            id: 'o4',
            text: 'You must notify the police within 1 hour.',
            isCorrect: false,
            explanation: 'Incorrect. The statutory reporting is to the CSIRT/Competent Authority, though involving law enforcement is often best practice.'
          }
        ]
      },
      {
        id: 'q3-6',
        scenario: 'Scenario: A massive DDoS attack hits a Trust Service Provider in Spain, but their certificates are used by banks in France, Germany, and Italy.',
        question: 'Who handles the cross-border nature of this reporting?',
        options: [
          {
            id: 'o1',
            text: 'The entity must individually submit reports in Spanish, French, German, and Italian to all four national authorities within 24 hours.',
            isCorrect: false,
            explanation: 'Incorrect. That would be an impossible administrative burden during a crisis.'
          },
          {
            id: 'o2',
            text: 'The entity reports to its main establishment\'s CSIRT (Spain), who then utilizes the EU CSIRTs network to share relevant information with affected Member States.',
            isCorrect: true,
            explanation: 'Correct! NIS2 establishes the CSIRTs network specifically for this. The entity reports to their primary authority, who facilitates the cross-border information sharing.'
          },
          {
            id: 'o3',
            text: 'Cross-border incidents are reported directly to ENISA instead of national authorities.',
            isCorrect: false,
            explanation: 'Incorrect. ENISA coordinates, but primary reporting goes to the national competent authority/CSIRT.'
          },
          {
            id: 'o4',
            text: 'The entity only reports to Spain, and it is kept secret from the other countries.',
            isCorrect: false,
            explanation: 'Incorrect. Cross-border impact MUST be shared.'
          }
        ]
      },
      {
        id: 'q3-7',
        scenario: 'Scenario: Your firewall successfully blocks a highly sophisticated state-sponsored attack. It was a "near miss" - it did not cause any disruption or loss.',
        question: 'Are you legally required to report this under the 24h/72h timeline?',
        options: [
          {
            id: 'o1',
            text: 'Yes, all state-sponsored attacks must be reported regardless of success.',
            isCorrect: false,
            explanation: 'Incorrect. Only "significant incidents" (which require actual impact) are mandatory.'
          },
          {
            id: 'o2',
            text: 'No. Mandatory reporting is for significant incidents. However, entities may voluntarily report near misses or cyber threats.',
            isCorrect: true,
            explanation: 'Correct! Article 30 allows for voluntary reporting of near misses, cyber threats, and non-significant incidents. It is highly encouraged for threat intel sharing, but not subject to the strict 24h penalty clock.'
          },
          {
            id: 'o3',
            text: 'Yes, because near misses prove your defenses are working.',
            isCorrect: false,
            explanation: 'Incorrect. While true, it doesn\'t make the report legally mandatory.'
          },
          {
            id: 'o4',
            text: 'No, reporting near misses is illegal because it wastes CSIRT time.',
            isCorrect: false,
            explanation: 'Incorrect. Voluntary reporting is explicitly encouraged in the Directive.'
          }
        ]
      },
      {
        id: 'q3-8',
        scenario: 'Scenario: You are drafting the 72-hour Incident Notification.',
        question: 'What key technical information MUST be included in this report?',
        options: [
          {
            id: 'o1',
            text: 'A full reverse-engineering report of the malware.',
            isCorrect: false,
            explanation: 'Incorrect. That takes weeks or months.'
          },
          {
            id: 'o2',
            text: 'Indicators of Compromise (IoCs) and an initial assessment of the incident\'s severity and impact.',
            isCorrect: true,
            explanation: 'Correct! Article 23 specifies the 72-hour report must update the initial warning, provide an initial assessment, and include any Indicators of Compromise (IoCs) discovered.'
          },
          {
            id: 'o3',
            text: 'The names of the employees who clicked the phishing link.',
            isCorrect: false,
            explanation: 'Incorrect. Blaming individuals is not the purpose of the report; it focuses on systemic impact and IoCs.'
          },
          {
            id: 'o4',
            text: 'The final total financial loss calculated to the penny.',
            isCorrect: false,
            explanation: 'Incorrect. Financial loss is estimated initially; finalized in the 1-month report.'
          }
        ]
      },
      {
        id: 'q3-9',
        scenario: 'Scenario: Your organization operates across multiple sectors (e.g., Energy and Cloud Computing).',
        question: 'How do you know who to report to?',
        options: [
          {
            id: 'o1',
            text: 'Report to whoever answers the phone first.',
            isCorrect: false,
            explanation: 'Incorrect. Reporting structures are formalized.'
          },
          {
            id: 'o2',
            text: 'Member States designate specific CSIRTs or competent authorities. You must report to the authority designated by the Member State where you are established, based on their national transposition of NIS2.',
            isCorrect: true,
            explanation: 'Correct! Member States designate competent authorities and CSIRTs. Your entity must follow the national law that implements NIS2 to determine the exact reporting portal/agency.'
          },
          {
            id: 'o3',
            text: 'You report to the European Commission directly.',
            isCorrect: false,
            explanation: 'Incorrect. Reporting is handled at the Member State level.'
          },
          {
            id: 'o4',
            text: 'You report to your local police department.',
            isCorrect: false,
            explanation: 'Incorrect. Police handle criminal complaints; NIS2 requires reporting to the designated CSIRT/Competent Authority.'
          }
        ]
      },
      {
        id: 'q3-10',
        scenario: 'Scenario: A competent authority receives your 72-hour report and decides the incident is highly relevant to other companies in your sector.',
        question: 'Can the authority inform the public about your incident?',
        options: [
          {
            id: 'o1',
            text: 'No, all reports are under strict NDA and can never be public.',
            isCorrect: false,
            explanation: 'Incorrect. Public awareness can override confidentiality if necessary.'
          },
          {
            id: 'o2',
            text: 'Yes. The CSIRT or competent authority may inform the public about the incident or require the entity to do so, if public awareness is necessary to prevent or manage the incident.',
            isCorrect: true,
            explanation: 'Correct! Article 23(11) allows authorities to inform the public if it is in the public interest, necessary to prevent further incidents, or manage an ongoing crisis.'
          },
          {
            id: 'o3',
            text: 'Only if the company agrees in writing.',
            isCorrect: false,
            explanation: 'Incorrect. The authority has the power to mandate it.'
          },
          {
            id: 'o4',
            text: 'Yes, but they must wait until the 1-month Final Report is submitted.',
            isCorrect: false,
            explanation: 'Incorrect. Public awareness might be needed immediately.'
          }
        ]
      }
    ]
  },
  {
    id: 'ch4',
    title: 'Chapter 4: The Price of Failure',
    description: 'Understand management liability, administrative fines, and enforcement powers.',
    isLocked: true,
    completed: false,
    storyNodes: [
      {
        id: 'sn4-1',
        character: 'CEO Boss',
        dialogue: 'Listen, Sarah. These security tools are too expensive. I am vetoing the budget for MFA and offline backups. We will just accept the risk.',
        imageOrIcon: 'Briefcase',
        bgColor: 'bg-gray-400',
        panelStyle: 'col-span-2'
      },
      {
        id: 'sn4-2',
        character: 'CISO Sarah',
        dialogue: 'With all due respect, Boss, you cannot just "accept the risk" of breaking the law. Under NIS2, the management bodies are personally accountable.',
        imageOrIcon: 'ShieldAlert',
        bgColor: 'bg-blue-500'
      },
      {
        id: 'sn4-3',
        character: 'Legal Lou',
        dialogue: 'She is right. Article 20 dictates that management bodies must approve the cybersecurity measures and oversee their implementation. If we fail, you can be held personally liable.',
        imageOrIcon: 'Scale',
        bgColor: 'bg-yellow-400',
        panelStyle: 'col-span-2'
      },
      {
        id: 'sn4-4',
        character: 'CEO Boss',
        dialogue: 'Personally liable?! Like, they can fine me?',
        imageOrIcon: 'Frown',
        bgColor: 'bg-gray-400'
      },
      {
        id: 'sn4-5',
        character: 'Legal Lou',
        dialogue: 'Worse. Competent authorities can temporarily suspend you from exercising managerial functions. And the corporate fines? Up to €10,000,000 or 2% of total worldwide annual turnover for Essential Entities.',
        imageOrIcon: 'AlertTriangle',
        bgColor: 'bg-red-500',
        panelStyle: 'col-span-2'
      },
      {
        id: 'sn4-6',
        character: 'CEO Boss',
        dialogue: '...I am approving the cybersecurity budget immediately. Buy all the MFAs. Schedule my cybersecurity training for tomorrow.',
        imageOrIcon: 'CheckCircle',
        bgColor: 'bg-gray-400',
        panelStyle: 'col-span-2'
      }
    ],
    quiz: [
      {
        id: 'q4-1',
        scenario: 'Scenario: TechCorp is an "Important Entity". They blatantly ignore NIS2 regulations and suffer a massive, preventable breach.',
        question: 'What is the maximum administrative fine they could face under NIS2?',
        options: [
          {
            id: 'o1',
            text: '€10,000,000 or 2% of worldwide turnover.',
            isCorrect: false,
            explanation: 'Incorrect. This is the maximum for ESSENTIAL entities.'
          },
          {
            id: 'o2',
            text: '€7,000,000 or 1.4% of total worldwide annual turnover, whichever is higher.',
            isCorrect: true,
            explanation: 'Correct! For Important Entities, the fine cap is set at €7M or 1.4% of global turnover.'
          },
          {
            id: 'o3',
            text: 'A flat fee of €100,000.',
            isCorrect: false,
            explanation: 'Incorrect. The fines are designed to be proportionate and dissuasive.'
          },
          {
            id: 'o4',
            text: '€20,000,000 or 4% of turnover.',
            isCorrect: false,
            explanation: 'Incorrect. That is the GDPR maximum fine, not NIS2.'
          }
        ]
      },
      {
        id: 'q4-2',
        scenario: 'Scenario: GlobalBank is an "Essential Entity". They fail to report a significant incident and have zero risk management policies.',
        question: 'What is the maximum administrative fine for GlobalBank?',
        options: [
          {
            id: 'o1',
            text: '€7,000,000 or 1.4% of turnover.',
            isCorrect: false,
            explanation: 'Incorrect. That is for Important entities.'
          },
          {
            id: 'o2',
            text: '€10,000,000 or 2% of total worldwide annual turnover, whichever is higher.',
            isCorrect: true,
            explanation: 'Correct! Essential Entities face the highest penalties: €10M or 2% of global turnover.'
          },
          {
            id: 'o3',
            text: 'Only a public warning.',
            isCorrect: false,
            explanation: 'Incorrect. Fines are explicitly authorized.'
          },
          {
            id: 'o4',
            text: 'Dissolution of the company.',
            isCorrect: false,
            explanation: 'Incorrect. NIS2 does not authorize dissolving the company entirely.'
          }
        ]
      },
      {
        id: 'q4-3',
        scenario: 'Scenario: A CEO refuses to attend cybersecurity training, claiming they are "too busy with business strategy," and tells the board to blindly approve whatever the IT guy does.',
        question: 'Is the CEO violating NIS2?',
        options: [
          {
            id: 'o1',
            text: 'No, delegating to IT is considered best practice.',
            isCorrect: false,
            explanation: 'Incorrect. You cannot delegate accountability.'
          },
          {
            id: 'o2',
            text: 'Yes. Article 20 requires management bodies to follow cybersecurity training and actively approve and oversee the risk-management measures.',
            isCorrect: true,
            explanation: 'Correct! Management bodies (C-suite/Board) must actively participate in training and take direct responsibility for approving the measures. Ignorance is not a defense.'
          },
          {
            id: 'o3',
            text: 'Only if a breach actually happens.',
            isCorrect: false,
            explanation: 'Incorrect. The failure to train and oversee is a violation in itself.'
          },
          {
            id: 'o4',
            text: 'No, as long as they hired a certified CISO.',
            isCorrect: false,
            explanation: 'Incorrect. Hiring a CISO does not absolve the board of oversight responsibility.'
          }
        ]
      },
      {
        id: 'q4-4',
        scenario: 'Scenario: The Competent Authority discovers critical, unpatched vulnerabilities during a scheduled audit of an Essential Entity.',
        question: 'What enforcement powers does the authority have under NIS2?',
        options: [
          {
            id: 'o1',
            text: 'They can only issue a polite advisory note.',
            isCorrect: false,
            explanation: 'Incorrect. They have significant binding powers.'
          },
          {
            id: 'o2',
            text: 'They can issue binding instructions, order the entity to fix the vulnerabilities, impose administrative fines, and mandate security audits.',
            isCorrect: true,
            explanation: 'Correct! Authorities have broad, binding powers under Article 32 to order compliance, issue warnings, conduct audits, and levy fines.'
          },
          {
            id: 'o3',
            text: 'They can seize all servers immediately without notice.',
            isCorrect: false,
            explanation: 'Incorrect. Enforcement actions generally follow due process (warnings, instructions, fines) rather than immediate unannounced seizure.'
          },
          {
            id: 'o4',
            text: 'They must wait for a breach to occur before taking action.',
            isCorrect: false,
            explanation: 'Incorrect. Audits and enforcement are proactive.'
          }
        ]
      },
      {
        id: 'q4-5',
        scenario: 'Scenario: A CEO of an Essential Entity consistently and intentionally ignores binding instructions from the competent authority to fix critical flaws.',
        question: 'What extreme measure can the authority take against the CEO personally?',
        options: [
          {
            id: 'o1',
            text: 'Nothing, corporate veil protects the CEO.',
            isCorrect: false,
            explanation: 'Incorrect. NIS2 explicitly pierces this for intentional non-compliance.'
          },
          {
            id: 'o2',
            text: 'They can request the temporary suspension of the CEO from exercising managerial functions.',
            isCorrect: true,
            explanation: 'Correct! Article 32(5) states that for Essential Entities, authorities can request courts or relevant bodies to temporarily prohibit individuals with managerial responsibilities from exercising those functions.'
          },
          {
            id: 'o3',
            text: 'They can sentence the CEO to prison.',
            isCorrect: false,
            explanation: 'Incorrect. NIS2 establishes administrative penalties; criminal penalties (prison) rely on separate national laws.'
          },
          {
            id: 'o4',
            text: 'They can confiscate the CEO\'s personal bank accounts.',
            isCorrect: false,
            explanation: 'Incorrect. Financial penalties are levied against the company based on turnover.'
          }
        ]
      },
      {
        id: 'q4-6',
        scenario: 'Scenario: A competent authority orders an independent security audit of a medium-sized Important Entity because of suspected non-compliance.',
        question: 'Who pays for this audit?',
        options: [
          {
            id: 'o1',
            text: 'The EU Commission.',
            isCorrect: false,
            explanation: 'Incorrect. The EU does not fund individual compliance audits.'
          },
          {
            id: 'o2',
            text: 'The Competent Authority covers the cost from taxpayer funds.',
            isCorrect: false,
            explanation: 'Incorrect. Authorities enforce, but do not pay for your compliance.'
          },
          {
            id: 'o3',
            text: 'The audited entity bears the cost of the targeted security audit.',
            isCorrect: true,
            explanation: 'Correct! Article 33 specifies that targeted security audits ordered by the competent authority shall be carried out at the expense of the entity.'
          },
          {
            id: 'o4',
            text: 'The entity\'s cybersecurity insurance provider must pay by law.',
            isCorrect: false,
            explanation: 'Incorrect. Insurance policies vary, but the law holds the entity responsible.'
          }
        ]
      },
      {
        id: 'q4-7',
        scenario: 'Scenario: An entity is fined 1.4% of its "worldwide annual turnover". They try to argue that the fine should only apply to the turnover of their small French branch, not the global parent company.',
        question: 'How does NIS2 calculate "worldwide annual turnover"?',
        options: [
          {
            id: 'o1',
            text: 'It only counts revenue generated within the specific Member State imposing the fine.',
            isCorrect: false,
            explanation: 'Incorrect. This would severely weaken the dissuasive effect.'
          },
          {
            id: 'o2',
            text: 'It is based on the total worldwide turnover of the entire undertaking (corporate group) in the preceding financial year.',
            isCorrect: true,
            explanation: 'Correct! Like GDPR, the calculation is based on the global consolidated turnover of the entire corporate undertaking, preventing companies from hiding behind small local subsidiaries.'
          },
          {
            id: 'o3',
            text: 'It only counts revenue directly related to digital services.',
            isCorrect: false,
            explanation: 'Incorrect. It is total turnover.'
          },
          {
            id: 'o4',
            text: 'It is a fixed amount regardless of turnover.',
            isCorrect: false,
            explanation: 'Incorrect. Fines are proportional to turnover.'
          }
        ]
      },
      {
        id: 'q4-8',
        scenario: 'Scenario: An Essential Entity is found to have both violated NIS2 risk management measures AND suffered a personal data breach, triggering a GDPR investigation.',
        question: 'Can the entity be fined twice for the exact same conduct (once under NIS2, once under GDPR)?',
        options: [
          {
            id: 'o1',
            text: 'Yes, because they are two different laws.',
            isCorrect: false,
            explanation: 'Incorrect. EU law generally prevents double penalization for the same act.'
          },
          {
            id: 'o2',
            text: 'No. If a GDPR fine is already imposed for the same conduct, competent authorities shall not impose an administrative fine under NIS2 for that identical conduct.',
            isCorrect: true,
            explanation: 'Correct! Article 35(8) includes a "ne bis in idem" principle. If you are fined under GDPR for the failure to secure personal data, you cannot be fined a second time under NIS2 for that exact same security failure.'
          },
          {
            id: 'o3',
            text: 'Yes, but the NIS2 fine is cut in half.',
            isCorrect: false,
            explanation: 'Incorrect. They cannot impose a second fine for the same conduct.'
          },
          {
            id: 'o4',
            text: 'GDPR fines override NIS2, so NIS2 authorities must drop their investigation immediately.',
            isCorrect: false,
            explanation: 'Incorrect. The investigation can continue; only the duplicate fine is prohibited.'
          }
        ]
      },
      {
        id: 'q4-9',
        scenario: 'Scenario: An entity is struggling to understand if they are compliant. They refuse to communicate with the CSIRT out of fear of being fined.',
        question: 'Is this a good strategy?',
        options: [
          {
            id: 'o1',
            text: 'Yes, what the CSIRT doesn\'t know can\'t hurt you.',
            isCorrect: false,
            explanation: 'Incorrect. Evasion leads to worse penalties.'
          },
          {
            id: 'o2',
            text: 'No. Authorities consider the degree of cooperation when determining fines. Hiding and failing to report actually increases the penalties.',
            isCorrect: true,
            explanation: 'Correct! Article 34 requires authorities to consider the degree of cooperation and the entity\'s intent (negligence vs intentional hiding) when setting fine amounts.'
          },
          {
            id: 'o3',
            text: 'Yes, because authorities only audit companies that contact them.',
            isCorrect: false,
            explanation: 'Incorrect. Authorities can audit anyone based on risk profiles.'
          },
          {
            id: 'o4',
            text: 'No, because the CSIRT acts as police and will arrest them.',
            isCorrect: false,
            explanation: 'Incorrect. CSIRTs are incident responders, not police.'
          }
        ]
      },
      {
        id: 'q4-10',
        scenario: 'Scenario: A digital service provider established in the USA offers services in the EU, but has no physical offices in Europe.',
        question: 'How does NIS2 enforce compliance on them?',
        options: [
          {
            id: 'o1',
            text: 'They are exempt because they are based in the USA.',
            isCorrect: false,
            explanation: 'Incorrect. If you offer services in the EU, you are covered.'
          },
          {
            id: 'o2',
            text: 'They must designate a representative in the EU where their services are offered, who can be held liable for compliance.',
            isCorrect: true,
            explanation: 'Correct! Article 26 requires entities not established in the EU but offering services within the EU to designate a representative in one of the Member States where they operate. This representative acts on their behalf for compliance.'
          },
          {
            id: 'o3',
            text: 'The EU sends auditors to the USA.',
            isCorrect: false,
            explanation: 'Incorrect. They require a local representative instead.'
          },
          {
            id: 'o4',
            text: 'They are blocked from the EU internet.',
            isCorrect: false,
            explanation: 'Incorrect. While severe non-compliance can lead to service bans, the primary mechanism is the designated representative.'
          }
        ]
      }
    ]
  },
  {
    id: 'ch5',
    title: 'Chapter 5: Implementing Regulation 2024/2690',
    description: 'Dive deep into the precise mathematical thresholds for digital infrastructure providers.',
    isLocked: true,
    completed: false,
    storyNodes: [
      {
        id: 'sn5-1',
        character: 'CISO Sarah',
        dialogue: 'We recently acquired a massive Cloud Computing and CDN business. This puts us squarely in the sights of the new Implementing Regulation 2024/2690.',
        imageOrIcon: 'Cloud',
        bgColor: 'bg-blue-500',
        panelStyle: 'col-span-2'
      },
      {
        id: 'sn5-2',
        character: 'DevOps Dave',
        dialogue: 'More rules? I thought the main NIS2 Directive was enough.',
        imageOrIcon: 'Frown',
        bgColor: 'bg-orange-400'
      },
      {
        id: 'sn5-3',
        character: 'Legal Lou',
        dialogue: 'NIS2 is the broad directive. Regulation 2024/2690 provides the EXACT mathematical thresholds for what constitutes a "significant incident" specifically for digital infrastructures. There is no guessing anymore.',
        imageOrIcon: 'Scale',
        bgColor: 'bg-yellow-400',
        panelStyle: 'col-span-2'
      },
      {
        id: 'sn5-4',
        character: 'CISO Sarah',
        dialogue: 'Exactly. For a cloud provider, if an incident causes financial loss exceeding €500,000, it is automatically significant. If it causes unavailability of a service for more than 10 minutes affecting a specific percentage of users... significant.',
        imageOrIcon: 'Timer',
        bgColor: 'bg-blue-500',
        panelStyle: 'col-span-2'
      },
      {
        id: 'sn5-5',
        character: 'Hacker Z',
        dialogue: 'Or if I steal your trade secrets, or cause the death of a natural person. Yeah, they made it very specific. Good luck monitoring all that telemetry.',
        imageOrIcon: 'Ghost',
        bgColor: 'bg-purple-600',
        panelStyle: 'col-span-2'
      },
      {
        id: 'sn5-6',
        character: 'CISO Sarah',
        dialogue: 'We must monitor our telemetry constantly. This regulation covers MSPs, DNS, online marketplaces, and social networks. If we cross any of these precise thresholds, the 24-hour reporting clock starts ticking instantly.',
        imageOrIcon: 'Activity',
        bgColor: 'bg-blue-500',
        panelStyle: 'col-span-2'
      }
    ],
    quiz: [
      {
        id: 'q5-1',
        scenario: 'Scenario: You operate a Content Delivery Network (CDN). A DDoS attack degrades service. The service is completely unavailable for 5 minutes, affecting 15% of your total users in the EU.',
        question: 'According to Regulation 2024/2690, is this automatically a "significant incident" based purely on the unavailability threshold?',
        options: [
          {
            id: 'o1',
            text: 'Yes, because more than 10% of users were affected.',
            isCorrect: false,
            explanation: 'Incorrect. You must read the specific threshold conditions carefully.'
          },
          {
            id: 'o2',
            text: 'No. The threshold for unavailability for CDNs requires it to last for more than 10 minutes AND affect more than 10% of users.',
            isCorrect: true,
            explanation: 'Correct! Regulation 2024/2690 sets thresholds linking BOTH duration (e.g., >10 mins) AND impact scale. Since it only lasted 5 minutes, it does not cross this specific threshold.'
          },
          {
            id: 'o3',
            text: 'Yes, any downtime for a CDN is a significant incident.',
            isCorrect: false,
            explanation: 'Incorrect. The Regulation provides specific quantitative thresholds to avoid over-reporting.'
          },
          {
            id: 'o4',
            text: 'Only if data was stolen.',
            isCorrect: false,
            explanation: 'Incorrect. Unavailability alone can trigger it, but it must last >10 mins.'
          }
        ]
      },
      {
        id: 'q5-2',
        scenario: 'Scenario: A Managed Security Service Provider (MSSP) suffers a breach. Two of their client companies have their data accessed by an attacker due to this breach.',
        question: 'Under Regulation 2024/2690, is this a significant incident?',
        options: [
          {
            id: 'o1',
            text: 'No, because it is only two clients, which is below 10%.',
            isCorrect: false,
            explanation: 'Incorrect. The rules for MSPs/MSSPs are very strict and based on absolute numbers.'
          },
          {
            id: 'o2',
            text: 'Yes. For Managed Service Providers, an incident is significant if it causes a successful compromise of the systems of AT LEAST TWO distinct clients.',
            isCorrect: true,
            explanation: 'Correct! Regulation 2024/2690 specifically states that for MSPs/MSSPs, a compromise affecting two or more clients automatically crosses the threshold into a significant incident.'
          },
          {
            id: 'o3',
            text: 'Only if the clients are Essential Entities.',
            isCorrect: false,
            explanation: 'Incorrect. The threshold applies regardless of the clients\' classification.'
          },
          {
            id: 'o4',
            text: 'No, the clients must report it, not the MSSP.',
            isCorrect: false,
            explanation: 'Incorrect. The MSSP has its own reporting obligations when its infrastructure causes the compromise.'
          }
        ]
      },
      {
        id: 'q5-3',
        scenario: 'Scenario: An attack on an online marketplace results in the theft of proprietary trade secrets from a vendor hosted on the platform.',
        question: 'Does Regulation 2024/2690 classify the compromise of trade secrets as a significant incident?',
        options: [
          {
            id: 'o1',
            text: 'No. Only direct financial loss above €500k is considered significant.',
            isCorrect: false,
            explanation: 'Incorrect. Financial loss is one criterion, but trade secret compromise is another separate criterion.'
          },
          {
            id: 'o2',
            text: 'Yes. The regulation explicitly lists the successful compromise of trade secrets as a criterion for a significant incident (significant material or non-material damage).',
            isCorrect: true,
            explanation: 'Correct! The Regulation explicitly includes the compromise of trade secrets as a trigger for reporting.'
          },
          {
            id: 'o3',
            text: 'Only if the trade secret was patented.',
            isCorrect: false,
            explanation: 'Incorrect. Trade secrets are protected under this regulation regardless of patent status.'
          },
          {
            id: 'o4',
            text: 'No, trade secrets are handled by intellectual property courts, not CSIRTs.',
            isCorrect: false,
            explanation: 'Incorrect. Their theft via cyber means triggers NIS2.'
          }
        ]
      },
      {
        id: 'q5-4',
        scenario: 'Scenario: A cyber-physical attack on a Data Centre Service Provider causes a complete power failure. Due to a fire suppression malfunction, a technician is severely injured and hospitalized.',
        question: 'Does this trigger a significant incident report?',
        options: [
          {
            id: 'o1',
            text: 'Yes. The regulation states that any incident causing the death of, or considerable damage to the health of, a natural person is a significant incident.',
            isCorrect: true,
            explanation: 'Correct! Severe injury or death caused by an incident affecting covered digital infrastructures automatically qualifies as significant.'
          },
          {
            id: 'o2',
            text: 'No, because it is a physical health issue, handled by workplace safety laws, not cyber laws.',
            isCorrect: false,
            explanation: 'Incorrect. The "all-hazards" approach of NIS2 includes physical events that impact the systems and result in severe consequences.'
          },
          {
            id: 'o3',
            text: 'Only if server data was also destroyed in the fire.',
            isCorrect: false,
            explanation: 'Incorrect. Human injury alone is a sufficient trigger.'
          },
          {
            id: 'o4',
            text: 'Yes, but it is reported to the health department instead of the CSIRT.',
            isCorrect: false,
            explanation: 'Incorrect. It must be reported to the CSIRT/Competent Authority under NIS2.'
          }
        ]
      },
      {
        id: 'q5-5',
        scenario: 'Scenario: A Cloud Computing service suffers an outage. Calculating the financial loss to the cloud provider themselves is difficult, but they know it cost them roughly €200,000. However, they estimate it cost their clients a combined €1,000,000 in lost revenue.',
        question: 'Does this meet the €500,000 financial loss threshold?',
        options: [
          {
            id: 'o1',
            text: 'No, the threshold only applies to the direct loss suffered by the entity itself.',
            isCorrect: false,
            explanation: 'Incorrect. The regulation is designed to protect the economy.'
          },
          {
            id: 'o2',
            text: 'Yes. The financial loss threshold of €500,000 includes losses suffered by the entity AND the financial losses suffered by the users/clients due to the incident.',
            isCorrect: true,
            explanation: 'Correct! The Regulation specifies that the €500,000 threshold applies to the financial loss caused by the incident, which includes the impact on the users of the service.'
          },
          {
            id: 'o3',
            text: 'Only if a single client lost more than €500k.',
            isCorrect: false,
            explanation: 'Incorrect. It is the aggregate loss.'
          },
          {
            id: 'o4',
            text: 'No, indirect losses can never be calculated accurately enough for legal reporting.',
            isCorrect: false,
            explanation: 'Incorrect. Entities must estimate these impacts to determine if they cross the threshold.'
          }
        ]
      },
      {
        id: 'q5-6',
        scenario: 'Scenario: A social networking platform experiences an outage. The threshold for unavailability is ">10 minutes and >10% of active users".',
        question: 'How does the Regulation require the platform to calculate "active users"?',
        options: [
          {
            id: 'o1',
            text: 'Based on the total number of registered accounts since the company was founded.',
            isCorrect: false,
            explanation: 'Incorrect. Dead/inactive accounts do not count.'
          },
          {
            id: 'o2',
            text: 'Based on the average number of active users in the EU over the previous 6 months.',
            isCorrect: true,
            explanation: 'Correct! Regulation 2024/2690 provides specific methodologies, often relying on the average number of active users in the Union over the previous 6 months.'
          },
          {
            id: 'o3',
            text: 'Based only on paying premium subscribers.',
            isCorrect: false,
            explanation: 'Incorrect. Free active users are counted.'
          },
          {
            id: 'o4',
            text: 'Based on global active users, including outside the EU.',
            isCorrect: false,
            explanation: 'Incorrect. The impact metric focuses on users within the Union.'
          }
        ]
      },
      {
        id: 'q5-7',
        scenario: 'Scenario: An online search engine suffers a partial degradation where search results load 2 seconds slower than normal, but the service never actually goes offline.',
        question: 'Does this trigger the unavailability threshold?',
        options: [
          {
            id: 'o1',
            text: 'Yes, any degradation of service is considered unavailability.',
            isCorrect: false,
            explanation: 'Incorrect. Minor latency does not usually constitute total unavailability.'
          },
          {
            id: 'o2',
            text: 'No. The Regulation specifically defines unavailability as a state where the service is entirely unusable or non-responsive, not just experiencing minor latency.',
            isCorrect: true,
            explanation: 'Correct! While severe degradation can sometimes cross thresholds, a mere 2-second delay does not meet the strict definitions of "unavailability" designed to trigger 24h emergency reporting.'
          },
          {
            id: 'o3',
            text: 'Yes, if it lasts for more than 24 hours.',
            isCorrect: false,
            explanation: 'Incorrect. Slow loading is not unavailability.'
          },
          {
            id: 'o4',
            text: 'Only if competitors are running faster.',
            isCorrect: false,
            explanation: 'Incorrect. Market competition is not a legal metric.'
          }
        ]
      },
      {
        id: 'q5-8',
        scenario: 'Scenario: A cloud provider\'s service goes down for 30 minutes because an administrator accidentally typed the wrong command during routine maintenance. It was not a malicious cyberattack.',
        question: 'Does accidental downtime still count as an "incident" under NIS2 and Reg 2024/2690?',
        options: [
          {
            id: 'o1',
            text: 'No, NIS2 only applies to malicious cyberattacks (hackers, malware).',
            isCorrect: false,
            explanation: 'Incorrect. NIS2 takes an all-hazards approach.'
          },
          {
            id: 'o2',
            text: 'Yes. An "incident" is any event compromising the availability, authenticity, integrity, or confidentiality of systems, regardless of whether it is malicious, accidental, or a natural disaster.',
            isCorrect: true,
            explanation: 'Correct! If the accidental outage crosses the duration and impact thresholds (e.g., >10 mins, >10% users), it must be reported as a significant incident. Availability is compromised either way.'
          },
          {
            id: 'o3',
            text: 'Yes, but the reporting timeline is 7 days instead of 24 hours.',
            isCorrect: false,
            explanation: 'Incorrect. The timeline is the same.'
          },
          {
            id: 'o4',
            text: 'Only if the administrator tries to cover it up.',
            isCorrect: false,
            explanation: 'Incorrect. The nature of the event triggers the reporting, not the cover-up.'
          }
        ]
      },
      {
        id: 'q5-9',
        scenario: 'Scenario: A provider of online marketplace services notices an incident has caused a material breach of their contracts with several major vendors, leading to widespread reputational damage.',
        question: 'Is reputational/contractual damage considered under the thresholds?',
        options: [
          {
            id: 'o1',
            text: 'No, only technical unavailability matters.',
            isCorrect: false,
            explanation: 'Incorrect. Non-material damage is considered.'
          },
          {
            id: 'o2',
            text: 'Yes. The Regulation explicitly includes "significant non-material damage", such as severe reputational damage, as a potential threshold for a significant incident.',
            isCorrect: true,
            explanation: 'Correct! Alongside financial loss and unavailability, significant material or non-material damage (including reputational damage) is a valid reporting threshold.'
          },
          {
            id: 'o3',
            text: 'Only if the vendors sue the marketplace.',
            isCorrect: false,
            explanation: 'Incorrect. The damage exists prior to a lawsuit.'
          },
          {
            id: 'o4',
            text: 'No, reputational damage cannot be quantified, so it is excluded.',
            isCorrect: false,
            explanation: 'Incorrect. It is explicitly included in the legal text.'
          }
        ]
      },
      {
        id: 'q5-10',
        scenario: 'Scenario: A cloud provider has a significant incident, but they manage to restore services completely within 23 hours.',
        question: 'Do they still need to submit the 24-hour Early Warning to the CSIRT?',
        options: [
          {
            id: 'o1',
            text: 'No, if the incident is resolved before the deadline, reporting is waived.',
            isCorrect: false,
            explanation: 'Incorrect. Resolution does not erase the fact that a significant incident occurred.'
          },
          {
            id: 'o2',
            text: 'Yes. The occurrence of the significant incident triggers the obligation. Resolving it quickly is excellent, but the early warning (and subsequent reports) must still be filed to ensure oversight and threat sharing.',
            isCorrect: true,
            explanation: 'Correct! You cannot skip reporting just because you fixed it fast. The CSIRT needs the threat intelligence to protect other entities from the same attack vector.'
          },
          {
            id: 'o3',
            text: 'They only need to submit the 1-month Final Report.',
            isCorrect: false,
            explanation: 'Incorrect. The entire reporting chain (24h/72h/1mo) must be followed.'
          },
          {
            id: 'o4',
            text: 'Only if data was exfiltrated.',
            isCorrect: false,
            explanation: 'Incorrect. Unavailability alone is enough if thresholds were met.'
          }
        ]
      }
    ]
  }
];
