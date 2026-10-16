import { UserProgress } from '../types';

const STORAGE_KEY = 'iso27701_comic_sim_progress_v1';

export const initialProgress: UserProgress = {
  currentModuleId: 1,
  completedModules: [],
  quizScores: {},
  auditScore: 0,
  auditCompleted: false,
  examCompleted: false,
  examScore: 0,
  timeSpentSeconds: 0,
  userName: 'Privacy Superhero',
  userRole: 'controller',
  bookmarks: [],
  notes: {},
  soundEnabled: true,
  unlockedBadges: ['rookie_defender'],
};

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialProgress;
    const parsed = JSON.parse(raw);
    return { ...initialProgress, ...parsed };
  } catch (err) {
    console.error('Failed to load progress from localStorage', err);
    return initialProgress;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Failed to save progress to localStorage', err);
  }
}

export function resetProgress(): UserProgress {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to reset progress', err);
  }
  return initialProgress;
}

export function formatTimeSpent(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins < 60) {
    return `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
  }
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return `${hrs}h ${remMins}m`;
}
