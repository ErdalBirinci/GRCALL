import React from 'react';
import { AppMode, UserProgress } from '../types';
import { getUserRankInfo } from '../utils/rankUtils';
import { BookOpen, ShieldCheck, Award, Calculator, Layers, FileCheck, RotateCcw, Flame, Compass, Trophy, Library } from 'lucide-react';

interface Props {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  progress: UserProgress;
  onOpenBadges: () => void;
  onOpenDailyMission: () => void;
  onOpenRankModal: () => void;
  onOpenGlossary: () => void;
  onResetProgress: () => void;
}

export const Header: React.FC<Props> = ({
  mode,
  setMode,
  progress,
  onOpenBadges,
  onOpenDailyMission,
  onOpenRankModal,
  onOpenGlossary,
  onResetProgress,
}) => {
  const todayStr = new Date().toISOString().split('T')[0];
  const isCompletedToday =
    progress.dailyMissionState?.completedToday &&
    progress.dailyMissionState?.lastCompletedDate === todayStr;
  const streak = progress.dailyMissionState?.currentStreak || 0;
  const rankInfo = getUserRankInfo(progress);

  const navItems: { id: AppMode; label: string; icon: React.ReactNode; badgeCount?: number }[] = [
    { id: 'quest', label: 'Graphic Quest', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'audit', label: 'Audit Simulator', icon: <ShieldCheck className="w-5 h-5" /> },
    { id: 'map', label: 'Proficiency Map', icon: <Compass className="w-5 h-5" /> },
    { id: 'clauses', label: 'ISO Standard', icon: <Layers className="w-5 h-5" /> },
    { id: 'calculators', label: 'ITSM Lab', icon: <Calculator className="w-5 h-5" /> },
    { id: 'flashcards', label: 'Flashcards', icon: <FileCheck className="w-5 h-5" /> },
    { id: 'exam', label: 'Cert Exam', icon: <Award className="w-5 h-5" /> },
  ];

  return (
    <header className="bg-yellow-400 border-b-4 border-black sticky top-0 z-30 shadow-[0_4px_0_0_#000]">
      <div className="max-w-7xl mx-auto px-4 py-3">
        {/* Top Brand Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-3 border-b-2 border-black">
          <div className="flex items-center gap-3">
            <div className="bg-black text-yellow-400 px-3 py-1 font-black text-xl rounded-lg transform -rotate-2 border-2 border-white shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
              ISO 20000-1
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black uppercase tracking-wide text-black drop-shadow-[1px_1px_0px_#fff]">
                Service Management Quest
              </h1>
              <p className="text-xs font-bold text-black/80">
                100% Standalone Simulation & Certification Masterclass
              </p>
            </div>
          </div>

          {/* Stats & Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Progression Rank Badge Button */}
            <button
              onClick={onOpenRankModal}
              className="bg-black hover:bg-slate-900 text-yellow-300 font-black border-2 border-white rounded-xl px-3 py-1.5 shadow-[2px_2px_0px_0px_#000] transition-transform active:translate-y-0.5 flex items-center gap-2 text-xs"
            >
              <span className="text-base">{rankInfo.currentRank.icon}</span>
              <div className="text-left leading-none">
                <span className="text-[10px] font-black uppercase text-yellow-400 block">Lvl {rankInfo.currentRank.level} Rank</span>
                <span className="text-xs font-black text-white">{rankInfo.currentRank.shortTitle}</span>
              </div>
            </button>

            {/* Daily Mission Button */}
            <button
              onClick={onOpenDailyMission}
              className={`font-black border-2 border-black rounded-xl px-3 py-1.5 shadow-[2px_2px_0px_0px_#000] transition-transform active:translate-y-0.5 flex items-center gap-2 text-xs relative ${
                isCompletedToday
                  ? 'bg-emerald-300 text-black hover:bg-emerald-400'
                  : 'bg-orange-400 text-black hover:bg-orange-300 animate-bounce'
              }`}
            >
              <Flame className="w-4 h-4 fill-yellow-200 text-orange-900" />
              <span>Daily Mission</span>
              <span className="bg-black text-yellow-300 rounded-full px-1.5 py-0.2 text-[10px] font-black">
                {streak}🔥
              </span>
              {!isCompletedToday && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border-2 border-black rounded-full animate-ping" />
              )}
            </button>

            {/* ITSM Glossary Button */}
            <button
              onClick={onOpenGlossary}
              className="bg-purple-300 hover:bg-purple-400 text-black font-black border-2 border-black rounded-xl px-3 py-1.5 shadow-[2px_2px_0px_0px_#000] transition-transform active:translate-y-0.5 flex items-center gap-2 text-xs"
              title="Open ISO 20000-1 Terms & Acronym Glossary Drawer"
            >
              <Library className="w-4 h-4 text-purple-950" />
              <span>ITSM Glossary</span>
            </button>

            {/* SMS Health Meter */}
            <div className="bg-white border-2 border-black rounded-xl px-3 py-1.5 shadow-[2px_2px_0px_0px_#000] flex items-center gap-2">
              <span className="text-xs font-black text-black uppercase">SMS Health</span>
              <div className="w-20 bg-gray-200 h-3.5 rounded-full border border-black overflow-hidden relative">
                <div
                  className={`h-full transition-all duration-500 ${
                    progress.smsHealth >= 80
                      ? 'bg-emerald-500'
                      : progress.smsHealth >= 50
                      ? 'bg-amber-400'
                      : 'bg-red-500'
                  }`}
                  style={{ width: `${progress.smsHealth}%` }}
                />
              </div>
              <span className="text-xs font-black text-black">{progress.smsHealth}%</span>
            </div>

            {/* Audit Readiness */}
            <div className="bg-cyan-200 border-2 border-black rounded-xl px-3 py-1.5 shadow-[2px_2px_0px_0px_#000] flex items-center gap-2">
              <span className="text-xs font-black text-black uppercase">Audit Score</span>
              <span className="text-sm font-black text-cyan-900">{progress.auditReadiness}/100</span>
            </div>

            {/* Badges Button */}
            <button
              onClick={onOpenBadges}
              className="bg-purple-300 hover:bg-purple-400 text-black font-black border-2 border-black rounded-xl px-3 py-1.5 shadow-[2px_2px_0px_0px_#000] transition-transform active:translate-y-0.5 flex items-center gap-1.5 text-xs"
            >
              <span>🏆 Badges</span>
              <span className="bg-black text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px]">
                {progress.unlockedBadges.length}
              </span>
            </button>

            {/* Reset Progress */}
            <button
              onClick={onResetProgress}
              title="Reset Simulation Progress"
              className="bg-red-200 hover:bg-red-300 border-2 border-black p-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000] text-black transition-transform active:translate-y-0.5"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-2 pt-3 overflow-x-auto pb-1 scrollbar-none">
          {navItems.map((item) => {
            const isActive = mode === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setMode(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 font-black text-xs md:text-sm whitespace-nowrap transition-all shadow-[2px_2px_0px_0px_#000] ${
                  isActive
                    ? 'bg-black text-yellow-400 border-black translate-y-[-2px]'
                    : 'bg-white text-black border-black hover:bg-yellow-100'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
