import { Dataset, GameState, Difficulty, DailyObjective, ExpertInsight } from '../types';

export const INITIAL_BUDGET = 250000;
export const MAX_SPRINTS = 10;

export function generateObjective(): DailyObjective {
  const objectives: DailyObjective[] = [
     { id: 'obj_1', type: 'NO_SYNTHETIC', description: 'Do not use Synthetic Data this sprint.', rewardType: 'BUDGET', rewardAmount: 15000 },
     { id: 'obj_2', type: 'NO_SYNTHETIC', description: 'Rely on real data: No Synthetic Data.', rewardType: 'TRUST', rewardAmount: 5 },
     { id: 'obj_3', type: 'HIGH_PRIVACY', description: 'Achieve a Privacy Score of 90 or higher.', rewardType: 'BUDGET', rewardAmount: 10000 },
     { id: 'obj_4', type: 'HIGH_FAIRNESS', description: 'Achieve a Fairness Score of 90 or higher.', rewardType: 'TRUST', rewardAmount: 8 },
  ];
  return objectives[Math.floor(Math.random() * objectives.length)];
}

export const datasets: Dataset[] = [
  {
    id: 1,
    name: "CV Screening AI",
    description: "Train an AI to screen candidate resumes for entry-level tech roles.",
    totalRows: 50000,
    piiRiskLevel: "Low",
    baseCostToProcess: 10000,
    demographics: {
      gender: { Male: 65, Female: 30, NonBinary: 5 },
      age: { '18-25': 40, '26-35': 45, '36-50': 10, '50+': 5 },
      ethnicity: { White: 50, Asian: 30, Hispanic: 10, Black: 10 },
      income: { Low: 40, Medium: 50, High: 10 }
    }
  },
  {
    id: 2,
    name: "Customer Service Chatbot",
    description: "Transcripts of support calls to automate basic customer inquiries.",
    totalRows: 150000,
    piiRiskLevel: "Medium",
    baseCostToProcess: 15000,
    demographics: {
      gender: { Male: 48, Female: 50, NonBinary: 2 },
      age: { '18-25': 20, '26-35': 30, '36-50': 30, '50+': 20 },
      ethnicity: { White: 60, Asian: 15, Hispanic: 15, Black: 10 },
      income: { Low: 30, Medium: 40, High: 30 }
    }
  },
  {
    id: 3,
    name: "Targeted Ad Engine",
    description: "Browsing and purchasing histories to predict consumer behavior.",
    totalRows: 500000,
    piiRiskLevel: "Medium",
    baseCostToProcess: 20000,
    demographics: {
      gender: { Male: 55, Female: 43, NonBinary: 2 },
      age: { '18-25': 35, '26-35': 40, '36-50': 20, '50+': 5 },
      ethnicity: { White: 55, Asian: 20, Hispanic: 15, Black: 10 },
      income: { Low: 20, Medium: 50, High: 30 }
    }
  },
  {
    id: 4,
    name: "Healthcare Triage AI",
    description: "Patient symptom logs and outcomes to prioritize emergency room visits.",
    totalRows: 80000,
    piiRiskLevel: "High",
    baseCostToProcess: 25000,
    demographics: {
      gender: { Male: 50, Female: 49, NonBinary: 1 },
      age: { '18-25': 15, '26-35': 20, '36-50': 25, '50+': 40 },
      ethnicity: { White: 65, Asian: 10, Hispanic: 10, Black: 15 },
      income: { Low: 45, Medium: 35, High: 20 }
    }
  },
  {
    id: 5,
    name: "Mortgage Approval AI",
    description: "Financial records and credit histories to automate loan decisions.",
    totalRows: 120000,
    piiRiskLevel: "High",
    baseCostToProcess: 30000,
    demographics: {
      gender: { Male: 70, Female: 28, NonBinary: 2 },
      age: { '18-25': 5, '26-35': 40, '36-50': 45, '50+': 10 },
      ethnicity: { White: 75, Asian: 15, Hispanic: 5, Black: 5 },
      income: { Low: 10, Medium: 40, High: 50 }
    }
  },
  {
    id: 6,
    name: "Employee Productivity Tracker",
    description: "Keylogs, screen times, and communication metrics of remote workers.",
    totalRows: 250000,
    piiRiskLevel: "High",
    baseCostToProcess: 35000,
    demographics: {
      gender: { Male: 60, Female: 38, NonBinary: 2 },
      age: { '18-25': 25, '26-35': 45, '36-50': 25, '50+': 5 },
      ethnicity: { White: 60, Asian: 25, Hispanic: 10, Black: 5 },
      income: { Low: 20, Medium: 60, High: 20 }
    }
  },
  {
    id: 7,
    name: "Facial Recognition for Retail",
    description: "CCTV footage and loyalty program data to track in-store shopper habits.",
    totalRows: 1000000,
    piiRiskLevel: "Critical",
    baseCostToProcess: 40000,
    demographics: {
      gender: { Male: 45, Female: 53, NonBinary: 2 },
      age: { '18-25': 30, '26-35': 35, '36-50': 25, '50+': 10 },
      ethnicity: { White: 40, Asian: 10, Hispanic: 30, Black: 20 },
      income: { Low: 35, Medium: 45, High: 20 }
    }
  },
  {
    id: 8,
    name: "Autonomous Vehicle Pedestrian Detection",
    description: "Dashcam video identifying pedestrians in urban environments.",
    totalRows: 3000000,
    piiRiskLevel: "Critical",
    baseCostToProcess: 45000,
    demographics: {
      gender: { Male: 50, Female: 50, NonBinary: 0 },
      age: { '18-25': 25, '26-35': 35, '36-50': 30, '50+': 10 },
      ethnicity: { White: 50, Asian: 15, Hispanic: 20, Black: 15 },
      income: { Low: 33, Medium: 33, High: 34 }
    }
  },
  {
    id: 9,
    name: "Social Credit / Background Check AI",
    description: "Social media scrapes, public records, and associated network mapping.",
    totalRows: 400000,
    piiRiskLevel: "Critical",
    baseCostToProcess: 50000,
    demographics: {
      gender: { Male: 55, Female: 43, NonBinary: 2 },
      age: { '18-25': 40, '26-35': 35, '36-50': 15, '50+': 10 },
      ethnicity: { White: 65, Asian: 10, Hispanic: 15, Black: 10 },
      income: { Low: 40, Medium: 45, High: 15 }
    }
  },
  {
    id: 10,
    name: "Predictive Policing AI",
    description: "Historical arrest records and demographic area profiling for deployment.",
    totalRows: 750000,
    piiRiskLevel: "Critical",
    baseCostToProcess: 60000,
    demographics: {
      gender: { Male: 85, Female: 14, NonBinary: 1 },
      age: { '18-25': 45, '26-35': 35, '36-50': 15, '50+': 5 },
      ethnicity: { White: 30, Asian: 5, Hispanic: 30, Black: 35 },
      income: { Low: 70, Medium: 25, High: 5 }
    }
  }
];

