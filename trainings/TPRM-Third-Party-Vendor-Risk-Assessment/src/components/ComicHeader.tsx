import React from 'react';
import { Volume2, VolumeX, BookOpen, ShieldAlert, Zap, RotateCcw, Award, Check, Globe, MessageSquare } from 'lucide-react';
import { ModuleId } from '../types';
import { playComicSound } from '../utils/audio';

interface ComicHeaderProps {
  currentModule: ModuleId;
  securityScore: number;
  velocityScore: number;
  audioEnabled: boolean;
  earnedBadgesCount?: number;
  totalBadgesCount?: number;
  completedModules?: Record<ModuleId, boolean>;
  onToggleAudio: () => void;
  onOpenReference: () => void;
  onOpenBadges?: () => void;
  onOpenThreatIntel?: () => void;
  onOpenCisoIntercom?: () => void;
  onSelectModule: (module: ModuleId) => void;
  onResetGame: () => void;
}

export const ComicHeader: React.FC<ComicHeaderProps> = ({
  currentModule,
  securityScore,
  velocityScore,
  audioEnabled,
  earnedBadgesCount = 0,
  totalBadgesCount = 8,
  completedModules = {
    module1: false,
    module2: false,
    module3: false,
    module4: false,
    module5: false,
    reportCard: false,
    sandbox: false,
  },
  onToggleAudio,
  onOpenReference,
  onOpenBadges,
  onOpenThreatIntel,
  onOpenCisoIntercom,
  onSelectModule,
  onResetGame,
}) => {
  const timelineSteps: { id: ModuleId; label: string; shortLabel: string; time: string; number: string }[] = [
    { id: 'module1', label: 'SIG Questionnaire', shortLabel: 'SIG Audit', time: 'Day 1-2', number: '1' },
    { id: 'module2', label: 'SOC 2 Review', shortLabel: 'SOC 2', time: 'Day 3-5', number: '2' },
    { id: 'module3', label: 'Cloud & Key', shortLabel: 'KMS & Data', time: 'Day 6-8', number: '3' },
    { id: 'module4', label: 'NIST Risk Matrix', shortLabel: 'Risk Matrix', time: 'Day 9-11', number: '4' },
    { id: 'module5', label: 'DPA Terms', shortLabel: 'DPA Contract', time: 'Day 12-14', number: '5' },
    { id: 'reportCard', label: 'Final Audit Grade', shortLabel: 'Report Card', time: 'Final', number: '🏆' },
  ];

  // Calculate overall timeline progress
  const completedStepsCount = timelineSteps.filter((s) => completedModules[s.id]).length;
  const progressPercent = Math.round((completedStepsCount / timelineSteps.length) * 100);

  // Helper for progress color
  const getSecurityColor = (score: number) => {
    if (score >= 75) return 'bg-emerald-500';
    if (score >= 50) return 'bg-yellow-400';
    return 'bg-rose-500';
  };

  const getVelocityColor = (score: number) => {
    if (score >= 75) return 'bg-blue-500';
    if (score >= 50) return 'bg-amber-400';
    return 'bg-rose-500';
  };

  return (
    <header className="bg-yellow-400 border-b-4 border-black shadow-[0_6px_0_0_rgba(0,0,0,1)] sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          
          {/* Logo & Main Title */}
          <div className="flex items-center justify-between">
            <div 
              onClick={() => {
                playComicSound('pop', audioEnabled);
                onSelectModule('module1');
              }}
              className="cursor-pointer group flex items-center gap-3"
            >
              <div className="w-12 h-12 bg-black text-yellow-400 rounded-lg border-2 border-black flex items-center justify-center font-black text-2xl shadow-[3px_3px_0_0_rgba(255,255,255,1)] group-hover:rotate-6 transition-transform">
                ⚡
              </div>
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-black bg-white px-2 py-0.5 border border-black rounded shadow-[2px_2px_0_0_rgba(0,0,0,1)] inline-block mb-0.5">
                  SIMULATION GAME
                </span>
                <h1 className="text-xl sm:text-2xl font-black text-black tracking-tight drop-shadow-[2px_2px_0_rgba(255,255,255,1)] uppercase leading-none">
                  TPRM & Vendor Risk Simulator
                </h1>
              </div>
            </div>

            {/* Quick Action Buttons on Mobile */}
            <div className="flex items-center gap-2 lg:hidden">
              {onOpenBadges && (
                <button
                  onClick={() => {
                    playComicSound('pop', audioEnabled);
                    onOpenBadges();
                  }}
                  className="px-2 py-1.5 bg-yellow-300 text-black border-2 border-black rounded-lg shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-yellow-200 font-black text-xs flex items-center gap-1"
                  title="View Earned Badges"
                >
                  <Award size={16} />
                  <span>{earnedBadgesCount}/{totalBadgesCount}</span>
                </button>
              )}
              <button
                onClick={() => {
                  playComicSound('click', audioEnabled);
                  onToggleAudio();
                }}
                className="p-2 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-yellow-100 font-bold text-xs"
                title={audioEnabled ? "Mute Sound" : "Enable Sound"}
              >
                {audioEnabled ? <Volume2 size={18} className="text-black" /> : <VolumeX size={18} className="text-rose-600" />}
              </button>
              <button
                onClick={() => {
                  playComicSound('page', audioEnabled);
                  onOpenReference();
                }}
                className="p-2 bg-black text-yellow-400 border-2 border-black rounded-lg shadow-[2px_2px_0_0_rgba(255,255,255,1)] hover:bg-zinc-800 font-bold text-xs flex items-center gap-1"
                title="Open TPRM Reference Library"
              >
                <BookOpen size={18} />
              </button>
            </div>
          </div>

          {/* Core Dual Meters: Security & Velocity */}
          <div className="grid grid-cols-2 gap-3 bg-white p-2.5 rounded-xl border-3 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
            
            {/* Meter 1: Security Score */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-black uppercase">
                <span className="flex items-center gap-1 text-black">
                  <ShieldAlert size={14} className="text-rose-600" />
                  Security Rating
                </span>
                <span className="bg-black text-yellow-300 px-1.5 py-0.2 rounded font-mono text-sm border border-black">
                  {securityScore}%
                </span>
              </div>
              <div className="w-full bg-zinc-200 h-3.5 rounded-full border-2 border-black overflow-hidden p-0.5">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${getSecurityColor(securityScore)}`}
                  style={{ width: `${Math.min(100, Math.max(0, securityScore))}%` }}
                />
              </div>
            </div>

            {/* Meter 2: Procurement Velocity */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-black uppercase">
                <span className="flex items-center gap-1 text-black">
                  <Zap size={14} className="text-blue-600" />
                  Procurement Velocity
                </span>
                <span className="bg-black text-cyan-300 px-1.5 py-0.2 rounded font-mono text-sm border border-black">
                  {velocityScore}%
                </span>
              </div>
              <div className="w-full bg-zinc-200 h-3.5 rounded-full border-2 border-black overflow-hidden p-0.5">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${getVelocityColor(velocityScore)}`}
                  style={{ width: `${Math.min(100, Math.max(0, velocityScore))}%` }}
                />
              </div>
            </div>

          </div>

          {/* Desktop Right Utilities */}
          <div className="hidden lg:flex items-center gap-2">
            {onOpenBadges && (
              <button
                onClick={() => {
                  playComicSound('pop', audioEnabled);
                  onOpenBadges();
                }}
                className="px-3 py-2.5 bg-yellow-300 text-black border-2 border-black rounded-lg shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-yellow-200 font-black text-xs uppercase flex items-center gap-1.5 transition-transform active:translate-y-0.5"
                title="View Trophy Case & Earned Badges"
              >
                <Award size={16} className="text-black" />
                <span>Badges ({earnedBadgesCount}/{totalBadgesCount})</span>
              </button>
            )}

            <button
              onClick={() => {
                playComicSound('click', audioEnabled);
                onToggleAudio();
              }}
              className="p-2.5 bg-white border-2 border-black rounded-lg shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-yellow-100 font-bold text-xs flex items-center gap-1.5 transition-transform active:translate-y-0.5"
            >
              {audioEnabled ? <Volume2 size={16} className="text-black" /> : <VolumeX size={16} className="text-rose-600" />}
              <span className="font-mono text-xs">{audioEnabled ? "AUDIO ON" : "MUTED"}</span>
            </button>

            {onOpenCisoIntercom && (
              <button
                onClick={() => {
                  playComicSound('pop', audioEnabled);
                  onOpenCisoIntercom();
                }}
                className="px-3 py-2.5 bg-amber-400 text-black border-2 border-black rounded-lg shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-amber-300 font-black text-xs uppercase flex items-center gap-1.5 transition-transform active:translate-y-0.5 relative"
                title="CISO Evelyn Sterling Intercom & Advice"
              >
                <span className="text-base">🕵️‍♀️</span>
                <span>CISO Direct</span>
              </button>
            )}

            {onOpenThreatIntel && (
              <button
                onClick={() => {
                  playComicSound('pop', audioEnabled);
                  onOpenThreatIntel();
                }}
                className="px-3 py-2.5 bg-rose-600 text-white border-2 border-black rounded-lg shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-rose-500 font-black text-xs uppercase flex items-center gap-1.5 transition-transform active:translate-y-0.5 relative"
                title="OSINT Vendor Threat Intelligence Feed"
              >
                <Globe size={16} className="animate-spin-slow" />
                <span>Threat Intel</span>
                <span className="w-2 h-2 rounded-full bg-yellow-300 animate-ping absolute top-1 right-1" />
              </button>
            )}

            <button
              onClick={() => {
                playComicSound('page', audioEnabled);
                onOpenReference();
              }}
              className="px-3 py-2.5 bg-black text-yellow-400 border-2 border-black rounded-lg shadow-[3px_3px_0_0_rgba(255,255,255,1)] hover:bg-zinc-900 font-black text-xs uppercase flex items-center gap-2 transition-transform active:translate-y-0.5"
            >
              <BookOpen size={16} />
              <span>Reference Library</span>
            </button>

            <button
              onClick={() => {
                playComicSound('pop', audioEnabled);
                onSelectModule('sandbox');
              }}
              className="px-3 py-2.5 bg-purple-600 text-white border-2 border-black rounded-lg shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-purple-700 font-black text-xs uppercase flex items-center gap-1.5 transition-transform active:translate-y-0.5"
              title="Interactive Vendor Lab"
            >
              <Award size={16} />
              <span>Vendor Lab</span>
            </button>

            <button
              onClick={() => {
                playComicSound('click', audioEnabled);
                if (confirm("Restart simulation from Module 1? Your progress will be reset.")) {
                  onResetGame();
                }
              }}
              className="p-2.5 bg-rose-500 text-white border-2 border-black rounded-lg shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-rose-600 font-bold text-xs flex items-center gap-1"
              title="Restart Simulation"
            >
              <RotateCcw size={16} />
            </button>
          </div>

        </div>

        {/* Visual Progress Timeline (14-Day Procurement Sprint) */}
        <div className="mt-3 bg-white/90 p-2.5 rounded-xl border-3 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-2 px-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-black text-yellow-300 font-mono font-black text-[10px] uppercase rounded">
                14-DAY PROCUREMENT SPRINT TIMELINE
              </span>
              <span className="hidden sm:inline-block text-[11px] font-bold text-zinc-700">
                Onboarding AuraCloud AI
              </span>
            </div>
            <div>
              <span className="font-mono font-black text-[11px] text-black uppercase bg-yellow-300 px-2 py-0.5 rounded border border-black inline-block">
                {completedStepsCount} / {timelineSteps.length} Phases Complete ({progressPercent}%)
              </span>
            </div>
          </div>

          {/* Connected Steps Bar */}
          <div className="relative flex items-center justify-between gap-1 overflow-x-auto pb-1 pt-1 scrollbar-none">
            {/* Background Connector Bar Line */}
            <div className="absolute top-4 left-6 right-6 h-1.5 bg-zinc-200 border border-black rounded-full pointer-events-none z-0">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{
                  width: `${Math.max(0, Math.min(100, (completedStepsCount / (timelineSteps.length - 1)) * 100))}%`,
                }}
              />
            </div>

            {timelineSteps.map((step) => {
              const isActive = currentModule === step.id;
              const isCompleted = !!completedModules[step.id];

              return (
                <button
                  key={step.id}
                  onClick={() => {
                    playComicSound('pop', audioEnabled);
                    onSelectModule(step.id);
                  }}
                  className={`relative z-10 group flex flex-col items-center gap-1 p-1 rounded-xl transition-all cursor-pointer shrink-0 ${
                    isActive ? 'scale-105' : 'hover:scale-102'
                  }`}
                  title={`Jump to ${step.label} (${step.time})`}
                >
                  {/* Circle Node */}
                  <div
                    className={`w-8 h-8 rounded-full border-2 border-black flex items-center justify-center font-black text-xs font-mono transition-all shadow-[2px_2px_0_0_rgba(0,0,0,1)] ${
                      isCompleted
                        ? 'bg-emerald-400 text-black border-black'
                        : isActive
                        ? 'bg-yellow-300 text-black ring-3 ring-black shadow-[3px_3px_0_0_rgba(0,0,0,1)]'
                        : 'bg-white text-zinc-600 hover:bg-yellow-100'
                    }`}
                  >
                    {isCompleted ? (
                      <Check size={16} className="text-black stroke-[3]" />
                    ) : (
                      step.number
                    )}
                  </div>

                  {/* Step Name & Time Tag */}
                  <div className="text-center">
                    <span
                      className={`block text-[10px] font-black uppercase whitespace-nowrap px-1.5 py-0.2 rounded border ${
                        isActive
                          ? 'bg-black text-yellow-300 border-black'
                          : isCompleted
                          ? 'bg-emerald-100 text-emerald-950 border-emerald-500'
                          : 'bg-zinc-100 text-zinc-700 border-zinc-300'
                      }`}
                    >
                      {step.shortLabel}
                    </span>
                    <span className="block text-[9px] font-mono font-bold text-zinc-500 mt-0.5">
                      {step.time}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};
