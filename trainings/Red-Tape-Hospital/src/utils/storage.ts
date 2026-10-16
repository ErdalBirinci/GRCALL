const STORAGE_KEY = 'hipaa_auditor_achievements';
const HIGHSCORE_KEY = 'hipaa_auditor_highscore';

export const getUnlockedAchievements = (): string[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};

export const unlockAchievement = (id: string): boolean => {
  const current = getUnlockedAchievements();
  if (!current.includes(id)) {
    const updated = [...current, id];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return true; // Newly unlocked
  }
  return false; // Already unlocked
};

export const getHighScore = (): number => {
  try {
    const data = localStorage.getItem(HIGHSCORE_KEY);
    return data ? parseInt(data, 10) : 0;
  } catch (e) {
    return 0;
  }
};

export const saveHighScore = (score: number): boolean => {
  const current = getHighScore();
  if (score > current) {
    localStorage.setItem(HIGHSCORE_KEY, score.toString());
    return true; // New high score
  }
  return false;
};
