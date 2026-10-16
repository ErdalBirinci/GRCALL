import React, { useEffect, useState } from 'react';
import { 
  ShieldCheck, 
  Clock, 
  Volume2, 
  VolumeX, 
  Award, 
  Briefcase, 
  BookOpen, 
  User, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { UserProgress, Role } from '../types';
import { formatTimeSpent } from '../utils/storage';
import { comicSound } from '../utils/sound';

interface ComicHeaderProps {
  progress: UserProgress;
  onUpdateProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  onOpenToolbox: () => void;
  onOpenQuickGlossary?: () => void;
  onReset: () => void;
}

export const ComicHeader: React.FC<ComicHeaderProps> = ({
  progress,
  onUpdateProgress,
  onOpenToolbox,
  onOpenQuickGlossary,
  onReset
}) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(progress.userName);

  // Timer interval to track time spent in simulation
  useEffect(() => {
    const timer = setInterval(() => {
      onUpdateProgress(prev => ({
        ...prev,
        timeSpentSeconds: prev.timeSpentSeconds + 1
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, [onUpdateProgress]);

  const toggleSound = () => {
    const newSoundState = !progress.soundEnabled;
    comicSound.enabled = newSoundState;
    if (newSoundState) comicSound.playZap();
    onUpdateProgress(prev => ({ ...prev, soundEnabled: newSoundState }));
  };

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempName.trim()) {
      onUpdateProgress(prev => ({ ...prev, userName: tempName.trim() }));
      comicSound.playSuccess();
    }
    setIsEditingName(false);
  };

  const handleRoleChange = (role: Role) => {
    onUpdateProgress(prev => ({ ...prev, userRole: role }));
    comicSound.playClick();
  };

  const totalProgressPercent = Math.round(
    ((progress.completedModules.length + (progress.auditCompleted ? 1 : 0) + (progress.examCompleted ? 1 : 0)) / 7) * 100
  );

  return (
    <header className="sticky top-0 z-40 bg-yellow-400 border-b-4 border-slate-900 shadow-[0_6px_0_0_#0f172a] text-slate-900 transition-all">
      {/* Top Banner Alert Bar */}
      <div className="bg-slate-900 text-yellow-400 px-4 py-1 text-xs font-black tracking-widest uppercase flex items-center justify-between border-b-2 border-yellow-400">
        <div className="flex items-center gap-2">
          <span className="bg-rose-600 text-white px-2 py-0.5 rounded text-[10px] animate-pulse">LIVE SIMULATION</span>
          <span>ISO/IEC 27701:2019 INTERACTIVE COMIC TRAINING • 45+ MIN INTENSIVE</span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-slate-300 text-[11px]">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-cyan-400" /> Time Spent: <strong className="text-white">{formatTimeSpent(progress.timeSpentSeconds)}</strong>
          </span>
          <span className="text-yellow-400 font-bold">Target: 45m Complete Mastery</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Title Brand & Logo */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-cyan-400 border-3 border-slate-900 rounded-xl shadow-[3px_3px_0_0_#0f172a] flex items-center justify-center transform -rotate-3 hover:rotate-0 transition-transform">
            <ShieldCheck className="w-8 h-8 text-slate-900" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-black italic tracking-tight text-slate-900 drop-shadow-[1px_1px_0_#fff]">
                ISO 27701 MASTER
              </h1>
              <span className="bg-rose-500 text-white text-xs font-black px-2 py-0.5 rounded-full border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] uppercase">
                COMIC EDITION
              </span>
            </div>
            <p className="text-xs font-bold text-slate-800">
              Privacy Information Management System (PIMS) Interactive Academy
            </p>
          </div>
        </div>

        {/* User Info & Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* User Profile Pill */}
          <div className="bg-white border-2 border-slate-900 rounded-lg px-3 py-1.5 shadow-[2px_2px_0_0_#0f172a] flex items-center gap-2">
            <User className="w-4 h-4 text-blue-600" />
            {isEditingName ? (
              <form onSubmit={handleNameSubmit} className="flex items-center gap-1">
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="w-28 text-xs font-bold bg-yellow-100 border border-slate-900 rounded px-1 py-0.5"
                  autoFocus
                />
                <button type="submit" className="text-[10px] bg-emerald-500 text-white font-bold px-1.5 py-0.5 rounded">
                  Save
                </button>
              </form>
            ) : (
              <button 
                onClick={() => setIsEditingName(true)}
                className="text-xs font-black text-slate-900 hover:text-blue-600 hover:underline flex items-center gap-1"
                title="Click to edit candidate name"
              >
                {progress.userName}
                <span className="text-[10px] text-slate-500 font-normal">(edit)</span>
              </button>
            )}
          </div>

          {/* Role Selector Dropdown */}
          <div className="bg-cyan-300 border-2 border-slate-900 rounded-lg px-2 py-1 shadow-[2px_2px_0_0_#0f172a] flex items-center gap-1">
            <Briefcase className="w-3.5 h-3.5 text-slate-900" />
            <select
              value={progress.userRole}
              onChange={(e) => handleRoleChange(e.target.value as Role)}
              className="bg-transparent text-xs font-black text-slate-900 cursor-pointer focus:outline-none"
            >
              <option value="controller">Role: PII Controller</option>
              <option value="processor">Role: PII Processor</option>
              <option value="both">Role: Dual Controller/Processor</option>
              <option value="auditor">Role: ISO Lead Auditor</option>
            </select>
          </div>

          {/* PIMS Toolbox Button */}
          <button
            onClick={() => {
              comicSound.playClick();
              onOpenToolbox();
            }}
            className="bg-purple-400 hover:bg-purple-300 text-slate-900 font-black text-xs px-3 py-1.5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center gap-1.5"
          >
            <BookOpen className="w-4 h-4" />
            <span>PIMS Toolbox</span>
            <span className="bg-slate-900 text-yellow-300 text-[10px] px-1.5 py-0.2 rounded font-bold">ROPA/DPIA</span>
          </button>

          {/* Quick Floating Glossary Button */}
          {onOpenQuickGlossary && (
            <button
              onClick={() => {
                comicSound.playClick();
                onOpenQuickGlossary();
              }}
              className="bg-amber-400 hover:bg-amber-300 text-slate-900 font-black text-xs px-3 py-1.5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center gap-1.5"
              title="Open Quick Glossary Floating Search"
            >
              <Sparkles className="w-4 h-4 text-purple-700" />
              <span>Quick Glossary</span>
            </button>
          )}

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className={`p-1.5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a] font-bold ${
              progress.soundEnabled ? 'bg-emerald-400 text-slate-900' : 'bg-slate-300 text-slate-600'
            }`}
            title={progress.soundEnabled ? 'Mute Sound Effects' : 'Enable Sound Effects'}
          >
            {progress.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Reset Progress */}
          <button
            onClick={onReset}
            className="p-1.5 bg-rose-200 hover:bg-rose-300 text-slate-900 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0_0_#0f172a]"
            title="Reset All Simulation Progress"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Course Progress Bar */}
      <div className="bg-slate-900 px-4 py-1.5 border-t-2 border-slate-900 flex items-center justify-between text-white text-xs">
        <div className="flex items-center gap-3 w-full max-w-3xl">
          <span className="font-black text-yellow-400 uppercase tracking-wider text-[11px] flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Simulation Progress: {totalProgressPercent}%
          </span>
          <div className="flex-1 bg-slate-800 h-3 rounded-full overflow-hidden border border-slate-700 p-0.5">
            <div 
              className="bg-gradient-to-r from-cyan-400 via-yellow-400 to-emerald-400 h-full rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
              style={{ width: `${totalProgressPercent}%` }}
            />
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4 text-[11px] font-bold">
          <span className="text-cyan-300">
            Completed: {progress.completedModules.length}/5 Modules
          </span>
          <span className="text-emerald-300">
            Audit: {progress.auditCompleted ? 'PASSED' : 'PENDING'}
          </span>
          <span className="text-amber-300">
            Exam: {progress.examCompleted ? `${progress.examScore}%` : 'LOCKED'}
          </span>
        </div>
      </div>
    </header>
  );
};
