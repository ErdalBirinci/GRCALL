export interface Achievement {
  id: string;
  name: string;
  description: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "zero_trust",
    name: "Zero Trust Champion",
    description: "Unlock all M365 Security controls.",
  },
  {
    id: "smooth_talker",
    name: "Smooth Talker",
    description: "Survive an Audit with 0 Non-Conformities.",
  },
  {
    id: "close_call",
    name: "Close Call",
    description: "Survive a turn with $10,000 or less budget.",
  },
  {
    id: "global_expansion",
    name: "Global Expansion",
    description: "Reach 100 Compliance Score in all regions.",
  },
  {
    id: "beloved_brand",
    name: "Beloved Brand",
    description: "Reach 100% Reputation.",
  },
  {
    id: "cloud_native",
    name: "Cloud Native",
    description: "Successfully launch the Secure SaaS project.",
  },
  {
    id: "reckless_launch",
    name: "Reckless Launch",
    description: "Launch the SaaS project prematurely.",
  },
  {
    id: "crisis_manager",
    name: "Crisis Manager",
    description: "Resolve 5 negative events.",
  },
  {
    id: "bureaucrat",
    name: "Bureaucrat",
    description: "Unlock all Documentation/Policy upgrades in any region.",
  },
  {
    id: "survivor",
    name: "Survivor",
    description: "Reach Turn 16 (Year 4, Q4).",
  },
];
