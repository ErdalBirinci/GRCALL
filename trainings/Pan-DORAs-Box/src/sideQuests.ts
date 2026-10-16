import { GameEvent } from "./types";

export const sideQuests: Record<string, GameEvent> = {
  sq_coffee_machine: {
    id: "sq_coffee_machine",
    title: "Minor Incident: Broken Coffee Machine",
    description:
      "The main coffee machine in the IT department broke down. It seems trivial, but the engineering team is on edge and complaining loudly. Replacing it costs a small amount from the discretionary budget.",
    choices: [
      {
        id: "sq_coffee_buy",
        text: "Buy a new high-end machine",
        consequence: { moraleChange: 5, budgetChange: -2500 },
        nextEventId: "RETURN_TO_MAIN",
      },
      {
        id: "sq_coffee_ignore",
        text: "Tell them to drink water. We have a budget.",
        consequence: { moraleChange: -5 },
        nextEventId: "RETURN_TO_MAIN",
      },
    ],
  },
  sq_phishing_drill: {
    id: "sq_phishing_drill",
    title: "Minor Incident: Phishing Drill Backlash",
    description:
      "A recent unannounced phishing drill caught the CFO. He is furious and demanding the security team be reprimanded for 'wasting executive time'.",
    choices: [
      {
        id: "sq_phish_apologize",
        text: "Apologize and exclude him from future drills",
        consequence: { boardChange: 2, complianceChange: -2, moraleChange: -5 },
        nextEventId: "RETURN_TO_MAIN",
      },
      {
        id: "sq_phish_stand",
        text: "Stand your ground. Security is for everyone.",
        consequence: { boardChange: -5, moraleChange: 5, complianceChange: 2 },
        nextEventId: "RETURN_TO_MAIN",
      },
    ],
  },
  sq_vendor_complaint: {
    id: "sq_vendor_complaint",
    title: "Minor Incident: Vendor Friction",
    description:
      "A legacy software vendor is complaining about the new DORA compliance questionnaires, threatening to terminate their contract if we don't 'lighten up'.",
    choices: [
      {
        id: "sq_vendor_relax",
        text: "Relax the requirements slightly to keep peace",
        consequence: { complianceChange: -5 },
        nextEventId: "RETURN_TO_MAIN",
      },
      {
        id: "sq_vendor_strict",
        text: "Hold the line. DORA is non-negotiable.",
        consequence: {
          boardChange: -2,
          complianceChange: 5,
          budgetChange: -5000,
        },
        nextEventId: "RETURN_TO_MAIN",
      },
    ],
  },
  sq_media_leak: {
    id: "sq_media_leak",
    title: "Minor Incident: Subreddit Rumors",
    description:
      "A minor rumor about FinBank's upcoming security overhaul appeared on a tech subreddit. The PR team wants a statement.",
    choices: [
      {
        id: "sq_media_ignore",
        text: "Ignore it. It's just noise.",
        consequence: { boardChange: -2 },
        nextEventId: "RETURN_TO_MAIN",
      },
      {
        id: "sq_media_pr",
        text: "Fund a PR campaign to control the narrative",
        consequence: { boardChange: 5, budgetChange: -10000 },
        nextEventId: "RETURN_TO_MAIN",
      },
    ],
  },
  sq_unauthorized_software: {
    id: "sq_unauthorized_software",
    title: "Minor Incident: Shadow IT Discovered",
    description:
      "The data science team was found using an unapproved cloud service to process 'non-sensitive' analytics data. Technically a violation.",
    choices: [
      {
        id: "sq_unauthorized_block",
        text: "Block the service immediately",
        consequence: { moraleChange: -5, complianceChange: 3 },
        nextEventId: "RETURN_TO_MAIN",
      },
      {
        id: "sq_unauthorized_ignore",
        text: "Give them a warning but let them finish the sprint",
        consequence: { moraleChange: 2, complianceChange: -5 },
        nextEventId: "RETURN_TO_MAIN",
      },
    ],
  },
  sq_weekend_outage: {
    id: "sq_weekend_outage",
    title: "Minor Incident: Weekend Maintenance",
    description:
      "A critical database requires emergency patching over the weekend, requiring the core engineering team to work overtime.",
    choices: [
      {
        id: "sq_weekend_bonus",
        text: "Pay out emergency bonuses",
        consequence: { budgetChange: -8000, moraleChange: 5 },
        nextEventId: "RETURN_TO_MAIN",
      },
      {
        id: "sq_weekend_force",
        text: "It's part of the job. No extra pay.",
        consequence: { moraleChange: -8 },
        nextEventId: "RETURN_TO_MAIN",
      },
    ],
  },
};

export function getRandomSideQuestId(): string {
  const keys = Object.keys(sideQuests);
  return keys[Math.floor(Math.random() * keys.length)];
}
