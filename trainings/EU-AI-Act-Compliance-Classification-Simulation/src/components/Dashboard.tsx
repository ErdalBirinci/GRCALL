import React from 'react';
import { MODULES_DATA } from '../data/modulesData';
import { GameStats } from '../types';
import { ShieldAlert, Search, Database, FileText, AlertTriangle, CheckCircle2, Play, Award, BookOpen } from 'lucide-react';
import { ResourceShopBar } from './ResourceShopBar';

interface DashboardProps {
  stats: GameStats;
  onSelectModule: (moduleId: number) => void;
  onOpenLexicon: () => void;
  onUpdateStats: (newStats: Partial<GameStats>) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats, onSelectModule, onOpenLexicon, onUpdateStats }) => {
  const getModuleIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert':
        return <ShieldAlert className="w-6 h-6 text-black" />;
      case 'Search':
        return <Search className="w-6 h-6 text-black" />;
      case 'Database':
        return <Database className="w-6 h-6 text-black" />;
      case 'FileText':
        return <FileText className="w-6 h-6 text-black" />;
      case 'AlertTriangle':
        return <AlertTriangle className="w-6 h-6 text-black" />;
      default:
        return <ShieldAlert className="w-6 h-6 text-black" />;
    }
  };

  const allCompleted = stats.completedModules.length === MODULES_DATA.length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero Banner */}
      <div className="bg-yellow-300 border-4 border-black rounded-3xl p-6 md:p-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mb-10 relative overflow-hidden">
        <div className="absolute right-4 -bottom-6 opacity-20 hidden md:block">
          <Award className="w-64 h-64 text-black" />
        </div>
        <div className="max-w-3xl relative z-10">
          <span className="bg-black text-yellow-300 font-mono text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-3">
            Interactive Educational Simulation (EU AI Act & NIST AI RMF)
          </span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-wider text-black mb-4 font-mono leading-tight">
            AI Compliance & Classification Mission Hub
          </h2>
          <p className="text-sm md:text-base font-bold text-slate-900 mb-6 leading-relaxed">
            You are the Chief AI Ethics & Compliance Officer at OmnisCorp. Navigate 5 high-stakes simulation modules, classify AI risk tiers, audit training datasets, assemble technical documentation, and survive post-deployment crises without triggering multi-million Euro EU fines!
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => {
                const nextMod = MODULES_DATA.find((m) => !stats.completedModules.includes(m.id)) || MODULES_DATA[0];
                onSelectModule(nextMod.id);
              }}
              className="bg-black text-yellow-300 hover:bg-yellow-400 hover:text-black border-3 border-black px-6 py-3 rounded-xl font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all text-sm flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" /> Continue Mission ({stats.completedModules.length}/5 Completed)
            </button>
            <button
              onClick={onOpenLexicon}
              className="bg-white hover:bg-slate-100 border-3 border-black px-6 py-3 rounded-xl font-black uppercase tracking-wider text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all text-sm flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4" /> Open Act Lexicon
            </button>
          </div>
        </div>
      </div>

      {/* Resource Strategy Shop Bar */}
      <ResourceShopBar stats={stats} onUpdateStats={onUpdateStats} />

      {/* Modules Grid */}
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-xl font-black uppercase tracking-wider font-mono text-black">
          Simulation Modules ({stats.completedModules.length}/5 Completed)
        </h3>
        {allCompleted && (
          <span className="bg-emerald-300 border-2 border-black px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            🌟 All Modules Mastered! Ready for Final Report Card
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MODULES_DATA.map((module) => {
          const isCompleted = stats.completedModules.includes(module.id);
          return (
            <div
              key={module.id}
              className={`bg-white border-4 border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between transition-all hover:-translate-y-1 relative ${
                isCompleted ? 'bg-emerald-50/40' : ''
              }`}
            >
              {isCompleted && (
                <div className="absolute top-4 right-4 bg-emerald-300 border-2 border-black p-1 rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <CheckCircle2 className="w-5 h-5 text-black" />
                </div>
              )}

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-yellow-300 border-2 border-black p-3 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                    {getModuleIcon(module.iconName)}
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold text-slate-500 uppercase">
                      Module 0{module.id}
                    </span>
                    <h4 className="font-black text-base text-black uppercase font-mono">
                      {module.subtitle}
                    </h4>
                  </div>
                </div>

                <h3 className="text-lg font-black text-black mb-2">
                  {module.title}
                </h3>
                <p className="text-xs font-semibold text-slate-700 leading-relaxed mb-6">
                  {module.description}
                </p>
              </div>

              <div className="pt-4 border-t-2 border-slate-200 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded border border-black">
                  Badge: {module.badgeName}
                </span>
                <button
                  onClick={() => onSelectModule(module.id)}
                  className={`border-2 border-black px-4 py-2 rounded-xl font-black text-xs uppercase tracking-wider shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center gap-1.5 ${
                    isCompleted ? 'bg-emerald-200 hover:bg-emerald-300 text-black' : 'bg-yellow-300 hover:bg-yellow-400 text-black'
                  }`}
                >
                  {isCompleted ? 'Replay' : 'Start'} <Play className="w-3.5 h-3.5 fill-current" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

