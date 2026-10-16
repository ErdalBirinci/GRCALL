import { UserProgress } from '../types';

const STORAGE_KEY = 'ISO_9001_COMIC_SIM_PROGRESS_V1';

export const INITIAL_PROGRESS: UserProgress = {
  currentChapterId: 1,
  completedChapters: [],
  unlockedBadges: ['badge_welcome'],
  totalTimeSpentSeconds: 0,
  auditLabCompleted: false,
  auditScore: 0,
  rootCauseCompleted: false,
  examCompleted: false,
  examScore: 0,
  userName: 'Quality Rookie',
  chapterQuizScores: {},
};

export function loadUserProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...INITIAL_PROGRESS, ...parsed };
    }
  } catch (err) {
    console.error('Failed to load user progress:', err);
  }
  return INITIAL_PROGRESS;
}

export function saveUserProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Failed to save user progress:', err);
  }
}

export function resetUserProgress(): UserProgress {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to reset user progress:', err);
  }
  return INITIAL_PROGRESS;
}
