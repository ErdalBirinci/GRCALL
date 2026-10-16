import { Violation, Policy } from './types';

export const POLICIES: Policy[] = [
  { id: 'p-clean-desk', name: 'Clean Desk Policy', description: 'All sensitive information must be secured when unattended.' },
  { id: 'p-access-control', name: 'Access Control Policy', description: 'Access to physical and logical systems must be strictly controlled.' },
  { id: 'p-password', name: 'Password Management Policy', description: 'Passwords must not be written down or shared.' },
  { id: 'p-physical', name: 'Physical Security Policy', description: 'Facilities must be protected from unauthorized physical access and hazards.' },
  { id: 'p-asset', name: 'Asset Management Policy', description: 'All physical and digital assets must be tracked and protected.' },
  { id: 'p-incident', name: 'Incident Management Policy', description: 'Security incidents must be reported and handled promptly.' },
  { id: 'p-data', name: 'Data Classification Policy', description: 'Data must be classified and handled according to its sensitivity.' },
  { id: 'p-remote', name: 'Remote Work Policy', description: 'Remote work environments must adhere to corporate security standards.' },
  { id: 'p-acceptable-use', name: 'Acceptable Use Policy', description: 'Company systems must only be used for approved business purposes.' },
  { id: 'p-vendor', name: 'Vendor Management Policy', description: 'Third-party vendors must comply with organizational security requirements.' }
];

export const VIOLATIONS: Violation[] = [
  {
    id: "v-password",
    name: "Password on Sticky Note",
    description: "A password is written on a sticky note attached to a monitor.",
    isoControl: "ISO 27001 A.9.3.1",
    svgElementId: "violation-password",
    points: 15,
    zone: 'Open Office',
    spawnTime: "08:30",
    despawnTime: "18:00",
    policyId: "p-password",
    severity: "Minor Non-Conformity",
    dialog: {
      npcId: "npc-002",
      name: "Alex",
      role: "Careless Intern (Marketing)",
      violationLinked: "A.9.3.1",
      initialStatement: "I can't remember all these passwords! The IT password rotation policy is way too strict, so I had to write it down.",
      options: [
        { text: "This is a fireable offense. You are written up!", outcomeStatus: "fail" },
        { text: "Yeah, IT is pretty strict. Just try to memorize it next time.", outcomeStatus: "fail" },
        { text: "I understand it's frustrating. Let me show you how to use the company-approved password manager.", outcomeStatus: "success", rootCauseFound: "Lack of awareness/training on password manager tools" }
      ]
    }
  },
  {
    id: "v-tailgating",
    name: "Tailgating at Reception",
    description: "An unauthorized individual tailgating through the reception turnstile.",
    isoControl: "ISO 27001 A.11.1.2 - Physical entry controls",
    svgElementId: "violation-tailgating",
    points: 20,
    zone: 'Reception',
    spawnTime: "08:45",
    despawnTime: "09:15",
    policyId: "p-physical",
    severity: "Major Non-Conformity",
    dialog: {
      npcId: "npc-003",
      name: "Chris",
      role: "Frantic Manager (Sales)",
      violationLinked: "A.11.1.2",
      initialStatement: "I have a massive client meeting in 5 minutes! I can't wait for reception to print a visitor badge, closing this deal is the priority!",
      options: [
        { text: "I don't care about your deal. You broke the physical security policy!", outcomeStatus: "fail" },
        { text: "Oh, well, good luck with the client. Try to get them a badge later.", outcomeStatus: "fail" },
        { text: "I understand the urgency, but bypassing access controls puts the whole company at risk. Let's get them badged properly; it only takes a minute.", outcomeStatus: "success", rootCauseFound: "Security culture lacking; business goals prioritized over security" }
      ]
    }
  },
  {
    id: "v-unlocked-pc",
    name: "Unlocked PC during Lunch",
    description: "An unattended workstation is left unlocked while the user is away.",
    isoControl: "ISO 27001 A.11.2.9 - Clear desk and clear screen policy",
    svgElementId: "violation-unlocked-pc",
    points: 20,
    zone: 'Open Office',
    spawnTime: "12:00",
    despawnTime: "13:00",
    policyId: "p-clean-desk",
    severity: "Minor Non-Conformity",
    dialog: {
      npcId: "npc-004",
      name: "Charlie",
      role: "Accounting",
      violationLinked: "A.11.2.9",
      initialStatement: "I just left my desk for 5 seconds to get coffee!",
      options: [
        { text: "This is a serious violation. Expect a formal warning from HR.", outcomeStatus: "fail" },
        { text: "Alright, just try to remember next time.", outcomeStatus: "fail" },
        { text: "I understand, but do you know how to lock your screen with the Windows+L shortcut?", outcomeStatus: "success", rootCauseFound: "Employee was unaware of the quick-lock shortcut." }
      ]
    }
  },
  {
    id: "v-blocked-exit",
    name: "Blocked Fire Exit",
    description: "Boxes are blocking the emergency fire exit route.",
    isoControl: "ISO 27001 Physical Security / Health & Safety",
    svgElementId: "violation-blocked-exit",
    points: 20,
    zone: 'Executive Suite', 
    spawnTime: "08:30",
    despawnTime: "18:00",
    policyId: "p-physical",
    severity: "Major Non-Conformity"
  },
  {
    id: "v-server-door",
    name: "Open Server Room Door",
    description: "The door to the secure server room is left propped open.",
    isoControl: "ISO 27001 A.11.1.2 - Physical entry controls",
    svgElementId: "violation-server-door",
    points: 25,
    zone: 'Server Room',
    spawnTime: "14:00",
    despawnTime: "15:00",
    policyId: "p-access-control",
    severity: "Major Non-Conformity"
  },
  {
    id: "v-sensitive-papers",
    name: "Architecture Map on Whiteboard",
    description: "A detailed physical architecture map is left drawn on a meeting room whiteboard.",
    isoControl: "ISO 27001 A.11.2.9 - Clear desk and clear screen policy",
    svgElementId: "violation-sensitive-papers",
    points: 10,
    zone: 'Executive Suite',
    spawnTime: "16:00",
    despawnTime: "17:30",
    policyId: "p-clean-desk",
    severity: "Observation",
    dialog: {
      npcId: "npc-001",
      name: "Sam",
      role: "Defensive Developer (IT Dept)",
      violationLinked: "A.11.2.9",
      initialStatement: "Erasing the whiteboard every time slows down our agile development! We need to see the architecture.",
      options: [
        { text: "You broke ISO 27001, you are written up! Erase it immediately.", outcomeStatus: "fail" },
        { text: "Agile is important, just try not to draw anything too secret.", outcomeStatus: "fail" },
        { text: "I understand it helps the team, but leaving network maps exposed is a risk. Have we considered using our secure digital whiteboard tool instead?", outcomeStatus: "success", rootCauseFound: "Lack of secure digital collaboration tools" }
      ]
    }
  }
];
