import React from 'react';
import {
  ShieldAlert,
  FileCheck,
  Lock,
  Siren,
  PhoneOff,
  Scale,
  Cpu,
  Award,
  Play,
  CheckCircle2,
  Clock,
  Sparkles,
  BookOpen,
  Layers,
  ChevronRight,
  ShieldCheck,
  Calculator,
  AlertOctagon,
  PhoneCall,
  EyeOff,
  BarChart3,
  FileText
} from 'lucide-react';
import { UserProgress, EpisodeId } from '../types';
import { ALL_EPISODES } from '../data/episodes';
import { ALL_BADGES } from '../data/badges';
import { soundManager } from '../utils/soundEffects';

interface ProgressDashboardProps {
  progress: UserProgress;
  onSelectEpisode: (id: EpisodeId) => void;
  onOpenExam: () => void;
  onOpenReference: () => void;
  onOpenFlashcards: () => void;
  onOpenCertificate: () => void;
  onOpenCalculator: () => void;
  onOpenBreachSimulator: () => void;
  onOpenDncSimulator: () => void;
  onOpenRedactionLab: () => void;
  onOpenDpiaWizard: () => void;
  onOpenAnalytics: () => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  progress,
  onSelectEpisode,
  onOpenExam,
  onOpenReference,
  onOpenFlashcards,
  onOpenCertificate,
  onOpenCalculator,
  onOpenBreachSimulator,
  onOpenDncSimulator,
  onOpenRedactionLab,
  onOpenDpiaWizard,
  onOpenAnalytics,
}) => {
  const totalEpisodes = ALL_EPISODES.length - 1; // 7 training episodes + 1 exam
  const completedCount = progress.completedEpisodes.length;
  const progressPercent = Math.round((completedCount / totalEpisodes) * 100);

  const renderIcon = (name: string) => {
    switch (name) {
      case 'ShieldAlert':
        return <ShieldAlert className="w-6 h-6 text-amber-600" />;
      case 'FileCheck':
        return <FileCheck className="w-6 h-6 text-emerald-600" />;
      case 'Lock':
        return <Lock className="w-6 h-6 text-blue-600" />;
      case 'Siren':
        return <Siren className="w-6 h-6 text-red-600" />;
      case 'PhoneOff':
        return <PhoneOff className="w-6 h-6 text-purple-600" />;
      case 'Scale':
        return <Scale className="w-6 h-6 text-indigo-600" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-cyan-600" />;
      case 'Award':
        return <Award className="w-6 h-6 text-yellow-600" />;
      default:
        return <ShieldAlert className="w-6 h-6 text-amber-600" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-8">
      {/* Hero Welcome Banner */}
      <div className="bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-300 border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[10px_10px_0px_#000] relative overflow-hidden">
        {/* Comic Background Accents */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-400 rounded-full border-4 border-black/20 pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
          <div className="md:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-1.5 bg-black text-yellow-300 font-mono font-extrabold text-xs px-3 py-1 rounded-full border border-black shadow-[2px_2px_0_#000] uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span>INTERACTIVE PDPA GRAPHIC SIMULATION</span>
            </div>

            <h1 className="font-mono font-black text-2xl sm:text-4xl uppercase text-black leading-tight tracking-tight">
              SINGAPORE PDPA DATA PROTECTION SIMULATION
            </h1>

            <p className="font-sans font-bold text-slate-800 text-sm sm:text-base leading-relaxed max-w-2xl">
              Welcome Agent <strong className="text-black bg-white px-1.5 py-0.5 rounded border border-black">{progress.userName}</strong> ({progress.companyName}).
              Embark on a 45-minute interactive graphic novel simulation mastering Singapore’s Personal Data Protection Act (PDPA), the 11 Obligations, DNC rules, NRIC guidelines, and mandatory breach reporting!
            </p>

            {/* Quick Stats Grid */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="bg-white border-2 border-black px-3 py-1.5 rounded-xl shadow-[2px_2px_0_#000] flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-600" />
                <span className="font-mono font-extrabold text-xs text-black">
                  ESTIMATED DURATION: ~45 MINS
                </span>
              </div>

              <div className="bg-emerald-200 border-2 border-black px-3 py-1.5 rounded-xl shadow-[2px_2px_0_#000] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-800" />
                <span className="font-mono font-extrabold text-xs text-emerald-950">
                  PROGRESS: {completedCount}/{totalEpisodes} EPISODES ({progressPercent}%)
                </span>
              </div>
            </div>
          </div>

          {/* Exam Readiness Card / Certificate Launcher */}
          <div className="md:col-span-4 bg-white border-4 border-black rounded-2xl p-5 shadow-[6px_6px_0_#000] text-center space-y-3">
            <div className="w-14 h-14 bg-yellow-400 rounded-2xl border-3 border-black flex items-center justify-center mx-auto shadow-[3px_3px_0_#000]">
              <Award className="w-8 h-8 text-black" />
            </div>

            <div>
              <h3 className="font-mono font-extrabold text-base uppercase text-black">
                {progress.examCompleted ? 'PDPA CERTIFIED!' : 'CERTIFICATION EXAM'}
              </h3>
              <p className="text-xs font-bold text-slate-600 mt-0.5">
                {progress.examCompleted
                  ? `Completed with ${progress.examScore}% Score!`
                  : 'Complete Episodes 1 to 7 to unlock the Grand Assessment'}
              </p>
            </div>

            {progress.examCompleted ? (
              <button
                onClick={() => {
                  soundManager.playFanfare();
                  onOpenCertificate();
                }}
                className="w-full bg-emerald-400 hover:bg-emerald-300 text-black font-mono font-extrabold text-xs py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0_#000] flex items-center justify-center gap-2 active:translate-y-0.5 transition-all"
              >
                <Award className="w-4 h-4" />
                <span>VIEW / PRINT CERTIFICATE</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  soundManager.playPop();
                  onOpenExam();
                }}
                className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-mono font-extrabold text-xs py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0_#000] flex items-center justify-center gap-2 active:translate-y-0.5 transition-all"
              >
                <Play className="w-4 h-4 fill-black" />
                <span>START CERTIFICATION EXAM</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bento Grid: 6 Interactive PDPA Power Tools */}
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b-3 border-black pb-2">
          <h2 className="font-mono font-black text-lg sm:text-xl text-black uppercase tracking-tight flex items-center gap-2">
            <span className="bg-cyan-400 px-2 py-0.5 rounded border border-black shadow-[1px_1px_0_#000]">PDPA TOOLS</span>
            INTERACTIVE COMPLIANCE LAB & SIMULATORS
          </h2>
          <span className="font-mono font-extrabold text-xs text-slate-600 uppercase">
            6 UTILITIES
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Tool 1: Fine Estimator */}
          <button
            onClick={() => {
              soundManager.playPop();
              onOpenCalculator();
            }}
            className="bg-amber-100 hover:bg-amber-200 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0_#000] text-left transition-all group flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center gap-3">
              <div className="bg-amber-400 border-2 border-black p-2.5 rounded-xl shadow-[2px_2px_0_#000]">
                <Calculator className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3 className="font-mono font-black text-sm uppercase text-black">
                  PDPC FINE & PENALTY ESTIMATOR
                </h3>
                <p className="text-xs font-medium text-slate-700">
                  Calculate statutory fine exposure under 2022 rules (up to 10% turnover)
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs font-mono font-bold text-amber-900 pt-2 border-t border-black/10">
              <span>ESTIMATE EXPOSURE</span>
              <ChevronRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Tool 2: 72H Breach Simulator */}
          <button
            onClick={() => {
              soundManager.playPop();
              onOpenBreachSimulator();
            }}
            className="bg-rose-100 hover:bg-rose-200 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0_#000] text-left transition-all group flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center gap-3">
              <div className="bg-rose-400 border-2 border-black p-2.5 rounded-xl shadow-[2px_2px_0_#000]">
                <AlertOctagon className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3 className="font-mono font-black text-sm uppercase text-black">
                  MANDATORY 72H BREACH ASSESSMENT
                </h3>
                <p className="text-xs font-medium text-slate-700">
                  Section 26B Notification decision tree & draft template generator
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs font-mono font-bold text-rose-900 pt-2 border-t border-black/10">
              <span>ASSESS INCIDENT</span>
              <ChevronRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Tool 3: DNC Registry Scrubber */}
          <button
            onClick={() => {
              soundManager.playPop();
              onOpenDncSimulator();
            }}
            className="bg-pink-100 hover:bg-pink-200 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0_#000] text-left transition-all group flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center gap-3">
              <div className="bg-pink-400 border-2 border-black p-2.5 rounded-xl shadow-[2px_2px_0_#000]">
                <PhoneCall className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3 className="font-mono font-black text-sm uppercase text-black">
                  DNC REGISTRY SCRUBBER SIMULATOR
                </h3>
                <p className="text-xs font-medium text-slate-700">
                  Test SG phone numbers against No-Voice/Text telemarketing registers
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs font-mono font-bold text-pink-900 pt-2 border-t border-black/10">
              <span>SCRUB NUMBERS</span>
              <ChevronRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Tool 4: NRIC Redaction Lab */}
          <button
            onClick={() => {
              soundManager.playPop();
              onOpenRedactionLab();
            }}
            className="bg-cyan-100 hover:bg-cyan-200 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0_#000] text-left transition-all group flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center gap-3">
              <div className="bg-cyan-400 border-2 border-black p-2.5 rounded-xl shadow-[2px_2px_0_#000]">
                <EyeOff className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3 className="font-mono font-black text-sm uppercase text-black">
                  NRIC & DATA REDACTION LAB
                </h3>
                <p className="text-xs font-medium text-slate-700">
                  Sanitize customer files before third-party cloud & AI upload
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs font-mono font-bold text-cyan-900 pt-2 border-t border-black/10">
              <span>PRACTICE SANITIZING</span>
              <ChevronRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Tool 5: DPIA Impact Assessment Wizard */}
          <button
            onClick={() => {
              soundManager.playPop();
              onOpenDpiaWizard();
            }}
            className="bg-indigo-100 hover:bg-indigo-200 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0_#000] text-left transition-all group flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center gap-3">
              <div className="bg-indigo-400 border-2 border-black p-2.5 rounded-xl shadow-[2px_2px_0_#000]">
                <FileText className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3 className="font-mono font-black text-sm uppercase text-black">
                  DPIA IMPACT ASSESSMENT WIZARD
                </h3>
                <p className="text-xs font-medium text-slate-700">
                  Compile & export formal Data Protection Impact Assessment reports
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs font-mono font-bold text-indigo-900 pt-2 border-t border-black/10">
              <span>GENERATE DPIA REPORT</span>
              <ChevronRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Tool 6: Performance Analytics */}
          <button
            onClick={() => {
              soundManager.playPop();
              onOpenAnalytics();
            }}
            className="bg-purple-100 hover:bg-purple-200 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0_#000] text-left transition-all group flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center gap-3">
              <div className="bg-purple-400 border-2 border-black p-2.5 rounded-xl shadow-[2px_2px_0_#000]">
                <BarChart3 className="w-6 h-6 text-black" />
              </div>
              <div>
                <h3 className="font-mono font-black text-sm uppercase text-black">
                  PERFORMANCE & MASTERY ANALYTICS
                </h3>
                <p className="text-xs font-medium text-slate-700">
                  Detailed PDPA obligation breakdown, audit readiness, & accuracy
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs font-mono font-bold text-purple-900 pt-2 border-t border-black/10">
              <span>VIEW METRICS</span>
              <ChevronRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>
      </div>

      {/* Quick Access Tools: Handbook & Flashcards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => {
            soundManager.playPop();
            onOpenReference();
          }}
          className="bg-cyan-100 hover:bg-cyan-200 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0_#000] flex items-center justify-between text-left transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="bg-cyan-400 border-2 border-black p-2.5 rounded-xl shadow-[2px_2px_0_#000]">
              <BookOpen className="w-6 h-6 text-black" />
            </div>
            <div>
              <h3 className="font-mono font-extrabold text-sm uppercase text-black">
                PDPA STATUTORY HANDBOOK
              </h3>
              <p className="text-xs font-medium text-slate-700">
                Searchable guide on all 11 Obligations, NRIC Rules, & DNC
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-black group-hover:translate-x-1 transition-transform" />
        </button>

        <button
          onClick={() => {
            soundManager.playPop();
            onOpenFlashcards();
          }}
          className="bg-pink-100 hover:bg-pink-200 border-3 border-black p-4 rounded-2xl shadow-[4px_4px_0_#000] flex items-center justify-between text-left transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="bg-pink-400 border-2 border-black p-2.5 rounded-xl shadow-[2px_2px_0_#000]">
              <Layers className="w-6 h-6 text-black" />
            </div>
            <div>
              <h3 className="font-mono font-extrabold text-sm uppercase text-black">
                KNOWLEDGE FLASHCARDS
              </h3>
              <p className="text-xs font-medium text-slate-700">
                Revise key legal definitions & statutory examples
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-black group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Episode Grid Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b-3 border-black pb-2">
          <h2 className="font-mono font-extrabold text-xl text-black uppercase tracking-tight flex items-center gap-2">
            <span className="bg-yellow-400 px-2 py-0.5 rounded border border-black shadow-[1px_1px_0_#000]">EPISODES</span>
            TRAINING MODULES (~45 MINS TOTAL)
          </h2>
          <span className="font-mono font-extrabold text-xs text-slate-600 uppercase">
            8 CHAPTERS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ALL_EPISODES.map((ep) => {
            const isCompleted = progress.completedEpisodes.includes(ep.id);
            const isExam = ep.id === 'episode-8';

            return (
              <div
                key={ep.id}
                className={`border-4 border-black rounded-2xl p-5 shadow-[6px_6px_0_#000] flex flex-col justify-between transition-all relative overflow-hidden ${
                  isCompleted
                    ? 'bg-emerald-50 border-emerald-950'
                    : isExam
                    ? 'bg-amber-100 border-amber-950'
                    : 'bg-white hover:border-yellow-500'
                }`}
              >
                {/* Completed Stamp */}
                {isCompleted && (
                  <div className="absolute top-3 right-3 bg-emerald-500 text-white font-mono font-extrabold text-[10px] px-2 py-0.5 rounded border border-black uppercase shadow-[1px_1px_0_#000] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>COMPLETED</span>
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-yellow-300 border-2 border-black p-2.5 rounded-xl shadow-[2px_2px_0_#000]">
                      {renderIcon(ep.iconName)}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-extrabold text-slate-500 uppercase tracking-wider block">
                        CHAPTER {ep.number} • ~{ep.estimatedMinutes} MINS
                      </span>
                      <h3 className="font-mono font-extrabold text-base text-black leading-tight">
                        {ep.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs font-bold text-slate-700 leading-snug">
                    {ep.subtitle}
                  </p>

                  <p className="text-[11px] font-medium text-slate-600 line-clamp-2">
                    {ep.summary}
                  </p>
                </div>

                {/* Launch Button */}
                <div className="pt-4 border-t-2 border-black/10 mt-4">
                  <button
                    onClick={() => {
                      soundManager.playPop();
                      if (isExam) {
                        onOpenExam();
                      } else {
                        onSelectEpisode(ep.id);
                      }
                    }}
                    className={`w-full font-mono font-extrabold text-xs py-2.5 rounded-xl border-2 border-black shadow-[3px_3px_0_#000] flex items-center justify-center gap-2 active:translate-y-0.5 transition-all ${
                      isCompleted
                        ? 'bg-emerald-200 hover:bg-emerald-300 text-black'
                        : isExam
                        ? 'bg-yellow-400 hover:bg-yellow-300 text-black'
                        : 'bg-black text-white hover:bg-slate-800'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{isCompleted ? 'REPLAY MODULE' : isExam ? 'TAKE CERTIFICATION EXAM' : 'PLAY EPISODE'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Unlocked Badges Grid */}
      <div className="space-y-4 pt-4 border-t-3 border-black">
        <div className="flex items-center justify-between">
          <h2 className="font-mono font-extrabold text-lg text-black uppercase tracking-tight flex items-center gap-2">
            <Award className="w-5 h-5 text-purple-600" />
            ACHIEVEMENT BADGES ({progress.unlockedBadges.length} UNLOCKED)
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {ALL_BADGES.map((badge) => {
            const isUnlocked = progress.unlockedBadges.includes(badge.id);

            return (
              <div
                key={badge.id}
                className={`border-2 border-black rounded-xl p-3 text-center flex flex-col items-center justify-between shadow-[3px_3px_0_#000] ${
                  isUnlocked ? 'bg-purple-100 border-purple-950' : 'bg-slate-100 opacity-60'
                }`}
              >
                <div className={`w-10 h-10 rounded-full border-2 border-black flex items-center justify-center mb-1 ${isUnlocked ? 'bg-purple-400 text-black' : 'bg-slate-300 text-slate-500'}`}>
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-mono font-extrabold text-[11px] text-black leading-tight">
                  {badge.title}
                </h4>
                <p className="text-[9px] font-medium text-slate-600 mt-1 line-clamp-2">
                  {badge.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
