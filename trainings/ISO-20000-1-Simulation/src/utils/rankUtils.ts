import { UserProgress } from '../types';

export interface RankLevel {
  level: number;
  title: string;
  shortTitle: string;
  icon: string;
  badgeBg: string;
  minXp: number;
  description: string;
  perks: string[];
}

export const RANK_LEVELS: RankLevel[] = [
  {
    level: 1,
    title: 'Junior Auditor Candidate',
    shortTitle: 'Junior Auditor',
    icon: '🐣',
    badgeBg: 'bg-slate-200 text-slate-800 border-black',
    minXp: 0,
    description: 'Beginning your ISO/IEC 20000-1 journey. Learn fundamental clauses and basic service management concepts.',
    perks: ['Graphic Quest Chapter 1 Access', 'Clause Explorer Standard Reference'],
  },
  {
    level: 2,
    title: 'Associate Service Auditor',
    shortTitle: 'Associate Auditor',
    icon: '🛡️',
    badgeBg: 'bg-cyan-300 text-cyan-950 border-black',
    minXp: 120,
    description: 'Demonstrating baseline compliance awareness and initial clause comprehension across core operations.',
    perks: ['Audit Case Simulator Unlocked', 'Flashcard Revision Deck'],
  },
  {
    level: 3,
    title: 'Service Management Specialist',
    shortTitle: 'Service Specialist',
    icon: '📜',
    badgeBg: 'bg-emerald-300 text-emerald-950 border-black',
    minXp: 300,
    description: 'Capable of mapping operational SLAs, Configuration Items, and Incident escalation paths.',
    perks: ['Stage 1 Audit Boss Battles Unlocked', 'ITSM Lab Calculators & Tools'],
  },
  {
    level: 4,
    title: 'Lead ISO Lead Assessor',
    shortTitle: 'Lead Assessor',
    icon: '⚡',
    badgeBg: 'bg-yellow-300 text-black border-black',
    minXp: 550,
    description: 'Mastering multi-clause dependencies, risk assessments, and CAB change governance.',
    perks: ['Governance & Planning Boss Battles', 'Clause Proficiency Radar'],
  },
  {
    level: 5,
    title: 'Certified Service Manager',
    shortTitle: 'Service Manager',
    icon: '🎯',
    badgeBg: 'bg-purple-300 text-purple-950 border-black',
    minXp: 900,
    description: 'Elite status! Proven capacity to maintain high SMS Health and Audit Readiness during severe live incidents.',
    perks: ['Practice ISO Certification Exam', 'Service Hero Knowledge Archive'],
  },
  {
    level: 6,
    title: 'Grand ISO 20000-1 Master',
    shortTitle: 'ISO Grand Master',
    icon: '👑',
    badgeBg: 'bg-amber-400 text-black border-black font-black animate-pulse',
    minXp: 1350,
    description: 'The highest operational rank achievable. Supreme Master of all 10 Clauses, Audit Boss Battles, and Compliance Audits!',
    perks: ['Official Gold Certificate of Mastery', 'Maximum Service Hero Prestige'],
  },
];

export interface UserRankInfo {
  currentRank: RankLevel;
  nextRank: RankLevel | null;
  totalXp: number;
  xpForCurrentLevel: number;
  xpForNextLevel: number;
  levelProgressPercent: number;
  bossBattlesWonCount: number;
  chaptersCompletedCount: number;
  badgesUnlockedCount: number;
  auditCasesCompletedCount: number;
}

export const calculateUserXp = (progress: UserProgress): {
  totalXp: number;
  bossBattlesWonCount: number;
} => {
  const bossBadgeIds = [
    'badge_boss_stage1',
    'badge_boss_governance',
    'badge_boss_planning',
    'badge_boss_ultimate',
  ];

  const bossBattlesWon = progress.unlockedBadges.filter((b) => bossBadgeIds.includes(b)).length;
  const nonBossBadges = progress.unlockedBadges.filter((b) => !bossBadgeIds.includes(b)).length;

  const chapterXp = progress.completedChapters.length * 35;
  const badgeXp = nonBossBadges * 25;
  const bossXp = bossBattlesWon * 75; // High reward for Boss Battles
  const smsXp = Math.round(progress.smsHealth * 1.5);
  const auditXp = Math.round(progress.auditReadiness * 2.0);
  const auditCasesXp = (progress.auditCasesCompleted?.length || 0) * 15;
  const flashcardsXp = (progress.flashcardsMastered?.length || 0) * 5;
  const streakXp = (progress.dailyMissionState?.currentStreak || 0) * 10;

  const totalXp = chapterXp + badgeXp + bossXp + smsXp + auditXp + auditCasesXp + flashcardsXp + streakXp;

  return {
    totalXp,
    bossBattlesWonCount: bossBattlesWon,
  };
};

export const getUserRankInfo = (progress: UserProgress): UserRankInfo => {
  const { totalXp, bossBattlesWonCount } = calculateUserXp(progress);

  let currentRank = RANK_LEVELS[0];
  let nextRank: RankLevel | null = RANK_LEVELS[1];

  for (let i = RANK_LEVELS.length - 1; i >= 0; i--) {
    if (totalXp >= RANK_LEVELS[i].minXp) {
      currentRank = RANK_LEVELS[i];
      nextRank = i < RANK_LEVELS.length - 1 ? RANK_LEVELS[i + 1] : null;
      break;
    }
  }

  const xpForCurrentLevel = currentRank.minXp;
  const xpForNextLevel = nextRank ? nextRank.minXp : currentRank.minXp;
  
  const xpInCurrentBracket = totalXp - xpForCurrentLevel;
  const totalXpNeededInBracket = nextRank ? nextRank.minXp - xpForCurrentLevel : 1;
  const levelProgressPercent = nextRank
    ? Math.min(100, Math.max(0, Math.round((xpInCurrentBracket / totalXpNeededInBracket) * 100)))
    : 100;

  return {
    currentRank,
    nextRank,
    totalXp,
    xpForCurrentLevel,
    xpForNextLevel,
    levelProgressPercent,
    bossBattlesWonCount,
    chaptersCompletedCount: progress.completedChapters.length,
    badgesUnlockedCount: progress.unlockedBadges.length,
    auditCasesCompletedCount: progress.auditCasesCompleted?.length || 0,
  };
};
