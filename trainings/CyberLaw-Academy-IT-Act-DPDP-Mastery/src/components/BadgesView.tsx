import React from 'react';
import { Badge } from '../types';
import { Award, ShieldAlert, Target, Lock, UserCheck, CheckCircle2, Crown, ArrowLeft } from 'lucide-react';

interface BadgesViewProps {
  badges: Badge[];
  onBackToHome: () => void;
}

export const BadgesView: React.FC<BadgesViewProps> = ({ badges, onBackToHome }) => {
  const getBadgeIcon = (iconName: string, unlocked: boolean) => {
    const color = unlocked ? 'text-amber-500' : 'text-slate-400';
    switch (iconName) {
      case 'ShieldAlert': return <ShieldAlert className={`w-8 h-8 ${color}`} />;
      case 'Target': return <Target className={`w-8 h-8 ${color}`} />;
      case 'Lock': return <Lock className={`w-8 h-8 ${color}`} />;
      case 'UserCheck': return <UserCheck className={`w-8 h-8 ${color}`} />;
      case 'CheckCircle2': return <CheckCircle2 className={`w-8 h-8 ${color}`} />;
      case 'Scale': return <Crown className={`w-8 h-8 ${color}`} />;
      case 'Award': return <Award className={`w-8 h-8 ${color}`} />;
      case 'Crown': return <Crown className={`w-8 h-8 ${color}`} />;
      default: return <Award className={`w-8 h-8 ${color}`} />;
    }
  };

  const unlockedCount = badges.filter(b => b.unlocked).length;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToHome}
          className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold px-4 py-2 rounded-xl border-2 border-black shadow-[3px_3px_0_0_#000] flex items-center gap-2 hover:bg-amber-100 transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="bg-yellow-400 text-black font-black px-4 py-1.5 rounded-lg border-2 border-black text-sm uppercase shadow-[2px_2px_0_0_#000]">
          Badges Unlocked: {unlockedCount} / {badges.length}
        </div>
      </div>

      <div className="bg-amber-100 dark:bg-slate-900 border-4 border-black rounded-3xl p-6 md:p-8 shadow-[8px_8px_0_0_#000] space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-yellow-400 border-3 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0_0_#000]">
            <Award className="w-7 h-7 text-black" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black font-serif text-slate-900 dark:text-white uppercase">
              CyberLaw Achievement Badges
            </h1>
            <p className="text-sm font-bold text-amber-800 dark:text-amber-400">
              Collect all badges by completing comic issues, quizzes, and boardroom audits.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {badges.map((badge) => (
          <div
            key={badge.id}
            className={`border-3 border-black rounded-2xl p-6 flex flex-col items-center text-center space-y-4 shadow-[6px_6px_0_0_#000] transition-all ${
              badge.unlocked
                ? 'bg-amber-50 dark:bg-slate-900 ring-2 ring-yellow-400'
                : 'bg-slate-100 dark:bg-slate-800/50 opacity-60 grayscale'
            }`}
          >
            <div className={`w-16 h-16 rounded-2xl border-3 border-black flex items-center justify-center shadow-[3px_3px_0_0_#000] ${
              badge.unlocked ? 'bg-yellow-300' : 'bg-slate-300 dark:bg-slate-700'
            }`}>
              {getBadgeIcon(badge.icon, badge.unlocked)}
            </div>

            <div className="space-y-1">
              <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded border ${
                badge.unlocked ? 'bg-black text-yellow-400 border-black' : 'bg-slate-300 text-slate-700 border-slate-500'
              }`}>
                {badge.unlocked ? 'Unlocked' : 'Locked'}
              </span>
              <h3 className="text-lg font-black font-serif text-slate-900 dark:text-white pt-1">
                {badge.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                {badge.description}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
