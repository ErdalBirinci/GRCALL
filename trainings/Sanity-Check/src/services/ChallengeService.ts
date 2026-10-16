import { GameState, RegionName, TechControlId } from "../context/GameContext";
import { GameEventData, EventOption } from "../data/gameData";

const CHALLENGE_TEMPLATES = [
  {
    type: "Regulatory Change",
    title: "New Privacy Regulations Enacted",
    desc: "Local regulators have introduced strict new data localization laws that will impact how we process customer data.",
    budgetImpact: -25000,
    repImpact: -5,
    compImpact: -15,
  },
  {
    type: "Data Breach",
    title: "Customer Database Exposed",
    desc: "A misconfigured cloud storage bucket has exposed a subset of customer records to the public internet.",
    budgetImpact: -100000,
    repImpact: -20,
    compImpact: -20,
    mitigatedBy: "defender_xdr" as TechControlId,
  },
  {
    type: "Third-Party Risk",
    title: "Vendor Compromise",
    desc: "A key marketing vendor suffered a ransomware attack, potentially exposing our shared data.",
    budgetImpact: -50000,
    repImpact: -10,
    compImpact: -10,
  },
  {
    type: "Subject Access Request Spike",
    title: "Activist SAR Campaign",
    desc: "A privacy activist group has coordinated a massive wave of Data Subject Access Requests (DSARs).",
    budgetImpact: -20000,
    repImpact: -2,
    compImpact: -5,
    mitigatedBy: "purview_dlp" as TechControlId, // As close to DSAR management as we have in tech controls
  },
  {
    type: "Insider Threat",
    title: "Unauthorized Data Export",
    desc: "Anomaly detection flagged a massive download of intellectual property by an exiting employee.",
    budgetImpact: -40000,
    repImpact: -5,
    compImpact: -10,
    mitigatedBy: "purview_dlp" as TechControlId,
  },
  {
    type: "Phishing Attack",
    title: "Spear Phishing Campaign",
    desc: "Executives are being targeted by highly sophisticated phishing emails.",
    budgetImpact: -60000,
    repImpact: -8,
    compImpact: -5,
    mitigatedBy: "entra_id" as TechControlId,
  },
];

export function generateRandomChallenge(state: GameState): GameEventData {
  const regions: RegionName[] = ["US", "EU", "APAC"];

  // Weight regions with lower compliance to have higher chance of incidents
  // Simplistic approach: just pick random, but could be weighted
  const regionScores = regions.map((r) => ({
    name: r,
    score: state.regions[r].complianceScore,
  }));
  regionScores.sort((a, b) => a.score - b.score);

  // 50% chance to target the worst region, 30% second worst, 20% best
  const roll = Math.random();
  let targetRegion = regionScores[0].name;
  if (roll > 0.5 && roll <= 0.8) {
    targetRegion = regionScores[1].name;
  } else if (roll > 0.8) {
    targetRegion = regionScores[2].name;
  }

  const template =
    CHALLENGE_TEMPLATES[Math.floor(Math.random() * CHALLENGE_TEMPLATES.length)];
  const eventId = `evt_rand_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  let options: EventOption[] = [
    {
      id: `${eventId}_ignore`,
      text: "Accept the risk and ignore",
      consequences: {
        reputation: template.repImpact,
        complianceEffects: { [targetRegion]: template.compImpact },
        employeeDiscontent: 5,
      },
    },
    {
      id: `${eventId}_consultants`,
      text: "Hire external consultants to manage the crisis",
      consequences: {
        budget: Math.floor(template.budgetImpact * 1.5),
        reputation: Math.floor(template.repImpact / 2),
        complianceEffects: {
          [targetRegion]: Math.floor(template.compImpact / 2),
        },
      },
    },
    {
      id: `${eventId}_internal`,
      text: "Divert internal manpower to patch the gap",
      consequences: {
        manpower: -400,
        complianceEffects: { [targetRegion]: 0 },
      },
    },
  ];

  return {
    id: eventId,
    title: `${targetRegion}: ${template.title}`,
    description: `A new challenge has emerged in ${targetRegion}. ${template.desc}`,
    options: options,
    mitigatedBy: template.mitigatedBy,
  };
}
