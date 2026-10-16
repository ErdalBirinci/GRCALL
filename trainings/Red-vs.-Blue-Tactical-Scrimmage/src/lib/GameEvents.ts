export interface GameEventOption {
  text: string;
  description: string;
  effect: {
    blueDefenseMod?: number;
    blueAttackMod?: number;
    redAttackMod?: number;
    reputationMod?: number;
    budgetMod?: number;
  };
}

export interface GameEvent {
  id: string;
  turnTrigger: number;
  title: string;
  description: string;
  options: GameEventOption[];
}

export const gameEvents: GameEvent[] = [
  {
    id: "ceo_shutdown",
    turnTrigger: 3,
    title: "Message from the Board",
    description: "The CEO wants to shut down the main servers to stop the spread. This hurts our PR but boosts defense.",
    options: [
      {
        text: "Authorize Shutdown",
        description: "+20% Defense, -1000 Reputation",
        effect: { blueDefenseMod: 0.2, reputationMod: -1000 }
      },
      {
        text: "Keep Servers Online",
        description: "Maintain Reputation, but enemy gets stronger (+10% Enemy Attack)",
        effect: { redAttackMod: 0.1 }
      }
    ]
  },
  {
    id: "pr_leak",
    turnTrigger: 7,
    title: "Media Leak",
    description: "News of the breach has reached the press. The PR team needs an emergency budget to contain the narrative.",
    options: [
      {
        text: "Fund PR Campaign",
        description: "-$2,000 Budget, +500 Reputation",
        effect: { budgetMod: -2000, reputationMod: 500 }
      },
      {
        text: "Ignore the Press",
        description: "-2000 Reputation",
        effect: { reputationMod: -2000 }
      }
    ]
  },
  {
    id: "zero_day_market",
    turnTrigger: 12,
    title: "Dark Web Intelligence",
    description: "We found a zero-day exploit the Red Team is using on the dark web. We can buy the patch or use the funds to hire mercenaries.",
    options: [
      {
        text: "Buy the Patch",
        description: "-$1,500 Budget, +30% Defense",
        effect: { budgetMod: -1500, blueDefenseMod: 0.3 }
      },
      {
        text: "Weaponize It",
        description: "+30% Attack, -1000 Reputation",
        effect: { blueAttackMod: 0.3, reputationMod: -1000 }
      }
    ]
  }
];
