import React from 'react';
import { Shield, Zap, Euro, Award, BookOpen, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { GameStats } from '../types';

interface NavbarProps {
  stats: GameStats;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenLexicon: () => void;
  onOpenFineCalc: () => void;
  onOpenRiskSandbox: () => void;
  onOpenTrophyRoom: () => void;
  onResetGame: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  stats,
  soundEnabled,
  onToggleSound,
  onOpenLexicon,
  onOpenFineCalc,
  onOpenRiskSandbox,
  onOpenTrophyRoom,
  onResetGame,
}) => {
  return (
    <header className="bg-amber-100 border-b-4 border-black px-4 py-3 sticky top-0 z-40 shadow-[0_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Title / Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-yellow-400 border-3 border-black p-2 rounded-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transform -rotate-2">
            <Shield className="w-7 h-7 text-black fill-yellow-200" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black uppercase tracking-wider text-black font-mono">
              EU AI ACT <span className="text-red-600">SIMULATOR</span>
            </h1>
            <p className="text-xs font-bold text-slate-800">
              OmnisCorp Compliance & Classification HQ
            </p>
          </div>
        </div>

        {/* Meters Bar */}
        <div className="flex flex-wrap items-center gap-3 md:gap-4 text-xs font-black">
          {/* Compliance Meter */}
          <div className="bg-white border-2 border-black px-3 py-1.5 rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-600" />
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Compliance</span>
              <span className={`text-sm ${stats.complianceRating >= 70 ? 'text-emerald-600' : 'text-red-600'}`}>
                {stats.complianceRating}%
              </span>
            </div>
          </div>

          {/* Speed Meter */}
          <div className="bg-white border-2 border-black px-3 py-1.5 rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Velocity</span>
              <span className="text-sm text-amber-600">{stats.deploymentSpeed}%</span>
            </div>
          </div>

          {/* Budget / Fines Reserve */}
          <div className="bg-white border-2 border-black px-3 py-1.5 rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2">
            <Euro className="w-4 h-4 text-blue-600" />
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Budget Reserve</span>
              <span className={`text-sm ${stats.budget <= 2 ? 'text-red-600 animate-pulse' : 'text-blue-700'}`}>
                €{stats.budget.toFixed(1)}M
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onOpenFineCalc}
            className="bg-red-200 hover:bg-red-300 border-2 border-black px-2.5 py-1.5 rounded-lg font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 flex items-center gap-1 transition-all"
            title="EU Fine Simulator"
          >
            <Euro className="w-3.5 h-3.5" /> Fine Calc
          </button>

          <button
            onClick={onOpenRiskSandbox}
            className="bg-purple-200 hover:bg-purple-300 border-2 border-black px-2.5 py-1.5 rounded-lg font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 flex items-center gap-1 transition-all"
            title="Risk Tier Classifier Sandbox"
          >
            <Shield className="w-3.5 h-3.5" /> Sandbox
          </button>

          <button
            onClick={onOpenTrophyRoom}
            className="bg-yellow-200 hover:bg-yellow-300 border-2 border-black px-2.5 py-1.5 rounded-lg font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 flex items-center gap-1 transition-all"
            title="Hall of Compliance Badges"
          >
            <Award className="w-3.5 h-3.5" /> Badges
          </button>

          <button
            onClick={onOpenLexicon}
            className="bg-cyan-300 hover:bg-cyan-400 border-2 border-black px-2.5 py-1.5 rounded-lg font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 flex items-center gap-1 transition-all"
            title="EU AI Act Lexicon & NIST RMF"
          >
            <BookOpen className="w-3.5 h-3.5" /> Lexicon
          </button>

          <button
            onClick={onToggleSound}
            className={`border-2 border-black p-1.5 rounded-lg font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all ${
              soundEnabled ? 'bg-emerald-300 hover:bg-emerald-400' : 'bg-slate-300 hover:bg-slate-400'
            }`}
            title={soundEnabled ? 'Disable Audio Effects' : 'Enable Audio Effects'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-black" /> : <VolumeX className="w-4 h-4 text-black" />}
          </button>

          <button
            onClick={onResetGame}
            className="bg-red-300 hover:bg-red-400 border-2 border-black p-1.5 rounded-lg font-black text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all"
            title="Restart Simulation"
          >
            <RotateCcw className="w-4 h-4 text-black" />
          </button>
        </div>
      </div>
    </header>
  );
};
