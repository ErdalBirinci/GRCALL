import React from 'react';
import { Play, ShieldCheck, FileSearch, Zap, BookOpen, Calculator, Award, ChevronRight, FileSpreadsheet } from 'lucide-react';
import { ComicPanel } from './ComicPanel';
import { MODULE_1 } from '../data/scenarios/module1_access';
import { MODULE_2 } from '../data/scenarios/module2_change';
import { MODULE_3 } from '../data/scenarios/module3_vendor';
import { MODULE_4 } from '../data/scenarios/module4_incident';
import { MODULE_5 } from '../data/scenarios/module5_management';
import { soundFx } from '../utils/sound';

interface HomeScreenProps {
  onStartCampaign: () => void;
  onSelectModule: (moduleIndex: number) => void;
  onOpenTisax: () => void;
  onOpenSandbox: () => void;
  onOpenCodex: () => void;
  onOpenCalculator: () => void;
  onOpenIsmsMatrix?: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onStartCampaign,
  onSelectModule,
  onOpenTisax,
  onOpenSandbox,
  onOpenCodex,
  onOpenCalculator,
  onOpenIsmsMatrix,
}) => {
  const modules = [MODULE_1, MODULE_2, MODULE_3, MODULE_4, MODULE_5];

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-8">
      {/* Hero Comic Banner */}
      <div className="relative bg-gradient-to-r from-yellow-300 via-amber-300 to-rose-400 rounded-3xl border-4 border-slate-950 p-6 md:p-8 shadow-[10px_10px_0px_0px_rgba(15,23,42,1)] overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl text-center md:text-left">
            <span className="inline-block px-3 py-1 bg-rose-600 text-white font-black text-xs uppercase tracking-widest rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] -rotate-1">
              EDUCATIONAL AUDIT SIMULATION
            </span>
            <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-slate-950 drop-shadow-[2px_2px_0px_rgba(255,255,255,0.8)] leading-tight">
              AUDIT DEFENSE & EVIDENCE GATHERING
            </h1>
            <p className="text-sm md:text-base font-bold text-slate-900 leading-relaxed">
              Step into the shoes of a GRC Manager facing Lead Auditor Victor Vance in an intense ISO 27001:2022, SOC 2 Type II, and TISAX certification audit! Inspect evidence, spot flaws, and defend your ISMS!
            </p>

            <div className="pt-2 flex flex-wrap gap-3 justify-center md:justify-start">
              <button
                onClick={() => {
                  onStartCampaign();
                  soundFx.playVictory();
                }}
                className="px-8 py-4 bg-rose-500 text-white font-black text-sm md:text-base uppercase rounded-2xl border-3 border-slate-950 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:bg-rose-600 transition-all hover:scale-105 active:scale-95 flex items-center gap-3 animate-pulse"
              >
                <Play className="w-6 h-6 fill-current" />
                <span>START FULL AUDIT CAMPAIGN (~45 MIN)</span>
              </button>
            </div>
          </div>

          {/* Cast Preview Card */}
          <div className="bg-white p-4 rounded-2xl border-3 border-slate-950 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2 shrink-0 w-full md:w-64 text-slate-950">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block text-center">
              AUDIT CAST & CHARACTERS
            </span>
            <div className="space-y-1.5 text-xs font-bold">
              <div className="p-2 bg-rose-100 rounded-lg border border-rose-300 flex items-center justify-between">
                <span>🧐 Auditor Vance</span>
                <span className="text-[10px] font-black text-rose-800 uppercase">LEAD AUDITOR</span>
              </div>
              <div className="p-2 bg-blue-100 rounded-lg border border-blue-300 flex items-center justify-between">
                <span>👩‍💼 Elena Rostova</span>
                <span className="text-[10px] font-black text-blue-800 uppercase">VP SECURITY</span>
              </div>
              <div className="p-2 bg-amber-100 rounded-lg border border-amber-300 flex items-center justify-between">
                <span>👨‍💻 Dave Miller</span>
                <span className="text-[10px] font-black text-amber-900 uppercase">DEVOPS CTO</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Module Select Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-black uppercase text-white tracking-wide flex items-center gap-2">
            <ShieldCheck className="w-7 h-7 text-rose-500" />
            <span>5 COMPREHENSIVE AUDIT MODULES</span>
          </h2>
          <span className="text-xs font-black uppercase text-yellow-300">PRACTICE SCENARIOS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {modules.map((mod, idx) => (
            <div
              key={mod.id}
              onClick={() => {
                onSelectModule(idx);
                soundFx.playPop();
              }}
              className="group bg-white rounded-2xl border-4 border-slate-950 p-5 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:border-rose-600 cursor-pointer transition-all hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-2 py-0.5 bg-yellow-300 font-black text-[10px] uppercase rounded border border-slate-950">
                    MODULE {idx + 1}
                  </span>
                  <span className={`px-2 py-0.5 font-black text-[10px] uppercase rounded border border-slate-950 ${mod.badgeColor}`}>
                    {mod.difficulty}
                  </span>
                </div>

                <h3 className="text-base font-black text-slate-950 uppercase group-hover:text-rose-600 transition-colors leading-snug mb-1">
                  {mod.title}
                </h3>
                <span className="text-xs font-black text-rose-600 uppercase block mb-2">{mod.clause}</span>
                <p className="text-xs font-bold text-slate-700 line-clamp-3 leading-relaxed mb-4">
                  {mod.summary}
                </p>
              </div>

              <div className="pt-3 border-t-2 border-slate-200 flex items-center justify-between text-xs font-black uppercase text-slate-900">
                <span>EST: {mod.estimatedTime}</span>
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform text-rose-600">
                  PLAY MODULE <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}

          {/* TISAX Drill Card */}
          <div
            onClick={() => {
              onOpenTisax();
              soundFx.playPop();
            }}
            className="group bg-gradient-to-br from-rose-500 to-amber-500 text-white rounded-2xl border-4 border-slate-950 p-5 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] cursor-pointer hover:scale-[1.02] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-2 py-0.5 bg-white text-slate-950 font-black text-[10px] uppercase rounded border border-slate-950">
                  BONUS DRILL
                </span>
                <span className="px-2 py-0.5 bg-yellow-300 text-slate-950 font-black text-[10px] uppercase rounded border border-slate-950">
                  AL3 HIGH RISK
                </span>
              </div>

              <h3 className="text-base font-black uppercase text-white leading-snug mb-1">
                TISAX PROTOTYPE PROTECTION
              </h3>
              <span className="text-xs font-black text-yellow-200 uppercase block mb-2">VDA ISA 5.0 AL3</span>
              <p className="text-xs font-bold text-slate-100 leading-relaxed mb-4">
                Rapid-fire automotive security challenge testing prototype component physical isolation, clean desk/screen, and third-party VPN access.
              </p>
            </div>

            <div className="pt-3 border-t-2 border-white/40 flex items-center justify-between text-xs font-black uppercase text-white">
              <span>RAPID DRILL</span>
              <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                START TISAX <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Lab & Reference Toolkits */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-4">
        <div
          onClick={() => {
            if (onOpenIsmsMatrix) onOpenIsmsMatrix();
            soundFx.playPop();
          }}
          className="bg-emerald-100 p-5 rounded-2xl border-3 border-slate-950 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] cursor-pointer hover:bg-emerald-200 transition-colors flex items-center gap-4"
        >
          <div className="p-3 bg-emerald-400 border-2 border-slate-950 rounded-xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
            <FileSpreadsheet className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <h4 className="text-sm font-black uppercase text-slate-950">ISMS MATRIX</h4>
            <p className="text-xs font-bold text-slate-700">Annex A & SOC 2 coverage grid.</p>
          </div>
        </div>

        <div
          onClick={() => {
            onOpenSandbox();
            soundFx.playPop();
          }}
          className="bg-amber-100 p-5 rounded-2xl border-3 border-slate-950 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] cursor-pointer hover:bg-amber-200 transition-colors flex items-center gap-4"
        >
          <div className="p-3 bg-amber-400 border-2 border-slate-950 rounded-xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
            <FileSearch className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <h4 className="text-sm font-black uppercase text-slate-950">EVIDENCE SANDBOX</h4>
            <p className="text-xs font-bold text-slate-700">Inspect sample logs, tickets & red-flags.</p>
          </div>
        </div>

        <div
          onClick={() => {
            onOpenCodex();
            soundFx.playPop();
          }}
          className="bg-cyan-100 p-5 rounded-2xl border-3 border-slate-950 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] cursor-pointer hover:bg-cyan-200 transition-colors flex items-center gap-4"
        >
          <div className="p-3 bg-cyan-400 border-2 border-slate-950 rounded-xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
            <BookOpen className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <h4 className="text-sm font-black uppercase text-slate-950">COMPLIANCE CODEX</h4>
            <p className="text-xs font-bold text-slate-700">ISO 27001, SOC 2 & TISAX manual.</p>
          </div>
        </div>

        <div
          onClick={() => {
            onOpenCalculator();
            soundFx.playPop();
          }}
          className="bg-purple-100 p-5 rounded-2xl border-3 border-slate-950 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] cursor-pointer hover:bg-purple-200 transition-colors flex items-center gap-4"
        >
          <div className="p-3 bg-purple-400 border-2 border-slate-950 rounded-xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
            <Calculator className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <h4 className="text-sm font-black uppercase text-slate-950">COMPENSATING CALC</h4>
            <p className="text-xs font-bold text-slate-700">Evaluate secondary controls for gaps.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
