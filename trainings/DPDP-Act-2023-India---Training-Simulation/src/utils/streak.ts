import { UserProgress } from '../types';

/**
 * Returns a date string formatted as YYYY-MM-DD with an optional day offset
 */
export function getFormattedDateString(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Calculates calendar day difference between two YYYY-MM-DD dates
 */
export function getDayDifference(startDateStr: string, endDateStr: string): number {
  const d1 = new Date(`${startDateStr}T00:00:00`);
  const d2 = new Date(`${endDateStr}T00:00:00`);
  const diffTime = d2.getTime() - d1.getTime();
  return Math.round(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Returns XP bonus corresponding to current daily streak level
 */
export function calculateStreakBonus(streakCount: number): number {
  if (streakCount <= 1) return 50;
  if (streakCount === 2) return 65;
  if (streakCount === 3) return 80;
  if (streakCount === 4) return 95;
  if (streakCount === 5) return 110;
  if (streakCount === 6) return 125;
  return 150; // Day 7+ mega daily bonus
}

export interface StreakCheckResult {
  updatedProgress: UserProgress;
  bonusClaimed: boolean;
  bonusAmount: number;
  message: string;
}

/**
 * Evaluates user login date and returns updated progress with streak bonus
 */
export function evaluateDailyStreak(
  currentProgress: UserProgress,
  simulatedDateStr?: string
): StreakCheckResult {
  const todayStr = simulatedDateStr || getFormattedDateString(0);
  const lastLogin = currentProgress.lastLoginDate;
  const lastClaim = currentProgress.lastStreakClaimDate;

  // Case 1: First time user / no previous login recorded
  if (!lastLogin) {
    const newStreak = 1;
    const bonus = calculateStreakBonus(newStreak);
    return {
      updatedProgress: {
        ...currentProgress,
        streakCount: newStreak,
        longestStreak: Math.max(currentProgress.longestStreak || 0, newStreak),
        lastLoginDate: todayStr,
        lastStreakClaimDate: todayStr,
        todayBonusAwarded: bonus,
        totalXp: currentProgress.totalXp + bonus,
      },
      bonusClaimed: true,
      bonusAmount: bonus,
      message: `Welcome to DPDP Simulation! Claimed Day 1 Streak Bonus (+${bonus} XP)!`,
    };
  }

  const daysDiff = getDayDifference(lastLogin, todayStr);

  // Case 2: Same day login
  if (daysDiff === 0) {
    // Check if bonus was already claimed today
    if (lastClaim === todayStr) {
      return {
        updatedProgress: {
          ...currentProgress,
          streakCount: Math.max(1, currentProgress.streakCount || 1),
          longestStreak: Math.max(currentProgress.longestStreak || 1, currentProgress.streakCount || 1),
        },
        bonusClaimed: false,
        bonusAmount: currentProgress.todayBonusAwarded || 0,
        message: `Daily streak active (${currentProgress.streakCount || 1} Days). Return tomorrow for your next XP reward!`,
      };
    } else {
      // Claim bonus for today if not claimed yet
      const currentStreak = Math.max(1, currentProgress.streakCount || 1);
      const bonus = calculateStreakBonus(currentStreak);
      return {
        updatedProgress: {
          ...currentProgress,
          lastStreakClaimDate: todayStr,
          todayBonusAwarded: bonus,
          totalXp: currentProgress.totalXp + bonus,
        },
        bonusClaimed: true,
        bonusAmount: bonus,
        message: `Claimed Daily Streak Bonus (+${bonus} XP)!`,
      };
    }
  }

  // Case 3: Exactly 1 day difference (Concurrence / consecutive daily login)
  if (daysDiff === 1) {
    const newStreak = (currentProgress.streakCount || 0) + 1;
    const bonus = calculateStreakBonus(newStreak);
    const newLongest = Math.max(currentProgress.longestStreak || 0, newStreak);

    return {
      updatedProgress: {
        ...currentProgress,
        streakCount: newStreak,
        longestStreak: newLongest,
        lastLoginDate: todayStr,
        lastStreakClaimDate: todayStr,
        todayBonusAwarded: bonus,
        totalXp: currentProgress.totalXp + bonus,
      },
      bonusClaimed: true,
      bonusAmount: bonus,
      message: `🔥 STREAK EXTENDED! You returned on Day ${newStreak} and earned +${bonus} Bonus XP!`,
    };
  }

  // Case 4: Missed a day or more (Streak reset to 1)
  const newStreak = 1;
  const bonus = calculateStreakBonus(newStreak);

  return {
    updatedProgress: {
      ...currentProgress,
      streakCount: newStreak,
      longestStreak: Math.max(currentProgress.longestStreak || 1, 1),
      lastLoginDate: todayStr,
      lastStreakClaimDate: todayStr,
      todayBonusAwarded: bonus,
      totalXp: currentProgress.totalXp + bonus,
    },
    bonusClaimed: true,
    bonusAmount: bonus,
    message: `Streak reset. Welcome back! Started a new Day 1 streak (+${bonus} XP)!`,
  };
}