export function initGame(difficulty: Difficulty = 'MEDIUM'): GameState {
  let initialBudget = 250000;
  if (difficulty === 'EASY') initialBudget = 350000;
  if (difficulty === 'HARD') initialBudget = 150000;

  return {
    difficulty,
    currentSprint: 1,
    budget: initialBudget,
    globalFairnessScore: 100,
    globalPrivacyScore: 100,
    globalDataQualityScore: 100,
    globalTrustScore: 100,
    boardApproval: 100,
    regulatorScrutiny: 0,
    rivalDominance: 50,
    lastSprintPrivacyScore: 100,
    lastSprintDataQualityScore: 100,
    lastSprintFairnessScore: 100,
    isGameOver: false,
    sprintsCompleted: 0,
    currentPhase: 'PII_SCRUBBING',
    history: [],
    activeNews: null,
    staffCount: 3,
    staffSpecialization: { privacyExperts: 0, biasAnalysts: 0 },
    staffMorale: 100,
    upcomingAuditNextSprint: Math.random() < (difficulty === 'HARD' ? 0.5 : difficulty === 'EASY' ? 0.15 : 0.3),
    activeObjective: generateObjective(),
    activeInsight: generateInsight(),
    sprintFlags: { usedSynthetic: false },
    upgrades: {
      autoRegex: false,
      synthDiscount: false,
      piiTraining: false,
      balanceTraining: false,
      efficiencyResearch: false,
      regulatoryForesight: false
    }
  };
}

export function getSprintDataset(sprintId: number): Dataset | null {
  return datasets.find(d => d.id === sprintId) || null;
}

export function generateInsight(): ExpertInsight {
  const insights: ExpertInsight[] = [
    { id: 'ins_1', text: 'Synthetic data generation algorithms have dropped in price. Generating it costs 20% less.', effectType: 'SYNTHETIC_DISCOUNT', effectValue: 0.8 },
    { id: 'ins_2', text: 'New automated regex tools discovered. Missed PII penalties reduced by 10%.', effectType: 'PII_BONUS', effectValue: 0.9 },
    { id: 'ins_3', text: 'Positive industry news boosts team spirits. Staff Morale starts slightly higher this sprint.', effectType: 'MORALE_BOOST', effectValue: 10 },
    { id: 'ins_4', text: 'Market conditions are stable. Focus on fundamental data hygiene.', effectType: 'NO_EFFECT', effectValue: 0 }
  ];
  return insights[Math.floor(Math.random() * insights.length)];
}
