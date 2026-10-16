import { GameEvent } from '../types';

export const gameEvents: GameEvent[] = [
  {
    id: 'e1',
    title: 'New AI Regulation Proposed',
    description: 'The EU has just announced a new draft for AI regulations. Our current systems might need an overhaul.',
    options: [
      { label: 'Allocate funds to legal review (-$10,000, +20 XP)', xpEffect: 20, budgetEffect: -10000, moraleEffect: 0 },
      { label: 'Ignore for now and focus on product (-10 Morale)', xpEffect: 0, budgetEffect: 0, moraleEffect: -10 }
    ]
  },
  {
    id: 'e2',
    title: 'Data Privacy Breach Rumor',
    description: 'A rumor is circulating that our AI training data included private user information without consent.',
    options: [
      { label: 'Launch internal audit (-$15,000, +50 XP)', xpEffect: 50, budgetEffect: -15000, moraleEffect: -5 },
      { label: 'Release a PR statement assuring compliance (-$5,000, +10 Morale)', xpEffect: 5, budgetEffect: -5000, moraleEffect: 10 }
    ]
  },
  {
    id: 'e3',
    title: 'Employee Burnout',
    description: 'The compliance team is working overtime to meet the ISO 42001 requirements. Morale is dropping.',
    options: [
      { label: 'Organize a team-building event (-$5,000, +20 Morale)', xpEffect: 0, budgetEffect: -5000, moraleEffect: 20 },
      { label: 'Push them harder (+15 XP, -20 Morale)', xpEffect: 15, budgetEffect: 0, moraleEffect: -20 }
    ]
  },
  {
    id: 'e4',
    title: 'Vendor AI System Failure',
    description: 'A third-party AI tool we rely on has been found to have bias issues.',
    options: [
      { label: 'Switch to a more expensive, verified vendor (-$20,000, +40 XP)', xpEffect: 40, budgetEffect: -20000, moraleEffect: 0 },
      { label: 'Keep using it but add manual oversight (-$5,000, -10 Morale)', xpEffect: 10, budgetEffect: -5000, moraleEffect: -10 }
    ]
  }
];
