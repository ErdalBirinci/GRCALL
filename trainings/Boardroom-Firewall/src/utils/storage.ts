import { CismDomain } from '../types';

export interface DomainStat {
  correct: number;
  total: number;
}

export interface PlayerStats {
  totalDaysSurvived: number;
  highestScore: number;
  totalXP: number; // Added XP tracking
  domainStats: Record<CismDomain, DomainStat>;
  unlockedBadges: string[];
  unlockedSkills: string[];
  historicalPerformance: { runIndex: number, gov: number, risk: number, prog: number, inc: number }[];
  lastLoginDate: string;
  dailyStreak: number;
}

export interface CareerRank {
  level: number;
  title: string;
  minXP: number;
}

export const CAREER_RANKS: CareerRank[] = [
  { level: 1, title: 'Security Analyst', minXP: 0 },
  { level: 2, title: 'Security Consultant', minXP: 250 },
  { level: 3, title: 'Information Security Manager', minXP: 750 },
  { level: 4, title: 'Senior InfoSec Manager', minXP: 1500 },
  { level: 5, title: 'Director of Security', minXP: 3000 },
  { level: 6, title: 'VP of Information Security', minXP: 5000 },
  { level: 7, title: 'Deputy CISO', minXP: 8000 },
  { level: 8, title: 'Chief Information Security Officer', minXP: 12000 },
  { level: 9, title: 'Global CISO', minXP: 20000 },
  { level: 10, title: 'Legendary CISM', minXP: 35000 }
];

export interface CareerSkill {
  id: string;
  name: string;
  description: string;
  costXP: number;
  icon: string;
  prerequisites?: string[];
  x?: number;
  y?: number;
}

export const CAREER_SKILLS: CareerSkill[] = [
  // Core Node
  { id: 'cism_core', name: 'CISM Core', description: 'Foundation of InfoSec. Unlocks domain specializations.', costXP: 100, icon: 'Shield', x: 50, y: 5 },
  
  // Governance Branch
  { id: 'gov_basics', name: 'Gov. Fundamentals', description: 'Begin runs with +5 Executive Buy-In.', costXP: 300, icon: 'Briefcase', prerequisites: ['cism_core'], x: 15, y: 35 },
  { id: 'gov_mastery', name: 'Gov. Mastery', description: 'Begin runs with +15 Executive Buy-In.', costXP: 800, icon: 'Briefcase', prerequisites: ['gov_basics'], x: 15, y: 70 },

  // Risk Branch
  { id: 'risk_basics', name: 'Risk Mitigator', description: 'Begin runs with -5 initial Risk Level.', costXP: 300, icon: 'AlertTriangle', prerequisites: ['cism_core'], x: 38, y: 35 },
  { id: 'risk_mastery', name: 'Risk Architect', description: 'Begin runs with -15 initial Risk Level.', costXP: 800, icon: 'AlertTriangle', prerequisites: ['risk_basics'], x: 38, y: 70 },

  // Program Branch
  { id: 'prog_basics', name: 'Program Builder', description: 'Begin runs with +$10,000 Budget.', costXP: 300, icon: 'DollarSign', prerequisites: ['cism_core'], x: 62, y: 35 },
  { id: 'prog_mastery', name: 'Program Director', description: 'Begin runs with +$30,000 Budget.', costXP: 800, icon: 'DollarSign', prerequisites: ['prog_basics'], x: 62, y: 70 },

  // Incident Branch
  { id: 'inc_basics', name: 'Incident Responder', description: 'Begin runs with +5 Security Posture.', costXP: 300, icon: 'Siren', prerequisites: ['cism_core'], x: 85, y: 35 },
  { id: 'inc_mastery', name: 'Crisis Commander', description: 'Gain 1 extra Framework Consult (Lifeline).', costXP: 800, icon: 'Search', prerequisites: ['inc_basics'], x: 85, y: 70 },
];

export function getCurrentRank(xp: number): CareerRank {
  let currentRank = CAREER_RANKS[0];
  for (const rank of CAREER_RANKS) {
    if (xp >= rank.minXP) {
      currentRank = rank;
    } else {
      break;
    }
  }
  return currentRank;
}

