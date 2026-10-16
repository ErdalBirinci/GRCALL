import React from 'react';
import { PlayerState } from '../types';
import { Shield, Clock, Award, BookOpen, Layers, Target, Network, Crown, User, RefreshCw, Zap, Flame } from 'lucide-react';

interface Props {
  playerState: PlayerState;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onOpenProfile: () => void;
  onResetProgress: () => void;
}

export const HeaderNavbar: React.FC<Props> = ({
  playerState,
  activeTab,
  onTabChange,
  onOpenProfile,
  onResetProgress,
}) => {
  const formatTime = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;

    if (hrs > 0) {
      return `${hrs}h ${mins.toString().padStart(2, '0')}m ${secs.toString().padStart(2, '0')}s`;
    }
    return `${mins.toString().padStart(2, '0')}m ${secs.toString().padStart(2, '0')}s`;
  };

  const isMarathonActive = playerState.timeSpentSeconds >= 2700; // 45 minutes = 2700s

  const navItems = [
    { id: 'episodes', label: 'EPISODES', icon: BookOpen, bg: 'bg-yellow-400' },
    { id: 'daily_mission', label: 'DAILY MISSION', icon: Zap, bg: 'bg-amber-300' },
    { id: 'career_paths', label: 'CAREER PATHS', icon: Award, bg: 'bg-purple-300' },
    { id: 'quick_ref', label: 'QUICK REFERENCE', icon: BookOpen, bg: 'bg-teal-300' },
    { id: 'tier_calc', label: 'TIER CALCULATOR', icon: Layers, bg: 'bg-cyan-400' },
    { id: 'risk_matrix', label: 'RISK MATRIX', icon: Target, bg: 'bg-purple-400' },
    { id: 'network_seg', label: 'NETWORK SEGMENTER', icon: Network, bg: 'bg-indigo-400' },
    { id: 'control_matrix', label: 'CONTROL MATRIX', icon: Shield, bg: 'bg-blue-400' },
    { id: 'badges', label: 'BADGES', icon: Award, bg: 'bg-pink-400' },
    { id: 'final_exam', label: 'FINAL EXAM', icon: Crown, bg: 'bg-emerald-400' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b-4 border-black shadow-md">
      {/* Top Banner Row */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand Title */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onTabChange('episodes')}>
          <div className="w-12 h-12 bg-yellow-400 rounded-2xl border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] rotate-[-3deg]">
            <Shield className="w-7 h-7 text-black" />
          </div>
          <div>
            <h1 className="font-app-header text-2xl sm:text-3xl text-black tracking-wide leading-none flex items-center gap-2">
              NESA UAE <span className="bg-black text-yellow-300 px-2 py-0.5 rounded text-xl border border-yellow-400">CYBER GUARDIAN</span>
            </h1>
            <p className="font-sans-ui text-xs font-bold text-gray-700">
              Information Assurance Standards (IAS) Story Training Simulator
            </p>
          </div>
        </div>

        {/* Player Stats & Timer Bar */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Daily Streak Indicator */}
          <button
            onClick={() => onTabChange('daily_mission')}
            className="app-btn bg-rose-500 text-white px-3 py-1.5 rounded-xl border-2 border-black font-app-header text-sm flex items-center gap-1.5 hover:bg-rose-600 transition"
          >
            <Flame className="w-4 h-4 fill-amber-300 text-amber-300 animate-bounce" />
            <span>STREAK: {playerState.dailyStreak || 0}d</span>
          </button>

          {/* Time Spent Counter */}
          <div
            className={`app-panel px-3 py-1.5 rounded-xl border-2 border-black font-app-header text-sm flex items-center gap-1.5 ${
              isMarathonActive ? 'bg-pink-400 text-black' : 'bg-yellow-100 text-black'
            }`}
          >
            <Clock className="w-4 h-4 animate-spin" />
            <span>SESSION: {formatTime(playerState.timeSpentSeconds)}</span>
            {isMarathonActive && (
              <span className="bg-black text-yellow-300 text-[10px] px-1 rounded">
                45M MARATHON!
              </span>
            )}
          </div>

          {/* Tier Badge */}
          <div className="app-panel bg-amber-400 text-black px-3 py-1.5 rounded-xl border-2 border-black font-app-header text-sm">
            TIER: {playerState.assignedTier}
          </div>

          {/* Level & XP */}
          <div className="app-panel bg-cyan-400 text-black px-3 py-1.5 rounded-xl border-2 border-black font-app-header text-sm">
            LVL {playerState.level} ({playerState.xp} XP)
          </div>

          {/* Profile Trigger */}
          <button
            onClick={onOpenProfile}
            className="app-btn bg-black text-yellow-300 px-3 py-1.5 rounded-xl text-sm flex items-center gap-1 font-bold"
          >
            <User className="w-4 h-4" /> {playerState.name || 'Guardian'}
          </button>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="bg-yellow-50 border-t-2 border-black overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-2 min-w-max">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`app-btn px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition ${
                  isActive
                    ? `${item.bg} text-black border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] scale-105`
                    : 'bg-white text-black hover:bg-yellow-200 border-2 border-black'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
