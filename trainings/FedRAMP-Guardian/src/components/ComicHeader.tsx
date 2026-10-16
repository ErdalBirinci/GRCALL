import React from 'react';
import { UserProgress } from '../types';
import { Shield, BookOpen, Volume2, VolumeX, Award, Clock, Calculator, HelpCircle, Flame, Database, GitFork } from 'lucide-react';

interface Props {
  progress: UserProgress;
  onToggleMute: () => void;
  onOpenGlossary: () => void;
  onOpenPOAMCalculator: () => void;
  onOpenBadges: () => void;
  onOpenCertificate: () => void;
  onOpenVault: () => void;
  onOpenDecisionTree: () => void;
  onResetProgress: () => void;
}

export const ComicHeader: React.FC<Props> = ({
  progress,
  onToggleMute,
  onOpenGlossary,
  onOpenPOAMCalculator,
  onOpenBadges,
  onOpenCertificate,
  onOpenVault,
  onOpenDecisionTree,
  onResetProgress
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
  };

  return (
    <header className="bg-amber-300 border-b-4 border-black px-4 py-3 sticky top-0 z-40 shadow-[0px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* LOGO & ISSUE # */}
        <div className="flex items-center gap-3">
          <div className="bg-sky-400 border-2 border-black p-2 rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center">
            <Shield className="w-6 h-6 text-slate-900" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-comic text-2xl text-slate-900 tracking-wide">
                FEDRAMP GUARDIAN
              </span>
              <span className="bg-rose-500 text-white font-display text-xs px-2 py-0.5 rounded border border-black uppercase font-bold">
                OFFICIAL SIMULATION
              </span>
            </div>
            <p className="text-xs font-sans font-bold text-slate-800">
              Interactive Masterclass • Issue #{progress.currentEpisodeId}
            </p>
          </div>
        </div>

        {/* METRICS & TIMERS */}
        <div className="flex items-center gap-2 sm:gap-4 font-sans text-xs sm:text-sm font-bold">
          {/* Security Score Badge */}
          <div className="bg-white border-2 border-black px-3 py-1.5 rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-500" />
            <span className="text-slate-700 hidden sm:inline">STANCE SCORE:</span>
            <span className="text-black font-mono font-extrabold text-sm">{progress.securityScore} PTS</span>
          </div>

          {/* Daily Streak Badge */}
          {(progress.dailyMissionStreak || 0) > 0 && (
            <div className="bg-white border-2 border-black px-2.5 py-1.5 rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1">
              <Flame className="w-4 h-4 text-rose-600 fill-rose-500 animate-pulse" />
              <span className="text-black font-mono font-extrabold text-xs">{progress.dailyMissionStreak}D STREAK</span>
            </div>
          )}

          {/* Time Spent */}
          <div className="bg-white border-2 border-black px-3 py-1.5 rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-sky-600" />
            <span className="text-slate-700 hidden sm:inline">TIME:</span>
            <span className="text-black font-mono font-extrabold">{formatTime(progress.totalTimeSpentSeconds)}</span>
          </div>

          {/* Audio Toggle */}
          <button
            onClick={onToggleMute}
            className="bg-white hover:bg-slate-100 border-2 border-black p-1.5 rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-slate-900"
            title={progress.soundMuted ? 'Unmute Comic Sounds' : 'Mute Comic Sounds'}
          >
            {progress.soundMuted ? <VolumeX className="w-5 h-5 text-rose-600" /> : <Volume2 className="w-5 h-5 text-emerald-600" />}
          </button>
        </div>

        {/* UTILITY ACTION BUTTONS */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenDecisionTree}
            className="comic-btn bg-yellow-400 hover:bg-yellow-300 text-black px-3 py-1.5 rounded text-xs flex items-center gap-1 font-extrabold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            <GitFork className="w-4 h-4 text-slate-900" /> DECISION TREE
          </button>

          <button
            onClick={onOpenVault}
            className="comic-btn bg-rose-400 hover:bg-rose-300 text-black px-3 py-1.5 rounded text-xs flex items-center gap-1 font-extrabold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            <Database className="w-4 h-4 text-slate-900" /> VAULT
          </button>

          <button
            onClick={onOpenBadges}
            className="comic-btn bg-amber-400 hover:bg-amber-300 text-black px-3 py-1.5 rounded text-xs flex items-center gap-1 font-bold"
          >
            <Award className="w-4 h-4 text-slate-900" /> BADGES ({progress.badges.length})
          </button>

          <button
            onClick={onOpenGlossary}
            className="comic-btn bg-cyan-300 hover:bg-cyan-200 text-black px-3 py-1.5 rounded text-xs flex items-center gap-1"
          >
            <BookOpen className="w-4 h-4" /> CODEX & NIST
          </button>

          <button
            onClick={onOpenPOAMCalculator}
            className="comic-btn bg-emerald-300 hover:bg-emerald-200 text-black px-3 py-1.5 rounded text-xs flex items-center gap-1"
          >
            <Calculator className="w-4 h-4" /> POA&M SLA
          </button>

          {progress.examCompleted && (
            <button
              onClick={onOpenCertificate}
              className="comic-btn bg-yellow-400 hover:bg-yellow-300 text-black px-3 py-1.5 rounded text-xs flex items-center gap-1 animate-bounce"
            >
              <Award className="w-4 h-4 text-amber-700" /> CERTIFICATE
            </button>
          )}

          <button
            onClick={onResetProgress}
            className="text-xs text-slate-700 hover:underline font-bold px-2"
            title="Reset simulation progress"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