export function getNextRank(xp: number): CareerRank | null {
  for (const rank of CAREER_RANKS) {
    if (rank.minXP > xp) {
      return rank;
    }
  }
  return null;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const BADGES: Badge[] = [
  { id: 'gov_master', name: 'Master of Governance', description: 'Answer 5 Governance scenarios correctly.', icon: 'Shield' },
  { id: 'risk_master', name: 'Risk Whisperer', description: 'Answer 5 Risk Management scenarios correctly.', icon: 'AlertTriangle' },
  { id: 'prog_master', name: 'Program Architect', description: 'Answer 5 Program Management scenarios correctly.', icon: 'Briefcase' },
  { id: 'inc_master', name: 'Crisis Manager', description: 'Answer 5 Incident Management scenarios correctly.', icon: 'Siren' },
  { id: 'survivor', name: 'Veteran CISM', description: 'Survive 15 total days.', icon: 'Award' },
  { id: 'perfect_run', name: 'Flawless Execution', description: 'Finish a simulation with a score of 90 or higher.', icon: 'Star' }
];

const STORAGE_KEY = 'cism_simulator_stats';

export const getInitialStats = (): PlayerStats => ({
  totalDaysSurvived: 0,
  highestScore: 0,
  totalXP: 0,
  domainStats: {
    [CismDomain.Governance]: { correct: 0, total: 0 },
    [CismDomain.RiskManagement]: { correct: 0, total: 0 },
    [CismDomain.ProgramManagement]: { correct: 0, total: 0 },
    [CismDomain.IncidentManagement]: { correct: 0, total: 0 },
  },
  unlockedBadges: [],
  unlockedSkills: [],
  historicalPerformance: [],
  lastLoginDate: '',
  dailyStreak: 0
});

export function loadStats(): PlayerStats {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Merge with initial stats to ensure all domains exist
      const initial = getInitialStats();
      
      let newDailyStreak = parsed.dailyStreak || 0;
      let newLastLoginDate = parsed.lastLoginDate || '';
      
      const today = new Date().toISOString().split('T')[0];
      
      if (newLastLoginDate) {
        const lastDate = new Date(newLastLoginDate);
        const currentDate = new Date(today);
        const diffTime = Math.abs(currentDate.getTime() - lastDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
          // Consecutive day
          newDailyStreak += 1;
        } else if (diffDays > 1) {
          // Streak broken
          newDailyStreak = 1;
        }
        // If diffDays === 0, same day, streak remains unchanged
      } else {
        newDailyStreak = 1;
      }
      
      // We only update lastLoginDate and dailyStreak when loading stats (acting as our 'login' event)
      // but wait, we should maybe save it right away if it changed.
      // We'll let the load function return it and have the context or app save it.
      
      return {
        ...initial,
        ...parsed,
        domainStats: {
          ...initial.domainStats,
          ...(parsed.domainStats || {})
        },
        unlockedSkills: parsed.unlockedSkills || [],
        historicalPerformance: parsed.historicalPerformance || [],
        lastLoginDate: today,
        dailyStreak: newDailyStreak
      };
    }
  } catch (e) {
    console.error('Failed to parse stats', e);
  }
  const initial = getInitialStats();
  initial.lastLoginDate = new Date().toISOString().split('T')[0];
  initial.dailyStreak = 1;
  return initial;
}

export function saveStats(stats: PlayerStats) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats', e);
  }
}

export function checkAndUnlockBadges(stats: PlayerStats): string[] {
  const newBadges: string[] = [];
  const check = (id: string, condition: boolean) => {
    if (condition && !stats.unlockedBadges.includes(id)) {
      stats.unlockedBadges.push(id);
      newBadges.push(id);
    }
  };

  check('gov_master', stats.domainStats[CismDomain.Governance].correct >= 5);
  check('risk_master', stats.domainStats[CismDomain.RiskManagement].correct >= 5);
  check('prog_master', stats.domainStats[CismDomain.ProgramManagement].correct >= 5);
  check('inc_master', stats.domainStats[CismDomain.IncidentManagement].correct >= 5);
  check('survivor', stats.totalDaysSurvived >= 15);
  check('perfect_run', stats.highestScore >= 90);

  return newBadges;
}
