export interface RankDef {
  title: string;
  minXP: number;
  color: string;
}

export const RANKS: RankDef[] = [
  { title: "Junior Analyst", minXP: 0, color: "text-slate-500" },
  { title: "Security Analyst", minXP: 1000, color: "text-blue-500" },
  { title: "Senior Analyst", minXP: 2500, color: "text-indigo-500" },
  { title: "Zero Trust Pro", minXP: 5000, color: "text-orange-500" },
  { title: "Zero Trust Architect", minXP: 10000, color: "text-teal-500" },
  { title: "CISO", minXP: 25000, color: "text-purple-600" }
];

export function getRankForXP(xp: number): RankDef {
  for (let i = RANKS.length - 1; i >= 0; i--) {
    if (xp >= RANKS[i].minXP) {
      return RANKS[i];
    }
  }
  return RANKS[0];
}

export function getNextRank(xp: number): RankDef | null {
  for (let i = 0; i < RANKS.length; i++) {
    if (xp < RANKS[i].minXP) {
      return RANKS[i];
    }
  }
  return null;
}
