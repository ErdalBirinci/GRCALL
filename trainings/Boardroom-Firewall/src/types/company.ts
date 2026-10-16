export interface CompanyContract {
  id: string;
  name: string;
  industry: string;
  description: string;
  startingMetrics: {
    securityPosture: number;
    riskLevel: number;
    budget: number;
    executiveBuyIn: number;
  };
  xpMultiplier: number;
  difficultyLabel: string;
}

export const COMPANY_CONTRACTS: CompanyContract[] = [
  {
    id: 'startup',
    name: 'Nimbus Cloud Technologies',
    industry: 'High-Growth Tech Startup',
    description: 'A fast-paced AI startup prioritizing speed over security. Expect low budget and high initial risk, but executive support is decent as long as you do not block product launches.',
    startingMetrics: {
      securityPosture: 20,
      riskLevel: 70,
      budget: 50000,
      executiveBuyIn: 50,
    },
    xpMultiplier: 1.5,
    difficultyLabel: 'Hard',
  },
  {
    id: 'enterprise',
    name: 'OmniCorp Solutions',
    industry: 'Global Manufacturing Enterprise',
    description: 'A traditional, slow-moving enterprise. You have an adequate budget and reasonable risk baseline, but executive buy-in is low. Bureaucracy is your biggest enemy.',
    startingMetrics: {
      securityPosture: 40,
      riskLevel: 40,
      budget: 250000,
      executiveBuyIn: 20,
    },
    xpMultiplier: 1.0,
    difficultyLabel: 'Normal',
  },
  {
    id: 'bank',
    name: 'First Meridian Bank',
    industry: 'Financial Services',
    description: 'A heavily regulated bank. You have massive budgets and high executive buy-in for security, but the initial risk is critical due to a recent breach. Zero tolerance for errors.',
    startingMetrics: {
      securityPosture: 60,
      riskLevel: 80,
      budget: 1000000,
      executiveBuyIn: 80,
    },
    xpMultiplier: 1.2,
    difficultyLabel: 'Moderate',
  }
];
