import { CharacterId } from '../types';

export interface RankTier {
  id: string;
  title: string;
  minScore: number;
  icon: string;
  badgeBg: string;
  textColor: string;
  borderColor: string;
  shadowColor: string;
  description: string;
  privilege: string;
}

export const RANK_TIERS: RankTier[] = [
  {
    id: 'novice',
    title: 'Novice Auditor',
    minScore: 0,
    icon: '🌱',
    badgeBg: 'bg-slate-200',
    textColor: 'text-slate-900',
    borderColor: 'border-black',
    shadowColor: '#475569',
    description: 'Beginning your journey into ISO 29151 controls and PII asset mapping definitions.',
    privilege: 'Access to Basic PII Identification Frameworks',
  },
  {
    id: 'apprentice',
    title: 'Privacy Apprentice',
    minScore: 100,
    icon: '📜',
    badgeBg: 'bg-amber-300',
    textColor: 'text-amber-950',
    borderColor: 'border-black',
    shadowColor: '#D97706',
    description: 'Demonstrating solid grasp of unbundled consent, dark patterns, and notice transparency.',
    privilege: 'Unlocks Policy Sandbox & Audit Checklist',
  },
  {
    id: 'specialist',
    title: 'PII Specialist',
    minScore: 250,
    icon: '🔍',
    badgeBg: 'bg-emerald-300',
    textColor: 'text-emerald-950',
    borderColor: 'border-black',
    shadowColor: '#059669',
    description: 'Adept at retention clocks, k-anonymity algorithms, and field-level AES encryption.',
    privilege: 'Unlocks Minigame Power-Ups in Policy Sandbox',
  },
  {
    id: 'guardian',
    title: 'Compliance Guardian',
    minScore: 500,
    icon: '🛡️',
    badgeBg: 'bg-cyan-300',
    textColor: 'text-cyan-950',
    borderColor: 'border-black',
    shadowColor: '#0891B2',
    description: 'Capable of handling crisis breach incidents, 72h notifications, and granular RBAC controls.',
    privilege: 'Unlocks Advanced Peer Review & Mentor Overlay',
  },
  {
    id: 'master',
    title: 'ISO Master Auditor',
    minScore: 900,
    icon: '🌟',
    badgeBg: 'bg-purple-300',
    textColor: 'text-purple-950',
    borderColor: 'border-black',
    shadowColor: '#7C3AED',
    description: 'Profound expertise across all 6 core chapters including biometric and edge AI privacy governance.',
    privilege: 'Eligible for Grand Certification Exam Honors',
  },
  {
    id: 'grandmaster',
    title: 'ISO Grandmaster',
    minScore: 1500,
    icon: '👑',
    badgeBg: 'bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400',
    textColor: 'text-black',
    borderColor: 'border-black',
    shadowColor: '#B45309',
    description: 'Apex privacy champion with comprehensive mastery of ISO 29151 frameworks and zero non-conformities.',
    privilege: 'Apex Champion Status & Gold Seal Certificate',
  },
];

export function getRankForScore(score: number): RankTier {
  for (let i = RANK_TIERS.length - 1; i >= 0; i--) {
    if (score >= RANK_TIERS[i].minScore) {
      return RANK_TIERS[i];
    }
  }
  return RANK_TIERS[0];
}

export function getNextRank(score: number): {
  nextRank: RankTier | null;
  pointsNeeded: number;
  progressPercent: number;
} {
  const currentRank = getRankForScore(score);
  const currentIdx = RANK_TIERS.findIndex((r) => r.id === currentRank.id);
  if (currentIdx === RANK_TIERS.length - 1) {
    return { nextRank: null, pointsNeeded: 0, progressPercent: 100 };
  }
  const nextRank = RANK_TIERS[currentIdx + 1];
  const currentFloor = currentRank.minScore;
  const range = nextRank.minScore - currentFloor;
  const earned = Math.max(0, score - currentFloor);
  const progressPercent = Math.min(100, Math.round((earned / range) * 100));
  const pointsNeeded = nextRank.minScore - score;
  return { nextRank, pointsNeeded, progressPercent };
}

// Simulated ISO Leaderboard Champions
export interface LeaderboardEntry {
  rankPosition: number;
  name: string;
  character: CharacterId | 'user';
  score: number;
  title: string;
  avatarIcon: string;
  isUser?: boolean;
}

export function getLeaderboardEntries(userScore: number, userName: string): LeaderboardEntry[] {
  const userRank = getRankForScore(userScore);

  const staticChampions: Omit<LeaderboardEntry, 'rankPosition'>[] = [
    {
      name: 'Auditor Thorne',
      character: 'thorne',
      score: 1650,
      title: 'ISO Grandmaster',
      avatarIcon: '🔍',
    },
    {
      name: 'Agent Lexi',
      character: 'lexi',
      score: 1200,
      title: 'ISO Master Auditor',
      avatarIcon: '🛡️',
    },
    {
      name: 'Bytes AI',
      character: 'bytes',
      score: 750,
      title: 'Compliance Guardian',
      avatarIcon: '🤖',
    },
    {
      name: 'Dr. Shadowbyte',
      character: 'shadowbyte',
      score: 420,
      title: 'PII Specialist',
      avatarIcon: '💻',
    },
    {
      name: 'CMO Buzz',
      character: 'buzz',
      score: 180,
      title: 'Privacy Apprentice',
      avatarIcon: '📢',
    },
  ];

  const userEntry: Omit<LeaderboardEntry, 'rankPosition'> = {
    name: userName || 'Privacy Champion',
    character: 'user',
    score: userScore,
    title: userRank.title,
    avatarIcon: userRank.icon,
    isUser: true,
  };

  const combined = [...staticChampions, userEntry].sort((a, b) => b.score - a.score);

  return combined.map((entry, idx) => ({
    ...entry,
    rankPosition: idx + 1,
  }));
}
