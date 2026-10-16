import React, { useState } from 'react';
import { UserProgress, AppView } from '../types';
import { evaluateAchievements } from '../data/achievementsData';
import { 
  Award, 
  Shield, 
  Zap, 
  Sparkles, 
  CheckCircle2, 
  Wrench, 
  BookOpen, 
  Flame, 
  Bookmark, 
  Clock, 
  Lock, 
  Trophy, 
  ArrowRight,
  Star
} from 'lucide-react';

interface AchievementsViewProps {
  progress: UserProgress;
  onSelectView: (view: AppView) => void;
  playSound: (type: 'page' | 'sfx' | 'correct') => void;
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  progress,
  onSelectView,
  playSound,
}) => {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');

  const achievements = evaluateAchievements(progress);
  const unlockedCount = achievements.filter(a => a.isUnlocked).length;
  const totalCount = achievements.length;
  const totalBadgeXp = achievements
    .filter(a => a.isUnlocked)
    .reduce((sum, a) => sum + a.xpReward, 0);

  const filteredAchievements = achievements.filter(a => {
    if (filter === 'unlocked') return a.isUnlocked;
    if (filter === 'locked') return !a.isUnlocked;
    return true;
  });

  const getIcon = (iconName: string, isUnlocked: boolean) => {
    const className = `w-8 h-8 ${isUnlocked ? 'text-black' : 'text-slate-400'}`;
    switch (iconName) {
      case 'Shield': return <Shield className={className} />;
      case 'BookOpen': return <BookOpen className={className} />;
      case 'Award': return <Award className={className} />;
      case 'Wrench': return <Wrench className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'CheckCircle2': return <CheckCircle2 className={className} />;
      case 'Zap': return <Zap className={className} />;
      case 'Flame': return <Flame className={className} />;
      case 'Bookmark': return <Bookmark className={className} />;
      case 'Clock': return <Clock className={className} />;
      default: return <Trophy className={className} />;
    }
  };

  const getTargetView = (id: string): AppView => {
    switch (id) {
      case 'learner':
      case 'story_master':
        return 'chapters';
      case 'lab_pioneer':
      case 'lab_expert':
        return 'labs';
      case 'expert':
      case 'combo_master':
        return 'exam';
      case 'bookmark_collector':
        return 'flashcards';
      default:
        return 'chapters';
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-yellow-300 border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-black text-yellow-300 font-black text-xs px-3 py-1 rounded-lg uppercase">
            <Trophy className="w-4 h-4 text-yellow-300 fill-yellow-300" />
            <span>HERO ACCOMPLISHMENTS & MILESTONES</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-black uppercase tracking-tight">
            HALL OF BADGES & ACHIEVEMENTS
          </h2>

          <p className="font-bold text-black text-xs sm:text-sm max-w-xl">
            Unlock badges by mastering comic story chapters, passing hands-on security labs, completing daily streaks, and acing practice exams!
          </p>
        </div>

        {/* Stats Card */}
        <div className="bg-white border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-6 shrink-0">
          <div className="text-center">
            <span className="text-[10px] font-black text-slate-500 uppercase block">UNLOCKED</span>
            <span className="text-2xl font-black text-black">{unlockedCount} / {totalCount}</span>
          </div>

          <div className="h-8 w-0.5 bg-black" />

          <div className="text-center">
            <span className="text-[10px] font-black text-slate-500 uppercase block">BADGE XP</span>
            <span className="text-2xl font-black text-purple-700">+{totalBadgeXp}</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-3 border-black pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {(['all', 'unlocked', 'locked'] as const).map(f => (
            <button
              key={f}
              onClick={() => {
                setFilter(f);
                playSound('page');
              }}
              className={`px-4 py-1.5 rounded-xl border-2 border-black font-black text-xs uppercase transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                filter === f ? 'bg-amber-300 text-black transform -translate-y-0.5' : 'bg-white hover:bg-slate-100'
              }`}
            >
              {f === 'all' && `ALL BADGES (${totalCount})`}
              {f === 'unlocked' && `UNLOCKED (${unlockedCount})`}
              {f === 'locked' && `LOCKED (${totalCount - unlockedCount})`}
            </button>
          ))}
        </div>

        <span className="hidden sm:inline-block font-black text-xs text-slate-600 uppercase">
          {Math.round((unlockedCount / totalCount) * 100)}% COMPLETED
        </span>
      </div>

      {/* Achievement Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAchievements.map(ach => {
          const isUnlocked = ach.isUnlocked;

          return (
            <div
              key={ach.id}
              className={`border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between transition-all relative overflow-hidden ${
                isUnlocked
                  ? 'bg-white hover:-translate-y-1'
                  : 'bg-slate-100 opacity-90'
              }`}
            >
              {/* Top Row: Icon + Badge status */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div
                  className={`w-14 h-14 rounded-2xl border-3 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                    isUnlocked ? 'bg-amber-300' : 'bg-slate-200'
                  }`}
                >
                  {getIcon(ach.iconName, isUnlocked)}
                </div>

                <div className="flex flex-col items-end gap-1">
                  <span
                    className={`font-black text-[10px] uppercase px-2.5 py-1 rounded-md border-2 border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${
                      isUnlocked
                        ? 'bg-emerald-300 text-black'
                        : 'bg-slate-300 text-slate-700'
                    }`}
                  >
                    {isUnlocked ? '✓ UNLOCKED' : '🔒 LOCKED'}
                  </span>

                  <span className="font-black text-xs text-purple-700 bg-purple-100 border border-purple-400 px-2 py-0.5 rounded">
                    +{ach.xpReward} XP
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-2 mb-4">
                <h3 className={`font-black text-lg uppercase tracking-tight ${isUnlocked ? 'text-black' : 'text-slate-600'}`}>
                  {ach.title}
                </h3>
                <p className={`font-bold text-xs leading-relaxed ${isUnlocked ? 'text-slate-700' : 'text-slate-500'}`}>
                  {ach.description}
                </p>
              </div>

              {/* Action Button if Locked */}
              {!isUnlocked && (
                <button
                  onClick={() => {
                    onSelectView(getTargetView(ach.id));
                    playSound('page');
                  }}
                  className="mt-2 w-full py-2 bg-cyan-300 hover:bg-cyan-200 text-black font-black text-xs uppercase border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-1.5 transition-all"
                >
                  <span>WORK ON BADGE</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              {isUnlocked && (
                <div className="mt-2 text-center text-[11px] font-black text-emerald-700 bg-emerald-50 border border-emerald-300 py-1.5 rounded-lg uppercase">
                  🌟 MILESTONE ACHIEVED!
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
