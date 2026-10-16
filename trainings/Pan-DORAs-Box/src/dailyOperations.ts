import { GameEvent, Consequence } from "./types";

const eventTemplates = [
  {
    titlePrefix: "Routine Check",
    scenarios: [
      "The internal audit team is requesting a random sample of recent access logs.",
      "A minor compliance check is underway. They need a few hours of your team's time.",
      "Standard monthly review of third-party SLAs is due.",
    ],
    choiceA: "Allocate resources and do it properly",
    choiceB: "Rush through it to save time",
  },
  {
    titlePrefix: "Vendor Communication",
    scenarios: [
      "A key SaaS provider has updated their terms of service with minor data processing changes.",
      "Our main cloud vendor is planning routine maintenance this weekend, might cause brief downtime.",
      "A minor non-critical vulnerability was patched in a third-party library we use.",
    ],
    choiceA: "Review thoroughly and plan mitigation",
    choiceB: "Skim, approve, and ignore",
  },
  {
    titlePrefix: "Staff Request",
    scenarios: [
      "The engineering team is asking for a new productivity tool that hasn't been vetted.",
      "Several analysts are requesting to attend an upcoming security conference.",
      "HR is asking for updated security awareness training materials for new hires.",
    ],
    choiceA: "Approve and fund the request",
    choiceB: "Deny to preserve budget",
  },
  {
    titlePrefix: "Minor Outage",
    scenarios: [
      "The employee portal was down for 15 minutes due to a misconfiguration.",
      "A non-critical internal database experienced brief latency spikes.",
      "The automated reporting tool failed to run its nightly batch job.",
    ],
    choiceA: "Investigate root cause deeply",
    choiceB: "Restart service and move on",
  },
];

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// In-memory store for generated events so they can be referenced by ID during the session
export const generatedDailyEvents: Record<string, GameEvent> = {};

export function generateDailyOperationalEvent(): string {
  const template = eventTemplates[getRandomInt(0, eventTemplates.length - 1)];
  const description =
    template.scenarios[getRandomInt(0, template.scenarios.length - 1)];

  const id = `daily_op_${Date.now()}_${getRandomInt(1000, 9999)}`;

  // Randomize impacts for Choice A (Usually "Good/Thorough" but costs budget/time)
  const consequenceA: Consequence = {
    budgetChange: getRandomInt(-500, -100) * 10,
    moraleChange: getRandomInt(-2, 3),
    complianceChange: getRandomInt(1, 4),
    boardChange: getRandomInt(0, 2),
  };

  // Randomize impacts for Choice B (Usually "Fast/Cheap" but risks compliance/morale)
  const consequenceB: Consequence = {
    budgetChange: getRandomInt(0, 100) * 10,
    moraleChange: getRandomInt(-4, 1),
    complianceChange: getRandomInt(-4, -1),
    boardChange: getRandomInt(-2, 0),
  };

  const event: GameEvent = {
    id,
    title: `Daily Ops: ${template.titlePrefix}`,
    description,
    choices: [
      {
        id: `${id}_choice_a`,
        text: template.choiceA,
        consequence: consequenceA,
        nextEventId: "RETURN_TO_MAIN",
      },
      {
        id: `${id}_choice_b`,
        text: template.choiceB,
        consequence: consequenceB,
        nextEventId: "RETURN_TO_MAIN",
      },
    ],
  };

  generatedDailyEvents[id] = event;
  return id;
}
