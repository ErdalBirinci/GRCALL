import { Scenario } from './types';

export const katakriTrivia = [
  "Katakri stands for 'Kansallinen turvallisuusauditointikriteeristö' (National Security Auditing Criteria).",
  "Katakri is primarily an auditing tool used by Finnish authorities.",
  "The criteria are divided into three main subdivisions: T (Administrative), F (Physical), and I (Information Assurance).",
  "Facility security (F) includes environmental, structural, and electronic security measures.",
  "Katakri requirements are directly derived from national legislation and international obligations.",
  "The first version of the Katakri framework was published in 2009.",
  "Information Assurance (I) focuses on protecting the confidentiality, integrity, and availability of data.",
  "The T-subdivision emphasizes leadership, continuous risk management, and fostering a strong security culture."
];

export const scenarios: Scenario[] = [
  {
    "id": "intro-1",
    "chapter": "Introduction",
    "title": "Welcome to the Audit",
    "briefing": {
      "title": "The Arrival",
      "text": "The morning sun hits the glass facade of the government agency. Inside, Facility Security Officer Alex paces nervously. Today is the day. The Katakri 2020 audit begins.",
      "narration": "Another day, another facility. They say they're secure, but the shadows always tell a different story. Time to see what they're hiding."
    },
    "dialogue": [
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "Welcome! I am Inspector K. Today, we evaluate your organization against Katakri 2020.",
        "emotion": "happy"
      },
      {
        "speaker": "Alex",
        "role": "Facility Security Officer",
        "text": "Nice to meet you! Katakri... that is the national security audit criteria, right?",
        "emotion": "thinking"
      },
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "Correct! It assesses your capability to protect national and international Classified Information. It covers Security Management (T), Physical Security (F), and Information Assurance (I).",
        "emotion": "neutral"
      }
    ],
    "question": "According to the Katakri 2020 introduction, does Katakri itself set mandatory requirements on information security?",
    "options": [
      {
        "id": "opt1",
        "text": "Yes, it introduces new, binding international laws.",
        "isCorrect": false,
        "feedback": "Incorrect. Katakri does not invent new mandatory laws.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "No, it is a compilation of existing national legislation and international obligations binding for Finland.",
        "isCorrect": true,
        "feedback": "Spot on! Katakri is a compilation of existing requirements, not a new piece of legislation itself.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "Yes, but only for EU Classified Information, not national.",
        "isCorrect": false,
        "feedback": "Incorrect. It covers both, but does not set new mandatory requirements on its own."
      }
    ],
    "insight": "Katakri is a compilation of existing requirements, not a new piece of legislation itself."
  },
  {
    "id": "t-01",
    "chapter": "Subdivision T: Security Management",
    "title": "The Foundation of Security",
    "briefing": {
      "title": "The Boardroom",
      "text": "Inspector K reviews the organizational charts. A security policy is only as strong as the leaders who enforce it. It is time to test the top brass."
    },
    "dialogue": [
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "We have a great IT team handling all security matters. The board of directors rarely gets involved.",
        "emotion": "neutral"
      },
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "Hold on. Katakri requirement T-01 states that the top management has a specific role.",
        "emotion": "alert"
      },
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "Security management must be an integral part of the organization's management, not just an IT task.",
        "emotion": "thinking"
      }
    ],
    "question": "Who is ultimately responsible for approving the security principles and ensuring they guide the information security functions?",
    "options": [
      {
        "id": "opt1",
        "text": "The Chief Information Security Officer (CISO) alone.",
        "isCorrect": false,
        "feedback": "Incorrect. The top management must be involved.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "The top management / senior management of the organization.",
        "isCorrect": true,
        "feedback": "Correct! T-01 requires top management to approve security principles and ensure sufficient monitoring.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "The competent security authority (e.g., Traficom).",
        "isCorrect": false,
        "feedback": "Incorrect. The authority audits, but the organization's management is responsible."
      }
    ],
    "insight": "T-01 requires top management to approve security principles and ensure sufficient monitoring."
  },
  {
    "id": "t-03",
    "chapter": "Subdivision T: Security Management",
    "title": "Managing Risks",
    "briefing": {
      "title": "The Assessment",
      "text": "In the war room, diagrams of threat models cover the walls. Alex looks at the budget, hoping they bought enough security. Inspector K knows better."
    },
    "dialogue": [
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "We implemented every security control we could afford! We are 100% secure.",
        "emotion": "happy"
      },
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "Perfection is an illusion. Katakri requirement T-03 emphasizes systematic risk management.",
        "emotion": "neutral"
      },
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "You must assess the essential risks for Classified Information and scale your measures accordingly.",
        "emotion": "thinking"
      }
    ],
    "question": "How should information security measures be determined according to Katakri?",
    "options": [
      {
        "id": "opt1",
        "text": "By implementing all possible controls regardless of cost.",
        "isCorrect": false,
        "feedback": "Incorrect. Security must be cost-effective and proportionate.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "Based on a systematic risk assessment, scaling measures according to the classification level, quantity, and format of information.",
        "isCorrect": true,
        "feedback": "Correct! Risk assessment is the core of choosing and scaling security measures.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "By copying the security manual of the Ministry of Defence exactly.",
        "isCorrect": false,
        "feedback": "Incorrect. Measures must be tailored to the organization's specific risks."
      }
    ],
    "hint": "Think about proportionality. Throwing unlimited money at security is rarely the answer; measures must match the specific threat landscape.",
    "insight": "Risk assessment is the core of choosing and scaling security measures."
  },
  {
    "id": "t-07",
    "chapter": "Subdivision T: Security Management",
    "title": "When Things Go Wrong",
    "briefing": {
      "title": "The Incident",
      "text": "Red lights flash in the SOC! An EU CONFIDENTIAL document has been sent to the wrong department. Panic sets in, but protocol must be followed."
    },
    "dialogue": [
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "Yesterday, an employee accidentally emailed an EU CONFIDENTIAL document to the wrong internal department.",
        "emotion": "neutral"
      },
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "That is a security event. Classified Information was put in danger. What did you do next?",
        "emotion": "alert"
      }
    ],
    "question": "According to T-07, what MUST happen immediately when a detected or possible security event puts international Classified Information in danger?",
    "options": [
      {
        "id": "opt1",
        "text": "It must be reported immediately to the competent security authority.",
        "isCorrect": true,
        "feedback": "Excellent! T-07 explicitly requires immediate reporting to the competent authority when international CI is endangered.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "The employee must be fired immediately before notifying anyone.",
        "isCorrect": false,
        "feedback": "Incorrect. Investigation and reporting come first.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "It should be logged and reviewed during the next annual audit.",
        "isCorrect": false,
        "feedback": "Incorrect. It requires immediate action and reporting."
      }
    ],
    "hint": "International incidents escalate quickly. Internal logs aren't enough when external agreements are at risk.",
    "insight": "T-07 explicitly requires immediate reporting to the competent authority when international CI is endangered."
  },
  {
    "id": "t-10",
    "chapter": "Subdivision T: Security Management",
    "title": "Trust but Verify",
    "briefing": {
      "title": "The New Recruit",
      "text": "A fresh-faced developer is ready to dive into the NATO SECRET codebase. But eagerness cannot bypass the rigorous vetting process."
    },
    "dialogue": [
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "We hired a new lead developer. They will handle NATO SECRET information starting tomorrow.",
        "emotion": "happy"
      },
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "Have you verified their trustworthiness? T-10 covers Personnel Security Clearances (PSC).",
        "emotion": "thinking"
      }
    ],
    "question": "When international information security requirements demand it, what must happen BEFORE a person is given access to CONFIDENTIAL or higher level information?",
    "options": [
      {
        "id": "opt1",
        "text": "They must sign a Non-Disclosure Agreement (NDA).",
        "isCorrect": false,
        "feedback": "An NDA is required (T-11), but not sufficient on its own for CONFIDENTIAL or higher.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "They must pass a basic technical interview.",
        "isCorrect": false,
        "feedback": "Incorrect. Technical skills do not prove trustworthiness.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "The person must be issued a Personnel Security Clearance (PSC) for the respective level.",
        "isCorrect": true,
        "feedback": "Correct! A PSC is mandatory for international CONFIDENTIAL or higher."
      }
    ],
    "insight": "A PSC is mandatory for international CONFIDENTIAL or higher."
  },
  {
    "id": "f-01",
    "chapter": "Subdivision F: Physical Security",
    "title": "Defence-in-Depth",
    "briefing": {
      "title": "The Perimeter",
      "text": "They stand outside the server room. Alex points to the heavy lock, proud. Inspector K shakes his head—one lock is never enough."
    },
    "dialogue": [
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "We keep our servers in a locked room. That is enough physical security, right?",
        "emotion": "neutral"
      },
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "Not quite. F-03 dictates the principle of \"defence-in-depth\". You need a combination of measures.",
        "emotion": "alert"
      }
    ],
    "question": "What does the principle of \"defence-in-depth\" mean in the context of Katakri Physical Security?",
    "options": [
      {
        "id": "opt1",
        "text": "Implementing a single, impenetrable wall around the facility.",
        "isCorrect": false,
        "feedback": "Incorrect. Defence-in-depth relies on multiple layers.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "Implementing a number of security measures which complement each other (e.g., structural barriers, access control, intrusion detection).",
        "isCorrect": true,
        "feedback": "Correct! It is about nested zones and complementary security layers.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "Hiring deep-sea divers to protect underwater cables.",
        "isCorrect": false,
        "feedback": "Funny, but incorrect."
      }
    ],
    "insight": "It is about nested zones and complementary security layers."
  },
  {
    "id": "f-04",
    "chapter": "Subdivision F: Physical Security",
    "title": "Handling Information",
    "briefing": {
      "title": "The Open Office",
      "text": "Typewriters clack and phones ring in the Administrative Area. Alex wonders if it is safe to read a RESTRICTED memo here."
    },
    "dialogue": [
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "Can our staff read national RESTRICTED (Level IV) documents in the open-plan Administrative Area?",
        "emotion": "thinking"
      },
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "Let's check F-04 and the storage/handling tables.",
        "emotion": "neutral"
      }
    ],
    "question": "Is it allowed to handle national classification level IV (RESTRICTED) information in an Administrative Area?",
    "options": [
      {
        "id": "opt1",
        "text": "Yes, provided that access to the information by unauthorised persons has been prevented.",
        "isCorrect": true,
        "feedback": "Correct! You can handle it in an Administrative Area if unauthorised access is prevented.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "No, it must always be handled in a Secured Area.",
        "isCorrect": false,
        "feedback": "Incorrect. Level IV can be handled in an Administrative Area with proper precautions.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "Yes, and there are no restrictions at all.",
        "isCorrect": false,
        "feedback": "Incorrect. Unauthorised access must still be prevented."
      }
    ],
    "insight": "You can handle it in an Administrative Area if unauthorised access is prevented."
  },
  {
    "id": "f-05",
    "chapter": "Subdivision F: Physical Security",
    "title": "The Administrative Area",
    "briefing": {
      "title": "The Guest",
      "text": "A visitor with a VIP badge wanders toward the Administrative Area. Security is a shared responsibility, and escorts are non-negotiable."
    },
    "dialogue": [
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "Let us look at your Administrative Area. F-05 requires a visibly defined boundary.",
        "emotion": "neutral"
      },
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "Yes, we have walls and doors. Do visitors need to be escorted here?",
        "emotion": "thinking"
      }
    ],
    "question": "According to F-05.3, how must visitors be handled in an Administrative Area?",
    "options": [
      {
        "id": "opt1",
        "text": "They can roam freely once they sign the guestbook.",
        "isCorrect": false,
        "feedback": "Incorrect. Visitors cannot roam freely.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "They must be escorted at all times or be subject to equivalent controls.",
        "isCorrect": true,
        "feedback": "Correct! Visitors must be escorted or tightly controlled.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "Visitors are strictly forbidden in Administrative Areas.",
        "isCorrect": false,
        "feedback": "Incorrect. Visitors are allowed but must be managed."
      }
    ],
    "insight": "Visitors must be escorted or tightly controlled."
  },
  {
    "id": "f-06",
    "chapter": "Subdivision F: Physical Security",
    "title": "The Secured Area",
    "briefing": {
      "title": "The Vault",
      "text": "Deep inside the facility lies the Secured Area. But what happens if the room itself is the only safe place?"
    },
    "dialogue": [
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "Now we are entering the Secured Area (F-06). The rules are stricter here.",
        "emotion": "alert"
      },
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "We have an electronic access control system on the door.",
        "emotion": "happy"
      }
    ],
    "question": "If the Secured Area does NOT have an appropriate container (safe) for storing the information, what is required of the area's boundary (walls, doors, windows)?",
    "options": [
      {
        "id": "opt1",
        "text": "They must be painted a specific color.",
        "isCorrect": false,
        "feedback": "Incorrect.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "They must provide the required level of security for the storage itself (e.g., act as a vault).",
        "isCorrect": true,
        "feedback": "Correct! If there is no safe inside, the room itself must act as the secure container.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "They must be made entirely of glass for transparency.",
        "isCorrect": false,
        "feedback": "Incorrect. That would be a terrible security measure."
      }
    ],
    "hint": "If you do not have a safe box inside the room, then the room itself must become the safe box.",
    "insight": "If there is no safe inside, the room itself must act as the secure container."
  },
  {
    "id": "f-07",
    "chapter": "Subdivision F: Physical Security",
    "title": "Technically Secured Area",
    "briefing": {
      "title": "The Briefing Room",
      "text": "A high-stakes meeting about EU SECRET operations is about to begin. Every electronic pulse in the room is a potential liability."
    },
    "dialogue": [
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "We host meetings where EU SECRET information is discussed verbally.",
        "emotion": "thinking"
      },
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "Then you need a Technically Secured Area (F-07). It protects against audio eavesdropping.",
        "emotion": "alert"
      }
    ],
    "question": "What MUST be done with communication devices (like smartphones) before they can be used in a meeting handling EU SECRET information?",
    "options": [
      {
        "id": "opt1",
        "text": "They must be turned on silent mode.",
        "isCorrect": false,
        "feedback": "Incorrect. Silent mode doesn't stop eavesdropping.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "They must be inspected to ensure they cannot transfer information outside the perimeter, or simply forbidden.",
        "isCorrect": true,
        "feedback": "Correct! Devices must be strictly inspected or banned to prevent TEMPEST/audio leaks.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "They must be connected to the guest Wi-Fi.",
        "isCorrect": false,
        "feedback": "Incorrect. That increases the risk."
      }
    ],
    "insight": "Devices must be strictly inspected or banned to prevent TEMPEST/audio leaks."
  },
  {
    "id": "f-08",
    "chapter": "Subdivision F: Physical Security",
    "title": "Disposal of Information",
    "briefing": {
      "title": "The Shredder",
      "text": "Stacks of old national SECRET documents wait to be destroyed. Alex powers up the industrial shredder, but paperwork is required before destruction."
    },
    "dialogue": [
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "We have old paper documents classified as national SECRET (Level II). We are going to shred them.",
        "emotion": "neutral"
      },
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "Check requirement F-08.4. Destruction of level II information requires specific procedures.",
        "emotion": "thinking"
      }
    ],
    "question": "When disposing of national classification level II (SECRET) paper documents, which of the following is required?",
    "options": [
      {
        "id": "opt1",
        "text": "It can be thrown in the regular recycling bin if torn in half.",
        "isCorrect": false,
        "feedback": "Incorrect. Secure destruction is mandatory.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "A destruction certificate must be signed and saved in the registry for at least five years.",
        "isCorrect": true,
        "feedback": "Correct! A formal destruction certificate is required for CONFIDENTIAL and SECRET.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "It must be sent back to the President of Finland.",
        "isCorrect": false,
        "feedback": "Incorrect."
      }
    ],
    "insight": "A formal destruction certificate is required for CONFIDENTIAL and SECRET."
  },
  {
    "id": "i-01",
    "chapter": "Subdivision I: Information Assurance",
    "title": "Network Architecture",
    "briefing": {
      "title": "The Gateway",
      "text": "Cables snake across the floor as Alex shows off the RESTRICTED network's direct internet link. Inspector K's eyes narrow."
    },
    "dialogue": [
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "Let's talk about IT. Subdivision I. How is your RESTRICTED network connected to the Internet?",
        "emotion": "neutral"
      },
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "It is connected directly. We just trust our employees.",
        "emotion": "happy"
      }
    ],
    "question": "According to I-01, what is the MINIMUM requirement for connecting a RESTRICTED (Level IV) information processing environment to another network?",
    "options": [
      {
        "id": "opt1",
        "text": "A firewall must be used.",
        "isCorrect": true,
        "feedback": "Correct! A firewall is the minimum requirement for connecting a Level IV environment to other networks.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "An air-gap (no physical connection at all).",
        "isCorrect": false,
        "feedback": "An air-gap is required for higher classifications, but a firewall is the minimum for Level IV.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "A basic antivirus installed on the computers.",
        "isCorrect": false,
        "feedback": "Incorrect. Network-level separation is required."
      }
    ],
    "insight": "A firewall is the minimum requirement for connecting a Level IV environment to other networks."
  },
  {
    "id": "i-02",
    "chapter": "Subdivision I: Information Assurance",
    "title": "Least Privilege in Networks",
    "briefing": {
      "title": "The Traffic Controller",
      "text": "Data flows like a river through the agency's servers. Alex believes in open communication, but Katakri demands strict traffic control."
    },
    "dialogue": [
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "I-02 requires segmenting the network and applying filtering rules.",
        "emotion": "thinking"
      },
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "We allow all internal traffic to flow freely between workstations and servers to make things fast.",
        "emotion": "neutral"
      }
    ],
    "question": "What principle should filtering rules follow according to Katakri I-02?",
    "options": [
      {
        "id": "opt1",
        "text": "Default-allow (allow everything unless explicitly blocked).",
        "isCorrect": false,
        "feedback": "Incorrect. This violates the principle of least privilege.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "Default-deny (block everything, only allow pre-approved traffic).",
        "isCorrect": true,
        "feedback": "Correct! The filtering should be based on the least privilege principle, allowing only approved traffic (default-deny).",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "Bandwidth-based (allow only fast traffic).",
        "isCorrect": false,
        "feedback": "Incorrect."
      }
    ],
    "insight": "The filtering should be based on the least privilege principle, allowing only approved traffic (default-deny)."
  },
  {
    "id": "i-04",
    "chapter": "Subdivision I: Information Assurance",
    "title": "Management Connections",
    "briefing": {
      "title": "The Shadow Admin",
      "text": "An IT admin logs into the firewall from a local coffee shop. Convenience is the enemy of security, especially for management connections."
    },
    "dialogue": [
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "How do your IT admins manage the firewalls protecting the CONFIDENTIAL network?",
        "emotion": "alert"
      },
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "They remote in from their home laptops over the public internet without encryption.",
        "emotion": "happy"
      }
    ],
    "question": "If management traffic routes through a lower classification environment, what MUST happen according to I-04?",
    "options": [
      {
        "id": "opt1",
        "text": "The traffic must be encrypted using a crypto solution approved by the competent authority.",
        "isCorrect": true,
        "feedback": "Correct! Management connections are highly sensitive and must be strongly encrypted.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "The admins must type very fast so hackers cannot catch the packets.",
        "isCorrect": false,
        "feedback": "Hilarious, but incorrect.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "Management traffic is completely forbidden under all circumstances.",
        "isCorrect": false,
        "feedback": "Incorrect. It is allowed but heavily regulated."
      }
    ],
    "insight": "Management connections are highly sensitive and must be strongly encrypted."
  },
  {
    "id": "i-05",
    "chapter": "Subdivision I: Information Assurance",
    "title": "Wireless Danger",
    "briefing": {
      "title": "The Invisible Waves",
      "text": "Wi-Fi signals bounce off the walls of the Secured Area. To a hacker, those signals are an open door."
    },
    "dialogue": [
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "We use Wi-Fi in the Secured Area. It is convenient!",
        "emotion": "happy"
      },
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "I-05 considers the use of radio frequency interfaces (WLAN, Bluetooth) as an EXIT from a physically protected area.",
        "emotion": "alert"
      }
    ],
    "question": "Because wireless transmission is considered leaving the physically protected area, how must it be protected?",
    "options": [
      {
        "id": "opt1",
        "text": "By hiding the SSID.",
        "isCorrect": false,
        "feedback": "Incorrect. Hiding the SSID provides negligible security.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "It must be encrypted using a crypto solution approved by the competent authority to the respective classification level.",
        "isCorrect": true,
        "feedback": "Correct! Wireless traffic must be treated like public network traffic and encrypted properly.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "By closing the blinds in the room.",
        "isCorrect": false,
        "feedback": "Incorrect. Radio waves go through blinds."
      }
    ],
    "insight": "Wireless traffic must be treated like public network traffic and encrypted properly."
  },
  {
    "id": "i-08",
    "chapter": "Subdivision I: Information Assurance",
    "title": "Systems Hardening",
    "briefing": {
      "title": "The Default Trap",
      "text": "Rows of brand-new servers hum quietly, still running default configurations. A ticking time bomb of vulnerabilities."
    },
    "dialogue": [
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "I see your servers have a lot of pre-installed software and default passwords.",
        "emotion": "angry"
      },
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "We just left them out-of-the-box. It works fine!",
        "emotion": "neutral"
      }
    ],
    "question": "According to I-08 (Systems Hardening), what should be done with default passwords and unnecessary services?",
    "options": [
      {
        "id": "opt1",
        "text": "They should be documented in a text file on the desktop.",
        "isCorrect": false,
        "feedback": "Incorrect. That is a huge security risk.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "Default passwords must be changed, and unnecessary services/applications must be removed.",
        "isCorrect": true,
        "feedback": "Correct! Hardening requires minimizing the attack surface by removing anything unnecessary.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "They should be kept as-is for vendor support purposes.",
        "isCorrect": false,
        "feedback": "Incorrect."
      }
    ],
    "insight": "Hardening requires minimizing the attack surface by removing anything unnecessary."
  },
  {
    "id": "i-10",
    "chapter": "Subdivision I: Information Assurance",
    "title": "Traceability (Logging)",
    "briefing": {
      "title": "The Paper Trail",
      "text": "A breach is suspected, but the server logs were deleted to save space. Without traces, the truth is lost in the digital wind."
    },
    "dialogue": [
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "If a breach happens, we just guess who did it.",
        "emotion": "happy"
      },
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "No! I-10 requires reliable methods for tracing security events.",
        "emotion": "alert"
      }
    ],
    "question": "How long should essential processing logs be kept according to Katakri implementation examples (for Level IV)?",
    "options": [
      {
        "id": "opt1",
        "text": "At least six months, unless laws specify a longer period.",
        "isCorrect": true,
        "feedback": "Correct! Six months is the recommended minimum for Level IV logs.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "Exactly 24 hours.",
        "isCorrect": false,
        "feedback": "Incorrect. That is too short to investigate historical breaches.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "Forever, on the local hard drive.",
        "isCorrect": false,
        "feedback": "Incorrect. Logs should be backed up, and keeping them forever is impractical without limits."
      }
    ],
    "insight": "Six months is the recommended minimum for Level IV logs."
  },
  {
    "id": "i-12",
    "chapter": "Subdivision I: Information Assurance",
    "title": "Crypto Approvals",
    "briefing": {
      "title": "The Black Box",
      "text": "Alex proudly presents a custom-built encryption script. Inspector K sighs. In the world of Classified Information, homemade crypto is forbidden."
    },
    "dialogue": [
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "We encrypt our CONFIDENTIAL data with a script our intern wrote over the weekend. It is super secret!",
        "emotion": "happy"
      },
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "Katakri I-12 strictly forbids \"homebrew\" crypto for Classified Information.",
        "emotion": "angry"
      }
    ],
    "question": "Who must approve the crypto solutions used to protect Classified Information?",
    "options": [
      {
        "id": "opt1",
        "text": "The Chief Technology Officer (CTO).",
        "isCorrect": false,
        "feedback": "Incorrect. The CTO is an internal role, not a national authority.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "The competent authority (e.g., National Cyber Security Centre - NCSC-FI).",
        "isCorrect": true,
        "feedback": "Correct! Crypto products must be approved by the competent national authority.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "Any open-source community.",
        "isCorrect": false,
        "feedback": "Incorrect."
      }
    ],
    "insight": "Crypto products must be approved by the competent national authority."
  },
  {
    "id": "i-14",
    "chapter": "Subdivision I: Information Assurance",
    "title": "TEMPEST Emanations",
    "briefing": {
      "title": "The Silent Spy",
      "text": "A van parked outside the building aims a directional antenna at the windows. Electromagnetic emanations tell secrets to those who listen."
    },
    "dialogue": [
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "Did you know that electronic devices emit electromagnetic signals that can be intercepted?",
        "emotion": "thinking"
      },
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "Like reading a monitor through a wall? Yes, we handle SECRET information.",
        "emotion": "alert"
      }
    ],
    "question": "According to I-14, which classification levels require mitigation against electromagnetic emanations (TEMPEST)?",
    "options": [
      {
        "id": "opt1",
        "text": "Level IV (RESTRICTED) only.",
        "isCorrect": false,
        "feedback": "Incorrect. There are no defined TEMPEST requirements for Level IV.",
        "approach": "diplomatic"
      },
      {
        "id": "opt2",
        "text": "Levels III (CONFIDENTIAL) and II (SECRET).",
        "isCorrect": true,
        "feedback": "Correct! The risks of electronic intelligence must be mitigated for these higher levels.",
        "approach": "aggressive"
      },
      {
        "id": "opt3",
        "text": "TEMPEST is a myth; no mitigation is required.",
        "isCorrect": false,
        "feedback": "Incorrect. It is a very real threat."
      }
    ],
    "hint": "TEMPEST attacks require highly sophisticated equipment, typically associated with state-level actors targeting higher classification levels.",
    "insight": "The risks of electronic intelligence must be mitigated for these higher levels."
  },
  {
    "id": "i-21",
    "chapter": "Subdivision I: Information Assurance",
    "title": "End of the Line",
    "briefing": {
      "title": "The Scrap Heap",
      "text": "An old hard drive full of SECRET data sits on a desk, ready to be sold for scrap. The final test of information lifecycle management."
    },
    "dialogue": [
      {
        "speaker": "Alex",
        "role": "FSO",
        "text": "We have an old hard drive containing SECRET data. We are just going to format it and sell it online.",
        "emotion": "happy"
      },
      {
        "speaker": "Inspector K",
        "role": "Lead Auditor",
        "text": "Absolutely not! I-21 covers the disposal of electronic format information.",
        "emotion": "angry"
      }
    ],
    "question": "What is a reliable method mentioned in Katakri for destroying a hard drive containing Classified Information if it cannot be securely overwritten?",
    "options": [
      {
        "id": "opt1",
        "text": "Dragging the files to the \"Recycle Bin\".",
        "isCorrect": false,
        "feedback": "Incorrect. Data can easily be recovered from the recycle bin."
      },
      {
        "id": "opt2",
        "text": "Melting or physically destroying the media so reconstruction is impossible.",
        "isCorrect": true,
        "feedback": "Correct! Physical destruction (like melting or shredding to specific particle sizes) is required."
      },
      {
        "id": "opt3",
        "text": "Putting it in a microwave for 10 seconds.",
        "isCorrect": false,
        "feedback": "While destructive, it is not an approved, reliable method."
      }
    ],
    "insight": "Physical destruction (like melting or shredding to specific particle sizes) is required."
  }
];
