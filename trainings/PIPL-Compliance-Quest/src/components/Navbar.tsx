import React from 'react';
import { ShieldCheck, BookOpen, Calculator, Award, FileSpreadsheet, Sparkles, Volume2, VolumeX, HelpCircle, Briefcase, Zap, Clock, CheckSquare, BarChart2 } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  xp: number;
  complianceScore: number;
  timeSpentSeconds: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenAchievements: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  xp,
  complianceScore,
  timeSpentSeconds,
  soundEnabled,
  onToggleSound,
  onOpenAchievements,
}) => {
  // Format seconds into MM:SS or HH:MM:SS
  const formatTime = (secs: number) => {
    const hours = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m ${s < 10 ? '0' : ''}${s}s`;
    }
    return `${mins}m ${s < 10 ? '0' : ''}${s}s`;
  };

  return (
    <header className="sticky top-0 z-50 bg-amber-50/95 backdrop-blur border-b-3 border-black shadow-[0_4px_0_0_rgba(0,0,0,1)] select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Logo & Title */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setActiveTab('chapters')}
          >
            <div className="w-10 h-10 rounded-xl bg-red-600 border-2 border-black flex items-center justify-center text-white shadow-[2px_2px_0_0_rgba(0,0,0,1)] group-hover:rotate-6 transition-transform">
              <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-lg tracking-tight text-slate-900 leading-none">
                  PIPL MASTER QUEST
                </span>
                <span className="bg-yellow-300 text-black border border-black px-1.5 py-0.5 text-[10px] font-black uppercase rounded shadow-[1px_1px_0_0_rgba(0,0,0,1)]">
                  SIMULATION
                </span>
              </div>
              <div className="text-[11px] font-bold text-slate-600 tracking-wide">
                China Personal Information Protection Law
              </div>
            </div>
          </div>

          {/* Gamification Stats: XP, Compliance Score, Time Spent */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            {/* Active Learning Time Counter */}
            <div 
              className="flex items-center gap-1.5 bg-slate-900 text-amber-300 px-2.5 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-xs font-black"
              title="Active simulation time. Aim for at least 45 minutes of thorough study!"
            >
              <Clock className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>{formatTime(timeSpentSeconds)}</span>
              {timeSpentSeconds >= 2700 && (
                <span className="ml-1 bg-emerald-500 text-white text-[9px] px-1 rounded font-black">45M+ MET</span>
              )}
            </div>

            {/* XP Counter */}
            <div className="flex items-center gap-1.5 bg-yellow-300 text-black px-2.5 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-xs font-black">
              <Zap className="w-3.5 h-3.5 text-orange-600 fill-orange-500" />
              <span>{xp} XP</span>
            </div>

            {/* Compliance Health Score */}
            <div className="flex items-center gap-1.5 bg-white text-slate-900 px-2.5 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-xs font-black">
              <span className="text-[10px] text-slate-500 uppercase font-bold">Health:</span>
              <div className="w-12 h-3 bg-slate-200 rounded-full border border-black overflow-hidden relative">
                <div 
                  className={`h-full transition-all duration-500 ${
                    complianceScore >= 80 ? 'bg-emerald-500' : complianceScore >= 50 ? 'bg-amber-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${Math.min(100, Math.max(0, complianceScore))}%` }}
                />
              </div>
              <span>{complianceScore}%</span>
            </div>

            {/* Mute/Unmute Audio */}
            <button
              onClick={onToggleSound}
              className="p-1.5 bg-white rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-slate-100 transition-colors"
              title={soundEnabled ? 'Mute Retro Sound Effects' : 'Enable Retro Sound Effects'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            </button>

            {/* Achievements Modal Trigger */}
            <button
              onClick={onOpenAchievements}
              className="flex items-center gap-1 bg-purple-500 hover:bg-purple-600 text-white px-2.5 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] text-xs font-black transition-colors"
            >
              <Award className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Badges</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 mt-3 overflow-x-auto pb-1 scrollbar-none border-t border-slate-200 pt-2">
          {[
            { id: 'chapters', label: 'Storyline', icon: BookOpen, badge: '6 Ch' },
            { id: 'cases', label: 'Case Simulator', icon: Briefcase, badge: '8 Cases' },
            { id: 'calculator', label: 'Cross-Border Tool', icon: Calculator },
            { id: 'pipia', label: 'PIPIA Builder', icon: FileSpreadsheet },
            { id: 'penalties', label: 'Penalty Calc', icon: Calculator, badge: 'Art 66' },
            { id: 'kanban', label: 'Action Kanban', icon: CheckSquare, badge: 'Tasks' },
            { id: 'analytics', label: 'Analytics', icon: BarChart2, badge: 'Stats' },
            { id: 'gdpr', label: 'PIPL vs GDPR', icon: Sparkles },
            { id: 'articles', label: 'Articles & Law', icon: HelpCircle, badge: '1-74' },
            { id: 'exam', label: 'Master Exam', icon: Award, highlight: true },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  soundFx.playPageTurn();
                  setActiveTab(tab.id);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-black font-extrabold text-xs whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-red-600 text-white shadow-[3px_3px_0_0_rgba(0,0,0,1)] -translate-y-0.5'
                    : tab.highlight
                    ? 'bg-amber-300 text-slate-900 shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-amber-400'
                    : 'bg-white text-slate-700 shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[9px] px-1 rounded font-black border border-black ${isActive ? 'bg-white text-black' : 'bg-slate-100 text-slate-700'}`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
