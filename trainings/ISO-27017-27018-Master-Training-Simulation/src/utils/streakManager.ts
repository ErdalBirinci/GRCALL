export interface StreakData {
  currentStreak: number;
  lastVisitDate: string; // YYYY-MM-DD
  history: string[]; // List of YYYY-MM-DD dates visited
  unlockedBadges: string[]; // Badge IDs
  claimedMilestones: number[]; // Milestones claimed (3, 7, 14, 30)
}

export interface StreakBadge {
  id: string;
  daysRequired: number;
  title: string;
  description: string;
  icon: string;
  xpBonus: number;
  color: string;
}

export const STREAK_BADGES: StreakBadge[] = [
  {
    id: 'streak-1',
    daysRequired: 1,
    title: 'First Ignition',
    description: 'Began your ISO compliance journey by launching the simulation today!',
    icon: '🔥',
    xpBonus: 25,
    color: 'bg-amber-100 border-amber-500 text-amber-900',
  },
  {
    id: 'streak-3',
    daysRequired: 3,
    title: 'Triple Threat',
    description: '3 consecutive days of auditing! Your cloud security skills are sharpening.',
    icon: '⚡',
    xpBonus: 100,
    color: 'bg-yellow-200 border-yellow-600 text-yellow-950',
  },
  {
    id: 'streak-5',
    daysRequired: 5,
    title: 'Compliance Defender',
    description: '5 straight days! Hypervisor hardening and PII protection are second nature.',
    icon: '🛡️',
    xpBonus: 200,
    color: 'bg-cyan-200 border-cyan-600 text-cyan-950',
  },
  {
    id: 'streak-7',
    daysRequired: 7,
    title: 'Sovereign Auditor',
    description: '7-Day Master Streak! You have demonstrated relentless compliance focus.',
    icon: '👑',
    xpBonus: 350,
    color: 'bg-purple-200 border-purple-600 text-purple-950',
  },
  {
    id: 'streak-14',
    daysRequired: 14,
    title: 'Quantum Sentinel',
    description: '14 consecutive days of mastery! You stand among elite ISO Lead Auditors.',
    icon: '🚀',
    xpBonus: 750,
    color: 'bg-rose-200 border-rose-600 text-rose-950',
  },
];

export function getTodayDateString(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getYesterdayDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function checkAndUpdateStreak(): {
  streakData: StreakData;
  xpAwardedToday: number;
  newBadgeUnlocked: StreakBadge | null;
  isNewDayVisit: boolean;
} {
  const today = getTodayDateString();
  const yesterday = getYesterdayDateString();

  const savedRaw = localStorage.getItem('iso_streak_data');
  let data: StreakData = {
    currentStreak: 1,
    lastVisitDate: today,
    history: [today],
    unlockedBadges: ['streak-1'],
    claimedMilestones: [],
  };

  let xpAwardedToday = 0;
  let newBadgeUnlocked: StreakBadge | null = null;
  let isNewDayVisit = false;

  if (savedRaw) {
    try {
      data = JSON.parse(savedRaw);
    } catch {
      // keep fallback data
    }

    if (data.lastVisitDate === today) {
      // Already visited today
      isNewDayVisit = false;
    } else if (data.lastVisitDate === yesterday) {
      // Visited yesterday -> increment streak!
      data.currentStreak += 1;
      data.lastVisitDate = today;
      if (!data.history.includes(today)) {
        data.history.push(today);
      }
      isNewDayVisit = true;
      xpAwardedToday = 30; // Daily check-in reward
    } else {
      // Missed yesterday -> reset streak to 1
      data.currentStreak = 1;
      data.lastVisitDate = today;
      if (!data.history.includes(today)) {
        data.history.push(today);
      }
      isNewDayVisit = true;
      xpAwardedToday = 15; // Welcome back check-in reward
    }
  } else {
    // First time initializing
    isNewDayVisit = true;
    xpAwardedToday = 50; // Welcome bonus
  }

  // Check for badge unlocks
  STREAK_BADGES.forEach((badge) => {
    if (data.currentStreak >= badge.daysRequired && !data.unlockedBadges.includes(badge.id)) {
      data.unlockedBadges.push(badge.id);
      newBadgeUnlocked = badge;
    }
  });

  localStorage.setItem('iso_streak_data', JSON.stringify(data));

  return {
    streakData: data,
    xpAwardedToday,
    newBadgeUnlocked,
    isNewDayVisit,
  };
}

export function saveStreakData(data: StreakData): void {
  localStorage.setItem('iso_streak_data', JSON.stringify(data));
}
