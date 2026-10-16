import { UserProgress, Achievement } from '../types';

export const ACHIEVEMENTS_LIST: Omit<Achievement, 'isUnlocked'>[] = [
  {
    id: 'recruit',
    title: 'Security Cadet',
    description: 'Began your journey into Microsoft Security, Compliance, and Identity.',
    iconName: 'Shield',
    xpReward: 100,
  },
  {
    id: 'learner',
    title: 'Fast Learner',
    description: 'Completed at least 2 comic story chapters.',
    iconName: 'BookOpen',
    xpReward: 150,
  },
  {
    id: 'story_master',
    title: 'Story Master',
    description: 'Finished all 4 core SC-900 domain comic chapters.',
    iconName: 'Award',
    xpReward: 300,
  },
  {
    id: 'lab_pioneer',
    title: 'Lab Pioneer',
    description: 'Successfully completed your first hands-on lab simulation.',
    iconName: 'Wrench',
    xpReward: 200,
  },
  {
    id: 'lab_expert',
    title: 'Lab Expert',
    description: 'Scored 80% or higher across hands-on lab simulations.',
    iconName: 'Sparkles',
    xpReward: 350,
  },
  {
    id: 'expert',
    title: 'SC-900 Exam Expert',
    description: 'Achieved a passing score (70%+) on the Full Practice Exam Simulator.',
    iconName: 'CheckCircle2',
    xpReward: 500,
  },
  {
    id: 'combo_master',
    title: 'Combo Master',
    description: 'Scored 90%+ on the Exam Simulator or aced all labs with 100%.',
    iconName: 'Zap',
    xpReward: 600,
  },
  {
    id: 'streak_titan',
    title: 'Streak Titan',
    description: 'Maintained a 3+ day consecutive study streak.',
    iconName: 'Flame',
    xpReward: 250,
  },
  {
    id: 'bookmark_collector',
    title: 'Flashcard Scholar',
    description: 'Bookmarked 5 or more flashcards in the study deck.',
    iconName: 'Bookmark',
    xpReward: 150,
  },
  {
    id: 'dedicated_student',
    title: 'Dedicated Student',
    description: 'Logged over 15 minutes of active study time.',
    iconName: 'Clock',
    xpReward: 200,
  },
];

export function evaluateAchievements(progress: UserProgress): Achievement[] {
  const completedChaptersCount = progress.completedChapterIds.length;
  const labScoresList = Object.values(progress.labScores);
  const passedLabsCount = labScoresList.filter(s => s >= 70).length;
  const avgLabScore = labScoresList.length > 0 ? labScoresList.reduce((a, b) => a + b, 0) / labScoresList.length : 0;
  const examScore = progress.examHighScore ?? 0;

  const unlockedSet = new Set<string>(progress.unlockedAchievements || ['recruit']);

  // Always unlocked recruit
  unlockedSet.add('recruit');

  if (completedChaptersCount >= 2) unlockedSet.add('learner');
  if (completedChaptersCount >= 4) unlockedSet.add('story_master');
  if (passedLabsCount >= 1) unlockedSet.add('lab_pioneer');
  if (labScoresList.length >= 3 && avgLabScore >= 80) unlockedSet.add('lab_expert');
  if (examScore >= 70) unlockedSet.add('expert');
  if (examScore >= 90 || (labScoresList.length >= 3 && avgLabScore === 100)) unlockedSet.add('combo_master');
  if (progress.dailyStreak >= 3) unlockedSet.add('streak_titan');
  if (progress.bookmarkedFlashcards.length >= 5) unlockedSet.add('bookmark_collector');
  if (progress.timeSpentSeconds >= 900) unlockedSet.add('dedicated_student');

  return ACHIEVEMENTS_LIST.map(ach => ({
    ...ach,
    isUnlocked: unlockedSet.has(ach.id),
  }));
}
