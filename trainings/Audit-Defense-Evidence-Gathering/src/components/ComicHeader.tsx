import React from 'react';
import { ShieldCheck, Volume2, VolumeX, BookOpen, Calculator, RotateCcw, Home, FileSpreadsheet, Timer } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface ComicHeaderProps {
  score: number;
  credibility: number;
  soundEnabled: boolean;
  pressureModeEnabled?: boolean;
  onToggleSound: () => void;
  onTogglePressureMode?: () => void;
  onOpenCodex: () => void;
  onOpenCalculator: () => void;
  onOpenIsmsMatrix?: () => void;
  onGoHome: () => void;
  onResetGame: () => void;
  currentGameMode: string;
}

export const ComicHeader: React.FC<ComicHeaderProps> = ({
  score,
  credibility,
  soundEnabled,
  pressureModeEnabled,
  onToggleSound,
  onTogglePressureMode,
  onOpenCodex,
  onOpenCalculator,
  onOpenIsmsMatrix,
  onGoHome,
  onResetGame,
  currentGameMode
}) => {
  // Credibility meter color status
  const getCredibilityColor = () => {
    if (credibility >= 75) return 'bg-emerald-400 text-slate-950';
    if (credibility >= 45) return 'bg-amber-400 text-slate-950';
    return 'bg-rose-500 text-white animate-pulse';
  };

  return (
    <header className="sticky top-0 z-40 bg-yellow-400 border-b-4 border-slate-950 px-3 sm:px-4 py-2.5 sm:py-3 shadow-[0_4px_0_0_rgba(15,23,42,1)]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-2.5 sm:gap-3">
        {/* Logo & Brand */}
        <div className="flex items-center gap-2.5 sm:gap-3 cursor-pointer text-center sm:text-left" onClick={onGoHome}>
          <div className="bg-rose-500 text-white p-1.5 sm:p-2 rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] -rotate-3 hover:rotate-0 transition-transform shrink-0">
            <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg md:text-2xl font-black uppercase tracking-wider text-slate-950 drop-shadow-[1px_1px_0px_rgba(255,255,255,1)] flex items-center justify-center sm:justify-start flex-wrap gap-1">
              <span>AUDIT DEFENSE</span>
              <span className="bg-rose-600 text-white px-1.5 py-0.5 rounded border border-slate-950 text-[10px] sm:text-xs">GRC EDITION</span>
            </h1>
            <p className="text-[10px] sm:text-xs font-bold text-slate-800 uppercase tracking-widest">
              ISO 27001:2022 • SOC 2 TYPE II • TISAX
            </p>
          </div>
        </div>

        {/* Meters & Action Controls Wrapper */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 w-full lg:w-auto">
          {/* Meters */}
          <div className="flex items-center gap-3 bg-white px-3 py-1 sm:py-1.5 rounded-xl border-2 sm:border-3 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] sm:shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
            {/* Compliance Score */}
            <div className="flex flex-col items-center border-r-2 border-slate-300 pr-3">
              <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-slate-500">ISMS SCORE</span>
              <span className="text-base sm:text-xl font-black text-slate-950 tracking-tight">
                {score} <span className="text-[10px] sm:text-xs font-bold text-slate-500">/ 1000</span>
              </span>
            </div>

            {/* Credibility Meter */}
            <div className="flex flex-col">
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-slate-500">AUDITOR TRUST</span>
                <span className={`text-[10px] sm:text-xs font-black px-1 py-0.1 rounded border border-slate-950 ${getCredibilityColor()}`}>
                  {credibility}%
                </span>
              </div>
              <div className="w-24 sm:w-28 md:w-36 h-2.5 sm:h-3 bg-slate-200 rounded-full border-2 border-slate-950 overflow-hidden mt-0.5 sm:mt-1">
                <div
                  className={`h-full transition-all duration-500 ${
                    credibility >= 75 ? 'bg-emerald-400' : credibility >= 45 ? 'bg-amber-400' : 'bg-rose-500'
                  }`}
                  style={{ width: `${Math.max(5, credibility)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-center">
            {/* Sound Toggle */}
            <button
              onClick={() => {
                onToggleSound();
                soundFx.playPop();
              }}
              className="p-1.5 sm:p-2 bg-white text-slate-950 rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-yellow-200 transition-colors"
              title={soundEnabled ? 'Mute Sound FX' : 'Enable Sound FX'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" /> : <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500" />}
            </button>

            {/* Rapid Audit Timer Pressure Toggle */}
            {onTogglePressureMode && (
              <button
                onClick={() => {
                  onTogglePressureMode();
                  soundFx.playPop();
                }}
                className={`flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 font-black text-[10px] sm:text-xs uppercase rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all ${
                  pressureModeEnabled
                    ? 'bg-rose-500 text-white animate-pulse'
                    : 'bg-white text-slate-950 hover:bg-rose-100'
                }`}
                title="Toggle 45-Second Audit Defense Countdown Timer"
              >
                <Timer className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>{pressureModeEnabled ? '45S ON' : 'PRESSURE'}</span>
              </button>
            )}

            {/* ISMS Control Matrix Button */}
            {onOpenIsmsMatrix && (
              <button
                onClick={() => {
                  onOpenIsmsMatrix();
                  soundFx.playPop();
                }}
                className="flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-emerald-400 text-slate-950 font-black text-[10px] sm:text-xs uppercase rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-emerald-500 transition-all active:translate-y-0.5"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>MATRIX</span>
              </button>
            )}

            {/* ISO Codex Button */}
            <button
              onClick={() => {
                onOpenCodex();
                soundFx.playPop();
              }}
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-cyan-300 text-slate-950 font-black text-[10px] sm:text-xs uppercase rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-cyan-400 transition-all active:translate-y-0.5"
            >
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>CODEX</span>
            </button>

            {/* Compensating Control Calc */}
            <button
              onClick={() => {
                onOpenCalculator();
                soundFx.playPop();
              }}
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-purple-300 text-slate-950 font-black text-[10px] sm:text-xs uppercase rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-purple-400 transition-all active:translate-y-0.5"
            >
              <Calculator className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>CALC</span>
            </button>

            {/* Home / Reset */}
            {currentGameMode !== 'home' && (
              <button
                onClick={() => {
                  onGoHome();
                  soundFx.playPop();
                }}
                className="p-1.5 sm:p-2 bg-rose-400 text-slate-950 rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-rose-500 transition-colors"
                title="Return to Hub"
              >
                <Home className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            )}

            <button
              onClick={() => {
                if (confirm('Reset audit simulation progress?')) {
                  onResetGame();
                  soundFx.playPop();
                }
              }}
              className="p-1.5 sm:p-2 bg-slate-200 text-slate-950 rounded-lg border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-slate-300 transition-colors"
              title="Restart Audit"
            >
              <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
