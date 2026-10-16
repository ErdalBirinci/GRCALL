export interface RandomEvent {
  id: string;
  title: string;
  description: string;
  impact: {
    securityPosture: number;
    riskLevel: number;
    budget: number;
    executiveBuyIn: number;
  };
}

export const RANDOM_EVENTS: RandomEvent[] = [
  {
    id: 'e1',
    title: 'Market Crash',
    description: 'A global economic downturn forces the board to slash budgets across all departments.',
    impact: { securityPosture: 0, riskLevel: 5, budget: -50000, executiveBuyIn: -5 }
  },
  {
    id: 'e2',
    title: 'Zero-Day Vulnerability',
    description: 'A major vulnerability is discovered in your core firewall infrastructure. Patching will require immediate overtime pay.',
    impact: { securityPosture: -5, riskLevel: 15, budget: -10000, executiveBuyIn: 0 }
  },
  {
    id: 'e3',
    title: 'Successful Audit',
    description: 'Your team passed the annual ISO 27001 surveillance audit with flying colors!',
    impact: { securityPosture: 10, riskLevel: -5, budget: 0, executiveBuyIn: 15 }
  },
  {
    id: 'e4',
    title: 'Competitor Breached',
    description: 'A major competitor suffered a massive data breach. The board is terrified and suddenly very supportive of your initiatives.',
    impact: { securityPosture: 0, riskLevel: 0, budget: 25000, executiveBuyIn: 20 }
  },
  {
    id: 'e5',
    title: 'Phishing Campaign Success',
    description: 'Only 2% of employees clicked the link in your latest simulated phishing campaign. Good job!',
    impact: { securityPosture: 5, riskLevel: -5, budget: 0, executiveBuyIn: 5 }
  },
  {
    id: 'e6',
    title: 'Key Personnel Departure',
    description: 'Your Lead Security Architect just resigned for a higher-paying job. You need to hire contractors temporarily.',
    impact: { securityPosture: -5, riskLevel: 10, budget: -30000, executiveBuyIn: -5 }
  }
];
