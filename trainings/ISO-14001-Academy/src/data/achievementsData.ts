import { UserProgress } from '../types';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'chapter' | 'quiz' | 'minigame' | 'points' | 'master';
  isUnlocked: (progress: UserProgress) => boolean;
}

export const achievementsList: Achievement[] = [
  {
    id: 'first_steps',
    title: 'First Steps',
    description: 'Complete your very first ISO 14001 simulation chapter.',
    icon: '👣',
    category: 'chapter',
    isUnlocked: (progress) => progress.completedChapters.length >= 1
  },
  {
    id: 'perfect_score',
    title: 'Perfect Score',
    description: 'Achieve a 100% score on any chapter quiz.',
    icon: '🎯',
    category: 'quiz',
    isUnlocked: (progress) => Object.values(progress.chapterScores).some(score => score === 100)
  },
  {
    id: 'fast_learner',
    title: 'Dedicated Learner',
    description: 'Complete at least 3 simulation chapters.',
    icon: '⚡',
    category: 'chapter',
    isUnlocked: (progress) => progress.completedChapters.length >= 3
  },
  {
    id: 'aspect_master',
    title: 'Aspect Guru',
    description: 'Complete the Aspect & Impact Matrix mini-game.',
    icon: '🌱',
    category: 'minigame',
    isUnlocked: (progress) => !!progress.minigamesCompleted?.aspect
  },
  {
    id: 'audit_ace',
    title: 'Audit Detective',
    description: 'Complete the Internal Audit Detective mini-game.',
    icon: '🕵️‍♂️',
    category: 'minigame',
    isUnlocked: (progress) => !!progress.minigamesCompleted?.audit
  },
  {
    id: 'emergency_hero',
    title: 'Spill Responder',
    description: 'Successfully finish the Emergency Spill Drill simulator.',
    icon: '🚨',
    category: 'minigame',
    isUnlocked: (progress) => !!progress.minigamesCompleted?.emergency
  },
  {
    id: 'point_collector',
    title: 'High Scorer',
    description: 'Accumulate a total of 1,000+ points across training.',
    icon: '⭐',
    category: 'points',
    isUnlocked: (progress) => progress.totalPoints >= 1000
  },
  {
    id: 'iso_master',
    title: 'ISO 14001 Master',
    description: 'Complete all 8 simulation chapters and earn certification!',
    icon: '🏆',
    category: 'master',
    isUnlocked: (progress) => progress.completedChapters.length >= 8
  }
];
