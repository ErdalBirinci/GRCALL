import React, { useState } from 'react';
import { Shield, BookOpen, Clock, Award, Search, FileText, Activity, HelpCircle, FileCheck, RefreshCw, Volume2, VolumeX, BarChart3, Target, ShieldAlert, Sparkles, Layers } from 'lucide-react';
import { UserProgress } from '../types';
import { soundFx } from '../utils/soundEffects';

interface HeaderProps {
  progress: UserProgress;
  activeTab: 'chapters' | 'workbench' | 'e8' | 'ism' | 'cases' | 'exam';
  setActiveTab: (tab: 'chapters' | 'workbench' | 'e8' | 'ism' | 'cases' | 'exam') => void;
  onOpenGlossary: () => void;
  onOpenNotes: () => void;
  onOpenReport: () => void;
  onOpenFlashcards: () => void;
  onOpenThreatCanvas: () => void;
  onOpenEvidenceGame: () => void;
  onOpenAnalytics: () => void;
  onOpenIncidentPlaybook: () => void;
  onResetProgress: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  progress,
  activeTab,
  setActiveTab,
  onOpenGlossary,
  onOpenNotes,
  onOpenReport,
  onOpenFlashcards,
  onOpenThreatCanvas,
  onOpenEvidenceGame,
  onOpenAnalytics,
  onOpenIncidentPlaybook,
  onResetProgress
}) => {
  const [isMuted, setIsMuted] = useState(soundFx.getMuted());

  const toggleMute = () => {
    const nextMute = !isMuted;
    soundFx.setMuted(nextMute);
    setIsMuted(nextMute);
    if (!nextMute) soundFx.playClick();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
  };

  return (
    <header className="bg-slate-900 text-white border-b-4 border-amber-400 sticky top-0 z-30 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 py-3">
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black comic-border shadow-md">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-black text-lg md:text-xl tracking-tight text-amber-400">
                  IRAP & ISM Cyber Simulator
                </h1>
                <span className="bg-cyan-500 text-slate-950 text-[10px] font-black uppercase px-2 py-0.5 rounded-md comic-border">
                  ASD / ACSC Aligned
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium hidden sm:block">
                Infosec Registered Assessors Program (Australia) 45+ Min Comic Training
              </p>
            </div>
          </div>

          {/* User Metrics & Quick Controls */}
          <div className="flex items-center gap-2 text-xs md:text-sm font-bold flex-wrap justify-center">
            {/* Active Training Timer */}
            <div className="flex items-center gap-1.5 bg-slate-800 px-2.5 py-1.5 rounded-lg border border-slate-700 text-cyan-300">
              <Clock className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>{formatTime(progress.timeSpentSeconds)}</span>
            </div>

            {/* Score */}
            <div className="flex items-center gap-1.5 bg-slate-800 px-2.5 py-1.5 rounded-lg border border-slate-700 text-amber-300">
              <Award className="w-4 h-4 text-amber-400" />
              <span>{progress.totalScore} pts</span>
            </div>

            {/* Audio Toggle */}
            <button
              onClick={toggleMute}
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                isMuted ? 'bg-slate-800 text-slate-500 border-slate-700' : 'bg-amber-400 text-slate-950 border-slate-900 font-black'
              }`}
              title={isMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {/* Quick Action Tools Bar */}
            <button
              onClick={onOpenReport}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-900 font-black transition-colors flex items-center gap-1 cursor-pointer"
              title="Generate Official SAR Report"
            >
              <FileCheck className="w-4 h-4" />
              <span className="hidden lg:inline text-xs">SAR Report</span>
            </button>

            <button
              onClick={onOpenFlashcards}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1.5 rounded-lg border border-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
              title="Flashcards Mode"
            >
              <Layers className="w-4 h-4 text-amber-400" />
              <span className="hidden lg:inline text-xs">Flashcards</span>
            </button>

            <button
              onClick={onOpenThreatCanvas}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1.5 rounded-lg border border-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
              title="Threat Attack Chain Canvas"
            >
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span className="hidden lg:inline text-xs">Threat Matrix</span>
            </button>

            <button
              onClick={onOpenEvidenceGame}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1.5 rounded-lg border border-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
              title="Rapid Audit Evidence Matcher"
            >
              <Target className="w-4 h-4 text-emerald-400" />
              <span className="hidden lg:inline text-xs">Evidence Game</span>
            </button>

            <button
              onClick={onOpenIncidentPlaybook}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1.5 rounded-lg border border-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
              title="ACSC Incident Decision Tree"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="hidden lg:inline text-xs">IR Playbook</span>
            </button>

            <button
              onClick={onOpenAnalytics}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1.5 rounded-lg border border-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
              title="Competency Radar Analytics"
            >
              <BarChart3 className="w-4 h-4 text-purple-400" />
              <span className="hidden lg:inline text-xs">Analytics</span>
            </button>

            {/* Glossary Button */}
            <button
              onClick={onOpenGlossary}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1.5 rounded-lg border border-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
              title="Australian Infosec Acronym Glossary"
            >
              <HelpCircle className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline text-xs">Glossary</span>
            </button>

            {/* Notes Button */}
            <button
              onClick={onOpenNotes}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1.5 rounded-lg border border-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
              title="Assessor Notebook"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              <span className="hidden sm:inline text-xs">Notes</span>
            </button>

            {/* Reset Progress Button */}
            <button
              onClick={onResetProgress}
              className="bg-slate-800 hover:bg-rose-900 text-slate-400 hover:text-white p-1.5 rounded-lg border border-slate-700 transition-colors cursor-pointer"
              title="Reset Simulator Progress"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <nav className="flex items-center gap-1 md:gap-2 pt-2.5 overflow-x-auto scrollbar-none text-xs md:text-sm font-bold">
          <button
            onClick={() => setActiveTab('chapters')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'chapters'
                ? 'bg-amber-400 text-slate-950 font-black comic-border shadow-md'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Storyline Chapters</span>
          </button>

          <button
            onClick={() => setActiveTab('workbench')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'workbench'
                ? 'bg-amber-400 text-slate-950 font-black comic-border shadow-md'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>Audit Workbench</span>
          </button>

          <button
            onClick={() => setActiveTab('e8')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'e8'
                ? 'bg-amber-400 text-slate-950 font-black comic-border shadow-md'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>E8 Evaluator</span>
          </button>

          <button
            onClick={() => setActiveTab('ism')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'ism'
                ? 'bg-amber-400 text-slate-950 font-black comic-border shadow-md'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>ISM Controls Matrix</span>
          </button>

          <button
            onClick={() => setActiveTab('cases')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'cases'
                ? 'bg-amber-400 text-slate-950 font-black comic-border shadow-md'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Gov Missions</span>
          </button>

          <button
            onClick={() => setActiveTab('exam')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'exam'
                ? 'bg-rose-500 text-white font-black comic-border shadow-md'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
            }`}
          >
            <FileCheck className="w-4 h-4 text-amber-300" />
            <span>IRAP Master Exam</span>
          </button>
        </nav>
      </div>
    </header>
  );
};

