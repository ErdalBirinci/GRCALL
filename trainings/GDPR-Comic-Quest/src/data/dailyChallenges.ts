export interface DailyChallenge {
  id: string;
  scenario: string;
  options: {
    text: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export const dailyChallenges: DailyChallenge[] = [
  {
    id: "dc1",
    scenario: "You find a USB drive in the parking lot labeled 'Customer Payroll 2023'. What do you do?",
    options: [
      { text: "Plug it into your laptop to see who it belongs to.", isCorrect: false, feedback: "Never plug in unknown USBs! This is a huge security risk (malware/ransomware)." },
      { text: "Hand it in to the IT or Security department immediately.", isCorrect: true, feedback: "Correct! IT will safely inspect or destroy it in an isolated environment." },
      { text: "Throw it in the regular trash bin.", isCorrect: false, feedback: "If it contains sensitive data, it needs proper secure destruction." }
    ]
  },
  {
    id: "dc2",
    scenario: "A customer emails asking to see 'all the data you have on me' (Subject Access Request). How do you respond?",
    options: [
      { text: "Ignore it; they need to use the official web portal.", isCorrect: false, feedback: "Under GDPR, SARs can be made via any channel, including email or social media." },
      { text: "Send them an excel file with their data immediately.", isCorrect: false, feedback: "You must verify their identity first before sending personal data!" },
      { text: "Forward to the Privacy/DPO team and begin identity verification.", isCorrect: true, feedback: "Spot on! Always verify identity and involve the correct team." }
    ]
  },
  {
    id: "dc3",
    scenario: "You are setting up a new marketing email campaign to past customers. Do you need a new consent?",
    options: [
      { text: "Yes, you always need fresh consent for any new email.", isCorrect: false, feedback: "Not necessarily. If marketing similar products, 'legitimate interest' (soft opt-in) might apply." },
      { text: "Check if 'soft opt-in' applies or if they previously opted out.", isCorrect: true, feedback: "Correct! Always check the lawful basis and suppression lists before emailing." },
      { text: "No, they bought from us once so we own their email forever.", isCorrect: false, feedback: "You never 'own' their email. You still need a valid lawful basis to process it." }
    ]
  },
  {
    id: "dc4",
    scenario: "You accidentally sent an email containing a spreadsheet of 500 customers' names and addresses to the wrong recipient.",
    options: [
      { text: "Recall the email and hope they didn't see it.", isCorrect: false, feedback: "Recalling rarely works externally. This is a personal data breach." },
      { text: "Report it immediately to the DPO or privacy team as a data breach.", isCorrect: true, feedback: "Correct. Internal reporting within 72 hours is mandatory for risk assessment." },
      { text: "Ask the recipient to delete it and keep quiet.", isCorrect: false, feedback: "Covering it up violates GDPR breach notification requirements and increases fines." }
    ]
  },
  {
    id: "dc5",
    scenario: "Your team wants to use a new free online tool to translate some customer feedback forms. Is this okay?",
    options: [
      { text: "Yes, it's free and saves the company money.", isCorrect: false, feedback: "Free tools often use your data to train their models. You just leaked customer data!" },
      { text: "Only if you remove all names and identifying details first.", isCorrect: false, feedback: "Even pseudonymised data can still be personal data. It's too risky." },
      { text: "No, use approved company tools or submit the tool for a security review.", isCorrect: true, feedback: "Always use approved processors where a Data Processing Agreement (DPA) is in place." }
    ]
  }
];
